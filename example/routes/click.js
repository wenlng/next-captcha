const express = require('express');
const { ClickBuilder, Click, validateClick } = require('node-captcha');
const { loadImageResources, clickChars, clickCaptchaFonts, clickImagePaths, clickThumbPaths } = require('../lib/assets');
const { createCaptchaId, setCaptcha, getCaptcha, deleteCaptcha, isCaptchaExpired } = require('../lib/store');

const router = express.Router();

router.get('/generate', async (req, res) => {
  try {
    const builder = new ClickBuilder();
    const backgroundImages = await loadImageResources(clickImagePaths);
    const thumbImages = await loadImageResources(clickThumbPaths);

    if (clickChars.length === 0) {
      throw new Error('No click text resources available');
    }

    if (backgroundImages.length === 0) {
      throw new Error('No click background resources available');
    }

    builder.setResources(
      Click.withChars(clickChars),
      Click.withFonts(clickCaptchaFonts),
      Click.withBackgrounds(backgroundImages),
      ...(thumbImages.length > 0 ? [Click.withThumbBackgrounds(thumbImages)] : [])
    );

    const captcha = builder.make();
    const data = await captcha.generate();
    const masterImage = await data.getMasterImage().toBuffer();
    const thumbImage = await data.getThumbImage().toBuffer();
    const dots = data.getData();
    const captchaId = createCaptchaId();

    setCaptcha(captchaId, {
      type: 'click',
      data: Array.from(dots.entries()).map(([index, value]) => ({ index, ...value })),
    });

    res.json({
      code: 0,
      captcha_key: captchaId,
      image_base64: 'data:image/jpeg;base64,' + masterImage.toString('base64'),
      thumb_base64: 'data:image/jpeg;base64,' + thumbImage.toString('base64'),
    });
  } catch (error) {
    console.error('Click captcha generation error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

router.post('/verify', (req, res) => {
  try {
    const captchaId = req.body.captchaId || req.body.key;
    const rawPoints = req.body.points || req.body.dots;

    if (!captchaId || !rawPoints) {
      return res.json({ code: 1, error: 'Missing required parameters' });
    }

    const points = Array.isArray(rawPoints)
      ? rawPoints
      : String(rawPoints)
          .split(',')
          .map(item => Number(item))
          .filter(item => !Number.isNaN(item))
          .reduce((result, value, index, list) => {
            if (index % 2 === 0 && index + 1 < list.length) {
              result.push({ index: index / 2, x: value, y: list[index + 1] });
            }
            return result;
          }, []);

    if (!Array.isArray(points) || points.length === 0) {
      return res.json({ code: 1, error: 'Invalid verification data format' });
    }

    const stored = getCaptcha(captchaId);
    if (!stored || stored.type !== 'click') {
      return res.json({ code: 1, error: 'Captcha does not exist or has expired' });
    }

    if (isCaptchaExpired(stored)) {
      deleteCaptcha(captchaId);
      return res.json({ code: 1, error: 'Captcha has expired' });
    }

    let validCount = 0;

    for (const point of points) {
      const dot = stored.data.find(item => item.index === point.index);
      if (dot) {
        const isValid = validateClick(point.x, point.y, dot.x, dot.y, dot.width, dot.height, 5);
        if (isValid) {
          validCount++;
        }
      }
    }

    const isValid = validCount === stored.data.length && validCount > 0;

    if (isValid) {
      deleteCaptcha(captchaId);
    }

    res.json({ code: isValid ? 0 : 1, valid: isValid });
  } catch (error) {
    console.error('Click captcha verification error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

module.exports = router;
