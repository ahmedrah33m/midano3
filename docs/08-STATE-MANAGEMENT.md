# 08 — State Management Plan

> Complete state management architecture using Riverpod 2.5+ for the Midan Flutter application.

---

## 1. State Management Strategy

### 1.1 Why Riverpod?

| Feature | Riverpod | Bloc | Provider |
|---------|----------|------|----------|
| Compile-time safety | ✅ | ❌ | ❌ |
| No BuildContext needed | ✅ | ❌ | ❌ |
| Testing ease | ✅ | ✅ | ❌ |
| Boilerplate | Low | High | Low |
| Async support | ✅ Native | Manual | Manual |
| DevTools | ✅ | ✅ | Limited |

### 1.2 Riverpod Flavors Used

| Type | Usage | Example |
|------|-------|---------|
| `Provider` | Read-only computed values | `themeProvider` |
| `StateNotifierProvider` | Complex mutable state | `authProvider` |
| `StateProvider` | Simple mutable state | `localeProvider` |
| `FutureProvider` | Async one-shot data | `postDetailProvider` |
| `StreamProvider` | Real-time data | `messagesProvider` |
| `AsyncNotifierProvider` | Async + mutable | `feedProvider` |

---

## 2. Provider Architecture

### 2.1 Provider Hierarchy

```
appProvider (root)
├── authProvider (authentication state)
├── themeProvider (app theme)
├── localeProvider (app language)
├── navigationProvider (current route)
│
├── feedProvider (home feed)
├── searchProvider (search state)
├── notificationsProvider (notifications)
├── messagesProvider (chat list)
│   └── chatProvider (single conversation)
│
├── userProfileProvider (current user)
├── walletProvider (wallet balance)
├── dashboardProvider (economic data)
│
└── Feature-specific providers...
```

### 2.2 Provider Categories

| Category | Count | Scope |
|----------|-------|-------|
| App-level | 5 | Global |
| Auth | 4 | Global |
| Feed & Posts | 8 | Screen + Global |
| Jobs | 6 | Screen |
| Messages | 5 | Screen + Global |
| Economic | 7 | Screen + Global |
| Wallet | 4 | Screen + Global |
| Profile | 6 | Screen |
| Settings | 5 | Global |

---

## 3. Core Providers

### 3.1 Authentication Provider

```dart
// lib/core/providers/auth_provider.dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/user.dart';
import '../services/auth_service.dart';

enum AuthStatus { initial, authenticated, unauthenticated, loading }

class AuthState {
  final AuthStatus status;
  final User? user;
  final String? token;
  final String? errorMessage;

  const AuthState({
    this.status = AuthStatus.initial,
    this.user,
    this.token,
    this.errorMessage,
  });

  AuthState copyWith({
    AuthStatus? status,
    User? user,
    String? token,
    String? errorMessage,
  }) {
    return AuthState(
      status: status ?? this.status,
      user: user ?? this.user,
      token: token ?? this.token,
      errorMessage: errorMessage,
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  final AuthService _authService;
  final Ref _ref;

  AuthNotifier(this._authService, this._ref) : super(const AuthState()) {
    _init();
  }

  Future<void> _init() async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      final token = await _authService.getStoredToken();
      if (token != null) {
        final user = await _authService.getCurrentUser();
        state = AuthState(
          status: AuthStatus.authenticated,
          user: user,
          token: token,
        );
      } else {
        state = const AuthState(status: AuthStatus.unauthenticated);
      }
    } catch (e) {
      state = AuthState(
        status: AuthStatus.unauthenticated,
        errorMessage: e.toString(),
      );
    }
  }

  Future<void> login(String email, String password) async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      final response = await _authService.login(email, password);
      state = AuthState(
        status: AuthStatus.authenticated,
        user: response.user,
        token: response.token,
      );
    } catch (e) {
      state = AuthState(
        status: AuthStatus.unauthenticated,
        errorMessage: e.toString(),
      );
    }
  }

  Future<void> register(RegisterRequest request) async {
    state = state.copyWith(status: AuthStatus.loading);
    try {
      final response = await _authService.register(request);
      state = AuthState(
        status: AuthStatus.authenticated,
        user: response.user,
        token: response.token,
      );
    } catch (e) {
      state = AuthState(
        status: AuthStatus.unauthenticated,
        errorMessage: e.toString(),
      );
    }
  }

  Future<void> loginWithGoogle() async { /* ... */ }
  Future<void> loginWithApple() async { /* ... */ }
  Future<void> logout() async {
    await _authService.logout();
    state = const AuthState(status: AuthStatus.unauthenticated);
  }
  Future<void> updateProfile(User user) async {
    state = state.copyWith(user: user);
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(AuthService(), ref);
});
```

