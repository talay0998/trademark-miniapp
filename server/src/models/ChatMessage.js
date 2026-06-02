/**
 * AI聊天记录模型
 */
const mongoose = require('mongoose')
const Schema = mongoose.Schema

const chatMessageSchema = new Schema({
  // 会话ID
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  
  // 用户
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // 消息内容
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  
  // 消息类型
  type: {
    type: String,
    enum: ['text', 'trademark_recommend', 'transaction_guide', 'faq'],
    default: 'text'
  },
  
  // 关联数据
  relatedData: {
    trademarkId: {
      type: Schema.Types.ObjectId,
      ref: 'Trademark'
    },
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: 'Transaction'
    }
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// 索引
chatMessageSchema.index({ sessionId: 1, createdAt: 1 })
chatMessageSchema.index({ userId: 1 })

module.exports = mongoose.model('ChatMessage', chatMessageSchema)
