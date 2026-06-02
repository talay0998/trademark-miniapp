<template>
  <div class="dashboard-page">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #4A90E2;">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalTrademarks }}</div>
              <div class="stat-label">商标总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #52c41a;">
              <el-icon><Money /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalTransactions }}</div>
              <div class="stat-label">交易总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #faad14;">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.pendingTransactions }}</div>
              <div class="stat-label">待处理交易</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #f5222d;">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalUsers }}</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 待处理事项 -->
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>待审核商标</span>
              <el-button type="primary" link @click="$router.push('/trademark/audit')">
                查看全部
              </el-button>
            </div>
          </template>
          
          <el-table :data="pendingTrademarks" style="width: 100%">
            <el-table-column prop="name" label="商标名称" />
            <el-table-column prop="regNo" label="注册号" width="120" />
            <el-table-column prop="createdAt" label="提交时间" width="160">
              <template #default="{ row }">
                {{ formatDate(row.createdAt) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleAudit(row)">
                  审核
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>待处理交易</span>
              <el-button type="primary" link @click="$router.push('/transaction/pending')">
                查看全部
              </el-button>
            </div>
          </template>
          
          <el-table :data="pendingTransactions" style="width: 100%">
            <el-table-column prop="trademark.name" label="商标名称" />
            <el-table-column prop="price" label="交易金额" width="100">
              <template #default="{ row }">
                ¥{{ row.price }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)">
                  {{ getStatusText(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleProcess(row)">
                  处理
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/utils/api'
import dayjs from 'dayjs'

const router = useRouter()

// 统计数据
const stats = ref({
  totalTrademarks: 0,
  totalTransactions: 0,
  pendingTransactions: 0,
  totalUsers: 0
})

// 待审核商标
const pendingTrademarks = ref([])

// 待处理交易
const pendingTransactions = ref([])

// 加载数据
onMounted(async () => {
  await Promise.all([
    loadStats(),
    loadPendingTrademarks(),
    loadPendingTransactions()
  ])
})

// 加载统计数据
const loadStats = async () => {
  try {
    const res = await api.get('/api/admin/stats')
    if (res.success) {
      stats.value = res.data
    }
  } catch (error) {
    console.error(error)
  }
}

// 加载待审核商标
const loadPendingTrademarks = async () => {
  try {
    const res = await api.get('/api/trademarks', {
      params: { status: 'pending', pageSize: 5 }
    })
    if (res.success) {
      pendingTrademarks.value = res.data.list
    }
  } catch (error) {
    console.error(error)
  }
}

// 加载待处理交易
const loadPendingTransactions = async () => {
  try {
    const res = await api.get('/api/transactions/admin/list', {
      params: { status: 'both_confirmed', pageSize: 5 }
    })
    if (res.success) {
      pendingTransactions.value = res.data.list
    }
  } catch (error) {
    console.error(error)
  }
}

// 格式化日期
const formatDate = (date) => {
  return dayjs(date).format('YYYY-MM-DD HH:mm')
}

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    'initiated': 'info',
    'seller_confirmed': 'warning',
    'buyer_confirmed': 'warning',
    'both_confirmed': 'success',
    'completed': 'success',
    'cancelled': 'danger'
  }
  return types[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const texts = {
    'initiated': '已发起',
    'seller_confirmed': '卖家已确认',
    'buyer_confirmed': '买家已确认',
    'both_confirmed': '双方已确认',
    'completed': '已完成',
    'cancelled': '已取消'
  }
  return texts[status] || status
}

// 审核商标
const handleAudit = (row) => {
  router.push(`/trademark/audit?id=${row._id}`)
}

// 处理交易
const handleProcess = (row) => {
  router.push(`/transaction/pending?id=${row._id}`)
}
</script>

<style lang="scss" scoped>
.dashboard-page {
  padding: 20px;
}

.stat-row {
  margin-bottom: 20px;
}

.stat-card {
  .stat-content {
    display: flex;
    align-items: center;
  }
  
  .stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16px;
    
    .el-icon {
      font-size: 28px;
      color: #fff;
    }
  }
  
  .stat-info {
    .stat-value {
      font-size: 28px;
      font-weight: bold;
      color: #333;
    }
    
    .stat-label {
      font-size: 14px;
      color: #999;
      margin-top: 4px;
    }
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
