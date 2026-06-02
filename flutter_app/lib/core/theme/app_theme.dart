/// 应用主题配置
/// 温柔的商务蓝色主题

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

class AppTheme {
  // 主题色
  static const Color primaryColor = Color(0xFF4A90E2);
  static const Color primaryLight = Color(0xFF6BA3E8);
  static const Color primaryDark = Color(0xFF3A7BC8);
  
  // 功能色
  static const Color successColor = Color(0xFF52c41a);
  static const Color warningColor = Color(0xFFfaad14);
  static const Color dangerColor = Color(0xFFf5222d);
  static const Color infoColor = Color(0xFF1890ff);
  
  // 文本色
  static const Color textPrimary = Color(0xFF1a1a2e);
  static const Color textSecondary = Color(0xFF64748d);
  static const Color textHint = Color(0xFFc5c9d2);
  
  // 背景色
  static const Color background = Color(0xFFf5f6f7);
  static const Color cardBackground = Colors.white;
  static const Color divider = Color(0xFFf0f2f5);

  /// 浅色主题
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      
      // 主色
      primaryColor: primaryColor,
      scaffoldBackgroundColor: background,
      
      // 颜色方案
      colorScheme: ColorScheme.light(
        primary: primaryColor,
        secondary: primaryLight,
        error: dangerColor,
        surface: cardBackground,
      ),
      
      // 应用栏主题
      appBarTheme: AppBarTheme(
        backgroundColor: primaryColor,
        foregroundColor: Colors.white,
        elevation: 0,
        centerTitle: true,
        titleTextStyle: TextStyle(
          fontSize: 18.sp,
          fontWeight: FontWeight.w600,
          color: Colors.white,
        ),
      ),
      
      // 卡片主题
      cardTheme: CardTheme(
        color: cardBackground,
        elevation: 2,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12.r),
        ),
      ),
      
      // 按钮主题
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primaryColor,
          foregroundColor: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8.r),
          ),
          padding: EdgeInsets.symmetric(horizontal: 24.w, vertical: 12.h),
        ),
      ),
      
      // 输入框主题
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8.r),
          borderSide: const BorderSide(color: divider),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8.r),
          borderSide: const BorderSide(color: divider),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8.r),
          borderSide: const BorderSide(color: primaryColor, width: 1.5),
        ),
        contentPadding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
      ),
      
      // 底部导航栏主题
      bottomNavigationBarTheme: BottomNavigationBarThemeData(
        backgroundColor: Colors.white,
        selectedItemColor: primaryColor,
        unselectedItemColor: textSecondary,
        type: BottomNavigationBarType.fixed,
        elevation: 8,
      ),
      
      // 分割线主题
      dividerTheme: const DividerThemeData(
        color: divider,
        thickness: 1,
        space: 1,
      ),
      
      // 文本主题
      textTheme: TextTheme(
        displayLarge: TextStyle(fontSize: 28.sp, fontWeight: FontWeight.bold, color: textPrimary),
        displayMedium: TextStyle(fontSize: 24.sp, fontWeight: FontWeight.bold, color: textPrimary),
        displaySmall: TextStyle(fontSize: 20.sp, fontWeight: FontWeight.bold, color: textPrimary),
        headlineLarge: TextStyle(fontSize: 18.sp, fontWeight: FontWeight.w600, color: textPrimary),
        headlineMedium: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.w600, color: textPrimary),
        headlineSmall: TextStyle(fontSize: 14.sp, fontWeight: FontWeight.w600, color: textPrimary),
        titleLarge: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.w500, color: textPrimary),
        titleMedium: TextStyle(fontSize: 14.sp, fontWeight: FontWeight.w500, color: textPrimary),
        titleSmall: TextStyle(fontSize: 12.sp, fontWeight: FontWeight.w500, color: textPrimary),
        bodyLarge: TextStyle(fontSize: 14.sp, color: textPrimary),
        bodyMedium: TextStyle(fontSize: 12.sp, color: textSecondary),
        bodySmall: TextStyle(fontSize: 10.sp, color: textHint),
      ),
    );
  }

  /// 深色主题
  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      
      primaryColor: primaryColor,
      scaffoldBackgroundColor: const Color(0xFF1a1a2e),
      
      colorScheme: ColorScheme.dark(
        primary: primaryColor,
        secondary: primaryLight,
        error: dangerColor,
        surface: const Color(0xFF2d2d44),
      ),
      
      appBarTheme: AppBarTheme(
        backgroundColor: const Color(0xFF2d2d44),
        foregroundColor: Colors.white,
        elevation: 0,
      ),
      
      cardTheme: CardTheme(
        color: const Color(0xFF2d2d44),
        elevation: 2,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12.r),
        ),
      ),
    );
  }
}
