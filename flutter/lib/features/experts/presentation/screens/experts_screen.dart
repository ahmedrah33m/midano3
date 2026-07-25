import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/providers/providers.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';

/// Experts Screen — قائمة الخبراء
class ExpertsScreen extends ConsumerStatefulWidget {
  const ExpertsScreen({super.key});

  @override
  ConsumerState<ExpertsScreen> createState() => _ExpertsScreenState();
}

class _ExpertsScreenState extends ConsumerState<ExpertsScreen> {
  List<Map<String, dynamic>> experts = [];
  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadExperts();
  }

  Future<void> _loadExperts() async {
    try {
      final result = await ref.read(expertServiceProvider).getExperts();
      setState(() {
        experts = result;
        isLoading = false;
      });
    } catch (e) {
      setState(() => isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            MidanIconButton(icon: LucideIcons.chevronLeft, onTap: () => context.go('/home')),
            const Text('Experts', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            MidanIconButton(icon: LucideIcons.search, onTap: () {}),
          ],
        ),
      ),
      body: RefreshIndicator(
        onRefresh: _loadExperts,
        child: isLoading
            ? const Center(child: CircularProgressIndicator())
            : experts.isEmpty
                ? _buildEmpty()
                : ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: experts.length,
                    itemBuilder: (context, index) {
                      final expert = experts[index];
                      return _ExpertCard(expert: expert);
                    },
                  ),
      ),
    );
  }

  Widget _buildEmpty() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.person_outline, size: 64, color: Colors.grey),
          const SizedBox(height: 16),
          const Text('No experts available', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 16),
          PrimaryButton(label: 'Refresh', onPressed: _loadExperts),
        ],
      ),
    );
  }
}

class _ExpertCard extends StatelessWidget {
  final Map<String, dynamic> expert;

  const _ExpertCard({required this.expert});

  @override
  Widget build(BuildContext context) {
    final name = expert['name'] ?? expert['user']?['name'] ?? 'Expert';
    final specialty = expert['specialty'] ?? '';
    final rating = (expert['rating'] ?? 0).toDouble();
    final hourlyRate = (expert['hourlyRate'] ?? 0).toDouble();
    final yearsExp = expert['yearsExperience'] ?? 0;
    final avatarUrl = expert['avatarUrl'] ?? expert['user']?['avatarUrl'];
    final verified = expert['verified'] ?? false;

    return Container(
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
              MidanAvatar(imageUrl: avatarUrl, name: name, size: 48, verified: verified, ring: true),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
                    Text(specialty, style: const TextStyle(fontSize: 11, color: MidanColors.primary, fontWeight: FontWeight.w500)),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.star, size: 14, color: Colors.amber),
                      const SizedBox(width: 2),
                      Text(rating.toStringAsFixed(1), style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                    ],
                  ),
                  Text('\$${hourlyRate.toStringAsFixed(0)}/hr', style: const TextStyle(fontSize: 11, color: MidanColors.success, fontWeight: FontWeight.w600)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              Icon(Icons.work_history, size: 12, color: Theme.of(context).hintColor),
              const SizedBox(width: 4),
              Text('$yearsExp years experience', style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor)),
              const Spacer(),
              PrimaryButton(
                label: 'Book',
                size: 'sm',
                icon: Icons.calendar_today,
                onPressed: () {},
              ),
            ],
          ),
        ],
      ),
    );
  }
}
