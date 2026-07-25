# 05 — Navigation Map

> Complete navigation graph for all 121 Midan screens. Defines routes, transitions, and tab structure.

---

## 1. Navigation Architecture

### 1.1 Bottom Navigation Tabs (5)

| Tab | Default Screen | Screens in Tab |
|-----|---------------|----------------|
| 🏠 Home | `home` | home, news, jobs, post-detail, article-detail, video-post, poll-detail, question-detail, research-detail, tender-detail, tag-feed, loading, trending |
| 🧭 Explore | `explore` | explore, search, search-results, experts, companies, dashboard, calendar, currency-detail, currency-converter, gold-prices, oil-prices, stock-market, stock-detail, crypto-prices, inflation-calculator, investment, investment-detail, training, course-detail, lesson-player, quiz, certificate, my-courses, events, event-detail, event-map, wallet, add-funds, withdraw, transaction-detail, subscription, payment-methods, portfolio, roi-calculator, empty |
| ➕ Post (FAB) | `create-post` | create-post, post-published |
| 🔔 Notifications | `notifications` | notifications, connections, messages, chat, new-message, group-info, voice-call, video-call, share-sheet |
| 👤 Profile | `profile` | profile, edit-profile, saved, followers, activity-log, my-posts, my-articles, endorsements, recommendations, profile-views, analytics, settings, language-settings, theme-settings, notification-settings, privacy-settings, security-settings, blocked-users, help-center, faq, contact-support, about, account-deletion, verification-request, verification-status, become-expert, refer-friends, achievements |

### 1.2 Modal Screens (no tab change)

- `share-sheet` (bottom sheet)
- `create-post` (full-screen modal)
- `voice-call`, `video-call` (full-screen overlay)

### 1.3 Fullscreen Flows (no bottom nav)

- Onboarding: `splash`, `onboarding-1/2/3`, `language`, `welcome`
- Auth: `login`, `register`, `otp`, `forgot-password`, `reset-password`, `new-password`, `biometric-setup`, `profile-setup`, `interests`, `email-verified`, `account-created`, `permissions`
- Success states: `post-published`, `application-submitted`, `event-registered`
- Calls: `voice-call`, `video-call`

---

## 2. Complete Navigation Graph

### 2.1 Onboarding & Auth Subgraph

```
                    ┌─────────────┐
                    │   splash    │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ onboarding-1│
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ onboarding-2│
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ onboarding-3│──── skip ────┐
                    └──────┬──────┘              │
                           │                     │
                    ┌──────▼──────┐       ┌──────▼──────┐
                    │  language   │◄──────┤   welcome   │
                    └──────┬──────┘       └──────┬──────┘
                           │                     │
                           └─────────────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
              ┌─────▼─────┐               ┌──────▼──────┐
              │   login   │               │  register   │
              └─────┬─────┘               └──────┬──────┘
                    │                            │
        ┌───────────┼───────────┐               │
        │           │           │               │
   ┌────▼────┐ ┌───▼────┐ ┌───▼────┐    ┌──────▼──────┐
   │ forgot  │ │ google │ │ apple  │    │ email-verif │
   │password │ │  sso   │ │  sso   │    └──────┬──────┘
   └────┬────┘ └───┬────┘ └───┬────┘           │
        │          │          │          ┌─────▼─────┐
   ┌────▼────┐     │          │          │    otp    │
   │  reset  │     │          │          └─────┬─────┘
   │password │     │          │                │
   └────┬────┘     │          │          ┌─────▼──────┐
        │          │          │          │ profile-   │
   ┌────▼────┐     │          │          │  setup     │
   │  new    │     │          │          └─────┬──────┘
   │password │     │          │                │
   └────┬────┘     │          │          ┌─────▼─────┐
        │          │          │          │ interests │
        └──────────┴──────────┘          └─────┬─────┘
                    │                          │
                    └──────────┬───────────────┘
                               │
                        ┌──────▼──────┐
                        │  account-   │
                        │  created    │
                        └──────┬──────┘
                               │
                        ┌──────▼──────┐
                        │ permissions │
                        └──────┬──────┘
                               │
                        ┌──────▼──────┐
                        │ biometric-  │
                        │   setup     │
                        └──────┬──────┘
                               │
                        ┌──────▼──────┐
                        │    home     │ ✅
                        └─────────────┘
```

### 2.2 Home Tab Navigation

