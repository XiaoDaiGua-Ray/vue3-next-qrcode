<p align="center">
  <a href="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode">
    <img width="160" src="https://avatars.githubusercontent.com/u/51957438?v=4" alt="vue3-next-qrcode">
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue3-next-qrcode?activeTab=readme"><img src="https://img.shields.io/npm/v/vue3-next-qrcode.svg" alt="npm package"></a>
  <a href="#wechat-mini-programs"><img src="https://img.shields.io/badge/WeChat_Mini_Programs-Canvas_2D-07C160?logo=wechat&amp;logoColor=white" alt="WeChat Mini Programs · Canvas 2D"></a>
  <a href="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/blob/main/LICENSE"><img src="https://img.shields.io/github/license/XiaoDaiGua-Ray/vue3-next-qrcode" alt="license"></a>
</p>

<div align="center">

# vue3-next-qrcode

English | [简体中文](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/blob/main/README.zh-CN.md)

Generate QR codes in **Vue 3** and [**WeChat Mini Programs**](#wechat-mini-programs).

Use a Vue component or `useQRCode` on the web, or draw static QR codes directly on Canvas 2D in WeChat without Vue or the DOM.

</div>

## Preview

<table align="center">
  <tr>
    <th>Vue 3 · GIF backgrounds and styling</th>
    <th><a href="#wechat-mini-programs">WeChat Mini Programs · Canvas 2D</a></th>
  </tr>
  <tr>
    <td align="center">
      <img width="200" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/q1.gif" alt="QR code with GIF background"><br>
      <img width="200" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/q2.png" alt="Styled QR code">
    </td>
    <td align="center">
      <img width="232" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/weapp-demo.gif" alt="WeChat Mini Program updating the QR code as the input and error correction level change">
    </td>
  </tr>
</table>

The simulator GIF shows a new static QR code each time the Mini Program switches between text and a URL or changes error correction (M / H).

## Why This Package

- **WeChat Mini Programs** — Copy `dist/weapp.js` into a native project or import `drawQRCode` from `vue3-next-qrcode/weapp`. [See the Canvas 2D example](#wechat-mini-programs).
- **Vue 3** — Use the component or composables to add logos, image or GIF backgrounds, custom dots, loading and error states, and downloads.
- Root imports are SSR-safe for Nuxt and other SSR frameworks.
- Heavy rendering code is lazy-loaded. GIF parser/encoder only load when GIF rendering is used.
- GIF rendering is guarded and lazy-loaded; packaged builds currently use the verified main-thread renderer.
- Written in TypeScript with component, composable, and instance types.

## Install

```bash
pnpm add vue3-next-qrcode
```

```bash
npm install vue3-next-qrcode
```

Vue `3.0.1` or newer is supported. The package peer range remains `^3.0.1`.

## Quick Start

```vue
<script setup lang="ts">
import { Vue3NextQrcode } from 'vue3-next-qrcode'
import 'vue3-next-qrcode/style.css'
</script>

<template>
  <Vue3NextQrcode text="https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode" />
</template>
```

Use global registration if you prefer plugin style:

```ts
import { createApp } from 'vue'
import Vue3NextQrcode from 'vue3-next-qrcode'
import 'vue3-next-qrcode/style.css'
import App from './App.vue'

createApp(App).use(Vue3NextQrcode).mount('#app')
```

## Common Recipes

### Custom Size And Colors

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

### Logo In The Center

```vue
<Vue3NextQrcode
  text="https://example.com"
  logoImage="https://example.com/logo.png"
  :logoScale="0.28"
  :logoMargin="8"
  :logoCornerRadius="6"
/>
```

### GIF Background

```vue
<script setup lang="ts">
const gifUrl = 'https://example.com/background.gif'
</script>

<template>
  <Vue3NextQrcode
    text="Animated QR"
    :gifBackgroundURL="gifUrl"
    :dotScale="0.5"
    colorDark="#64d9d6"
  />
</template>
```

GIF parser and encoder code are not loaded by normal QR codes. They are pulled in only when `gifBackgroundURL` or `gifBackground` is used.

### Loading And Error States

```vue
<template>
  <Vue3NextQrcode text="loading" status="loading" />

  <Vue3NextQrcode
    text="expired"
    status="error"
    errorDescription="QR code expired"
    errorActionDescription="Reload"
    :onReload="refreshQRCode"
  />
</template>
```

Slots are available when the default UI is not enough:

```vue
<Vue3NextQrcode text="loading" status="loading">
  <template #loading>
    <span>Generating...</span>
  </template>
</Vue3NextQrcode>
```

### Download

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
  <Vue3NextQrcode ref="qrcodeRef" text="Download me" />
  <button @click="download">Download</button>
</template>
```

## Nuxt 4 And SSR

The package entry is safe to import during SSR. Rendering still requires browser canvas APIs, so render QR codes inside `<ClientOnly>` or another client-only boundary.

```vue
<template>
  <ClientOnly>
    <QRCodeClient text="Hello Nuxt" />
    <template #fallback>
      <span>Loading QR code...</span>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { QRCodeClient } from 'vue3-next-qrcode/client'
import 'vue3-next-qrcode/style.css'
</script>
```

Nuxt route-level client rendering also works:

```ts
export default defineNuxtConfig({
  routeRules: {
    '/qrcode': { ssr: false },
  },
})
```

In Nuxt 4, put the page or component under `app/pages/` or `app/components/`.
Import `vue3-next-qrcode/style.css` explicitly: Nuxt removes the default
`<ClientOnly>` slot from the server bundle, so component-only CSS may not be
inlined into the initial HTML. A `#fallback` gives SSR a stable placeholder and
avoids layout shifts. Most projects need no `transpile`, alias, or
`optimizeDeps` configuration.

See the official [Nuxt `<ClientOnly>` documentation](https://nuxt.com/docs/4.x/api/components/client-only)
and [Nuxt 4 upgrade guide](https://nuxt.com/docs/4.x/getting-started/upgrade).

## Programmatic Usage

Use `useQRCode` when you need to generate a QR image without rendering the packaged component UI.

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
    {{ isLoading ? 'Generating...' : 'Generate' }}
  </button>
  <button @click="cancel">Cancel</button>
  <button @click="reset">Reset</button>

  <p>Status: {{ status }}</p>
  <p v-if="error">{{ error.message }}</p>
  <img v-if="typeof qrcodeURL === 'string'" :src="qrcodeURL" alt="QR code" />
</template>
```

### `useQRCode` Return Type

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

`useQRCode({ defaultOptions, concurrency })` accepts `reject` (the compatible
default) or `latest`. When `defaultOptions.text` is present, `generate()` can be
called without arguments. Replaced, cancelled, and disposed requests reject
with `QRCodeGenerationCancelledError`. `cancel()` preserves the last successful
image; `reset()` clears it; `clear()` remains a compatibility alias for
`reset()`. Hooks created in a Vue scope dispose automatically and can always be
disposed explicitly.

`useQRCodeDownload(sourceRef)` is also exported when you only need reusable download behavior for an existing QR result ref. Use `clearQRCodeGIFCache()` to clear the shared GIF URL cache.

### Reactive generation

Pass an options ref or getter to `useReactiveQRCode`. It stays idle during SSR, starts on mount, keeps the latest request and resets on empty text. Outside a component or effect scope, call `dispose()` when done. Downloads also accept getters such as `useQRCodeDownload(() => qrcodeURL.value)`.

```ts
import { ref } from 'vue'
import { useReactiveQRCode } from 'vue3-next-qrcode'

const text = ref('Hello')
const { qrcodeURL, error, download } = useReactiveQRCode(() => ({
  text: text.value,
  size: 240,
}))
```

## WeChat Mini Programs

<p align="center">
  <img width="280" src="https://raw.githubusercontent.com/XiaoDaiGua-Ray/vue3-next-qrcode/main/assets/weapp.png" alt="QR code for Chinese text and emoji in the WeChat DevTools simulator">
  <br>
  <em>WeChat DevTools simulator · Base library 3.8.1 · Scan to compare the Chinese text and emoji with the input.</em>
</p>

Import [examples/weapp](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/tree/main/examples/weapp) in WeChat DevTools. No npm build is required.

With a bundler that resolves package exports, use `import { drawQRCode } from 'vue3-next-qrcode/weapp'`. For native Mini Programs, copy `dist/weapp.js` from the package to `utils/weapp.js` under the Mini Program root. The following example runs in `pages/index/index`. The standalone file needs no Vue or DOM. It draws standard static QR codes with color, correction level, version and mask options. WeChat Mini Program Codes, logos, GIFs and browser downloads are outside this entry's scope.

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

## Package Exports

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

Compatibility style paths are still available:

```ts
import 'vue3-next-qrcode/es/style.css'
import 'vue3-next-qrcode/lib/style.css'
```

## Props

| Prop                     | Type                                | Default                       | Description                                                                                       |
| ------------------------ | ----------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------- |
| `text`                   | `string`                            | required                      | Text encoded into the QR code.                                                                    |
| `size`                   | `number`                            | `160`                         | QR code size in pixels.                                                                           |
| `margin`                 | `number`                            | `12`                          | Quiet-zone margin around the QR body.                                                             |
| `correctLevel`           | `0 \| 1 \| 2 \| 3`                  | `1`                           | Error correction mapping: `L=1`, `M=0`, `Q=3`, `H=2`. Prefer `QRErrorCorrectLevel`.               |
| `watchText`              | `boolean`                           | `true`                        | Re-render when `text` changes.                                                                    |
| `status`                 | `'loading' \| 'error' \| 'success'` | `undefined`                   | Display loading or error UI instead of the normal QR image.                                       |
| `colorDark`              | `string`                            | `'#000000'`                   | QR module color.                                                                                  |
| `colorLight`             | `string`                            | `'#ffffff'`                   | QR background color.                                                                              |
| `autoColor`              | `boolean`                           | `true`                        | Derive dark color from image/GIF background when possible.                                        |
| `backgroundImage`        | `string`                            | `undefined`                   | Static background image URL or data URL.                                                          |
| `backgroundDimming`      | `string`                            | `'rgba(0, 0, 0, 0)'`          | Overlay color above the background image.                                                         |
| `gifBackgroundURL`       | `string`                            | `undefined`                   | GIF background URL.                                                                               |
| `gifBackground`          | `ArrayBuffer`                       | `undefined`                   | GIF background binary data.                                                                       |
| `logoImage`              | `string`                            | `undefined`                   | Center logo image URL or data URL.                                                                |
| `logoScale`              | `number`                            | `0.4`                         | Logo size ratio relative to QR size.                                                              |
| `logoMargin`             | `number`                            | `6`                           | Logo margin in pixels.                                                                            |
| `logoCornerRadius`       | `number`                            | `8`                           | Logo corner radius in pixels.                                                                     |
| `dotScale`               | `number`                            | `undefined`                   | Optional global dot ratio in `(0, 1]`; when set, it overrides data/timing/alignment scales.       |
| `whiteMargin`            | `boolean`                           | `true`                        | Use white quiet-zone margin instead of transparent margin.                                        |
| `components`             | `ComponentOptions`                  | built-in defaults             | Fine-grained QR component styling.                                                                |
| `maskPattern`            | `number`                            | `undefined`                   | Force a QR mask pattern from `0` to `7`. Usually leave unset.                                     |
| `version`                | `number`                            | `undefined`                   | Force QR version from `1` to `40`. Usually leave unset.                                           |
| `defineProvider`         | `Partial<DefineProvider>`           | `undefined`                   | CSS variable overrides for this component.                                                        |
| `maskColor`              | `string`                            | `'rgba(255, 255, 255, 0.96)'` | Loading/error mask color.                                                                         |
| `errorDescription`       | `string \| VNode`                   | `'二维码已过期'`              | Error-state description.                                                                          |
| `errorActionDescription` | `string`                            | `'重新加载'`                  | Error action text.                                                                                |
| `onSuccess`              | `(result) => void` or array         | `null`                        | Called after successful generation. Result is `string \| ArrayBuffer \| Uint8Array \| undefined`. |
| `onError`                | `(error) => void` or array          | `null`                        | Called when generation fails.                                                                     |
| `onReload`               | `() => void` or array               | `null`                        | Called by the built-in error action.                                                              |

In SFC templates you can use either camelCase (`gifBackgroundURL`) or kebab-case (`gif-background-url`) depending on your Vue setup.

## Slots And Instance

| Slot          | Description             |
| ------------- | ----------------------- |
| `loading`     | Custom loading UI.      |
| `errorAction` | Custom error action UI. |

```ts
interface QRCodeInst {
  downloadQRCode: (fileName?: string) => Promise<void>
}
```

## CSS Variables

| Area       | Variables                                                                                                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Size       | `--r-qrcode-width`, `--r-qrcode-height`                                                                                                                                                     |
| Container  | `--r-qrcode-background-color`, `--r-qrcode-border-width`, `--r-qrcode-border-style`, `--r-qrcode-border-color`, `--r-qrcode-border-radius`, `--r-qrcode-overflow`, `--r-qrcode-font-family` |
| Image/mask | `--r-qrcode-image-object-fit`, `--r-qrcode-mask-color`                                                                                                                                      |
| Loading    | `--r-qrcode-loading-spinner-size`, `--r-qrcode-loading-spinner-border-width`, `--r-qrcode-loading-spinner-color`, `--r-qrcode-loading-animation-duration`                                   |
| Error      | `--r-qrcode-error-z-index`, `--r-qrcode-error-gap`, `--r-qrcode-error-color`, `--r-qrcode-error-content-padding`                                                                            |
| Action     | `--r-qrcode-action-color`, `--r-qrcode-action-hover-color`, `--r-qrcode-action-active-color`, `--r-qrcode-action-transition-duration`                                                       |

Legacy `--r-qrcode-primary-color`, `--r-qrcode-primary-color-2`, and
`--r-qrcode-spin-size` remain supported fallbacks.

Use `defineProvider` for per-component overrides:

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

## Testing

Use Node.js 24 and pnpm 12.30.1 for development. CI also installs the packed tarball in Vue 3.0.1, Vue 3.5.48 and Nuxt 4.7.1 SSR fixtures.

The package is covered by unit tests and release smoke tests:

- `vitest` + `happy-dom` cover prop validators, GIF URL cache/deduplication, download behavior, render queue semantics, `useQRCode`, `QRCode` component async rendering, and the packaged main-thread renderer path.
- `scripts/smoke.mjs` verifies ESM/CJS root imports, client subpath imports, style exports, package file presence, declaration consumption, stale private path references, disabled packaged worker references, and emoji QR encoding.

Run everything with:

```bash
pnpm run test
```

## Migration Notes

### v4.2.0

No changes are required for 4.1.x callers. Use `useReactiveQRCode` for live input or keep `useQRCode` for manual generation. WeChat Mini Programs can use the dedicated `/weapp` entry or `dist/weapp.js`.

[Read the 4.2.0 release notes](https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode/releases/tag/v4.2.0)

### v4.1.0

- Prefer `vue3-next-qrcode/style.css` for styles.
- Use `vue3-next-qrcode/client` with Nuxt `<ClientOnly>`.
- Root imports and `useQRCode` imports are SSR-safe, but QR image generation is still client-side.
- Browser-facing binary results use `Uint8Array` instead of Node `Buffer`.
- `downloadQRCode()` returns `Promise<void>`.
- Invalid `version`, `maskPattern`, and `dotScale` values now fail validation.
- Internal deep imports not listed in package `exports` are unsupported.
- The minimum Vue version remains `3.0.1`; this is not a breaking change.

See the [v4.1.0 migration guide](./docs/releases/v4.1.0-migration.md).

### From v3

- CSS class prefix changed from `ray-qrcode` to `r-qrcode`.
- `img_tag` changed to `data-component`.
- GIF and image rendering behavior is now lazy-loaded.

## FAQ

### Can I import the package in SSR?

Yes. The root entry and `useQRCode` are SSR-safe to import. Render QR images only on the client.

### Why is my Nuxt page blank during SSR?

`<QRCodeClient>` renders on the client. Add a `<ClientOnly>` fallback if you want server-rendered placeholder content.

### Does GIF rendering need configuration?

No. Packaged builds use the verified main-thread GIF renderer. Worker rendering is disabled until relative worker URLs pass package smoke tests across ESM and CJS builds.

### Can I generate QR codes in a WeChat Mini Program?

Yes. Since v4.2.0, the [WeChat Mini Program entry](#wechat-mini-programs) draws standard static QR codes on Canvas 2D. It does not generate WeChat Mini Program Codes.

## License

[MIT](./LICENSE)
