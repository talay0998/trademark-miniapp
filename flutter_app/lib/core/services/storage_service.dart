/// 存储服务
/// 管理本地数据存储

import 'package:hive_flutter/hive_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';

class StorageService {
  // 单例模式
  static final StorageService _instance = StorageService._internal();
  static StorageService get instance => _instance;
  StorageService._internal();

  // 存储键名
  static const String _tokenKey = 'auth_token';
  static const String _userIdKey = 'user_id';
  static const String _userInfoKey = 'user_info';
  static const String _languageKey = 'language';
  static const String _themeKey = 'theme_mode';

  // SharedPreferences实例
  late SharedPreferences _prefs;
  
  // Hive Boxes
  late Box _authBox;
  late Box _cacheBox;
  late Box _settingsBox;

  /// 初始化
  Future<void> init() async {
    // 初始化SharedPreferences
    _prefs = await SharedPreferences.getInstance();
    
    // 初始化Hive Boxes
    _authBox = await Hive.openBox('auth');
    _cacheBox = await Hive.openBox('cache');
    _settingsBox = await Hive.openBox('settings');
  }

  // ==================== Token相关 ====================

  /// 保存Token
  Future<void> saveToken(String token) async {
    await _prefs.setString(_tokenKey, token);
    await _authBox.put(_tokenKey, token);
  }

  /// 获取Token
  String? getToken() {
    return _prefs.getString(_tokenKey) ?? _authBox.get(_tokenKey);
  }

  /// 删除Token
  Future<void> removeToken() async {
    await _prefs.remove(_tokenKey);
    await _authBox.delete(_tokenKey);
  }

  // ==================== 用户信息相关 ====================

  /// 保存用户ID
  Future<void> saveUserId(String userId) async {
    await _prefs.setString(_userIdKey, userId);
  }

  /// 获取用户ID
  String? getUserId() {
    return _prefs.getString(_userIdKey);
  }

  /// 保存用户信息
  Future<void> saveUserInfo(Map<String, dynamic> userInfo) async {
    await _authBox.put(_userInfoKey, userInfo);
  }

  /// 获取用户信息
  Map<String, dynamic>? getUserInfo() {
    return _authBox.get(_userInfoKey);
  }

  /// 清除用户信息
  Future<void> clearUserInfo() async {
    await _prefs.remove(_userIdKey);
    await _authBox.delete(_userInfoKey);
    await removeToken();
  }

  // ==================== 语言设置 ====================

  /// 保存语言设置
  Future<void> saveLanguage(String language) async {
    await _prefs.setString(_languageKey, language);
    await _settingsBox.put(_languageKey, language);
  }

  /// 获取语言设置
  String getLanguage() {
    return _prefs.getString(_languageKey) ?? 
           _settingsBox.get(_languageKey, defaultValue: 'zh-CN');
  }

  // ==================== 主题设置 ====================

  /// 保存主题设置
  Future<void> saveThemeMode(String themeMode) async {
    await _prefs.setString(_themeKey, themeMode);
    await _settingsBox.put(_themeKey, themeMode);
  }

  /// 获取主题设置
  String getThemeMode() {
    return _prefs.getString(_themeKey) ?? 
           _settingsBox.get(_themeKey, defaultValue: 'system');
  }

  // ==================== 缓存相关 ====================

  /// 保存缓存数据
  Future<void> setCache(String key, dynamic value, {Duration? expiry}) async {
    final data = {
      'value': value,
      'timestamp': DateTime.now().millisecondsSinceEpoch,
      'expiry': expiry?.inMilliseconds,
    };
    await _cacheBox.put(key, data);
  }

  /// 获取缓存数据
  dynamic getCache(String key) {
    final data = _cacheBox.get(key);
    if (data == null) return null;

    // 检查是否过期
    final timestamp = data['timestamp'] as int;
    final expiry = data['expiry'] as int?;
    
    if (expiry != null) {
      final now = DateTime.now().millisecondsSinceEpoch;
      if (now - timestamp > expiry) {
        _cacheBox.delete(key);
        return null;
      }
    }

    return data['value'];
  }

  /// 清除缓存
  Future<void> clearCache() async {
    await _cacheBox.clear();
  }

  // ==================== 搜索历史 ====================

  /// 保存搜索历史
  Future<void> addSearchHistory(String keyword) async {
    final history = getSearchHistory();
    history.remove(keyword); // 移除重复
    history.insert(0, keyword); // 添加到开头
    if (history.length > 20) {
      history.removeRange(20, history.length);
    }
    await _cacheBox.put('search_history', history);
  }

  /// 获取搜索历史
  List<String> getSearchHistory() {
    return _cacheBox.get('search_history', defaultValue: <String>[]);
  }

  /// 清除搜索历史
  Future<void> clearSearchHistory() async {
    await _cacheBox.delete('search_history');
  }

  // ==================== 浏览记录 ====================

  /// 添加浏览记录
  Future<void> addBrowseHistory(String trademarkId) async {
    final history = getBrowseHistory();
    history.remove(trademarkId);
    history.insert(0, trademarkId);
    if (history.length > 100) {
      history.removeRange(100, history.length);
    }
    await _cacheBox.put('browse_history', history);
  }

  /// 获取浏览记录
  List<String> getBrowseHistory() {
    return _cacheBox.get('browse_history', defaultValue: <String>[]);
  }

  /// 清除浏览记录
  Future<void> clearBrowseHistory() async {
    await _cacheBox.delete('browse_history');
  }

  // ==================== 清除所有数据 ====================

  /// 清除所有数据
  Future<void> clearAll() async {
    await _prefs.clear();
    await _authBox.clear();
    await _cacheBox.clear();
    // 保留设置
  }
}
