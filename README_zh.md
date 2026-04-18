<div align="center">
<img width="120" style="padding-top: 50px; margin: 0;" src="https://github.com/wenlng/git-assets/blob/master/go-captcha/gocaptcha_logo.svg?raw=true"/>
<h1 style="margin: 0; padding: 0">GoCaptcha</h1>
<p>Node.js 行为验证码</p>
<a href="https://www.npmjs.com/package/node-captcha"><img src="https://img.shields.io/npm/v/node-captcha.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/Node-%3E%3D14-green.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/TypeScript-Supported-blue.svg"/></a>
<a href="./package.json"><img src="https://img.shields.io/badge/License-Apache2.0-green.svg"/></a>
<a href="./README.md"><img src="https://img.shields.io/badge/CJS%20%2B%20ESM-Supported-orange.svg"/></a>
<a href="https://github.com/wenlng/node-captcha"><img src="https://img.shields.io/github/stars/wenlng/node-captcha.svg"/></a>
<a href="https://github.com/wenlng/node-captcha"><img src="https://img.shields.io/github/last-commit/wenlng/node-captcha.svg"/></a>
</div>

<br/>

> [English](README.md) | 中文

<p style="text-align: center"><a style="font-weight: bold" href="./README.md">node-captcha</a> 是一个功能强大、模块化且高度可定制的 Node.js 行为式验证码库，支持多种交互式验证码类型：点选（Click）、滑动（Slide）、拖拽（Drag-Drop）和旋转（Rotate）。</p>

<p style="text-align: center"> ⭐️ 如果能帮助到你，请随手给点一个 star</p>

<div align="center">
<img src="https://github.com/wenlng/git-assets/blob/master/go-captcha/go-captcha-v2.jpg?raw=true" alt="Poster">
</div>

<br/>
<hr/>
<br/>


## 项目生态

