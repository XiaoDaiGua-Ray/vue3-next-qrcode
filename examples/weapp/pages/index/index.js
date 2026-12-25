const { drawQRCode, QRErrorCorrectLevel } = require('../../utils/weapp.js')

const samples = [
  '你好，微信 👋  |  QR 4.2.0',
  'https://github.com/XiaoDaiGua-Ray/vue3-next-qrcode',
  '二维码长文本测试 0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ '.repeat(8),
]

Page({
  data: {
    text: samples[0],
    samples: ['中文与表情', '网址', '长文本'],
    levels: ['L', 'M', 'Q', 'H'],
    level: 'M',
    pixels: 0,
    ready: false,
    error: '',
  },

  onReady() {
    wx.createSelectorQuery()
      .in(this)
      .select('#qr')
      .fields({ node: true, size: true })
      .exec(([result]) => {
        if (!result || !result.node) {
          this.setData({ error: '无法获取 Canvas 2D，请检查基础库版本。' })
          return
        }
        // The guest simulator can return null before window metrics are available.
        const info = wx.getWindowInfo && wx.getWindowInfo()
        const ratio = (info && info.pixelRatio) || 2
        this.canvas = result.node
        this.canvas.width = Math.round(result.width * ratio)
        this.canvas.height = Math.round(result.height * ratio)
        this.setData({ pixels: this.canvas.width })
        this.generate()
      })
  },

  input(event) {
    this.setData({ text: event.detail.value, ready: false, error: '' })
  },

  sample(event) {
    this.setData({ text: samples[event.currentTarget.dataset.index] })
    this.generate()
  },

  changeLevel(event) {
    this.setData({ level: event.currentTarget.dataset.level })
    this.generate()
  },

  generate() {
    if (!this.canvas) return
    const { text, level } = this.data
    if (!text.trim()) {
      this.setData({ ready: false, error: '请输入二维码内容。' })
      return
    }
    try {
      drawQRCode(this.canvas, {
        text,
        correctLevel: QRErrorCorrectLevel[level],
      })
      this.setData({ ready: true, error: '' })
    } catch (error) {
      this.setData({ ready: false, error: error.message })
    }
  },

  preview() {
    if (!this.data.ready) return
    wx.canvasToTempFilePath({
      canvas: this.canvas,
      fileType: 'png',
      destWidth: this.canvas.width,
      destHeight: this.canvas.height,
      success: ({ tempFilePath }) => wx.previewImage({ urls: [tempFilePath] }),
      fail: () => wx.showToast({ title: '图片导出失败', icon: 'none' }),
    })
  },
})