```
                         ┌─────────────┐
                         │    home     │
                         └──────┬──────┘
                                │
          ┌─────────────────────┼─────────────────────┐
          │                     │                     │
     tap news card        tap job card          tap article card
          │                     │                     │
   ┌──────▼──────┐       ┌──────▼──────┐       ┌──────▼──────┐
   │ post-detail │       │ job-details │       │article-detail│
   └──────┬──────┘       └──────┬──────┘       └─────────────┘
          │                     │
     tap author              apply now
          │                     │
   ┌──────▼──────┐       ┌──────▼──────┐
   │   profile   │       │  apply-job  │
   └─────────────┘       └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ application-│
                         │  submitted  │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │my-applications│
                         └─────────────┘
```

### 2.3 Feed Category Navigation

```
                    ┌─────────────┐
                    │    home     │
                    └──────┬──────┘
                           │ tap category
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐      ┌─────▼─────┐      ┌────▼────┐
   │  news   │      │   jobs    │      │ experts │
   └────┬────┘      └─────┬─────┘      └────┬────┘
        │                 │                 │
   tap article       tap job          tap expert
        │                 │                 │
   ┌────▼──────┐    ┌────▼──────┐    ┌─────▼─────┐
   │article-   │    │job-details│    │  expert-  │
   │  detail   │    └───────────┘    │  profile  │
   └───────────┘                     └─────┬─────┘
                                           │
                                     book consultation
                                           │
                                    ┌──────▼──────┐
                                    │ book-consult│
                                    └──────┬──────┘
                                           │
                                    ┌──────▼──────┐
                                    │upcoming-    │
                                    │consults     │
                                    └──────┬──────┘
                                           │
                                       join call
                                           │
                              ┌────────────┴────────────┐
                              │                         │
                       ┌──────▼──────┐           ┌──────▼──────┐
                       │ video-call  │           │ voice-call  │
                       └─────────────┘           └─────────────┘
```

### 2.4 Explore Tab Navigation

```
                         ┌─────────────┐
                         │   explore   │
                         └──────┬──────┘
                                │
    ┌──────────┬──────────┬─────┴─────┬──────────┬──────────┐
    │          │          │           │          │          │
┌───▼───┐ ┌───▼───┐ ┌────▼────┐ ┌────▼────┐ ┌───▼───┐ ┌───▼───┐
│search │ │trending│ │dashboard│ │experts  │ │events │ │training│
└───┬───┘ └───┬───┘ └────┬────┘ └────┬────┘ └───┬───┘ └───┬───┘
    │         │          │           │          │         │
    │    tap tag      tap item   tap expert  tap event  tap course
    │         │          │           │          │         │
    │    ┌────▼────┐ ┌───▼────┐ ┌───▼────┐ ┌───▼────┐ ┌───▼────┐
    │    │tag-feed │ │currency│ │expert- │ │event-  │ │course- │
    │    └─────────┘ │detail  │ │profile │ │detail  │ │detail  │
    │                └────────┘ └────────┘ └────┬───┘ └────┬───┘
    │                                             │         │
    │                                        register    enroll
    │                                             │         │
    │                                       ┌─────▼────┐ ┌──▼──────┐
    │                                       │event-    │ │lesson-  │
    │                                       │registered│ │player  │
    │                                       └──────────┘ └────┬───┘
    │                                                         │
    │                                                       next lesson
    │                                                         │
    │                                                  ┌──────▼──────┐
    │                                                  │    quiz     │
    │                                                  └──────┬──────┘
    │                                                         │
    │                                                    complete
    │                                                         │
    └─────────────────────────────────────────────────►┌─────▼─────┐
                                                       │certificate│
                                                       └───────────┘
```

### 2.5 Messages Tab Navigation

```
                    ┌─────────────┐
                    │  messages   │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        tap chat      new message   connection requests
              │            │            │
       ┌──────▼──────┐ ┌───▼────┐ ┌────▼─────┐
       │    chat     │ │  new-  │ │connections│
       └──────┬──────┘ │message │ └──────────┘
              │        └────────┘
    ┌─────────┼─────────┐
    │         │         │
  call      group    send media
    │         │         │
┌───▼───┐ ┌───▼────┐    │
│voice- │ │ group- │    │
│call   │ │ info   │    │
└───────┘ └────────┘    │
                   ┌────▼────┐
                   │share-   │
                   │sheet    │
                   └─────────┘
```

### 2.6 Profile Tab Navigation

