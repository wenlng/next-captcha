/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Validation helpers for rotate captchas.
 */

/** Check whether the submitted rotation is within tolerance. */
export function validate(angle: number, dAngle: number, padding: number): boolean {
  const minAngle = 360 - padding;
  const maxAngle = 360 + padding;
  angle += dAngle;

  return angle >= minAngle && angle <= maxAngle;
}
