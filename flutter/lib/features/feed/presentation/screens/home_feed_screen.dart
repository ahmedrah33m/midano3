import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/models/models.dart' as models;
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';

typedef Post = models.Post;

/// Home Feed Screen
class HomeFeedScreen extends ConsumerWidget {
  const HomeFeedScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final feedState = ref.watch(feedProvider);
    final authState = ref.watch(authProvider);

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Container(
                  width: 32,
                  height: 32,
                  decoration: BoxDecoration(
                    gradient: MidanColors.primaryGradient,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: const Center(
                    child: Text(
                      'M',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Midan',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    Text(
                      'منصة ميدان',
                      style: TextStyle(
                        fontSize: 9,
                        color: Theme.of(context).hintColor,
                      ),
                    ),
                  ],
                ),
              ],
            ),
            Row(
              children: [
                MidanIconButton(
                  icon: LucideIcons.search,
                  onTap: () {},
                ),
                const SizedBox(width: 8),
                MidanIconButton(
                  icon: LucideIcons.bell,
                  badge: 5,
                  onTap: () => context.go('/notifications'),
                ),
                const SizedBox(width: 8),
                MidanIconButton(
                  icon: LucideIcons.messageSquare,
                  badge: 2,
                  onTap: () {},
                ),
              ],
            ),
          ],
        ),
      ),
      body: RefreshIndicator(
        onRefresh: () => ref.read(feedProvider.notifier).refresh(),
        child: feedState.isLoading && feedState.posts.isEmpty
            ? _buildLoadingState(context)
            : feedState.error != null
                ? _buildErrorState(context, ref, feedState.error!)
                : CustomScrollView(
                    slivers: [
                      // Stories
                      SliverToBoxAdapter(
                        child: _buildStories(context),
                      ),
                      // Categories
                      SliverToBoxAdapter(
                        child: _buildCategories(context, ref, feedState.activeCategory),
                      ),
                      // Feed
                      SliverList(
                        delegate: SliverChildBuilderDelegate(
                          (context, index) {
                            if (index == feedState.posts.length) {
                              // Load more trigger
                              WidgetsBinding.instance.addPostFrameCallback((_) {
                                ref.read(feedProvider.notifier).loadMore();
                              });
                              return const Padding(
                                padding: EdgeInsets.all(16),
                                child: Center(
                                  child: SizedBox(
                                    width: 24,
                                    height: 24,
                                    child: CircularProgressIndicator(strokeWidth: 2),
                                  ),
                                ),
                              );
                            }
                            return FeedCard(
                              post: feedState.posts[index],
                              onLike: () => ref
                                  .read(feedProvider.notifier)
                                  .toggleLike(feedState.posts[index].id),
                              onSave: () => ref
                                  .read(feedProvider.notifier)
                                  .toggleSave(feedState.posts[index].id),
                              onTap: () => context.push(
                                '/post/${feedState.posts[index].id}',
                              ),
                            );
                          },
                          childCount: feedState.posts.length + 1,
                        ),
                      ),
                    ],
                  ),
      ),
    );
  }

  Widget _buildStories(BuildContext context) {
    final stories = [
      {'label': 'Oil', 'emoji': '🛢️'},
      {'label': 'Markets', 'emoji': '📈'},
      {'label': 'Banking', 'emoji': '🏦'},
      {'label': 'Trade', 'emoji': '💼'},
      {'label': 'Tech', 'emoji': '💡'},
    ];

    return SizedBox(
      height: 90,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        itemCount: stories.length + 1,
        itemBuilder: (context, index) {
          if (index == 0) {
            return Padding(
              padding: const EdgeInsets.only(right: 12),
              child: Column(
                children: [
                  Container(
                    width: 56,
                    height: 56,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: MidanColors.primary,
                        width: 2,
                        strokeAlign: BorderSide.strokeAlignOutside,
                      ),
                    ),
                    child: const Icon(
                      Icons.add,
                      color: MidanColors.primary,
                      size: 24,
                    ),
                  ),
                  const SizedBox(height: 4),
                  const Text('My Story', style: TextStyle(fontSize: 9)),
                ],
              ),
            );
          }
          final story = stories[index - 1];
          return Padding(
            padding: const EdgeInsets.only(right: 12),
            child: Column(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: MidanColors.primaryGradient,
                  ),
                  child: Center(
                    child: Text(
                      story['emoji']!,
                      style: const TextStyle(fontSize: 20),
                    ),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  story['label']!,
                  style: const TextStyle(fontSize: 9),
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _buildCategories(BuildContext context, WidgetRef ref, String active) {
    final categories = [
      {'id': 'all', 'label': 'All'},
      {'id': 'Economy', 'label': 'News'},
      {'id': 'JOB', 'label': 'Jobs'},
      {'id': 'Investment', 'label': 'Investment'},
      {'id': 'Oil & Energy', 'label': 'Oil'},
      {'id': 'Markets', 'label': 'Markets'},
    ];

    return SizedBox(
      height: 44,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 16),
        itemCount: categories.length,
        itemBuilder: (context, index) {
          final cat = categories[index];
          final isActive = active == cat['id'];
          return Padding(
            padding: const EdgeInsets.only(right: 8),
            child: GestureDetector(
              onTap: () =>
                  ref.read(feedProvider.notifier).setCategory(cat['id']!),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                decoration: BoxDecoration(
                  gradient: isActive ? MidanColors.primaryGradient : null,
                  color: isActive ? null : Theme.of(context).colorScheme.surface.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: Center(
                  child: Text(
                    cat['label']!,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: isActive ? Colors.white : Theme.of(context).hintColor,
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _buildLoadingState(BuildContext context) {
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: 3,
      itemBuilder: (context, index) => Container(
        margin: const EdgeInsets.only(bottom: 16),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(24),
        ),
        child: Column(
          children: [
            Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: Colors.grey[300],
                    shape: BoxShape.circle,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: 120,
                        height: 12,
                        decoration: BoxDecoration(
                          color: Colors.grey[300],
                          borderRadius: BorderRadius.circular(6),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Container(
                        width: 80,
                        height: 10,
                        decoration: BoxDecoration(
                          color: Colors.grey[200],
                          borderRadius: BorderRadius.circular(5),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Container(
              width: double.infinity,
              height: 180,
              decoration: BoxDecoration(
                color: Colors.grey[200],
                borderRadius: BorderRadius.circular(16),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildErrorState(BuildContext context, WidgetRef ref, String error) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.error_outline, size: 64, color: MidanColors.error),
            const SizedBox(height: 16),
            const Text(
              'Something went wrong',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text(
              error,
              style: const TextStyle(fontSize: 12, color: Colors.grey),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 16),
            PrimaryButton(
              label: 'Retry',
              onPressed: () => ref.read(feedProvider.notifier).loadInitial(),
            ),
          ],
        ),
      ),
    );
  }
}

/// Feed Card Widget
class FeedCard extends StatelessWidget {
  final Post post;
  final VoidCallback? onLike;
  final VoidCallback? onSave;
  final VoidCallback? onTap;

  const FeedCard({
    super.key,
    required this.post,
    this.onLike,
    this.onSave,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(24),
          border: Border.all(
            color: Theme.of(context).dividerColor.withOpacity(0.4),
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.all(12),
              child: Row(
                children: [
                  if (post.author != null)
                    MidanAvatar(
                      imageUrl: post.author!.avatarUrl,
                      name: post.author!.fullName,
                      size: 40,
                      verified: post.author!.verified,
                    ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          post.author?.fullName ?? '',
                          style: const TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        Text(
                          '${post.author?.title ?? ''} · ${post.timeAgo}',
                          style: TextStyle(
                            fontSize: 10,
                            color: Theme.of(context).hintColor,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Icon(
                    Icons.more_horiz,
                    size: 16,
                    color: Theme.of(context).hintColor,
                  ),
                ],
              ),
            ),
            // Category badge
            if (post.category != null)
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 12),
                child: MidanTag(label: post.category!, color: TagColor.primary),
              ),
            // Content
            Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    post.title,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  if (post.summary != null) ...[
                    const SizedBox(height: 6),
                    Text(
                      post.summary!,
                      style: TextStyle(
                        fontSize: 11,
                        color: Theme.of(context).hintColor,
                      ),
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ],
              ),
            ),
            // Image
            if (post.imageUrl != null)
              ClipRRect(
                child: CachedNetworkImage(
                  imageUrl: post.imageUrl!,
                  height: 180,
                  width: double.infinity,
                  fit: BoxFit.cover,
                  placeholder: (_, __) => Container(
                    color: Colors.grey[200],
                    height: 180,
                  ),
                ),
              ),
            // Stats
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Row(
                children: [
                  Icon(Icons.remove_red_eye, size: 12, color: Theme.of(context).hintColor),
                  const SizedBox(width: 4),
                  Text(
                    '${post.viewCount}',
                    style: TextStyle(
                      fontSize: 10,
                      color: Theme.of(context).hintColor,
                    ),
                  ),
                  const Spacer(),
                  Text(
                    post.timeAgo,
                    style: TextStyle(
                      fontSize: 10,
                      color: Theme.of(context).hintColor,
                    ),
                  ),
                ],
              ),
            ),
            // Actions
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: [
                  _ActionButton(
                    icon: post.liked ? Icons.favorite : Icons.favorite_border,
                    label: _formatCount(post.likeCount),
                    color: post.liked ? MidanColors.error : null,
                    onTap: onLike,
                  ),
                  _ActionButton(
                    icon: Icons.chat_bubble_outline,
                    label: _formatCount(post.commentCount),
                    onTap: onTap,
                  ),
                  _ActionButton(
                    icon: Icons.share_outlined,
                    onTap: () {},
                  ),
                  _ActionButton(
                    icon: post.saved ? Icons.bookmark : Icons.bookmark_border,
                    color: post.saved ? MidanColors.primary : null,
                    onTap: onSave,
                  ),
                ],
              ),
            ),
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

class _ActionButton extends StatelessWidget {
  final IconData icon;
  final String? label;
  final Color? color;
  final VoidCallback? onTap;

  const _ActionButton({
    required this.icon,
    this.label,
    this.color,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 16,
              color: color ?? Theme.of(context).hintColor,
            ),
            if (label != null) ...[
              const SizedBox(width: 6),
              Text(
                label!,
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: color ?? Theme.of(context).hintColor,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