### 3.2 Theme Provider

```dart
// lib/core/providers/theme_provider.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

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
```

### 3.3 Locale Provider

```dart
// lib/core/providers/locale_provider.dart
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
```

### 3.4 Navigation Provider

```dart
// lib/core/providers/navigation_provider.dart
final navigationProvider = StateNotifierProvider<NavigationNotifier, NavigationState>((ref) {
  return NavigationNotifier();
});

class NavigationState {
  final String currentScreen;
  final List<String> stack;
  final String activeTab;

  const NavigationState({
    this.currentScreen = 'home',
    this.stack = const ['home'],
    this.activeTab = 'home',
  });

  bool get canGoBack => stack.length > 1;
}

class NavigationNotifier extends StateNotifier<NavigationState> {
  NavigationNotifier() : super(const NavigationState());

  void navigate(String screen) {
    state = NavigationState(
      currentScreen: screen,
      stack: [...state.stack, screen],
      activeTab: state.activeTab,
    );
  }

  void goBack() {
    if (state.canGoBack) {
      final newStack = state.stack.sublist(0, state.stack.length - 1);
      state = NavigationState(
        currentScreen: newStack.last,
        stack: newStack,
        activeTab: state.activeTab,
      );
    }
  }

  void reset(String screen) {
    state = NavigationState(currentScreen: screen, stack: [screen], activeTab: screen);
  }

  void setTab(String tab) {
    state = NavigationState(
      currentScreen: tab,
      stack: [tab],
      activeTab: tab,
    );
  }
}
```

---

## 4. Feature Providers

### 4.1 Feed Provider

```dart
// lib/features/feed/providers/feed_provider.dart
import 'package:flutter_riverpod/flutter_riverpod.dart';

class FeedState {
  final List<Post> posts;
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
    List<Post>? posts,
    bool? isLoading,
    bool? hasMore,
    String? error,
    String? activeCategory,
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
  final Ref _ref;
  final PostService _service;

  FeedNotifier(this._ref, this._service) : super(const FeedState()) {
    loadInitial();
  }

  Future<void> loadInitial() async {
    state = state.copyWith(isLoading: true);
    try {
      final posts = await _service.getFeed(page: 1, category: state.activeCategory);
      state = state.copyWith(
        posts: posts,
        isLoading: false,
        hasMore: posts.length == 10,
      );
    } catch (e) {
      state = state.copyWith(isLoading: false, error: e.toString());
    }
  }

  Future<void> loadMore() async {
    if (!state.hasMore || state.isLoading) return;
    try {
      final nextPage = (state.posts.length / 10).floor() + 1;
      final morePosts = await _service.getFeed(page: nextPage, category: state.activeCategory);
      state = state.copyWith(
        posts: [...state.posts, ...morePosts],
        hasMore: morePosts.length == 10,
      );
    } catch (e) {
      state = state.copyWith(error: e.toString());
    }
  }

  Future<void> refresh() async {
    state = const FeedState();
    await loadInitial();
  }

  void setCategory(String category) {
    state = state.copyWith(activeCategory: category, posts: [], hasMore: true);
    loadInitial();
  }

  Future<void> toggleLike(String postId) async {
    final posts = state.posts.map((p) {
      if (p.id == postId) {
        return p.copyWith(
          liked: !p.liked,
          likesCount: p.liked ? p.likesCount - 1 : p.likesCount + 1,
        );
      }
      return p;
    }).toList();
    state = state.copyWith(posts: posts);

    // Optimistic update - call API
    try {
      await _service.toggleLike(postId);
    } catch (e) {
      // Revert on failure
      final revertedPosts = state.posts.map((p) {
        if (p.id == postId) {
          return p.copyWith(
            liked: !p.liked,
            likesCount: p.liked ? p.likesCount - 1 : p.likesCount + 1,
          );
        }
        return p;
      }).toList();
      state = state.copyWith(posts: revertedPosts);
    }
  }

  Future<void> toggleSave(String postId) async {
    final posts = state.posts.map((p) {
      if (p.id == postId) {
        return p.copyWith(saved: !p.saved);
      }
      return p;
    }).toList();
    state = state.copyWith(posts: posts);
    await _service.toggleSave(postId);
  }
}

final feedProvider = StateNotifierProvider<FeedNotifier, FeedState>((ref) {
  return FeedNotifier(ref, PostService());
});
```

