/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Core implementation for click captchas.
 */

import { createCanvas, getContext } from '../base/canvas-adapter';
import { CaptchaData, Dot, Options, Resources, Option, Resource } from './types';
import { defaultOptions, defaultResource } from './default';
import { randInt, perm, randIndex } from '../base/random';
import { randHexColor, randImage, randString } from '../base/randgen';
import { lenChineseChar, drawImageCoverRandom } from '../base/helper';
import { JPEGImageData, PNGImageData, ImageData } from '../base/image-data';
import { RangeVal, DistortLevel } from '../base/types';
import { logger } from '../base/logger';

/** Click captcha rendering mode. */
export enum Mode {
  Text = 0,
  Shape = 1,
}

/** Generates text and shape click captchas. */
export class ClickCaptcha {
  private opts: Options;
  private resources: Resources;
  private mode: Mode;
  private static readonly DEFAULT_CJK_FONT_FAMILY = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "WenQuanYi Micro Hei", sans-serif';
  private static readonly DEFAULT_LATIN_FONT_FAMILY = 'Arial, "Helvetica Neue", Helvetica, sans-serif';

  /** Create a click captcha generator. */
  constructor(mode: Mode, opts?: Option[], resources?: Resource[]) {
    this.mode = mode;
    this.opts = this.createDefaultOptions();
    this.resources = this.createDefaultResources();

    defaultOptions()(this.opts);
    defaultResource()(this.resources);

    if (mode === Mode.Shape) {
      this.opts.thumbBgDistort = 1;
      this.opts.rangeSize = { min: 24, max: 30 };
      this.opts.rangeThumbSize = { min: 14, max: 20 };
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
      fontDPI: 72,
      imageSize: { width: 300, height: 220 },
      rangeLen: { min: 6, max: 7 },
      rangeAnglePos: [],
      rangeSize: { min: 26, max: 32 },
      rangeColors: [],
      displayShadow: false,
      shadowColor: '#101010',
      shadowPoint: { x: -1, y: -1 },
      imageAlpha: 1,
      thumbImageSize: { width: 150, height: 40 },
      rangeVerifyLen: { min: 2, max: 4 },
      disabledRangeVerifyLen: false,
      rangeThumbSize: { min: 22, max: 28 },
      rangeThumbColors: [],
      rangeThumbBgColors: [],
      thumbBgDistort: 0,
      thumbBgCirclesNum: 24,
      thumbBgSlimLineNum: 2,
      isThumbNonDeformAbility: true,
      thumbDisturbAlpha: 1,
      useShapeOriginalColor: false,
    };
  }

  /** Build the default resource object. */
  private createDefaultResources(): Resources {
    return {
      chars: [],
      shapeMaps: new Map(),
      shapes: [],
      fonts: [],
      backgrounds: [],
      thumbBackgrounds: [],
    };
  }

  /** Return the active options. */
  getOptions(): Options {
    return { ...this.opts };
  }

  /** Generate a captcha for the current mode. */
  async generate(): Promise<CaptchaData> {
    if (this.mode === Mode.Shape) {
      return this.generateWithShape();
    }
    return this.generateWithText();
  }

  /** Generate a shape click captcha. */
  private async generateWithShape(): Promise<CaptchaData> {
    this.check();

    const shapes = this.genShapes();
    const dots = this.genDots(this.opts.imageSize, this.opts.rangeSize, shapes, 10);
    const { verifyDots, verifyShapes } = this.rangeCheckDots(dots);
    const thumbDots = this.genDots(this.opts.thumbImageSize, this.opts.rangeThumbSize, verifyShapes, 0);

    const masterImage = await this.genMasterImage(this.opts.imageSize, dots);
    const thumbImage = await this.genThumbImage(this.opts.thumbImageSize, thumbDots);

    return {
      getData: () => verifyDots,
      getMasterImage: () => masterImage,
      getThumbImage: () => thumbImage,
    };
  }

  /** Generate a text click captcha. */
  private async generateWithText(): Promise<CaptchaData> {
    this.check();

    const chars = this.genChars();
    const dots = this.genDots(this.opts.imageSize, this.opts.rangeSize, chars, 10);
    const { verifyDots, verifyShapes } = this.rangeCheckDots(dots);
    const thumbDots = this.genDots(this.opts.thumbImageSize, this.opts.rangeThumbSize, verifyShapes, 0);

    const masterImage = await this.genMasterImage(this.opts.imageSize, dots);
    const thumbImage = await this.genThumbImage(this.opts.thumbImageSize, thumbDots);

    return {
      getData: () => verifyDots,
      getMasterImage: () => masterImage,
      getThumbImage: () => thumbImage,
    };
  }

