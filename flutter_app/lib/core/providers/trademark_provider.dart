/// 商标数据状态管理

import 'package:flutter/material.dart';

class TrademarkProvider extends ChangeNotifier {
  List<Map<String, dynamic>> _trademarks = [];
  bool _isLoading = false;
  bool _hasMore = true;
  int _page = 1;

  List<Map<String, dynamic>> get trademarks => _trademarks;
  bool get isLoading => _isLoading;
  bool get hasMore => _hasMore;

  Future<void> loadTrademarks({bool refresh = false}) async {
    if (_isLoading) return;
    
    if (refresh) {
      _page = 1;
      _hasMore = true;
    }

    _isLoading = true;
    notifyListeners();

    // 模拟数据
    await Future.delayed(const Duration(seconds: 1));

    final mockData = List.generate(10, (index) {
      return {
        'id': '${_page}_$index',
        'name': '商标${_page}_$index',
        'regNo': 'REG${100000 + index}',
        'class': '第25类',
        'price': (10000 + index * 1000).toString(),
        'image': '',
      };
    });

    if (refresh) {
      _trademarks = mockData;
    } else {
      _trademarks.addAll(mockData);
    }

    _page++;
    _hasMore = _page <= 5;
    _isLoading = false;
    notifyListeners();
  }
}
