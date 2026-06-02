const i18n = require('../utils/i18n.js')

Component({
  data: {
    selected: 0,
    color: "#94A3B8",
    selectedColor: "#4A90E2",
    backgroundColor: "#FFFFFF",
    list: [],
    isRTL: false
  },

  lifetimes: {
    attached() {
      this.initLanguage()
    }
  },

  methods: {
    initLanguage() {
      const config = i18n.getLanguageConfig()
      this.setData({
        isRTL: config.rtl,
        list: [
          {
            pagePath: "/pages/index/index",
            text: i18n.t('nav.home'),
            iconPath: "/images/tab-home.png",
            selectedIconPath: "/images/tab-home-active.png"
          },
          {
            pagePath: "/pages/search/search",
            text: i18n.t('nav.search'),
            iconPath: "/images/tab-search.png",
            selectedIconPath: "/images/tab-search-active.png"
          },
          {
            pagePath: "/pages/profile/profile",
            text: i18n.t('nav.profile'),
            iconPath: "/images/tab-profile.png",
            selectedIconPath: "/images/tab-profile-active.png"
          }
        ]
      })
    },

    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({ url })
      this.setData({
        selected: data.index
      })
    },

    onLanguageChange() {
      this.initLanguage()
    }
  }
})
