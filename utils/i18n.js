/**
 * 国际化配置文件
 * 支持中文和维吾尔语
 */

// 中文语言包
const zhCN = {
  // 通用
  common: {
    loading: '加载中...',
    confirm: '确认',
    cancel: '取消',
    save: '保存',
    delete: '删除',
    edit: '编辑',
    search: '搜索',
    noData: '暂无数据',
    noMore: '已经到底了',
    networkError: '网络错误，请稍后重试',
    success: '操作成功',
    fail: '操作失败'
  },
  
  // 导航栏
  nav: {
    home: '首页',
    search: '搜索',
    profile: '我的',
    publish: '我要卖商标'
  },
  
  // 首页
  home: {
    title: '商标交易平台',
    subtitle: '海量精品商标 · 即买即用',
    searchPlaceholder: '搜索商标名称、注册号、分类...',
    hotTrademark: '热门商标',
    newTrademark: '最新上架',
    cheapTrademark: '特价商标',
    categoryBrowse: '分类浏览',
    transferService: '过户服务',
    onlineConsult: '在线咨询',
    businessAgent: '工商代办',
    trademarkAgent: '商标代理',
    publishTrademark: '发布商标',
    helpCenter: '帮助中心',
    myFavorite: '我的收藏',
    browseHistory: '浏览记录',
    totalCount: '共 {count} 件商标',
    sortNewest: '最新',
    sortPriceAsc: '价格↑',
    sortPriceDesc: '价格↓',
    contactSeller: '联系对方'
  },
  
  // 分类
  category: {
    all: '全部',
    cosmetics: '化妆品',
    electronics: '电子产品',
    clothing: '服装鞋帽',
    food: '食品调料',
    advertising: '广告贸易',
    catering: '餐饮服务'
  },
  
  // 详情页
  detail: {
    trademarkInfo: '商标信息',
    regNo: '注册号',
    internationalClass: '国际分类',
    regDate: '注册日期',
    expireDate: '有效期至',
    trademarkDesc: '商标说明',
    approvedGoods: '核定使用商品/服务',
    items: '项',
    contactInfo: '联系人信息',
    anonymous: '匿名用户',
    callPhone: '拨打电话',
    copyWechat: '复制微信',
    favorite: '收藏',
    share: '分享',
    limitedOffer: '限时特价',
    intentionPrice: '意向价格 · 可议价'
  },
  
  // 搜索页
  searchPage: {
    searchHistory: '搜索历史',
    hotSearch: '热门搜索',
    recommendCategory: '推荐分类',
    clearHistory: '清空',
    searchResult: '找到 {count} 个相关商标',
    noResult: '未找到相关商标',
    tryOther: '试试搜索其他关键词',
    searchAgain: '重新搜索'
  },
  
  // 个人中心
  profile: {
    notLogin: '未登录',
    publishCount: '发布',
    favoriteCount: '收藏',
    viewCount: '浏览',
    myPublish: '我的发布',
    myFavorite: '我的收藏',
    publishTrademark: '发布商标',
    languageSwitch: '语言切换',
    languageChanged: '语言已切换',
    aboutUs: '关于我们',
    contactService: '联系客服',
    privacyPolicy: '隐私协议',
    usageInstructions: '使用说明',
    disclaimer: '免责声明',
    logout: '退出登录'
  },
  
  // 发布页
  publish: {
    title: '我要卖商标',
    subtitle: '填写信息，让好商标找到对的人',
    trademarkImage: '商标图样',
    trademarkCertificate: '商标证书',
    trademarkName: '商标名称',
    trademarkNamePlaceholder: '请输入商标名称',
    regNo: '注册号',
    regNoPlaceholder: '请输入商标注册号',
    internationalClass: '国际分类',
    selectClass: '已选择分类',
    selectMultiple: '支持多选',
    trademarkCategory: '商标类别',
    trademarkCategoryPlaceholder: '例如：第25类-服装鞋帽',
    intentionPrice: '意向价格',
    intentionPricePlaceholder: '请输入意向价格',
    description: '商标说明',
    descriptionPlaceholder: '详细描述商标情况、转让原因等，让买家更了解您的商标',
    uploadImage: '上传图片',
    uploadTip: '最多上传5张',
    uploadHint: '商标证书/商标图样',
    contactName: '联系人',
    contactNamePlaceholder: '您的姓名或昵称',
    contactPhone: '联系电话',
    contactPhonePlaceholder: '买家可拨打的电话号码',
    contactWechat: '微信号',
    contactWechatPlaceholder: '买家可添加的微信号（选填）',
    agreement: '我已阅读并同意《商标交易平台服务协议》',
    submit: '提交审核',
    submitting: '提交中...',
    submitSuccess: '提交成功，等待审核',
    submitHint: '提交后将在1-3个工作日内完成审核',
    maxImages: '最多5张',
    imageOrder: '第{index}张',
    priceUnit: '元',
    optional: '选填',
    required: '*',
    charCount: '{count}/500',
    basicInfo: '基本信息',
    transactionInfo: '交易信息',
    contactInfo: '联系方式',
    contactHint: '仅买家可见',
    // 45类国际分类
    class01: '第01类-化学原料',
    class02: '第02类-颜料油漆',
    class03: '第03类-化妆品',
    class04: '第04类-工业油脂',
    class05: '第05类-医药',
    class06: '第06类-金属材料',
    class07: '第07类-机械设备',
    class08: '第08类-手工器械',
    class09: '第09类-科学仪器',
    class10: '第10类-医疗器械',
    class11: '第11类-灯具空调',
    class12: '第12类-运输工具',
    class13: '第13类-军火烟火',
    class14: '第14类-珠宝钟表',
    class15: '第15类-乐器',
    class16: '第16类-办公用品',
    class17: '第17类-橡胶制品',
    class18: '第18类-皮革皮具',
    class19: '第19类-建筑材料',
    class20: '第20类-家具',
    class21: '第21类-厨房洁具',
    class22: '第22类-绳网袋篷',
    class23: '第23类-纱线丝',
    class24: '第24类-布料床单',
    class25: '第25类-服装鞋帽',
    class26: '第26类-纽扣拉链',
    class27: '第27类-地毯席垫',
    class28: '第28类-健身器材',
    class29: '第29类-食品',
    class30: '第30类-方便食品',
    class31: '第31类-农林生鲜',
    class32: '第32类-啤酒饮料',
    class33: '第33类-酒',
    class34: '第34类-烟草烟具',
    class35: '第35类-广告销售',
    class36: '第36类-金融物管',
    class37: '第37类-建筑修理',
    class38: '第38类-通讯服务',
    class39: '第39类-运输贮藏',
    class40: '第40类-材料加工',
    class41: '第41类-教育娱乐',
    class42: '第42类-科技服务',
    class43: '第43类-餐饮住宿',
    class44: '第44类-医疗园艺',
    class45: '第45类-社会服务'
  },
  
  // 我的发布页
  myPosts: {
    title: '我的发布',
    published: '已发布',
    pending: '审核中',
    rejected: '已拒绝',
    noData: '暂无相关商标',
    goPublish: '去发布',
    edit: '编辑',
    delete: '删除',
    deleteConfirm: '确定删除该商标？',
    deleteSuccess: '删除成功',
    deleteFail: '删除失败',
    regNo: '注册号',
    price: '价格',
    status: '状态'
  },
  
  // 状态
  status: {
    active: '已上架',
    pending: '审核中',
    rejected: '已拒绝',
    sold: '已售出'
  }
}

