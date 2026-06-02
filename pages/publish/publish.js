// pages/publish/publish.js
const app = getApp();
const i18n = require('../../utils/i18n.js');

Page({
  data: {
    i18n: {},
    isRTL: false,
    form: {
      name: '',
      regNo: '',
      category: '',
      price: '',
      description: '',
      contactName: '',
      contactPhone: '',
      contactWechat: '',
      images: []
    },
    imageList: [],
    // 分类多选相关
    showClassSelector: false,
    classOptions: [],
    selectedClasses: [],
    tempSelectedClasses: [],
    agreed: false,
    submitting: false,
    focusField: ''
  },

  onLoad() {
    this.initLanguage()
  },

  onShow() {
    // 页面显示时刷新语言
    this.initLanguage()
  },

  // 初始化语言
  initLanguage() {
    const config = i18n.getLanguageConfig()
    
    // 国际分类选项
    const classOptions = [
      { value: '01', label: i18n.t('publish.class01'), checked: false },
      { value: '02', label: i18n.t('publish.class02'), checked: false },
      { value: '03', label: i18n.t('publish.class03'), checked: false },
      { value: '04', label: i18n.t('publish.class04'), checked: false },
      { value: '05', label: i18n.t('publish.class05'), checked: false },
      { value: '06', label: i18n.t('publish.class06'), checked: false },
      { value: '07', label: i18n.t('publish.class07'), checked: false },
      { value: '08', label: i18n.t('publish.class08'), checked: false },
      { value: '09', label: i18n.t('publish.class09'), checked: false },
      { value: '10', label: i18n.t('publish.class10'), checked: false },
      { value: '11', label: i18n.t('publish.class11'), checked: false },
      { value: '12', label: i18n.t('publish.class12'), checked: false },
      { value: '13', label: i18n.t('publish.class13'), checked: false },
      { value: '14', label: i18n.t('publish.class14'), checked: false },
      { value: '15', label: i18n.t('publish.class15'), checked: false },
      { value: '16', label: i18n.t('publish.class16'), checked: false },
      { value: '17', label: i18n.t('publish.class17'), checked: false },
      { value: '18', label: i18n.t('publish.class18'), checked: false },
      { value: '19', label: i18n.t('publish.class19'), checked: false },
      { value: '20', label: i18n.t('publish.class20'), checked: false },
      { value: '21', label: i18n.t('publish.class21'), checked: false },
      { value: '22', label: i18n.t('publish.class22'), checked: false },
      { value: '23', label: i18n.t('publish.class23'), checked: false },
      { value: '24', label: i18n.t('publish.class24'), checked: false },
      { value: '25', label: i18n.t('publish.class25'), checked: false },
      { value: '26', label: i18n.t('publish.class26'), checked: false },
      { value: '27', label: i18n.t('publish.class27'), checked: false },
      { value: '28', label: i18n.t('publish.class28'), checked: false },
      { value: '29', label: i18n.t('publish.class29'), checked: false },
      { value: '30', label: i18n.t('publish.class30'), checked: false },
      { value: '31', label: i18n.t('publish.class31'), checked: false },
      { value: '32', label: i18n.t('publish.class32'), checked: false },
      { value: '33', label: i18n.t('publish.class33'), checked: false },
      { value: '34', label: i18n.t('publish.class34'), checked: false },
      { value: '35', label: i18n.t('publish.class35'), checked: false },
      { value: '36', label: i18n.t('publish.class36'), checked: false },
      { value: '37', label: i18n.t('publish.class37'), checked: false },
      { value: '38', label: i18n.t('publish.class38'), checked: false },
      { value: '39', label: i18n.t('publish.class39'), checked: false },
      { value: '40', label: i18n.t('publish.class40'), checked: false },
      { value: '41', label: i18n.t('publish.class41'), checked: false },
      { value: '42', label: i18n.t('publish.class42'), checked: false },
      { value: '43', label: i18n.t('publish.class43'), checked: false },
      { value: '44', label: i18n.t('publish.class44'), checked: false },
      { value: '45', label: i18n.t('publish.class45'), checked: false }
    ]

    // 更新已选择的分类的checked状态
    const selectedValues = this.data.selectedClasses.map(item => item.value)
    classOptions.forEach(item => {
      if (selectedValues.includes(item.value)) {
        item.checked = true
      }
    })

    this.setData({
      i18n: {
        title: i18n.t('publish.title'),
        subtitle: i18n.t('publish.subtitle'),
        trademarkImage: i18n.t('publish.trademarkImage'),
        trademarkName: i18n.t('publish.trademarkName'),
        trademarkNamePlaceholder: i18n.t('publish.trademarkNamePlaceholder'),
        regNo: i18n.t('publish.regNo'),
        regNoPlaceholder: i18n.t('publish.regNoPlaceholder'),
        internationalClass: i18n.t('publish.internationalClass'),
        selectClass: i18n.t('publish.selectClass'),
        selectClassPlaceholder: i18n.t('publish.selectClass'),
        selectMultiple: i18n.t('publish.selectMultiple'),
        trademarkCategory: i18n.t('publish.trademarkCategory'),
        trademarkCategoryPlaceholder: i18n.t('publish.trademarkCategoryPlaceholder'),
        intentionPrice: i18n.t('publish.intentionPrice'),
        intentionPricePlaceholder: i18n.t('publish.intentionPricePlaceholder'),
        description: i18n.t('publish.description'),
        descriptionPlaceholder: i18n.t('publish.descriptionPlaceholder'),
        uploadImage: i18n.t('publish.uploadImage'),
        uploadTip: i18n.t('publish.uploadTip'),
        uploadHint: i18n.t('publish.uploadHint'),
        maxImages: i18n.t('publish.maxImages'),
        imageOrder: i18n.t('publish.imageOrder'),
        basicInfo: i18n.t('publish.basicInfo') || '基本信息',
        transactionInfo: i18n.t('publish.transactionInfo') || '交易信息',
        contactInfo: i18n.t('publish.contactInfo') || '联系方式',
        contactHint: i18n.t('publish.contactHint') || '仅买家可见',
        contactName: i18n.t('publish.contactName'),
        contactNamePlaceholder: i18n.t('publish.contactNamePlaceholder'),
        contactPhone: i18n.t('publish.contactPhone'),
        contactPhonePlaceholder: i18n.t('publish.contactPhonePlaceholder'),
        contactWechat: i18n.t('publish.contactWechat'),
        contactWechatPlaceholder: i18n.t('publish.contactWechatPlaceholder'),
        agreement: i18n.t('publish.agreement'),
        submit: i18n.t('publish.submit'),
        submitting: i18n.t('publish.submitting'),
        submitSuccess: i18n.t('publish.submitSuccess'),
        submitHint: i18n.t('publish.submitHint'),
        priceUnit: i18n.t('publish.priceUnit'),
        optional: i18n.t('publish.optional'),
        required: i18n.t('publish.required'),
        cancel: i18n.t('common.cancel'),
        confirm: i18n.t('common.confirm'),
        loading: i18n.t('common.loading'),
        success: i18n.t('common.success'),
        fail: i18n.t('common.fail'),
        noData: i18n.t('common.noData')
      },
      isRTL: config.rtl,
      classOptions
    })
  },

  // 语言切换响应
  onLanguageChange() {
    this.initLanguage()
  },

  // 输入变化
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({
      [`form.${field}`]: e.detail.value
    });
  },

  // 输入框聚焦
  onFocus(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ focusField: field });
  },

  // 输入框失焦
  onBlur() {
    this.setData({ focusField: '' });
  },

  // 切换分类选择器
  toggleClassSelector() {
    const show = !this.data.showClassSelector
    if (show) {
      // 打开时，保存当前选择状态到临时变量
      this.setData({
        showClassSelector: show,
        tempSelectedClasses: [...this.data.selectedClasses]
      })
    } else {
      this.setData({ showClassSelector: show })
    }
  },

  // 分类选择变化
  onClassChange(e) {
    const values = e.detail.value
    const classOptions = this.data.classOptions.map(item => ({
      ...item,
      checked: values.includes(item.value)
    }))
    
    // 更新临时选择的分类
    const tempSelectedClasses = classOptions
      .filter(item => item.checked)
      .map(item => ({ value: item.value, label: item.label }))
    
    this.setData({ classOptions, tempSelectedClasses })
  },

  // 确认分类选择
  confirmClassSelect() {
    this.setData({
      selectedClasses: this.data.tempSelectedClasses,
      showClassSelector: false
    })
  },

  // 移除已选择的分类
  removeClass(e) {
    const { value } = e.currentTarget.dataset
    const selectedClasses = this.data.selectedClasses.filter(item => item.value !== value)
    const classOptions = this.data.classOptions.map(item => ({
      ...item,
      checked: item.value === value ? false : item.checked
    }))
    this.setData({ selectedClasses, classOptions })
  },

  // 选择图片
  chooseImage() {
    const remain = 5 - this.data.imageList.length;
    if (remain <= 0) {
      wx.showToast({ title: i18n.t('publish.uploadTip'), icon: 'none' });
      return;
    }

    wx.chooseImage({
      count: remain,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const newImages = res.tempFilePaths;
        this.setData({
          imageList: [...this.data.imageList, ...newImages],
          'form.images': [...this.data.form.images, ...newImages]
        });
      }
    });
  },

  // 删除图片
  deleteImage(e) {
    const idx = e.currentTarget.dataset.index;
    const imageList = [...this.data.imageList];
    const images = [...this.data.form.images];
    imageList.splice(idx, 1);
    images.splice(idx, 1);
    this.setData({ imageList, 'form.images': images });
  },

  // 切换协议
  toggleAgreement() {
    this.setData({ agreed: !this.data.agreed });
  },

  // 表单验证
  validateForm() {
    const { form, selectedClasses } = this.data;
    if (!form.name.trim()) {
      wx.showToast({ title: i18n.t('publish.trademarkNamePlaceholder'), icon: 'none' });
      return false;
    }
    if (!form.regNo.trim()) {
      wx.showToast({ title: i18n.t('publish.regNoPlaceholder'), icon: 'none' });
      return false;
    }
    if (selectedClasses.length === 0) {
      wx.showToast({ title: i18n.t('publish.selectClass'), icon: 'none' });
      return false;
    }
    if (!form.price) {
      wx.showToast({ title: i18n.t('publish.intentionPricePlaceholder'), icon: 'none' });
      return false;
    }
    if (!form.contactName.trim()) {
      wx.showToast({ title: i18n.t('publish.contactNamePlaceholder'), icon: 'none' });
      return false;
    }
    if (!form.contactPhone.trim()) {
      wx.showToast({ title: i18n.t('publish.contactPhonePlaceholder'), icon: 'none' });
      return false;
    }
    if (!this.data.agreed) {
      wx.showToast({ title: i18n.t('publish.agreement'), icon: 'none' });
      return false;
    }
    return true;
  },

  // 提交发布
  async submitPublish() {
    if (!this.validateForm()) return;
    if (this.data.submitting) return;

    this.setData({ submitting: true });
    wx.showLoading({ title: i18n.t('publish.submitting') });

    // === Mock 模式：直接模拟成功 ===
    if (app.globalData.devMode) {
      setTimeout(() => {
        wx.hideLoading();
        this.setData({ submitting: false });
        wx.showToast({ title: i18n.t('publish.submitSuccess'), icon: 'success' });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }, 800);
      return;
    }

    // === 真实 API 模式 ===
    /*
    try {
      const res = await this.uploadImages();
      const formData = { 
        ...this.data.form, 
        images: res,
        classes: this.data.selectedClasses.map(item => item.value)
      };
      wx.request({
        url: app.globalData.baseUrl + '/api/trademarks',
        method: 'POST',
        header: {
          'Authorization': 'Bearer ' + wx.getStorageSync('token')
        },
        data: formData,
        success: (res) => {
          if (res.data.code === 0) {
            wx.showToast({ title: '提交成功', icon: 'success' });
            setTimeout(() => wx.navigateBack(), 1500);
          } else {
            wx.showToast({ title: res.data.msg || '提交失败', icon: 'none' });
          }
        },
        fail: () => {
          wx.showToast({ title: '网络错误', icon: 'none' });
        },
        complete: () => {
          wx.hideLoading();
          this.setData({ submitting: false });
        }
      });
    } catch (err) {
      wx.hideLoading();
      this.setData({ submitting: false });
      wx.showToast({ title: '图片上传失败', icon: 'none' });
    }
    */
  },

  // 上传图片（真实模式用）
  uploadImages() {
    const { imageList } = this.data;
    if (!imageList.length) return Promise.resolve([]);

    const uploads = imageList.map((path, idx) => {
      return new Promise((resolve) => {
        wx.uploadFile({
          url: app.globalData.baseUrl + '/api/upload',
          filePath: path,
          name: 'file',
          header: {
            'Authorization': 'Bearer ' + wx.getStorageSync('token')
          },
          success: (res) => {
            const data = JSON.parse(res.data);
            resolve(data.code === 0 ? data.data.url : '');
          },
          fail: () => resolve('')
        });
      });
    });

    return Promise.all(uploads);
  },

  onShareAppMessage() {
    return {
      title: i18n.t('publish.title') + ' - ' + i18n.t('home.title'),
      path: '/pages/publish/publish'
    };
  }
});
