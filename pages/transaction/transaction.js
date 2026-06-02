const i18n = require('../../utils/i18n.js')
const api = require('../../utils/api.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    transactionId: '',
    transaction: {
      trademark: {},
      seller: {},
      buyer: {},
      status: 'initiated'
    },
    statusType: 'primary',
    statusText: '',
    canConfirm: false,
    canCancel: false,
    confirmButtonText: '',
    userRole: '' // 'seller' or 'buyer'
  },

  onLoad(options) {
    this.setData({ transactionId: options.id })
    this.initLanguage()
    this.loadTransaction()
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        transactionInfo: '交易信息',
        transactionStatus: '交易状态',
        initiated: '已发起',
        sellerConfirmed: '卖家已确认',
        buyerConfirmed: '买家已确认',
        completed: '交易完成',
        seller: '卖家',
        buyer: '买家',
        cancelTransaction: '取消交易',
        confirmTransaction: '确认交易',
        aiAssistant: 'AI助手'
      },
      isRTL: config.rtl
    })
  },

  // 加载交易详情
  async loadTransaction() {
    try {
      const res = await api.get(`/api/transactions/${this.data.transactionId}`)
      
      if (res.success) {
        const transaction = res.data
        const currentUserId = wx.getStorageSync('userId')
        
        // 判断用户角色
        const userRole = transaction.seller._id === currentUserId ? 'seller' : 'buyer'
        
        // 判断是否可以确认
        let canConfirm = false
        let confirmButtonText = ''
        
        if (userRole === 'seller' && 
            (transaction.status === 'initiated' || transaction.status === 'buyer_confirmed')) {
          canConfirm = true
          confirmButtonText = '确认出售'
        } else if (userRole === 'buyer' && 
            (transaction.status === 'initiated' || transaction.status === 'seller_confirmed')) {
          canConfirm = true
          confirmButtonText = '确认购买'
        }
        
        // 判断是否可以取消
        const canCancel = transaction.status !== 'completed' && transaction.status !== 'cancelled'
        
        this.setData({
          transaction,
          userRole,
          canConfirm,
          canCancel,
          confirmButtonText,
          statusType: this.getStatusType(transaction.status),
          statusText: this.getStatusText(transaction.status)
        })
      }
    } catch (error) {
      console.error('加载交易失败:', error)
      wx.showToast({ title: '加载失败', icon: 'none' })
    }
  },

  // 获取状态类型
  getStatusType(status) {
    const types = {
      'initiated': 'primary',
      'seller_confirmed': 'warning',
      'buyer_confirmed': 'warning',
      'both_confirmed': 'success',
      'completed': 'success',
      'cancelled': 'danger'
    }
    return types[status] || 'default'
  },

  // 获取状态文本
  getStatusText(status) {
    const texts = {
      'initiated': '已发起',
      'seller_confirmed': '卖家已确认',
      'buyer_confirmed': '买家已确认',
      'both_confirmed': '双方已确认',
      'completed': '交易完成',
      'cancelled': '已取消'
    }
    return texts[status] || status
  },

  // 确认交易
  async confirmTransaction() {
    try {
      const url = this.data.userRole === 'seller' 
        ? `/api/transactions/${this.data.transactionId}/seller-confirm`
        : `/api/transactions/${this.data.transactionId}/buyer-confirm`
      
      const res = await api.post(url)
      
      if (res.success) {
        wx.showToast({ title: '确认成功', icon: 'success' })
        this.loadTransaction()
      }
    } catch (error) {
      wx.showToast({ title: '确认失败', icon: 'none' })
    }
  },

  // 取消交易
  async cancelTransaction() {
    try {
      const result = await wx.showModal({
        title: '确认取消',
        content: '确定要取消此交易吗？'
      })
      
      if (result.confirm) {
        const res = await api.post(`/api/transactions/${this.data.transactionId}/cancel`, {
          reason: ''
        })
        
        if (res.success) {
          wx.showToast({ title: '已取消', icon: 'success' })
          this.loadTransaction()
        }
      }
    } catch (error) {
      wx.showToast({ title: '取消失败', icon: 'none' })
    }
  },

  // 打开AI聊天
  openAIChat() {
    wx.navigateTo({
      url: `/pages/ai-chat/ai-chat?transactionId=${this.data.transactionId}`
    })
  }
})
