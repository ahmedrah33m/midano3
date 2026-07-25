# Midan → Flutter Implementation Guide

> Complete mapping from the Midan React/Next.js design system to production-ready Flutter code.

---

## 1. Project Setup

### pubspec.yaml

```yaml
name: midan
description: Midan — Iraqi Economic & Professional Platform
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.4.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter
  
  # State management
  flutter_riverpod: ^2.5.1
  
  # Routing
  go_router: ^14.2.0
  
  # Networking
  dio: ^5.5.0+1
  
  # Storage
  shared_preferences: ^2.2.3
  hive: ^2.2.3
  hive_flutter: ^1.1.0
  
  # UI
  google_fonts: ^6.2.1
  flutter_svg: ^2.0.10+1
  cached_network_image: ^3.3.1
  shimmer: ^3.0.0
  fl_chart: ^0.68.0
  glassmorphism: ^3.0.0
  pinput: ^5.0.0
  
  # Icons
  lucide_icons: ^0.455.0
  
  # Utils
  intl: ^0.19.0
  url_launcher: ^6.3.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0
  build_runner: ^2.4.11
  hive_generator: ^2.0.1

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/icons/
```

---

## 2. Theme Implementation

### lib/theme/colors.dart

```dart
import 'package:flutter/material.dart';

class MidanColors {
  // Brand
  static const primary = Color(0xFFC1121F);
  static const primaryDark = Color(0xFF8D0B16);
  static const secondary = Color(0xFF003049);
  static const accent = Color(0xFF669BBC);
  
  // Status
  static const success = Color(0xFF16A34A);
  static const warning = Color(0xFFF59E0B);
  static const error = Color(0xFFDC2626);
  
  // Light surfaces
  static const backgroundLight = Color(0xFFF8FAFC);
  static const cardLight = Color(0xFFFFFFFF);
  static const foregroundLight = Color(0xFF111827);
  static const mutedForegroundLight = Color(0xFF6B7280);
  static const borderLight = Color(0xFFE5E7EB);
  static const mutedLight = Color(0xFFF1F5F9);
  
  // Dark surfaces
  static const backgroundDark = Color(0xFF0F172A);
  static const cardDark = Color(0xFF1E293B);
  static const foregroundDark = Color(0xFFF8FAFC);
  static const mutedForegroundDark = Color(0xFF94A3B8);
  static const borderDark = Color(0xFF334155);
  static const mutedDark = Color(0xFF334155);
  
  // Dark mode primary (brighter for contrast)
  static const primaryDarkMode = Color(0xFFEF4444);
}
```

### lib/theme/spacing.dart

```dart
class MidanSpacing {
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double xxxl = 32;
  static const double hero = 48;
}

class MidanRadius {
  static const double sm = 12;
  static const double md = 14;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double full = 9999;
}
```

### lib/theme/theme.dart

