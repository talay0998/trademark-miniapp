/**
 * API请求工具
 */

const BASE_URL = 'http://localhost:3000' // 开发环境

/**
 * 请求封装
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token')
    
    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          // 未登录
          wx.removeStorageSync('token')
          wx.removeStorageSync('userId')
          wx.showToast({ title: '请先登录', icon: 'none' })
          reject(res.data)
        } else {
          wx.showToast({ title: res.data.message || '请求失败', icon: 'none' })
          reject(res.data)
        }
      },
      fail: (err) => {
        wx.showToast({ title: '网络错误', icon: 'none' })
        reject(err)
      }
    })
  })
}

/**
 * GET请求
 */
function get(url, data) {
  return request({ url, method: 'GET', data })
}

/**
 * POST请求
 */
function post(url, data) {
  return request({ url, method: 'POST', data })
}

/**
 * PUT请求
 */
function put(url, data) {
  return request({ url, method: 'PUT', data })
}

/**
 * DELETE请求
 */
function del(url, data) {
  return request({ url, method: 'DELETE', data })
}

/**
 * 上传文件
 */
function upload(url, filePath, name = 'file') {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token')
    
    wx.uploadFile({
      url: BASE_URL + url,
      filePath,
      name,
      header: {
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        const data = JSON.parse(res.data)
        if (data.success) {
          resolve(data)
        } else {
          wx.showToast({ title: data.message || '上传失败', icon: 'none' })
          reject(data)
        }
      },
      fail: (err) => {
        wx.showToast({ title: '上传失败', icon: 'none' })
        reject(err)
      }
    })
  })
}

module.exports = {
  request,
  get,
  post,
  put,
  del,
  upload,
  BASE_URL
}
