import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/navigation/app_router.dart';
import 'core/providers/providers.dart';
import 'core/theme/midan_theme.dart';

/// Root Midan Application Widget
class MidanApp extends ConsumerWidget {
  const MidanApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeProvider.notifier).toMaterialThemeMode();
    final locale = ref.watch(localeProvider);
    final router = ref.watch(goRouterProvider);

    return MaterialApp.router(
      title: 'Midan',
      debugShowCheckedModeBanner: false,
      theme: MidanTheme.light,
      darkTheme: MidanTheme.dark,
      themeMode: themeMode,
      locale: locale,
      supportedLocales: const [Locale('en'), Locale('ar')],
      routerConfig: router,
    );
  }
}
