const express = require('express');
const { loadImageResources, rotateImagePaths } = require('../lib/assets');
const { normalizeAngle, createRotateCaptcha, isAngleWithinTolerance } = require('../lib/rotate');
const { createCaptchaId, setCaptcha, getCaptcha, deleteCaptcha, isCaptchaExpired } = require('../lib/store');

const router = express.Router();

router.get('/generate', async (req, res) => {
  try {
    const rotateImages = await loadImageResources(rotateImagePaths);
    const captchaData = await createRotateCaptcha(rotateImages);
    const captchaId = createCaptchaId();

    setCaptcha(captchaId, {
      type: 'rotate',
      data: {
        targetAngle: captchaData.targetAngle,
        initialAngle: captchaData.initialAngle,
        thumbSize: captchaData.thumbSize,
      },
    });

    res.json({
      code: 0,
      captcha_key: captchaId,
      image_base64: 'data:image/png;base64,' + captchaData.masterImage.toString('base64'),
      thumb_base64: 'data:image/png;base64,' + captchaData.thumbImage.toString('base64'),
      thumb_size: captchaData.thumbSize,
    });
  } catch (error) {
    console.error('Rotate captcha generation error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

router.post('/verify', (req, res) => {
  try {
    const captchaId = req.body?.captchaId || req.body?.key || req.query?.captchaId || req.query?.key;
    const rawAngle = req.body?.angle ?? req.body?.rotate ?? req.query?.angle ?? req.query?.rotate;
    const angle = rawAngle === undefined || rawAngle === null || rawAngle === ''
      ? NaN
      : normalizeAngle(rawAngle);

    if (!captchaId || Number.isNaN(angle)) {
      return res.json({ code: 1, error: 'Missing required parameters' });
    }

    const normalizedCaptchaId = String(captchaId);
    const stored = getCaptcha(normalizedCaptchaId);
    if (!stored || stored.type !== 'rotate') {
      return res.json({ code: 1, error: 'Captcha does not exist or has expired' });
    }

    if (isCaptchaExpired(stored)) {
      deleteCaptcha(normalizedCaptchaId);
      return res.json({ code: 1, error: 'Captcha has expired' });
    }

    const isValid = isAngleWithinTolerance(angle, stored.data.targetAngle, 10);

    if (isValid) {
      deleteCaptcha(normalizedCaptchaId);
    }

    res.json({ code: isValid ? 0 : 1, valid: isValid });
  } catch (error) {
    console.error('Rotate captcha verification error:', error);
    res.status(500).json({ code: 1, error: error.message });
  }
});

module.exports = router;
