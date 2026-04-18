/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

export * as Click from './click';
export * as Slide from './slide';
export * as SlideRegion from './slide-region';
export * as Rotate from './rotate';

export * from './base/types';
export * from './base/image-data';
export * from './base/canvas-adapter';
export * from './base/tools';
export { createCanvas, loadImage, getContext, setCanvasAdapter, registerFont } from './base/canvas-adapter';
export { loadImageFromPath, loadImageFromBuffer, registerFontFromPath } from './base/tools';
export { logger } from './base/logger';
export type { LogLevel } from './base/logger';

export { ClickBuilder, ClickCaptcha, Mode as ClickMode } from './click';
export { SlideBuilder, SlideCaptcha, Mode as SlideMode } from './slide';
export { RotateBuilder, RotateCaptcha } from './rotate';

export { validate as validateClick } from './click/validate';
export { validate as validateSlide } from './slide/validate';
export { validate as validateRotate } from './rotate/validate';
