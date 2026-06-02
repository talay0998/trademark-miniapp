// 使用 Mock 数据（开发阶段）
const { mockTrademarks } = require('../../utils/mock.js')
const i18n = require('../../utils/i18n.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    currentLanguageName: '中文',
    // 分类选择弹窗
    showCategoryPopup: false,
    allCategories: [],
    // 轮播图数据
    banners: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20trademark%20trading%20platform%20banner%20with%20blue%20gradient%20background%20modern%20business%20style&image_size=landscape_16_9', title: '海量精品商标', subtitle: '即买即用' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=trademark%20registration%20service%20banner%20professional%20legal%20protection%20blue%20theme&image_size=landscape_16_9', title: '专业过户服务', subtitle: '安全可靠' },
      { id: 3, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20trademark%20marketplace%20banner%20shopping%20experience%20purple%20gradient&image_size=landscape_16_9', title: '明码标价', subtitle: '价格透明' }
    ],
    // 宫格导航 (4x4布局)
    gridNav: [],
    // 商标列表
    trademarks: [],
    // 分类列表
    categories: [],
    // 当前分类
    currentCategory: 'all',
    // 排序方式
    sortBy: 'time',
    // 搜索关键词
    searchKey: '',
    // 分页
    page: 1,
    pageSize: 20,
    hasMore: false,
    loading: false,
    useMock: true  // 开发阶段用 Mock 数据
  },

  onLoad() {
    this.initLanguage()
    this.initGridNav()
    this.initCategories()
    this.loadTrademarks()
    
    // 设置TabBar选中项
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0
      })
    }
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    const lang = i18n.getCurrentLanguage()
    const langName = lang === 'zh-CN' ? '中文' : 'ئۇيغۇرچە'
    
    this.setData({
      i18n: {
        title: i18n.t('home.title'),
        subtitle: i18n.t('home.subtitle'),
        searchPlaceholder: i18n.t('home.searchPlaceholder'),
        search: i18n.t('common.search'),
        loading: i18n.t('common.loading'),
        noMore: i18n.t('common.noMore'),
        noData: i18n.t('common.noData'),
        statusActive: i18n.t('status.active'),
        statusPending: i18n.t('status.pending'),
        price: i18n.t('myPosts.price'),
        hotTrademark: i18n.t('home.hotTrademark'),
        newTrademark: i18n.t('home.newTrademark'),
        cheapTrademark: i18n.t('home.cheapTrademark'),
        categoryBrowse: i18n.t('home.categoryBrowse'),
        transferService: i18n.t('home.transferService'),
        onlineConsult: i18n.t('home.onlineConsult'),
        publishTrademark: i18n.t('home.publishTrademark'),
        helpCenter: i18n.t('home.helpCenter'),
        myFavorite: i18n.t('home.myFavorite'),
        browseHistory: i18n.t('home.browseHistory'),
        totalCount: i18n.t('home.totalCount'),
        sortNewest: i18n.t('home.sortNewest'),
        sortPriceAsc: i18n.t('home.sortPriceAsc'),
        sortPriceDesc: i18n.t('home.sortPriceDesc'),
        contactSeller: i18n.t('home.contactSeller'),
        loading: i18n.t('common.loading'),
        noData: i18n.t('common.noData'),
        noMore: i18n.t('common.noMore'),
        cosmetics: i18n.t('category.cosmetics'),
        electronics: i18n.t('category.electronics'),
        clothing: i18n.t('category.clothing'),
        food: i18n.t('category.food'),
        advertising: i18n.t('category.advertising'),
        catering: i18n.t('category.catering'),
        all: i18n.t('category.all')
      },
      isRTL: config.rtl,
      currentLanguageName: langName
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
    this.initGridNav()
    this.initCategories()
  },

  // 显示语言切换
  showLanguageSwitch() {
    // 直接切换语言，不弹窗
    const app = getApp()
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

  // 初始化宫格导航
  initGridNav() {
    this.setData({
      gridNav: [
        { id: 'hot', icon: 'fire-o', text: i18n.t('home.hotTrademark'), color: '#ff6b6b' },
        { id: 'new', icon: 'new-o', text: i18n.t('home.newTrademark'), color: '#4A90E2' },
        { id: 'cheap', icon: 'gold-coin-o', text: i18n.t('home.cheapTrademark'), color: '#ffa940' },
        { id: 'class', icon: 'apps-o', text: i18n.t('home.categoryBrowse'), color: '#36cfc9' },
        { id: 'service', icon: 'certificate', text: i18n.t('home.transferService'), color: '#597ef7' },
        { id: 'consult', icon: 'chat-o', text: i18n.t('home.onlineConsult'), color: '#ff85c0' },
        { id: 'business', icon: 'todo-list-o', text: i18n.t('home.businessAgent'), color: '#9c27b0' },
        { id: 'trademark-agent', icon: 'label-o', text: i18n.t('home.trademarkAgent'), color: '#00bcd4' },
        { id: 'publish', icon: 'plus', text: i18n.t('home.publishTrademark'), color: '#95de64' },
        { id: 'help', icon: 'question-o', text: i18n.t('home.helpCenter'), color: '#ff9c6e' },
        { id: 'class03', icon: 'gem-o', text: i18n.t('category.cosmetics'), color: '#eb2f96' },
        { id: 'class09', icon: 'phone-o', text: i18n.t('category.electronics'), color: '#1890ff' },
        { id: 'class25', icon: 'bag-o', text: i18n.t('category.clothing'), color: '#52c41a' },
        { id: 'class30', icon: 'goods-collect-o', text: i18n.t('category.food'), color: '#fa8c16' },
        { id: 'class35', icon: 'bill-o', text: i18n.t('category.advertising'), color: '#722ed1' },
        { id: 'class43', icon: 'shop-o', text: i18n.t('category.catering'), color: '#13c2c2' }
      ]
    })
  },

  // 初始化分类列表
  initCategories() {
    this.setData({
      categories: [
        { id: 'all', name: i18n.t('category.all') }
      ],
      allCategories: [
        { id: 'all', name: i18n.t('category.all'), icon: 'apps-o' },
        { id: 'class01', name: '第01类-化学原料', icon: 'flask-o' },
        { id: 'class02', name: '第02类-颜料油漆', icon: 'brush-o' },
        { id: 'class03', name: i18n.t('category.cosmetics'), icon: 'gem-o' },
        { id: 'class04', name: '第04类-工业用油', icon: 'oil-o' },
        { id: 'class05', name: '第05类-医药', icon: 'medic-o' },
        { id: 'class06', name: '第06类-金属材料', icon: 'metal-o' },
        { id: 'class07', name: '第07类-机械设备', icon: 'setting-o' },
        { id: 'class08', name: '第08类-手工器械', icon: 'tool-o' },
        { id: 'class09', name: i18n.t('category.electronics'), icon: 'phone-o' },
        { id: 'class10', name: '第10类-医疗器械', icon: 'medical-o' },
        { id: 'class11', name: '第11类-灯具空调', icon: 'bulb-o' },
        { id: 'class12', name: '第12类-运输工具', icon: 'car-o' },
        { id: 'class13', name: '第13类-军火烟火', icon: 'fire-o' },
        { id: 'class14', name: '第14类-珠宝钟表', icon: 'diamond-o' },
        { id: 'class15', name: '第15类-乐器', icon: 'music-o' },
        { id: 'class16', name: '第16类-办公用品', icon: 'paper-o' },
        { id: 'class17', name: '第17类-橡胶制品', icon: 'rubber-o' },
        { id: 'class18', name: '第18类-皮革皮具', icon: 'bag-o' },
        { id: 'class19', name: '第19类-建筑材料', icon: 'building-o' },
        { id: 'class20', name: '第20类-家具', icon: 'sofa-o' },
        { id: 'class21', name: '第21类-厨房洁具', icon: 'kitchen-o' },
        { id: 'class22', name: '第22类-绳网袋篷', icon: 'rope-o' },
        { id: 'class23', name: '第23类-纺织纱线', icon: 'thread-o' },
        { id: 'class24', name: '第24类-布料床单', icon: 'fabric-o' },
        { id: 'class25', name: i18n.t('category.clothing'), icon: 'shirt-o' },
        { id: 'class26', name: '第26类-纽扣拉链', icon: 'button-o' },
        { id: 'class27', name: '第27类-地毯席垫', icon: 'carpet-o' },
        { id: 'class28', name: '第28类-健身器材', icon: 'fitness-o' },
        { id: 'class29', name: '第29类-食品', icon: 'food-o' },
        { id: 'class30', name: i18n.t('category.food'), icon: 'goods-collect-o' },
        { id: 'class31', name: '第31类-农林生鲜', icon: 'agriculture-o' },
        { id: 'class32', name: '第32类-啤酒饮料', icon: 'beer-o' },
        { id: 'class33', name: '第33类-酒', icon: 'wine-o' },
        { id: 'class34', name: '第34类-烟草烟具', icon: 'smoke-o' },
        { id: 'class35', name: i18n.t('category.advertising'), icon: 'bill-o' },
        { id: 'class36', name: '第36类-金融物管', icon: 'money-o' },
        { id: 'class37', name: '第37类-建筑修理', icon: 'repair-o' },
        { id: 'class38', name: '第38类-通讯服务', icon: 'communication-o' },
        { id: 'class39', name: '第39类-运输贮藏', icon: 'transport-o' },
        { id: 'class40', name: '第40类-材料加工', icon: 'processing-o' },
        { id: 'class41', name: '第41类-教育娱乐', icon: 'education-o' },
        { id: 'class42', name: '第42类-科技服务', icon: 'science-o' },
        { id: 'class43', name: i18n.t('category.catering'), icon: 'shop-o' },
        { id: 'class44', name: '第44类-医疗园艺', icon: 'hospital-o' },
        { id: 'class45', name: '第45类-社会服务', icon: 'service-o' }
      ]
    })
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadMore()
    }
  },

  onPullDownRefresh() {
    this.setData({ page: 1, trademarks: [], hasMore: true })
    this.loadTrademarks(() => {
      wx.stopPullDownRefresh()
    })
  },

  // 加载商标列表（Mock 模式）
  loadTrademarks(callback) {
    if (this.data.loading) return
    this.setData({ loading: true })

    // 使用 Mock 数据，前端过滤/排序
    let list = mockTrademarks.slice()

    // 分类过滤
    if (this.data.currentCategory !== 'all') {
      const classNum = this.data.currentCategory.replace('class', '')
      list = list.filter(item => item.class.startsWith('第' + classNum + '类'))
    }

    // 搜索过滤
    if (this.data.searchKey) {
      const key = this.data.searchKey.toLowerCase()
      list = list.filter(item =>
        item.name.toLowerCase().includes(key) ||
        item.regNo.includes(key)
      )
    }

    // 排序
    if (this.data.sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (this.data.sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    } else {
      // 默认按注册日期倒序
      list.sort((a, b) => b.regDate.localeCompare(a.regDate))
    }

    // 模拟分页
    const start = (this.data.page - 1) * this.data.pageSize
    const paged = list.slice(start, start + this.data.pageSize)

    setTimeout(() => {
      this.setData({
        trademarks: paged,
        hasMore: list.length > start + this.data.pageSize,
        loading: false
      })
      if (callback) callback()
    }, 300)

    // 真实 API 模式（后端跑起来后切换）
    /*
    const app = getApp()
    wx.request({
      url: app.globalData.baseUrl + '/api/public/trademarks',
      method: 'GET',
      data: {
        page: this.data.page,
        page_size: this.data.pageSize,
        category: this.data.currentCategory === 'all' ? '' : this.data.currentCategory,
        sort: this.data.sortBy,
        keyword: this.data.searchKey
      },
      success: (res) => {
        if (res.data.code === 0) {
          const list = res.data.data.list || []
          this.setData({
            trademarks: list,
            hasMore: list.length >= this.data.pageSize
          })
        }
      },
      fail: () => {
        wx.showToast({ title: '加载失败', icon: 'none' })
      },
      complete: () => {
        this.setData({ loading: false })
        if (callback) callback()
      }
    })
    */
  },

  // 加载更多
  loadMore() {
    this.setData({ page: this.data.page + 1 })
    this.loadTrademarks()
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ searchKey: e.detail.value })
  },

  // 清除搜索
  clearSearch() {
    this.setData({ searchKey: '', page: 1, trademarks: [], hasMore: true })
    this.loadTrademarks()
  },

  // 执行搜索
  onSearch() {
    this.setData({ page: 1, trademarks: [], hasMore: true })
    this.loadTrademarks()
  },

  // 分类切换
  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id
    this.setData({ currentCategory: id, page: 1, trademarks: [], hasMore: true })
    this.loadTrademarks()
  },

  // 排序切换
  onSort(e) {
    const sort = e.currentTarget.dataset.sort
    this.setData({ sortBy: sort, page: 1, trademarks: [], hasMore: true })
    this.loadTrademarks()
  },

  // 查看详情
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + id
    })
  },

  // 联系对方
  onContact(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + id
    })
  },

  // 发布商标
  goPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    })
  },

  // 显示筛选
  showFilter() {
    wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
  },

  // 宫格导航点击
  onGridNav(e) {
    const id = e.currentTarget.dataset.id
    switch(id) {
      case 'hot':
        this.setData({ sortBy: 'time', page: 1, trademarks: [], hasMore: true })
        this.loadTrademarks()
        break
      case 'new':
        this.setData({ sortBy: 'time', page: 1, trademarks: [], hasMore: true })
        this.loadTrademarks()
        break
      case 'cheap':
        this.setData({ sortBy: 'price-asc', page: 1, trademarks: [], hasMore: true })
        this.loadTrademarks()
        break
      case 'class':
        this.showCategorySelector()
        break
      case 'service':
        wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
        break
      case 'consult':
        wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
        break
      case 'business':
        wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
        break
      case 'trademark-agent':
        wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
        break
      case 'publish':
        this.goPublish()
        break
      case 'help':
        wx.showToast({ title: i18n.t('common.loading'), icon: 'none' })
        break
      case 'class03':
      case 'class09':
      case 'class25':
      case 'class30':
      case 'class35':
      case 'class43':
        // 分类筛选
        this.setData({ currentCategory: id, page: 1, trademarks: [], hasMore: true })
        this.loadTrademarks()
        break
    }
  },

  // 显示分类选择器
  showCategorySelector() {
    this.setData({ showCategoryPopup: true })
  },

  // 隐藏分类选择器
  hideCategorySelector() {
    this.setData({ showCategoryPopup: false })
  },

  // 选择分类
  onCategorySelect(e) {
    const id = e.currentTarget.dataset.id
    this.setData({ 
      currentCategory: id, 
      showCategoryPopup: false,
      page: 1, 
      trademarks: [], 
      hasMore: true 
    })
    this.loadTrademarks()
  }
})
