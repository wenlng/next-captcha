const fs = require('fs');
const path = require('path');
const { loadImage, registerFont } = require('node-captcha');
const { charsFilePath, fontsDir, imagesDir, thumbsDir, tilesDir } = require('./paths');

function listFilesInNestedDirs(rootDir, fileName) {
  if (!fs.existsSync(rootDir)) {
    return [];
  }

  return fs.readdirSync(rootDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(rootDir, entry.name, fileName))
    .filter(filePath => fs.existsSync(filePath));
}

function parseCharList(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);

    if (data && Array.isArray(data.chars)) {
      return data.chars;
    }

    return [];
  } catch (error) {
    console.error('Failed to parse JSON:', error.message);
    return [];
  }
}

function registerFontResources() {
  const fontPaths = listFilesInNestedDirs(fontsDir, 'font.ttf');
  const fontResources = [];

  for (const fontPath of fontPaths) {
    const family = path.basename(path.dirname(fontPath));
    registerFont(fontPath, { family });
    fontResources.push({ family, path: fontPath });
  }

  return fontResources;
}

async function loadImageResources(filePaths) {
  const images = [];

  for (const filePath of filePaths) {
    images.push(await loadImage(filePath));
  }

  return images;
}

async function loadSlideGraphResources(tileDirs) {
  const graphImages = [];

  for (const tileDir of tileDirs) {
    const overlayPath = path.join(tileDir, 'tile.png');
    const shadowPath = path.join(tileDir, 'tile-shadow.png');
    const maskPath = path.join(tileDir, 'tile-mask.png');

    if (!fs.existsSync(overlayPath) || !fs.existsSync(shadowPath) || !fs.existsSync(maskPath)) {
      continue;
    }

    const [overlayImage, shadowImage, maskImage] = await Promise.all([
      loadImage(overlayPath),
      loadImage(shadowPath),
      loadImage(maskPath),
    ]);

    graphImages.push({
      overlayImage,
      shadowImage,
      maskImage,
    });
  }

  return graphImages;
}

const clickChars = parseCharList(charsFilePath);
const clickFontResources = registerFontResources();
const clickImagePaths = listFilesInNestedDirs(imagesDir, 'image.jpg');
const clickThumbPaths = listFilesInNestedDirs(thumbsDir, 'thumb.jpg');
const slideImagePaths = listFilesInNestedDirs(imagesDir, 'image.jpg');
const rotateImagePaths = listFilesInNestedDirs(imagesDir, 'image.jpg');
const slideTileDirs = fs.existsSync(tilesDir)
  ? fs.readdirSync(tilesDir, { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => path.join(tilesDir, entry.name))
  : [];

const clickCaptchaFonts = [
  ...clickFontResources.map(resource => resource.family),
  'PingFang SC',
  'Hiragino Sans GB',
  'Microsoft YaHei',
  'Noto Sans CJK SC',
  'WenQuanYi Micro Hei',
];

module.exports = {
  loadImageResources,
  loadSlideGraphResources,
  clickChars,
  clickCaptchaFonts,
  clickImagePaths,
  clickThumbPaths,
  slideImagePaths,
  rotateImagePaths,
  slideTileDirs,
};
