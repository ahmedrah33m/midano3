import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';
import '../../../../core/models/models.dart' as models;

typedef Post = models.Post;
typedef Comment = models.Comment;

/// Post Detail Screen
class PostDetailScreen extends ConsumerStatefulWidget {
  final String postId;

  const PostDetailScreen({super.key, required this.postId});

  @override
  ConsumerState<PostDetailScreen> createState() => _PostDetailScreenState();
}

class _PostDetailScreenState extends ConsumerState<PostDetailScreen> {
  final _commentController = TextEditingController();

  @override
  void dispose() {
    _commentController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final postAsync = ref.watch(postDetailProvider(widget.postId));

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            MidanIconButton(
              icon: LucideIcons.chevronLeft,
              onTap: () => context.pop(),
            ),
            const Text('Post', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            MidanIconButton(
              icon: LucideIcons.bookmark,
              onTap: () {},
            ),
          ],
        ),
      ),
      body: postAsync.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (err, stack) => Center(child: Text('Error: $err')),
        data: (post) => Column(
          children: [
            Expanded(
              child: ListView(
                children: [
                  _buildPost(context, post),
                  _buildComments(context),
                ],
              ),
            ),
            _buildCommentInput(context),
          ],
        ),
      ),
    );
  }

  Widget _buildPost(BuildContext context, Post post) {
    return Container(
      margin: const EdgeInsets.all(16),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.4)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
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
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold),
                    ),
                    Text(
                      '${post.author?.title ?? ''} · ${post.timeAgo}',
                      style: TextStyle(fontSize: 10, color: Theme.of(context).hintColor),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            post.title,
            style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold),
          ),
          if (post.summary != null) ...[
            const SizedBox(height: 6),
            Text(
              post.summary!,
              style: TextStyle(fontSize: 12, color: Theme.of(context).hintColor),
            ),
          ],
          if (post.content != null) ...[
            const SizedBox(height: 12),
            Text(post.content!, style: const TextStyle(fontSize: 13)),
          ],
          if (post.imageUrl != null) ...[
            const SizedBox(height: 12),
            ClipRRect(
              borderRadius: BorderRadius.circular(16),
              child: CachedNetworkImage(
                imageUrl: post.imageUrl!,
                height: 200,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          ],
          const SizedBox(height: 12),
          Row(
            children: [
              Icon(Icons.remove_red_eye, size: 12, color: Theme.of(context).hintColor),
              const SizedBox(width: 4),
              Text(
                '${post.viewCount} views',
                style: TextStyle(fontSize: 10, color: Theme.of(context).hintColor),
              ),
              const Spacer(),
              Text(
                '${post.commentCount} comments · ${post.shareCount} shares',
                style: TextStyle(fontSize: 10, color: Theme.of(context).hintColor),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildComments(BuildContext context) {
    final commentsAsync = ref.watch(postCommentsProvider(widget.postId));

    return commentsAsync.when(
      loading: () => const Padding(
        padding: EdgeInsets.all(16),
        child: Center(child: CircularProgressIndicator(strokeWidth: 2)),
      ),
      error: (err, stack) => Padding(
        padding: const EdgeInsets.all(16),
        child: Text('Error loading comments: $err'),
      ),
      data: (comments) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(title: '${comments.length} Comments'),
            ...comments.map((c) => _buildCommentItem(context, c)),
          ],
        ),
      ),
    );
  }

  Widget _buildCommentItem(BuildContext context, Comment comment) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MidanAvatar(
            imageUrl: comment.author.avatarUrl,
            name: comment.author.fullName,
            size: 32,
            verified: comment.author.verified,
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.surface.withOpacity(0.5),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        comment.author.fullName,
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        comment.content,
                        style: const TextStyle(fontSize: 12),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Row(
                  children: [
                    Text(
                      _getTimeAgo(comment.createdAt),
                      style: TextStyle(fontSize: 9, color: Theme.of(context).hintColor),
                    ),
                    const SizedBox(width: 12),
                    GestureDetector(
                      child: const Text(
                        'Like',
                        style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold),
                      ),
                    ),
                    const SizedBox(width: 12),
                    GestureDetector(
                      child: const Text(
                        'Reply',
                        style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCommentInput(BuildContext context) {
    final authState = ref.watch(authProvider);

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface,
        border: Border(
          top: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.4)),
        ),
      ),
      child: SafeArea(
        child: Row(
          children: [
            if (authState.user != null)
              MidanAvatar(
                imageUrl: authState.user!.avatarUrl,
                name: authState.user!.fullName,
                size: 32,
              ),
            const SizedBox(width: 8),
            Expanded(
              child: TextField(
                controller: _commentController,
                decoration: InputDecoration(
                  hintText: 'Add a comment...',
                  hintStyle: TextStyle(fontSize: 12, color: Theme.of(context).hintColor),
                  contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                ),
              ),
            ),
            const SizedBox(width: 8),
            GestureDetector(
              onTap: () async {
                if (_commentController.text.trim().isNotEmpty) {
                  await ref.read(postServiceProvider).addComment(
                    widget.postId,
                    _commentController.text,
                  );
                  _commentController.clear();
                  ref.invalidate(postCommentsProvider(widget.postId));
                }
              },
              child: Container(
                width: 36,
                height: 36,
                decoration: const BoxDecoration(
                  gradient: MidanColors.primaryGradient,
                  shape: BoxShape.circle,
                ),
                child: const Icon(Icons.send, color: Colors.white, size: 16),
              ),
            ),
          ],
        ),
      ),
    );
  }

  String _getTimeAgo(DateTime date) {
    final now = DateTime.now();
    final diff = now.difference(date);
    if (diff.inMinutes < 1) return 'just now';
    if (diff.inMinutes < 60) return '${diff.inMinutes}m ago';
    if (diff.inHours < 24) return '${diff.inHours}h ago';
    return '${diff.inDays}d ago';
  }
}

// Future providers for post detail and comments
final postDetailProvider = FutureProvider.family<models.Post, String>((ref, postId) async {
  final service = ref.read(postServiceProvider);
  return service.getPost(postId);
});

final postCommentsProvider = FutureProvider.family<List<models.Comment>, String>((ref, postId) async {
  final service = ref.read(postServiceProvider);
  return service.getComments(postId);
});
