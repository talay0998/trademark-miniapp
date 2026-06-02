/// 个人中心页

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('个人中心')),
      body: ListView(
        children: [
          ListTile(
            leading: const Icon(Icons.article),
            title: const Text('我的发布'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/my-posts'),
          ),
          ListTile(
            leading: const Icon(Icons.star),
            title: const Text('我的收藏'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/favorites'),
          ),
          ListTile(
            leading: const Icon(Icons.history),
            title: const Text('浏览记录'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/history'),
          ),
        ],
      ),
    );
  }
}
