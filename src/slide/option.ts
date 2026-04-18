/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Option builder helpers for the slide captcha module.
 */

import { Options, DeadZoneDirectionType } from './types';
import { Size, RangeVal } from '../base/types';

/** Override the master image size. */
export function withImageSize(val: Size): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageSize = { ...val };
  };
}

/** Override the tile and shadow alpha. */
export function withImageAlpha(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageAlpha = val;
  };
}

/** Override the block size range. */
export function withRangeGraphSize(val: RangeVal): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeGraphSize = { ...val };
  };
}

/** Override allowed block angle ranges. */
export function withRangeGraphAnglePos(vals: RangeVal[]): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeGraphAnglePos = vals.map(v => ({ ...v }));
  };
}

/** Override the number of blocks generated on the master image. */
export function withGenGraphNumber(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.genGraphNumber = val <= 1 ? 1 : val;
  };
}

/** Toggle random vertical placement for generated blocks. */
export function withEnableGraphVerticalRandom(val: boolean): (opts: Options) => void {
  return (opts: Options) => {
    opts.enableGraphVerticalRandom = val;
  };
}

/** Override the allowed dead-zone directions. */
export function withRangeDeadZoneDirections(val: DeadZoneDirectionType[]): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeDeadZoneDirections = [...val];
  };
}
