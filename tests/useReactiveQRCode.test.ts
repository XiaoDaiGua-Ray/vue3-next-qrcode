import { expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { useReactiveQRCode } from '../components/qrcode/src/useReactiveQRCode'
import { renderQRCode } from '../components/qrcode/src/renderer'
import { deferred } from './helpers'

vi.mock('../components/qrcode/src/renderer', () => ({ renderQRCode: vi.fn() }))

it('tracks changes, cancels stale work, resets and stops watching on dispose', async () => {
  const first = deferred<string>()
  const render = vi
    .mocked(renderQRCode)
    .mockReturnValueOnce(first.promise)
    .mockResolvedValue('new')
  const source = ref({ text: 'one' })
  const qr = useReactiveQRCode(source)
  source.value.text = 'two'
  await nextTick()
  expect(render.mock.calls[0][1]?.aborted).toBe(true)
  first.resolve('old')
  await flushPromises()
  expect(qr.qrcodeURL.value).toBe('new')
  source.value.text = ''
  await nextTick()
  expect(qr.status.value).toBe('idle')
  expect(qr.qrcodeURL.value).toBeUndefined()
  qr.dispose()
  source.value.text = 'three'
  await nextTick()
  expect(render).toHaveBeenCalledTimes(2)
})

it('surfaces invalid getter options without unhandled rejections', () => {
  const qr = useReactiveQRCode(() => ({ text: 'bad', version: 41 }))
  expect(qr.error.value?.message).toMatch(/version/)
  qr.dispose()
})

it('keeps the initial render idle and stops on unmount', async () => {
  const text = ref('mounted')
  const render = vi.mocked(renderQRCode).mockResolvedValue('image')
  const wrapper = mount({
    setup() {
      const qr = useReactiveQRCode(() => ({ text: text.value }))
      return () => qr.status.value
    },
  })
  expect(wrapper.text()).toBe('idle')
  await flushPromises()
  expect(wrapper.text()).toBe('success')
  wrapper.unmount()
  text.value = 'ignored'
  await nextTick()
  expect(render).toHaveBeenCalledTimes(1)
})
