# 09 — Folder Structure

> Clean Architecture folder hierarchy for the Midan Flutter application.

---

## 1. Project Structure Overview

```
midan/
├── lib/                          # Main source code
│   ├── main.dart                 # App entry point
│   ├── app.dart                  # MaterialApp setup
│   ├── core/                     # Shared core (cross-feature)
│   ├── features/                 # Feature modules
│   └── generated/                # Generated code (l10n, models)
├── assets/                       # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
├── test/                         # Unit & widget tests
├── integration_test/             # Integration tests
├── android/                      # Android-specific
├── ios/                          # iOS-specific
├── web/                          # Web-specific (optional)
├── pubspec.yaml                  # Dependencies
├── analysis_options.yaml         # Lint rules
└── README.md
```

---

## 2. lib/ — Main Source

### 2.1 Top-level

```
lib/
├── main.dart                     # Entry point, runApp()
├── app.dart                      # MaterialApp with providers, theme, router
└── ...
```

**main.dart:**
```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  await SharedPreferences.getInstance();

  runApp(const ProviderScope(child: MidanApp()));
}
```

**app.dart:**
```dart
class MidanApp extends ConsumerWidget {
  const MidanApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeProvider).toMaterialThemeMode();
    final locale = ref.watch(localeProvider);

    return MaterialApp.router(
      title: 'Midan',
      debugShowCheckedModeBanner: false,
      theme: MidanTheme.light,
      darkTheme: MidanTheme.dark,
      themeMode: themeMode,
      locale: locale,
      supportedLocales: const [Locale('en'), Locale('ar')],
      localizationsDelegates: [
        AppLocalizations.delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      routerConfig: goRouter,
    );
  }
}
```

---

## 3. core/ — Shared Core

```
lib/core/
├── constants/                    # App-wide constants
│   ├── app_constants.dart        # API URLs, versions
│   ├── api_endpoints.dart        # All endpoint paths
│   └── storage_keys.dart         # SharedPreferences keys
│
├── theme/                        # Design system
│   ├── midan_colors.dart         # Color tokens
│   ├── midan_typography.dart     # Text styles
│   ├── midan_spacing.dart        # Spacing constants
│   ├── midan_radius.dart         # Border radius
│   ├── midan_shadows.dart        # Shadow definitions
│   ├── midan_theme.dart          # ThemeData (light/dark)
│   └── midan_animations.dart     # Animation curves/durations
│
├── widgets/                      # Reusable UI components
│   ├── midan_avatar.dart
│   ├── midan_button.dart
│   ├── midan_text_field.dart
│   ├── midan_tag.dart
│   ├── midan_card.dart
│   ├── glass_header.dart
│   ├── bottom_nav.dart
│   ├── screen_wrapper.dart
│   ├── otp_input.dart
│   ├── sparkline.dart
│   ├── stat_block.dart
│   ├── category_chip.dart
│   ├── shimmer_block.dart
│   ├── empty_state.dart
│   ├── error_state.dart
│   ├── loading_button.dart
│   ├── icon_button.dart
│   ├── section_header.dart
│   ├── chat_bubble.dart
│   ├── typing_indicator.dart
│   ├── voice_message.dart
│   ├── nav_back.dart
│   └── nav_link.dart
│
├── navigation/                   # Routing
│   ├── app_router.dart           # go_router config
│   ├── routes.dart               # Route constants
│   ├── main_shell.dart           # Bottom nav shell
│   └── guards/                   # Route guards
│       ├── auth_guard.dart
│       └── onboarding_guard.dart
│
├── providers/                    # Global providers
│   ├── auth_provider.dart
│   ├── theme_provider.dart
│   ├── locale_provider.dart
│   ├── navigation_provider.dart
│   └── connectivity_provider.dart
│
├── services/                     # Core services
│   ├── api_client.dart           # Dio HTTP client
│   ├── socket_service.dart       # Socket.io client
│   ├── storage_service.dart      # SharedPreferences wrapper
│   ├── secure_storage.dart       # flutter_secure_storage
│   ├── notification_service.dart # FCM/APNs
│   ├── upload_service.dart       # File uploads
│   └── analytics_service.dart    # Event tracking
│
├── errors/                       # Error handling
│   ├── app_error.dart            # Custom error types
│   ├── error_handler.dart        # Global handler
│   └── failures.dart             # Failure classes
│
├── utils/                        # Utilities
│   ├── date_utils.dart           # Time ago, formatting
│   ├── validators.dart           # Form validators
│   ├── formatters.dart           # Number, currency formatting
│   ├── extensions/               # Dart extensions
│   │   ├── string_ext.dart
│   │   ├── date_ext.dart
│   │   └── context_ext.dart
│   └── helpers/                  # Helper functions
│       ├── ui_helpers.dart
│       └── math_helpers.dart
│
└── models/                       # Core models (shared)
    ├── user.dart
    ├── post.dart
    └── pagination.dart
```