```dart
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'colors.dart';
import 'spacing.dart';

class MidanTheme {
  static ThemeData get light => ThemeData(
    useMaterial3: true,
    brightness: Brightness.light,
    colorScheme: ColorScheme.light(
      primary: MidanColors.primary,
      onPrimary: Colors.white,
      secondary: MidanColors.secondary,
      onSecondary: Colors.white,
      surface: MidanColors.cardLight,
      onSurface: MidanColors.foregroundLight,
      error: MidanColors.error,
      background: MidanColors.backgroundLight,
    ),
    scaffoldBackgroundColor: MidanColors.backgroundLight,
    textTheme: GoogleFonts.interTextTheme().copyWith(
      displayLarge: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.w700),
      headlineLarge: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w700),
      titleLarge: GoogleFonts.inter(fontSize: 18, fontWeight: FontWeight.w700),
      titleMedium: GoogleFonts.inter(fontSize: 14, fontWeight: FontWeight.w700),
      bodyMedium: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w500),
      labelSmall: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w600),
    ),
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      centerTitle: true,
      titleTextStyle: GoogleFonts.inter(
        fontSize: 16,
        fontWeight: FontWeight.w700,
        color: MidanColors.foregroundLight,
      ),
    ),
    cardTheme: CardTheme(
      color: MidanColors.cardLight,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(MidanRadius.lg),
      ),
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: MidanColors.primary,
        foregroundColor: Colors.white,
        elevation: 0,
        padding: EdgeInsets.symmetric(vertical: 14, horizontal: 24),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(MidanRadius.lg),
        ),
        textStyle: GoogleFonts.inter(
          fontSize: 14,
          fontWeight: FontWeight.w600,
        ),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: MidanColors.mutedLight,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(MidanRadius.lg),
        borderSide: BorderSide.none,
      ),
      contentPadding: EdgeInsets.symmetric(horizontal: 16, vertical: 14),
    ),
  );
  
  static ThemeData get dark => light.copyWith(
    brightness: Brightness.dark,
    colorScheme: ColorScheme.dark(
      primary: MidanColors.primaryDarkMode,
      onPrimary: Colors.white,
      secondary: MidanColors.accent,
      onSecondary: Colors.white,
      surface: MidanColors.cardDark,
      onSurface: MidanColors.foregroundDark,
      error: MidanColors.error,
      background: MidanColors.backgroundDark,
    ),
    scaffoldBackgroundColor: MidanColors.backgroundDark,
  );
}
```

---

## 3. Reusable Widgets

### lib/widgets/midan_avatar.dart

```dart
import 'package:flutter/material.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';

class MidanAvatar extends StatelessWidget {
  final String? imageUrl;
  final String name;
  final double size;
  final bool verified;
  final bool ring;
  
  const MidanAvatar({
    super.key,
    this.imageUrl,
    required this.name,
    this.size = 40,
    this.verified = false,
    this.ring = false,
  });
  
  String get _initials {
    final parts = name.split(' ');
    return parts.take(2).map((p) => p.isNotEmpty ? p[0] : '').join();
  }
  
  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: ring ? BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(color: MidanColors.primary, width: 2),
      ) : null,
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          CircleAvatar(
            radius: size / 2,
            backgroundColor: MidanColors.secondary,
            backgroundImage: imageUrl != null ? CachedNetworkImageProvider(imageUrl!) : null,
            child: imageUrl == null ? Text(
              _initials,
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w600,
                fontSize: size * 0.35,
              ),
            ) : null,
          ),
          if (verified)
            Positioned(
              bottom: -2,
              right: -2,
              child: Container(
                padding: EdgeInsets.all(2),
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.background,
                  shape: BoxShape.circle,
                ),
                child: Icon(
                  LucideIcons.badgeCheck,
                  size: size * 0.4,
                  color: MidanColors.secondary,
                ),
              ),
            ),
        ],
      ),
    );
  }
}
```

### lib/widgets/glass_header.dart

```dart
import 'dart:ui';
import 'package:flutter/material.dart';

class GlassHeader extends StatelessWidget implements PreferredSizeWidget {
  final Widget child;
  
  const GlassHeader({super.key, required this.child});
  
  @override
  Widget build(BuildContext context) {
    return ClipRect(
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
        child: Container(
          decoration: BoxDecoration(
            color: Theme.of(context).colorScheme.surface.withOpacity(0.7),
            border: Border(
              bottom: BorderSide(
                color: Theme.of(context).dividerColor.withOpacity(0.5),
              ),
            ),
          ),
          padding: EdgeInsets.all(12),
          child: child,
        ),
      ),
    );
  }
  
  @override
  Size get preferredSize => Size.fromHeight(60);
}
```

### lib/widgets/bottom_nav.dart

