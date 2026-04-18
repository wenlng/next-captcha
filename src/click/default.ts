/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Default option and resource providers for click captchas.
 */

import { Options, Resources, Option, Resource } from './types';
import { DistortLevel } from '../base/types';

const colors = [
  '#fde98e',
  '#60c1ff',
  '#fcb08e',
  '#fb88ff',
  '#b4fed4',
  '#cbfaa9',
  '#78d6f8',
];

const thumbColors = [
  '#1f55c4',
  '#780592',
  '#2f6b00',
  '#910000',
  '#864401',
  '#675901',
  '#016e5c',
];

const shadowColor = '#101010';
const defaultChars = ['I', 'A', 'M', 'C', 'A', 'P', 'T', 'C', 'H', 'A', 'R', 'A', 'N', 'D', 'O', 'M'];

/**
 * Return a resource mutator that applies the default click captcha options.
 */
export function defaultOptions(): Option {
  return (opts: Options) => {
    opts.fontDPI = 72;
    opts.rangeLen = { min: 6, max: 7 };
    opts.rangeAnglePos = [
      { min: 20, max: 35 },
      { min: 35, max: 45 },
      { min: 45, max: 60 },
      { min: 290, max: 305 },
      { min: 305, max: 325 },
      { min: 325, max: 330 },
    ];
    opts.rangeSize = { min: 26, max: 32 };
    opts.rangeColors = colors;
    opts.displayShadow = true;
    opts.shadowColor = shadowColor;
    opts.shadowPoint = { x: 1, y: 2 };
    opts.imageSize = { width: 300, height: 220 };
    opts.imageAlpha = 1;
    opts.rangeVerifyLen = { min: 2, max: 4 };
    opts.disabledRangeVerifyLen = false;
    opts.thumbImageSize = { width: 150, height: 40 };
    opts.rangeThumbSize = { min: 22, max: 28 };
    opts.rangeThumbColors = thumbColors;
    opts.rangeThumbBgColors = thumbColors;
    opts.thumbBgDistort = DistortLevel.Level4;
    opts.thumbBgCirclesNum = 24;
    opts.thumbBgSlimLineNum = 2;
    opts.isThumbNonDeformAbility = true;
    opts.thumbDisturbAlpha = 1;
    opts.useShapeOriginalColor = false;
  };
}

/**
 * Return a resource mutator that applies the default click captcha resources.
 */
export function defaultResource(): Resource {
  return (resources: Resources) => {
    resources.chars = defaultChars;
  };
}
