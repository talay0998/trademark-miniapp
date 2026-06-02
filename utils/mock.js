/**
 * Mock 数据 - 基于 talay.cc 真实商标数据
 * 用于前端开发阶段 UI 预览
 */

// 占位图片URL - 使用空字符串，让组件显示默认占位符
const PLACEHOLDER_IMAGE = ''

// 分类映射
const classMap = {
  '03': '第03类-化妆品',
  '09': '第09类-科学仪器',
  '25': '第25类-服装鞋帽',
  '30': '第30类-小食配料',
  '35': '第35类-广告贸易',
}

// 模拟商标列表数据（基于 talay.cc 真实数据）
const mockTrademarks = [
  {
    id: 80058552,
    name: '浴娇颜',
    regNo: '80058552',
    class: '第03类-化妆品',
    category: '化妆品',
    price: 5249,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2025-01-28',
    expireDate: '2035-01-27',
    classify: '化妆品',
    description: '浴娇颜商标，适用于化妆品类产品，品牌名称优雅，适合美容护肤品牌。',
    services: ['化妆品', '护肤霜', '洗面奶', '美容面膜', '香水'],
    contact: {
      name: '张经理',
      phone: '13800138000',
      wechat: 'trademark001',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=Z'
    }
  },
  {
    id: 78923471,
    name: '智联星',
    regNo: '78923471',
    class: '第09类-科学仪器',
    category: '电子产品',
    price: 12800,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2024-08-15',
    expireDate: '2034-08-14',
    classify: '电子产品',
    description: '智联星商标，适用于智能电子产品，科技感强，适合智能硬件品牌。',
    services: ['智能手表', '智能眼镜', '智能手环', '智能音箱', '智能家居设备'],
    contact: {
      name: '李总',
      phone: '13900139000',
      wechat: 'trademark002',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=L'
    }
  },
  {
    id: 75643289,
    name: '衣雅轩',
    regNo: '75643289',
    class: '第25类-服装鞋帽',
    category: '服装鞋帽',
    price: 8600,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2024-03-20',
    expireDate: '2034-03-19',
    classify: '服装',
    description: '衣雅轩商标，适用于服装类产品，名字优雅大气，适合中高端服装品牌。',
    services: ['服装', '鞋', '帽', '袜', '手套'],
    contact: {
      name: '王经理',
      phone: '13700137000',
      wechat: 'trademark003',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=W'
    }
  },
  {
    id: 73452198,
    name: '味之源',
    regNo: '73452198',
    class: '第30类-小食配料',
    category: '食品调料',
    price: 6500,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2024-01-10',
    expireDate: '2034-01-09',
    classify: '食品',
    description: '味之源商标，适用于食品调料类产品，名字朗朗上口，适合调味品品牌。',
    services: ['调味品', '酱油', '醋', '味精', '香料'],
    contact: {
      name: '赵总',
      phone: '13600136000',
      wechat: 'trademark004',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=Z'
    }
  },
  {
    id: 71234567,
    name: '创视界',
    regNo: '71234567',
    class: '第35类-广告贸易',
    category: '广告贸易',
    price: 15000,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2023-11-05',
    expireDate: '2033-11-04',
    classify: '广告',
    description: '创视界商标，适用于广告贸易类服务，名字富有创意，适合广告公司或贸易公司。',
    services: ['广告策划', '市场营销', '商业管理', '进出口代理', '电子商务'],
    contact: {
      name: '孙经理',
      phone: '13500135000',
      wechat: 'trademark005',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=S'
    }
  },
  {
    id: 69876543,
    name: '美肌源',
    regNo: '69876543',
    class: '第03类-化妆品',
    category: '化妆品',
    price: 7200,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2023-08-18',
    expireDate: '2033-08-17',
    classify: '化妆品',
    description: '美肌源商标，适用于化妆品类产品，名字突显护肤功效，适合护肤品牌。',
    services: ['化妆品', '护肤霜', '洗面奶', '美容面膜', '化妆水'],
    contact: {
      name: '周经理',
      phone: '13400134000',
      wechat: 'trademark006',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=Z'
    }
  },
  {
    id: 67895432,
    name: '智享家',
    regNo: '67895432',
    class: '第09类-科学仪器',
    category: '电子产品',
    price: 18500,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2023-05-22',
    expireDate: '2033-05-21',
    classify: '电子产品',
    description: '智享家商标，适用于智能家居产品，名字体现智能与家庭结合，适合智能家居品牌。',
    services: ['智能家居', '智能门锁', '智能灯具', '智能家电', '智能安防'],
    contact: {
      name: '吴总',
      phone: '13300133000',
      wechat: 'trademark007',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=W'
    }
  },
  {
    id: 65678901,
    name: '尚衣阁',
    regNo: '65678901',
    class: '第25类-服装鞋帽',
    category: '服装鞋帽',
    price: 9800,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2023-02-14',
    expireDate: '2033-02-13',
    classify: '服装',
    description: '尚衣阁商标，适用于服装类产品，名字典雅，适合时尚服装品牌。',
    services: ['服装', '鞋', '帽', '围巾', '皮带'],
    contact: {
      name: '郑经理',
      phone: '13200132000',
      wechat: 'trademark008',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=Z'
    }
  },
  {
    id: 63456789,
    name: '食尚味',
    regNo: '63456789',
    class: '第30类-小食配料',
    category: '食品调料',
    price: 5800,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2022-11-30',
    expireDate: '2032-11-29',
    classify: '食品',
    description: '食尚味商标，适用于食品调料类产品，名字时尚，适合年轻化调味品品牌。',
    services: ['调味品', '酱料', '香料', '食品添加剂', '食用香精'],
    contact: {
      name: '钱总',
      phone: '13100131000',
      wechat: 'trademark009',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=Q'
    }
  },
  {
    id: 61234567,
    name: '广通达',
    regNo: '61234567',
    class: '第35类-广告贸易',
    category: '广告贸易',
    price: 12500,
    status: 'active',
    statusText: '已上架',
    image: PLACEHOLDER_IMAGE,
    images: [PLACEHOLDER_IMAGE],
    regDate: '2022-08-25',
    expireDate: '2032-08-24',
    classify: '广告',
    description: '广通达商标，适用于广告贸易类服务，名字寓意通达四方，适合综合性贸易公司。',
    services: ['广告设计', '品牌策划', '市场调研', '商业咨询', '进出口贸易'],
    contact: {
      name: '冯经理',
      phone: '13000130000',
      wechat: 'trademark010',
      avatar: 'https://via.placeholder.com/100/533afd/ffffff?text=F'
    }
  }
]