```dart
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../theme/colors.dart';

class MidanBottomNav extends StatelessWidget {
  final int activeIndex;
  
  const MidanBottomNav({super.key, this.activeIndex = 0});
  
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface.withOpacity(0.9),
        border: Border(
          top: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.5)),
        ),
      ),
      child: SafeArea(
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 8, vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _NavItem(icon: LucideIcons.home, label: 'Home', active: activeIndex == 0),
              _NavItem(icon: LucideIcons.compass, label: 'Explore', active: activeIndex == 1),
              _FAB(),
              _NavItem(icon: LucideIcons.bell, label: 'Alerts', active: activeIndex == 3),
              _NavItem(icon: LucideIcons.user, label: 'Profile', active: activeIndex == 4),
            ],
          ),
        ),
      ),
    );
  }
}

class _NavItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool active;
  
  const _NavItem({required this.icon, required this.label, this.active = false});
  
  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 20, color: active ? MidanColors.primary : Theme.of(context).hintColor),
        SizedBox(height: 4),
        Text(
          label,
          style: TextStyle(
            fontSize: 9,
            fontWeight: FontWeight.w500,
            color: active ? MidanColors.primary : Theme.of(context).hintColor,
          ),
        ),
      ],
    );
  }
}

class _FAB extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Transform.translate(
      offset: Offset(0, -16),
      child: Container(
        width: 56,
        height: 56,
        decoration: BoxDecoration(
          gradient: LinearGradient(
            colors: [MidanColors.primary, MidanColors.primaryDark],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          shape: BoxShape.circle,
          boxShadow: [
            BoxShadow(
              color: MidanColors.primary.withOpacity(0.4),
              blurRadius: 24,
              offset: Offset(0, 8),
            ),
          ],
        ),
        child: Icon(LucideIcons.plus, color: Colors.white, size: 24),
      ),
    );
  }
}
```

### lib/widgets/feed_card.dart

```dart
import 'package:flutter/material.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'midan_avatar.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';

class FeedCard extends StatelessWidget {
  final String userName;
  final String userTitle;
  final String? userAvatar;
  final bool verified;
  final String category;
  final String title;
  final String summary;
  final String? imageUrl;
  final String timeAgo;
  final String views;
  final String likes;
  final int comments;
  
  const FeedCard({
    super.key,
    required this.userName,
    required this.userTitle,
    this.userAvatar,
    this.verified = false,
    required this.category,
    required this.title,
    required this.summary,
    this.imageUrl,
    required this.timeAgo,
    required this.views,
    required this.likes,
    required this.comments,
  });
  
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface,
        borderRadius: BorderRadius.circular(MidanRadius.xxl),
        border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.4)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          Padding(
            padding: EdgeInsets.all(12),
            child: Row(
              children: [
                MidanAvatar(name: userName, imageUrl: userAvatar, size: 40, verified: verified),
                SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(userName, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                      Text('$userTitle · $timeAgo', style: TextStyle(fontSize: 10, color: Theme.of(context).hintColor)),
                    ],
                  ),
                ),
                Icon(LucideIcons.moreHorizontal, color: Theme.of(context).hintColor, size: 16),
              ],
            ),
          ),
          // Category badge
          Padding(
            padding: EdgeInsets.symmetric(horizontal: 12),
            child: _Tag(label: category, color: MidanColors.primary),
          ),
          // Content
          Padding(
            padding: EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                SizedBox(height: 6),
                Text(summary, style: TextStyle(fontSize: 11, color: Theme.of(context).hintColor)),
              ],
            ),
          ),
          // Image
          if (imageUrl != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(0),
              child: CachedNetworkImage(
                imageUrl: imageUrl!,
                height: 180,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          // Actions
          Padding(
            padding: EdgeInsets.all(12),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _ActionButton(icon: LucideIcons.heart, label: likes),
                _ActionButton(icon: LucideIcons.messageCircle, label: comments.toString()),
                _ActionButton(icon: LucideIcons.share2, label: ''),
                _ActionButton(icon: LucideIcons.bookmark, label: ''),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
```

