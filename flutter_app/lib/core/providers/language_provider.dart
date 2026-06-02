/// 语言状态管理

import 'package:flutter/material.dart';

class LanguageProvider extends ChangeNotifier {
  Locale _locale = const Locale('zh', 'CN');
  
  Locale get locale => _locale;
  
  bool get isUyghur => _locale.languageCode == 'ug';
  bool get isChinese => _locale.languageCode == 'zh';
  bool get isRTL => isUyghur;

  void setLanguage(String languageCode) {
    if (languageCode == 'ug') {
      _locale = const Locale('ug', 'CN');
    } else {
      _locale = const Locale('zh', 'CN');
    }
    notifyListeners();
  }

  void toggleLanguage() {
    if (isChinese) {
      setLanguage('ug');
    } else {
      setLanguage('zh');
    }
  }
}
