const { slideImageSize } = require('./paths');

function randomInt(min, max) {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

function createSlideInitialPosition(block, imageSize = slideImageSize) {
  const maxStartX = Math.max(0, Math.min(imageSize.width - block.width, block.tileX));
  const maxY = Math.max(0, imageSize.height - block.height);

  let tileX = randomInt(0, maxStartX);
  let tileY = randomInt(0, maxY);

  const safeDistance = Math.max(30, Math.floor(Math.min(block.width, block.height) / 2));
  let attempts = 12;

  while (attempts > 0) {
    const farEnoughX = Math.abs(tileX - block.dx) > safeDistance;
    const farEnoughY = Math.abs(tileY - block.dy) > safeDistance;

    if (farEnoughX || farEnoughY) {
      break;
    }

    tileX = randomInt(0, maxStartX);
    tileY = randomInt(0, maxY);
    attempts--;
  }

  return { tileX, tileY };
}

module.exports = {
  createSlideInitialPosition,
};
