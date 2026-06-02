/**
 * 认证中间件
 */

const jwt = require('jsonwebtoken')
const { unauthorizedError, forbiddenError } = require('./error')

// 用户认证
const authUser = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    
    if (!token) {
      throw unauthorizedError('请先登录')
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId
    req.userRole = decoded.role
    
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(unauthorizedError('无效的登录凭证'))
    }
    if (error.name === 'TokenExpiredError') {
      return next(unauthorizedError('登录已过期，请重新登录'))
    }
    next(error)
  }
}

// 管理员认证
const authAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    
    if (!token) {
      throw unauthorizedError('请先登录管理后台')
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    if (decoded.role !== 'admin' && decoded.role !== 'super_admin') {
      throw forbiddenError('无权访问管理后台')
    }
    
    req.adminId = decoded.adminId
    req.adminRole = decoded.role
    req.adminPermissions = decoded.permissions || []
    
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(unauthorizedError('无效的登录凭证'))
    }
    if (error.name === 'TokenExpiredError') {
      return next(unauthorizedError('登录已过期，请重新登录'))
    }
    next(error)
  }
}

// 权限检查
const checkPermission = (...permissions) => {
  return (req, res, next) => {
    const userPermissions = req.adminPermissions || []
    
    const hasPermission = permissions.some(p => userPermissions.includes(p))
    
    if (!hasPermission) {
      return next(forbiddenError('无权执行此操作'))
    }
    
    next()
  }
}

// 可选认证（不强制要求登录）
const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.userId = decoded.userId
      req.userRole = decoded.role
    }
    
    next()
  } catch (error) {
    // 忽略错误，继续执行
    next()
  }
}

module.exports = {
  authUser,
  authAdmin,
  checkPermission,
  optionalAuth
}