---

## 4. features/ — Feature Modules

Each feature follows the **Clean Architecture** pattern:

```
features/{feature_name}/
├── data/                         # Data layer
│   ├── datasources/              # API & local data sources
│   │   ├── {feature}_remote_datasource.dart
│   │   └── {feature}_local_datasource.dart
│   ├── models/                   # Data models (JSON serialization)
│   │   ├── {model}_model.dart
│   │   └── {model}_model.g.dart  # Generated
│   └── repositories/             # Repository implementations
│       └── {feature}_repository_impl.dart
│
├── domain/                       # Domain layer
│   ├── entities/                 # Business entities
│   │   └── {entity}.dart
│   ├── repositories/             # Repository interfaces
│   │   └── {feature}_repository.dart
│   └── usecases/                 # Use cases
│       ├── get_{feature}.dart
│       ├── create_{feature}.dart
│       └── update_{feature}.dart
│
├── presentation/                 # Presentation layer
│   ├── providers/                # Riverpod providers
│   │   └── {feature}_provider.dart
│   ├── screens/                  # Screen widgets
│   │   ├── {feature}_screen.dart
│   │   └── {feature}_detail_screen.dart
│   └── widgets/                  # Feature-specific widgets
│       ├── {feature}_card.dart
│       └── {feature}_list_item.dart
│
└── {feature}.dart                # Barrel export
```

### 4.1 Feature List

