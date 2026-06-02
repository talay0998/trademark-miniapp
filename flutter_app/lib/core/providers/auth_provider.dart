/// 认证状态管理

import 'package:flutter/material.dart';

class AuthProvider extends ChangeNotifier {
  String? _token;
  String? _userId;
  Map<String, dynamic>? _userInfo;

  String? get token => _token;
  String? get userId => _userId;
  Map<String, dynamic>? get userInfo => _userInfo;
  bool get isLoggedIn => _token != null;

  void setToken(String token) {
    _token = token;
    notifyListeners();
  }

  void setUserId(String userId) {
    _userId = userId;
    notifyListeners();
  }

  void setUserInfo(Map<String, dynamic> info) {
    _userInfo = info;
    notifyListeners();
  }

  void logout() {
    _token = null;
    _userId = null;
    _userInfo = null;
    notifyListeners();
  }
}
