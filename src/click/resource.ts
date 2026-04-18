/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Resource builder helpers for the click captcha module.
 */

import { Resources } from './types';
import { isChineseChar, lenChineseChar } from '../base/helper';
import { logger } from '../base/logger';

/**
 * Override the selectable character list.
 */
export function withChars(chars: string[]): (resources: Resources) => void {
  return (resources: Resources) => {
    if (chars.length > 0) {
      for (const char of chars) {
        if (isChineseChar(char)) {
          if (lenChineseChar(char) > 1) {
            logger.warn('withChars(): Chinese character length must be equal to 1');
            return;
          }
        } else if (lenChineseChar(char) > 2) {
          logger.warn('withChars(): character length must be less than or equal to 2');
          return;
        }
      }
    }
    resources.chars = [...chars];
  };
}

/**
 * Override the shape map and derived shape name list.
 */
export function withShapes(shapeMaps: Map<string, any>): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.shapeMaps = new Map(shapeMaps);
    resources.shapes = Array.from(shapeMaps.keys());
  };
}

/**
 * Override the font list.
 */
export function withFonts(fonts: any[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.fonts = [...fonts];
  };
}

/**
 * Override the background images used by the master image.
 */
export function withBackgrounds(images: any[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.backgrounds = [...images];
  };
}

/**
 * Override the background images used by the thumbnail image.
 */
export function withThumbBackgrounds(images: any[]): (resources: Resources) => void {
  return (resources: Resources) => {
    resources.thumbBackgrounds = [...images];
  };
}
