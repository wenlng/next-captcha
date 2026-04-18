/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

import { randIndex, randInt } from './random';
import { Size } from './types';

/**
 * Pick a random item from an array.
 */
export function randString<T>(items: T[]): T | null {
  if (items.length === 0) {
    return null;
  }
  const index = randIndex(items.length);
  return items[index];
}

/**
 * Pick a random hex color string.
 */
export function randHexColor(colors: string[]): string {
  const color = randString(colors);
  return color || '';
}

/**
 * Pick a random image-like object.
 */
export function randImage<T>(images: T[]): T | null {
  return randString(images);
}

/**
 * Pick a random top-left crop position within a source image.
 */
export function randCutImagePos(
  width: number,
  height: number,
  imgWidth: number,
  imgHeight: number
): { x: number; y: number } {
  let curX = 0;
  let curY = 0;

  if (imgWidth - width > 0) {
    curX = randInt(0, imgWidth - width);
  }
  if (imgHeight - height > 0) {
    curY = randInt(0, imgHeight - height);
  }

  return { x: curX, y: curY };
}
