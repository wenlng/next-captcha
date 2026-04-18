<div align="center">
<img width="120" style="padding-top: 50px; margin: 0;" src="https://github.com/wenlng/git-assets/blob/master/go-captcha/gocaptcha_logo.svg?raw=true"/>
<h1 style="margin: 0; padding: 0">GoCaptcha</h1>
<p>Behavior Captcha Of Node.js</p>
<a href="https://www.npmjs.com/package/node-captcha"><img src="https://img.shields.io/npm/v/node-captcha.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/Node-%3E%3D14-green.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/TypeScript-Supported-blue.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/License-Apache2.0-green.svg"/></a>
<a href="./README.md"><img src="https://img.shields.io/badge/CJS%20%2B%20ESM-Supported-orange.svg"/></a>
<a href="https://github.com/wenlng/node-captcha"><img src="https://img.shields.io/github/stars/wenlng/node-captcha.svg"/></a>
<a href="https://github.com/wenlng/node-captcha"><img src="https://img.shields.io/github/last-commit/wenlng/node-captcha.svg"/></a>
</div>

<br/>

> English | [中文](README_zh.md)

<p style="text-align: center"><strong>node-captcha</strong> is a powerful, modular, and highly customizable behavioral CAPTCHA library for Node.js that supports multiple interactive CAPTCHA types: Click, Slide, Drag-Drop, and Rotate.</p>

<p style="text-align: center"> ⭐️ If it helps you, please give a star.</p>

<div align="center"> 
<img src="https://github.com/wenlng/git-assets/blob/master/go-captcha/go-captcha-v2.jpg?raw=true" alt="Poster">
</div>

<br/>
<hr/>
<br/>


## Ecosystem

