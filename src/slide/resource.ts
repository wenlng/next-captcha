/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Resource builder helpers for the slide captcha module.
 */

import { Resources, GraphImage } from './types';

/** Override the master background images. */
export function withBackgrounds(images: any[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.backgrounds = [...images];
  };
}

/** Override the slider graph images. */
export function withGraphImages(images: GraphImage[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.graphImages = [...images];
  };
}
