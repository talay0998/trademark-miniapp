/**
 * 管理员数据模型
 */
const mongoose = require('mongoose')
const Schema = mongoose.Schema

const adminSchema = new Schema({
  // 登录信息
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  
  // 基本信息
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  
  // 角色
  role: {
    type: String,
    enum: ['super_admin', 'admin', 'operator'],
    default: 'operator'
  },
  
  // 权限
  permissions: [{
    type: String,
    enum: [
      'trademark_view',
      'trademark_audit',
      'trademark_edit',
      'trademark_delete',
      'user_view',
      'user_edit',
      'user_ban',
      'transaction_view',
      'transaction_process',
      'ai_manage',
      'system_settings'
    ]
  }],
  
  // 状态
  status: {
    type: String,
    enum: ['active', 'inactive', 'banned'],
    default: 'active'
  },
  
  // 登录信息
  lastLoginAt: {
    type: Date
  },
  lastLoginIp: {
    type: String
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// 默认超级管理员权限
adminSchema.statics.getDefaultPermissions = function(role) {
  const permissions = {
    super_admin: [
      'trademark_view', 'trademark_audit', 'trademark_edit', 'trademark_delete',
      'user_view', 'user_edit', 'user_ban',
      'transaction_view', 'transaction_process',
      'ai_manage', 'system_settings'
    ],
    admin: [
      'trademark_view', 'trademark_audit', 'trademark_edit',
      'user_view', 'user_edit',
      'transaction_view', 'transaction_process'
    ],
    operator: [
      'trademark_view', 'trademark_audit',
      'user_view',
      'transaction_view'
    ]
  }
  return permissions[role] || []
}

module.exports = mongoose.model('Admin', adminSchema)
