/**
 * 请求日志中间件
 */

const requestLogger = (req, res, next) => {
  const start = Date.now()
  const timestamp = new Date().toISOString()
  
  // 请求信息
  console.log(`[${timestamp}] ${req.method} ${req.url}`)
  
  // 响应完成后记录
  res.on('finish', () => {
    const duration = Date.now() - start
    const log = {
      timestamp,
      method: req.method,
      url: req.url,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('user-agent')
    }
    
    // 状态码颜色
    const statusColor = res.statusCode >= 400 ? '\x1b[31m' : '\x1b[32m'
    console.log(
      `${statusColor}[${res.statusCode}]\x1b[0m ${req.method} ${req.url} - ${duration}ms`
    )
  })
  
  next()
}

module.exports = { requestLogger }