---

## 4. Screen Implementations

### lib/screens/home_feed.dart

```dart
import 'package:flutter/material.dart';
import '../widgets/glass_header.dart';
import '../widgets/bottom_nav.dart';
import '../widgets/feed_card.dart';

class HomeFeedScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            // Header with logo + actions
            GlassHeader(
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  // MidanLogo widget
                  Row(children: [/* logo + text */]),
                  Row(children: [/* search, bell, message icons */]),
                ],
              ),
            ),
            // Scrollable feed
            Expanded(
              child: ListView(
                padding: EdgeInsets.all(16),
                children: [
                  // Stories row
                  // Categories chips
                  // Market snapshot card
                  FeedCard(/* ... */),
                  // More cards...
                ],
              ),
            ),
          ],
        ),
      ),
      bottomNavigationBar: MidanBottomNav(activeIndex: 0),
      floatingActionButton: null, // FAB is in BottomNav
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
    );
  }
}
```

---

## 5. State Management (Riverpod)

### lib/providers/theme_provider.dart

```dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum ThemeMode { light, dark, system }

final themeProvider = StateNotifierProvider<ThemeNotifier, ThemeMode>((ref) {
  return ThemeNotifier();
});

class ThemeNotifier extends StateNotifier<ThemeMode> {
  ThemeNotifier() : super(ThemeMode.system) {
    _load();
  }
  
  Future<void> _load() async {
    final prefs = await SharedPreferences.getInstance();
    final index = prefs.getInt('theme') ?? 2;
    state = ThemeMode.values[index];
  }
  
  Future<void> set(ThemeMode mode) async {
    state = mode;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt('theme', mode.index);
  }
  
  Future<void> toggle() async {
    await set(state == ThemeMode.light ? ThemeMode.dark : ThemeMode.light);
  }
}
```

### lib/providers/locale_provider.dart

```dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

final localeProvider = StateNotifierProvider<LocaleNotifier, Locale>((ref) {
  return LocaleNotifier();
});

class LocaleNotifier extends StateNotifier<Locale> {
  LocaleNotifier() : super(Locale('en')) {
    _load();
  }
  
  Future<void> _load() async {
    final prefs = await SharedPreferences.getInstance();
    final code = prefs.getString('locale') ?? 'en';
    state = Locale(code);
  }
  
  Future<void> set(Locale locale) async {
    state = locale;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('locale', locale.languageCode);
  }
  
  Future<void> toggle() async {
    await set(state.languageCode == 'en' ? Locale('ar') : Locale('en'));
  }
}
```

---

## 6. Routing (go_router)

### lib/router.dart

```dart
import 'package:go_router/go_router.dart';
import 'screens/splash.dart';
import 'screens/onboarding.dart';
import 'screens/login.dart';
import 'screens/home_feed.dart';
import 'screens/search.dart';
import 'screens/profile.dart';
import 'screens/settings.dart';

final router = GoRouter(
  initialLocation: '/splash',
  routes: [
    GoRoute(path: '/splash', builder: (c, s) => SplashScreen()),
    GoRoute(path: '/onboarding', builder: (c, s) => OnboardingScreen()),
    GoRoute(path: '/login', builder: (c, s) => LoginScreen()),
    GoRoute(path: '/register', builder: (c, s) => RegisterScreen()),
    GoRoute(path: '/home', builder: (c, s) => HomeFeedScreen()),
    GoRoute(path: '/search', builder: (c, s) => SearchScreen()),
    GoRoute(path: '/profile', builder: (c, s) => ProfileScreen()),
    GoRoute(path: '/settings', builder: (c, s) => SettingsScreen()),
    // Add all 45+ routes...
  ],
);
```

---

## 7. Internationalization (i18n)

### lib/l10n/app_en.arb