| Project                                                                    | Desc                                                                                                                                                                                                          |
|----------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [document](http://gocaptcha.wencodes.com)                                  | GoCaptcha Documentation                                                                                                                                                                                       |
| [online demo](http://gocaptcha.wencodes.com/demo/)                         | GoCaptcha Online Demo                                                                                                                                                                                         |
| [node-captcha](https://github.com/wenlng/node-captcha)                     | NodeJS CAPTCHA Library                                                                                                                                                                                        |
| [go-captcha-example](https://github.com/wenlng/go-captcha-example)         | Golang + Web + APP Example                                                                                                                                                                                    |
| [go-captcha-assets](https://github.com/wenlng/go-captcha-assets)           | Embedded Resource Assets for Golang                                                                                                                                                                           |
| [go-captcha](https://github.com/wenlng/go-captcha)                         | Golang CAPTCHA Library                                                                                                                                                                                        |
| [go-captcha-jslib](https://github.com/wenlng/go-captcha-jslib)             | JavaScript CAPTCHA Library                                                                                                                                                                                    |
| [go-captcha-vue](https://github.com/wenlng/go-captcha-vue)                 | Vue CAPTCHA Library                                                                                                                                                                                           |
| [go-captcha-react](https://github.com/wenlng/go-captcha-react)             | React CAPTCHA Library                                                                                                                                                                                         |
| [go-captcha-angular](https://github.com/wenlng/go-captcha-angular)         | Angular CAPTCHA Library                                                                                                                                                                                       |
| [go-captcha-svelte](https://github.com/wenlng/go-captcha-svelte)           | Svelte CAPTCHA Library                                                                                                                                                                                        |
| [go-captcha-solid](https://github.com/wenlng/go-captcha-solid)             | Solid CAPTCHA Library                                                                                                                                                                                         |
| [go-captcha-uni](https://github.com/wenlng/go-captcha-uni)                 | UniApp CAPTCHA, compatible with Apps, Mini-Programs, and Fast Apps                                                                                                                                            |
| [go-captcha-service](https://github.com/wenlng/go-captcha-service)         | GoCaptcha Service, supports binary and Docker image deployment, <br/>provides HTTP/gRPC interfaces,<br/> supports standalone and distributed modes (service discovery, load balancing, dynamic configuration) |
| [go-captcha-service-sdk](https://github.com/wenlng/go-captcha-service-sdk) | GoCaptcha Service SDK Toolkit, includes HTTP/gRPC request interfaces,<br/> supports static mode, service discovery, and load balancing.                                                                       |
| ...                                                                        |                                                                                                                                                                                                               |

<br/>

## Core Features

- **Diverse CAPTCHA Types**: Supports Click, Slide, Rotate, and Drag-Drop behavioral CAPTCHAs for different interaction scenarios.
- **Highly Customizable**: Flexible configuration of images, fonts, colors, angles, sizes, and behavior through options and resources.
- **Advanced Image Processing**: Supports dynamic generation of master images, thumbnails, puzzle tiles, masks, and shadow effects.
- **Modular Architecture**: Clear module boundaries for `click`, `slide`, `slide-region`, `rotate`, and shared base utilities.
- **TypeScript-Friendly Design**: Ships with TypeScript declarations and works with CommonJS, native ESM, and TypeScript imports.
- **Cross-Platform Integration**: Generated CAPTCHA images can be used in web applications, Node.js services, APIs, or hybrid app backends.

<br/>

## CAPTCHA Types

`node-captcha` supports the following four CAPTCHA types, each with its own interaction style, generation logic, and usage scenario:

1. **Click CAPTCHA**: Users click specified text or shape targets on the master image, supporting text mode and shape mode.
2. **Slide CAPTCHA**: Users slide a puzzle tile to the correct position on the master image, supporting basic mode and drag-drop mode.
3. **Drag-Drop CAPTCHA**: A variant of the Slide CAPTCHA, allowing freer tile movement over a larger interaction area.
4. **Rotate CAPTCHA**: Users rotate a thumbnail to visually align it with the master image angle.

<br/>

## Installation

```bash
npm install node-captcha
```

## Runtime Requirements

- Node.js 14+
- A platform supported by `@napi-rs/canvas`

## Importing Modules

### CommonJS

```js
const { ClickBuilder } = require('node-captcha');
const Click = require('node-captcha/click');
```

### Native ESM

```js
import { ClickBuilder } from 'node-captcha';
import * as Click from 'node-captcha/click';
```

### TypeScript

```ts
import { ClickBuilder, loadImageFromPath } from 'node-captcha';
import { withChars, withBackgrounds } from 'node-captcha/click';
```

## Package Exports

- `node-captcha`
- `node-captcha/click`
- `node-captcha/slide`
- `node-captcha/slide-region`
- `node-captcha/rotate`
- `node-captcha/base/tools` ← recommended for public image/font helpers
- `node-captcha/base/canvas-adapter` ← advanced adapter customization only

## Module Format Support

After build, the package publishes:

- CommonJS for `require()`
- Native ESM for `import`
- TypeScript declarations for both styles

## Base Utility Helpers

For normal consumers, prefer `loadImageFromPath`, `loadImageFromBuffer`, and `registerFontFromPath` from the main package entry, or use `node-captcha/base/tools` if you prefer subpath imports.

To keep consumers from importing `@napi-rs/canvas` directly, the package exposes public helper utilities under `node-captcha/base/tools`:

- `loadImageFromPath(path)`
- `loadImageFromBuffer(buffer)`
- `registerFontFromPath(path, fontFace)`

These helpers are built on top of the internal canvas adapter and are the recommended public API for loading images and registering fonts.

---

## Click CAPTCHA

Click CAPTCHA asks the user to click specific targets on the master image.

Modes:

- **Text Mode**: clickable characters
- **Shape Mode**: clickable icons or shapes

### How It Works

1. Generate the **master image** (`masterImage`) with random items.
2. Generate the **thumbnail image** (`thumbImage`) showing verification targets.
3. The frontend captures click coordinates.
4. The backend validates coordinates against the generated `dots` data.

### Example: Text Click CAPTCHA

```ts
import { ClickBuilder, loadImageFromPath } from 'node-captcha';
import {
  withBackgrounds,
  withChars,
  withRangeLen,
  withRangeVerifyLen,
} from 'node-captcha/click';
import { loadImageFromPath } from 'node-captcha/base/tools';

const builder = new ClickBuilder();

builder.setOptions(
  withRangeLen({ min: 4, max: 6 }),
  withRangeVerifyLen({ min: 2, max: 4 })
);

builder.setResources(
  withChars(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']),
  withBackgrounds([await loadImageFromPath('bg.png')])
);

const captcha = builder.make();
const data = await captcha.generate();

const dots = data.getData();
const masterImage = await data.getMasterImage().toBuffer();
const thumbImage = await data.getThumbImage().toBuffer();
```

### Example: Shape Click CAPTCHA

```ts
import { ClickBuilder, loadImageFromPath } from 'node-captcha';
import { withBackgrounds, withShapes } from 'node-captcha/click';
import { loadImageFromPath } from 'node-captcha/base/tools';

const builder = new ClickBuilder();

builder.setResources(
  withBackgrounds([await loadImageFromPath('bg.png')]),
  withShapes(
    new Map([
      ['star', await loadImageFromPath('star.png')],
      ['heart', await loadImageFromPath('heart.png')],
      ['moon', await loadImageFromPath('moon.png')],
      ['cloud', await loadImageFromPath('cloud.png')],
      ['leaf', await loadImageFromPath('leaf.png')],
      ['sun', await loadImageFromPath('sun.png')],
    ])
  )
);

const captcha = builder.makeShape();
const data = await captcha.generate();
```

### Create Instance

- `builder.make()` → text click CAPTCHA
- `builder.makeShape()` → shape click CAPTCHA

### Click Options

| Option | Description |
|---|---|
| `withFontDPI(number)` | Set font DPI scale |
| `withImageSize({ width, height })` | Set master image size |
| `withRangeLen({ min, max })` | Set random item count range |
| `withRangeAnglePos([{ min, max }, ...])` | Set item rotation ranges |
| `withRangeSize({ min, max })` | Set rendered item size range |
| `withRangeColors(string[])` | Set master foreground colors |
| `withDisplayShadow(boolean)` | Enable or disable text shadow |
| `withShadowColor(string)` | Set shadow color |
| `withShadowPoint({ x, y })` | Set shadow offset |
| `withImageAlpha(number)` | Set master background alpha |
| `withRangeThumbImageSize({ width, height })` | Set thumbnail size |
| `withRangeVerifyLen({ min, max })` | Set verification target count |
| `withDisabledRangeVerifyLen(boolean)` | Verify all generated items |
| `withRangeThumbSize({ min, max })` | Set thumbnail item size range |
| `withRangeThumbColors(string[])` | Set thumbnail foreground colors |
| `withRangeThumbBgColors(string[])` | Set generated thumbnail background colors |
| `withRangeThumbBgDistort(number)` | Set thumbnail distortion level |
| `withRangeThumbBgCirclesNum(number)` | Set background circle count |
| `withRangeThumbBgSlimLineNum(number)` | Set background line count |
| `withIsThumbNonDeformAbility(boolean)` | Prevent thumbnail shapes from deforming |
| `withThumbDisturbAlpha(number)` | Set thumbnail noise alpha |
| `withUseShapeOriginalColor(boolean)` | Keep original shape colors |

### Click Resources

| Resource | Description |
|---|---|
| `withChars(string[])` | Set text seeds |
| `withShapes(Map<string, Image>)` | Set shape seeds |
| `withFonts(any[])` | Set font resources |
| `withBackgrounds(any[])` | Set master backgrounds |
| `withThumbBackgrounds(any[])` | Set thumbnail backgrounds |

### Click Captcha Data

| Method | Description |
|---|---|
| `getData()` | Returns `Map<number, Dot>` |
| `getMasterImage()` | Returns master image data |
| `getThumbImage()` | Returns thumbnail image data |

### Click Validation

```ts
import { validate as validateClick } from 'node-captcha/click';
const ok = validateClick(srcX, srcY, x, y, width, height, padding);
```

---

## Slide CAPTCHA / Drag-Drop CAPTCHA

Slide CAPTCHA asks the user to move a tile into the correct position.

Modes:

- **Basic Mode**: horizontal slide with fixed Y-axis behavior
- **Drag-Drop Mode**: freer drag positioning

### Example

```ts
import { SlideBuilder, loadImageFromPath } from 'node-captcha';
import { withBackgrounds, withGraphImages } from 'node-captcha/slide';
import { loadImageFromPath } from 'node-captcha/base/tools';

const builder = new SlideBuilder();

builder.setResources(
  withBackgrounds([await loadImageFromPath('bg.png')]),
  withGraphImages([
    {
      overlayImage: await loadImageFromPath('tile.png'),
      shadowImage: await loadImageFromPath('tile-shadow.png'),
      maskImage: await loadImageFromPath('tile-mask.png'),
    },
  ])
);

const captcha = builder.make();
const data = await captcha.generate();
```

### Drag-Drop Example

```ts
import { SlideRegionBuilder } from 'node-captcha/slide-region';

const builder = new SlideRegionBuilder();
const captcha = builder.makeDragDrop();
```

### Create Instance

- `builder.make()` → basic slide CAPTCHA
- `builder.makeDragDrop()` → drag-drop CAPTCHA

### Slide Options

| Option | Description |
|---|---|
| `withImageSize({ width, height })` | Set master image size |
| `withImageAlpha(number)` | Set tile and shadow alpha |
| `withRangeGraphSize({ min, max })` | Set block size range |
| `withRangeGraphAnglePos([{ min, max }, ...])` | Set block angle ranges |
| `withGenGraphNumber(number)` | Set number of generated blocks |
| `withEnableGraphVerticalRandom(boolean)` | Enable random vertical placement |
| `withRangeDeadZoneDirections(DeadZoneDirectionType[])` | Control dead-zone direction selection |

### Slide Resources

| Resource | Description |
|---|---|
| `withBackgrounds(any[])` | Set master backgrounds |
| `withGraphImages(GraphImage[])` | Set tile, shadow, and mask resources |

### Slide Captcha Data

| Method | Description |
|---|---|
| `getData()` | Returns `Block` |
| `getMasterImage()` | Returns master image data |
| `getTileImage()` | Returns tile image data |

### Slide Validation

```ts
import { validate as validateSlide } from 'node-captcha/slide';
const ok = validateSlide(srcX, srcY, x, y, padding);
```

### Drag-Drop Alias Module

`node-captcha/slide-region` also provides:

- `SlideRegionBuilder`
- `SlideRegionCaptcha`
- `newSlideRegionBuilder()`

---

## Rotate CAPTCHA

Rotate CAPTCHA asks the user to rotate a thumbnail image until it visually matches the master image.

### Example

```ts
import { RotateBuilder, loadImageFromPath } from 'node-captcha';
import { withImages, withRangeAnglePos } from 'node-captcha/rotate';
import { loadImageFromPath } from 'node-captcha/base/tools';

const builder = new RotateBuilder();

builder.setOptions(
  withRangeAnglePos([{ min: 30, max: 330 }])
);

builder.setResources(
  withImages([
    await loadImageFromPath('rotate-bg-1.png'),
    await loadImageFromPath('rotate-bg-2.png'),
  ])
);

const captcha = builder.make();
const data = await captcha.generate();
```

### Rotate Options

| Option | Description |
|---|---|
| `withImageSquareSize(number)` | Set square master image size |
| `withRangeAnglePos([{ min, max }, ...])` | Set random rotation ranges |
| `withRangeThumbImageSquareSize(number[])` | Set candidate thumbnail sizes |
| `withThumbImageAlpha(number)` | Set thumbnail alpha |

### Rotate Resources

| Resource | Description |
|---|---|
| `withImages(any[])` | Set rotate images |

### Rotate Captcha Data

| Method | Description |
|---|---|
| `getData()` | Returns rotate `Block` |
| `getMasterImage()` | Returns master image data |
| `getThumbImage()` | Returns thumbnail image data |

### Rotate Validation

```ts
import { validate as validateRotate } from 'node-captcha/rotate';
const ok = validateRotate(userAngle, targetAngle, padding);
```

---

## Validation Helpers from Main Entry

```ts
import { validateClick, validateSlide, validateRotate } from 'node-captcha';
```

## Custom Canvas Adapter

```ts
import { setCanvasAdapter } from 'node-captcha/base/canvas-adapter';

setCanvasAdapter({
  createCanvas: (width, height) => {
    throw new Error('Not implemented');
  },
  loadImage: async () => {
    throw new Error('Not implemented');
  },
  getContext: () => {
    throw new Error('Not implemented');
  },
});
```

## Compatibility Notes

The main compatibility constraint is the native rendering dependency:

- installation support follows `@napi-rs/canvas`
- if upstream provides a binary for the target OS and CPU, installation is usually smooth

## License

Apache-2.0