  /** Validate required resources. */
  private check(): void {
    if (this.mode === Mode.Text) {
      if (this.resources.chars.length < this.opts.rangeLen.max) {
        throw new Error('character length must be greater than rangeLen.Max');
      }
    } else if (this.mode === Mode.Shape) {
      if (this.resources.shapes.length < this.opts.rangeLen.max) {
        throw new Error('total number of shapes must be greater than rangeLen.Max');
      }
      for (const img of this.resources.shapeMaps.values()) {
        if (!img) {
          throw new Error('shape must be an image type');
        }
      }
    }

    if (this.resources.backgrounds.length === 0) {
      throw new Error('no background image');
    }
  }

  /** Generate shape values. */
  private genShapes(): string[] {
    const length = randInt(this.opts.rangeLen.min, this.opts.rangeLen.max);
    return this.genRandShape(length);
  }

  /** Generate text values. */
  private genChars(): string[] {
    const length = randInt(this.opts.rangeLen.min, this.opts.rangeLen.max);
    return this.genRandChar(length);
  }

  /** Pick unique random shapes. */
  private genRandShape(length: number): string[] {
    const nameA: string[] = [];
    while (nameA.length < length) {
      const shape = randString(this.resources.shapes);
      if (shape && !nameA.includes(shape)) {
        nameA.push(shape);
      }
    }
    return nameA;
  }

  /** Pick unique random characters. */
  private genRandChar(length: number): string[] {
    const strA: string[] = [];
    while (strA.length < length) {
      const char = randString(this.resources.chars);
      if (char && !strA.includes(char)) {
        strA.push(char);
      }
    }
    return strA;
  }

  /** Generate positioned dots for rendering. */
  private genDots(imageSize: { width: number; height: number }, size: RangeVal, values: string[], padding: number): Map<number, Dot> {
    const dots = new Map<number, Dot>();
    let width = imageSize.width;
    let height = imageSize.height;
    if (padding > 0) {
      width -= padding;
      height -= padding;
    }

    const length = values.length;
    for (let i = 0; i < length; i++) {
      const value = values[i];
      const randAngle = this.randAngle();
      const randColor = randHexColor(this.opts.rangeColors);
      const randColor2 = randHexColor(this.opts.rangeThumbColors);
      const randSize = randInt(size.min, size.max);
      let cHeight = randSize;
      let cWidth = randSize;

      if (this.mode === Mode.Text && lenChineseChar(value) > 1) {
        cWidth = randSize * lenChineseChar(value);
        if (randAngle > 0) {
          const surplus = cWidth - randSize;
          const ra = randAngle % 90;
          const pr = surplus / 90;
          const r = Math.max(ra * pr, 1);
          cHeight = cHeight + Math.floor(r);
          cWidth = cWidth + Math.floor(r);
        }
      }

      const dy = 10;
      const w = width / length;
      const rd = Math.abs(w - cWidth);
      const xx = (i * w) + randInt(0, Math.max(rd, 1));
      const yy = randInt(dy, height + cHeight);

      const x = Math.min(Math.max(xx, dy), width - dy - (padding * 2));
      const y = Math.min(Math.max(yy, cHeight + dy), height + (cHeight / 2) - (padding * 2));

      const dot: Dot = {
        index: i,
        x: x,
        y: y - cHeight,
        size: randSize,
        width: cWidth,
        height: cHeight,
        angle: randAngle,
        color: randColor,
        color2: randColor2,
      };

      if (this.mode === Mode.Shape) {
        dot.shape = value;
      } else {
        dot.text = value;
      }

      dots.set(i, dot);
    }

    return dots;
  }

  /** Select verification dots and prompt values. */
  private rangeCheckDots(dots: Map<number, Dot>): { verifyDots: Map<number, Dot>; verifyShapes: string[] } {
    const rs = perm(dots.size);
    const chkDots = new Map<number, Dot>();
    const count = randInt(this.opts.rangeVerifyLen.min, this.opts.rangeVerifyLen.max);
    const values: string[] = [];

    for (let i = 0; i < rs.length; i++) {
      if (!this.opts.disabledRangeVerifyLen && i >= count) {
        break;
      }

      const dot = dots.get(rs[i]);
      if (dot) {
        dot.index = i;
        chkDots.set(i, dot);
        if (this.mode === Mode.Shape && dot.shape) {
          values.push(dot.shape);
        } else if (dot.text) {
          values.push(dot.text);
        }
      }
    }

    return { verifyDots: chkDots, verifyShapes: values };
  }

  /** Pick a random angle. */
  private randAngle(): number {
    const angles = this.opts.rangeAnglePos;
    const index = randIndex(angles.length);
    if (index < 0) {
      return 0;
    }
    const angle = angles[index];
    return randInt(angle.min, angle.max);
  }

