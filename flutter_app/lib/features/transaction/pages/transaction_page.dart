/// 交易详情页
/// 支持双方确认流程

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';

import '../../../core/providers/transaction_provider.dart';
import '../../../core/providers/auth_provider.dart';
import '../../../core/theme/app_theme.dart';

class TransactionPage extends StatefulWidget {
  final String transactionId;

  const TransactionPage({super.key, required this.transactionId});

  @override
  State<TransactionPage> createState() => _TransactionPageState();
}

class _TransactionPageState extends State<TransactionPage> {
  @override
  void initState() {
    super.initState();
    _loadTransaction();
  }

  Future<void> _loadTransaction() async {
    await context.read<TransactionProvider>().loadTransaction(widget.transactionId);
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<TransactionProvider>(
      builder: (context, provider, child) {
        final transaction = provider.currentTransaction;
        
        if (provider.isLoading) {
          return Scaffold(
            appBar: AppBar(title: const Text('交易详情')),
            body: const Center(child: CircularProgressIndicator()),
          );
        }

        if (transaction == null) {
          return Scaffold(
            appBar: AppBar(title: const Text('交易详情')),
            body: const Center(child: Text('交易不存在')),
          );
        }

        final currentUserId = context.read<AuthProvider>().userId;
        final isSeller = transaction['seller']['_id'] == currentUserId;
        final isBuyer = transaction['buyer']['_id'] == currentUserId;
        
        // 判断是否可以确认
        bool canConfirm = false;
        String confirmText = '';
        
        if (isSeller && 
            (transaction['status'] == 'initiated' || 
             transaction['status'] == 'buyer_confirmed')) {
          canConfirm = true;
          confirmText = '确认出售';
        } else if (isBuyer && 
            (transaction['status'] == 'initiated' || 
             transaction['status'] == 'seller_confirmed')) {
          canConfirm = true;
          confirmText = '确认购买';
        }

        return Scaffold(
          backgroundColor: AppTheme.background,
          appBar: AppBar(
            title: const Text('交易详情'),
          ),
          body: SingleChildScrollView(
            padding: EdgeInsets.all(16.w),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // 商标信息卡片
                _buildTrademarkCard(transaction),
                
                SizedBox(height: 16.h),
                
                // 交易状态卡片
                _buildStatusCard(transaction),
                
                SizedBox(height: 16.h),
                
                // 双方信息卡片
                _buildPartiesCard(transaction),
                
                SizedBox(height: 100.h), // 底部按钮空间
              ],
            ),
          ),
          
          // 底部操作按钮
          bottomNavigationBar: _buildBottomBar(
            context: context,
            canConfirm: canConfirm,
            confirmText: confirmText,
            canCancel: transaction['status'] != 'completed' && 
                       transaction['status'] != 'cancelled',
            provider: provider,
          ),
          
          // AI助手悬浮按钮
          floatingActionButton: FloatingActionButton(
            onPressed: () => _openAiChat(context),
            backgroundColor: Colors.white,
            child: Icon(Icons.chat, color: AppTheme.primaryColor),
          ),
        );
      },
    );
  }

  /// 构建商标信息卡片
  Widget _buildTrademarkCard(Map<String, dynamic> transaction) {
    final trademark = transaction['trademark'] ?? {};
    
    return Container(
      padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12.r),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            '交易信息',
            style: TextStyle(
              fontSize: 16.sp,
              fontWeight: FontWeight.bold,
            ),
          ),
          SizedBox(height: 16.h),
          Row(
            children: [
              // 商标图片
              Container(
                width: 80.w,
                height: 80.w,
                decoration: BoxDecoration(
                  color: AppTheme.background,
                  borderRadius: BorderRadius.circular(8.r),
                ),
                child: Icon(Icons.image, size: 32.sp, color: AppTheme.textHint),
              ),
              SizedBox(width: 16.w),
              // 商标信息
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      trademark['name'] ?? '商标名称',
                      style: TextStyle(
                        fontSize: 16.sp,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    SizedBox(height: 4.h),
                    Text(
                      trademark['regNo'] ?? '注册号',
                      style: TextStyle(
                        fontSize: 12.sp,
                        color: AppTheme.textSecondary,
                      ),
                    ),
                    SizedBox(height: 8.h),
                    Text(
                      '¥${transaction['price'] ?? '0'}',
                      style: TextStyle(
                        fontSize: 20.sp,
                        fontWeight: FontWeight.bold,
                        color: AppTheme.dangerColor,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  /// 构建状态卡片
  Widget _buildStatusCard(Map<String, dynamic> transaction) {
    final status = transaction['status'] as String;
    
    return Container(
      padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12.r),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                '交易状态',
                style: TextStyle(
                  fontSize: 16.sp,
                  fontWeight: FontWeight.bold,
                ),
              ),
              _buildStatusTag(status),
            ],
          ),
          SizedBox(height: 24.h),
          // 状态步骤
          _buildStatusSteps(transaction),
        ],
      ),
    );
  }

  /// 构建状态标签
  Widget _buildStatusTag(String status) {
    final statusConfig = {
      'initiated': {'text': '已发起', 'color': AppTheme.infoColor},
      'seller_confirmed': {'text': '卖家已确认', 'color': AppTheme.warningColor},
      'buyer_confirmed': {'text': '买家已确认', 'color': AppTheme.warningColor},
      'both_confirmed': {'text': '双方已确认', 'color': AppTheme.successColor},
      'completed': {'text': '交易完成', 'color': AppTheme.successColor},
      'cancelled': {'text': '已取消', 'color': AppTheme.dangerColor},
    };
    
    final config = statusConfig[status] ?? statusConfig['initiated']!;
    
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 12.w, vertical: 6.h),
      decoration: BoxDecoration(
        color: (config['color'] as Color).withOpacity(0.1),
        borderRadius: BorderRadius.circular(16.r),
      ),
      child: Text(
        config['text'] as String,
        style: TextStyle(
          fontSize: 12.sp,
          color: config['color'] as Color,
          fontWeight: FontWeight.w500,
        ),
      ),
    );
  }

  /// 构建状态步骤
  Widget _buildStatusSteps(Map<String, dynamic> transaction) {
    final steps = [
      {'title': '已发起', 'active': true},
      {'title': '卖家确认', 'active': transaction['sellerConfirmedAt'] != null},
      {'title': '买家确认', 'active': transaction['buyerConfirmedAt'] != null},
      {'title': '交易完成', 'active': transaction['status'] == 'completed'},
    ];

    return Row(
      children: steps.asMap().entries.map((entry) {
        final index = entry.key;
        final step = entry.value;
        
        return Expanded(
          child: Row(
            children: [
              Expanded(
                child: Column(
                  children: [
                    Container(
                      width: 28.w,
                      height: 28.w,
                      decoration: BoxDecoration(
                        color: step['active'] as bool 
                            ? AppTheme.primaryColor 
                            : AppTheme.background,
                        shape: BoxShape.circle,
                      ),
                      child: Center(
                        child: Icon(
                          step['active'] as bool ? Icons.check : Icons.circle,
                          size: 16.sp,
                          color: step['active'] as bool 
                              ? Colors.white 
                              : AppTheme.textHint,
                        ),
                      ),
                    ),
                    SizedBox(height: 8.h),
                    Text(
                      step['title'] as String,
                      style: TextStyle(
                        fontSize: 10.sp,
                        color: step['active'] as bool 
                            ? AppTheme.primaryColor 
                            : AppTheme.textHint,
                      ),
                    ),
                  ],
                ),
              ),
              // 连接线
              if (index < steps.length - 1)
                Expanded(
                  child: Container(
                    height: 2,
                    color: step['active'] as bool 
                        ? AppTheme.primaryColor 
                        : AppTheme.divider,
                  ),
                ),
            ],
          ),
        );
      }).toList(),
    );
  }

  /// 构建双方信息卡片
  Widget _buildPartiesCard(Map<String, dynamic> transaction) {
    return Container(
      padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12.r),
      ),
      child: Column(
        children: [
          _buildPartyRow('卖家', transaction['seller']),
          Divider(height: 24.h),
          _buildPartyRow('买家', transaction['buyer']),
        ],
      ),
    );
  }

  /// 构建双方信息行
  Widget _buildPartyRow(String label, Map<String, dynamic>? party) {
    if (party == null) return const SizedBox.shrink();
    
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          label,
          style: TextStyle(
            fontSize: 14.sp,
            color: AppTheme.textSecondary,
          ),
        ),
        Row(
          children: [
            CircleAvatar(
              radius: 16.r,
              backgroundColor: AppTheme.background,
              child: Icon(Icons.person, size: 20.sp, color: AppTheme.textSecondary),
            ),
            SizedBox(width: 8.w),
            Text(
              party['nickName'] ?? '未知用户',
              style: TextStyle(fontSize: 14.sp),
            ),
          ],
        ),
      ],
    );
  }

  /// 构建底部操作栏
  Widget _buildBottomBar({
    required BuildContext context,
    required bool canConfirm,
    required String confirmText,
    required bool canCancel,
    required TransactionProvider provider,
  }) {
    return Container(
      padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, -2),
          ),
        ],
      ),
      child: SafeArea(
        child: Row(
          children: [
            if (canCancel)
              Expanded(
                child: OutlinedButton(
                  onPressed: () => _cancelTransaction(provider),
                  child: const Text('取消交易'),
                ),
              ),
            if (canCancel && canConfirm) SizedBox(width: 16.w),
            if (canConfirm)
              Expanded(
                child: ElevatedButton(
                  onPressed: () => _confirmTransaction(provider),
                  child: Text(confirmText),
                ),
              ),
          ],
        ),
      ),
    );
  }

  /// 确认交易
  Future<void> _confirmTransaction(TransactionProvider provider) async {
    final success = await provider.confirmTransaction();
    if (success && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('确认成功')),
      );
    }
  }

  /// 取消交易
  Future<void> _cancelTransaction(TransactionProvider provider) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认取消'),
        content: const Text('确定要取消此交易吗？'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('确定'),
          ),
        ],
      ),
    );

    if (confirmed == true) {
      final success = await provider.cancelTransaction();
      if (success && mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('交易已取消')),
        );
      }
    }
  }

  /// 打开AI聊天
  void _openAiChat(BuildContext context) {
    context.push('/ai-chat?transactionId=${widget.transactionId}');
  }
}
