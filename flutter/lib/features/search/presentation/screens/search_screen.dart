import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../../core/theme/midan_colors.dart';
import '../../../../core/widgets/midan_widgets.dart';
import '../../../../core/widgets/layout_widgets.dart';

/// Search Screen — البحث
class SearchScreen extends ConsumerStatefulWidget {
  const SearchScreen({super.key});

  @override
  ConsumerState<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends ConsumerState<SearchScreen> {
  final _searchController = TextEditingController();
  final List<String> _trendingTags = ['#IraqiDinar', '#BasraOil', '#CBI_Policy', '#ISX_Index', '#IraqTech'];
  final List<String> _recentSearches = ['Financial Analyst', 'Iraqi Dinar', 'Oil Prices', 'Investment Opportunities'];

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: GlassHeader(
        child: Row(
          children: [
            MidanIconButton(icon: LucideIcons.chevronLeft, onTap: () => context.go('/home')),
            const SizedBox(width: 8),
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12),
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.surface.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: TextField(
                  controller: _searchController,
                  autofocus: true,
                  decoration: const InputDecoration(
                    hintText: 'Search Midan...',
                    border: InputBorder.none,
                    prefixIcon: Icon(Icons.search, size: 18),
                    contentPadding: EdgeInsets.symmetric(vertical: 10),
                  ),
                  onSubmitted: (value) {
                    if (value.isNotEmpty) _performSearch(value);
                  },
                ),
              ),
            ),
          ],
        ),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Trending
          const Text('Trending Now', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: _trendingTags.map((tag) {
              return GestureDetector(
                onTap: () => _performSearch(tag),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  decoration: BoxDecoration(
                    color: MidanColors.primary.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(tag, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MidanColors.primary)),
                ),
              );
            }).toList(),
          ),
          const SizedBox(height: 24),
          // Recent
          const Text('Recent Searches', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          ..._recentSearches.map((search) {
            return ListTile(
              leading: const Icon(Icons.history, size: 18, color: Colors.grey),
              title: Text(search, style: const TextStyle(fontSize: 13)),
              trailing: const Icon(Icons.north_west, size: 14, color: Colors.grey),
              contentPadding: const EdgeInsets.symmetric(vertical: 2),
              onTap: () => _performSearch(search),
            );
          }),
        ],
      ),
    );
  }

  void _performSearch(String query) {
    // Navigate to search results (or show inline results)
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Searching: "$query"'), duration: const Duration(seconds: 1)),
    );
    // TODO: Implement actual search with API
    // ref.read(searchServiceProvider).search(query)
  }
}