```
lib/features/
├── auth/                         # Authentication
│   ├── data/
│   │   ├── datasources/auth_remote_datasource.dart
│   │   ├── models/login_request_model.dart
│   │   ├── models/auth_response_model.dart
│   │   └── repositories/auth_repository_impl.dart
│   ├── domain/
│   │   ├── entities/user.dart
│   │   ├── repositories/auth_repository.dart
│   │   └── usecases/login.dart
│   └── presentation/
│       ├── providers/auth_provider.dart
│       └── screens/
│           ├── splash_screen.dart
│           ├── welcome_screen.dart
│           ├── login_screen.dart
│           ├── register_screen.dart
│           ├── otp_screen.dart
│           ├── forgot_password_screen.dart
│           ├── reset_password_screen.dart
│           ├── new_password_screen.dart
│           ├── biometric_setup_screen.dart
│           ├── profile_setup_screen.dart
│           ├── interests_screen.dart
│           ├── email_verified_screen.dart
│           └── account_created_screen.dart
│
├── onboarding/                   # Onboarding flow
│   └── presentation/screens/
│       ├── onboarding_screen_1.dart
│       ├── onboarding_screen_2.dart
│       ├── onboarding_screen_3.dart
│       ├── language_screen.dart
│       └── permissions_screen.dart
│
├── feed/                         # Home feed & posts
│   ├── data/
│   │   ├── datasources/post_remote_datasource.dart
│   │   ├── models/post_model.dart
│   │   ├── models/comment_model.dart
│   │   └── repositories/post_repository_impl.dart
│   ├── domain/
│   │   ├── entities/post.dart
│   │   ├── entities/comment.dart
│   │   ├── repositories/post_repository.dart
│   │   └── usecases/
│   │       ├── get_feed.dart
│   │       ├── get_post.dart
│   │       ├── create_post.dart
│   │       ├── like_post.dart
│   │       └── save_post.dart
│   └── presentation/
│       ├── providers/
│       │   ├── feed_provider.dart
│       │   ├── post_detail_provider.dart
│       │   └── create_post_provider.dart
│       ├── screens/
│       │   ├── home_feed_screen.dart
│       │   ├── news_feed_screen.dart
│       │   ├── post_detail_screen.dart
│       │   ├── article_detail_screen.dart
│       │   ├── video_post_screen.dart
│       │   ├── poll_detail_screen.dart
│       │   ├── question_detail_screen.dart
│       │   ├── research_detail_screen.dart
│       │   ├── tender_detail_screen.dart
│       │   ├── tag_feed_screen.dart
│       │   ├── create_post_screen.dart
│       │   └── post_published_screen.dart
│       └── widgets/
│           ├── feed_card.dart
│           ├── job_card.dart
│           ├── article_card.dart
│           ├── action_row.dart
│           └── stories_row.dart
│
├── jobs/                         # Jobs feature
│   ├── data/
│   │   ├── datasources/job_remote_datasource.dart
│   │   ├── models/job_model.dart
│   │   ├── models/application_model.dart
│   │   └── repositories/job_repository_impl.dart
│   ├── domain/
│   │   ├── entities/job.dart
│   │   ├── entities/application.dart
│   │   ├── repositories/job_repository.dart
│   │   └── usecases/
│   │       ├── get_jobs.dart
│   │       ├── get_job.dart
│   │       ├── apply_to_job.dart
│   │       └── save_job.dart
│   └── presentation/
│       ├── providers/
│       │   ├── jobs_provider.dart
│       │   ├── job_detail_provider.dart
│       │   └── my_applications_provider.dart
│       ├── screens/
│       │   ├── jobs_feed_screen.dart
│       │   ├── job_details_screen.dart
│       │   ├── apply_job_screen.dart
│       │   ├── application_submitted_screen.dart
│       │   ├── my_applications_screen.dart
│       │   ├── saved_jobs_screen.dart
│       │   ├── job_alerts_screen.dart
│       │   ├── salary_calculator_screen.dart
│       │   └── resume_builder_screen.dart
│       └── widgets/
│           ├── job_card.dart
│           └── application_step.dart
│
├── experts/                      # Experts & consultations
│   ├── data/
│   │   ├── datasources/expert_remote_datasource.dart
│   │   ├── models/expert_model.dart
│   │   ├── models/consultation_model.dart
│   │   └── repositories/expert_repository_impl.dart
│   ├── domain/
│   │   ├── entities/expert.dart
│   │   ├── entities/consultation.dart
│   │   ├── repositories/expert_repository.dart
│   │   └── usecases/
│   │       ├── get_experts.dart
│   │       ├── book_consultation.dart
│   │       └── leave_review.dart
│   └── presentation/
│       ├── providers/
│       │   ├── experts_provider.dart
│       │   ├── expert_detail_provider.dart
│       │   └── consultations_provider.dart
│       ├── screens/
│       │   ├── experts_screen.dart
│       │   ├── expert_profile_screen.dart
│       │   ├── book_consultation_screen.dart
│       │   ├── consultation_history_screen.dart
│       │   ├── upcoming_consults_screen.dart
│       │   ├── consultation_detail_screen.dart
│       │   └── leave_review_screen.dart
│       └── widgets/
│           ├── expert_card.dart
│           └── consultation_card.dart
│
├── companies/                    # Companies
│   ├── data/
│   │   ├── datasources/company_remote_datasource.dart
│   │   ├── models/company_model.dart
│   │   └── repositories/company_repository_impl.dart
│   ├── domain/
│   │   ├── entities/company.dart
│   │   └── repositories/company_repository.dart
│   └── presentation/
│       ├── providers/companies_provider.dart
│       ├── screens/
│       │   ├── companies_screen.dart
│       │   ├── company_profile_screen.dart
│       │   ├── company_reviews_screen.dart
│       │   └── company_jobs_screen.dart
│       └── widgets/company_card.dart
│
├── chat/                         # Messaging
│   ├── data/
│   │   ├── datasources/message_remote_datasource.dart
│   │   ├── models/message_model.dart
│   │   ├── models/conversation_model.dart
│   │   └── repositories/message_repository_impl.dart
│   ├── domain/
│   │   ├── entities/message.dart
│   │   ├── entities/conversation.dart
│   │   └── repositories/message_repository.dart
│   └── presentation/
│       ├── providers/
│       │   ├── messages_provider.dart
│       │   └── chat_provider.dart
│       ├── screens/
│       │   ├── messages_screen.dart
│       │   ├── chat_detail_screen.dart
│       │   ├── new_message_screen.dart
│       │   ├── group_info_screen.dart
│       │   ├── voice_call_screen.dart
│       │   └── video_call_screen.dart
│       └── widgets/
│           ├── chat_bubble.dart
│           ├── message_input_bar.dart
│           ├── typing_indicator.dart
│           ├── voice_message.dart
│           └── chat_list_item.dart
│
├── notifications/                # Notifications
│   ├── data/
│   │   ├── datasources/notification_remote_datasource.dart
│   │   ├── models/notification_model.dart
│   │   └── repositories/notification_repository_impl.dart
│   ├── domain/
│   │   ├── entities/notification.dart
│   │   └── repositories/notification_repository.dart
│   └── presentation/
│       ├── providers/notifications_provider.dart
│       ├── screens/
│       │   ├── notifications_screen.dart
│       │   └── connection_requests_screen.dart
│       └── widgets/notification_item.dart
│
├── search/                       # Search & discovery
│   ├── data/
│   │   ├── datasources/search_remote_datasource.dart
│   │   └── repositories/search_repository_impl.dart
│   ├── domain/
│   │   └── repositories/search_repository.dart
│   └── presentation/
│       ├── providers/search_provider.dart
│       ├── screens/
│       │   ├── search_screen.dart
│       │   ├── search_results_screen.dart
│       │   ├── explore_screen.dart
│       │   ├── trending_screen.dart
│       │   └── empty_state_screen.dart
│       └── widgets/search_bar.dart
│
├── profile/                      # User profile
│   ├── data/
│   │   ├── datasources/user_remote_datasource.dart
│   │   ├── models/user_model.dart
│   │   └── repositories/user_repository_impl.dart
│   ├── domain/
│   │   ├── entities/user_profile.dart
│   │   ├── repositories/user_repository.dart
│   │   └── usecases/
│   │       ├── get_profile.dart
│   │       ├── update_profile.dart
│   │       └── get_analytics.dart
│   └── presentation/
│       ├── providers/
│       │   ├── user_profile_provider.dart
│       │   ├── followers_provider.dart
│       │   └── analytics_provider.dart
│       ├── screens/
│       │   ├── profile_screen.dart
│       │   ├── edit_profile_screen.dart
│       │   ├── followers_screen.dart
│       │   ├── saved_posts_screen.dart
│       │   ├── activity_log_screen.dart
│       │   ├── my_posts_screen.dart
│       │   ├── my_articles_screen.dart
│       │   ├── endorsements_screen.dart
│       │   ├── recommendations_screen.dart
│       │   ├── profile_views_screen.dart
│       │   └── analytics_screen.dart
│       └── widgets/
│           ├── profile_header.dart
│           ├── stats_grid.dart
│           └── skill_chip.dart
│
├── economic/                     # Economic data
│   ├── data/
│   │   ├── datasources/economic_remote_datasource.dart
│   │   ├── models/
│   │   │   ├── currency_model.dart
│   │   │   ├── commodity_model.dart
│   │   │   ├── stock_model.dart
│   │   │   └── economic_event_model.dart
│   │   └── repositories/economic_repository_impl.dart
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── currency.dart
│   │   │   ├── commodity.dart
│   │   │   └── stock.dart
│   │   └── repositories/economic_repository.dart
│   └── presentation/
│       ├── providers/
│       │   ├── dashboard_provider.dart
│       │   ├── currency_detail_provider.dart
│       │   └── calendar_provider.dart
│       ├── screens/
│       │   ├── dashboard_screen.dart
│       │   ├── economic_calendar_screen.dart
│       │   ├── currency_detail_screen.dart
│       │   ├── currency_converter_screen.dart
│       │   ├── gold_prices_screen.dart
│       │   ├── oil_prices_screen.dart
│       │   ├── stock_market_screen.dart
│       │   ├── stock_detail_screen.dart
│       │   ├── crypto_prices_screen.dart
│       │   └── inflation_calculator_screen.dart
│       └── widgets/
│           ├── market_card.dart
│           ├── currency_row.dart
│           ├── price_chart.dart
│           └── calendar_event_card.dart
│
├── investment/                   # Investment opportunities
│   ├── data/
│   │   ├── datasources/investment_remote_datasource.dart
│   │   ├── models/investment_model.dart
│   │   └── repositories/investment_repository_impl.dart
│   ├── domain/
│   │   ├── entities/investment.dart
│   │   └── repositories/investment_repository.dart
│   └── presentation/
│       ├── providers/
│       │   ├── investments_provider.dart
│       │   └── portfolio_provider.dart
│       ├── screens/
│       │   ├── investment_screen.dart
│       │   ├── investment_detail_screen.dart
│       │   ├── portfolio_screen.dart
│       │   └── roi_calculator_screen.dart
│       └── widgets/investment_card.dart
│
├── training/                     # Training courses
│   ├── data/
│   │   ├── datasources/training_remote_datasource.dart
│   │   ├── models/course_model.dart
│   │   └── repositories/training_repository_impl.dart
│   ├── domain/
│   │   ├── entities/course.dart
│   │   └── repositories/training_repository.dart
│   └── presentation/
│       ├── providers/
│       │   ├── courses_provider.dart
│       │   └── course_detail_provider.dart
│       ├── screens/
│       │   ├── training_screen.dart
│       │   ├── course_detail_screen.dart
│       │   ├── lesson_player_screen.dart
│       │   ├── quiz_screen.dart
│       │   ├── certificate_screen.dart
│       │   └── my_courses_screen.dart
│       └── widgets/
│           ├── course_card.dart
│           └── lesson_item.dart
│
├── events/                       # Events
│   ├── data/
│   │   ├── datasources/event_remote_datasource.dart
│   │   ├── models/event_model.dart
│   │   └── repositories/event_repository_impl.dart
│   ├── domain/
│   │   ├── entities/event.dart
│   │   └── repositories/event_repository.dart
│   └── presentation/
│       ├── providers/events_provider.dart
│       ├── screens/
│       │   ├── events_screen.dart
│       │   ├── event_detail_screen.dart
│       │   ├── event_map_screen.dart
│       │   ├── my_events_screen.dart
│       │   └── event_registered_screen.dart
│       └── widgets/event_card.dart
│
├── wallet/                       # Wallet & payments
│   ├── data/
│   │   ├── datasources/wallet_remote_datasource.dart
│   │   ├── models/
│   │   │   ├── transaction_model.dart
│   │   │   └── subscription_model.dart
│   │   └── repositories/wallet_repository_impl.dart
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── wallet.dart
│   │   │   └── transaction.dart
│   │   └── repositories/wallet_repository.dart
│   └── presentation/
│       ├── providers/wallet_provider.dart
│       ├── screens/
│       │   ├── wallet_screen.dart
│       │   ├── add_funds_screen.dart
│       │   ├── withdraw_screen.dart
│       │   ├── transaction_detail_screen.dart
│       │   ├── subscription_screen.dart
│       │   └── payment_methods_screen.dart
│       └── widgets/
│           ├── balance_card.dart
│           └── transaction_item.dart
│
└── settings/                     # Settings
    ├── data/
    │   ├── datasources/settings_remote_datasource.dart
    │   └── repositories/settings_repository_impl.dart
    ├── domain/
    │   └── repositories/settings_repository.dart
    └── presentation/
        ├── providers/
        │   ├── settings_provider.dart
        │   └── notification_settings_provider.dart
        ├── screens/
        │   ├── settings_screen.dart
        │   ├── language_settings_screen.dart
        │   ├── theme_settings_screen.dart
        │   ├── notification_settings_screen.dart
        │   ├── privacy_settings_screen.dart
        │   ├── security_settings_screen.dart
        │   ├── blocked_users_screen.dart
        │   ├── help_center_screen.dart
        │   ├── faq_screen.dart
        │   ├── contact_support_screen.dart
        │   ├── about_screen.dart
        │   └── account_deletion_screen.dart
        └── widgets/
            ├── settings_item.dart
            └── settings_section.dart
```

