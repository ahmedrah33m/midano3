import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';
import '../../../../core/models/models.dart';

/// Jobs Feed Screen — قائمة الوظائف
class JobsFeedScreen extends ConsumerWidget {
  const JobsFeedScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final jobsState = ref.watch(jobsProvider);

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            MidanIconButton(icon: LucideIcons.chevronLeft, onTap: () => context.go('/home')),
            const Text('Jobs', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            MidanIconButton(icon: LucideIcons.search, onTap: () {}),
          ],
        ),
      ),
      body: RefreshIndicator(
        onRefresh: () => ref.read(jobsProvider.notifier).loadJobs(),
        child: jobsState.isLoading && jobsState.jobs.isEmpty
            ? _buildLoading(context)
            : jobsState.jobs.isEmpty
                ? _buildEmpty(context)
                : ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: jobsState.jobs.length,
                    itemBuilder: (context, index) {
                      final job = jobsState.jobs[index];
                      return _JobCard(job: job, onTap: () => context.push('/job/${job.id}'));
                    },
                  ),
      ),
    );
  }

  Widget _buildLoading(BuildContext context) {
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: 3,
      itemBuilder: (_, __) => Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Row(
          children: [
            Container(width: 48, height: 48, decoration: BoxDecoration(color: Colors.grey[300], borderRadius: BorderRadius.circular(12))),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(width: 150, height: 12, color: Colors.grey[300]),
                  const SizedBox(height: 8),
                  Container(width: 80, height: 10, color: Colors.grey[200]),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEmpty(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.work_outline, size: 64, color: Colors.grey),
          const SizedBox(height: 16),
          const Text('No jobs available', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          const Text('Check back later', style: TextStyle(fontSize: 12, color: Colors.grey)),
          const SizedBox(height: 16),
          PrimaryButton(label: 'Refresh', onPressed: () {}),
        ],
      ),
    );
  }
}

class _JobCard extends StatelessWidget {
  final Job job;
  final VoidCallback onTap;

  const _JobCard({required this.job, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.4)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    gradient: MidanColors.primaryGradient,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.business, color: Colors.white, size: 20),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(job.title, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold), maxLines: 1, overflow: TextOverflow.ellipsis),
                      const SizedBox(height: 2),
                      Text(job.company?['name'] ?? 'Company', style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor)),
                    ],
                  ),
                ),
                if (job.isRemote)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(color: MidanColors.success.withOpacity(0.1), borderRadius: BorderRadius.circular(999)),
                    child: const Text('Remote', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w600, color: MidanColors.success)),
                  ),
              ],
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Icon(Icons.location_on, size: 12, color: Theme.of(context).hintColor),
                const SizedBox(width: 4),
                Text(job.location, style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor)),
                const SizedBox(width: 16),
                Icon(Icons.attach_money, size: 12, color: MidanColors.success),
                const SizedBox(width: 2),
                Text(job.salary ?? 'N/A', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600)),
                const Spacer(),
                Text(job.timeAgo, style: TextStyle(fontSize: 10, color: Theme.of(context).hintColor)),
              ],
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 4,
              runSpacing: 4,
              children: job.skills.take(3).map((skill) {
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(color: MidanColors.secondary.withOpacity(0.1), borderRadius: BorderRadius.circular(999)),
                  child: Text(skill, style: const TextStyle(fontSize: 9, fontWeight: FontWeight.w500, color: MidanColors.secondary)),
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }
}
