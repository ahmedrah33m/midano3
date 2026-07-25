import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';
import '../../../../core/models/models.dart';

/// Job Detail Screen — تفاصيل الوظيفة
class JobDetailScreen extends ConsumerWidget {
  final String jobId;

  const JobDetailScreen({super.key, required this.jobId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final jobAsync = ref.watch(jobDetailProvider(jobId));

    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            MidanIconButton(icon: LucideIcons.chevronLeft, onTap: () => context.pop()),
            const Text('Job Details', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            MidanIconButton(icon: LucideIcons.bookmark, onTap: () {}),
          ],
        ),
      ),
      body: jobAsync.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (err, _) => Center(child: Text('Error: $err')),
        data: (job) => Stack(
          children: [
            SingleChildScrollView(
              padding: const EdgeInsets.all(16).copyWith(bottom: 80),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Header card
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Theme.of(context).colorScheme.surface,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.4)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 56,
                              height: 56,
                              decoration: BoxDecoration(
                                gradient: MidanColors.primaryGradient,
                                borderRadius: BorderRadius.circular(16),
                              ),
                              child: const Icon(Icons.business, color: Colors.white, size: 24),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(job.title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                                  Text(job.company?['name'] ?? '', style: TextStyle(fontSize: 12, color: Theme.of(context).hintColor)),
                                ],
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),
                        // Quick info
                        Row(
                          children: [
                            _InfoChip(icon: Icons.location_on, label: job.location),
                            const SizedBox(width: 12),
                            _InfoChip(icon: Icons.work, label: job.type),
                          ],
                        ),
                        const SizedBox(height: 8),
                        Row(
                          children: [
                            _InfoChip(icon: Icons.attach_money, label: job.salary ?? 'N/A', color: MidanColors.success),
                            const SizedBox(width: 12),
                            _InfoChip(icon: Icons.people, label: '${job.applicantCount} applicants'),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  // Description
                  const Text('Description', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Text(job.description, style: TextStyle(fontSize: 13, color: Theme.of(context).hintColor, height: 1.5)),
                  const SizedBox(height: 16),
                  // Skills
                  const Text('Required Skills', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: job.skills.map((skill) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: MidanColors.secondary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(skill, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: MidanColors.secondary)),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 16),
                  // Requirements
                  if (job.requirements.isNotEmpty) ...[
                    const Text('Requirements', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    ...job.requirements.map((req) => Padding(
                      padding: const EdgeInsets.only(bottom: 6),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Icon(Icons.check_circle, size: 16, color: MidanColors.success),
                          const SizedBox(width: 8),
                          Expanded(child: Text(req, style: const TextStyle(fontSize: 12))),
                        ],
                      ),
                    )),
                  ],
                ],
              ),
            ),
            // Apply button
            Positioned(
              bottom: 0,
              left: 0,
              right: 0,
              child: Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.surface,
                  border: Border(top: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.4))),
                ),
                child: SafeArea(
                  child: PrimaryButton(
                    label: 'Apply Now',
                    fullWidth: true,
                    icon: Icons.send,
                    onPressed: () => _showApplyDialog(context, ref, job),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _showApplyDialog(BuildContext context, WidgetRef ref, Job job) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Apply for Job'),
        content: Text('Do you want to apply for "${job.title}" at ${job.company?['name']}?'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          ElevatedButton(
            onPressed: () async {
              Navigator.pop(ctx);
              try {
                await ref.read(jobServiceProvider).applyToJob(job.id);
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Application submitted successfully!'), backgroundColor: MidanColors.success),
                  );
                }
              } catch (e) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Error: $e'), backgroundColor: MidanColors.error),
                  );
                }
              }
            },
            style: ElevatedButton.styleFrom(backgroundColor: MidanColors.primary),
            child: const Text('Apply', style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
    );
  }
}

class _InfoChip extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color? color;

  const _InfoChip({required this.icon, required this.label, this.color});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 14, color: color ?? Theme.of(context).hintColor),
        const SizedBox(width: 4),
        Text(label, style: TextStyle(fontSize: 11, color: color ?? Theme.of(context).hintColor, fontWeight: FontWeight.w500)),
      ],
    );
  }
}

// Provider for job detail
final jobDetailProvider = FutureProvider.family<Job, String>((ref, jobId) async {
  final service = ref.read(jobServiceProvider);
  return service.getJob(jobId);
});
