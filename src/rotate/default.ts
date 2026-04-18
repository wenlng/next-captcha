/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Default option and resource providers for rotate captchas.
 */

import { Options, Resources } from './types';

/** Return a mutator that applies default rotate captcha options. */
export function defaultOptions(): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageSquareSize = 220;
    opts.rangeAnglePos = [{ min: 30, max: 330 }];
    opts.thumbImageAlpha = 1;
    opts.rangeThumbImageSquareSize = [140, 150, 160, 170];
  };
}

/** Return a mutator that applies default rotate captcha resources. */
export function defaultResource(): (resources: Resources) => void {
  return (resources: Resources) => {
    // No default resources are bundled. Callers must provide them.
  };
}
