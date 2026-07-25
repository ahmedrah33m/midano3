import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/models.dart' as models;
import '../services/api_client.dart';
import '../services/auth_service.dart';
import '../services/services.dart';

// ============ SERVICE PROVIDERS ============

final apiClientProvider = Provider<ApiClient>((ref) => ApiClient());

final authServiceProvider = Provider((ref) => AuthService());
final postServiceProvider = Provider((ref) => PostService());
final jobServiceProvider = Provider((ref) => JobService());
final economicServiceProvider = Provider((ref) => EconomicService());
final notificationServiceProvider = Provider((ref) => NotificationService());
final userServiceProvider = Provider((ref) => UserService());
final expertServiceProvider = Provider((ref) => ExpertService());
final walletServiceProvider = Provider((ref) => WalletService());

// ============ AUTH PROVIDER ============

enum AuthStatus { initial, authenticated, unauthenticated, loading }

class AuthState {
  final AuthStatus status;
  final models.User? user;
  final String? errorMessage;

  const AuthState({
    this.status = AuthStatus.initial,
    this.user,
    this.errorMessage,
  });

  AuthState copyWith({AuthStatus? status, models.User? user, String? errorMessage}) {
    return AuthState(
      status: status ?? this.status,
      user: user ?? this.user,
      errorMessage: errorMessage,
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  final AuthService _authService;

  AuthNotifier(this._authService) : super(const AuthState()) {
    _init();
  }

  Future<void> _init() async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      await _authService.initialize();
      final token = await _authService.getStoredAccessToken();
      if (token != null) {
        final user = await _authService.getCurrentUser();
        state = AuthState(status: AuthStatus.authenticated, user: user);
      } else {
        state = const AuthState(status: AuthStatus.unauthenticated);
      }
    } catch (e) {
      state = const AuthState(status: AuthStatus.unauthenticated);
    }
  }

  Future<void> login(String email, String password) async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      final result = await _authService.login(email: email, password: password);
      state = AuthState(status: AuthStatus.authenticated, user: result.user);
    } catch (e) {
      state = AuthState(status: AuthStatus.unauthenticated, errorMessage: e.toString());
    }
  }

  Future<void> register({required String firstName, required String lastName, required String email, required String password}) async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      final result = await _authService.register(
        firstName: firstName, lastName: lastName, email: email, password: password,
      );
      state = AuthState(status: AuthStatus.authenticated, user: result.user);
    } catch (e) {
      state = AuthState(status: AuthStatus.unauthenticated, errorMessage: e.toString());
    }
  }

  Future<void> logout() async {
    await _authService.logout();
    state = const AuthState(status: AuthStatus.unauthenticated);
  }

  void updateUser(models.User user) {
    state = state.copyWith(user: user);
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(ref.read(authServiceProvider));
});

// ============ THEME PROVIDER ============

enum AppThemeMode { light, dark, system }

final themeProvider = StateNotifierProvider<ThemeNotifier, AppThemeMode>((ref) {
  return ThemeNotifier();
});

class ThemeNotifier extends StateNotifier<AppThemeMode> {
  ThemeNotifier() : super(AppThemeMode.system) {
    _load();
  }

  Future<void> _load() async {
    final prefs = await SharedPreferences.getInstance();
    final index = prefs.getInt('theme_mode') ?? 2;
    state = AppThemeMode.values[index];
  }

  Future<void> set(AppThemeMode mode) async {
    state = mode;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt('theme_mode', mode.index);
  }

  Future<void> toggle() async {
    await set(state == AppThemeMode.light ? AppThemeMode.dark : AppThemeMode.light);
  }

  ThemeMode toMaterialThemeMode() {
    switch (state) {
      case AppThemeMode.light: return ThemeMode.light;
      case AppThemeMode.dark: return ThemeMode.dark;
      case AppThemeMode.system: return ThemeMode.system;
    }
  }
}

// ============ LOCALE PROVIDER ============

final localeProvider = StateNotifierProvider<LocaleNotifier, Locale>((ref) {
  return LocaleNotifier();
});

class LocaleNotifier extends StateNotifier<Locale> {
  LocaleNotifier() : super(const Locale('en')) {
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
    await set(state.languageCode == 'en' ? const Locale('ar') : const Locale('en'));
  }

  bool get isRTL => state.languageCode == 'ar';
}

// ============ FEED PROVIDER ============

class FeedState {
  final List<models.Post> posts;
  final bool isLoading;
  final bool hasMore;
  final String? error;
  final String activeCategory;

  const FeedState({
    this.posts = const [],
    this.isLoading = false,
    this.hasMore = true,
    this.error,
    this.activeCategory = 'all',
  });

  FeedState copyWith({
    List<models.Post>? posts, bool? isLoading, bool? hasMore, String? error, String? activeCategory,
  }) {
    return FeedState(
      posts: posts ?? this.posts,
      isLoading: isLoading ?? this.isLoading,
      hasMore: hasMore ?? this.hasMore,
      error: error,
      activeCategory: activeCategory ?? this.activeCategory,
    );
  }
}

class FeedNotifier extends StateNotifier<FeedState> {
  final PostService _service;
  int _currentPage = 1;

  FeedNotifier(this._service) : super(const FeedState()) {
    loadInitial();
  }

