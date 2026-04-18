/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

import { randomBytes } from 'crypto';

/**
 * Generate a secure random float in the range [0, 1).
 */
function secureRandom(): number {
  const bytes = randomBytes(4);
  const uint32 = bytes.readUInt32BE(0);
  return uint32 / 0x100000000;
}

/**
 * Generate a random integer in the inclusive range [min, max].
 */
export function randInt(min: number, max: number): number {
  if (min > max) {
    return max;
  }

  if (min < 0) {
    const absMin = Math.abs(min);
    const range = max + 1 + absMin;
    return Math.floor(secureRandom() * range) - absMin;
  }

  const range = max - min + 1;
  return Math.floor(secureRandom() * range) + min;
}

/**
 * Generate a random permutation of integers from 0 to n - 1.
 */
export function perm(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(secureRandom() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Pick a valid random index for an array-like length.
 */
export function randIndex(length: number): number {
  if (length === 0) {
    return -1;
  }
  const index = randInt(0, length - 1);
  return index >= length ? length - 1 : index;
}
