/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Canvas adapter abstraction built on top of `@napi-rs/canvas`.
 * The package uses Skia-backed prebuilt binaries to avoid extra system dependencies.
 */

/// <reference types="node" />

import * as path from 'path';
import * as fs from 'fs';

/** Describes the canvas API surface consumed by this library. */
export interface CanvasAdapter {
  createCanvas(width: number, height: number): any;
  loadImage(src: string | Buffer): Promise<any>;
  getContext(canvas: any, type: '2d'): any;
  registerFont?(fontPath: string, fontFace: { family: string; weight?: string; style?: string }): void;
}

let adapter: CanvasAdapter | null = null;
let cachedCanvasModule: any = null;
let canvasModuleLoadAttempted = false;

/**
 * Register a custom canvas adapter implementation.
 */
export function setCanvasAdapter(canvasAdapter: CanvasAdapter): void {
  adapter = canvasAdapter;
}

/**
 * Load `@napi-rs/canvas` using the most common resolution paths.
 * The result is cached so later calls are effectively free.
 */
function tryRequireCanvas(): any {
  if (cachedCanvasModule) {
    return cachedCanvasModule;
  }

  if (canvasModuleLoadAttempted) {
    throw new Error('Cannot find @napi-rs/canvas (previously attempted)');
  }

  canvasModuleLoadAttempted = true;

  try {
    const canvasModule = require('@napi-rs/canvas');
    cachedCanvasModule = canvasModule;
    return canvasModule;
  } catch (e) {
    // Fall through to the local package lookup.
  }

  try {
    const currentDir = __dirname;
    const localPath = path.join(currentDir, '..', '..', 'node_modules', '@napi-rs', 'canvas');
    if (fs.existsSync(localPath)) {
      const canvasModule = require(localPath);
      cachedCanvasModule = canvasModule;
      return canvasModule;
    }
  } catch (e) {
    // Ignore and throw the final installation hint below.
  }

  throw new Error('Cannot find @napi-rs/canvas. Please install it: npm install @napi-rs/canvas');
}

/**
 * Return the active canvas adapter, creating the default one lazily when needed.
 */
export function getCanvasAdapter(): CanvasAdapter {
  if (!adapter) {
    try {
      const canvasModule = tryRequireCanvas();
      const { createCanvas: createNapiCanvas, loadImage: loadNapiImage, GlobalFonts } = canvasModule;
      const registerNapiFont = canvasModule.registerFont;
      adapter = {
        createCanvas: createNapiCanvas,
        loadImage: loadNapiImage,
        getContext: (canvas: any) => {
          return canvas.getContext('2d');
        },
        registerFont: (fontPath: string, fontFace: { family: string; weight?: string; style?: string }) => {
          if (typeof registerNapiFont === 'function') {
            registerNapiFont(fontPath, fontFace);
            return;
          }

          if (GlobalFonts && typeof GlobalFonts.registerFromPath === 'function') {
            GlobalFonts.registerFromPath(fontPath, fontFace.family);
            return;
          }

          throw new Error('Current canvas module does not support font registration');
        },
      };
    } catch (e) {
      throw new Error(
        '@napi-rs/canvas is required. Please install it:\n' +
        '  npm install @napi-rs/canvas\n' +
        '  or\n' +
        '  pnpm install @napi-rs/canvas\n\n' +
        'Original error: ' + (e instanceof Error ? e.message : String(e))
      );
    }
  }
  return adapter;
}

/**
 * Create a canvas with the configured adapter.
 */
export function createCanvas(width: number, height: number): any {
  return getCanvasAdapter().createCanvas(width, height);
}

/**
 * Load an image from a file path or buffer.
 */
export async function loadImage(src: string | Buffer): Promise<any> {
  return getCanvasAdapter().loadImage(src);
}

/**
 * Register a font with the active adapter.
 */
export function registerFont(fontPath: string, fontFace: { family: string; weight?: string; style?: string }): void {
  const register = getCanvasAdapter().registerFont;
  if (!register) {
    throw new Error('Current canvas adapter does not support registerFont()');
  }
  register(fontPath, fontFace);
}

/**
 * Retrieve the 2D rendering context from a canvas instance.
 */
export function getContext(canvas: any, type: '2d' = '2d'): any {
  return getCanvasAdapter().getContext(canvas, type);
}
