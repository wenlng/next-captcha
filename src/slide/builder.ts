/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Builder utilities for constructing slide captchas.
 */

import { SlideCaptcha, Mode } from './slide';
import { Option, Resource } from './types';

/** Fluent builder for slide captcha instances. */
export class SlideBuilder {
  private opts: Option[] = [];
  private resources: Resource[] = [];

  /** Create a builder with optional initial options. */
  constructor(opts?: Option[]) {
    if (opts) {
      this.opts = opts;
    }
  }

  /** Append option mutators to the builder. */
  setOptions(...opts: Option[]): void {
    if (opts.length > 0) {
      this.opts.push(...opts);
    }
  }

  /** Append resource mutators to the builder. */
  setResources(...resources: Resource[]): void {
    if (resources.length > 0) {
      this.resources.push(...resources);
    }
  }

  /** Reset the builder state. */
  clear(): void {
    this.opts = [];
    this.resources = [];
  }

  /** Build a basic horizontal slide captcha. */
  make(): SlideCaptcha {
    return new SlideCaptcha(Mode.Basic, this.opts, this.resources);
  }

  /** Build a drag-and-drop style slide captcha. */
  makeDragDrop(): SlideCaptcha {
    return new SlideCaptcha(Mode.Drag, this.opts, this.resources);
  }
}

/** Create a slide captcha builder. */
export function newBuilder(...opts: Option[]): SlideBuilder {
  return new SlideBuilder(opts);
}
