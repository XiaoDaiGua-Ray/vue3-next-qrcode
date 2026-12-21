import { getCurrentInstance, onMounted, unref, watch } from 'vue'
import type { Ref } from 'vue'
import { useQRCode } from './useQRCode'
import type { UseQRCodeOptions, UseQRCodeReturn } from './useQRCode'

/** Pass a ref or a getter. An empty source clears the previous result. */
export function useReactiveQRCode(
  source:
    | Ref<UseQRCodeOptions | null | undefined>
    | (() => UseQRCodeOptions | null | undefined),
): UseQRCodeReturn {
  const qr = useQRCode({ concurrency: 'latest' })
  if (typeof window === 'undefined') return qr

  let stop: (() => void) | undefined
  let disposed = false
  const start = () => {
    if (disposed) return
    stop = watch(
      () => (typeof source === 'function' ? source() : unref(source)),
      (options, _, onCleanup) => {
        if (!options?.text) {
          qr.reset()
          return
        }
        onCleanup(() => {
          if (qr.isLoading.value) qr.cancel()
        })
        // The generator exposes failures through error/status and owns cancellation.
        void qr.generate(options).catch(() => undefined)
      },
      { immediate: true, deep: true },
    )
  }
  // Keep the first client render identical to the server during hydration.
  if (getCurrentInstance()) onMounted(start)
  else start()

  return {
    ...qr,
    dispose() {
      disposed = true
      stop?.()
      qr.dispose()
    },
  }
}