// 维吾尔语语言包
const ugCN = {
  // ئادەتتىكى
  common: {
    loading: 'يۈكلىنىۋاتىدۇ...',
    confirm: 'جەزىملەش',
    cancel: 'بىكار قىلىش',
    save: 'ساقلاش',
    delete: 'ئۆچۈرۈش',
    edit: 'تەھرىرلەش',
    search: 'ئىزدەش',
    noData: 'ساندات يوق',
    noMore: 'ئاخىرىغا كەلدى',
    networkError: 'تور خاتالىقى، سەل تۇرۇپ قايتا سىناڭ',
    success: 'مۇۋەپپەقىيەتلىك',
    fail: 'مەغلۇب بولدى'
  },
  
  // يولباشچى
  nav: {
    home: 'باشبەت',
    search: 'ئىزەش',
    profile: 'مەن',
    publish: 'ماركا ساتىمەن'
  },
  
  // باشبەت
  home: {
    title: 'تاۋار ماركىسى سودا سۇپىسى',
    subtitle: 'كۆپ مىقداردىكى ئېسىل تاۋار ماركىسى · دەرھال سېتىۋېلىڭ',
    searchPlaceholder: 'تاۋار ماركىسى نامى، رويخەت نومۇرى، تۈرى ئىزدەڭ...',
    hotTrademark: 'ئالقىشلىق تاۋار ماركىسى',
    newTrademark: 'يېڭىدىن قوشۇلدى',
    cheapTrademark: 'ئالاھىدە باھالىق تاۋار ماركىسى',
    categoryBrowse: 'تۈر بويىچە كۆرۈش',
    transferService: 'يۆتكەش مۇلازىمىتى',
    onlineConsult: 'توردا مەسلىھەت سوراش',
    businessAgent: 'سودا-سانائەت ۋاكالەتچىلىكى',
    trademarkAgent: 'تاۋار ماركىسى ۋاكالەتچىلىكى',
    publishTrademark: 'تاۋار ماركىسى ئېلان قىلىش',
    helpCenter: 'ياردەم مەركىزى',
    myFavorite: 'مېنىڭ يىغقانلىرىم',
    browseHistory: 'كۆرۈش تارىخى',
    totalCount: 'جەمئىي {count} تاۋار ماركىسى',
    sortNewest: 'ئەڭ يېڭى',
    sortPriceAsc: 'باھا↑',
    sortPriceDesc: 'باھا↓',
    contactSeller: 'ساتقۇچى بىلەن ئالاقىلىشىش'
  },
  
  // تۈرلەر
  category: {
    all: 'ھەممىسى',
    cosmetics: 'گىرىم بۇيۇملىرى',
    electronics: 'ئېلېكترون مەھسۇلاتلىرى',
    clothing: 'كىيىم-كېچەك',
    food: 'يېمەكلىك',
    advertising: 'ئېلان سودىسى',
    catering: 'يېمەك-ئىچمەك مۇلازىمىتى'
  },
  
  // تەپسىلات بېتى
  detail: {
    trademarkInfo: 'تاۋار ماركىسى ئۇچۇرى',
    regNo: 'رويخەت نومۇرى',
    internationalClass: 'خەلقئارالىق تۈر',
    regDate: 'رويخەتلىنىش ۋاقتى',
    expireDate: 'كۈچكە ئىگە مۇددىتى',
    trademarkDesc: 'تاۋار ماركىسى چۈشەندۈرۈشى',
    approvedGoods: 'تەستىقلانغان تاۋارلار',
    items: 'تۈر',
    contactInfo: 'ئالاقىلاشقۇچى ئۇچۇرى',
    anonymous: 'ئىسىمسىز ئابۇنت',
    callPhone: 'تېلېفون قىلىش',
    copyWechat: 'ئۈندىدار نومۇرىنى كۆچۈرۈش',
    favorite: 'يىغىش',
    share: 'ھەمبەھىرلەش',
    limitedOffer: 'چەكلىك ئالاھىدە باھا',
    intentionPrice: 'نىيەت باھاسى · كېڭىشىشكە بولىدۇ'
  },
  
  // ئىزدەش بېتى
  searchPage: {
    searchHistory: 'ئىزدەش تارىخى',
    hotSearch: 'ئالقىشلىق ئىزدەش',
    recommendCategory: 'تەۋسىيە تۈرلەر',
    clearHistory: 'تازىلاش',
    searchResult: '{count} تاۋار ماركىسى تېپىلدى',
    noResult: 'مۇناسىۋەتلىك تاۋار ماركىسى تېپىلمىدى',
    tryOther: 'باشقا ئاچقۇچلۇق سۆزلەرنى ئىزدەپ بېقىڭ',
    searchAgain: 'قايتا ئىزدەش'
  },
  
  // شەخسىي مەركەز
  profile: {
    notLogin: 'تىزىملىتىلمىغان',
    publishCount: 'ئېلان قىلىش',
    favoriteCount: 'يىغىش',
    viewCount: 'كۆرۈش',
    myPublish: 'يوللىغانلىرىم',
    myFavorite: 'ساقلىۋالغانلىرىم',
    publishTrademark: 'تاۋار ماركىسى ئېلان قىلىش',
    languageSwitch: 'تىل',
    languageChanged: 'تىل ئالماشتۇرۇلدى',
    aboutUs: 'بىز كىم',
    contactService: 'خېرىدار مۇلازىمىتى',
    privacyPolicy: 'شەخسىي ئۇچۇر كېلىشىمى',
    usageInstructions: 'ئىشلىتىش تەپسىلاتى',
    disclaimer: 'باياناتنامە',
    logout: 'تىزىمدىن چىقىش'
  },
  
  // ئېلان قىلىش بېتى
  publish: {
    title: 'ماركا ساتىمەن',
    subtitle: 'ئۇچۇر تولدۇرۇڭ، ياخشى ماركا توغرا ئادەمنى تاپسۇن',
    trademarkImage: 'ماركا نۇسخىسى',
    trademarkCertificate: 'ماركا گۇۋاھنامىسى',
    trademarkName: 'ماركا نامى',
    trademarkNamePlaceholder: 'ماركا نامىنى كىرگۈزۈڭ',
    regNo: 'رويخەت نومۇرى',
    regNoPlaceholder: 'ماركا رويخەت نومۇرىنى كىرگۈزۈڭ',
    internationalClass: 'خەلقئارالىق تۈر',
    selectClass: 'تاللانغان تۈرلەر',
    selectMultiple: 'كۆپ تاللاشقا بولىدۇ',
    trademarkCategory: 'ماركا تۈرى',
    trademarkCategoryPlaceholder: 'مەسىلەن: 25-تۈر-كىيىم-كېچەك',
    intentionPrice: 'نىيەت باھاسى',
    intentionPricePlaceholder: 'نىيەت باھاسىنى كىرگۈزۈڭ',
    description: 'ماركا چۈشەندۈرۈشى',
    descriptionPlaceholder: 'ماركا ئەھۋالى، ئۆتۈرۈش سەۋەبى قاتارلىقلارنى تەپسىلىي چۈشەندۈرۈڭ',
    uploadImage: 'رەسىم يۈكلەش',
    uploadTip: 'ئەڭ كۆپ بولغاندا 5 پارچە',
    uploadHint: 'ماركا گۇۋاھنامىسى / ماركا نۇسخىسى',
    contactName: 'ئالاقىلاشقۇچى',
    contactNamePlaceholder: 'ئىسمىڭىز ياكى لەقىمىڭىز',
    contactPhone: 'ئالاقىلىشىش تېلېفونى',
    contactPhonePlaceholder: 'خېرىدار تېلېفون قىلالايدىغان نومۇر',
    contactWechat: 'ئۈندىدار نومۇرى',
    contactWechatPlaceholder: 'خېرىدار قوشالايدىغان ئۈندىدار نومۇرى (ئىختىيارىي)',
    agreement: 'مەن «ماركا ئۇچۇرى ئېلان قىلىش كېلىشىمى» نى ئوقۇدۇم ۋە قوبۇل قىلدىم',
    submit: 'تەكشۈرۈشكە تاپشۇرۇش',
    submitting: 'تاپشۇرۇۋاتىدۇ...',
    submitSuccess: 'تاپشۇرۇش مۇۋەپپەقىيەتلىك، تەكشۈرۈشنى ساقلاڭ',
    submitHint: 'تاپشۇرغاندىن كېيىن 1-3 خىزمەت كۈنى ئىچىدە تەكشۈرۈپ بولىدۇ',
    maxImages: 'ئەڭ كۆپ 5 پارچە',
    imageOrder: '{index}-پارچە',
    priceUnit: 'يۈەن',
    optional: 'ئىختىيارىي',
    required: '*',
    charCount: '{count}/500',
    basicInfo: 'ئاساسىي ئۇچۇر',
    transactionInfo: 'سودا ئۇچۇرى',
    contactInfo: 'ئالاقە ئۇچۇرى',
    contactHint: 'پەقەت سېتىۋالغۇچى كۆرەلەيدۇ',
    // 45 تۈر خەلقئارالىق تۈر
    class01: '01-تۈر-خىمىيىۋى ماتېرىيال',
    class02: '02-تۈر-بوياق',
    class03: '03-تۈر-گىرىم بۇيۇملىرى',
    class04: '04-تۈر-سانائەت مېيى',
    class05: '05-تۈر-دورا',
    class06: '06-تۈر-مېتال ماتېرىيال',
    class07: '07-تۈر-ماشىنا ئۈسكۈنىلىرى',
    class08: '08-تۈر-قول ئۈسكۈنىلىرى',
    class09: '09-تۈر-ئىلمىي ئۈسكۈنىلەر',
    class10: '10-تۈر-تىببىي ئۈسكۈنىلەر',
    class11: '11-تۈر-چىراغ ۋە ھاۋا تەڭشىگۈچ',
    class12: '12-تۈر-ترانسپورت قوراللىرى',
    class13: '13-تۈر-قورال-ياراغ',
    class14: '14-تۈر-زىبۇ-زىننەت ۋە سائەت',
    class15: '15-تۈر-چالغۇ ئەسۋابلار',
    class16: '16-تۈر-ئىشخانا بۇيۇملىرى',
    class17: '17-تۈر-رېزىنكا بۇيۇملىرى',
    class18: '18-تۈر-خۇرۇم بۇيۇملار',
    class19: '19-تۈر-قۇرۇلۇش ماتېرىياللىرى',
    class20: '20-تۈر-ئۆي جاھازلىرى',
    class21: '21-تۈر-ئاشخانا بۇيۇملىرى',
    class22: '22-تۈر-ئارغامچا ۋە خالتا',
    class23: '23-تۈر-يىپ',
    class24: '24-تۈر-رەخت ۋە كۆرپە',
    class25: '25-تۈر-كىيىم-كېچەك',
    class26: '26-تۈر-تۈگمە ۋە سىيرىلما',
    class27: '27-تۈر-گىلەم',
    class28: '28-تۈر-تەنتەربىيە ئۈسكۈنىلىرى',
    class29: '29-تۈر-يېمەكلىك',
    class30: '30-تۈر-تەييار يېمەكلىك',
    class31: '31-تۈر-يېزا ئىگىلىك مەھسۇلاتلىرى',
    class32: '32-تۈر-پىۋا ۋە ئىچىملىك',
    class33: '33-تۈر-ھاراق',
    class34: '34-تۈر-تاماكا',
    class35: '35-تۈر-ئېلان ۋە سېتىش',
    class36: '36-تۈر-مالىيە',
    class37: '37-تۈر-قۇرۇلۇش ۋە رېمونت',
    class38: '38-تۈر-ئالاقە مۇلازىمىتى',
    class39: '39-تۈر-ترانسپورت ۋە ساقلاش',
    class40: '40-تۈر-ماتېرىيال پىششىقلاش',
    class41: '41-تۈر-مائارىپ ۋە كۆڭۈل ئېچىش',
    class42: '42-تۈر-پەن-تېخنىكا مۇلازىمىتى',
    class43: '43-تۈر-يېمەك-ئىچمەك ۋە ياتاق',
    class44: '44-تۈر-تىببىي ۋە باغۋەنچىلىك',
    class45: '45-تۈر-ئىجتىمائىي مۇلازىمەت'
  },
  
  // مېنىڭ ئېلانلىرىم بېتى
  myPosts: {
    title: 'مېنىڭ ئېلانلىرىم',
    published: 'ئېلان قىلىندى',
    pending: 'تەكشۈرۈلۈۋاتىدۇ',
    rejected: 'رەت قىلىندى',
    noData: 'مۇناسىۋەتلىك تاۋار ماركىسى يوق',
    goPublish: 'ئېلان قىلىش',
    edit: 'تەھرىرلەش',
    delete: 'ئۆچۈرۈش',
    deleteConfirm: 'بۇ تاۋار ماركىسىنى ئۆچۈرۈشنى جەزىملەمسىز؟',
    deleteSuccess: 'ئۆچۈرۈش مۇۋەپپەقىيەتلىك',
    deleteFail: 'ئۆچۈرۈش مەغلۇب بولدى',
    regNo: 'رويخەت نومۇرى',
    price: 'باھا',
    status: 'ھالەت'
  },
  
  // ھالەتلەر
  status: {
    active: 'ئېلان قىلىندى',
    pending: 'تەكشۈرۈلۈۋاتىدۇ',
    rejected: 'رەت قىلىندى',
    sold: 'سېتىلدى'
  }
}

