/**
 * 交易路由
 * 处理交易确认流程
 */

const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')
const { catchAsync, AppError, notFoundError, forbiddenError } = require('../middleware/error')
const { authUser, authAdmin, checkPermission } = require('../middleware/auth')

const Transaction = require('../models/Transaction')
const Trademark = require('../models/Trademark')
const User = require('../models/User')

/**
 * 发起交易
 * POST /api/transactions
 */
router.post('/', authUser, catchAsync(async (req, res) => {
  const { trademarkId } = req.body
  const buyerId = req.userId
  
  // 检查商标是否存在且可交易
  const trademark = await Trademark.findById(tremarkId)
  if (!trademark) {
    throw notFoundError('商标')
  }
  
  if (trademark.status !== 'active') {
    throw new AppError('该商标暂不可交易', 400, 'TRADE_NOT_AVAILABLE')
  }
  
  // 检查是否是自己的商标
  if (trademark.publisher.toString() === buyerId) {
    throw new AppError('不能购买自己发布的商标', 400, 'CANNOT_BUY_OWN')
  }
  
  // 检查是否已有进行中的交易
  const existingTransaction = await Transaction.findOne({
    trademark: trademarkId,
    status: { $in: ['initiated', 'seller_confirmed', 'buyer_confirmed', 'both_confirmed'] }
  })
  
  if (existingTransaction) {
    throw new AppError('该商标已有进行中的交易', 400, 'TRANSACTION_EXISTS')
  }
  
  // 创建交易
  const transaction = await Transaction.create({
    trademark: trademarkId,
    seller: trademark.publisher,
    buyer: buyerId,
    price: trademark.price,
    status: 'initiated'
  })
  
  // 填充关联数据
  await transaction.populate([
    { path: 'trademark', select: 'name regNo image price' },
    { path: 'seller', select: 'nickName avatarUrl phone' },
    { path: 'buyer', select: 'nickName avatarUrl phone' }
  ])
  
  res.status(201).json({
    success: true,
    message: '交易已发起',
    data: transaction
  })
}))

/**
 * 获取交易详情
 * GET /api/transactions/:id
 */
router.get('/:id', authUser, catchAsync(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id)
    .populate('trademark')
    .populate('seller', 'nickName avatarUrl phone')
    .populate('buyer', 'nickName avatarUrl phone')
  
  if (!transaction) {
    throw notFoundError('交易')
  }
  
  // 检查权限（买卖双方可查看）
  const isParticipant = 
    transaction.seller._id.toString() === req.userId ||
    transaction.buyer._id.toString() === req.userId
  
  if (!isParticipant) {
    throw forbiddenError('无权查看此交易')
  }
  
  res.json({
    success: true,
    data: transaction
  })
}))

/**
 * 卖家确认交易
 * POST /api/transactions/:id/seller-confirm
 */
router.post('/:id/seller-confirm', authUser, catchAsync(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id)
  
  if (!transaction) {
    throw notFoundError('交易')
  }
  
  // 检查是否是卖家
  if (transaction.seller.toString() !== req.userId) {
    throw forbiddenError('只有卖家可以确认')
  }
  
  // 执行确认
  if (!transaction.sellerConfirm()) {
    throw new AppError('当前状态无法确认', 400, 'INVALID_STATUS')
  }
  
  await transaction.save()
  
  // 通知买家（通过Socket.IO）
  const io = req.app.get('io')
  io.to(`transaction_${transaction._id}`).emit('transaction_update', {
    type: 'seller_confirmed',
    transactionId: transaction._id,
    message: '卖家已确认交易'
  })
  
  res.json({
    success: true,
    message: '确认成功',
    data: transaction
  })
}))

/**
 * 买家确认交易
 * POST /api/transactions/:id/buyer-confirm
 */
router.post('/:id/buyer-confirm', authUser, catchAsync(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id)
  
  if (!transaction) {
    throw notFoundError('交易')
  }
  
  // 检查是否是买家
  if (transaction.buyer.toString() !== req.userId) {
    throw forbiddenError('只有买家可以确认')
  }
  
  // 执行确认
  if (!transaction.buyerConfirm()) {
    throw new AppError('当前状态无法确认', 400, 'INVALID_STATUS')
  }
  
  await transaction.save()
  
  // 通知卖家（通过Socket.IO）
  const io = req.app.get('io')
  io.to(`transaction_${transaction._id}`).emit('transaction_update', {
    type: 'buyer_confirmed',
    transactionId: transaction._id,
    message: '买家已确认交易'
  })
  
  // 如果双方都已确认，通知管理员
  if (transaction.status === 'both_confirmed') {
    // TODO: 发送通知给管理员
    console.log('[交易] 双方已确认，等待管理员处理:', transaction._id)
  }
  
  res.json({
    success: true,
    message: '确认成功',
    data: transaction
  })
}))