```
                         ┌─────────────┐
                         │   profile   │
                         └──────┬──────┘
                                │
       ┌────────────┬───────────┼───────────┬────────────┐
       │            │           │           │            │
  edit profile   followers    my posts    saved       settings
       │            │           │           │            │
┌──────▼──────┐ ┌───▼────┐ ┌───▼────┐ ┌───▼────┐ ┌─────▼─────┐
│edit-profile │ │followers│ │my-posts│ │ saved  │ │ settings  │
└─────────────┘ └────────┘ └────────┘ └────────┘ └─────┬─────┘
                                                        │
                              ┌─────────────────────────┼────────────────┐
                              │                         │                │
                       ┌──────▼──────┐          ┌───────▼───────┐  ┌─────▼─────┐
                       │language-set │          │notification-  │  │ privacy-  │
                       │  tings      │          │settings       │  │ settings  │
                       └─────────────┘          └───────────────┘  └─────┬─────┘
                                                                                  │
                                                                          ┌───────▼───────┐
                                                                          │security-      │
                                                                          │settings       │
                                                                          └───────┬───────┘
                                                                                  │
                                                                          ┌───────▼───────┐
                                                                          │blocked-users  │
                                                                          └───────────────┘
```

### 2.7 Settings Deep Navigation

```
                    ┌─────────────┐
                    │  settings   │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐      ┌──────▼──────┐    ┌──────▼──────┐
   │language │      │theme-settings│    │notification-│
   │settings │      │             │    │settings     │
   └─────────┘      └─────────────┘    └─────────────┘
        │
   ┌────▼────┐
   │privacy- │
   │settings │
   └────┬────┘
        │
   ┌────▼────┐
   │security-│
   │settings │
   └────┬────┘
        │
   ┌────▼────┐
   │blocked- │
   │users    │
   └─────────┘

   ┌─────────┐
   │help-    │
   │center   │
   └────┬────┘
        │
   ┌────▼────┐
   │   faq   │
   └─────────┘

   ┌─────────┐
   │contact- │
   │support  │
   └─────────┘

   ┌─────────┐
   │  about  │
   └─────────┘

   ┌─────────┐
   │account- │
   │deletion │
   └─────────┘
```

---

## 3. Route Definitions (go_router)

### 3.1 Route Constants

