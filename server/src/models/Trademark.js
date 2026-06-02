/**
 * 商标数据模型
 */
const mongoose = require('mongoose')
const Schema = mongoose.Schema

const trademarkSchema = new Schema({
  // 基本信息
  name: {
    type: String,
    required: [true, '商标名称不能为空'],
    trim: true
  },
  regNo: {
    type: String,
    required: [true, '注册号不能为空'],
    unique: true
  },
  internationalClass: {
    type: String,
    required: [true, '国际分类不能为空']
  },
  
  // 商标详情
  image: {
    type: String,
    default: ''
  },
  certificate: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  approvedGoods: [{
    type: String
  }],
  
  // 注册信息
  regDate: {
    type: Date,
    required: true
  },
  expireDate: {
    type: Date,
    required: true
  },
  
  // 交易信息
  price: {
    type: Number,
    required: [true, '价格不能为空'],
    min: [0, '价格不能为负数']
  },
  intentionPrice: {
    type: Boolean,
    default: false
  },
  
  // 状态
  status: {
    type: String,
    enum: ['pending', 'active', 'sold', 'rejected', 'offline'],
    default: 'pending'
  },
  
  // 发布者信息
  publisher: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contactName: {
    type: String,
    default: ''
  },
  contactPhone: {
    type: String,
    default: ''
  },
  contactWechat: {
    type: String,
    default: ''
  },
  
  // 统计数据
  viewCount: {
    type: Number,
    default: 0
  },
  favoriteCount: {
    type: Number,
    default: 0
  },
  
  // 审核信息
  reviewedBy: {
    type: Schema.Types.ObjectId,
    ref: 'Admin'
  },
  reviewedAt: {
    type: Date
  },
  rejectReason: {
    type: String,
    default: ''
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

// 索引
trademarkSchema.index({ name: 'text', regNo: 1 })
trademarkSchema.index({ status: 1, createdAt: -1 })
trademarkSchema.index({ internationalClass: 1 })

// 虚拟字段：是否可交易
trademarkSchema.virtual('isTradeable').get(function() {
  return this.status === 'active'
})

module.exports = mongoose.model('Trademark', trademarkSchema)
