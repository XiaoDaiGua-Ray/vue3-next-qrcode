import { computed, unref } from 'vue'
import { downloadBase64File } from './utils'

import type { ComputedRef, Ref } from 'vue'
import type { QRCodeRenderResponse } from './types'

export type CompatibleMaybeRef<T> = T | Ref<T>

export type QRCodeDownloadSource =
  CompatibleMaybeRef<QRCodeRenderResponse> | (() => QRCodeRenderResponse)

export type UseQRCodeDownloadReturn = {
  canDownload: ComputedRef<boolean>
  download: (
    fileName?: string,
    sourceOverride?: QRCodeRenderResponse,
  ) => Promise<void>
}

const isDownloadableQRCode = (source: QRCodeRenderResponse): source is string =>
  typeof source === 'string' && source.length > 0

export function useQRCodeDownload(
  source?: QRCodeDownloadSource,
): UseQRCodeDownloadReturn {
  const resolveSource = (
    sourceOverride?: QRCodeRenderResponse,
  ): QRCodeRenderResponse => {
    if (sourceOverride !== undefined) return sourceOverride
    return typeof source === 'function' ? source() : unref(source)
  }

  const canDownload = computed(() => isDownloadableQRCode(resolveSource()))

  const download = async (
    fileName?: string,
    sourceOverride?: QRCodeRenderResponse,
  ): Promise<void> => {
    const qrcode = resolveSource(sourceOverride)

    if (!isDownloadableQRCode(qrcode)) {
      throw new Error('QR code not available for download')
    }

    downloadBase64File(qrcode, fileName)
  }

  return {
    canDownload,
    download,
  }
}
