/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

/** Represents a width and height pair. */
export interface Size {
  width: number;
  height: number;
}

/** Represents a 2D point. */
export interface Point {
  x: number;
  y: number;
}

/** Represents an inclusive numeric range. */
export interface RangeVal {
  min: number;
  max: number;
}

/** Distortion presets used by some captcha generators. */
export const DistortLevel = {
  None: 0,
  Level1: 1,
  Level2: 2,
  Level3: 3,
  Level4: 4,
  Level5: 5,
} as const;

/** Quality presets used for encoded image output. */
export const QualityLevel = {
  None: 100,
  Level1: 95,
  Level2: 85,
  Level3: 75,
  Level4: 65,
  Level5: 55,
} as const;
