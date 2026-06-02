/// 首页
/// 展示商标列表、分类、搜索等

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import 'package:pull_to_refresh/pull_to_refresh.dart';

import '../../../core/providers/trademark_provider.dart';
import '../../../core/providers/language_provider.dart';
import '../../../core/theme/app_theme.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  final RefreshController _refreshController = RefreshController();
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    await context.read<TrademarkProvider>().loadTrademarks();
    _refreshController.refreshCompleted();
  }

  @override
  Widget build(BuildContext context) {
    final isRTL = context.watch<LanguageProvider>().isRTL;
    
    return Directionality(
      textDirection: isRTL ? TextDirection.rtl : TextDirection.ltr,
      child: Scaffold(
        backgroundColor: AppTheme.background,
        body: SmartRefresher(
          controller: _refreshController,
          enablePullDown: true,
          onRefresh: _loadData,
          child: CustomScrollView(
            controller: _scrollController,
            slivers: [
              // 顶部英雄区
              _buildHeroSection(context),
              
              // 轮播图
              _buildBannerSection(context),
              
              // 宫格导航（水平滚动）
              _buildGridNavSection(context),
              
              // 公告栏
              _buildNoticeBar(context),
              
              // 分类选择按钮
              _buildCategoryButton(context),
              
              // 商标列表
              _buildTrademarkList(context),
            ],
          ),
        ),
        
        // 悬浮发布按钮
        floatingActionButton: _buildFab(context),
      ),
    );
  }

  /// 构建英雄区
  Widget _buildHeroSection(BuildContext context) {
    return SliverToBoxAdapter(
      child: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [
              AppTheme.primaryColor,
              AppTheme.primaryDark,
            ],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: EdgeInsets.all(16.w),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // 语言切换按钮
                Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    _buildLanguageButton(context),
                  ],
                ),
                
                SizedBox(height: 16.h),
                
                // 标题
                Text(
                  '商标交易平台',
                  style: TextStyle(
                    fontSize: 28.sp,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
                
                SizedBox(height: 8.h),
                
                Text(
                  '海量精品商标 · 即买即用',
                  style: TextStyle(
                    fontSize: 14.sp,
                    color: Colors.white.withOpacity(0.8),
                  ),
                ),
                
                SizedBox(height: 16.h),
                
                // 搜索栏
                _buildSearchBar(context),
              ],
            ),
          ),
        ),
      ),
    );
  }

  /// 语言切换按钮
  Widget _buildLanguageButton(BuildContext context) {
    final languageProvider = context.watch<LanguageProvider>();
    
    return TextButton(
      onPressed: () => languageProvider.toggleLanguage(),
      style: TextButton.styleFrom(
        backgroundColor: Colors.white.withOpacity(0.2),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20.r),
        ),
      ),
      child: Text(
        languageProvider.isUyghur ? '中/ئۇ' : 'ئۇ/中',
        style: TextStyle(
          color: Colors.white,
          fontSize: 12.sp,
        ),
      ),
    );
  }

  /// 搜索栏
  Widget _buildSearchBar(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push('/search'),
      child: Container(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(24.r),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.1),
              blurRadius: 10,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Row(
          children: [
            Icon(Icons.search, color: AppTheme.textSecondary, size: 20.sp),
            SizedBox(width: 8.w),
            Text(
              '搜索商标名称、注册号、分类...',
              style: TextStyle(
                color: AppTheme.textHint,
                fontSize: 14.sp,
              ),
            ),
          ],
        ),
      ),
    );
  }

  /// 构建轮播图
  Widget _buildBannerSection(BuildContext context) {
    return SliverToBoxAdapter(
      child: Container(
        margin: EdgeInsets.all(16.w),
        height: 150.h,
        child: ClipRRect(
          borderRadius: BorderRadius.circular(12.r),
          child: PageView.builder(
            itemCount: 3,
            itemBuilder: (context, index) {
              return Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [
                      [Colors.blue, Colors.purple][index],
                      [Colors.purple, Colors.pink][index],
                    ],
                  ),
                ),
                child: Center(
                  child: Text(
                    ['海量精品商标', '专业过户服务', '明码标价'][index],
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 20.sp,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ),
    );
  }

  /// 构建宫格导航（水平滚动）
  Widget _buildGridNavSection(BuildContext context) {
    final navItems = [
      {'icon': Icons.local_fire_department, 'text': '热门商标', 'color': const Color(0xFFff6b6b)},
      {'icon': Icons.new_releases, 'text': '最新上架', 'color': AppTheme.primaryColor},
      {'icon': Icons.monetization_on, 'text': '特价商标', 'color': const Color(0xFFffa940)},
      {'icon': Icons.apps, 'text': '分类浏览', 'color': const Color(0xFF36cfc9)},
      {'icon': Icons.verified, 'text': '过户服务', 'color': const Color(0xFF597ef7)},
      {'icon': Icons.chat, 'text': '在线咨询', 'color': const Color(0xFFff85c0)},
      {'icon': Icons.business, 'text': '工商代办', 'color': const Color(0xFF9c27b0)},
      {'icon': Icons.label, 'text': '商标代理', 'color': const Color(0xFF00bcd4)},
    ];

    return SliverToBoxAdapter(
      child: Container(
        margin: EdgeInsets.symmetric(horizontal: 16.w),
        padding: EdgeInsets.all(16.w),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12.r),
        ),
        child: SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: navItems.map((item) {
              return Container(
                width: 70.w,
                margin: EdgeInsets.only(right: 12.w),
                child: Column(
                  children: [
                    Container(
                      width: 50.w,
                      height: 50.w,
                      decoration: BoxDecoration(
                        color: item['color'] as Color,
                        borderRadius: BorderRadius.circular(25.r),
                      ),
                      child: Icon(
                        item['icon'] as IconData,
                        color: Colors.white,
                        size: 24.sp,
                      ),
                    ),
                    SizedBox(height: 8.h),
                    Text(
                      item['text'] as String,
                      style: TextStyle(
                        fontSize: 11.sp,
                        color: AppTheme.textSecondary,
                      ),
                      textAlign: TextAlign.center,
                    ),
                  ],
                ),
              );
            }).toList(),
          ),
        ),
      ),
    );
  }

  /// 构建公告栏
  Widget _buildNoticeBar(BuildContext context) {
    return SliverToBoxAdapter(
      child: Container(
        margin: EdgeInsets.all(16.w),
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
        decoration: BoxDecoration(
          color: const Color(0xFFFFF9E6),
          borderRadius: BorderRadius.circular(8.r),
        ),
        child: Row(
          children: [
            Icon(Icons.volume_up, color: const Color(0xFFFF9800), size: 18.sp),
            SizedBox(width: 8.w),
            Expanded(
              child: Text(
                '平台承诺：所有商标明码标价，无隐藏费用，专业过户服务，安全可靠！',
                style: TextStyle(
                  fontSize: 12.sp,
                  color: const Color(0xFFFF9800),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  /// 构建分类选择按钮
  Widget _buildCategoryButton(BuildContext context) {
    return SliverToBoxAdapter(
      child: GestureDetector(
        onTap: () => _showCategorySheet(context),
        child: Container(
          margin: EdgeInsets.symmetric(horizontal: 16.w),
          padding: EdgeInsets.all(16.w),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12.r),
            border: Border.all(color: AppTheme.primaryColor.withOpacity(0.2)),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.apps, color: AppTheme.primaryColor, size: 20.sp),
              SizedBox(width: 8.w),
              Text(
                '分类浏览',
                style: TextStyle(
                  fontSize: 14.sp,
                  color: AppTheme.primaryColor,
                  fontWeight: FontWeight.w500,
                ),
              ),
              SizedBox(width: 8.w),
              Icon(Icons.arrow_drop_down, color: AppTheme.textSecondary, size: 20.sp),
            ],
          ),
        ),
      ),
    );
  }

  /// 显示分类选择弹窗
  void _showCategorySheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16.r)),
      ),
      builder: (context) => DraggableScrollableSheet(
        initialChildSize: 0.7,
        maxChildSize: 0.9,
        minChildSize: 0.5,
        expand: false,
        builder: (context, scrollController) {
          return _CategorySheet(scrollController: scrollController);
        },
      ),
    );
  }

  /// 构建商标列表
  Widget _buildTrademarkList(BuildContext context) {
    return Consumer<TrademarkProvider>(
      builder: (context, provider, child) {
        if (provider.isLoading && provider.trademarks.isEmpty) {
          return SliverToBoxAdapter(
            child: Center(
              child: Padding(
                padding: EdgeInsets.all(32.w),
                child: const CircularProgressIndicator(),
              ),
            ),
          );
        }

        if (provider.trademarks.isEmpty) {
          return SliverToBoxAdapter(
            child: Center(
              child: Padding(
                padding: EdgeInsets.all(32.w),
                child: Column(
                  children: [
                    Icon(Icons.inbox_outlined, size: 64.sp, color: AppTheme.textHint),
                    SizedBox(height: 16.h),
                    Text('暂无商标数据', style: TextStyle(color: AppTheme.textSecondary)),
                  ],
                ),
              ),
            ),
          );
        }

        return SliverPadding(
          padding: EdgeInsets.all(16.w),
          sliver: SliverGrid(
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              mainAxisSpacing: 12.w,
              crossAxisSpacing: 12.w,
              childAspectRatio: 0.75,
            ),
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final trademark = provider.trademarks[index];
                return _TrademarkCard(trademark: trademark);
              },
              childCount: provider.trademarks.length,
            ),
          ),
        );
      },
    );
  }

  /// 构建悬浮按钮
  Widget _buildFab(BuildContext context) {
    return FloatingActionButton.extended(
      onPressed: () => context.push('/publish'),
      backgroundColor: AppTheme.primaryColor,
      icon: const Icon(Icons.add, color: Colors.white),
      label: const Text('发布商标', style: TextStyle(color: Colors.white)),
    );
  }
}