| 名称                                                                         | 描述                                                                                          |
|----------------------------------------------------------------------------|---------------------------------------------------------------------------------------------|
| [document](http://gocaptcha.wencodes.com)                                  | GoCaptcha 文档                                                                                |
| [online demo](http://gocaptcha.wencodes.com/demo/)                         | GoCaptcha 在线演示                                                                              |
| [node-captcha](https://github.com/wenlng/node-captcha)                     | NodeJS 验证码                                                                                  |
| [go-captcha-example](https://github.com/wenlng/go-captcha-example)         | Golang + 前端 + APP实例                                                                         |
| [go-captcha-assets](https://github.com/wenlng/go-captcha-assets)           | Golang 内嵌素材资源                                                                               |
| [go-captcha](https://github.com/wenlng/go-captcha)                         | Golang 验证码                                                                                  |
| [go-captcha-jslib](https://github.com/wenlng/go-captcha-jslib)             | Javascript 验证码                                                                              |
| [go-captcha-vue](https://github.com/wenlng/go-captcha-vue)                 | Vue 验证码                                                                                     |
| [go-captcha-react](https://github.com/wenlng/go-captcha-react)             | React 验证码                                                                                   |
| [go-captcha-angular](https://github.com/wenlng/go-captcha-angular)         | Angular 验证码                                                                                 |
| [go-captcha-svelte](https://github.com/wenlng/go-captcha-svelte)           | Svelte 验证码                                                                                  |
| [go-captcha-solid](https://github.com/wenlng/go-captcha-solid)             | Solid 验证码                                                                                   |
| [go-captcha-uni](https://github.com/wenlng/go-captcha-uni)                 | UniApp 验证码，兼容 App、小程序、快应用等                                                                  |
| [go-captcha-service](https://github.com/wenlng/go-captcha-service)         | GoCaptcha 服务，支持二进制、Docker镜像等方式部署，<br/> 提供 HTTP/GRPC 方式访问接口，<br/>可用单机模式和分布式（服务发现、负载均衡、动态配置等） |
| [go-captcha-service-sdk](https://github.com/wenlng/go-captcha-service-sdk) | GoCaptcha 服务SDK工具包，包含 HTTP/GRPC 请求服务接口，<br/>支持静态模式、服务发现、负载均衡                                |
| ...                                                                        |                                                                                             |

<br/>


## 核心特性

- **多样化验证码类型**：支持点选、滑动、旋转和拖拽四种行为式验证码，适配不同交互场景。
- **高度可定制化**：通过配置项和资源项灵活控制图像、字体、颜色、角度、尺寸以及行为规则。
- **高级图像处理**：支持主图、缩略图、拼图块、遮罩和阴影等图像内容的动态生成。
- **模块化架构**：`click`、`slide`、`slide-region`、`rotate` 与基础模块边界清晰，便于维护与扩展。
- **TypeScript 友好设计**：自带类型声明，并支持 CommonJS、原生 ESM 与 TypeScript 导入。
- **跨平台集成能力**：生成的验证码图像可直接用于 Web 应用、Node.js 服务端接口或混合应用后端。

<br/>

## 验证码类型

`node-captcha` 支持以下四种验证码类型，每种类型都有不同的交互方式、生成逻辑和适用场景：

1. **点选验证码（Click）**：用户在主图中点击指定文字或图形目标，支持文本模式和图形模式。
2. **滑动验证码（Slide）**：用户将拼图块滑动到主图中的正确位置，支持基础模式和拖拽模式。
3. **拖拽验证码（DragDrop）**：滑动验证码的变体，允许拼图块在更大交互区域内自由拖动。
4. **旋转验证码（Rotate）**：用户旋转缩略图，使其在视觉上与主图角度对齐。

<br/>

## 安装

```bash
npm install node-captcha
```

## 运行要求

- Node.js 14+
- 当前平台需要被 `@napi-rs/canvas` 支持

## 模块引入方式

### CommonJS

```js
const { ClickBuilder } = require('node-captcha');
const Click = require('node-captcha/click');
```

### 原生 ESM

```js
import { ClickBuilder } from 'node-captcha';
import * as Click from 'node-captcha/click';
```

### TypeScript

```ts
import { ClickBuilder, loadImageFromPath } from 'node-captcha';
import { withChars, withBackgrounds } from 'node-captcha/click';
```

## 包导出入口

- `node-captcha`
- `node-captcha/click`
- `node-captcha/slide`
- `node-captcha/slide-region`
- `node-captcha/rotate`
- `node-captcha/base/tools` ← 推荐给普通用户使用的图片/字体工具
- `node-captcha/base/canvas-adapter` ← 仅建议高级自定义适配场景使用

## 模块格式支持

构建后会发布以下产物：

- 供 `require()` 使用的 CommonJS 产物
- 供 `import` 使用的原生 ESM 产物
- 供两者共用的 TypeScript 类型声明

## Base 工具封装

对于普通使用者，优先直接从主入口使用 `loadImageFromPath`、`loadImageFromBuffer`、`registerFontFromPath`；如果你更偏好子路径导入，也可以使用 `node-captcha/base/tools`。

为了避免业务方直接导入 `@napi-rs/canvas`，本库在 `node-captcha/base/tools` 下提供了公开工具方法：

- `loadImageFromPath(path)`
- `loadImageFromBuffer(buffer)`
- `registerFontFromPath(path, fontFace)`

这些工具基于内部 canvas adapter 实现，建议作为对外公共 API 使用，用于加载图片和注册字体。

---

## 点选验证码（Click）

点选验证码要求用户在主图上点击指定目标。

支持两种模式：

- **文本模式**：点击字符目标
- **图形模式**：点击图形或图标目标

### 工作原理

1. 生成包含随机内容的**主图**（`masterImage`）
2. 生成展示校验目标的**缩略图**（`thumbImage`）
3. 前端采集用户点击坐标
4. 后端使用生成时返回的 `dots` 数据进行校验

### 示例：文本点选验证码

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

### 示例：图形点选验证码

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

### 创建实例

- `builder.make()` → 文本点选验证码
- `builder.makeShape()` → 图形点选验证码

### 点选验证码配置项

| 配置项 | 说明 |
|---|---|
| `withFontDPI(number)` | 设置文本渲染使用的 DPI 缩放 |
| `withImageSize({ width, height })` | 设置主图尺寸 |
| `withRangeLen({ min, max })` | 设置随机内容数量范围 |
| `withRangeAnglePos([{ min, max }, ...])` | 设置内容随机旋转角度范围 |
| `withRangeSize({ min, max })` | 设置内容渲染大小范围 |
| `withRangeColors(string[])` | 设置主图前景色范围 |
| `withDisplayShadow(boolean)` | 是否显示文字阴影 |
| `withShadowColor(string)` | 设置阴影颜色 |
| `withShadowPoint({ x, y })` | 设置阴影偏移 |
| `withImageAlpha(number)` | 设置主图背景透明度 |
| `withRangeThumbImageSize({ width, height })` | 设置缩略图尺寸 |
| `withRangeVerifyLen({ min, max })` | 设置校验目标数量范围 |
| `withDisabledRangeVerifyLen(boolean)` | 校验所有已生成项目 |
| `withRangeThumbSize({ min, max })` | 设置缩略图内容大小范围 |
| `withRangeThumbColors(string[])` | 设置缩略图前景色范围 |
| `withRangeThumbBgColors(string[])` | 设置缩略图生成背景色范围 |
| `withRangeThumbBgDistort(number)` | 设置缩略图背景扭曲等级 |
| `withRangeThumbBgCirclesNum(number)` | 设置背景圆点数量 |
| `withRangeThumbBgSlimLineNum(number)` | 设置背景线条数量 |
| `withIsThumbNonDeformAbility(boolean)` | 防止缩略图图形变形 |
| `withThumbDisturbAlpha(number)` | 设置缩略图干扰透明度 |
| `withUseShapeOriginalColor(boolean)` | 图形模式下保留原始图形颜色 |

### 点选验证码资源项

| 资源项 | 说明 |
|---|---|
| `withChars(string[])` | 设置文本种子 |
| `withShapes(Map<string, Image>)` | 设置图形种子 |
| `withFonts(any[])` | 设置字体资源 |
| `withBackgrounds(any[])` | 设置主图背景 |
| `withThumbBackgrounds(any[])` | 设置缩略图背景 |

### 点选验证码返回数据

| 方法 | 说明 |
|---|---|
| `getData()` | 返回 `Map<number, Dot>` 校验数据 |
| `getMasterImage()` | 返回主图图像数据 |
| `getThumbImage()` | 返回缩略图图像数据 |

### 点选验证码校验

```ts
import { validate as validateClick } from 'node-captcha/click';
const ok = validateClick(srcX, srcY, x, y, width, height, padding);
```

---

## 滑动验证码 / 拖拽验证码（Slide / Drag-Drop）

滑动验证码要求用户将拼图块移动到正确位置。

支持两种模式：

- **基础模式**：沿固定 Y 轴滑动
- **拖拽模式**：允许更自由的拖拽定位

### 示例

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

### 拖拽模式示例

```ts
import { SlideRegionBuilder } from 'node-captcha/slide-region';

const builder = new SlideRegionBuilder();
const captcha = builder.makeDragDrop();
```

### 创建实例

- `builder.make()` → 基础滑动验证码
- `builder.makeDragDrop()` → 拖拽验证码

### 滑动验证码配置项

| 配置项 | 说明 |
|---|---|
| `withImageSize({ width, height })` | 设置主图尺寸 |
| `withImageAlpha(number)` | 设置拼图块及阴影透明度 |
| `withRangeGraphSize({ min, max })` | 设置拼图块大小范围 |
| `withRangeGraphAnglePos([{ min, max }, ...])` | 设置拼图块角度范围 |
| `withGenGraphNumber(number)` | 设置主图生成的候选拼图块数量 |
| `withEnableGraphVerticalRandom(boolean)` | 启用纵向随机布局 |
| `withRangeDeadZoneDirections(DeadZoneDirectionType[])` | 控制禁区方向选择范围 |

### 滑动验证码资源项

| 资源项 | 说明 |
|---|---|
| `withBackgrounds(any[])` | 设置主图背景 |
| `withGraphImages(GraphImage[])` | 设置拼图、阴影、遮罩资源 |

### 滑动验证码返回数据

| 方法 | 说明 |
|---|---|
| `getData()` | 返回 `Block` 校验数据 |
| `getMasterImage()` | 返回主图图像数据 |
| `getTileImage()` | 返回拼图块图像数据 |

### 滑动验证码校验

```ts
import { validate as validateSlide } from 'node-captcha/slide';
const ok = validateSlide(srcX, srcY, x, y, padding);
```

### 拖拽别名模块

`node-captcha/slide-region` 还额外提供：

- `SlideRegionBuilder`
- `SlideRegionCaptcha`
- `newSlideRegionBuilder()`

---

## 旋转验证码（Rotate）

旋转验证码要求用户旋转缩略图，使其与主图在视觉上保持一致。

### 示例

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

### 旋转验证码配置项

| 配置项 | 说明 |
|---|---|
| `withImageSquareSize(number)` | 设置主图正方形尺寸 |
| `withRangeAnglePos([{ min, max }, ...])` | 设置随机旋转角度范围 |
| `withRangeThumbImageSquareSize(number[])` | 设置缩略图候选尺寸 |
| `withThumbImageAlpha(number)` | 设置缩略图透明度 |

### 旋转验证码资源项

| 资源项 | 说明 |
|---|---|
| `withImages(any[])` | 设置旋转验证码背景图 |

### 旋转验证码返回数据

| 方法 | 说明 |
|---|---|
| `getData()` | 返回旋转 `Block` 校验数据 |
| `getMasterImage()` | 返回主图图像数据 |
| `getThumbImage()` | 返回缩略图图像数据 |

### 旋转验证码校验

```ts
import { validate as validateRotate } from 'node-captcha/rotate';
const ok = validateRotate(userAngle, targetAngle, padding);
```

---

## 主入口校验方法

```ts
import { validateClick, validateSlide, validateRotate } from 'node-captcha';
```

## 自定义 Canvas 适配器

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

## 兼容性说明

主要兼容性约束来自原生渲染依赖：

- 安装兼容性取决于 `@napi-rs/canvas`
- 如果上游提供了当前平台的预编译二进制，通常安装会比较顺利

## License

Apache-2.0
