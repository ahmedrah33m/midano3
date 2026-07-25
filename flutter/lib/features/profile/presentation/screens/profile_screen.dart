import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';

/// Profile Screen
class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authProvider);
    final user = authState.user;

    if (user == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Profile', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            Row(
              children: [
                MidanIconButton(icon: LucideIcons.share2, onTap: () {}),
                const SizedBox(width: 8),
                MidanIconButton(
                  icon: LucideIcons.settings,
                  onTap: () {},
                ),
              ],
            ),
          ],
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Cover
            Container(
              height: 128,
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [MidanColors.secondary, MidanColors.primary, MidanColors.primaryDark],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
              ),
            ),
            // Profile info
            Transform.translate(
              offset: const Offset(0, -48),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        MidanAvatar(
                          imageUrl: user.avatarUrl,
                          name: user.fullName,
                          size: 88,
                          verified: user.verified,
                          ring: true,
                        ),
                        PrimaryButton(
                          label: 'Edit Profile',
                          size: 'sm',
                          onPressed: () {},
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            user.fullName,
                            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            user.title ?? '',
                            style: const TextStyle(fontSize: 12, color: MidanColors.primary),
                          ),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              Icon(Icons.business, size: 12, color: Theme.of(context).hintColor),
                              const SizedBox(width: 4),
                              Text(
                                '${user.company ?? ''} · ${user.location ?? ''}',
                                style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 16),
                    // Stats
                    Row(
                      children: [
                        _buildStat(context, 'Followers', _formatCount(user.followerCount)),
                        const SizedBox(width: 12),
                        _buildStat(context, 'Following', _formatCount(user.followingCount)),
                        const SizedBox(width: 12),
                        _buildStat(context, 'Posts', user.postCount.toString()),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        Expanded(child: PrimaryButton(label: 'Follow', fullWidth: true)),
                        const SizedBox(width: 8),
                        Expanded(
                          child: OutlinedButton(
                            onPressed: () {},
                            style: OutlinedButton.styleFrom(
                              padding: const EdgeInsets.symmetric(vertical: 14),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                            ),
                            child: const Text('Message'),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 20),
                    Align(alignment: Alignment.centerLeft, child: SectionHeader(title: 'About')),
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        user.bio ?? 'No bio available',
                        style: TextStyle(fontSize: 12, color: Theme.of(context).hintColor, height: 1.5),
                      ),
                    ),
                    const SizedBox(height: 20),
                    if (user.skills != null && user.skills!.isNotEmpty) ...[
                      Align(alignment: Alignment.centerLeft, child: SectionHeader(title: 'Skills')),
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          children: user.skills!.map((skill) {
                            return Container(
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                              decoration: BoxDecoration(
                                color: MidanColors.secondary.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(999),
                              ),
                              child: Text(
                                skill,
                                style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: MidanColors.secondary),
                              ),
                            );
                          }).toList(),
                        ),
                      ),
                    ],
                    const SizedBox(height: 32),
                    // Logout
                    OutlinedButton.icon(
                      onPressed: () async {
                        await ref.read(authProvider.notifier).logout();
                        if (context.mounted) context.go('/welcome');
                      },
                      icon: const Icon(Icons.logout, color: MidanColors.error),
                      label: const Text('Logout', style: TextStyle(color: MidanColors.error)),
                      style: OutlinedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 24),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                        side: BorderSide(color: MidanColors.error.withOpacity(0.3)),
                      ),
                    ),
                    const SizedBox(height: 32),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStat(BuildContext context, String label, String value) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.4)),
        ),
        child: Column(
          children: [
            Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
            const SizedBox(height: 2),
            Text(label, style: TextStyle(fontSize: 9, color: Theme.of(context).hintColor)),
          ],
        ),
      ),
    );
  }

  String _formatCount(int count) {
    if (count >= 1000000) return '${(count / 1000000).toStringAsFixed(1)}M';
    if (count >= 1000) return '${(count / 1000).toStringAsFixed(1)}K';
    return count.toString();
  }
}
