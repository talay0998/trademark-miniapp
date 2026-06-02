/// 应用路由配置
/// 使用 go_router 管理路由

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../features/home/pages/home_page.dart';
import '../../features/home/pages/trademark_detail_page.dart';
import '../../features/search/pages/search_page.dart';
import '../../features/publish/pages/publish_page.dart';
import '../../features/profile/pages/profile_page.dart';
import '../../features/profile/pages/my_posts_page.dart';
import '../../features/profile/pages/favorites_page.dart';
import '../../features/profile/pages/history_page.dart';
import '../../features/transaction/pages/transaction_page.dart';
import '../../features/ai_chat/pages/ai_chat_page.dart';
import '../../features/auth/pages/login_page.dart';

/// 路由名称常量
class Routes {
  static const String home = '/';
  static const String search = '/search';
  static const String publish = '/publish';
  static const String profile = '/profile';
  static const String trademarkDetail = '/trademark/:id';
  static const String myPosts = '/my-posts';
  static const String favorites = '/favorites';
  static const String history = '/history';
  static const String transaction = '/transaction/:id';
  static const String aiChat = '/ai-chat';
  static const String login = '/login';
}

/// 路由配置
class AppRouter {
  static final GoRouter router = GoRouter(
    initialLocation: Routes.home,
    debugLogDiagnostics: true,
    
    routes: _routes,
    
    // 错误处理
    errorBuilder: (context, state) => Scaffold(
      appBar: AppBar(title: const Text('页面不存在')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.error_outline, size: 48, color: Colors.grey),
            const SizedBox(height: 16),
            Text('页面不存在: ${state.error}'),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () => context.go(Routes.home),
              child: const Text('返回首页'),
            ),
          ],
        ),
      ),
    ),
  );

  /// 静态路由列表（供MaterialApp使用）
  static final List<RouteBase> routes = _routes;
  
  static final List<RouteBase> _routes = [
      // 首页（带底部导航）
      ShellRoute(
        builder: (context, state, child) {
          return ScaffoldWithNavBar(child: child);
        },
        routes: [
          GoRoute(
            path: Routes.home,
            name: 'home',
            builder: (context, state) => const HomePage(),
          ),
          GoRoute(
            path: Routes.search,
            name: 'search',
            builder: (context, state) => const SearchPage(),
          ),
          GoRoute(
            path: Routes.profile,
            name: 'profile',
            builder: (context, state) => const ProfilePage(),
          ),
        ],
      ),
      
      // 商标详情
      GoRoute(
        path: Routes.trademarkDetail,
        name: 'trademark-detail',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return TrademarkDetailPage(trademarkId: id);
        },
      ),
      
      // 发布商标
      GoRoute(
        path: Routes.publish,
        name: 'publish',
        builder: (context, state) => const PublishPage(),
      ),
      
      // 我的发布
      GoRoute(
        path: Routes.myPosts,
        name: 'my-posts',
        builder: (context, state) => const MyPostsPage(),
      ),
      
      // 收藏
      GoRoute(
        path: Routes.favorites,
        name: 'favorites',
        builder: (context, state) => const FavoritesPage(),
      ),
      
      // 浏览记录
      GoRoute(
        path: Routes.history,
        name: 'history',
        builder: (context, state) => const HistoryPage(),
      ),
      
      // 交易详情
      GoRoute(
        path: Routes.transaction,
        name: 'transaction',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return TransactionPage(transactionId: id);
        },
      ),
      
      // AI聊天
      GoRoute(
        path: Routes.aiChat,
        name: 'ai-chat',
        builder: (context, state) {
          final transactionId = state.uri.queryParameters['transactionId'];
          return AiChatPage(transactionId: transactionId);
        },
      ),
      
      // 登录
      GoRoute(
        path: Routes.login,
        name: 'login',
        builder: (context, state) => const LoginPage(),
      ),
    ];
  
  // 关闭routes列表
  
  /// 带底部导航的页面外壳
  static Widget scaffoldWithNavBar(Widget child) {
    return ScaffoldWithNavBar(child: child);
  }
}

/// 带底部导航的页面外壳
class ScaffoldWithNavBar extends StatelessWidget {
  final Widget child;

  const ScaffoldWithNavBar({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: child,
      bottomNavigationBar: _buildBottomNav(context),
    );
  }

  Widget _buildBottomNav(BuildContext context) {
    final location = GoRouterState.of(context).matchedLocation;
    
    int currentIndex = 0;
    if (location.startsWith(Routes.search)) {
      currentIndex = 1;
    } else if (location.startsWith(Routes.profile)) {
      currentIndex = 2;
    }

    return BottomNavigationBar(
      currentIndex: currentIndex,
      onTap: (index) {
        switch (index) {
          case 0:
            context.go(Routes.home);
            break;
          case 1:
            context.go(Routes.search);
            break;
          case 2:
            context.go(Routes.profile);
            break;
        }
      },
      items: const [
        BottomNavigationBarItem(
          icon: Icon(Icons.home_outlined),
          activeIcon: Icon(Icons.home),
          label: '首页',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.search_outlined),
          activeIcon: Icon(Icons.search),
          label: '搜索',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.person_outline),
          activeIcon: Icon(Icons.person),
          label: '我的',
        ),
      ],
    );
  }
}
