/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Core implementation for rotate captchas.
 */

import { createCanvas, loadImage, getContext } from '../base/canvas-adapter';
import { drawImageCoverRandom } from '../base/helper';
import { CaptchaData, Block, Options, Resources, Option, Resource } from './types';
import { defaultOptions, defaultResource } from './default';
import { randInt, randIndex } from '../base/random';
import { randImage } from '../base/randgen';
import { PNGImageData, ImageData } from '../base/image-data';
import { logger } from '../base/logger';

/** Generates rotate captchas. */
export class RotateCaptcha {
  private opts: Options;
  private resources: Resources;

  /** Create a rotate captcha generator. */
  constructor(opts?: Option[], resources?: Resource[]) {
    this.opts = this.createDefaultOptions();
    this.resources = this.createDefaultResources();

    defaultOptions()(this.opts);
    defaultResource()(this.resources);

    if (opts) {
      opts.forEach(opt => opt(this.opts));
    }

    if (resources) {
      resources.forEach(res => res(this.resources));
    }
  }

  /** Build the default option object. */
  private createDefaultOptions(): Options {
    return {
      imageSquareSize: 220,
      rangeAnglePos: [],
      rangeThumbImageSquareSize: [],
      thumbImageAlpha: 1,
    };
  }

  /** Build the default resource object. */
  private createDefaultResources(): Resources {
    return {
      images: [],
    };
  }

  /** Return the active options. */
  getOptions(): Options {
    return { ...this.opts };
  }

  /** Generate a rotate captcha. */
  async generate(): Promise<CaptchaData> {
    this.check();

    const thumbImageSquareSize = this.randThumbImageSquareSize();
    const block = this.genBlock(this.opts.imageSquareSize, thumbImageSquareSize);

    const masterImage = await this.genMasterImage(this.opts.imageSquareSize, block);
    const tileImage = await this.genThumbImage(masterImage, block, thumbImageSquareSize);

    return {
      getData: () => block,
      getMasterImage: () => masterImage,
      getThumbImage: () => tileImage,
    };
  }

  /** Validate required resources. */
  private check(): void {
    if (this.resources.images.length === 0) {
      throw new Error('no image');
    }
    for (const img of this.resources.images) {
      if (!img) {
        throw new Error('image must be of type image.Image');
      }
    }
  }

  /** Pick a random angle from the configured ranges. */
  private randAngle(): number {
    const angles = this.opts.rangeAnglePos;
    const index = randIndex(angles.length);
    if (index < 0) {
      return 0;
    }
    const angle = angles[index];
    return randInt(angle.min, angle.max);
  }

  /** Pick a random thumbnail size. */
  private randThumbImageSquareSize(): number {
    const size = this.opts.rangeThumbImageSquareSize;
    const index = randIndex(size.length);
    return index >= 0 ? size[index] : 0;
  }

  /** Build the block metadata used for validation. */
  private genBlock(imageSize: number, thumbImageSquareSize: number): Block {
    return {
      parentWidth: imageSize,
      parentHeight: imageSize,
      width: thumbImageSquareSize,
      height: thumbImageSquareSize,
      angle: this.randAngle(),
    };
  }

  /** Render the rotated master image. */
  private async genMasterImage(size: number, block: Block): Promise<ImageData> {
    const canvas = createCanvas(size, size);
    const ctx = getContext(canvas, '2d');

    const bgImage = randImage(this.resources.images);
    if (bgImage) {
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.rotate((block.angle * Math.PI) / 180);

      let drawSuccess = false;
      try {
        drawImageCoverRandom(ctx, bgImage, -size / 2, -size / 2, size, size);
        drawSuccess = true;
      } catch (e: any) {
        logger.warn('Failed to draw background image:', e?.message || String(e));
      }

      ctx.restore();

      if (!drawSuccess) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
      }
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
    }

    return new PNGImageData(canvas);
  }

  /** Render the circular thumbnail image. */
  private async genThumbImage(bgImage: ImageData, block: Block, thumbImageSquareSize: number): Promise<ImageData> {
    const canvas = createCanvas(thumbImageSquareSize, thumbImageSquareSize);
    const ctx = getContext(canvas, '2d');

    ctx.beginPath();
    ctx.arc(thumbImageSquareSize / 2, thumbImageSquareSize / 2, thumbImageSquareSize / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = Math.min(Math.max(this.opts.thumbImageAlpha, 0), 1);

    const bgBuffer = await bgImage.toBuffer();
    const bg = await loadImage(bgBuffer);
    const scaleRatioSize = (this.opts.imageSquareSize - thumbImageSquareSize) / 2;
    ctx.drawImage(
      bg,
      scaleRatioSize,
      scaleRatioSize,
      thumbImageSquareSize,
      thumbImageSquareSize,
      0,
      0,
      thumbImageSquareSize,
      thumbImageSquareSize
    );

    return new PNGImageData(canvas);
  }
}
