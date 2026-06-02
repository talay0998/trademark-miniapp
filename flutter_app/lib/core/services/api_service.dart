/// API服务
/// 统一管理所有网络请求

import 'package:dio/dio.dart';
import 'package:logger/logger.dart';

class ApiService {
  // 单例模式
  static final ApiService _instance = ApiService._internal();
  factory ApiService() => _instance;
  ApiService._internal();

  // Dio实例
  late Dio _dio;
  
  // 日志工具
  final Logger _logger = Logger();

  // 基础URL（根据平台配置）
  static const String baseUrl = 'http://localhost:3000';

  /// 初始化
  void init() {
    _dio = Dio(BaseOptions(
      baseUrl: baseUrl,
      connectTimeout: const Duration(seconds: 30),
      receiveTimeout: const Duration(seconds: 30),
      sendTimeout: const Duration(seconds: 30),
      headers: {
        'Content-Type': 'application/json',
      },
    ));

    // 请求拦截器
    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) {
        // 添加Token
        final token = _getToken();
        if (token != null) {
          options.headers['Authorization'] = 'Bearer $token';
        }
        
        _logger.i('请求: ${options.method} ${options.path}');
        return handler.next(options);
      },
      onResponse: (response, handler) {
        _logger.i('响应: ${response.statusCode} ${response.requestOptions.path}');
        return handler.next(response);
      },
      onError: (error, handler) {
        _logger.e('错误: ${error.message}');
        
        // 处理401未授权
        if (error.response?.statusCode == 401) {
          _handleUnauthorized();
        }
        
        return handler.next(error);
      },
    ));
  }

  /// 获取Token
  String? _getToken() {
    // 从本地存储获取Token
    return null; // TODO: 实现存储服务后获取
  }

  /// 处理未授权
  void _handleUnauthorized() {
    // 清除Token，跳转登录页
    _logger.w('用户未授权，需要重新登录');
  }

  // ==================== 认证相关 ====================

  /// 微信登录
  Future<Map<String, dynamic>> wechatLogin(String code) async {
    final response = await _dio.post('/api/auth/wechat/login', data: {'code': code});
    return response.data;
  }

  /// 管理员登录
  Future<Map<String, dynamic>> adminLogin(String username, String password) async {
    final response = await _dio.post('/api/auth/admin/login', data: {
      'username': username,
      'password': password,
    });
    return response.data;
  }

  /// 获取用户信息
  Future<Map<String, dynamic>> getUserInfo() async {
    final response = await _dio.get('/api/auth/profile');
    return response.data;
  }

  // ==================== 商标相关 ====================

  /// 获取商标列表
  Future<Map<String, dynamic>> getTrademarks({
    int page = 1,
    int pageSize = 20,
    String? category,
    String? keyword,
    String? sortBy,
  }) async {
    final response = await _dio.get('/api/trademarks', queryParameters: {
      'page': page,
      'pageSize': pageSize,
      if (category != null) 'category': category,
      if (keyword != null) 'keyword': keyword,
      if (sortBy != null) 'sort': sortBy,
    });
    return response.data;
  }

  /// 获取商标详情
  Future<Map<String, dynamic>> getTrademarkDetail(String id) async {
    final response = await _dio.get('/api/trademarks/$id');
    return response.data;
  }

  /// 发布商标
  Future<Map<String, dynamic>> publishTrademark(Map<String, dynamic> data) async {
    final response = await _dio.post('/api/trademarks', data: data);
    return response.data;
  }

  /// 获取我的发布
  Future<Map<String, dynamic>> getMyTrademarks({
    int page = 1,
    int pageSize = 20,
    String? status,
  }) async {
    final response = await _dio.get('/api/trademarks/my', queryParameters: {
      'page': page,
      'pageSize': pageSize,
      if (status != null) 'status': status,
    });
    return response.data;
  }

  // ==================== 交易相关 ====================

  /// 发起交易
  Future<Map<String, dynamic>> createTransaction(String trademarkId) async {
    final response = await _dio.post('/api/transactions', data: {
      'trademarkId': trademarkId,
    });
    return response.data;
  }

  /// 获取交易详情
  Future<Map<String, dynamic>> getTransactionDetail(String id) async {
    final response = await _dio.get('/api/transactions/$id');
    return response.data;
  }

  /// 卖家确认交易
  Future<Map<String, dynamic>> sellerConfirmTransaction(String id) async {
    final response = await _dio.post('/api/transactions/$id/seller-confirm');
    return response.data;
  }

  /// 买家确认交易
  Future<Map<String, dynamic>> buyerConfirmTransaction(String id) async {
    final response = await _dio.post('/api/transactions/$id/buyer-confirm');
    return response.data;
  }

  /// 取消交易
  Future<Map<String, dynamic>> cancelTransaction(String id, {String? reason}) async {
    final response = await _dio.post('/api/transactions/$id/cancel', data: {
      'reason': reason,
    });
    return response.data;
  }

  /// 获取我的交易列表
  Future<Map<String, dynamic>> getMyTransactions({
    String role = 'all',
    String? status,
    int page = 1,
    int pageSize = 20,
  }) async {
    final response = await _dio.get('/api/transactions/my/list', queryParameters: {
      'role': role,
      if (status != null) 'status': status,
      'page': page,
      'pageSize': pageSize,
    });
    return response.data;
  }

  // ==================== AI聊天相关 ====================

  /// 发送AI聊天消息
  Future<Map<String, dynamic>> sendAiChat({
    required String sessionId,
    required String message,
    Map<String, dynamic>? context,
  }) async {
    final response = await _dio.post('/api/ai/chat', data: {
      'sessionId': sessionId,
      'message': message,
      'context': context,
    });
    return response.data;
  }

  /// 获取聊天历史
  Future<Map<String, dynamic>> getChatHistory(String sessionId, {int limit = 50}) async {
    final response = await _dio.get('/api/ai/history/$sessionId', queryParameters: {
      'limit': limit,
    });
    return response.data;
  }

  /// 获取商标推荐
  Future<Map<String, dynamic>> getRecommendations(Map<String, dynamic> needs) async {
    final response = await _dio.post('/api/ai/recommend', data: {'needs': needs});
    return response.data;
  }

  // ==================== 收藏和浏览记录 ====================

  /// 获取收藏列表
  Future<Map<String, dynamic>> getFavorites({int page = 1, int pageSize = 20}) async {
    final response = await _dio.get('/api/users/favorites', queryParameters: {
      'page': page,
      'pageSize': pageSize,
    });
    return response.data;
  }

  /// 添加收藏
  Future<Map<String, dynamic>> addFavorite(String trademarkId) async {
    final response = await _dio.post('/api/users/favorites', data: {
      'trademarkId': trademarkId,
    });
    return response.data;
  }

  /// 取消收藏
  Future<Map<String, dynamic>> removeFavorite(String trademarkId) async {
    final response = await _dio.delete('/api/users/favorites/$trademarkId');
    return response.data;
  }

  /// 获取浏览记录
  Future<Map<String, dynamic>> getBrowseHistory({int page = 1, int pageSize = 20}) async {
    final response = await _dio.get('/api/users/history', queryParameters: {
      'page': page,
      'pageSize': pageSize,
    });
    return response.data;
  }

  // ==================== 上传相关 ====================

  /// 上传图片
  Future<Map<String, dynamic>> uploadImage(String filePath) async {
    final formData = FormData.fromMap({
      'file': await MultipartFile.fromFile(filePath),
    });
    final response = await _dio.post('/api/upload/image', data: formData);
    return response.data;
  }
}
