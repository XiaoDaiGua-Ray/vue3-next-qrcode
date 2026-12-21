import { expect, it, vi } from 'vitest'
import { drawQRCode } from '../components/weapp'

function fixture() {
  const ctx = { fillStyle: '', fillRect: vi.fn() }
  const canvas = { width: 300, height: 290, getContext: () => ctx }
  return { canvas, ctx }
}

it('centers integer modules with a four-module quiet zone', () => {
  const { canvas, ctx } = fixture()
  drawQRCode(canvas, { text: '微信😊1234', colorDark: '#123', version: 1 })
  expect(ctx.fillRect.mock.calls[0]).toEqual([0, 0, 300, 290])
  expect(ctx.fillRect.mock.calls[1]).toEqual([45, 40, 10, 10])
  expect(ctx.fillStyle).toBe('#123')
})

it('rejects invalid or undersized output before drawing', () => {
  const { canvas, ctx } = fixture()
  expect(() => drawQRCode(canvas, { text: 'x', maskPattern: 8 })).toThrow(
    /maskPattern/,
  )
  expect(() =>
    drawQRCode(canvas, { text: 'x'.repeat(15), version: 1 }),
  ).toThrow(/too long/)
  canvas.width = 28
  expect(() => drawQRCode(canvas, { text: 'x' })).toThrow(/too small/)
  expect(ctx.fillRect).not.toHaveBeenCalled()
})
