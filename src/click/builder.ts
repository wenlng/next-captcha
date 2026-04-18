/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Builder utilities for constructing click captchas.
 */

import { ClickCaptcha, Mode } from './click';
import { Option, Resource } from './types';

/** Fluent builder for click captcha instances. */
export class ClickBuilder {
  private opts: Option[] = [];
  private resources: Resource[] = [];

  /**
   * Create a builder with an optional initial option list.
   */
  constructor(opts?: Option[]) {
    if (opts) {
      this.opts = opts;
    }
  }

  /**
   * Append option mutators to the builder.
   */
  setOptions(...opts: Option[]): void {
    if (opts.length > 0) {
      this.opts.push(...opts);
    }
  }

  /**
   * Append resource mutators to the builder.
   */
  setResources(...resources: Resource[]): void {
    if (resources.length > 0) {
      this.resources.push(...resources);
    }
  }

  /**
   * Reset the builder to an empty state.
   */
  clear(): void {
    this.opts = [];
    this.resources = [];
  }

  /**
   * Build a text-based click captcha.
   */
  make(): ClickCaptcha {
    return new ClickCaptcha(Mode.Text, this.opts, this.resources);
  }

  /**
   * Build a shape-based click captcha.
   */
  makeShape(): ClickCaptcha {
    return new ClickCaptcha(Mode.Shape, this.opts, this.resources);
  }
}

/**
 * Create a click captcha builder.
 */
export function newBuilder(...opts: Option[]): ClickBuilder {
  return new ClickBuilder(opts);
}
