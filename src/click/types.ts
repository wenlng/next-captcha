/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Type definitions for the click captcha module.
 */

import { Size, RangeVal, Point } from '../base/types';
import { ImageData } from '../base/image-data';

/** Describes a clickable text or shape item rendered on the image. */
export interface Dot {
  index: number;
  x: number;
  y: number;
  size: number;
  width: number;
  height: number;
  text?: string;
  shape?: string;
  angle: number;
  color: string;
  color2: string;
}

/** The generated click captcha payload. */
export interface CaptchaData {
  getData(): Map<number, Dot>;
  getMasterImage(): ImageData;
  getThumbImage(): ImageData;
}

/** Runtime options for click captcha generation. */
export interface Options {
  fontDPI: number;
  imageSize: Size;
  rangeLen: RangeVal;
  rangeAnglePos: RangeVal[];
  rangeSize: RangeVal;
  rangeColors: string[];
  displayShadow: boolean;
  shadowColor: string;
  shadowPoint: Point;
  imageAlpha: number;
  thumbImageSize: Size;
  rangeVerifyLen: RangeVal;
  disabledRangeVerifyLen: boolean;
  rangeThumbSize: RangeVal;
  rangeThumbColors: string[];
  rangeThumbBgColors: string[];
  thumbBgDistort: number;
  thumbBgCirclesNum: number;
  thumbBgSlimLineNum: number;
  isThumbNonDeformAbility: boolean;
  thumbDisturbAlpha: number;
  useShapeOriginalColor: boolean;
}

/** Static resources used by click captcha generation. */
export interface Resources {
  chars: string[];
  shapeMaps: Map<string, any>;
  shapes: string[];
  fonts: any[];
  backgrounds: any[];
  thumbBackgrounds: any[];
}

/** Mutates click captcha options. */
export type Option = (opts: Options) => void;
/** Mutates click captcha resources. */
export type Resource = (resources: Resources) => void;