---

## 5. generated/ — Generated Code

```
lib/generated/
├── l10n/                         # Localization
│   ├── app_en.arb
│   ├── app_ar.arb
│   ├── app_localizations.dart
│   ├── app_localizations_en.dart
│   └── app_localizations_ar.dart
└── models/                       # JSON serializable models
    ├── user_model.g.dart
    ├── post_model.g.dart
    └── ...
```

---

## 6. assets/

```
assets/
├── images/                       # App images
│   ├── logo.png
│   ├── logo@2x.png
│   ├── logo@3x.png
│   ├── onboarding/
│   │   ├── onboarding_1.png
│   │   ├── onboarding_2.png
│   │   └── onboarding_3.png
│   └── illustrations/
│       ├── empty_state.svg
│       └── error.svg
├── icons/                        # Custom SVG icons
│   ├── midan_logo.svg
│   └── verified_badge.svg
└── fonts/                        # Custom fonts (if bundled)
    ├── Inter-Regular.ttf
    ├── Inter-Medium.ttf
    ├── Inter-SemiBold.ttf
    ├── Inter-Bold.ttf
    └── IBMPlexSansArabic-*.ttf
```

> Note: Prefer using `google_fonts` package to avoid bundling font files.

---

## 7. test/

```
test/
├── core/                         # Core tests
│   ├── widgets/
│   │   ├── midan_avatar_test.dart
│   │   ├── primary_button_test.dart
│   │   └── ...
│   ├── services/
│   │   ├── api_client_test.dart
│   │   └── ...
│   └── utils/
│       ├── date_utils_test.dart
│       └── ...
├── features/                     # Feature tests
│   ├── auth/
│   │   ├── providers/
│   │   │   └── auth_provider_test.dart
│   │   └── screens/
│   │       └── login_screen_test.dart
│   ├── feed/
│   │   └── providers/
│   │       └── feed_provider_test.dart
│   └── ...
└── helpers/                      # Test helpers
    ├── test_helpers.dart
    ├── mock_data.dart
    └── mock_services.dart
```

