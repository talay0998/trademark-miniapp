const app = getApp()
const i18n = require('../../utils/i18n.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    keyword: '',
    history: [],
    hotKeywords: [],
    recommendCategories: [],
    results: [],
    total: 0,
    searched: false
  },

  onLoad() {
    this.initLanguage()
    // 加载搜索历史
    const history = wx.getStorageSync('searchHistory') || []
    this.setData({ history })
    
    // 设置TabBar选中项
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1
      })
    }
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        searchHistory: i18n.t('searchPage.searchHistory'),
        hotSearch: i18n.t('searchPage.hotSearch'),
        recommendCategory: i18n.t('searchPage.recommendCategory'),
        clearHistory: i18n.t('searchPage.clearHistory'),
        searchResult: i18n.t('searchPage.searchResult'),
        noResult: i18n.t('searchPage.noResult'),
        tryOther: i18n.t('searchPage.tryOther'),
        searchAgain: i18n.t('searchPage.searchAgain'),
        search: i18n.t('common.search'),
        loading: i18n.t('common.loading'),
        noData: i18n.t('common.noData'),
        confirm: i18n.t('common.confirm'),
        cancel: i18n.t('common.cancel'),
        cosmetics: i18n.t('category.cosmetics'),
        electronics: i18n.t('category.electronics'),
        clothing: i18n.t('category.clothing'),
        food: i18n.t('category.food'),
        advertising: i18n.t('category.advertising'),
        catering: i18n.t('category.catering')
      },
      isRTL: config.rtl,
      hotKeywords: [
        i18n.t('category.clothing'),
        i18n.t('category.food'),
        i18n.t('category.electronics'),
        '医疗器械',
        i18n.t('category.advertising')
      ],
      recommendCategories: [
        { id: 'class03', name: i18n.t('category.cosmetics'), icon: 'gem-o', color: '#eb2f96' },
        { id: 'class09', name: i18n.t('category.electronics'), icon: 'phone-o', color: '#1890ff' },
        { id: 'class25', name: i18n.t('category.clothing'), icon: 'bag-o', color: '#52c41a' },
        { id: 'class30', name: i18n.t('category.food'), icon: 'goods-collect-o', color: '#fa8c16' },
        { id: 'class35', name: i18n.t('category.advertising'), icon: 'bill-o', color: '#722ed1' },
        { id: 'class43', name: i18n.t('category.catering'), icon: 'shop-o', color: '#13c2c2' }
      ]
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 输入变化
  onInput(e) {
    this.setData({ keyword: e.detail.value })
  },

  // 执行搜索
  onSearch() {
    const keyword = this.data.keyword.trim()
    if (!keyword) {
      wx.showToast({ title: i18n.t('searchPage.searchAgain'), icon: 'none' })
      return
    }

    // 保存到历史
    this.saveHistory(keyword)

    // 加载结果（模拟）
    this.loadResults(keyword)
  },

  // 加载搜索结果
  loadResults(keyword) {
    wx.showLoading({ title: i18n.t('common.loading') })
    
    // 模拟数据
    setTimeout(() => {
      const mockResults = [
        {
          id: '1',
          name: 'Apple ' + keyword,
          regNo: 'TM2024' + Math.random().toString().slice(2, 10),
          image: '',
          price: Math.floor(Math.random() * 50000) + 5000
        },
        {
          id: '2',
          name: 'Test ' + keyword,
          regNo: 'TM2024' + Math.random().toString().slice(2, 10),
          image: '',
          price: Math.floor(Math.random() * 50000) + 5000
        }
      ]

      this.setData({
        results: mockResults,
        total: mockResults.length,
        searched: true
      })
      wx.hideLoading()
    }, 500)
  },

  // 保存搜索历史
  saveHistory(keyword) {
    let history = wx.getStorageSync('searchHistory') || []
    // 去重
    history = history.filter(item => item !== keyword)
    // 添加到开头
    history.unshift(keyword)
    // 最多保存 10 条
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    wx.setStorageSync('searchHistory', history)
    this.setData({ history })
  },

  // 点击历史
  onHistoryTap(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ keyword })
    this.loadResults(keyword)
  },

  // 清空历史
  clearHistory() {
    wx.showModal({
      title: i18n.t('common.confirm'),
      content: i18n.t('searchPage.clearHistory') + '?',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('searchHistory')
          this.setData({ history: [] })
        }
      }
    })
  },

  // 清除关键词
  clearKeyword() {
    this.setData({ keyword: '', results: [], searched: false })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  },

  // 查看详情
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + id
    })
  },

  // 分类点击
  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id
    const category = this.data.recommendCategories.find(c => c.id === id)
    if (category) {
      this.setData({ keyword: category.name })
      this.loadResults(category.name)
    }
  }
})
