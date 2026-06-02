/**
 * AI聊天路由
 */

const express = require('express')
const router = express.Router()
const { catchAsync } = require('../middleware/error')
const { authUser, authAdmin, checkPermission } = require('../middleware/auth')
const aiService = require('../services/aiService')
const ChatMessage = require('../models/ChatMessage')

/**
 * 用户聊天接口
 * POST /api/ai/chat
 */
router.post('/chat', authUser, catchAsync(async (req, res) => {
  const { sessionId, message, context } = req.body
  const userId = req.userId
  
  if (!sessionId || !message) {
    return res.status(400).json({
      success: false,
      message: '缺少必要参数'
    })
  }
  
  // 先尝试FAQ匹配
  const faqAnswer = aiService.getFAQAnswer(message)
  if (faqAnswer) {
    // 保存消息
    await ChatMessage.create([
      { sessionId, userId, role: 'user', content: message },
      { sessionId, userId, role: 'assistant', content: faqAnswer, type: 'faq' }
    ])
    
    return res.json({
      success: true,
      content: faqAnswer,
      type: 'faq'
    })
  }
  
  // 调用AI服务
  const result = await aiService.chat(sessionId, userId, message, context || {})
  
  res.json(result)
}))

/**
 * 获取聊天历史
 * GET /api/ai/history/:sessionId
 */
router.get('/history/:sessionId', authUser, catchAsync(async (req, res) => {
  const { sessionId } = req.params
  const { limit = 50 } = req.query
  
  const messages = await ChatMessage.find({ sessionId, userId: req.userId })
    .sort({ createdAt: 1 })
    .limit(parseInt(limit))
  
  res.json({
    success: true,
    data: messages
  })
}))

/**
 * 获取商标推荐
 * POST /api/ai/recommend
 */
router.post('/recommend', authUser, catchAsync(async (req, res) => {
  const { needs } = req.body
  
  const trademarks = await aiService.recommendTrademarks(needs || {})
  
  res.json({
    success: true,
    data: trademarks
  })
}))

/**
 * 获取交易引导
 * GET /api/ai/transaction-guide/:step
 */
router.get('/transaction-guide/:step', catchAsync(async (req, res) => {
  const { step } = req.params
  
  const guide = aiService.getTransactionGuide(step)
  
  if (!guide) {
    return res.status(404).json({
      success: false,
      message: '未找到对应的引导信息'
    })
  }
  
  res.json({
    success: true,
    data: guide
  })
}))

/**
 * 管理员：获取聊天记录列表
 * GET /api/ai/admin/sessions
 */
router.get('/admin/sessions', authAdmin, checkPermission('ai_manage'), catchAsync(async (req, res) => {
  const { page = 1, pageSize = 20 } = req.query
  
  // 聚合获取会话列表
  const sessions = await ChatMessage.aggregate([
    {
      $group: {
        _id: '$sessionId',
        userId: { $first: '$userId' },
        lastMessage: { $last: '$content' },
        lastTime: { $last: '$createdAt' },
        messageCount: { $sum: 1 }
      }
    },
    {
      $sort: { lastTime: -1 }
    },
    {
      $skip: (page - 1) * pageSize
    },
    {
      $limit: parseInt(pageSize)
    }
  ])
  
  const total = await ChatMessage.distinct('sessionId').then(ids => ids.length)
  
  res.json({
    success: true,
    data: {
      list: sessions,
      total,
      page: parseInt(page),
      pageSize: parseInt(pageSize)
    }
  })
}))

/**
 * 管理员：获取会话详情
 * GET /api/ai/admin/sessions/:sessionId
 */
router.get('/admin/sessions/:sessionId', authAdmin, checkPermission('ai_manage'), catchAsync(async (req, res) => {
  const { sessionId } = req.params
  
  const messages = await ChatMessage.find({ sessionId })
    .sort({ createdAt: 1 })
  
  res.json({
    success: true,
    data: messages
  })
}))

module.exports = router
