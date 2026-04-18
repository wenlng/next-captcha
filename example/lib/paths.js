const path = require('path');

const exampleRoot = __dirname;
const assetsDir = path.join(exampleRoot, '..', 'assets');
const publicDir = path.join(exampleRoot, '..', 'public');
const charsFilePath = path.join(assetsDir, 'chars', 'char.json');
const imagesDir = path.join(assetsDir, 'images');
const thumbsDir = path.join(assetsDir, 'thumbs');
const tilesDir = path.join(assetsDir, 'tiles');
const fontsDir = path.join(assetsDir, 'fonts');
const slideImageSize = { width: 300, height: 220 };

module.exports = {
  assetsDir,
  publicDir,
  charsFilePath,
  imagesDir,
  thumbsDir,
  tilesDir,
  fontsDir,
  slideImageSize,
};