// 语言配置
const languages = {
  'zh-CN': {
    name: '中文',
    font: 'system-ui',
    rtl: false,
    data: zhCN
  },
  'ug-CN': {
    name: 'ئۇيغۇرچە',
    font: 'UKIJ Ekran',
    rtl: true,
    data: ugCN
  }
}

/**
 * 获取当前语言
 */
function getCurrentLanguage() {
  const stored = wx.getStorageSync('language')
  return stored || 'zh-CN'
}

/**
 * 设置语言
 */
function setLanguage(lang) {
  if (languages[lang]) {
    wx.setStorageSync('language', lang)
    return true
  }
  return false
}

/**
 * 获取翻译文本
 * @param {string} key - 键名，如 'home.title'
 * @param {object} params - 参数，如 { count: 10 }
 */
function t(key, params = {}) {
  const lang = getCurrentLanguage()
  const langData = languages[lang]?.data || languages['zh-CN'].data
  
  // 解析键名
  const keys = key.split('.')
  let value = langData
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      console.warn(`Translation not found: ${key}`)
      return key
    }
  }
  
  // 替换参数
  if (typeof value === 'string' && Object.keys(params).length > 0) {
    return value.replace(/\{(\w+)\}/g, (match, param) => {
      return params[param] !== undefined ? params[param] : match
    })
  }
  
  return value
}

/**
 * 获取语言配置
 */
function getLanguageConfig() {
  const lang = getCurrentLanguage()
  return languages[lang] || languages['zh-CN']
}

/**
 * 获取所有语言列表
 */
function getAllLanguages() {
  return Object.keys(languages).map(code => ({
    code,
    name: languages[code].name,
    rtl: languages[code].rtl
  }))
}

module.exports = {
  languages,
  getCurrentLanguage,
  setLanguage,
  t,
  getLanguageConfig,
  getAllLanguages,
  zhCN,
  ugCN
}
