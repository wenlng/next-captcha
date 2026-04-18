/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Option builder helpers for the click captcha module.
 */

import { Options } from './types';
import { Size, RangeVal, Point, DistortLevel } from '../base/types';
import { logger } from '../base/logger';

/**
 * Override the font DPI used for text rendering scale.
 */
export function withFontDPI(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.fontDPI = val > 0 ? val : 72;
  };
}

/**
 * Override the master image size.
 */
export function withImageSize(val: Size): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageSize = { ...val };
  };
}

/**
 * Override the total number of rendered items.
 */
export function withRangeLen(val: RangeVal): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeLen = { ...val };
  };
}

/**
 * Override the list of allowed item angle ranges.
 */
export function withRangeAnglePos(vals: RangeVal[]): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeAnglePos = vals.map(v => ({ ...v }));
  };
}

/**
 * Override the rendered item size range.
 */
export function withRangeSize(val: RangeVal): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeSize = { ...val };
  };
}

/**
 * Override the foreground color palette.
 */
export function withRangeColors(colors: string[]): (opts: Options) => void {
  return (opts: Options) => {
    if (colors.length > 255) {
      logger.warn('withRangeColors(): color length must be less than or equal to 255');
      return;
    }
    opts.rangeColors = [...colors];
  };
}

/**
 * Enable or disable shadow rendering.
 */
export function withDisplayShadow(val: boolean): (opts: Options) => void {
  return (opts: Options) => {
    opts.displayShadow = val;
  };
}

/**
 * Override the shadow color.
 */
export function withShadowColor(val: string): (opts: Options) => void {
  return (opts: Options) => {
    opts.shadowColor = val;
  };
}

/**
 * Override the shadow offset.
 */
export function withShadowPoint(val: Point): (opts: Options) => void {
  return (opts: Options) => {
    opts.shadowPoint = { ...val };
  };
}

/**
 * Clamp and override the image alpha.
 */
export function withImageAlpha(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageAlpha = Math.min(val, 1);
  };
}

/**
 * Override the thumbnail image size.
 */
export function withRangeThumbImageSize(val: Size): (opts: Options) => void {
  return (opts: Options) => {
    opts.thumbImageSize = { ...val };
  };
}

/**
 * Override the number of verification targets.
 */
export function withRangeVerifyLen(val: RangeVal): (opts: Options) => void {
  return (opts: Options) => {
    if (val.max > opts.rangeLen.min) {
      logger.warn('withRangeVerifyLen(): max value must be less than or equal to rangeLen.min');
      return;
    }
    opts.rangeVerifyLen = { ...val };
  };
}

/**
 * Disable or enable verification length limiting.
 */
export function withDisabledRangeVerifyLen(disabled: boolean): (opts: Options) => void {
  return (opts: Options) => {
    opts.disabledRangeVerifyLen = disabled;
  };
}

/**
 * Override the thumbnail item size range.
 */
export function withRangeThumbSize(val: RangeVal): (opts: Options) => void {
  return (opts: Options) => {
    opts.rangeThumbSize = { ...val };
  };
}

/**
 * Override the thumbnail foreground color palette.
 */
export function withRangeThumbColors(val: string[]): (opts: Options) => void {
  return (opts: Options) => {
    if (val.length > 255) {
      logger.warn('withRangeThumbColors(): color length must be less than or equal to 255');
      return;
    }
    opts.rangeThumbColors = [...val];
  };
}

/**
 * Override the thumbnail background color palette.
 */
export function withRangeThumbBgColors(val: string[]): (opts: Options) => void {
  return (opts: Options) => {
    if (val.length > 255) {
      logger.warn('withRangeThumbBgColors(): color length must be less than or equal to 255');
      return;
    }
    opts.rangeThumbBgColors = [...val];
  };
}

/**
 * Set the thumbnail background distortion level.
 */
export function withRangeThumbBgDistort(val: number): (opts: Options) => void {
  return (opts: Options) => {
    if (val >= DistortLevel.None && val <= DistortLevel.Level5) {
      opts.thumbBgDistort = val;
    } else {
      opts.thumbBgDistort = DistortLevel.None;
    }
  };
}

/**
 * Set how many circles are drawn in the thumbnail background.
 */
export function withRangeThumbBgCirclesNum(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.thumbBgCirclesNum = val;
  };
}

/**
 * Set how many thin lines are drawn in the thumbnail background.
 */
export function withRangeThumbBgSlimLineNum(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.thumbBgSlimLineNum = val;
  };
}

/**
 * Preserve original shape colors when rendering shape captchas.
 */
export function withUseShapeOriginalColor(val: boolean): (opts: Options) => void {
  return (opts: Options) => {
    opts.useShapeOriginalColor = val;
  };
}

/**
 * Toggle whether the thumbnail avoids deformation.
 */
export function withIsThumbNonDeformAbility(val: boolean): (opts: Options) => void {
  return (opts: Options) => {
    opts.isThumbNonDeformAbility = val;
  };
}

/**
 * Override the thumbnail disturbance alpha.
 */
export function withThumbDisturbAlpha(val: number): (opts: Options) => void {
  return (opts: Options) => {
    opts.thumbDisturbAlpha = val;
  };
}