  Future<void> loadInitial() async {
    state = FeedState(isLoading: true, activeCategory: state.activeCategory);
    try {
      _currentPage = 1;
      final posts = await _service.getFeed(page: 1);
      state = FeedState(posts: posts, hasMore: posts.length == 10, activeCategory: state.activeCategory);
    } catch (e) {
      state = FeedState(error: e.toString(), activeCategory: state.activeCategory);
    }
  }

  Future<void> loadMore() async {
    if (!state.hasMore || state.isLoading) return;
    try {
      _currentPage++;
      final morePosts = await _service.getFeed(page: _currentPage);
      state = state.copyWith(posts: [...state.posts, ...morePosts], hasMore: morePosts.length == 10);
    } catch (e) {
      _currentPage--;
    }
  }

  Future<void> refresh() async {
    await loadInitial();
  }

  void setCategory(String category) {
    state = FeedState(activeCategory: category);
    loadInitial();
  }

  Future<void> toggleLike(String postId) async {
    final posts = state.posts.map((p) {
      if (p.id == postId) {
        return models.Post(
          id: p.id, type: p.type, category: p.category, title: p.title,
          summary: p.summary, content: p.content, imageUrl: p.imageUrl,
          videoUrl: p.videoUrl, tags: p.tags, author: p.author,
          likeCount: p.liked ? p.likeCount - 1 : p.likeCount + 1,
          commentCount: p.commentCount, shareCount: p.shareCount, viewCount: p.viewCount,
          isFeatured: p.isFeatured, isBreaking: p.isBreaking,
          liked: !p.liked, saved: p.saved,
          publishedAt: p.publishedAt, timeAgo: p.timeAgo,
        );
      }
      return p;
    }).toList();
    state = state.copyWith(posts: posts);
    try {
      await _service.toggleLike(postId);
    } catch (e) {
      loadInitial();
    }
  }

  Future<void> toggleSave(String postId) async {
    final posts = state.posts.map((p) {
      if (p.id == postId) {
        return models.Post(
          id: p.id, type: p.type, category: p.category, title: p.title,
          summary: p.summary, content: p.content, imageUrl: p.imageUrl,
          videoUrl: p.videoUrl, tags: p.tags, author: p.author,
          likeCount: p.likeCount, commentCount: p.commentCount, shareCount: p.shareCount,
          viewCount: p.viewCount, isFeatured: p.isFeatured, isBreaking: p.isBreaking,
          liked: p.liked, saved: !p.saved,
          publishedAt: p.publishedAt, timeAgo: p.timeAgo,
        );
      }
      return p;
    }).toList();
    state = state.copyWith(posts: posts);
    try {
      await _service.toggleSave(postId);
    } catch (e) {
      loadInitial();
    }
  }
}

final feedProvider = StateNotifierProvider<FeedNotifier, FeedState>((ref) {
  return FeedNotifier(ref.read(postServiceProvider));
});

// ============ JOBS PROVIDER ============

class JobsState {
  final List<models.Job> jobs;
  final bool isLoading;
  const JobsState({this.jobs = const [], this.isLoading = false});
  JobsState copyWith({List<models.Job>? jobs, bool? isLoading}) {
    return JobsState(jobs: jobs ?? this.jobs, isLoading: isLoading ?? this.isLoading);
  }
}

class JobsNotifier extends StateNotifier<JobsState> {
  final JobService _service;
  JobsNotifier(this._service) : super(const JobsState()) {
    loadJobs();
  }

  Future<void> loadJobs() async {
    state = state.copyWith(isLoading: true);
    try {
      final jobs = await _service.getJobs();
      state = JobsState(jobs: jobs, isLoading: false);
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }
}

final jobsProvider = StateNotifierProvider<JobsNotifier, JobsState>((ref) {
  return JobsNotifier(ref.read(jobServiceProvider));
});

// ============ NOTIFICATIONS PROVIDER ============

class NotificationsState {
  final List<models.Notification> notifications;
  final int unreadCount;
  final bool isLoading;
  const NotificationsState({
    this.notifications = const [],
    this.unreadCount = 0,
    this.isLoading = false,
  });
  NotificationsState copyWith({
    List<models.Notification>? notifications, int? unreadCount, bool? isLoading,
  }) {
    return NotificationsState(
      notifications: notifications ?? this.notifications,
      unreadCount: unreadCount ?? this.unreadCount,
      isLoading: isLoading ?? this.isLoading,
    );
  }
}

class NotificationsNotifier extends StateNotifier<NotificationsState> {
  final NotificationService _service;
  NotificationsNotifier(this._service) : super(const NotificationsState()) {
    load();
  }

  Future<void> load() async {
    state = state.copyWith(isLoading: true);
    try {
      final notifications = await _service.getNotifications();
      final unread = await _service.getUnreadCount();
      state = NotificationsState(
        notifications: notifications, unreadCount: unread, isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  Future<void> markAllRead() async {
    await _service.markAllRead();
    load();
  }
}

final notificationsProvider = StateNotifierProvider<NotificationsNotifier, NotificationsState>((ref) {
  return NotificationsNotifier(ref.read(notificationServiceProvider));
});

// ============ USER PROFILE PROVIDER ============

final userProfileProvider = FutureProvider<models.User>((ref) async {
  final authState = ref.watch(authProvider);
  if (authState.user != null) {
    return authState.user!;
  }
  throw Exception('Not authenticated');
});