```dart
// lib/core/navigation/routes.dart
class Routes {
  // Onboarding
  static const splash = '/splash';
  static const onboarding1 = '/onboarding/1';
  static const onboarding2 = '/onboarding/2';
  static const onboarding3 = '/onboarding/3';
  static const language = '/language';
  static const welcome = '/welcome';
  static const permissions = '/permissions';

  // Auth
  static const login = '/login';
  static const register = '/register';
  static const otp = '/otp';
  static const forgotPassword = '/forgot-password';
  static const resetPassword = '/reset-password';
  static const newPassword = '/new-password';
  static const biometricSetup = '/biometric-setup';
  static const profileSetup = '/profile-setup';
  static const interests = '/interests';
  static const emailVerified = '/email-verified';
  static const accountCreated = '/account-created';

  // Main tabs
  static const home = '/home';
  static const explore = '/explore';
  static const notifications = '/notifications';
  static const profile = '/profile';

  // Feed
  static const news = '/news';
  static const jobs = '/jobs';
  static const experts = '/experts';
  static const companies = '/companies';
  static const trending = '/trending';
  static const postDetail = '/post/:id';
  static const articleDetail = '/article/:id';
  static const videoPost = '/video/:id';
  static const pollDetail = '/poll/:id';
  static const questionDetail = '/question/:id';
  static const researchDetail = '/research/:id';
  static const tenderDetail = '/tender/:id';
  static const tagFeed = '/tag/:tag';

  // Search & Discovery
  static const search = '/search';
  static const searchResults = '/search/results';
  static const createPost = '/create-post';
  static const postPublished = '/post-published';
  static const empty = '/empty';

  // Messages
  static const messages = '/messages';
  static const chat = '/chat/:id';
  static const newMessage = '/new-message';
  static const groupInfo = '/group/:id';
  static const voiceCall = '/voice-call/:id';
  static const videoCall = '/video-call/:id';
  static const connections = '/connections';
  static const shareSheet = '/share';

  // Profile
  static const editProfile = '/edit-profile';
  static const companyProfile = '/company/:id';
  static const saved = '/saved';
  static const followers = '/followers';
  static const activityLog = '/activity-log';
  static const myPosts = '/my-posts';
  static const myArticles = '/my-articles';
  static const endorsements = '/endorsements';
  static const recommendations = '/recommendations';
  static const profileViews = '/profile-views';
  static const analytics = '/analytics';

  // Jobs & Experts
  static const jobDetails = '/job/:id';
  static const applyJob = '/apply-job/:id';
  static const applicationSubmitted = '/application-submitted';
  static const myApplications = '/my-applications';
  static const savedJobs = '/saved-jobs';
  static const jobAlerts = '/job-alerts';
  static const salaryCalculator = '/salary-calculator';
  static const resumeBuilder = '/resume-builder';
  static const expertProfile = '/expert/:id';
  static const bookConsult = '/book-consult/:id';
  static const consultationHistory = '/consultation-history';
  static const upcomingConsults = '/upcoming-consults';
  static const consultationDetail = '/consultation/:id';
  static const leaveReview = '/review/:id';
  static const companyReviews = '/company/:id/reviews';
  static const companyJobs = '/company/:id/jobs';

  // Economic
  static const dashboard = '/dashboard';
  static const calendar = '/calendar';
  static const currencyDetail = '/currency/:pair';
  static const currencyConverter = '/currency-converter';
  static const goldPrices = '/gold';
  static const oilPrices = '/oil';
  static const stockMarket = '/stocks';
  static const stockDetail = '/stock/:symbol';
  static const cryptoPrices = '/crypto';
  static const inflationCalculator = '/inflation';

  // Investment
  static const investment = '/investment';
  static const investmentDetail = '/investment/:id';
  static const portfolio = '/portfolio';
  static const roiCalculator = '/roi';

  // Training
  static const training = '/training';
  static const courseDetail = '/course/:id';
  static const lessonPlayer = '/lesson/:id';
  static const quiz = '/quiz/:id';
  static const certificate = '/certificate/:id';
  static const myCourses = '/my-courses';

  // Events
  static const events = '/events';
  static const eventDetail = '/event/:id';
  static const eventMap = '/event-map';
  static const myEvents = '/my-events';
  static const eventRegistered = '/event-registered';

  // Wallet
  static const wallet = '/wallet';
  static const addFunds = '/add-funds';
  static const withdraw = '/withdraw';
  static const transactionDetail = '/transaction/:id';
  static const subscription = '/subscription';
  static const paymentMethods = '/payment-methods';

  // Settings
  static const settings = '/settings';
  static const languageSettings = '/settings/language';
  static const themeSettings = '/settings/theme';
  static const notificationSettings = '/settings/notifications';
  static const privacySettings = '/settings/privacy';
  static const securitySettings = '/settings/security';
  static const blockedUsers = '/settings/blocked';
  static const helpCenter = '/help';
  static const faq = '/faq';
  static const contactSupport = '/contact-support';
  static const about = '/about';
  static const accountDeletion = '/account-deletion';

  // Misc
  static const verificationRequest = '/verification-request';
  static const verificationStatus = '/verification-status';
  static const becomeExpert = '/become-expert';
  static const referFriends = '/refer-friends';
  static const achievements = '/achievements';
}
```

### 3.2 Router Configuration

```dart
// lib/core/navigation/app_router.dart
final goRouter = GoRouter(
  initialLocation: Routes.splash,
  routes: [
    // Shell route for tabbed screens (preserves bottom nav)
    ShellRoute(
      builder: (context, state, child) => MainShell(child: child),
      routes: [
        GoRoute(path: Routes.home, builder: (_, __) => HomeFeedScreen()),
        GoRoute(path: Routes.explore, builder: (_, __) => ExploreScreen()),
        GoRoute(path: Routes.notifications, builder: (_, __) => NotificationsScreen()),
        GoRoute(path: Routes.profile, builder: (_, __) => ProfileScreen()),

        // Sub-routes within tabs
        GoRoute(path: Routes.news, builder: (_, __) => NewsFeedScreen()),
        GoRoute(path: Routes.jobs, builder: (_, __) => JobsFeedScreen()),
        GoRoute(path: Routes.experts, builder: (_, __) => ExpertsScreen()),
        // ... all tab sub-routes
      ],
    ),

    // Fullscreen routes (no bottom nav)
    GoRoute(path: Routes.splash, builder: (_, __) => SplashScreen()),
    GoRoute(path: Routes.onboarding1, builder: (_, __) => OnboardingScreen1()),
    // ... onboarding routes

    GoRoute(path: Routes.login, builder: (_, __) => LoginScreen()),
    GoRoute(path: Routes.register, builder: (_, __) => RegisterScreen()),
    // ... auth routes

    // Detail routes with parameters
    GoRoute(
      path: Routes.postDetail,
      builder: (_, state) => PostDetailScreen(postId: state.pathParameters['id']!),
    ),
    GoRoute(
      path: Routes.jobDetails,
      builder: (_, state) => JobDetailsScreen(jobId: state.pathParameters['id']!),
    ),
    // ... all detail routes

    // Modal routes
    GoRoute(
      path: Routes.createPost,
      pageBuilder: (_, __) => CustomTransitionPage(
        child: CreatePostScreen(),
        transitionsBuilder: (_, animation, __, child) =>
            SlideTransition(
              position: Tween<Offset>(begin: Offset(0, 1), end: Offset.zero)
                  .animate(animation),
              child: child,
            ),
      ),
    ),
  ],
  errorBuilder: (_, __) => NotFoundScreen(),
);
```

