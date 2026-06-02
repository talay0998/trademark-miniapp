App({
  globalData: {
    userInfo: null,
    baseUrl: 'http://localhost:8080',
    version: '1.0.0',
    // 开发模式：true = 使用 Mock 数据，不需要后端
    devMode: true,
    // 当前语言
    language: 'zh-CN',
    // 语言配置
    languageConfig: null
  },

  onLaunch() {
    // 初始化语言
    this.initLanguage()
    
    if (!this.globalData.devMode) {
      this.checkLogin();
    } else {
      console.log('[DEV] 开发模式：使用 Mock 数据，跳过登录');
    }
  },

  // 初始化语言
  initLanguage() {
    const i18n = require('./utils/i18n.js')
    const lang = i18n.getCurrentLanguage()
    const config = i18n.getLanguageConfig()
    
    this.globalData.language = lang
    this.globalData.languageConfig = config
    
    // 设置页面方向
    if (config.rtl) {
      wx.setStorageSync('pageDirection', 'rtl')
    } else {
      wx.setStorageSync('pageDirection', 'ltr')
    }
  },

  // 切换语言
  switchLanguage(lang) {
    const i18n = require('./utils/i18n.js')
    if (i18n.setLanguage(lang)) {
      this.initLanguage()
      // 通知所有页面更新
      this.notifyLanguageChange()
      return true
    }
    return false
  },

  // 通知语言变化
  notifyLanguageChange() {
    const pages = getCurrentPages()
    pages.forEach(page => {
      if (page.onLanguageChange && typeof page.onLanguageChange === 'function') {
        page.onLanguageChange()
      }
    })
    
    // 更新自定义TabBar
    const tabBar = this.getTabBar && this.getTabBar()
    if (tabBar && tabBar.onLanguageChange) {
      tabBar.onLanguageChange()
    }
  },

  // 检查登录状态（非开发模式）
  checkLogin() {
    const token = wx.getStorageSync('token');
    if (!token) {
      this.login();
    }
  },

  // 微信登录（非开发模式）
  login() {
    wx.login({
      success: (res) => {
        if (res.code) {
          wx.request({
            url: this.globalData.baseUrl + '/api/auth/login',
            method: 'POST',
            data: { code: res.code },
            success: (result) => {
              if (result.data.code === 0) {
                wx.setStorageSync('token', result.data.data.token);
                wx.setStorageSync('openid', result.data.data.openid);
              }
            }
          });
        }
      }
    });
  },

  // 获取用户信息
  getUserInfo() {
    return new Promise((resolve, reject) => {
      const userInfo = wx.getStorageSync('userInfo');
      if (userInfo) {
        resolve(userInfo);
        return;
      }

      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          wx.setStorageSync('userInfo', res.userInfo);
          this.globalData.userInfo = res.userInfo;
          resolve(res.userInfo);
        },
        fail: reject
      });
    });
  }
});
