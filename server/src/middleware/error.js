/**
 * 错误处理中间件
 */

// 自定义错误类
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'SERVER_ERROR') {
    super(message)
    this.statusCode = statusCode
    this.code = code
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

// 错误处理函数
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500
  err.code = err.code || 'SERVER_ERROR'

  // 开发环境返回详细错误
  if (process.env.NODE_ENV === 'development') {
    return res.status(err.statusCode).json({
      success: false,
      code: err.code,
      message: err.message,
      stack: err.stack
    })
  }

  // 生产环境只返回必要信息
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      code: err.code,
      message: err.message
    })
  }

  // 未知错误
  console.error('[错误]', err)
  return res.status(500).json({
    success: false,
    code: 'SERVER_ERROR',
    message: '服务器内部错误'
  })
}

// 异步错误捕获包装器
const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}

// 404错误
const notFound = (req, res, next) => {
  const err = new AppError(`找不到路径 ${req.originalUrl}`, 404, 'NOT_FOUND')
  next(err)
}

// 验证错误
const validationError = (errors) => {
  const message = errors.map(e => e.msg).join(', ')
  return new AppError(message, 400, 'VALIDATION_ERROR')
}

// 未授权错误
const unauthorizedError = (message = '未授权访问') => {
  return new AppError(message, 401, 'UNAUTHORIZED')
}

// 禁止访问错误
const forbiddenError = (message = '禁止访问') => {
  return new AppError(message, 403, 'FORBIDDEN')
}

// 资源不存在错误
const notFoundError = (resource = '资源') => {
  return new AppError(`${resource}不存在`, 404, 'NOT_FOUND')
}

module.exports = {
  AppError,
  errorHandler,
  catchAsync,
  notFound,
  validationError,
  unauthorizedError,
  forbiddenError,
  notFoundError
}
