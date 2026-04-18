/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Public utility helpers built on top of the canvas adapter.
 * These helpers let consumers work with library-supported image loading APIs
 * without importing the underlying canvas package directly.
 */

/// <reference types="node" />

import { loadImage, registerFont } from './canvas-adapter';

/** Load an image from a filesystem path. */
export async function loadImageFromPath(path: string): Promise<any> {
  return loadImage(path);
}

/** Load an image from a binary buffer. */
export async function loadImageFromBuffer(buffer: Buffer): Promise<any> {
  return loadImage(buffer);
}

/** Register a font file for later text rendering. */
export function registerFontFromPath(
  fontPath: string,
  fontFace: { family: string; weight?: string; style?: string }
): void {
  registerFont(fontPath, fontFace);
}