---

## 8. integration_test/

```
integration_test/
├── auth_flow_test.dart           # Full login flow
├── create_post_test.dart         # Create & publish post
├── job_application_test.dart     # Apply to job
├── consultation_booking_test.dart # Book expert
├── wallet_test.dart              # Wallet operations
└── navigation_test.dart          # Navigation between all screens
```

---

## 9. Configuration Files

### 9.1 pubspec.yaml (key sections)

```yaml
name: midan
description: Iraqi Economic & Professional Platform
version: 1.0.0+1

environment:
  sdk: '>=3.5.0 <4.0.0'
  flutter: '>=3.24.0'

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
  socket_io_client: ^3.0.0

  # Storage
  shared_preferences: ^2.2.3
  flutter_secure_storage: ^9.2.2
  hive: ^2.2.3
  hive_flutter: ^1.1.0

  # UI
  google_fonts: ^6.2.1
  cached_network_image: ^3.3.1
  lucide_icons: ^0.455.0
  flutter_svg: ^2.0.10
  shimmer: ^3.0.0
  fl_chart: ^0.68.0
  pinput: ^5.0.0

  # Utils
  intl: ^0.19.0
  url_launcher: ^6.3.0
  image_picker: ^1.1.2
  file_picker: ^8.0.7
  connectivity_plus: ^6.0.3

  # Push notifications
  firebase_messaging: ^15.0.4
  flutter_local_notifications: ^17.2.2

  # Auth
  local_auth: ^2.3.0

  # Maps (for event map)
  google_maps_flutter: ^2.7.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  integration_test:
    sdk: flutter
  flutter_lints: ^4.0.0
  build_runner: ^2.4.11
  json_serializable: ^6.8.0
  hive_generator: ^2.0.1
  mockito: ^5.4.4
  mocktail: ^1.0.4

flutter:
  uses-material-design: true
  generate: true
  assets:
    - assets/images/
    - assets/icons/
```

