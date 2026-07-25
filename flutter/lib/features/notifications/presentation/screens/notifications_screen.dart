import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';
import '../../../../core/models/models.dart' as models;

typedef AppNotification = models.Notification;

/// Notifications Screen — الإشعارات
class NotificationsScreen extends ConsumerWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final notifState = ref.watch(notificationsProvider);

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            MidanIconButton(icon: LucideIcons.chevronLeft, onTap: () => context.go('/home')),
            const Text('Notifications', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            TextButton(
              onPressed: () => ref.read(notificationsProvider.notifier).markAllRead(),
              child: const Text('Mark all read', style: TextStyle(fontSize: 11, color: MidanColors.primary)),
            ),
          ],
        ),
      ),
      body: notifState.isLoading && notifState.notifications.isEmpty
          ? const Center(child: CircularProgressIndicator())
          : notifState.notifications.isEmpty
              ? _buildEmpty(context)
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: notifState.notifications.length,
                  itemBuilder: (context, index) {
                    final notif = notifState.notifications[index];
                    return _NotificationItem(notification: notif);
                  },
                ),
    );
  }

  Widget _buildEmpty(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.notifications_none, size: 64, color: Colors.grey),
          const SizedBox(height: 16),
          const Text('No notifications', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          const Text('You\'re all caught up!', style: TextStyle(fontSize: 12, color: Colors.grey)),
        ],
      ),
    );
  }
}

class _NotificationItem extends StatelessWidget {
  final AppNotification notification;

  const _NotificationItem({required this.notification});

  IconData get _icon {
    switch (notification.type) {
      case 'JOB_MATCH':
        return Icons.work;
      case 'COMMENT':
        return Icons.comment;
      case 'LIKE':
        return Icons.favorite;
      case 'MENTION':
        return Icons.alternate_email;
      case 'MESSAGE':
        return Icons.message;
      case 'FOLLOW':
        return Icons.person_add;
      default:
        return Icons.notifications;
    }
  }

  Color get _color {
    switch (notification.type) {
      case 'JOB_MATCH':
        return MidanColors.secondary;
      case 'COMMENT':
        return MidanColors.accent;
      case 'LIKE':
        return MidanColors.error;
      case 'MENTION':
        return Colors.purple;
      case 'MESSAGE':
        return MidanColors.success;
      case 'FOLLOW':
        return MidanColors.accent;
      default:
        return MidanColors.warning;
    }
  }

  String _getTimeAgo(DateTime date) {
    final now = DateTime.now();
    final diff = now.difference(date);
    if (diff.inMinutes < 1) return 'just now';
    if (diff.inMinutes < 60) return '${diff.inMinutes}m ago';
    if (diff.inHours < 24) return '${diff.inHours}h ago';
    return '${diff.inDays}d ago';
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: notification.isRead
            ? Theme.of(context).colorScheme.surface
            : _color.withOpacity(0.05),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: notification.isRead
              ? Theme.of(context).dividerColor.withOpacity(0.3)
              : _color.withOpacity(0.2),
        ),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: _color.withOpacity(0.1),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(_icon, color: _color, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(notification.title, style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: notification.isRead ? Theme.of(context).hintColor : Theme.of(context).colorScheme.onSurface)),
                const SizedBox(height: 2),
                Text(notification.body, style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor), maxLines: 2, overflow: TextOverflow.ellipsis),
                const SizedBox(height: 4),
                Text(_getTimeAgo(notification.createdAt), style: TextStyle(fontSize: 9, color: Theme.of(context).hintColor)),
              ],
            ),
          ),
          if (!notification.isRead)
            Container(width: 8, height: 8, decoration: BoxDecoration(color: _color, shape: BoxShape.circle)),
        ],
      ),
    );
  }
}
