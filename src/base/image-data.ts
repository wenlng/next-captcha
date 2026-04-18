/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Image data wrappers shared by captcha generators.
 */

/// <reference types="node" />
import { loadImage } from './canvas-adapter';

/** Represents encoded image output returned by the library. */
export interface ImageData {
  toBuffer(): Promise<Buffer>;
  toDataURL(): Promise<string>;
  getWidth(): number;
  getHeight(): number;
}

/** JPEG-backed image wrapper with lazy encoding and result caching. */
export class JPEGImageData implements ImageData {
  private canvas: any;
  private quality: number;
  private cachedBuffer: Buffer | null = null;
  private cachedDataURL: string | null = null;
  /** Cache dimensions so they remain available after disposal. */
  private readonly width: number;
  private readonly height: number;

  /**
   * Create a JPEG image wrapper for a canvas instance.
   */
  constructor(canvas: any, quality: number = 90) {
    this.canvas = canvas;
    this.quality = quality;
    this.width = canvas.width || 0;
    this.height = canvas.height || 0;
  }

  /**
   * Encode the canvas as a JPEG buffer.
   */
  async toBuffer(): Promise<Buffer> {
    if (this.cachedBuffer) {
      return this.cachedBuffer;
    }

    if (typeof this.canvas.toBuffer === 'function') {
      const buffer = this.canvas.toBuffer('image/jpeg', { quality: this.quality / 100 });
      this.cachedBuffer = buffer;
      return buffer;
    }

    throw new Error('Canvas toBuffer method not available');
  }

  /**
   * Encode the canvas as a JPEG data URL.
   */
  async toDataURL(): Promise<string> {
    if (this.cachedDataURL) {
      return this.cachedDataURL;
    }

    if (typeof this.canvas.toDataURL === 'function') {
      const dataURL = this.canvas.toDataURL('image/jpeg', this.quality / 100);
      this.cachedDataURL = dataURL;
      return dataURL;
    }

    const buffer = await this.toBuffer();
    const dataURL = `data:image/jpeg;base64,${buffer.toString('base64')}`;
    this.cachedDataURL = dataURL;
    return dataURL;
  }

  /**
   * Return the cached image width.
   */
  getWidth(): number {
    return this.width;
  }

  /**
   * Return the cached image height.
   */
  getHeight(): number {
    return this.height;
  }

  /**
   * Release the canvas reference when the caller no longer needs it.
   */
  dispose(): void {
    this.canvas = null;
  }
}

/** PNG-backed image wrapper with lazy encoding and result caching. */
export class PNGImageData implements ImageData {
  private canvas: any;
  private cachedBuffer: Buffer | null = null;
  private cachedDataURL: string | null = null;
  /** Cache dimensions so they remain available after disposal. */
  private readonly width: number;
  private readonly height: number;

  /**
   * Create a PNG image wrapper for a canvas instance.
   */
  constructor(canvas: any) {
    this.canvas = canvas;
    this.width = canvas.width || 0;
    this.height = canvas.height || 0;
  }

  /**
   * Encode the canvas as a PNG buffer.
   */
  async toBuffer(): Promise<Buffer> {
    if (this.cachedBuffer) {
      return this.cachedBuffer;
    }

    if (typeof this.canvas.toBuffer === 'function') {
      const buffer = this.canvas.toBuffer('image/png');
      this.cachedBuffer = buffer;
      return buffer;
    }

    throw new Error('Canvas toBuffer method not available');
  }

  /**
   * Encode the canvas as a PNG data URL.
   */
  async toDataURL(): Promise<string> {
    if (this.cachedDataURL) {
      return this.cachedDataURL;
    }

    if (typeof this.canvas.toDataURL === 'function') {
      const dataURL = this.canvas.toDataURL('image/png');
      this.cachedDataURL = dataURL;
      return dataURL;
    }

    const buffer = await this.toBuffer();
    const dataURL = `data:image/png;base64,${buffer.toString('base64')}`;
    this.cachedDataURL = dataURL;
    return dataURL;
  }

  /**
   * Return the cached image width.
   */
  getWidth(): number {
    return this.width;
  }

  /**
   * Return the cached image height.
   */
  getHeight(): number {
    return this.height;
  }

  /**
   * Release the canvas reference when the caller no longer needs it.
   */
  dispose(): void {
    this.canvas = null;
  }
}

/**
 * Load an image from a file path.
 */
export async function loadImageFromPath(path: string): Promise<any> {
  return loadImage(path);
}

/**
 * Load an image from a binary buffer.
 */
export async function loadImageFromBuffer(buffer: Buffer): Promise<any> {
  return loadImage(buffer);
}