/// 分类选择弹窗
class _CategorySheet extends StatelessWidget {
  final ScrollController scrollController;

  const _CategorySheet({required this.scrollController});

  @override
  Widget build(BuildContext context) {
    final categories = [
      {'id': 'all', 'name': '全部', 'icon': Icons.apps},
      {'id': '01', 'name': '第01类-化学原料', 'icon': Icons.science},
      {'id': '03', 'name': '第03类-化妆品', 'icon': Icons.face},
      {'id': '09', 'name': '第09类-电子产品', 'icon': Icons.phone_android},
      {'id': '25', 'name': '第25类-服装鞋帽', 'icon': Icons.checkroom},
      {'id': '30', 'name': '第30类-食品调料', 'icon': Icons.restaurant},
      {'id': '35', 'name': '第35类-广告贸易', 'icon': Icons.campaign},
      {'id': '43', 'name': '第43类-餐饮服务', 'icon': Icons.restaurant_menu},
    ];

    return Container(
      padding: EdgeInsets.all(16.w),
      child: Column(
        children: [
          // 标题栏
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                '分类浏览',
                style: TextStyle(
                  fontSize: 18.sp,
                  fontWeight: FontWeight.bold,
                ),
              ),
              IconButton(
                onPressed: () => Navigator.pop(context),
                icon: const Icon(Icons.close),
              ),
            ],
          ),
          
          SizedBox(height: 16.h),
          
          // 分类网格
          Expanded(
            child: GridView.builder(
              controller: scrollController,
              gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 4,
                mainAxisSpacing: 12.w,
                crossAxisSpacing: 12.w,
                childAspectRatio: 0.9,
              ),
              itemCount: categories.length,
              itemBuilder: (context, index) {
                final category = categories[index];
                return GestureDetector(
                  onTap: () {
                    // TODO: 选择分类
                    Navigator.pop(context);
                  },
                  child: Container(
                    decoration: BoxDecoration(
                      color: AppTheme.background,
                      borderRadius: BorderRadius.circular(8.r),
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(
                          category['icon'] as IconData,
                          color: AppTheme.primaryColor,
                          size: 28.sp,
                        ),
                        SizedBox(height: 8.h),
                        Text(
                          category['name'] as String,
                          style: TextStyle(
                            fontSize: 10.sp,
                            color: AppTheme.textSecondary,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

/// 商标卡片
class _TrademarkCard extends StatelessWidget {
  final Map<String, dynamic> trademark;

  const _TrademarkCard({required this.trademark});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push('/trademark/${trademark['id']}'),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12.r),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 10,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // 图片
            Expanded(
              child: Container(
                decoration: BoxDecoration(
                  color: AppTheme.background,
                  borderRadius: BorderRadius.vertical(top: Radius.circular(12.r)),
                ),
                child: Center(
                  child: Icon(Icons.image_outlined, size: 48.sp, color: AppTheme.textHint),
                ),
              ),
            ),
            
            // 信息
            Padding(
              padding: EdgeInsets.all(12.w),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    trademark['name'] ?? '商标名称',
                    style: TextStyle(
                      fontSize: 14.sp,
                      fontWeight: FontWeight.w600,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  SizedBox(height: 4.h),
                  Text(
                    trademark['class'] ?? '第25类',
                    style: TextStyle(
                      fontSize: 11.sp,
                      color: AppTheme.textSecondary,
                    ),
                  ),
                  SizedBox(height: 8.h),
                  Text(
                    '¥${trademark['price'] ?? '0'}',
                    style: TextStyle(
                      fontSize: 16.sp,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.dangerColor,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