### 4.2 Post Detail Provider

```dart
// lib/features/feed/providers/post_detail_provider.dart
final postDetailProvider = FutureProvider.family<Post, String>((ref, postId) async {
  final service = ref.read(postServiceProvider);
  return service.getPost(postId);
});

final postCommentsProvider = FutureProvider.family<List<Comment>, String>((ref, postId) async {
  final service = ref.read(postServiceProvider);
  return service.getComments(postId);
});
```

### 4.3 Messages Provider

```dart
// lib/features/chat/providers/messages_provider.dart
class MessagesState {
  final List<Conversation> conversations;
  final bool isLoading;
  final int unreadCount;

  const MessagesState({
    this.conversations = const [],
    this.isLoading = false,
    this.unreadCount = 0,
  });
}

class MessagesNotifier extends StateNotifier<MessagesState> {
  final Ref _ref;
  final MessageService _service;
  SocketService? _socket;

  MessagesNotifier(this._ref, this._service) : super(const MessagesState()) {
    _initSocket();
    loadConversations();
  }

  void _initSocket() {
    _socket = SocketService();
    _socket?.connect();
    _socket?.onMessage((message) {
      // Add message to conversation
      _addMessageToConversation(message);
    });
    _socket?.onTyping((conversationId, isTyping) {
      // Update typing state
    });
  }

  Future<void> loadConversations() async {
    state = state.copyWith(isLoading: true);
    try {
      final conversations = await _service.getConversations();
      final unread = conversations.where((c) => c.unreadCount > 0).length;
      state = MessagesState(
        conversations: conversations,
        isLoading: false,
        unreadCount: unread,
      );
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  void _addMessageToConversation(Message message) {
    final conversations = state.conversations.map((c) {
      if (c.id == message.conversationId) {
        return c.copyWith(
          lastMessage: message,
          unreadCount: c.unreadCount + 1,
        );
      }
      return c;
    }).toList();
    state = state.copyWith(conversations: conversations);
  }

  Future<void> sendMessage(String conversationId, String text) async {
    await _service.sendMessage(conversationId, text);
    // Message will come back via socket for consistency
  }

  @override
  void dispose() {
    _socket?.dispose();
    super.dispose();
  }
}

final messagesProvider = StateNotifierProvider<MessagesNotifier, MessagesState>((ref) {
  return MessagesNotifier(ref, MessageService());
});
```

### 4.4 Chat Detail Provider

```dart
// lib/features/chat/providers/chat_provider.dart
final chatProvider = StateNotifierProvider.family<ChatNotifier, ChatState, String>((ref, conversationId) {
  return ChatNotifier(conversationId, ref);
});

class ChatState {
  final List<Message> messages;
  final bool isLoading;
  final bool isTyping;

  const ChatState({
    this.messages = const [],
    this.isLoading = false,
    this.isTyping = false,
  });
}

class ChatNotifier extends StateNotifier<ChatState> {
  final String conversationId;
  final Ref _ref;

  ChatNotifier(this.conversationId, this._ref) : super(const ChatState()) {
    loadMessages();
  }

  Future<void> loadMessages() async {
    state = state.copyWith(isLoading: true);
    try {
      final messages = await _ref.read(messageServiceProvider).getMessages(conversationId);
      state = ChatState(messages: messages, isLoading: false);
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  Future<void> send(String text) async {
    final message = Message(
      id: DateTime.now().toString(),
      text: text,
      senderId: 'me',
      timestamp: DateTime.now(),
    );
    state = state.copyWith(messages: [...state.messages, message]);

    try {
      await _ref.read(messageServiceProvider).sendMessage(conversationId, text);
    } catch (e) {
      // Mark as failed
    }
  }

  void setTyping(bool isTyping) {
    state = state.copyWith(isTyping: isTyping);
  }
}
```

