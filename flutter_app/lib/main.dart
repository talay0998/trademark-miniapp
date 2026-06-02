/// 商标交易平台 - 主入口
/// 支持 Android、iOS、鸿蒙多平台

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:provider/provider.dart';
import 'package:hive_flutter/hive_flutter.dart';

import 'core/services/storage_service.dart';
import 'core/providers/app_provider.dart';
import 'core/providers/auth_provider.dart';
import 'core/providers/trademark_provider.dart';
import 'core/providers/transaction_provider.dart';
import 'core/providers/language_provider.dart';
import 'core/router/app_router.dart';
import 'core/theme/app_theme.dart';

void main() async {
  // 确保Flutter绑定初始化
  WidgetsFlutterBinding.ensureInitialized();
  
  // 初始化Hive本地数据库
  await Hive.initFlutter();
  
  // 初始化存储服务
  await StorageService.instance.init();
  
  // 设置状态栏样式
  SystemUiOverlayStyle style = const SystemUiOverlayStyle(
    statusBarColor: Colors.transparent,
    statusBarIconBrightness: Brightness.light,
  );
  SystemChrome.setSystemUIOverlayStyle(style);
  
  runApp(const TrademarkApp());
}

/// 应用主组件
class TrademarkApp extends StatelessWidget {
  const TrademarkApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        // 应用状态
        ChangeNotifierProvider(create: (_) => AppProvider()),
        // 语言状态
        ChangeNotifierProvider(create: (_) => LanguageProvider()),
        // 认证状态
        ChangeNotifierProvider(create: (_) => AuthProvider()),
        // 商标数据
        ChangeNotifierProvider(create: (_) => TrademarkProvider()),
        // 交易数据
        ChangeNotifierProvider(create: (_) => TransactionProvider()),
      ],
      child: Consumer2<AppProvider, LanguageProvider>(
        builder: (context, appProvider, languageProvider, child) {
          return ScreenUtilInit(
            designSize: const Size(375, 812),
            minTextAdapt: true,
            splitScreenMode: true,
            builder: (context, child) {
              // 使用 GoRouter 进行路由管理
              return MaterialApp.router(
                // 应用标题
                title: '商标交易平台',
                
                // 调试模式隐藏调试标签
                debugShowCheckedModeBanner: false,
                
                // 主题配置
                theme: AppTheme.lightTheme,
                darkTheme: AppTheme.darkTheme,
                themeMode: appProvider.themeMode,
                
                // 国际化
                locale: languageProvider.locale,
                supportedLocales: const [
                  Locale('zh', 'CN'), // 中文
                  Locale('ug', 'CN'), // 维吾尔语
                ],
                
                // 路由配置
                routerConfig: AppRouter.router,
              );
            },
          );
        },
      ),
    );
  }
}
