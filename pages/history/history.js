const i18n = require('../../utils/i18n.js')
const { mockTrademarks } = require('../../utils/mock.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    historyList: [],
    loading: false
  },

  onLoad() {
    this.initLanguage()
    this.loadHistory()
  },

  onShow() {
    this.loadHistory()
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        browseHistory: i18n.t('home.browseHistory'),
        noData: i18n.t('common.noData'),
        goBrowse: i18n.t('home.categoryBrowse'),
        clearAll: '清空全部',
        confirm: i18n.t('common.confirm'),
        cancel: i18n.t('common.cancel'),
        success: i18n.t('common.success')
      },
      isRTL: config.rtl
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 加载浏览记录
  loadHistory() {
    this.setData({ loading: true })
    
    // 模拟数据
    const history = mockTrademarks.slice(0, 5).map(item => ({
      ...item,
      viewTime: this.formatTime(new Date())
    }))

    setTimeout(() => {
      this.setData({
        historyList: history,
        loading: false
      })
    }, 300)
  },

  // 格式化时间
  formatTime(date) {
    const now = new Date()
    const diff = now - date
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 60) {
      return `${minutes}分钟前`
    } else if (hours < 24) {
      return `${hours}小时前`
    } else {
      return `${days}天前`
    }
  },

  // 查看详情
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + id
    })
  },

  // 删除单条记录
  deleteHistory(e) {
    const id = e.currentTarget.dataset.id
    const list = this.data.historyList.filter(item => item.id !== id)
    this.setData({ historyList: list })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // 清空全部记录
  clearAllHistory() {
    wx.showModal({
      title: this.data.i18n.confirm,
      content: '确定清空所有浏览记录？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ historyList: [] })
          wx.showToast({ title: this.data.i18n.success, icon: 'success' })
        }
      }
    })
  },

  // 去首页浏览
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
