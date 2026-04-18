/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Default option and resource providers for slide captchas.
 */

import { Options, Resources, DeadZoneDirectionType } from './types';

/**
 * Return a mutator that applies default slide captcha options.
 */
export function defaultOptions(): (opts: Options) => void {
  return (opts: Options) => {
    opts.imageSize = { width: 300, height: 220 };
    opts.imageAlpha = 1;
    opts.rangeDeadZoneDirections = [
      DeadZoneDirectionType.Left,
      DeadZoneDirectionType.Right,
      DeadZoneDirectionType.Bottom,
      DeadZoneDirectionType.Top,
    ];
    opts.genGraphNumber = 1;
    opts.rangeGraphAnglePos = [{ min: 0, max: 0 }];
    opts.rangeGraphSize = { min: 60, max: 70 };
    opts.enableGraphVerticalRandom = false;
  };
}

/**
 * Return a mutator that applies default slide captcha resources.
 */
export function defaultResource(): (resources: Resources) => void {
  return (resources: Resources) => {
    // No default resources are bundled. Callers must provide them.
  };
}
