// pages/my-posts/my-posts.js
const app = getApp()
const { t, getCurrentLanguage, getLanguageConfig } = require('../../utils/i18n.js')

Page({
  data: {
    currentTab: 'published',
    trademarks: [],
    loading: false,
    // 国际化
    i18n: {},
    language: 'zh-CN',
    isRTL: false
  },

  onLoad() {
    this.initLanguage()
    this.loadMyPosts()
  },

  onShow() {
    this.checkLanguageChange()
    this.loadMyPosts()
  },

  // 初始化语言
  initLanguage() {
    const language = getCurrentLanguage()
    const langConfig = getLanguageConfig()
    this.setData({
      language,
      isRTL: langConfig.rtl,
      i18n: {
        title: t('myPosts.title'),
        published: t('myPosts.published'),
        pending: t('myPosts.pending'),
        rejected: t('myPosts.rejected'),
        noData: t('myPosts.noData'),
        goPublish: t('myPosts.goPublish'),
        edit: t('myPosts.edit'),
        delete: t('myPosts.delete'),
        deleteConfirm: t('myPosts.deleteConfirm'),
        deleteSuccess: t('myPosts.deleteSuccess'),
        deleteFail: t('myPosts.deleteFail'),
        regNo: t('myPosts.regNo'),
        statusActive: t('status.active'),
        statusPending: t('status.pending'),
        statusRejected: t('status.rejected')
      }
    })
    // 设置页面标题
    wx.setNavigationBarTitle({
      title: t('myPosts.title')
    })
  },

  // 检查语言是否变化
  checkLanguageChange() {
    const currentLang = getCurrentLanguage()
    if (currentLang !== this.data.language) {
      this.initLanguage()
    }
  },

  // 切换选项卡
  switchTab(e) {
    const tab = e.detail.name || e.currentTarget.dataset.tab
    if (tab && tab !== this.data.currentTab) {
      this.setData({ currentTab: tab })
      this.loadMyPosts()
    }
  },

  // 加载我的发布
  async loadMyPosts() {
    if (this.data.loading) return
    this.setData({ loading: true })

    try {
      const res = await this.requestAPI('/api/auth/my-trademarks', 'GET')
      if (res.code === 0) {
        let list = res.data || []
        
        // 根据选项卡筛选
        list = this.filterByTab(list)
        
        // 添加状态文本（根据语言版本）
        list = list.map(item => ({
          ...item,
          statusText: this.getStatusText(item.status)
        }))
        
        this.setData({ trademarks: list })
      }
    } catch (err) {
      console.error('加载失败', err)
      // 使用模拟数据
      this.useMockData()
    } finally {
      this.setData({ loading: false })
    }
  },

  // 根据选项卡筛选
  filterByTab(list) {
    const { currentTab } = this.data
    if (currentTab === 'published') {
      return list.filter(item => item.status === 'active')
    } else if (currentTab === 'pending') {
      return list.filter(item => item.status === 'pending')
    } else if (currentTab === 'rejected') {
      return list.filter(item => item.status === 'rejected')
    }
    return list
  },

  // 获取状态文本（语言隔离）
  getStatusText(status) {
    const statusMap = {
      'active': this.data.i18n.statusActive || '已上架',
      'pending': this.data.i18n.statusPending || '审核中',
      'rejected': this.data.i18n.statusRejected || '已拒绝'
    }
    return statusMap[status] || status
  },

  // 模拟数据
  useMockData() {
    const mockData = [
      {
        id: '1',
        name: '测试商标A',
        regNo: 'TM20240001',
        image: '',
        price: 25000,
        status: 'active',
        statusText: this.data.i18n.statusActive || '已上架'
      },
      {
        id: '2',
        name: '测试商标B',
        regNo: 'TM20240002',
        image: '',
        price: 18000,
        status: 'pending',
        statusText: this.data.i18n.statusPending || '审核中'
      },
      {
        id: '3',
        name: '测试商标C',
        regNo: 'TM20240003',
        image: '',
        price: 12000,
        status: 'rejected',
        statusText: this.data.i18n.statusRejected || '已拒绝'
      }
    ]
    
    let filtered = this.filterByTab(mockData)
    
    this.setData({ trademarks: filtered })
  },

  // 编辑发布
  editPost(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/publish/publish?id=' + id
    })
  },

  // 删除发布
  deletePost(e) {
    const id = e.currentTarget.dataset.id
    const { i18n } = this.data
    
    wx.showModal({
      title: i18n.deleteConfirm || '确定删除该商标？',
      content: '',
      success: async (res) => {
        if (res.confirm) {
          try {
            const result = await this.requestAPI('/api/auth/trademarks/' + id, 'DELETE')
            if (result.code === 0) {
              wx.showToast({ 
                title: i18n.deleteSuccess || '删除成功', 
                icon: 'success' 
              })
              this.loadMyPosts()
            }
          } catch (err) {
            wx.showToast({ 
              title: i18n.deleteFail || '删除失败', 
              icon: 'none' 
            })
          }
        }
      }
    })
  },

  // 去发布
  goPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    })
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
