/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Validation helpers for click captchas.
 */

/**
 * Check whether a submitted click point falls inside the target region.
 */
export function validate(sx: number, sy: number, dx: number, dy: number, width: number, height: number, padding: number): boolean {
  const newWidth = width + (padding * 2);
  const newHeight = height + (padding * 2);
  const newDx = Math.max(dx, dx - padding);
  const newDy = Math.max(dy, dy - padding);

  return sx >= newDx &&
    sx <= newDx + newWidth &&
    sy >= newDy &&
    sy <= newDy + newHeight;
}
