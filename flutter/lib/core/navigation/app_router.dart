import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/providers.dart';
import 'routes.dart';
import '../../features/auth/presentation/screens/splash_screen.dart';
import '../../features/auth/presentation/screens/welcome_screen.dart';
import '../../features/auth/presentation/screens/login_screen.dart';
import '../../features/auth/presentation/screens/register_screen.dart';
import '../../features/feed/presentation/screens/home_feed_screen.dart';
import '../../features/feed/presentation/screens/post_detail_screen.dart';
import '../../features/profile/presentation/screens/profile_screen.dart';
import '../../features/jobs/presentation/screens/jobs_feed_screen.dart';
import '../../features/jobs/presentation/screens/job_detail_screen.dart';
import '../../features/experts/presentation/screens/experts_screen.dart';
import '../../features/wallet/presentation/screens/wallet_screen.dart';
import '../../features/notifications/presentation/screens/notifications_screen.dart';
import '../../features/search/presentation/screens/search_screen.dart';
import 'main_shell.dart';

/// GoRouter configuration
final goRouterProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authProvider);

  return GoRouter(
    initialLocation: Routes.splash,
    redirect: (context, state) {
      final isLoggedIn = authState.status == AuthStatus.authenticated;
      final isAuthRoute = state.matchedLocation == Routes.login ||
          state.matchedLocation == Routes.register ||
          state.matchedLocation == Routes.welcome ||
          state.matchedLocation == Routes.splash;

      if (authState.status == AuthStatus.initial) return Routes.splash;

      if (!isLoggedIn && !isAuthRoute) {
        return Routes.welcome;
      }

      if (isLoggedIn && isAuthRoute && state.matchedLocation != Routes.splash) {
        return Routes.home;
      }

      return null;
    },
    routes: [
      // Shell route for tabbed screens
      ShellRoute(
        builder: (context, state, child) => MainShell(child: child),
        routes: [
          GoRoute(path: Routes.home, builder: (_, __) => const HomeFeedScreen()),
          GoRoute(path: Routes.profile, builder: (_, __) => const ProfileScreen()),
        ],
      ),

      // Auth routes
      GoRoute(path: Routes.splash, builder: (_, __) => const SplashScreen()),
      GoRoute(path: Routes.welcome, builder: (_, __) => const WelcomeScreen()),
      GoRoute(path: Routes.login, builder: (_, __) => const LoginScreen()),
      GoRoute(path: Routes.register, builder: (_, __) => const RegisterScreen()),

      // Detail routes
      GoRoute(path: Routes.postDetail, builder: (_, state) => PostDetailScreen(postId: state.pathParameters['id']!)),
      GoRoute(path: '/job/:id', builder: (_, state) => JobDetailScreen(jobId: state.pathParameters['id']!)),

      // Feature screens
      GoRoute(path: '/jobs', builder: (_, __) => const JobsFeedScreen()),
      GoRoute(path: '/experts', builder: (_, __) => const ExpertsScreen()),
      GoRoute(path: '/wallet', builder: (_, __) => const WalletScreen()),
      GoRoute(path: '/notifications', builder: (_, __) => const NotificationsScreen()),
      GoRoute(path: '/search', builder: (_, __) => const SearchScreen()),
    ],
    errorBuilder: (_, state) => Scaffold(
      body: Center(child: Text('Page not found: ${state.error}')),
    ),
  );
});