---

## 4. Navigation Patterns

### 4.1 Push (default)

```dart
context.push(Routes.jobDetails.replace(':id', job.id));
```

### 4.2 Replace (no back)

```dart
context.pushReplacement(Routes.home);
```

### 4.3 Clear Stack & Push

```dart
context.go(Routes.home); // clears entire stack
```

### 4.4 Pop

```dart
context.pop(); // go back
```

### 4.5 Pop Until

```dart
context.go(Routes.home); // navigate to root
```

### 4.6 Deep Link

```dart
// Handle deep links like midan://post/123
GoRouter.of(context).go('/post/123');
```

---

## 5. Transition Animations

| From | To | Animation |
|------|-----|-----------|
| Any → Detail | Push | Slide from right (LTR) / left (RTL) |
| Any → Modal (bottom sheet) | Push | Slide up |
| Any → Fullscreen modal | Push | Fade + scale |
| Tab switch | - | Fade (no animation) |
| Detail → Back | Pop | Slide to left (LTR) / right (RTL) |
| Onboarding slides | - | Slide horizontal |

### Flutter Implementation

```dart
CustomTransitionPage(
  child: screen,
  transitionsBuilder: (context, animation, secondaryAnimation, child) {
    return SlideTransition(
      position: Tween<Offset>(
        begin: const Offset(1, 0), // slide from right
        end: Offset.zero,
      ).animate(CurvedAnimation(
        parent: animation,
        curve: Curves.fastOutSlowIn,
      )),
      child: child,
    );
  },
)
```

---

## 6. Navigation Guards

### 6.1 Auth Guard

```dart
// Redirect to login if not authenticated
GoRoute(
  path: Routes.home,
  redirect: (context, state) {
    final isLoggedIn = ref.read(authProvider).isLoggedIn;
    if (!isLoggedIn) return Routes.login;
    return null;
  },
  builder: (_, __) => HomeFeedScreen(),
),
```

### 6.2 Onboarding Guard

```dart
// Show onboarding on first launch
GoRoute(
  path: Routes.splash,
  redirect: (context, state) {
    final hasSeenOnboarding = prefs.getBool('onboarding_complete') ?? false;
    final isLoggedIn = ref.read(authProvider).isLoggedIn;
    if (!hasSeenOnboarding) return Routes.onboarding1;
    if (!isLoggedIn) return Routes.login;
    return Routes.home;
  },
),
```

---

## 7. Deep Linking Configuration

### 7.1 Supported Deep Links

| URI Pattern | Target Screen |
|-------------|---------------|
| `midan://post/{id}` | Post Detail |
| `midan://job/{id}` | Job Details |
| `midan://event/{id}` | Event Detail |
| `midan://course/{id}` | Course Detail |
| `midan://expert/{id}` | Expert Profile |
| `midan://company/{id}` | Company Profile |
| `midan://tag/{tag}` | Tag Feed |
| `midan://chat/{id}` | Chat Detail |
| `midan://wallet` | Wallet |
| `midan://dashboard` | Economic Dashboard |

### 7.2 Flutter Setup

```dart
// AndroidManifest.xml
<intent-filter>
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="midan" />
</intent-filter>

// iOS Info.plist
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>midan</string>
    </array>
  </dict>
</array>
```

---

## 8. Navigation Statistics

| Metric | Value |
|--------|-------|
| Total Routes | 121 |
| Tab Routes | 4 (main) + 30 (sub) |
| Detail Routes (with params) | 28 |
| Modal Routes | 8 |
| Auth-guarded Routes | 95 |
| Public Routes | 26 (onboarding, auth) |

---

*Navigation graph covers all 121 screens · Last updated: July 2026*
