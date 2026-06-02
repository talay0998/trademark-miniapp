/// 交易数据状态管理

import 'package:flutter/material.dart';

class TransactionProvider extends ChangeNotifier {
  Map<String, dynamic>? _currentTransaction;
  bool _isLoading = false;

  Map<String, dynamic>? get currentTransaction => _currentTransaction;
  bool get isLoading => _isLoading;

  Future<void> loadTransaction(String transactionId) async {
    _isLoading = true;
    notifyListeners();

    // 模拟数据
    await Future.delayed(const Duration(seconds: 1));

    _currentTransaction = {
      '_id': transactionId,
      'trademark': {
        '_id': 'tm_001',
        'name': '测试商标',
        'regNo': 'REG123456',
        'image': '',
      },
      'seller': {
        '_id': 'user_001',
        'nickName': '卖家用户',
      },
      'buyer': {
        '_id': 'user_002',
        'nickName': '买家用户',
      },
      'price': 50000,
      'status': 'initiated',
      'sellerConfirmedAt': null,
      'buyerConfirmedAt': null,
    };

    _isLoading = false;
    notifyListeners();
  }

  Future<bool> confirmTransaction() async {
    if (_currentTransaction == null) return false;

    _isLoading = true;
    notifyListeners();

    await Future.delayed(const Duration(seconds: 1));

    // 模拟确认
    _currentTransaction!['status'] = 'seller_confirmed';
    _currentTransaction!['sellerConfirmedAt'] = DateTime.now().toIso8601String();

    _isLoading = false;
    notifyListeners();
    return true;
  }

  Future<bool> cancelTransaction() async {
    if (_currentTransaction == null) return false;

    _isLoading = true;
    notifyListeners();

    await Future.delayed(const Duration(seconds: 1));

    _currentTransaction!['status'] = 'cancelled';

    _isLoading = false;
    notifyListeners();
    return true;
  }
}
