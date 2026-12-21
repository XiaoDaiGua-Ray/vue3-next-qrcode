import { QRCodeModel } from './qrcode/core/qrcode'
import { QRErrorCorrectLevel } from './qrcode/src/errorCorrection'
import { assertQRCodeOptions } from './qrcode/src/validation'
import type { QRCodeLevel } from './qrcode/src/types'

export { QRErrorCorrectLevel }

export interface WeappQRCodeOptions {
  text: string
  correctLevel?: QRCodeLevel
  version?: number
  maskPattern?: number
  colorDark?: string
  colorLight?: string
}

export interface WeappCanvas {
  width: number
  height: number
  getContext(type: '2d'): {
    fillStyle: unknown
    fillRect(x: number, y: number, width: number, height: number): void
  } | null
}

/** Draw on a freshly sized Canvas 2D node using physical pixels. */
export function drawQRCode(
  canvas: WeappCanvas,
  options: WeappQRCodeOptions,
): void {
  if (!options.text || typeof options.text !== 'string')
    throw new Error('Text is required for QR code generation')
  assertQRCodeOptions(options)
  const model = new QRCodeModel(
    options.version ?? -1,
    options.correctLevel ?? QRErrorCorrectLevel.M,
  )
  model.maskPattern = options.maskPattern
  // Some scanners return a leading BOM as part of the decoded content.
  model.addData(options.text, false)
  model.make()

  const { width, height } = canvas
  const count = model.getModuleCount()
  // Leave at least four clear modules on each side and avoid subpixel edges.
  const step = Math.floor(Math.min(width, height) / (count + 8))
  if (!Number.isFinite(step) || step < 1)
    throw new Error('Canvas is too small for this QR code')
  const left = Math.floor((width - count * step) / 2)
  const top = Math.floor((height - count * step) / 2)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context unavailable')
  ctx.fillStyle = options.colorLight ?? '#fff'
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = options.colorDark ?? '#000'
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (model.isDark(row, col))
        ctx.fillRect(left + col * step, top + row * step, step, step)
    }
  }
}
