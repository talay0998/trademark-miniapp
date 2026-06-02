const app = getApp()
const i18n = require('../../utils/i18n.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    currentLanguageName: '中文',
    isLogin: false,
    userInfo: {},
    stats: {
      publishCount: 0,
      favoriteCount: 0,
      viewCount: 0
    }
  },

  onLoad() {
    this.initLanguage()
    this.checkLogin()
    
    // 设置TabBar选中项
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 2
      })
    }
  },

  onShow() {
    this.checkLogin()
    if (this.data.isLogin) {
      this.loadStats()
    }
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    const lang = i18n.getCurrentLanguage()
    const langName = lang === 'zh-CN' ? '中文' : 'ئۇيغۇرچە'
    
    this.setData({
      i18n: {
        notLogin: i18n.t('profile.notLogin'),
        publishCount: i18n.t('profile.publishCount'),
        favoriteCount: i18n.t('profile.favoriteCount'),
        viewCount: i18n.t('profile.viewCount'),
        myPublish: i18n.t('profile.myPublish'),
        myFavorite: i18n.t('profile.myFavorite'),
        browseHistory: i18n.t('home.browseHistory'),
        publishTrademark: i18n.t('profile.publishTrademark'),
        languageSwitch: i18n.t('profile.languageSwitch') || '语言切换',
        aboutUs: i18n.t('profile.aboutUs'),
        contactService: i18n.t('profile.contactService'),
        privacyPolicy: i18n.t('profile.privacyPolicy'),
        usageInstructions: i18n.t('profile.usageInstructions'),
        disclaimer: i18n.t('profile.disclaimer'),
        logout: i18n.t('profile.logout'),
        confirm: i18n.t('common.confirm'),
        cancel: i18n.t('common.cancel'),
        success: i18n.t('common.success'),
        noData: i18n.t('common.noData'),
        languageChanged: i18n.t('profile.languageChanged') || '语言已切换'
      },
      isRTL: config.rtl,
      currentLanguageName: langName
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 检查登录状态
  checkLogin() {
    const token = wx.getStorageSync('token')
    const userInfo = wx.getStorageSync('userInfo')
    this.setData({
      isLogin: !!token,
      userInfo: userInfo || {}
    })
  },

  // 加载统计数据
  async loadStats() {
    try {
      const res = await this.requestAPI('/api/auth/profile', 'GET')
      if (res.code === 0) {
        this.setData({ stats: res.data.stats || {} })
      }
    } catch (err) {
      console.error('加载统计失败', err)
    }
  },

  // 我的发布
  goMyPosts() {
    if (!this.checkLoginRequired()) return
    wx.navigateTo({ url: '/pages/my-posts/my-posts' })
  },

  // 我的收藏
  goFavorites() {
    if (!this.checkLoginRequired()) return
    wx.navigateTo({ url: '/pages/favorites/favorites' })
  },

  // 浏览记录
  goBrowseHistory() {
    if (!this.checkLoginRequired()) return
    wx.navigateTo({ url: '/pages/history/history' })
  },

  // 发布商标
  goPublish() {
    if (!this.checkLoginRequired()) return
    wx.navigateTo({ url: '/pages/publish/publish' })
  },

  // 关于我们
  showAbout() {
    wx.showModal({
      title: i18n.t('profile.aboutUs'),
      content: '版本 1.0.0\n' + i18n.t('home.title') + '\n联系邮箱: support@example.com',
      showCancel: false
    })
  },

  // 联系客服
  contactService() {
    wx.makePhoneCall({
      phoneNumber: '400-000-0000',
      fail: () => {
        wx.setClipboardData({
          data: '400-000-0000',
          success: () => {
            wx.showToast({ title: i18n.t('common.success'), icon: 'success' })
          }
        })
      }
    })
  },

  // 隐私协议
  showPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' })
  },

  // 使用说明
  showUsageInstructions() {
    wx.showModal({
      title: i18n.t('profile.usageInstructions'),
      content: '1. 浏览商标：在首页浏览各类商标\n2. 搜索商标：使用搜索功能查找特定商标\n3. 发布商标：点击发布按钮上传您的商标\n4. 联系卖家：在详情页联系商标持有人\n5. 语言切换：点击语言按钮切换中/维吾尔语',
      showCancel: false
    })
  },

  // 免责声明
  showDisclaimer() {
    wx.showModal({
      title: i18n.t('profile.disclaimer'),
      content: '本平台仅提供商标信息展示服务，不参与交易过程。用户需自行核实商标真实性，平台不承担任何法律责任。商标交易请遵守相关法律法规。',
      showCancel: false
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: i18n.t('common.confirm'),
      content: i18n.t('profile.logout') + '?',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token')
          wx.removeStorageSync('userInfo')
          this.setData({ isLogin: false, userInfo: {} })
          wx.showToast({ title: i18n.t('common.success'), icon: 'success' })
        }
      }
    })
  },

  // 显示语言切换
  showLanguageSwitch() {
    // 直接切换语言，不弹窗
    const currentLang = i18n.getCurrentLanguage()
    const newLang = currentLang === 'zh-CN' ? 'ug-CN' : 'zh-CN'
    
    if (app.switchLanguage(newLang)) {
      wx.showToast({
        title: newLang === 'zh-CN' ? '已切换到中文' : 'ئۇيغۇرچەغا ئالماشتۇرۇلدى',
        icon: 'success',
        duration: 1500
      })
    }
  },

  // 检查是否需要登录
  checkLoginRequired() {
    if (!this.data.isLogin) {
      wx.showToast({ title: i18n.t('profile.notLogin'), icon: 'none' })
      return false
    }
    return true
  },

  // API 请求
  requestAPI(url, method = 'GET', data) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: app.globalData.baseUrl + url,
        method,
        data,
        header: {
          'Authorization': 'Bearer ' + wx.getStorageSync('token')
        },
        success: (res) => resolve(res.data),
        fail: reject
      })
    })
  }
})
