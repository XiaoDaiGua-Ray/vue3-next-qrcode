<p align="center">
  <a href="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode">
    <img width="160" src="https://avatars.githubusercontent.com/u/51957438?v=4" alt="vue3-next-qrcode">
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue3-next-qrcode?activeTab=readme"><img src="https://img.shields.io/npm/v/vue3-next-qrcode.svg" alt="npm package"></a>
  <a href="#微信小程序"><img src="https://img.shields.io/badge/微信小程序-Canvas_2D-07C160?logo=wechat&amp;logoColor=white" alt="微信小程序 · Canvas 2D"></a>
  <a href="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/blob/main/LICENSE"><img src="https://img.shields.io/github/license/XiaoDaiGua-Ray/vue3-next-qrcode" alt="license"></a>
</p>

<div align="center">

# vue3-next-qrcode

[English](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/blob/main/README.md) | 简体中文

支持 **Vue 3** 和[**微信小程序**](#微信小程序)的二维码生成库。

网页端可用 Vue 组件或 `useQRCode`，原生微信小程序可直接用 Canvas 2D 绘制静态二维码，无需 Vue 或 DOM。

</div>

## 效果预览

<table align="center">
  <tr>
    <th>Vue 3 · GIF 背景与自定义样式</th>
    <th><a href="#微信小程序">微信小程序 · Canvas 2D</a></th>
  </tr>
  <tr>
    <td align="center">
      <img width="200" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/q1.gif" alt="带 GIF 背景的二维码"><br>
      <img width="200" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/q2.png" alt="自定义样式二维码">
    </td>
    <td align="center">
      <img width="232" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/weapp-demo.gif" alt="微信小程序切换中文、网址和 M、H 纠错等级，二维码随之更新">
    </td>
  </tr>
</table>

右侧动图演示了小程序如何在切换中文与表情、网址或纠错等级（M / H）时重新生成静态二维码。

## 为什么用它

- **微信小程序** — 原生项目只需复制一个 `dist/weapp.js` 文件，也可从 `vue3-next-qrcode/weapp` 导入 `drawQRCode`。[查看 Canvas 2D 示例](#微信小程序)
- **Vue 3** — 组件和组合式函数支持 Logo、图片或 GIF 背景、自定义点样式、加载和错误状态及下载。
- 根入口在 Nuxt 等 SSR 框架中可以安全导入。
- 渲染核心按需懒加载，GIF parser/encoder 只在使用 GIF 背景时加载。
- GIF 渲染带资源保护并按需加载；当前包构建使用已验证的主线程渲染路径。
- 使用 TypeScript 编写，提供组件、composable 和实例类型。

## 安装

```bash
pnpm add vue3-next-qrcode
```

```bash
npm install vue3-next-qrcode
```

支持 Vue `3.0.1` 及以上版本，peer 范围继续保持 `^3.0.1`。

## 快速开始

```vue
<script setup lang="ts">
import { Vue3NextQrcode } from 'vue3-next-qrcode'
import 'vue3-next-qrcode/style.css'
</script>

<template>
  <Vue3NextQrcode text="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode" />
</template>
```

如果你更喜欢全局注册：

```ts
import { createApp } from 'vue'
import Vue3NextQrcode from 'vue3-next-qrcode'
import 'vue3-next-qrcode/style.css'
import App from './App.vue'

createApp(App).use(Vue3NextQrcode).mount('#app')
```

## 常见用法

### 自定义大小和颜色

```vue
<script setup lang="ts">
import { QRErrorCorrectLevel } from 'vue3-next-qrcode'
</script>

<template>
  <Vue3NextQrcode
    text="Hello QR"
    :size="240"
    :margin="16"
    colorDark="#111827"
    colorLight="#ffffff"
    :correctLevel="QRErrorCorrectLevel.H"
  />
</template>
```

### 中间添加 Logo

```vue
<Vue3NextQrcode
  text="https://example.com"
  logoImage="https://example.com/logo.png"
  :logoScale="0.28"
  :logoMargin="8"
  :logoCornerRadius="6"
/>
```

### GIF 背景

```vue
<script setup lang="ts">
const gifUrl = 'https://example.com/background.gif'
</script>

<template>
  <Vue3NextQrcode
    text="动态二维码"
    :gifBackgroundURL="gifUrl"
    :dotScale="0.5"
    colorDark="#64d9d6"
  />
</template>
```

普通二维码不会加载 GIF parser 和 encoder 代码。只有使用 `gifBackgroundURL` 或 `gifBackground` 时才会按需加载。

### 加载和错误状态

```vue
<template>
  <Vue3NextQrcode text="loading" status="loading" />

  <Vue3NextQrcode
    text="expired"
    status="error"
    errorDescription="二维码已过期"
    errorActionDescription="重新加载"
    :onReload="refreshQRCode"
  />
</template>
```

默认 UI 不够时可以使用插槽：

```vue
<Vue3NextQrcode text="loading" status="loading">
  <template #loading>
    <span>生成中...</span>
  </template>
</Vue3NextQrcode>
```

### 下载二维码

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { QRCodeInst } from 'vue3-next-qrcode'

const qrcodeRef = ref<QRCodeInst>()

const download = () => {
  qrcodeRef.value?.downloadQRCode('qrcode.png')
}
</script>

<template>
  <Vue3NextQrcode ref="qrcodeRef" text="下载我" />
  <button @click="download">下载</button>
</template>
```

## Nuxt 4 和 SSR

包入口可以在 SSR 阶段安全导入。二维码图片生成仍然依赖浏览器 Canvas，因此组件渲染请放到 `<ClientOnly>` 或等价的客户端边界中。

```vue
<template>
  <ClientOnly>
    <QRCodeClient text="Hello Nuxt" />
    <template #fallback>
      <span>二维码加载中...</span>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { QRCodeClient } from 'vue3-next-qrcode/client'
import 'vue3-next-qrcode/style.css'
</script>
```

也可以对特定路由关闭 SSR：

```ts
export default defineNuxtConfig({
  routeRules: {
    '/qrcode': { ssr: false },
  },
})
```

Nuxt 4 项目应把页面或组件放在 `app/pages/` 或 `app/components/` 下，并显式导入
`vue3-next-qrcode/style.css`。Nuxt 会从服务端构建中 tree-shake 掉 `<ClientOnly>`
默认插槽，因此只由内部组件引入的 CSS 不一定出现在首屏 HTML 中；建议同时提供
`#fallback`，保证 SSR 占位稳定并减少布局抖动。多数项目不需要 `transpile`、alias
或 `optimizeDeps` 配置。

参考官方 [Nuxt `<ClientOnly>` 文档](https://nuxt.com/docs/4.x/api/components/client-only)
和 [Nuxt 4 升级指南](https://nuxt.com/docs/4.x/getting-started/upgrade)。

## 编程式生成

当你只想拿到二维码图片，而不想使用组件内置 UI 时，可以使用 `useQRCode`。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { QRCodeGenerationCancelledError, useQRCode } from 'vue3-next-qrcode'

const text = ref('Hello from useQRCode')
const { qrcodeURL, isLoading, status, error, generate, cancel, reset } =
  useQRCode({ concurrency: 'latest' })

const create = async () => {
  try {
    await generate({ text: text.value, size: 300, margin: 20 })
  } catch (cause) {
    if (!(cause instanceof QRCodeGenerationCancelledError)) throw cause
  }
}
</script>

<template>
  <input v-model="text" />
  <button :disabled="isLoading" @click="create">
    {{ isLoading ? '生成中...' : '生成' }}
  </button>
  <button @click="cancel">取消</button>
  <button @click="reset">重置</button>

  <p>状态：{{ status }}</p>
  <p v-if="error">{{ error.message }}</p>
  <img v-if="typeof qrcodeURL === 'string'" :src="qrcodeURL" alt="二维码" />
</template>
```

### `useQRCode` 返回值

```ts
function useQRCode(): {
  qrcodeURL: Ref<string | ArrayBuffer | Uint8Array | undefined>
  isLoading: Ref<boolean>
  status: Ref<'idle' | 'loading' | 'success' | 'error' | 'cancelled'>
  error: Ref<Error | null>
  generate: (
    options: UseQRCodeOptions,
  ) => Promise<string | ArrayBuffer | Uint8Array | undefined>
  canDownload: ComputedRef<boolean>
  download: (fileName?: string) => Promise<void>
  cancel: () => void
  reset: () => void
  clear: () => void
  dispose: () => void
}
```

`useQRCode({ defaultOptions, concurrency })` 支持兼容默认值 `reject` 和
`latest`。当 `defaultOptions.text` 完整提供时，可以无参数调用 `generate()`。
被替代、取消或 dispose 的调用会以 `QRCodeGenerationCancelledError` 拒绝。
`cancel()` 保留上一次成功图片；`reset()` 清空结果；`clear()` 继续作为
`reset()` 的兼容别名。Vue 作用域中的 Hook 会自动 dispose，也可以显式调用。

如果只需要复用下载行为，也可以直接使用导出的 `useQRCodeDownload(sourceRef)`。需要清理共享 GIF URL 缓存时，调用 `clearQRCodeGIFCache()`。

### 响应式生成

`useReactiveQRCode` 接受选项 ref 或 getter。组件挂载后自动生成，输入变化时只保留最新结果，空文本会清空结果。SSR 初始状态为 `idle`。在组件和响应式作用域外使用时，请主动调用 `dispose()`。下载 Hook 也支持 getter，例如 `useQRCodeDownload(() => qrcodeURL.value)`。

```ts
import { ref } from 'vue'
import { useReactiveQRCode } from 'vue3-next-qrcode'

const text = ref('Hello')
const { qrcodeURL, error, download } = useReactiveQRCode(() => ({
  text: text.value,
  size: 240,
}))
```

## 微信小程序

<p align="center">
  <img width="280" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/weapp.png" alt="微信开发者工具模拟器中生成的中文与表情二维码">
  <br>
  <em>微信开发者工具模拟器 · 基础库 3.8.1 · 扫码可核对输入框中的中文和表情</em>
</p>

用微信开发者工具直接导入 [examples/weapp](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/tree/main/examples/weapp) 即可运行示例，无需构建 npm。

支持 npm 子路径的构建工具可以使用 `import { drawQRCode } from 'vue3-next-qrcode/weapp'`。原生小程序可把包内 `dist/weapp.js` 复制到小程序根目录的 `utils/weapp.js`，在 `pages/index/index` 页面使用以下代码。独立文件无需 Vue 或 DOM，生成普通静态二维码，支持颜色、纠错等级、版本和掩码。微信小程序码、Logo、GIF 和浏览器下载功能不在此入口内。

```xml
<!-- index.wxml -->
<canvas type="2d" id="qr" style="width: 240px; height: 240px" />
```

```js
// index.js
const { drawQRCode } = require('../../utils/weapp.js')

Page({
  onReady() {
    wx.createSelectorQuery()
      .select('#qr')
      .fields({ node: true, size: true })
      .exec(([{ node, width, height }]) => {
        const info = wx.getWindowInfo && wx.getWindowInfo()
        const pixelRatio = (info && info.pixelRatio) || 2
        node.width = Math.round(width * pixelRatio)
        node.height = Math.round(height * pixelRatio)
        drawQRCode(node, { text: 'Hello 微信', colorDark: '#123456' })
      })
  },
})
```

## 包导出

```ts
import {
  Vue3NextQrcode,
  useQRCode,
  useQRCodeDownload,
  useReactiveQRCode,
  clearQRCodeGIFCache,
} from 'vue3-next-qrcode'
import { QRCodeClient } from 'vue3-next-qrcode/client'
import 'vue3-next-qrcode/style.css'
```

旧样式路径仍然保留：

```ts
import 'vue3-next-qrcode/es/style.css'
import 'vue3-next-qrcode/lib/style.css'
```

## Props

| Prop                     | 类型                                | 默认值                        | 说明                                                                        |
| ------------------------ | ----------------------------------- | ----------------------------- | --------------------------------------------------------------------------- |
| `text`                   | `string`                            | 必填                          | 编码到二维码里的文本。                                                      |
| `size`                   | `number`                            | `160`                         | 二维码尺寸，单位像素。                                                      |
| `margin`                 | `number`                            | `12`                          | 二维码主体周围的安静区边距。                                                |
| `correctLevel`           | `0 \| 1 \| 2 \| 3`                  | `1`                           | 纠错级别映射：`L=1`、`M=0`、`Q=3`、`H=2`，推荐使用 `QRErrorCorrectLevel`。  |
| `watchText`              | `boolean`                           | `true`                        | `text` 变化时自动重新渲染。                                                 |
| `status`                 | `'loading' \| 'error' \| 'success'` | `undefined`                   | 展示加载或错误状态。                                                        |
| `colorDark`              | `string`                            | `'#000000'`                   | 二维码模块颜色。                                                            |
| `colorLight`             | `string`                            | `'#ffffff'`                   | 二维码背景颜色。                                                            |
| `autoColor`              | `boolean`                           | `true`                        | 尽可能根据图片/GIF 背景推导二维码颜色。                                     |
| `backgroundImage`        | `string`                            | `undefined`                   | 静态背景图 URL 或 data URL。                                                |
| `backgroundDimming`      | `string`                            | `'rgba(0, 0, 0, 0)'`          | 背景图上方的遮罩颜色。                                                      |
| `gifBackgroundURL`       | `string`                            | `undefined`                   | GIF 背景 URL。                                                              |
| `gifBackground`          | `ArrayBuffer`                       | `undefined`                   | GIF 背景二进制数据。                                                        |
| `logoImage`              | `string`                            | `undefined`                   | 中间 Logo 图片 URL 或 data URL。                                            |
| `logoScale`              | `number`                            | `0.4`                         | Logo 相对二维码尺寸的比例。                                                 |
| `logoMargin`             | `number`                            | `6`                           | Logo 边距，单位像素。                                                       |
| `logoCornerRadius`       | `number`                            | `8`                           | Logo 圆角，单位像素。                                                       |
| `dotScale`               | `number`                            | `undefined`                   | 可选全局点阵比例 `(0, 1]`；显式设置时覆盖 data/timing/alignment 比例。      |
| `whiteMargin`            | `boolean`                           | `true`                        | 使用白色安静区，而不是透明安静区。                                          |
| `components`             | `ComponentOptions`                  | 内置默认值                    | 精细控制二维码局部样式。                                                    |
| `maskPattern`            | `number`                            | `undefined`                   | 强制指定 `0` 到 `7` 的 QR mask pattern，一般无需设置。                      |
| `version`                | `number`                            | `undefined`                   | 强制指定 QR version，范围 `1` 到 `40`，一般无需设置。                       |
| `defineProvider`         | `Partial<DefineProvider>`           | `undefined`                   | 当前组件的 CSS 变量覆盖。                                                   |
| `maskColor`              | `string`                            | `'rgba(255, 255, 255, 0.96)'` | 加载/错误遮罩颜色。                                                         |
| `errorDescription`       | `string \| VNode`                   | `'二维码已过期'`              | 错误状态描述。                                                              |
| `errorActionDescription` | `string`                            | `'重新加载'`                  | 错误操作文案。                                                              |
| `onSuccess`              | `(result) => void` 或数组           | `null`                        | 生成成功后触发，结果为 `string \| ArrayBuffer \| Uint8Array \| undefined`。 |
| `onError`                | `(error) => void` 或数组            | `null`                        | 生成失败后触发。                                                            |
| `onReload`               | `() => void` 或数组                 | `null`                        | 点击内置错误操作时触发。                                                    |

在 SFC 模板中，你可以按项目习惯使用 camelCase（`gifBackgroundURL`）或 kebab-case（`gif-background-url`）。

## 插槽和实例方法

| 插槽          | 说明                 |
| ------------- | -------------------- |
| `loading`     | 自定义加载状态。     |
| `errorAction` | 自定义错误操作区域。 |

```ts
interface QRCodeInst {
  downloadQRCode: (fileName?: string) => Promise<void>
}
```

## CSS 变量

| 区域      | 变量                                                                                                                                                                                        |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 尺寸      | `--r-qrcode-width`、`--r-qrcode-height`                                                                                                                                                     |
| 容器      | `--r-qrcode-background-color`、`--r-qrcode-border-width`、`--r-qrcode-border-style`、`--r-qrcode-border-color`、`--r-qrcode-border-radius`、`--r-qrcode-overflow`、`--r-qrcode-font-family` |
| 图片/遮罩 | `--r-qrcode-image-object-fit`、`--r-qrcode-mask-color`                                                                                                                                      |
| Loading   | `--r-qrcode-loading-spinner-size`、`--r-qrcode-loading-spinner-border-width`、`--r-qrcode-loading-spinner-color`、`--r-qrcode-loading-animation-duration`                                   |
| Error     | `--r-qrcode-error-z-index`、`--r-qrcode-error-gap`、`--r-qrcode-error-color`、`--r-qrcode-error-content-padding`                                                                            |
| Action    | `--r-qrcode-action-color`、`--r-qrcode-action-hover-color`、`--r-qrcode-action-active-color`、`--r-qrcode-action-transition-duration`                                                       |

旧变量 `--r-qrcode-primary-color`、`--r-qrcode-primary-color-2`、
`--r-qrcode-spin-size` 继续作为兼容 fallback。

使用 `defineProvider` 可以对单个组件覆盖：

```vue
<Vue3NextQrcode
  text="Styled QR"
  :defineProvider="{
    '--r-qrcode-background-color': '#101828',
    '--r-qrcode-border-color': '#6941c6',
    '--r-qrcode-border-radius': '16px',
    '--r-qrcode-loading-spinner-color': '#9e77ed',
    '--r-qrcode-action-color': '#fdb022',
    '--r-qrcode-action-hover-color': '#f79009',
  }"
/>
```

## TypeScript

```ts
import type {
  QRCodeInst,
  QRCodeLevel,
  QRCodeStatus,
  QRCodeProps,
  QRCodeOptions,
  ComponentOptions,
  UseQRCodeOptions,
  UseQRCodeReturnType,
  QRCodeDownloadSource,
  UseQRCodeDownloadReturn,
} from 'vue3-next-qrcode'
```

## 测试

开发环境使用 Node.js 24 和 pnpm 12.30.1。CI 还会安装打包后的 npm 文件，检查 Vue 3.0.1、3.5.48 和 Nuxt 4.7.1 SSR。

当前包同时覆盖单元测试和发布 smoke：

- `vitest` + `happy-dom` 覆盖 prop 校验、GIF URL 缓存/请求去重、下载行为、渲染队列语义、`useQRCode`、`QRCode` 组件异步渲染，以及当前包构建的主线程渲染路径。
- `scripts/smoke.mjs` 校验 ESM/CJS 根入口、client 子路径、样式导出、发布文件完整性、声明文件消费、私有路径残留、packaged worker 禁用引用，以及 emoji 二维码编码。

执行完整验证：

```bash
pnpm run test
```

## 迁移说明

### v4.2.0

从 4.1.x 升级无需修改现有代码。需要随输入自动更新时使用 `useReactiveQRCode`，按钮触发仍可使用 `useQRCode`。微信小程序请使用独立的 `/weapp` 入口或 `dist/weapp.js`。

[查看 4.2.0 发布说明](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/releases/tag/v4.2.0)

### v4.1.0

- 推荐使用 `vue3-next-qrcode/style.css` 引入样式。
- Nuxt 中推荐使用 `vue3-next-qrcode/client` 和 `<ClientOnly>`。
- 根入口和 `useQRCode` 导入是 SSR-safe 的，但二维码图片生成仍在客户端。
- 浏览器侧二进制结果使用 `Uint8Array`，不再暴露 Node `Buffer` 类型。
- `downloadQRCode()` 返回 `Promise<void>`。
- 非法 `version`、`maskPattern`、`dotScale` 会直接校验失败。
- 未列入 package `exports` 的内部深层导入不受支持。
- Vue 最低版本仍是 `3.0.1`，不是破坏性升级。

详见 [v4.1.0 迁移文档](./docs/releases/v4.1.0-migration.md)。

### 从 v3 迁移

- CSS 类名前缀从 `ray-qrcode` 改为 `r-qrcode`。
- `img_tag` 改为 `data-component`。
- GIF 和图片渲染逻辑现在会按需懒加载。

## 常见问题

### SSR 中能 import 吗？

可以。根入口和 `useQRCode` 都可以在 SSR 阶段安全导入。二维码图片渲染仍需要放到客户端。

### Nuxt SSR 时为什么看不到二维码？

`QRCodeClient` 是客户端渲染组件。如果需要 SSR 占位内容，可以给 `<ClientOnly>` 添加 fallback。

### GIF 渲染需要配置 Worker 吗？

不需要。当前包构建使用已验证的主线程 GIF 渲染。Worker 渲染会等相对 worker URL 通过 ESM 和 CJS 包 smoke 后再恢复。

### 可以在微信小程序里生成二维码吗？

可以。从 v4.2.0 起，[微信小程序入口](#微信小程序)支持在 Canvas 2D 上绘制普通静态二维码。该入口不生成微信小程序码。

## License

[MIT](./LICENSE)
