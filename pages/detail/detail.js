// 使用 Mock 数据
const { mockTrademarks } = require('../../utils/mock.js')
const i18n = require('../../utils/i18n.js')

Page({
  data: {
    i18n: {},
    isRTL: false,
    id: '',
    trademark: {},
    images: [],
    contact: {},
    isFavorite: false,
    showContact: false,
    // 倒计时（特价活动）
    countdownTime: 30 * 24 * 60 * 60 * 1000, // 30天倒计时
    // 优惠券
    coupons: [
      { id: 1, name: '新用户专享', discount: '减500元', condition: '满5000可用', color: '#ff6b6b' },
      { id: 2, name: '限时优惠', discount: '减1000元', condition: '满10000可用', color: '#533afd' }
    ],
    // 推荐商标
    recommendList: [],
    currentImageIndex: 0
  },

  onLoad(options) {
    this.initLanguage()
    if (options.id) {
      this.setData({ id: options.id });
      this.loadDetail(options.id);
      this.checkFavorite(options.id);
    }
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    this.setData({
      i18n: {
        trademarkInfo: i18n.t('detail.trademarkInfo'),
        regNo: i18n.t('detail.regNo'),
        internationalClass: i18n.t('detail.internationalClass'),
        regDate: i18n.t('detail.regDate'),
        expireDate: i18n.t('detail.expireDate'),
        trademarkDesc: i18n.t('detail.trademarkDesc'),
        approvedGoods: i18n.t('detail.approvedGoods'),
        items: i18n.t('detail.items'),
        contactInfo: i18n.t('detail.contactInfo'),
        anonymous: i18n.t('detail.anonymous'),
        callPhone: i18n.t('detail.callPhone'),
        copyWechat: i18n.t('detail.copyWechat'),
        favorite: i18n.t('detail.favorite'),
        share: i18n.t('detail.share'),
        limitedOffer: i18n.t('detail.limitedOffer'),
        intentionPrice: i18n.t('detail.intentionPrice'),
        loading: i18n.t('common.loading'),
        noData: i18n.t('common.noData'),
        success: i18n.t('common.success'),
        fail: i18n.t('common.fail')
      },
      isRTL: config.rtl
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 加载详情（Mock 模式）
  loadDetail(id) {
    wx.showLoading({ title: i18n.t('common.loading') });

    // 从 Mock 数据里查找
    const data = mockTrademarks.find(t => String(t.id) === String(id))

    setTimeout(() => {
      if (data) {
        this.setData({
          trademark: data,
          images: data.images || [],
          contact: data.contact || {}
        });
        wx.setNavigationBarTitle({ title: data.name });
      } else {
        wx.showToast({ title: i18n.t('common.noData'), icon: 'none' });
      }
      wx.hideLoading();
    }, 200);

    // 真实 API 模式（后端就绪后切换）
    /*
    wx.request({
      url: app.globalData.baseUrl + '/api/trademarks/' + id,
      method: 'GET',
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data.code === 0) {
          const data = res.data.data;
          this.setData({
            trademark: data,
            images: data.images || [],
            contact: data.contact || {}
          });
          wx.setNavigationBarTitle({ title: data.name });
        }
      },
      fail: () => {
        wx.showToast({ title: '加载失败', icon: 'none' });
      },
      complete: () => {
        wx.hideLoading();
      }
    })
    */
  },

  // 检查是否已收藏
  checkFavorite(id) {
    const favorites = wx.getStorageSync('favorites') || [];
    this.setData({ isFavorite: favorites.includes(id) });
  },

  // 预览图片
  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.images[index],
      urls: this.data.images
    });
  },

  // 轮播图变化
  onSwiperChange(e) {
    this.setData({
      currentImageIndex: e.detail.current
    });
  },

  // 拨打电话
  callContact() {
    if (this.data.contact.phone) {
      wx.makePhoneCall({
        phoneNumber: this.data.contact.phone
      });
    } else {
      wx.showToast({ title: i18n.t('common.noData'), icon: 'none' });
    }
  },

  // 复制微信
  copyWechat() {
    if (this.data.contact.wechat) {
      wx.setClipboardData({
        data: this.data.contact.wechat,
        success: () => {
          wx.showToast({ title: i18n.t('common.success'), icon: 'success' });
        }
      });
    } else {
      wx.showToast({ title: i18n.t('common.noData'), icon: 'none' });
    }
  },

  // 显示联系弹窗
  showContactModal() {
    if (!this.data.contact.name) {
      wx.showToast({ title: i18n.t('common.noData'), icon: 'none' });
      return;
    }
    this.setData({ showContact: true });
  },

  // 隐藏联系弹窗
  hideContactModal() {
    this.setData({ showContact: false });
  },

  // 切换收藏
  toggleFavorite() {
    const favorites = wx.getStorageSync('favorites') || [];
    const idx = favorites.indexOf(this.data.id);
    
    if (idx > -1) {
      favorites.splice(idx, 1);
      this.setData({ isFavorite: false });
      wx.showToast({ title: i18n.t('common.success'), icon: 'none' });
    } else {
      favorites.push(this.data.id);
      this.setData({ isFavorite: true });
      wx.showToast({ title: i18n.t('common.success'), icon: 'success' });
    }
    
    wx.setStorageSync('favorites', favorites);
  },

  // 分享
  onShareAppMessage() {
    const { trademark } = this.data;
    return {
      title: i18n.t('detail.trademarkInfo') + '：' + (trademark.name || ''),
      path: '/pages/detail/detail?id=' + this.data.id,
      imageUrl: this.data.images[0] || ''
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { trademark } = this.data;
    return {
      title: i18n.t('detail.trademarkInfo') + '：' + (trademark.name || ''),
      query: 'id=' + this.data.id,
      imageUrl: this.data.images[0] || ''
    };
  }
});
