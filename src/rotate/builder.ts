/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 * Builder utilities for constructing rotate captchas.
 */

import { RotateCaptcha } from './rotate';
import { Option, Resource } from './types';

/** Fluent builder for rotate captcha instances. */
export class RotateBuilder {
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

  /** Build a rotate captcha. */
  make(): RotateCaptcha {
    return new RotateCaptcha(this.opts, this.resources);
  }
}

/** Create a rotate captcha builder. */
export function newBuilder(...opts: Option[]): RotateBuilder {
  return new RotateBuilder(opts);
}
