/**
 * 交易数据模型
 * 支持双方确认流程
 */
const mongoose = require('mongoose')
const Schema = mongoose.Schema

const transactionSchema = new Schema({
  // 关联商标
  trademark: {
    type: Schema.Types.ObjectId,
    ref: 'Trademark',
    required: true
  },
  
  // 交易双方
  seller: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  buyer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // 交易金额
  price: {
    type: Number,
    required: true
  },
  
  // 交易状态
  status: {
    type: String,
    enum: [
      'initiated',      // 已发起
      'seller_confirmed', // 卖家已确认
      'buyer_confirmed',  // 买家已确认
      'both_confirmed',   // 双方都已确认
      'completed',        // 交易完成
      'cancelled'         // 已取消
    ],
    default: 'initiated'
  },
  
  // 确认信息
  sellerConfirmedAt: {
    type: Date
  },
  buyerConfirmedAt: {
    type: Date
  },
  
  // 取消信息
  cancelledBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  cancelReason: {
    type: String,
    default: ''
  },
  cancelledAt: {
    type: Date
  },
  
  // 完成信息
  completedAt: {
    type: Date
  },
  completedBy: {
    type: Schema.Types.ObjectId,
    ref: 'Admin' // 管理员确认完成
  },
  
  // 备注信息
  notes: [{
    content: String,
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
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
  timestamps: true
})

// 索引
transactionSchema.index({ trademark: 1 })
transactionSchema.index({ seller: 1, buyer: 1 })
transactionSchema.index({ status: 1, createdAt: -1 })

// 方法：卖家确认
transactionSchema.methods.sellerConfirm = function() {
  if (this.status === 'initiated' || this.status === 'buyer_confirmed') {
    this.sellerConfirmedAt = new Date()
    
    if (this.status === 'buyer_confirmed') {
      this.status = 'both_confirmed'
    } else {
      this.status = 'seller_confirmed'
    }
    return true
  }
  return false
}

// 方法：买家确认
transactionSchema.methods.buyerConfirm = function() {
  if (this.status === 'initiated' || this.status === 'seller_confirmed') {
    this.buyerConfirmedAt = new Date()
    
    if (this.status === 'seller_confirmed') {
      this.status = 'both_confirmed'
    } else {
      this.status = 'buyer_confirmed'
    }
    return true
  }
  return false
}

// 方法：完成交易
transactionSchema.methods.complete = function(adminId) {
  if (this.status === 'both_confirmed') {
    this.status = 'completed'
    this.completedAt = new Date()
    this.completedBy = adminId
    return true
  }
  return false
}

// 方法：取消交易
transactionSchema.methods.cancel = function(userId, reason = '') {
  if (this.status !== 'completed') {
    this.status = 'cancelled'
    this.cancelledBy = userId
    this.cancelReason = reason
    this.cancelledAt = new Date()
    return true
  }
  return false
}

module.exports = mongoose.model('Transaction', transactionSchema)
