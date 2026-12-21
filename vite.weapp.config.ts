import { defineConfig } from 'vite'

// WeChat DevTools can consume this file directly without npm subpath resolution.
export default defineConfig({
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    target: 'es2017',
    lib: {
      entry: 'components/weapp.ts',
      fileName: () => 'weapp.js',
      formats: ['cjs'],
    },
  },
})
