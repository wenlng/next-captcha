/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Option builder helpers for the rotate captcha module.
 */

import { Options } from './types';
import { RangeVal } from '../base/types';

/** Override the square size of the master image. */
export function withImageSquareSize(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageSquareSize = val;
  };
}

/** Override the allowed angle ranges. */
export function withRangeAnglePos(vals: RangeVal[]): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeAnglePos = vals.map(v => ({ ...v }));
  };
}

/** Override the available thumbnail sizes. */
export function withRangeThumbImageSquareSize(val: number[]): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeThumbImageSquareSize = [...val];
  };
}

/** Override the thumbnail alpha. */
export function withThumbImageAlpha(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.thumbImageAlpha = val;
  };
}