### 9.2 analysis_options.yaml

```yaml
include: package:flutter_lints/flutter.yaml

linter:
  rules:
    prefer_const_constructors: true
    prefer_const_literals_to_create_immutables: true
    avoid_print: true
    require_trailing_commas: true
    prefer_single_quotes: true
    sort_child_properties_last: true
    use_key_in_widget_constructors: true
    avoid_unnecessary_containers: true

analyzer:
  exclude:
    - "**/*.g.dart"
    - "**/*.freezed.dart"
  errors:
    invalid_annotation_target: ignore
```

### 9.3 l10n.yaml

```yaml
arb-dir: lib/generated/l10n
template-arb-file: app_en.arb
output-localization-file: app_localizations.dart
```

---

## 10. File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Dart files | `snake_case.dart` | `home_feed_screen.dart` |
| Classes | `PascalCase` | `HomeFeedScreen` |
| Constants | `camelCase` | `defaultPadding` |
| Private members | `_camelCase` | `_isLoading` |
| Enums | `PascalCase` | `AuthStatus` |
| Extensions | `PascalCase` | `StringExt` |
| Test files | `*_test.dart` | `auth_provider_test.dart` |

---

## 11. Import Ordering

```dart
// 1. Dart SDK
import 'dart:async';
import 'dart:io';

// 2. Flutter
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

// 3. Third-party packages
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:cached_network_image/cached_network_image.dart';

// 4. App (core)
import 'package:midan/core/theme/midan_colors.dart';
import 'package:midan/core/widgets/midan_avatar.dart';

// 5. App (features)
import 'package:midan/features/feed/providers/feed_provider.dart';

// 6. Relative (same feature only)
import 'widgets/feed_card.dart';
```

