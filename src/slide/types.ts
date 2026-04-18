/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Type definitions for the slide captcha module.
 */

import { Size, RangeVal } from '../base/types';
import { ImageData } from '../base/image-data';

/** Describes the target block used in a slide captcha. */
export interface Block {
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  tileX: number;
  tileY: number;
  dx: number;
  dy: number;
}

/** The generated slide captcha payload. */
export interface CaptchaData {
  getData(): Block;
  getMasterImage(): ImageData;
  getTileImage(): ImageData;
}

/** Resources that define the slider block appearance. */
export interface GraphImage {
  overlayImage: any;
  shadowImage: any;
  maskImage: any;
}

/** Runtime options for slide captcha generation. */
export interface Options {
  imageSize: Size;
  imageAlpha: number;
  rangeDeadZoneDirections: DeadZoneDirectionType[];
  rangeGraphSize: RangeVal;
  rangeGraphAnglePos: RangeVal[];
  genGraphNumber: number;
  enableGraphVerticalRandom: boolean;
}

/** Static resources used by slide captcha generation. */
export interface Resources {
  backgrounds: any[];
  graphImages: GraphImage[];
}

/** Directions reserved as dead zones for tile placement. */
export enum DeadZoneDirectionType {
  Left = 0,
  Right = 1,
  Top = 2,
  Bottom = 3,
}

/** Mutates slide captcha options. */
export type Option = (opts: Options) => void;
/** Mutates slide captcha resources. */
export type Resource = (resources: Resources) => void;
