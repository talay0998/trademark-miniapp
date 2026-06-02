const i18n = require('../../utils/i18n.js')
const api = require('../../utils/api.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    sessionId: '',
    transactionId: '',
    messages: [],
    inputMessage: '',
    aiTyping: false,
    scrollToView: '',
    quickQuestions: [
      '如何购买商标？',
      '商标过户流程',
      '交易安全吗？',
      '如何发布商标？'
    ]
  },

  onLoad(options) {
    this.setData({
      sessionId: this.generateSessionId(),
      transactionId: options.transactionId || ''
    })
    this.initLanguage()
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        quickQuestions: '您可以问我：',
        inputPlaceholder: '输入您的问题...',
        send: '发送'
      },
      isRTL: config.rtl
    })
  },

  // 生成会话ID
  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  },

  // 输入变化
  onInputChange(e) {
    this.setData({ inputMessage: e.detail })
  },

  // 发送快捷问题
  sendQuickQuestion(e) {
    const question = e.currentTarget.dataset.question
    this.setData({ inputMessage: question })
    this.sendMessage()
  },

  // 发送消息
  async sendMessage() {
    const message = this.data.inputMessage.trim()
    if (!message || this.data.aiTyping) return
    
    // 添加用户消息
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: message
    }
    
    this.setData({
      messages: [...this.data.messages, userMsg],
      inputMessage: '',
      aiTyping: true
    })
    
    this.scrollToBottom()
    
    try {
      // 调用AI接口
      const res = await api.post('/api/ai/chat', {
        sessionId: this.data.sessionId,
        message: message,
        context: {
          transactionId: this.data.transactionId
        }
      })
      
      if (res.success) {
        // 添加AI回复
        const aiMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: res.content
        }
        
        this.setData({
          messages: [...this.data.messages, aiMsg],
          aiTyping: false
        })
        
        this.scrollToBottom()
      }
    } catch (error) {
      console.error('AI聊天失败:', error)
      this.setData({ aiTyping: false })
      wx.showToast({ title: '发送失败', icon: 'none' })
    }
  },

  // 滚动到底部
  scrollToBottom() {
    const index = this.data.messages.length - 1
    this.setData({
      scrollToView: `msg-${index}`
    })
  }
})