---

## 12. Dependency Injection

### Using Riverpod for DI

```dart
// Services are registered as providers
final apiClientProvider = Provider<Dio>((ref) {
  final dio = Dio(BaseOptions(
    baseUrl: AppConstants.apiBaseUrl,
    connectTimeout: Duration(seconds: 30),
  ));
  dio.interceptors.add(AuthInterceptor(ref));
  return dio;
});

// Repositories depend on services
final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepositoryImpl(
    remoteDataSource: AuthRemoteDataSource(ref.read(apiClientProvider)),
    localDataSource: AuthLocalDataSource(ref.read(storageProvider)),
  );
});

// Use cases depend on repositories
final loginUseCaseProvider = Provider<LoginUseCase>((ref) {
  return LoginUseCase(ref.read(authRepositoryProvider));
});

// Notifiers depend on use cases
final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(
    loginUseCase: ref.read(loginUseCaseProvider),
    registerUseCase: ref.read(registerUseCaseProvider),
  );
});
```

---

## 13. Build Configuration

### 13.1 Environment Files

```
lib/core/constants/
├── env_dev.dart                  # Development
├── env_staging.dart              # Staging
└── env_prod.dart                 # Production
```

### 13.2 flavors (Android)

```gradle
// android/app/build.gradle
flavorDimensions "default"
productFlavors {
    dev {
        applicationIdSuffix ".dev"
        versionNameSuffix "-dev"
    }
    staging {
        applicationIdSuffix ".staging"
    }
    production {
        // No suffix
    }
}
```

---

*Folder structure follows Clean Architecture · Last updated: July 2026*