/**
 * 取消交易
 * POST /api/transactions/:id/cancel
 */
router.post('/:id/cancel', authUser, catchAsync(async (req, res) => {
  const { reason } = req.body
  const transaction = await Transaction.findById(req.params.id)
  
  if (!transaction) {
    throw notFoundError('交易')
  }
  
  // 检查是否是参与者
  const isParticipant = 
    transaction.seller.toString() === req.userId ||
    transaction.buyer.toString() === req.userId
  
  if (!isParticipant) {
    throw forbiddenError('无权取消此交易')
  }
  
  // 执行取消
  if (!transaction.cancel(req.userId, reason)) {
    throw new AppError('当前状态无法取消', 400, 'INVALID_STATUS')
  }
  
  await transaction.save()
  
  // 通知对方
  const io = req.app.get('io')
  io.to(`transaction_${transaction._id}`).emit('transaction_update', {
    type: 'cancelled',
    transactionId: transaction._id,
    message: '交易已取消'
  })
  
  res.json({
    success: true,
    message: '交易已取消',
    data: transaction
  })
}))

/**
 * 管理员：完成交易
 * POST /api/transactions/:id/complete
 */
router.post('/:id/complete', authAdmin, checkPermission('transaction_process'), catchAsync(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id)
  
  if (!transaction) {
    throw notFoundError('交易')
  }
  
  // 执行完成
  if (!transaction.complete(req.adminId)) {
    throw new AppError('当前状态无法完成，需要双方都确认', 400, 'INVALID_STATUS')
  }
  
  await transaction.save()
  
  // 更新商标状态为已售出
  await Trademark.findByIdAndUpdate(transaction.trademark, {
    status: 'sold'
  })
  
  // 更新用户统计
  await User.findByIdAndUpdate(transaction.seller, {
    $inc: { 'stats.soldCount': 1 }
  })
  
  await User.findByIdAndUpdate(transaction.buyer, {
    $inc: { 'stats.boughtCount': 1 }
  })
  
  // 通知买卖双方
  const io = req.app.get('io')
  io.to(`transaction_${transaction._id}`).emit('transaction_update', {
    type: 'completed',
    transactionId: transaction._id,
    message: '交易已完成'
  })
  
  res.json({
    success: true,
    message: '交易已完成，商标已标记为已售出',
    data: transaction
  })
}))

/**
 * 获取我的交易列表
 * GET /api/transactions/my
 */
router.get('/my/list', authUser, catchAsync(async (req, res) => {
  const { role = 'all', status, page = 1, pageSize = 10 } = req.query
  
  const query = {}
  
  // 角色筛选
  if (role === 'seller') {
    query.seller = req.userId
  } else if (role === 'buyer') {
    query.buyer = req.userId
  } else {
    query.$or = [
      { seller: req.userId },
      { buyer: req.userId }
    ]
  }
  
  // 状态筛选
  if (status) {
    query.status = status
  }
  
  const total = await Transaction.countDocuments(query)
  const list = await Transaction.find(query)
    .populate('trademark', 'name regNo image price status')
    .populate('seller', 'nickName avatarUrl')
    .populate('buyer', 'nickName avatarUrl')
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(parseInt(pageSize))
  
  res.json({
    success: true,
    data: {
      list,
      total,
      page: parseInt(page),
      pageSize: parseInt(pageSize)
    }
  })
}))

/**
 * 管理员：获取所有交易列表
 * GET /api/transactions/admin/list
 */
router.get('/admin/list', authAdmin, checkPermission('transaction_view'), catchAsync(async (req, res) => {
  const { status, keyword, page = 1, pageSize = 20 } = req.query
  
  const query = {}
  
  if (status) {
    query.status = status
  }
  
  // TODO: 关键词搜索
  
  const total = await Transaction.countDocuments(query)
  const list = await Transaction.find(query)
    .populate('trademark', 'name regNo image price')
    .populate('seller', 'nickName phone')
    .populate('buyer', 'nickName phone')
    .populate('completedBy', 'name')
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(parseInt(pageSize))
  
  res.json({
    success: true,
    data: {
      list,
      total,
      page: parseInt(page),
      pageSize: parseInt(pageSize)
    }
  })
}))

module.exports = router
