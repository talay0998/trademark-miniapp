/// 商标详情页

import 'package:flutter/material.dart';

class TrademarkDetailPage extends StatelessWidget {
  final String trademarkId;

  const TrademarkDetailPage({super.key, required this.trademarkId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('商标详情')),
      body: Center(
        child: Text('商标ID: $trademarkId'),
      ),
    );
  }
}
