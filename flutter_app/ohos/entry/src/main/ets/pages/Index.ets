/**
 * 鸿蒙平台 - 首页
 * 使用ArkTS开发
 */

@Entry
@Component
struct Index {
  @State message: string = '商标交易平台'
  @State currentTab: number = 0

  // 导航项
  private navItems: Array<NavItem> = [
    { icon: $r('app.media.ic_home'), title: '首页' },
    { icon: $r('app.media.ic_search'), title: '搜索' },
    { icon: $r('app.media.ic_profile'), title: '我的' }
  ]

  build() {
    Column() {
      // 内容区域
      Stack({ alignContent: Alignment.Bottom }) {
        // 根据当前标签显示不同页面
        if (this.currentTab === 0) {
          this.HomePage()
        } else if (this.currentTab === 1) {
          this.SearchPage()
        } else {
          this.ProfilePage()
        }
      }
      .layoutWeight(1)

      // 底部导航栏
      this.BottomNavBar()
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F5F6F7')
  }

  // 首页内容
  @Builder
  HomePage() {
    Column() {
      // 顶部英雄区
      this.HeroSection()
      
      // 搜索栏
      this.SearchBar()
      
      // 宫格导航
      this.GridNavigation()
      
      // 商标列表
      this.TrademarkList()
    }
  }

  // 英雄区
  @Builder
  HeroSection() {
    Column() {
      Text(this.message)
        .fontSize(28)
        .fontWeight(FontWeight.Bold)
        .fontColor(Color.White)
      
      Text('海量精品商标 · 即买即用')
        .fontSize(14)
        .fontColor(Color.White)
        .opacity(0.8)
        .margin({ top: 8 })
    }
    .width('100%')
    .padding(24)
    .linearGradient({
      angle: 135,
      colors: [['#4A90E2', 0], ['#3A7BC8', 1]]
    })
  }

  // 搜索栏
  @Builder
  SearchBar() {
    Row() {
      Image($r('app.media.ic_search'))
        .width(20)
        .height(20)
        .fillColor('#64748d')
      
      Text('搜索商标名称、注册号、分类...')
        .fontSize(14)
        .fontColor('#c5c9d2')
        .margin({ left: 8 })
    }
    .width('100%')
    .padding(12)
    .backgroundColor(Color.White)
    .borderRadius(24)
    .margin({ left: 16, right: 16, top: -20 })
    .shadow({ radius: 10, color: '#1a000000', offsetY: 2 })
  }

  // 宫格导航
  @Builder
  GridNavigation() {
    Scroll() {
      Row() {
        ForEach(this.getNavItems(), (item: NavGridItem) => {
          Column() {
            Column() {
              Image(item.icon)
                .width(24)
                .height(24)
                .fillColor(Color.White)
            }
            .width(50)
            .height(50)
            .borderRadius(25)
            .backgroundColor(item.color)
            .justifyContent(FlexAlign.Center)
            
            Text(item.title)
              .fontSize(11)
              .fontColor('#64748d')
              .margin({ top: 8 })
              .textAlign(TextAlign.Center)
          }
          .width(70)
          .margin({ right: 12 })
        })
      }
      .padding(16)
    }
    .scrollable(ScrollDirection.Horizontal)
    .scrollBar(BarState.Off)
    .width('100%')
    .backgroundColor(Color.White)
    .margin({ top: 16, left: 16, right: 16 })
    .borderRadius(12)
  }

  // 商标列表
  @Builder
  TrademarkList() {
    Grid() {
      ForEach([1, 2, 3, 4, 5, 6], (item: number) => {
        GridItem() {
          this.TrademarkCard()
        }
      })
    }
    .columnsTemplate('1fr 1fr')
    .rowsGap(12)
    .columnsGap(12)
    .padding(16)
    .layoutWeight(1)
  }

  // 商标卡片
  @Builder
  TrademarkCard() {
    Column() {
      // 图片占位
      Column() {
        Image($r('app.media.ic_image'))
          .width(48)
          .height(48)
          .fillColor('#c5c9d2')
      }
      .width('100%')
      .height(120)
      .backgroundColor('#f5f6f7')
      .justifyContent(FlexAlign.Center)
      
      // 信息
      Column() {
        Text('商标名称')
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        
        Text('第25类')
          .fontSize(11)
          .fontColor('#64748d')
          .margin({ top: 4 })
        
        Text('¥10000')
          .fontSize(16)
          .fontWeight(FontWeight.Bold)
          .fontColor('#f5222d')
          .margin({ top: 8 })
      }
      .alignItems(HorizontalAlign.Start)
      .padding(12)
    }
    .backgroundColor(Color.White)
    .borderRadius(12)
  }

  // 搜索页
  @Builder
  SearchPage() {
    Column() {
      Text('搜索页面')
        .fontSize(20)
        .fontWeight(FontWeight.Bold)
    }
    .width('100%')
    .height('100%')
    .justifyContent(FlexAlign.Center)
  }

  // 个人中心页
  @Builder
  ProfilePage() {
    Column() {
      Text('个人中心')
        .fontSize(20)
        .fontWeight(FontWeight.Bold)
    }
    .width('100%')
    .height('100%')
    .justifyContent(FlexAlign.Center)
  }

  // 底部导航栏
  @Builder
  BottomNavBar() {
    Row() {
      ForEach(this.navItems, (item: NavItem, index: number) => {
        Column() {
          Image(item.icon)
            .width(24)
            .height(24)
            .fillColor(this.currentTab === index ? '#4A90E2' : '#94A3B8')
          
          Text(item.title)
            .fontSize(10)
            .fontColor(this.currentTab === index ? '#4A90E2' : '#94A3B8')
            .margin({ top: 4 })
        }
        .layoutWeight(1)
        .padding(8)
        .onClick(() => {
          this.currentTab = index
        })
      })
    }
    .width('100%')
    .height(56)
    .backgroundColor(Color.White)
    .shadow({ radius: 10, color: '#1a000000', offsetY: -2 })
  }

  // 获取导航项数据
  private getNavItems(): Array<NavGridItem> {
    return [
      { icon: $r('app.media.ic_fire'), title: '热门商标', color: '#ff6b6b' },
      { icon: $r('app.media.ic_new'), title: '最新上架', color: '#4A90E2' },
      { icon: $r('app.media.ic_money'), title: '特价商标', color: '#ffa940' },
      { icon: $r('app.media.ic_apps'), title: '分类浏览', color: '#36cfc9' },
      { icon: $r('app.media.ic_service'), title: '过户服务', color: '#597ef7' },
      { icon: $r('app.media.ic_chat'), title: '在线咨询', color: '#ff85c0' },
      { icon: $r('app.media.ic_business'), title: '工商代办', color: '#9c27b0' },
      { icon: $r('app.media.ic_label'), title: '商标代理', color: '#00bcd4' },
    ]
  }
}

// 导航项接口
interface NavItem {
  icon: Resource
  title: string
}

// 宫格导航项接口
interface NavGridItem {
  icon: Resource
  title: string
  color: string
}
