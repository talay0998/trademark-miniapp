/// 通用组件

import 'package:flutter/material.dart';

class CommonWidgets {
  static Widget loadingWidget() {
    return const Center(child: CircularProgressIndicator());
  }

  static Widget emptyWidget({String message = '暂无数据'}) {
    return Center(child: Text(message));
  }

  static Widget errorWidget({String message = '加载失败', VoidCallback? onRetry}) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(message),
          if (onRetry != null) ...[
            const SizedBox(height: 16),
            ElevatedButton(onPressed: onRetry, child: const Text('重试')),
          ],
        ],
      ),
    );
  }
}
