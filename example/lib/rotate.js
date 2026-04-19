const { createCanvas, getContext, loadImage } = require('next-captcha');

function randomInt(min, max) {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

function normalizeAngle(angle) {
  const normalized = Number(angle) % 360;
  return normalized < 0 ? normalized + 360 : normalized;
}

async function createRotatedThumbImageBuffer(sourceBuffer, size, angle) {
  const image = await loadImage(sourceBuffer);
  const canvas = createCanvas(size, size);
  const ctx = getContext(canvas, '2d');
  const radians = normalizeAngle(angle) * Math.PI / 180;

  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  ctx.rotate(radians);
  ctx.drawImage(image, -size / 2, -size / 2, size, size);

  return canvas.toBuffer('image/png');
}

async function createRotateCaptcha(rotateImages) {
  if (!Array.isArray(rotateImages) || rotateImages.length === 0) {
    throw new Error('No rotate background resources available');
  }

  const imageSize = 220;
  const thumbSizeOptions = [140, 150, 160, 170];
  const thumbSize = thumbSizeOptions[randomInt(0, thumbSizeOptions.length - 1)];
  const initialAngle = randomInt(45, 315);
  const targetAngle = normalizeAngle(360 - initialAngle);
  const image = rotateImages[randomInt(0, rotateImages.length - 1)];

  const masterCanvas = createCanvas(imageSize, imageSize);
  const masterCtx = getContext(masterCanvas, '2d');
  masterCtx.clearRect(0, 0, imageSize, imageSize);
  masterCtx.drawImage(image, 0, 0, imageSize, imageSize);

  const thumbCanvas = createCanvas(thumbSize, thumbSize);
  const thumbCtx = getContext(thumbCanvas, '2d');
  const cropOffset = (imageSize - thumbSize) / 2;

  thumbCtx.beginPath();
  thumbCtx.arc(thumbSize / 2, thumbSize / 2, thumbSize / 2, 0, Math.PI * 2);
  thumbCtx.clip();
  thumbCtx.drawImage(
    masterCanvas,
    cropOffset,
    cropOffset,
    thumbSize,
    thumbSize,
    0,
    0,
    thumbSize,
    thumbSize
  );

  const thumbBuffer = thumbCanvas.toBuffer('image/png');
  const rotatedThumbImage = await createRotatedThumbImageBuffer(thumbBuffer, thumbSize, initialAngle);

  return {
    masterImage: masterCanvas.toBuffer('image/png'),
    thumbImage: rotatedThumbImage,
    thumbSize,
    initialAngle,
    targetAngle,
  };
}

function isAngleWithinTolerance(angle, targetAngle, padding) {
  const normalizedAngle = normalizeAngle(angle);
  const normalizedTarget = normalizeAngle(targetAngle);
  const distance = Math.abs(normalizedAngle - normalizedTarget);
  const circularDistance = Math.min(distance, 360 - distance);

  return circularDistance <= padding;
}

module.exports = {
  normalizeAngle,
  createRotateCaptcha,
  isAngleWithinTolerance,
};
