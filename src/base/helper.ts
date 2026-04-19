/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

/**
 * Convert an alpha value in the 0-1 range into an 8-bit channel value.
 */
export function formatAlpha(val: number): number {
  const a = Math.min(val, 1);
  return Math.floor(a * 255);
}

/**
 * Convert RGB channel values to a hex color string without the leading `#`.
 */
export function rgbToHex(red: number, green: number, blue: number): string {
  const r = red.toString(16).padStart(2, '0');
  const g = green.toString(16).padStart(2, '0');
  const b = blue.toString(16).padStart(2, '0');
  return r + g + b;
}

/**
 * Convert a six-character hex color string into RGB channels.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return { r, g, b };
}

/**
 * Parse a hex color in `#rgb` or `#rrggbb` format.
 */
export function parseHexColor(s: string): { r: number; g: number; b: number; a: number } {
  const result = { r: 0, g: 0, b: 0, a: 255 };

  if (s[0] !== '#') {
    throw new Error("hex color must start with '#'");
  }

  const hexToByte = (b: string): number => {
    if (b >= '0' && b <= '9') {
      return parseInt(b, 10);
    }
    if (b >= 'a' && b <= 'f') {
      return b.charCodeAt(0) - 'a'.charCodeAt(0) + 10;
    }
    if (b >= 'A' && b <= 'F') {
      return b.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
    }
    throw new Error('hexToByte component invalid');
  };

  if (s.length === 7) {
    result.r = hexToByte(s[1]) * 16 + hexToByte(s[2]);
    result.g = hexToByte(s[3]) * 16 + hexToByte(s[4]);
    result.b = hexToByte(s[5]) * 16 + hexToByte(s[6]);
  } else if (s.length === 4) {
    result.r = hexToByte(s[1]) * 17;
    result.g = hexToByte(s[2]) * 17;
    result.b = hexToByte(s[3]) * 17;
  } else {
    throw new Error('hexToByte component invalid');
  }

  return result;
}

/**
 * Check whether a string exists in a string array.
 */
export function inArrayWithStr(items: string[], s: string): boolean {
  return items.includes(s);
}

/**
 * Count Unicode code points in a string.
 * This keeps multi-byte characters such as CJK characters counted correctly.
 */
export function lenChineseChar(str: string): number {
  return Array.from(str).length;
}

/**
 * Detect whether a string contains any Chinese characters.
 */
export function isChineseChar(str: string): boolean {
  return /[\u4e00-\u9fa5]/.test(str);
}

/**
 * Draw an image into a destination rect using CSS `background-size: cover` semantics.
 * The source crop area is randomized along the overflow axis to avoid always using the center.
 */
export function drawImageCoverRandom(
  ctx: any,
  image: any,
  dx: number,
  dy: number,
  dWidth: number,
  dHeight: number
): void {
  const srcWidth = Number(image?.width ?? image?.naturalWidth ?? image?.videoWidth ?? 0);
  const srcHeight = Number(image?.height ?? image?.naturalHeight ?? image?.videoHeight ?? 0);

  if (!srcWidth || !srcHeight || !dWidth || !dHeight) {
    ctx.drawImage(image, dx, dy, dWidth, dHeight);
    return;
  }

  const targetAspect = dWidth / dHeight;
  const sourceAspect = srcWidth / srcHeight;

  let sx = 0;
  let sy = 0;
  let sWidth = srcWidth;
  let sHeight = srcHeight;

  if (sourceAspect > targetAspect) {
    sWidth = srcHeight * targetAspect;
    const maxOffsetX = Math.max(srcWidth - sWidth, 0);
    sx = maxOffsetX > 0 ? Math.random() * maxOffsetX : 0;
  } else if (sourceAspect < targetAspect) {
    sHeight = srcWidth / targetAspect;
    const maxOffsetY = Math.max(srcHeight - sHeight, 0);
    sy = maxOffsetY > 0 ? Math.random() * maxOffsetY : 0;
  }

  ctx.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);
}

