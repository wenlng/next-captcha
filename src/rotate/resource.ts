/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Resource builder helpers for the rotate captcha module.
 */

import { Resources } from './types';

/** Override the images used by rotate captcha generation. */
export function withImages(images: any[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.images = [...images];
  };
}
