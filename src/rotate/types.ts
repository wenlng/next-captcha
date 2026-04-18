/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Type definitions for the rotate captcha module.
 */

import { RangeVal } from '../base/types';
import { ImageData } from '../base/image-data';

/** Describes the generated rotate captcha block. */
export interface Block {
  parentWidth: number;
  parentHeight: number;
  width: number;
  height: number;
  angle: number;
}

/** The generated rotate captcha payload. */
export interface CaptchaData {
  getData(): Block;
  getMasterImage(): ImageData;
  getThumbImage(): ImageData;
}

/** Runtime options for rotate captcha generation. */
export interface Options {
  imageSquareSize: number;
  rangeAnglePos: RangeVal[];
  rangeThumbImageSquareSize: number[];
  thumbImageAlpha: number;
}

/** Static resources used by rotate captcha generation. */
export interface Resources {
  images: any[];
}

/** Mutates rotate captcha options. */
export type Option = (opts: Options) => void;
/** Mutates rotate captcha resources. */
export type Resource = (resources: Resources) => void;