  /** Resolve the font family stack for text rendering. */
  private resolveFontFamily(text?: string): string {
    const customFonts = this.resources.fonts
      .map(font => this.getFontFamilyName(font))
      .filter((font): font is string => Boolean(font));

    const fallbackFonts = text && /[\u4e00-\u9fff]/.test(text)
      ? ClickCaptcha.DEFAULT_CJK_FONT_FAMILY
      : ClickCaptcha.DEFAULT_LATIN_FONT_FAMILY;

    return customFonts.length > 0
      ? `${customFonts.join(', ')}, ${fallbackFonts}`
      : fallbackFonts;
  }

  /** Normalize a font resource to a CSS family token. */
  private getFontFamilyName(font: any): string | null {
    if (!font) {
      return null;
    }

    if (typeof font === 'string') {
      return font.includes(' ') ? `"${font}"` : font;
    }

    if (typeof font.family === 'string' && font.family.trim()) {
      const family = font.family.trim();
      return family.includes(' ') ? `"${family}"` : family;
    }

    return null;
  }

  /** Create a solid-color fill from the configured palette. */
  private fillThumbBackground(ctx: any, size: { width: number; height: number }): void {
    ctx.fillStyle = randHexColor(this.opts.rangeThumbBgColors);
    ctx.fillRect(0, 0, size.width, size.height);
  }

