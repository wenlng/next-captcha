/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Validation helpers for slide captchas.
 */

/** Check whether a submitted slide position is within tolerance. */
export function validate(sx: number, sy: number, dx: number, dy: number, padding: number): boolean {
  const newX = padding * 2;
  const newY = padding * 2;
  const newDx = dx - padding;
  const newDy = dy - padding;

  return sx >= newDx &&
    sx <= newDx + newX &&
    sy >= newDy &&
    sy <= newDy + newY;
}