/**
 * 获取商标列表
 * @param {Object} params - 查询参数
 * @returns {Promise<Object>} - 返回商标列表和总数
 */
function getTrademarkList(params = {}) {
  const {
    page = 1,
    pageSize = 20,
    category = 'all',
    sortBy = 'time',
    keyword = ''
  } = params

  let filteredList = [...mockTrademarks]

  // 按分类筛选
  if (category !== 'all') {
    filteredList = filteredList.filter(item => {
      if (category.startsWith('class')) {
        const classNum = category.replace('class', '')
        return item.class.includes(`第${classNum}类`)
      }
      return item.category === category
    })
  }

  // 按关键词搜索
  if (keyword) {
    const lowerKeyword = keyword.toLowerCase()
    filteredList = filteredList.filter(item =>
      item.name.toLowerCase().includes(lowerKeyword) ||
      item.regNo.includes(keyword) ||
      item.category.includes(keyword)
    )
  }

  // 排序
  if (sortBy === 'time') {
    filteredList.sort((a, b) => new Date(b.regDate) - new Date(a.regDate))
  } else if (sortBy === 'price-asc') {
    filteredList.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-desc') {
    filteredList.sort((a, b) => b.price - a.price)
  }

  // 分页
  const total = filteredList.length
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const list = filteredList.slice(startIndex, endIndex)

  return Promise.resolve({
    list,
    total,
    page,
    pageSize,
    hasMore: endIndex < total
  })
}

/**
 * 获取商标详情
 * @param {string|number} id - 商标ID
 * @returns {Promise<Object>} - 返回商标详情
 */
function getTrademarkDetail(id) {
  const trademark = mockTrademarks.find(item => item.id === Number(id))
  if (!trademark) {
    return Promise.reject(new Error('商标不存在'))
  }
  return Promise.resolve(trademark)
}

/**
 * 搜索商标
 * @param {string} keyword - 搜索关键词
 * @param {Object} params - 其他参数
 * @returns {Promise<Object>} - 返回搜索结果
 */
function searchTrademarks(keyword, params = {}) {
  return getTrademarkList({ ...params, keyword })
}

module.exports = {
  mockTrademarks,
  getTrademarkList,
  getTrademarkDetail,
  searchTrademarks
}
