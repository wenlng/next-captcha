const express = require('express');
const { SlideBuilder, Slide, validateSlide } = require('node-captcha');
const { slideImageSize } = require('../lib/paths');
const { loadImageResources, loadSlideGraphResources, slideImagePaths, slideTileDirs } = require('../lib/assets');
const { createSlideInitialPosition } = require('../lib/slide');
const { createCaptchaId, setCaptcha, getCaptcha, deleteCaptcha, isCaptchaExpired } = require('../lib/store');

const router = express.Router();

async function generateSlideCaptcha(regionMode = false) {
  const builder = new SlideBuilder();
  builder.setOptions(Slide.withImageSize(slideImageSize));

  const backgroundImages = await loadImageResources(slideImagePaths);
  const graphImages = await loadSlideGraphResources(slideTileDirs);

  if (backgroundImages.length === 0) {
    throw new Error('No slide background resources available');
  }

  if (graphImages.length === 0) {
    throw new Error('No slide puzzle resources available');
  }

  builder.setResources(
    Slide.withBackgrounds(backgroundImages),
    Slide.withGraphImages(graphImages)
  );

  const captcha = builder.make();
  const data = await captcha.generate();
  const masterImage = await data.getMasterImage().toBuffer();
  const tileImageBuffer = await data.getTileImage().toBuffer();
  const block = data.getData();
  const initialTilePosition = createSlideInitialPosition(block, slideImageSize);
  const captchaId = createCaptchaId();

  setCaptcha(captchaId, {
    type: 'slide',
    data: block,
  });

  return {
    code: 0,
    captcha_key: captchaId,
    image_base64: 'data:image/jpeg;base64,' + masterImage.toString('base64'),
    tile_base64: 'data:image/png;base64,' + tileImageBuffer.toString('base64'),
    tile_width: block.width,
    tile_height: block.height,
    tile_x: initialTilePosition.tileX,
    tile_y: regionMode ? initialTilePosition.tileY : block.tileY,
  };
}

router.get('/generate', async (req, res) => {
  try {
    res.json(await generateSlideCaptcha(false));
  } catch (error) {
    console.error('Slide captcha generation error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

router.get('/region/generate', async (req, res) => {
  try {
    res.json(await generateSlideCaptcha(true));
  } catch (error) {
    console.error('Slide captcha generation error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

router.post('/verify', (req, res) => {
  try {
    const captchaId = req.body.captchaId || req.body.key;
    const rawPoint = req.body.point;

    let x = req.body.x;
    let y = req.body.y;

    if ((x === undefined || y === undefined) && rawPoint !== undefined) {
      const [pointX, pointY] = String(rawPoint)
        .split(',')
        .map(item => Number(item.trim()));

      x = pointX;
      y = pointY;
    }

    x = Number(x);
    y = Number(y);

    if (!captchaId || Number.isNaN(x) || Number.isNaN(y)) {
      return res.json({ code: 1, error: 'Missing required parameters' });
    }

    const stored = getCaptcha(captchaId);
    if (!stored || stored.type !== 'slide') {
      return res.json({ code: 1, error: 'Captcha does not exist or has expired' });
    }

    if (isCaptchaExpired(stored)) {
      deleteCaptcha(captchaId);
      return res.json({ code: 1, error: 'Captcha has expired' });
    }

    const isValid = validateSlide(x, y, stored.data.x, stored.data.y, 5);

    if (isValid) {
      deleteCaptcha(captchaId);
    }

    res.json({ code: isValid ? 0 : 1, valid: isValid });
  } catch (error) {
    console.error('Slide captcha verification error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

module.exports = router;
