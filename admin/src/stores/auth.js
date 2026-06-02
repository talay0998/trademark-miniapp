/**
 * 认证状态管理
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/utils/api'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const token = ref(localStorage.getItem('admin_token') || '')
  const adminInfo = ref(JSON.parse(localStorage.getItem('admin_info') || 'null'))
  
  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const permissions = computed(() => adminInfo.value?.permissions || [])
  
  // 登录
  async function login(username, password) {
    try {
      const res = await api.post('/api/auth/admin/login', { username, password })
      
      if (res.success) {
        token.value = res.data.token
        adminInfo.value = res.data.admin
        
        localStorage.setItem('admin_token', res.data.token)
        localStorage.setItem('admin_info', JSON.stringify(res.data.admin))
        
        return { success: true }
      }
      
      return { success: false, message: res.message }
    } catch (error) {
      return { success: false, message: error.message || '登录失败' }
    }
  }
  
  // 退出登录
  function logout() {
    token.value = ''
    adminInfo.value = null
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_info')
  }
  
  // 检查权限
  function hasPermission(permission) {
    return permissions.value.includes(permission)
  }
  
  // 获取管理员信息
  async function getAdminInfo() {
    try {
      const res = await api.get('/api/auth/admin/info')
      if (res.success) {
        adminInfo.value = res.data
        localStorage.setItem('admin_info', JSON.stringify(res.data))
      }
      return res
    } catch (error) {
      logout()
      throw error
    }
  }
  
  return {
    token,
    adminInfo,
    isLoggedIn,
    permissions,
    login,
    logout,
    hasPermission,
    getAdminInfo
  }
})
