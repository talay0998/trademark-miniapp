/**
 * 路由配置
 */

import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// 路由配置
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '控制台', icon: 'Odometer' }
      },
      {
        path: 'trademark',
        name: 'Trademark',
        redirect: '/trademark/list',
        meta: { title: '商标管理', icon: 'Document' },
        children: [
          {
            path: 'list',
            name: 'TrademarkList',
            component: () => import('@/views/trademark/list.vue'),
            meta: { title: '商标列表' }
          },
          {
            path: 'audit',
            name: 'TrademarkAudit',
            component: () => import('@/views/trademark/audit.vue'),
            meta: { title: '待审核', permission: 'trademark_audit' }
          }
        ]
      },
      {
        path: 'transaction',
        name: 'Transaction',
        redirect: '/transaction/list',
        meta: { title: '交易管理', icon: 'Money' },
        children: [
          {
            path: 'list',
            name: 'TransactionList',
            component: () => import('@/views/transaction/list.vue'),
            meta: { title: '交易列表' }
          },
          {
            path: 'pending',
            name: 'PendingTransaction',
            component: () => import('@/views/transaction/pending.vue'),
            meta: { title: '待处理', permission: 'transaction_process' }
          }
        ]
      },
      {
        path: 'user',
        name: 'User',
        redirect: '/user/list',
        meta: { title: '用户管理', icon: 'User' },
        children: [
          {
            path: 'list',
            name: 'UserList',
            component: () => import('@/views/user/list.vue'),
            meta: { title: '用户列表' }
          }
        ]
      },
      {
        path: 'ai',
        name: 'AI',
        redirect: '/ai/chat',
        meta: { title: 'AI管理', icon: 'ChatDotRound' },
        children: [
          {
            path: 'chat',
            name: 'AIChat',
            component: () => import('@/views/ai/chat.vue'),
            meta: { title: '聊天记录', permission: 'ai_manage' }
          },
          {
            path: 'config',
            name: 'AIConfig',
            component: () => import('@/views/ai/config.vue'),
            meta: { title: 'AI配置', permission: 'ai_manage' }
          }
        ]
      },
      {
        path: 'admin',
        name: 'Admin',
        redirect: '/admin/list',
        meta: { title: '管理员', icon: 'UserFilled' },
        children: [
          {
            path: 'list',
            name: 'AdminList',
            component: () => import('@/views/admin/list.vue'),
            meta: { title: '管理员列表' }
          }
        ]
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/settings/index.vue'),
        meta: { title: '系统设置', icon: 'Setting', permission: 'system_settings' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 商标交易平台` : '商标交易平台'
  
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth !== false) {
    if (!authStore.isLoggedIn) {
      return next('/login')
    }
    
    // 权限检查
    if (to.meta.permission && !authStore.hasPermission(to.meta.permission)) {
      return next('/403')
    }
  }
  
  next()
})

export default router