### 4.5 Wallet Provider

```dart
// lib/features/wallet/providers/wallet_provider.dart
class WalletState {
  final double balance;
  final double monthlyIncome;
  final double monthlyExpense;
  final List<Transaction> transactions;
  final bool isLoading;

  const WalletState({
    this.balance = 0,
    this.monthlyIncome = 0,
    this.monthlyExpense = 0,
    this.transactions = const [],
    this.isLoading = false,
  });
}

class WalletNotifier extends StateNotifier<WalletState> {
  final WalletService _service;

  WalletNotifier(this._service) : super(const WalletState()) {
    load();
  }

  Future<void> load() async {
    state = state.copyWith(isLoading: true);
    try {
      final data = await _service.getWalletData();
      state = WalletState(
        balance: data.balance,
        monthlyIncome: data.monthlyIncome,
        monthlyExpense: data.monthlyExpense,
        transactions: data.transactions,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  Future<void> addFunds(double amount, String paymentMethodId) async {
    await _service.deposit(amount, paymentMethodId);
    await load();
  }

  Future<void> withdraw(double amount, String methodId) async {
    await _service.withdraw(amount, methodId);
    await load();
  }
}

final walletProvider = StateNotifierProvider<WalletNotifier, WalletState>((ref) {
  return WalletNotifier(WalletService());
});
```

### 4.6 Dashboard Provider (Economic)

```dart
// lib/features/economic/providers/dashboard_provider.dart
class DashboardState {
  final List<Index> indices;
  final List<Currency> currencies;
  final List<Commodity> commodities;
  final bool isLoading;

  const DashboardState({
    this.indices = const [],
    this.currencies = const [],
    this.commodities = const [],
    this.isLoading = false,
  });
}

class DashboardNotifier extends StateNotifier<DashboardState> {
  final EconomicService _service;
  SocketService? _socket;

  DashboardNotifier(this._service) : super(const DashboardState()) {
    load();
    _initSocket();
  }

  Future<void> load() async {
    state = state.copyWith(isLoading: true);
    try {
      final indices = await _service.getIndices();
      final currencies = await _service.getCurrencies();
      final commodities = await _service.getCommodities();
      state = DashboardState(
        indices: indices,
        currencies: currencies,
        commodities: commodities,
        isLoading: false,
      );
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  void _initSocket() {
    _socket = SocketService();
    _socket?.connect();
    _socket?.onPriceUpdate((update) {
      _updatePrice(update);
    });
  }

  void _updatePrice(PriceUpdate update) {
    // Update specific currency/commodity price in state
    final currencies = state.currencies.map((c) {
      if (c.pair == update.symbol) {
        return c.copyWith(value: update.value, change: update.change);
      }
      return c;
    }).toList();
    state = state.copyWith(currencies: currencies);
  }

  @override
  void dispose() {
    _socket?.dispose();
    super.dispose();
  }
}

final dashboardProvider = StateNotifierProvider<DashboardNotifier, DashboardState>((ref) {
  return DashboardNotifier(EconomicService());
});
```

---

## 5. Service Providers

```dart
// lib/core/providers/services.dart
final authServiceProvider = Provider<AuthService>((ref) => AuthService());
final postServiceProvider = Provider<PostService>((ref) => PostService());
final jobServiceProvider = Provider<JobService>((ref) => JobService());
final messageServiceProvider = Provider<MessageService>((ref) => MessageService());
final walletServiceProvider = Provider<WalletService>((ref) => WalletService());
final economicServiceProvider = Provider<EconomicService>((ref) => EconomicService());
final uploadServiceProvider = Provider<UploadService>((ref) => UploadService());
```

---

## 6. State Persistence

### 6.1 Persisted State

