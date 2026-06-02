<template>
  <div class="transaction-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>待处理交易</span>
          <div class="header-actions">
            <el-select v-model="filterStatus" placeholder="状态筛选" clearable @change="loadData">
              <el-option label="全部" value="" />
              <el-option label="双方已确认" value="both_confirmed" />
              <el-option label="卖家已确认" value="seller_confirmed" />
              <el-option label="买家已确认" value="buyer_confirmed" />
            </el-select>
          </div>
        </div>
      </template>
      
      <el-table :data="transactionList" style="width: 100%" v-loading="loading">
        <el-table-column prop="trademark.name" label="商标名称" />
        <el-table-column prop="trademark.regNo" label="注册号" width="120" />
        <el-table-column label="卖家" width="120">
          <template #default="{ row }">
            {{ row.seller?.nickName || '未知' }}
          </template>
        </el-table-column>
        <el-table-column label="买家" width="120">
          <template #default="{ row }">
            {{ row.buyer?.nickName || '未知' }}
          </template>
        </el-table-column>
        <el-table-column prop="price" label="交易金额" width="100">
          <template #default="{ row }">
            <span class="text-danger">¥{{ row.price }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'both_confirmed'"
              type="success"
              size="small"
              @click="handleComplete(row)"
            >
              完成交易
            </el-button>
            <el-button type="primary" link size="small" @click="handleDetail(row)">
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @size-change="loadData"
          @current-change="loadData"
        />
      </div>
    </el-card>
    
    <!-- 详情弹窗 -->
    <el-dialog v-model="detailVisible" title="交易详情" width="600px">
      <el-descriptions :column="2" border v-if="currentTransaction">
        <el-descriptions-item label="商标名称">
          {{ currentTransaction.trademark?.name }}
        </el-descriptions-item>
        <el-descriptions-item label="注册号">
          {{ currentTransaction.trademark?.regNo }}
        </el-descriptions-item>
        <el-descriptions-item label="卖家">
          {{ currentTransaction.seller?.nickName }}
        </el-descriptions-item>
        <el-descriptions-item label="买家">
          {{ currentTransaction.buyer?.nickName }}
        </el-descriptions-item>
        <el-descriptions-item label="交易金额">
          ¥{{ currentTransaction.price }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentTransaction.status)">
            {{ getStatusText(currentTransaction.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="卖家确认时间">
          {{ currentTransaction.sellerConfirmedAt ? formatDate(currentTransaction.sellerConfirmedAt) : '未确认' }}
        </el-descriptions-item>
        <el-descriptions-item label="买家确认时间">
          {{ currentTransaction.buyerConfirmedAt ? formatDate(currentTransaction.buyerConfirmedAt) : '未确认' }}
        </el-descriptions-item>
      </el-descriptions>
      
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
        <el-button
          v-if="currentTransaction?.status === 'both_confirmed'"
          type="success"
          @click="handleComplete(currentTransaction)"
        >
          完成交易
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/utils/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const loading = ref(false)
const transactionList = ref([])
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const filterStatus = ref('')

const detailVisible = ref(false)
const currentTransaction = ref(null)

onMounted(() => {
  loadData()
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await api.get('/api/transactions/admin/list', {
      params: {
        page: page.value,
        pageSize: pageSize.value,
        status: filterStatus.value
      }
    })
    
    if (res.success) {
      transactionList.value = res.data.list
      total.value = res.data.total
    }
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const formatDate = (date) => {
  return dayjs(date).format('YYYY-MM-DD HH:mm')
}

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

const handleDetail = (row) => {
  currentTransaction.value = row
  detailVisible.value = true
}

const handleComplete = async (row) => {
  try {
    await ElMessageBox.confirm(
      '确认完成此交易？完成后商标将标记为已售出。',
      '确认完成交易',
      { type: 'warning' }
    )
    
    const res = await api.post(`/api/transactions/${row._id}/complete`)
    
    if (res.success) {
      ElMessage.success('交易已完成')
      detailVisible.value = false
      loadData()
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}
</script>

<style lang="scss" scoped>
.transaction-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination-wrap {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