  /** Draw noisy circles on the thumbnail background. */
  private drawThumbBackgroundCircles(ctx: any, size: { width: number; height: number }): void {
    const count = Math.max(0, this.opts.thumbBgCirclesNum);
    if (count === 0) {
      return;
    }

    for (let i = 0; i < count; i++) {
      const radius = randInt(2, Math.max(3, Math.floor(size.height / 3)));
      const x = randInt(0, size.width + 1);
      const y = randInt(0, size.height + 1);

      ctx.save();
      ctx.globalAlpha = Math.min(Math.max(this.opts.thumbDisturbAlpha, 0), 1);
      ctx.fillStyle = randHexColor(this.opts.rangeThumbBgColors);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /** Draw noisy slim lines on the thumbnail background. */
  private drawThumbBackgroundSlimLines(ctx: any, size: { width: number; height: number }): void {
    const count = Math.max(0, this.opts.thumbBgSlimLineNum);
    if (count === 0) {
      return;
    }

    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.globalAlpha = Math.min(Math.max(this.opts.thumbDisturbAlpha, 0), 1);
      ctx.strokeStyle = randHexColor(this.opts.rangeThumbBgColors);
      ctx.lineWidth = randInt(1, 3);
      ctx.beginPath();
      ctx.moveTo(randInt(0, size.width + 1), randInt(0, size.height + 1));
      ctx.lineTo(randInt(0, size.width + 1), randInt(0, size.height + 1));
      ctx.stroke();
      ctx.restore();
    }
  }

  /** Apply a lightweight distortion effect to the thumbnail background. */
  private drawThumbBackgroundDistortion(ctx: any, size: { width: number; height: number }): void {
    const level = Math.max(DistortLevel.None, Math.min(this.opts.thumbBgDistort, DistortLevel.Level5));
    if (level === DistortLevel.None) {
      return;
    }

    const lines = level * 2;
    for (let i = 0; i < lines; i++) {
      const y = randInt(0, size.height + 1);
      const amplitude = randInt(1, level + 2);

      ctx.save();
      ctx.globalAlpha = Math.min(Math.max(this.opts.thumbDisturbAlpha * 0.7, 0), 1);
      ctx.strokeStyle = randHexColor(this.opts.rangeThumbBgColors);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(size.width / 2, y + amplitude, size.width, y - amplitude);
      ctx.stroke();
      ctx.restore();
    }
  }

  /** Paint the generated thumbnail background layers. */
  private renderGeneratedThumbBackground(ctx: any, size: { width: number; height: number }): void {
    this.fillThumbBackground(ctx, size);
    this.drawThumbBackgroundCircles(ctx, size);
    this.drawThumbBackgroundSlimLines(ctx, size);
    this.drawThumbBackgroundDistortion(ctx, size);
  }

  /** Draw a shape dot onto either image. */
  private drawShape(ctx: any, dot: Dot, disableDeformation = false): void {
    if (!dot.shape) {
      return;
    }

    const shapeImg = this.resources.shapeMaps.get(dot.shape);
    if (!shapeImg) {
      return;
    }

    const width = disableDeformation || this.opts.isThumbNonDeformAbility ? dot.size : dot.width;
    const height = disableDeformation || this.opts.isThumbNonDeformAbility ? dot.size : dot.height;

    if (this.opts.useShapeOriginalColor) {
      ctx.drawImage(shapeImg, -width / 2, -height / 2, width, height);
      return;
    }

    const tintCanvas = createCanvas(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
    const tintCtx = getContext(tintCanvas, '2d');
    tintCtx.drawImage(shapeImg, 0, 0, width, height);
    tintCtx.globalCompositeOperation = 'source-in';
    tintCtx.fillStyle = dot.color2 || dot.color;
    tintCtx.fillRect(0, 0, width, height);

    ctx.drawImage(tintCanvas, -width / 2, -height / 2, width, height);
  }

  /** Draw text for a dot. */
  private drawText(ctx: any, dot: Dot, x: number, y: number, shadowPoint: { x: number; y: number } = this.opts.shadowPoint): void {
    if (!dot.text) {
      return;
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (this.opts.displayShadow) {
      ctx.save();
      ctx.fillStyle = this.opts.shadowColor;
      ctx.fillText(dot.text, x + shadowPoint.x, y + shadowPoint.y);
      ctx.restore();
    }

    ctx.fillText(dot.text, x, y);
  }

  /** Build the canvas font string. */
  private getFontDeclaration(dot: Dot): string {
    const dpiScale = this.opts.fontDPI > 0 ? this.opts.fontDPI / 72 : 1;
    const fontSize = Math.max(1, Math.round(dot.size * dpiScale));
    return `${fontSize}px ${this.resolveFontFamily(dot.text)}`;
  }

  /** Compute a thumbnail text position. */
  private getThumbTextPosition(size: { width: number; height: number }, dotsCount: number, dot: Dot): { x: number; y: number } {
    const slotWidth = size.width / Math.max(dotsCount, 1);
    const slotCenterX = slotWidth * dot.index + slotWidth / 2;
    const maxVerticalOffset = Math.max(Math.floor((size.height - dot.height) / 6), 0);
    const verticalOffset = maxVerticalOffset > 0
      ? randInt(-maxVerticalOffset, maxVerticalOffset + 1)
      : 0;

    return {
      x: slotCenterX,
      y: size.height / 2 + verticalOffset,
    };
  }

  /** Render the master image. */
  private async genMasterImage(size: { width: number; height: number }, dots: Map<number, Dot>): Promise<ImageData> {
    const canvas = createCanvas(size.width, size.height);
    const ctx = getContext(canvas, '2d');

    const bgImage = randImage(this.resources.backgrounds);
    if (bgImage) {
      let drawSuccess = false;
      try {
        ctx.save();
        ctx.globalAlpha = Math.min(Math.max(this.opts.imageAlpha, 0), 1);
        drawImageCoverRandom(ctx, bgImage, 0, 0, size.width, size.height);
        ctx.restore();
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

    for (const dot of dots.values()) {
      ctx.save();
      ctx.translate(dot.x + dot.width / 2, dot.y + dot.height / 2);
      ctx.rotate((dot.angle * Math.PI) / 180);
      ctx.fillStyle = dot.color;
      ctx.font = this.getFontDeclaration(dot);

      if (this.mode === Mode.Shape && dot.shape) {
        this.drawShape(ctx, dot, false);
      } else if (dot.text) {
        this.drawText(ctx, dot, 0, 0);
      }

      ctx.restore();
    }

    return new JPEGImageData(canvas, 90);
  }

  /** Render the thumbnail prompt image. */
  private async genThumbImage(size: { width: number; height: number }, dots: Map<number, Dot>): Promise<ImageData> {
    const canvas = createCanvas(size.width, size.height);
    const ctx = getContext(canvas, '2d');

    const bgImage = randImage(this.resources.thumbBackgrounds);
    if (bgImage) {
      let drawSuccess = false;
      try {
        drawImageCoverRandom(ctx, bgImage, 0, 0, size.width, size.height);
        drawSuccess = true;
      } catch (e: any) {
        logger.warn('Failed to draw thumb background image:', e?.message || String(e));
      }
      
      if (!drawSuccess) {
        this.renderGeneratedThumbBackground(ctx, size);
      }
    } else {
      this.renderGeneratedThumbBackground(ctx, size);
    }

    for (const dot of dots.values()) {
      const { x, y } = this.getThumbTextPosition(size, dots.size, dot);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((dot.angle * Math.PI) / 180);
      ctx.fillStyle = dot.color2;
      ctx.font = this.getFontDeclaration(dot);

      if (this.mode === Mode.Shape && dot.shape) {
        this.drawShape(ctx, dot, true);
      } else if (dot.text) {
        ctx.save();
        ctx.fillStyle = dot.color2;
        this.drawText(ctx, dot, 0, 0, { x: 0, y: 0 });
        ctx.restore();
      }

      ctx.restore();
    }

    return new PNGImageData(canvas);
  }
}