| State | Storage | Key |
|-------|---------|-----|
| Auth token | SharedPreferences | `auth_token` |
| Refresh token | Secure Storage | `refresh_token` |
| Theme mode | SharedPreferences | `theme_mode` |
| Locale | SharedPreferences | `locale` |
| Onboarding complete | SharedPreferences | `onboarding_complete` |
| Saved posts (offline) | Hive | `saved_posts` |
| Chat messages (offline) | Hive | `messages_{conversationId}` |

### 6.2 Hydrated Provider Example

```dart
// Using hydrated_stateful_notifier package
class ThemeNotifier extends HydratedStateNotifier<AppThemeMode> {
  ThemeNotifier() : super(AppThemeMode.system);

  @override
  AppThemeMode? fromJson(Map<String, dynamic> json) {
    return AppThemeMode.values[json['mode'] as int];
  }

  @override
  Map<String, dynamic> toJson(AppThemeMode state) {
    return {'mode': state.index};
  }
}
```

---

## 7. Error Handling Strategy

### 7.1 AsyncValue Pattern

```dart
class PostDetailScreen extends ConsumerWidget {
  final String postId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final postAsync = ref.watch(postDetailProvider(postId));

    return postAsync.when(
      loading: () => const LoadingSkeleton(),
      error: (error, stack) => ErrorState(
        message: error.toString(),
        onRetry: () => ref.invalidate(postDetailProvider(postId)),
      ),
      data: (post) => PostContent(post: post),
    );
  }
}
```

### 7.2 Global Error Handler

```dart
// lib/core/providers/error_handler.dart
final errorProvider = StateProvider<String?>((ref) => null);

void showError(Ref ref, String message) {
  ref.read(errorProvider.notifier).state = message;
}

// In root widget
Consumer(builder: (context, ref, child) {
  final error = ref.watch(errorProvider);
  if (error != null) {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error)),
      );
      ref.read(errorProvider.notifier).state = null;
    });
  }
  return child!;
})
```

---

## 8. Testing Strategy

### 8.1 Provider Tests

```dart
void main() {
  test('authProvider login updates state to authenticated', () async {
    final container = ProviderContainer(overrides: [
      authServiceProvider.overrideWithValue(MockAuthService()),
    ]);

    final listener = Listener<AuthState>();
    container.listen(authProvider, listener.call, fireImmediately: true);

    await container.read(authProvider.notifier).login('test@test.com', 'password');

    verify(listener.call(
      any,
      argThat(equals(AuthState(status: AuthStatus.authenticated))),
    )).called(greaterThan(0));

    container.dispose();
  });
}
```

---

## 9. Provider Dependency Graph

```
authProvider
    │
    ├── userProfileProvider (depends on auth)
    ├── feedProvider (depends on auth token)
    ├── messagesProvider (depends on auth)
    ├── walletProvider (depends on auth)
    └── notificationsProvider (depends on auth)

themeProvider (independent)
localeProvider (independent)

feedProvider
    ├── postDetailProvider (uses same service)
    └── savedPostsProvider (uses same service)

messagesProvider
    └── chatProvider (per conversation)
```

---

## 10. Best Practices

### 10.1 Do's
- ✅ Use `autoDispose` for screen-scoped providers
- ✅ Use `family` for parameterized providers
- ✅ Keep providers small and focused
- ✅ Use `AsyncValue` for async operations
- ✅ Test providers in isolation

### 10.2 Don'ts
- ❌ Don't put business logic in widgets
- ❌ Don't use `setState` for shared state
- ❌ Don't create circular provider dependencies
- ❌ Don't forget to dispose subscriptions
- ❌ Don't block the UI thread

---

## 11. Performance Optimization

### 11.1 Selectors
```dart
// Watch only specific fields
final userName = ref.watch(userProvider.select((u) => u.name));
final unreadCount = ref.watch(messagesProvider.select((m) => m.unreadCount));
```

### 11.2 autoDispose
```dart
final postDetailProvider = FutureProvider.autoDispose.family<Post, String>(...);
```

### 11.3 KeepAlive for critical providers
```dart
final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  ref.keepAlive();
  return AuthNotifier();
});
```

---

*State management plan covers all 121 screens · Last updated: July 2026*
