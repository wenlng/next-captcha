/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Core implementation for slide captchas.
 */

import { createCanvas, loadImage, getContext } from '../base/canvas-adapter';
import { drawImageCoverRandom } from '../base/helper';
import { CaptchaData, Block, Options, Resources, Option, Resource, DeadZoneDirectionType } from './types';
import { defaultOptions, defaultResource } from './default';
import { randInt, randIndex } from '../base/random';
import { randImage } from '../base/randgen';
import { JPEGImageData, PNGImageData, ImageData } from '../base/image-data';
import { Point } from '../base/types';
import { logger } from '../base/logger';

/** Slide captcha mode. */
export enum Mode {
  Basic = 0,
  Drag = 1,
}

/** Generates slide and drag captchas. */
export class SlideCaptcha {
  private opts: Options;
  private resources: Resources;
  private mode: Mode;

  /** Create a slide captcha generator. */
  constructor(mode: Mode, opts?: Option[], resources?: Resource[]) {
    this.mode = mode;
    this.opts = this.createDefaultOptions();
    this.resources = this.createDefaultResources();

    defaultOptions()(this.opts);
    defaultResource()(this.resources);

    if (mode === Mode.Basic) {
      this.opts.rangeDeadZoneDirections = [DeadZoneDirectionType.Left];
      this.opts.enableGraphVerticalRandom = false;
    }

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
      imageSize: { width: 300, height: 220 },
      imageAlpha: 1,
      rangeDeadZoneDirections: [],
      rangeGraphSize: { min: 60, max: 70 },
      rangeGraphAnglePos: [],
      genGraphNumber: 1,
      enableGraphVerticalRandom: false,
    };
  }

  /** Build the default resource object. */
  private createDefaultResources(): Resources {
    return {
      backgrounds: [],
      graphImages: [],
    };
  }

  /** Return the active options. */
  getOptions(): Options {
    return { ...this.opts };
  }

  /** Generate a slide captcha. */
  async generate(): Promise<CaptchaData> {
    this.check();

    const { overlayImage, shadowImage, maskImage } = this.genGraph();
    if (!overlayImage || !shadowImage || !maskImage) {
      throw new Error('graph image is invalid');
    }

    const { blocks, tilePoint } = this.genGraphBlocks(
      this.opts.imageSize,
      this.opts.rangeGraphSize,
      this.opts.genGraphNumber
    );

    let block: Block;
    if (blocks.length > 1) {
      const index = randIndex(blocks.length);
      block = blocks[index >= 0 ? index : 0];
    } else {
      block = blocks[0];
    }

    if (!block) {
      throw new Error('data generation failed');
    }

    const masterImage = await this.genMasterImage(this.opts.imageSize, shadowImage, blocks);
    const tileImage = await this.genTileImage(maskImage, masterImage, overlayImage, block);

    if (this.mode === Mode.Basic) {
      block.tileY = block.y;
      block.dy = block.y;
    } else {
      block.tileY = tilePoint.y;
      block.dy = tilePoint.y;
    }
    block.tileX = tilePoint.x;
    block.dx = tilePoint.x;

    return {
      getData: () => block,
      getMasterImage: () => masterImage,
      getTileImage: () => tileImage,
    };
  }

  /** Validate required resources. */
  private check(): void {
    for (const tile of this.resources.graphImages) {
      if (!tile.overlayImage) {
        throw new Error('tile image must be of type image.Image');
      }
      if (!tile.shadowImage) {
        throw new Error('tile shadow image must be of type image.Image');
      }
      if (!tile.maskImage) {
        throw new Error('tile mask image must be of type image.Image');
      }
    }

    if (this.resources.backgrounds.length === 0) {
      throw new Error('no background image');
    }
  }

  /** Pick a graph resource set. */
  private genGraph(): { overlayImage: any; shadowImage: any; maskImage: any } {
    const index = randIndex(this.resources.graphImages.length);
    if (index < 0) {
      return { overlayImage: null, shadowImage: null, maskImage: null };
    }

    const graphImage = this.resources.graphImages[index];
    return {
      overlayImage: graphImage.overlayImage,
      shadowImage: graphImage.shadowImage,
      maskImage: graphImage.maskImage,
    };
  }

  /** Generate candidate blocks and the tile spawn point. */
  private genGraphBlocks(
    imageSize: { width: number; height: number },
    size: { min: number; max: number },
    length: number
  ): { blocks: Block[]; tilePoint: Point } {
    const blocks: Block[] = [];
    const width = imageSize.width;
    const height = imageSize.height;

    const randAngle = this.randGraphAngle();
    const randSize = randInt(size.min, size.max);
    const cHeight = randSize;
    const cWidth = randSize;

    const dzdType = this.randDeadZoneDirection();
    const dp = cWidth / 2;
    const blockWidth = (width - cWidth - 20) / length;
    let y = this.calcYWithDeadZone(5, height - cHeight - 5, cHeight, dzdType);

    for (let i = 0; i < length; i++) {
      const block: Block = {
        x: 0,
        y: 0,
        width: cWidth,
        height: cHeight,
        angle: randAngle,
        tileX: 0,
        tileY: 0,
        dx: 0,
        dy: 0,
      };

      const { start, end } = this.calcXWithDeadZone((i * blockWidth) + dp + 5, ((i + 1) * blockWidth) - dp, cWidth, dzdType);
      const startX = Math.max(start, dp + 5);
      block.x = randInt(startX + 20, end + 20) - dp;

      if (this.opts.enableGraphVerticalRandom) {
        y = this.calcYWithDeadZone(5, height - cHeight - 5, cHeight, dzdType);
      }

      block.y = y;
      blocks.push(block);
    }

    const point: Point = { x: 0, y: 0 };
    if (this.mode === Mode.Basic) {
      point.x = randInt(5, dp);
      point.y = y;
      return { blocks, tilePoint: point };
    }

    if (dzdType === DeadZoneDirectionType.Top) {
      point.x = randInt(5, width - cWidth - 5);
      point.y = 5;
    } else if (dzdType === DeadZoneDirectionType.Bottom) {
      point.x = randInt(5, width - cWidth - 5);
      point.y = height - cHeight - 5;
    } else if (dzdType === DeadZoneDirectionType.Left) {
      point.x = 5;
      point.y = randInt(5, height - cHeight - 5);
    } else if (dzdType === DeadZoneDirectionType.Right) {
      point.x = width - cWidth - 5;
      point.y = randInt(5, height - cHeight - 5);
    }

    return { blocks, tilePoint: point };
  }

  /** Adjust the horizontal range based on the dead zone. */
  private calcXWithDeadZone(start: number, end: number, value: number, dzdType: DeadZoneDirectionType): { start: number; end: number } {
    if (dzdType === DeadZoneDirectionType.Left) {
      return { start: start + value, end: end + value };
    }
    return { start, end };
  }

  /** Adjust the vertical range based on the dead zone. */
  private calcYWithDeadZone(start: number, end: number, value: number, dzdType: DeadZoneDirectionType): number {
    if (dzdType === DeadZoneDirectionType.Top) {
      return randInt(start + value, end);
    } else if (dzdType === DeadZoneDirectionType.Bottom) {
      return randInt(start, end - value);
    }
    return randInt(start, end);
  }

  /** Pick a random dead-zone direction. */
  private randDeadZoneDirection(): DeadZoneDirectionType {
    const dirs = this.opts.rangeDeadZoneDirections;
    const index = randIndex(dirs.length);
    return index >= 0 ? dirs[index] : DeadZoneDirectionType.Left;
  }

  /** Pick a random graph angle. */
  private randGraphAngle(): number {
    const angles = this.opts.rangeGraphAnglePos;
    const index = randIndex(angles.length);
    if (index < 0) {
      return 0;
    }
    const angle = angles[index];
    return randInt(angle.min, angle.max);
  }

  /** Render the master image with cut-out shadows. */
  private async genMasterImage(
    size: { width: number; height: number },
    shadowImage: any,
    blocks: Block[]
  ): Promise<ImageData> {
    const canvas = createCanvas(size.width, size.height);
    const ctx = getContext(canvas, '2d');

    const bgImage = randImage(this.resources.backgrounds);
    if (bgImage) {
      let drawSuccess = false;
      try {
        drawImageCoverRandom(ctx, bgImage, 0, 0, size.width, size.height);
        drawSuccess = true;
      } catch (e: any) {
        logger.warn('Failed to draw background image:', e?.message || String(e));
      }

      if (!drawSuccess) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size.width, size.height);
      }
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size.width, size.height);
    }

    for (const block of blocks) {
      ctx.save();
      ctx.translate(block.x + block.width / 2, block.y + block.height / 2);
      ctx.rotate((block.angle * Math.PI) / 180);
      ctx.globalAlpha = this.opts.imageAlpha;
      ctx.drawImage(shadowImage, -block.width / 2, -block.height / 2, block.width, block.height);
      ctx.restore();
    }

    return new JPEGImageData(canvas, 90);
  }

  /** Render the draggable tile image. */
  private async genTileImage(maskImage: any, bgImage: ImageData, overlayImage: any, block: Block): Promise<ImageData> {
    const canvas = createCanvas(block.width, block.height);
    const ctx = getContext(canvas, '2d');

    const bgCanvas = await bgImage.toBuffer();
    const bg = await loadImage(bgCanvas);
    drawImageCoverRandom(ctx, bg, -block.x, -block.y, bgImage.getWidth(), bgImage.getHeight());

    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(maskImage, 0, 0, block.width, block.height);

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = this.opts.imageAlpha;
    ctx.save();
    ctx.translate(block.width / 2, block.height / 2);
    ctx.rotate((block.angle * Math.PI) / 180);
    ctx.drawImage(overlayImage, -block.width / 2, -block.height / 2, block.width, block.height);
    ctx.restore();

    return new PNGImageData(canvas);
  }
}
