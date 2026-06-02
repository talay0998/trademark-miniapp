/// 浏览记录页

import 'package:flutter/material.dart';

class HistoryPage extends StatelessWidget {
  const HistoryPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('浏览记录')),
      body: const Center(child: Text('浏览记录列表')),
    );
  }
}
