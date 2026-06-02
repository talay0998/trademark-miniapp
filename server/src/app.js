/**
 * 商标交易平台 - 后端主入口
 * 纯中文注释
 */

require('dotenv').config()
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const http = require('http')
const socketIo = require('socket.io')
const path = require('path')

// 导入路由
const authRoutes = require('./routes/auth')
const trademarkRoutes = require('./routes/trademark')
const userRoutes = require('./routes/user')
const transactionRoutes = require('./routes/transaction')
const adminRoutes = require('./routes/admin')
const aiRoutes = require('./routes/ai')

// 导入中间件
const { errorHandler } = require('./middleware/error')
const { requestLogger } = require('./middleware/logger')

// 创建Express应用
const app = express()
const server = http.createServer(app)

// Socket.IO 配置（用于实时通讯）
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

// 全局中间件
app.use(cors())
app.use(bodyParser.json({ limit: '10mb' }))
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }))
app.use(express.static(path.join(__dirname, '../public')))

// 请求日志
app.use(requestLogger)

// API路由
app.use('/api/auth', authRoutes)
app.use('/api/trademarks', trademarkRoutes)
app.use('/api/users', userRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/ai', aiRoutes)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '服务运行正常',
    timestamp: new Date().toISOString()
  })
})

// 404处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在'
  })
})

// 错误处理中间件
app.use(errorHandler)

// Socket.IO 连接处理
io.on('connection', (socket) => {
  console.log(`[Socket] 用户连接: ${socket.id}`)

  // 加入交易房间（用于交易确认实时通知）
  socket.on('join_transaction', (transactionId) => {
    socket.join(`transaction_${transactionId}`)
    console.log(`[Socket] 用户加入交易房间: ${transactionId}`)
  })

  // AI聊天消息
  socket.on('ai_chat', async (data) => {
    // AI聊天处理在aiRoutes中实现
  })

  // 断开连接
  socket.on('disconnect', () => {
    console.log(`[Socket] 用户断开连接: ${socket.id}`)
  })
})

// 将io实例挂载到app，供路由使用
app.set('io', io)

// 数据库连接
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('[数据库] MongoDB连接成功')
  } catch (error) {
    console.error('[数据库] MongoDB连接失败:', error.message)
    process.exit(1)
  }
}

// 启动服务器
const PORT = process.env.PORT || 3000
const startServer = async () => {
  await connectDB()
  server.listen(PORT, () => {
    console.log(`[服务器] 运行在 http://localhost:${PORT}`)
    console.log(`[API文档] http://localhost:${PORT}/api/health`)
  })
}

startServer()

module.exports = { app, io }
