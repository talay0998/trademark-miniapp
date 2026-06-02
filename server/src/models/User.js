/**
 * 用户数据模型
 */
const mongoose = require('mongoose')
const Schema = mongoose.Schema

const userSchema = new Schema({
  // 微信信息
  openid: {
    type: String,
    required: true,
    unique: true
  },
  unionid: {
    type: String
  },
  
  // 基本信息
  nickName: {
    type: String,
    default: '用户'
  },
  avatarUrl: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },
  
  // 认证状态
  isVerified: {
    type: Boolean,
    default: false
  },
  verifyInfo: {
    realName: String,
    idCard: String,
    verifiedAt: Date
  },
  
  // 统计数据
  stats: {
    publishCount: { type: Number, default: 0 },
    soldCount: { type: Number, default: 0 },
    boughtCount: { type: Number, default: 0 },
    favoriteCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 }
  },
  
  // 设置
  settings: {
    language: {
      type: String,
      enum: ['zh-CN', 'ug-CN'],
      default: 'zh-CN'
    },
    notifications: {
      type: Boolean,
      default: true
    }
  },
  
  // 状态
  status: {
    type: String,
    enum: ['active', 'banned', 'deleted'],
    default: 'active'
  },
  
  // 时间戳
  lastLoginAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// 索引
userSchema.index({ openid: 1 })
userSchema.index({ phone: 1 })

module.exports = mongoose.model('User', userSchema)