```json
{
  "@@locale": "en",
  "appName": "Midan",
  "welcome": "Welcome Back",
  "signIn": "Sign In",
  "signUp": "Sign Up",
  "home": "Home",
  "explore": "Explore",
  "notifications": "Notifications",
  "profile": "Profile",
  "settings": "Settings",
  "search": "Search",
  "post": "Post",
  "jobs": "Jobs",
  "news": "News",
  "experts": "Experts",
  "companies": "Companies",
  "investment": "Investment",
  "events": "Events",
  "courses": "Courses",
  "market": "Market",
  "calendar": "Calendar",
  "messages": "Messages"
}
```

### lib/l10n/app_ar.arb

```json
{
  "@@locale": "ar",
  "appName": "ميدان",
  "welcome": "مرحباً بعودتك",
  "signIn": "تسجيل الدخول",
  "signUp": "إنشاء حساب",
  "home": "الرئيسية",
  "explore": "استكشف",
  "notifications": "التنبيهات",
  "profile": "حسابي",
  "settings": "الإعدادات",
  "search": "بحث",
  "post": "منشور",
  "jobs": "الوظائف",
  "news": "الأخبار",
  "experts": "الخبراء",
  "companies": "الشركات",
  "investment": "الاستثمار",
  "events": "الفعاليات",
  "courses": "الدورات",
  "market": "السوق",
  "calendar": "التقويم",
  "messages": "الرسائل"
}
```

---

## 8. Main Entry Point

### lib/main.dart

```dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'l10n/app_localizations.dart';
import 'theme/theme.dart';
import 'providers/theme_provider.dart';
import 'providers/locale_provider.dart';
import 'router.dart';

void main() {
  runApp(ProviderScope(child: MidanApp()));
}

class MidanApp extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeProvider);
    final locale = ref.watch(localeProvider);
    
    return MaterialApp.router(
      title: 'Midan',
      debugShowCheckedModeBanner: false,
      theme: MidanTheme.light,
      darkTheme: MidanTheme.dark,
      themeMode: themeMode == ThemeMode.light ? ThemeMode.light : ThemeMode.dark,
      locale: locale,
      supportedLocales: [Locale('en'), Locale('ar')],
      localizationsDelegates: [
        AppLocalizations.delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      routerConfig: router,
    );
  }
}
```

---

## 9. Migration Checklist

- [ ] Set up Flutter project with pubspec.yaml dependencies
- [ ] Implement theme (colors, typography, spacing, radius)
- [ ] Build core widgets (Avatar, GlassHeader, BottomNav, FeedCard, etc.)
- [ ] Implement state management (Riverpod providers for theme/locale)
- [ ] Set up routing (go_router with 45+ routes)
- [ ] Add i18n with ARB files (en, ar)
- [ ] Implement splash + onboarding flow
- [ ] Build authentication screens (login, register, OTP)
- [ ] Build home feed with stories, categories, cards
- [ ] Build search, create post, post detail
- [ ] Build notifications, messages, chat
- [ ] Build profile, company profile, expert profile
- [ ] Build economic dashboard with charts (fl_chart)
- [ ] Build investment, training, events screens
- [ ] Build settings screens (language, theme, notifications, privacy)
- [ ] Add shimmer loading states
- [ ] Add empty states
- [ ] Implement pull-to-refresh
- [ ] Add haptic feedback
- [ ] Test RTL layout for Arabic
- [ ] Test dark/light mode
- [ ] Optimize performance (const widgets, RepaintBoundary)

---

## 10. Asset Checklist

### Required assets for Flutter:
- `assets/images/` — Default avatars, illustrations, logos
- `assets/icons/` — Custom SVG icons (if not using Lucide)
- `assets/fonts/` — Optional: bundle Inter & IBM Plex Sans Arabic as OTF/TTF

### Recommended icon strategy:
Use `lucide_icons` package — it's the Flutter port of Lucide (same icon set used in this design system).

---

© 2026 Midan — Flutter Implementation Guide
