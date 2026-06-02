/**
 * AI机器人服务
 * 支持智能客服、交易引导、商标推荐
 */

const axios = require('axios')
const ChatMessage = require('../models/ChatMessage')
const Trademark = require('../models/Trademark')
const Transaction = require('../models/Transaction')

class AIService {
  constructor() {
    this.apiUrl = process.env.AI_API_URL
    this.apiKey = process.env.AI_API_KEY
    this.model = process.env.AI_MODEL || 'gpt-3.5-turbo'
  }

  /**
   * 发送聊天消息
   */
  async chat(sessionId, userId, userMessage, context = {}) {
    try {
      // 获取历史消息
      const history = await this.getChatHistory(sessionId, 10)
      
      // 构建系统提示
      const systemPrompt = this.buildSystemPrompt(context)
      
      // 构建消息列表
      const messages = [
        { role: 'system', content: systemPrompt },
        ...history.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: userMessage }
      ]
      
      // 调用AI API
      const response = await this.callAIAPI(messages)
      
      // 保存用户消息
      await ChatMessage.create({
        sessionId,
        userId,
        role: 'user',
        content: userMessage
      })
      
      // 保存AI回复
      await ChatMessage.create({
        sessionId,
        userId,
        role: 'assistant',
        content: response.content,
        type: response.type || 'text'
      })
      
      return {
        success: true,
        content: response.content,
        type: response.type || 'text',
        relatedData: response.relatedData
      }
    } catch (error) {
      console.error('[AI] 聊天错误:', error)
      return {
        success: false,
        content: '抱歉，我遇到了一些问题，请稍后再试。',
        type: 'text'
      }
    }
  }

  /**
   * 构建系统提示
   */
  buildSystemPrompt(context) {
    return `你是商标交易平台的智能助手，你的职责是：

1. **智能客服问答**
   - 解答用户关于商标交易的问题
   - 解释商标分类、注册流程、交易流程等
   - 回答价格、过户、法律相关咨询

2. **交易流程引导**
   - 引导买家选择合适的商标
   - 指导交易确认流程
   - 提醒注意事项和风险

3. **商标推荐**
   - 根据用户需求推荐商标
   - 分析商标价值和适用场景

**重要规则：**
- 使用纯中文回复
- 保持专业、友好的态度
- 不确定的问题建议用户联系客服
- 涉及法律问题建议咨询专业人士

当前用户语言: ${context.language || 'zh-CN'}
当前页面: ${context.page || '首页'}`
  }

  /**
   * 调用AI API
   */
  async callAIAPI(messages) {
    try {
      const response = await axios.post(
        `${this.apiUrl}/chat/completions`,
        {
          model: this.model,
          messages,
          temperature: 0.7,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )
      
      const content = response.data.choices[0].message.content
      
      // 分析回复类型
      const type = this.analyzeResponseType(content)
      
      return {
        content,
        type
      }
    } catch (error) {
      console.error('[AI] API调用失败:', error.response?.data || error.message)
      throw error
    }
  }

  /**
   * 分析回复类型
   */
  analyzeResponseType(content) {
    if (content.includes('推荐') || content.includes('建议')) {
      return 'trademark_recommend'
    }
    if (content.includes('交易') || content.includes('确认')) {
      return 'transaction_guide'
    }
    return 'text'
  }

  /**
   * 获取聊天历史
   */
  async getChatHistory(sessionId, limit = 10) {
    return await ChatMessage.find({ sessionId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .then(messages => messages.reverse())
  }

  /**
   * 推荐商标
   */
  async recommendTrademarks(userNeeds, limit = 5) {
    try {
      // 基于用户需求搜索商标
      const query = { status: 'active' }
      
      // 如果有分类需求
      if (userNeeds.category) {
        query.internationalClass = new RegExp(userNeeds.category, 'i')
      }
      
      // 如果有价格范围
      if (userNeeds.maxPrice) {
        query.price = { $lte: userNeeds.maxPrice }
      }
      
      const trademarks = await Trademark.find(query)
        .sort({ viewCount: -1, createdAt: -1 })
        .limit(limit)
      
      return trademarks
    } catch (error) {
      console.error('[AI] 推荐商标失败:', error)
      return []
    }
  }

  /**
   * 交易引导
   */
  getTransactionGuide(step) {
    const guides = {
      'initiated': {
        title: '交易已发起',
        steps: [
          '卖家将收到交易通知',
          '卖家确认后，您需要确认购买',
          '双方确认后，管理员将处理交易',
          '交易完成后，商标将标记为已售出'
        ]
      },
      'seller_confirmed': {
        title: '卖家已确认',
        steps: [
          '请确认您要购买此商标',
          '确认后等待管理员处理',
          '交易完成后联系过户事宜'
        ]
      },
      'buyer_confirmed': {
        title: '买家已确认',
        steps: [
          '等待卖家确认',
          '双方确认后，管理员将处理交易'
        ]
      },
      'both_confirmed': {
        title: '双方已确认',
        steps: [
          '管理员正在处理交易',
          '请耐心等待',
          '如有问题请联系客服'
        ]
      }
    }
    
    return guides[step] || null
  }

  /**
   * 常见问题解答
   */
  getFAQAnswer(question) {
    const faqs = {
      '如何购买商标': '购买商标流程：1. 浏览商标列表 2. 选择心仪商标 3. 点击"联系对方"或发起交易 4. 双方确认后完成交易',
      '商标过户流程': '商标过户需要：1. 双方签订转让协议 2. 向商标局提交转让申请 3. 等待商标局审核 4. 审核通过后完成过户',
      '交易安全吗': '平台提供交易保障，所有交易需双方确认，管理员监督完成。建议使用平台担保交易。',
      '如何发布商标': '发布商标流程：1. 点击"发布商标" 2. 填写商标信息 3. 上传商标图片和证书 4. 提交审核 5. 审核通过后上架'
    }
    
    // 模糊匹配
    for (const [key, value] of Object.entries(faqs)) {
      if (question.includes(key)) {
        return value
      }
    }
    
    return null
  }
}

module.exports = new AIService()
