const i18n = require('../../utils/i18n.js')
const { mockTrademarks } = require('../../utils/mock.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    favoriteList: [],
    loading: false
  },

  onLoad() {
    this.initLanguage()
    this.loadFavorites()
  },

  onShow() {
    this.loadFavorites()
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        myFavorite: i18n.t('profile.myFavorite'),
        noData: i18n.t('common.noData'),
        goBrowse: i18n.t('home.categoryBrowse'),
        statusActive: i18n.t('status.active'),
        statusPending: i18n.t('status.pending'),
        success: i18n.t('common.success')
      },
      isRTL: config.rtl
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 加载收藏列表
  loadFavorites() {
    this.setData({ loading: true })
    
    // 模拟数据
    const favorites = mockTrademarks.slice(0, 6)

    setTimeout(() => {
      this.setData({
        favoriteList: favorites,
        loading: false
      })
    }, 300)
  },

  // 查看详情
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + id
    })
  },

  // 取消收藏
  unfavorite(e) {
    const id = e.currentTarget.dataset.id
    const list = this.data.favoriteList.filter(item => item.id !== id)
    this.setData({ favoriteList: list })
    wx.showToast({ title: '已取消收藏', icon: 'success' })
  },

  // 去首页浏览
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
