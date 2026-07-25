# 07 — Flutter Widget Tree

> Widget tree structure for each Midan screen. Shows the hierarchy of widgets needed to build each screen in Flutter.

---

## 1. Widget Tree Conventions

### Notation
```
WidgetName (property: value)
├── ChildWidget
├── ChildWidget
│   └── GrandchildWidget
└── ChildWidget
```

### Common Patterns

#### Screen Scaffold
```
Scaffold
├── appBar: GlassHeader (preferredSize: 60)
│   └── Row
│       ├── NavBack (IconButton)
│       ├── Text (title)
│       └── ActionsRow (IconButtons)
├── body: ScreenWrapper (scrollable: true)
│   └── Column
│       └── Content...
└── bottomNavigationBar: BottomNav (activeIndex: 0)
```

#### List Screen
```
Scaffold
├── appBar: GlassHeader
├── body: RefreshIndicator
│   └── CustomScrollView
│       ├── SliverToBoxAdapter (categories)
│       └── SliverList (items)
└── bottomNavigationBar: BottomNav
```

---

## 2. Onboarding & Auth Widget Trees

### 2.1 SplashScreen

```
Scaffold (backgroundColor: primary)
└── Stack
    ├── Positioned (decorative circles)
    ├── Center
    │   └── Column
    │       ├── AnimatedContainer (logo, 96x96)
    │       │   └── Text ("M", fontSize: 48, color: white)
    │       ├── SizedBox (height: 24)
    │       ├── Text ("Midan", fontSize: 30, bold)
    │       └── Text ("منصة ميدان", fontFamily: arabic)
    └── Positioned (bottom: 80)
        └── Column
            ├── CircularProgressIndicator (color: white)
            └── Text ("Loading...")
```

### 2.2 OnboardingScreen1

```
Scaffold (backgroundColor: background)
└── SafeArea
    └── Column
        ├── Align (alignment: topRight)
        │   └── TextButton ("Skip")
        ├── Expanded
        │   └── Center
        │       └── Stack (illustration)
        │           ├── Container (gradient bg)
        │           └── GridView (3x3 icon grid)
        ├── Column (text content)
        │   ├── PageIndicator (dots)
        │   ├── Text ("Iraq's Economy in Your Hands", h2)
        │   └── Text (description, body)
        └── Padding
            └── PrimaryButton ("Next", fullWidth: true)
```

### 2.3 LoginScreen

```
Scaffold
└── SafeArea
    └── Padding (horizontal: 24)
        └── Column
            ├── SizedBox (height: 48)
            ├── MidanLogo (size: 56, withText: true)
            ├── Text ("Welcome Back", h1)
            ├── Text ("Sign in to continue", caption)
            ├── SizedBox (height: 32)
            ├── Form
            │   ├── MidanTextField (label: "Email", keyboardType: email)
            │   ├── SizedBox (height: 12)
            │   ├── MidanTextField (label: "Password", obscureText: true, suffix: eyeIcon)
            │   └── Align (alignment: centerRight)
            │       └── TextButton ("Forgot?")
            ├── SizedBox (height: 8)
            ├── PrimaryButton ("Sign In", fullWidth: true)
            ├── SizedBox (height: 20)
            ├── Row (divider)
            │   ├── Divider (expanded)
            │   ├── Text ("OR")
            │   └── Divider (expanded)
            ├── SizedBox (height: 16)
            ├── Row
            │   ├── SocialButton (Google)
            │   └── SocialButton (Apple)
            ├── Spacer
            └── RichText ("Don't have an account? Sign up")
```

### 2.4 OTPScreen

```
Scaffold
└── SafeArea
    └── Padding (horizontal: 24)
        └── Column
            ├── NavBack
            ├── Container (icon: lock, 64x64, primary/10)
            ├── Text ("Verification", h1)
            ├── Text ("We sent a 4-digit code to...", body)
            ├── SizedBox (height: 32)
            ├── OTPInput (length: 4)
            ├── SizedBox (height: 24)
            ├── Row (resend timer)
            │   ├── Text ("Didn't get the code?")
            │   └── TextButton ("Resend (45)")
            ├── Spacer
            └── PrimaryButton ("Verify")
```

---

## 3. Home Feed Widget Trees

### 3.1 HomeFeedScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row
│       ├── MidanLogo (size: 32, withText: true)
│       └── Row
│           ├── MidanIconButton (icon: search)
│           ├── MidanIconButton (icon: bell, badge: 5)
│           └── MidanIconButton (icon: message, badge: 2)
├── body: RefreshIndicator
│   └── CustomScrollView
│       ├── SliverToBoxAdapter
│       │   └── StoriesRow (horizontal scroll)
│       │       └── ListView (horizontal)
│       │           ├── AddStoryItem
│       │           └── StoryItem (×6)
│       ├── SliverToBoxAdapter
│       │   └── CategoriesRow (horizontal scroll)
│       │       └── ListView (horizontal)
│       │           └── CategoryChip (×10)
│       ├── SliverToBoxAdapter
│       │   └── MarketSnapshotCard
│       │       └── Column
│       │           ├── Row (title + LIVE badge)
│       │           └── GridView (3 commodities)
│       └── SliverList
│           ├── FeedCard
│           ├── JobCard
│           └── ArticleCardWithChart
└── bottomNavigationBar: BottomNav (activeIndex: 0)
```

### 3.2 FeedCard (Reusable Widget)

```
Container (card style)
└── Column
    ├── Padding (header)
    │   └── Row
    │       ├── MidanAvatar (size: 40, verified: true)
    │       ├── Expanded
    │       │   └── Column
    │       │       ├── Text (userName, bold)
    │       │       └── Text (title · timeAgo, caption)
    │       └── IconButton (more)
    ├── Padding (category badge)
    │   └── MidanTag (label: "Economy", color: primary)
    ├── Padding (content)
    │   └── Column
    │       ├── Text (title, bold)
    │       └── Text (summary, body)
    ├── AspectRatio (16:9, image)
    │   └── CachedNetworkImage
    │       └── Positioned (source label)
    ├── Padding (stats bar)
    │   └── Row (views · time)
    └── Padding (actions)
        └── ActionRow
            ├── ActionButton (like)
            ├── ActionButton (comment)
            ├── ActionButton (share)
            └── ActionButton (save)
```

### 3.3 NewsFeedScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Column
│       ├── Row (back + title + search)
│       └── CategoriesRow (horizontal)
├── body: ListView
│   ├── BreakingNewsBanner (gradient)
│   └── NewsCard (×n)
│       └── Column
│           ├── AspectRatio (image)
│           │   ├── CachedNetworkImage
│           │   └── Positioned (category tag)
│           └── Padding
│               ├── Text (title, bold)
│               ├── Text (summary, 2 lines)
│               └── Row (source · views · time)
└── bottomNavigationBar: BottomNav
```

### 3.4 JobsFeedScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Column
│       ├── Row (back + title + filter)
│       └── CategoriesRow (job types)
├── body: ListView
│   ├── RecommendedBanner (secondary gradient)
│   │   └── Row
│   │       ├── Column (label + count)
│   │       └── IconButton (arrow)
│   └── JobCard (×n)
│       └── Column
│           ├── Row (logo + info + remote badge)
│           ├── Row (location + posted time)
│           └── Row (salary + applicants + apply button)
└── bottomNavigationBar: BottomNav
```

---

## 4. Search & Discovery Widget Trees

### 4.1 SearchScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Column
│       ├── Row (back + search bar + filter)
│       └── CategoriesRow (tabs)
├── body: ListView
│   ├── SectionHeader ("Trending Now")
│   │   └── Column
│   │       └── TrendingItem (×5)
│   │           └── Row
│   │               ├── RankBadge
│   │               ├── Column (tag + posts)
│   │               └── TrendChange
│   └── SectionHeader ("Recent Searches")
│       └── Column
│           └── RecentItem (×4)
└── bottomNavigationBar: BottomNav
```

### 4.2 CreatePostScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (cancel + title + post button)
├── body: ListView
│   ├── Row (avatar + name + visibility)
│   ├── Text ("Post Type")
│   ├── GridView (8 post types, 4 cols)
│   │   └── PostTypeButton
│   ├── TextField (multiline, "What's on your mind?")
│   ├── ImagePreview (if attached)
│   ├── Toolbar (6 options: photo, pdf, chart, location, tags, schedule)
│   ├── CategoryTags (existing tags)
│   └── PrivacyOptions (public, followers, private)
```

### 4.3 PostDetailScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (back + title + save)
├── body: Column
│   ├── Expanded
│   │   └── ListView
│   │       ├── ArticleCard (full post)
│   │       └── CommentsSection
│   │           ├── Text ("234 Comments")
│   │           └── CommentItem (×n)
│   │               └── Column
│   │                   ├── Row (avatar + name + time)
│   │                   ├── Container (comment bubble)
│   │                   └── Row (like · reply · likes count)
│   └── Container (comment input bar, glass)
│       └── Row (avatar + input + send button)
```

---

## 5. Messages Widget Trees

### 5.1 MessagesScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Column
│       ├── Row (title + search + new message)
│       └── CategoriesRow (all, unread, groups, live)
├── body: ListView
│   ├── ActiveStoriesRow (horizontal)
│   │   └── ListView (horizontal)
│   │       └── StoryCircle (×n)
│   └── ChatListItem (×n)
│       └── Row
│           ├── MidanAvatar (size: 48, online indicator)
│           ├── Expanded
│           │   └── Column
│           │       ├── Row (name + time)
│           │       └── Row (last message + unread badge)
│           └── Container (unread count badge)
└── bottomNavigationBar: BottomNav
```

### 5.2 ChatDetailScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row
│       ├── NavBack
│       ├── MidanAvatar (size: 36, verified)
│       ├── Expanded
│       │   └── Column
│       │       ├── Text (name, bold)
│       │       └── Row (online dot + "Active now")
│       ├── MidanIconButton (phone)
│       └── MidanIconButton (video)
├── body: ListView (reverse: true)
│   ├── DateSeparator ("Today")
│   ├── ChatBubble (them)
│   │   └── Row
│   │       ├── MidanAvatar (size: 28)
│   │       └── Column
│   │           ├── Container (message bubble, left-aligned)
│   │           └── Row (time + read receipt)
│   ├── ChatBubble (me)
│   │   └── Column (right-aligned)
│   │       ├── Container (gradient bubble)
│   │       └── Row (time + checkCheck)
│   ├── VoiceMessageBubble (if voice)
│   │   └── Row (play button + waveform + duration)
│   └── TypingIndicator (animated dots)
└── bottomSheet: MessageInputBar
    └── Row (attach + input + emoji + mic)
```

### 5.3 VideoCallScreen

```
Scaffold (backgroundColor: black)
└── Stack
    ├── Positioned.fill (remote video)
    │   └── CachedNetworkImage / VideoPlayer
    ├── Positioned.fill (gradient overlay)
    ├── Positioned (top: 48, left: 12, right: 12)
    │   └── Row
    │       ├── Container (timer badge, glass)
    │       └── IconButton (end call, X)
    ├── Positioned (top: 80, left: 12)
    │   └── Container (name badge, glass)
    ├── Positioned (top: 80, right: 12)
    │   └── Container (self-view, 96x128)
    └── Positioned (bottom: 48, full width)
        └── Row (centered)
            ├── CallControl (mic toggle)
            ├── CallControl (video toggle)
            ├── CallControl (end call, red, larger)
            └── CallControl (more)
```

---

## 6. Profile Widget Trees

### 6.1 ProfileScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (title + share + settings)
├── body: CustomScrollView
│   ├── SliverToBoxAdapter
│   │   └── Stack
│   │       ├── Container (cover, height: 128, gradient)
│   │       └── Positioned (bottom: -48)
│   │           └── Row (avatar + edit button)
│   ├── SliverToBoxAdapter
│   │   └── Column
│   │       ├── Text (name, h2)
│   │       ├── Text (title, caption)
│   │       ├── Row (company · location)
│   │       ├── GridView (4 stats: followers, following, posts, articles)
│   │       ├── Row (Follow + Message + Add buttons)
│   │       ├── AboutCard
│   │       ├── SkillsSection (wrap of Tags)
│   │       ├── ExperienceSection (list of items)
│   │       └── AchievementsSection (3 grid)
└── bottomNavigationBar: BottomNav (activeIndex: 4)
```

### 6.2 EditProfileScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (cancel + title + save)
├── body: ListView
│   ├── Center (AvatarPicker)
│   │   └── Stack
│   │       ├── MidanAvatar (size: 88, ring: true)
│   │       └── Positioned (camera button)
│   ├── MidanTextField (First Name)
│   ├── MidanTextField (Last Name)
│   ├── MidanTextField (Job Title)
│   ├── MidanTextField (Company)
│   ├── MidanTextField (Location)
│   ├── TextArea (Bio)
│   └── SkillsEditor (chips with remove + add)
```

---

## 7. Economic Widget Trees

### 7.1 DashboardScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (title + updated time + filter + search)
├── body: ListView
│   ├── ISXIndexCard (secondary gradient)
│   │   └── Column
│   │       ├── Row (label + value + change)
│   │       ├── Sparkline (chart)
│   │       └── Row (time labels)
│   ├── SectionHeader ("Key Indicators")
│   ├── GridView (4 indices)
│   │   └── StatBlock
│   ├── SectionHeader ("Exchange Rates")
│   ├── CurrencyListCard
│   │   └── Column
│   │       └── CurrencyRow (×5)
│   │           └── Row (avatar + name + sparkline + value + change)
│   ├── SectionHeader ("Commodities")
│   └── GridView (5 commodities)
│       └── CommodityCard
└── bottomNavigationBar: BottomNav
```

### 7.2 EconomicCalendarScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Column
│       ├── Row (back + title + filter)
│       └── WeekSelector (7 days)
├── body: ListView
│   ├── CategoriesRow (impact filters)
│   └── CalendarEventCard (×n)
│       └── Row
│           ├── Container (date badge, 48x48)
│           ├── Expanded
│           │   └── Column
│           │       ├── Row (country flag + time + impact dot)
│           │       ├── Text (event title, bold)
│           │       └── MidanTag (impact level)
│           └── Spacer
└── bottomNavigationBar: BottomNav
```

---

## 8. Wallet Widget Trees

### 8.1 WalletScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (back + title + more)
├── body: ListView
│   ├── BalanceCard (secondary gradient)
│   │   └── Column
│   │       ├── Row (label + icon)
│   │       ├── Text (balance, 30px bold)
│   │       ├── Text (IQD equivalent)
│   │       └── Row (Deposit + Withdraw buttons)
│   ├── GridView (3 quick stats)
│   ├── SectionHeader ("Recent Transactions")
│   └── TransactionItem (×n)
│       └── Row
│           ├── Container (icon, 40x40)
│           ├── Expanded (title + time)
│           └── Text (amount, colored)
└── bottomNavigationBar: BottomNav
```

---

## 9. Settings Widget Trees

### 9.1 SettingsScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Text ("Settings", h2)
├── body: ListView
│   ├── ProfileCard (user summary)
│   ├── QuickToggleCard (dark mode)
│   ├── SettingsSection ("Account")
│   │   └── Column
│   │       └── SettingsItem (×5)
│   │           └── Row
│   │               ├── Container (icon, 36x36)
│   │               ├── Text (label)
│   │               ├── Badge (if any)
│   │               └── ChevronRight
│   ├── SettingsSection ("Preferences")
│   ├── SettingsSection ("Support")
│   ├── LogoutButton (red)
│   └── Text (version info)
└── bottomNavigationBar: BottomNav
```

### 9.2 ThemeSettingsScreen

```
Scaffold
├── appBar: GlassHeader
│   └── Row (back + title)
├── body: ListView
│   ├── Text ("Choose your app appearance")
│   ├── GridView (2 theme previews)
│   │   ├── ThemePreviewCard (light)
│   │   │   └── Column
│   │   │       ├── Container (preview mockup)
│   │   │       └── Row (label + check)
│   │   └── ThemePreviewCard (dark)
│   ├── SystemOptionRow
│   └── AccentColorPicker (6 colors)
```

---

## 10. Stateful vs Stateless

### Stateless (Pure UI)
- `MidanAvatar`, `MidanTag`, `StatBlock`, `Sparkline`
- `CategoryChip`, `IconButton`, `PrimaryButton`
- `GlassHeader`, `BottomNav`, `SectionHeader`
- `ChatBubble`, `ShimmerBlock`

### Stateful (Internal State)
- `OTPInput` (manages digit focus)
- `PrimaryButton` (pressed animation)
- `CreatePostScreen` (text, attachments, type)
- `SearchScreen` (query state)
- `BookConsultationScreen` (date, time, type selection)
- `QuizScreen` (selected answer)

### ConsumerWidget (Riverpod)
- All screens that read reactive state
- `HomeFeedScreen`, `ProfileScreen`, `MessagesScreen`
- `DashboardScreen`, `WalletScreen`

---

## 11. Reusable Widget Composition

### Example: Building a Feed Card

```dart
FeedCard(
  user: User(
    name: 'Ahmed Al-Kadhimi',
    title: 'Senior Economic Analyst',
    avatarUrl: 'https://...',
    verified: true,
  ),
  post: Post(
    type: PostType.news,
    category: 'Economy',
    title: 'Iraqi Dinar stabilizes...',
    summary: 'The Central Bank announced...',
    imageUrl: 'https://...',
    likesCount: 1200,
    commentsCount: 234,
    viewsCount: 24500,
    timeAgo: '2h',
    liked: false,
    saved: false,
  ),
  onLike: () => ref.read(postProvider.notifier).toggleLike(post.id),
  onComment: () => context.push('/post/${post.id}'),
  onShare: () => showShareSheet(context, post.id),
  onSave: () => ref.read(savedPostsProvider.notifier).toggle(post.id),
)
```

---

## 12. Performance Considerations

### 12.1 const Widgets
Mark as many widgets as possible with `const`:
```dart
const MidanTag(label: 'Job', color: TagColor.secondary)
```

### 12.2 RepaintBoundary
Wrap complex widgets:
```dart
RepaintBoundary(child: Sparkline(data: prices))
```

### 12.3 ListView.builder
For long lists:
```dart
ListView.builder(
  itemCount: posts.length,
  itemBuilder: (context, index) => FeedCard(post: posts[index]),
)
```

### 12.4 Image Caching
```dart
CachedNetworkImage(
  imageUrl: url,
  placeholder: (_, __) => ShimmerBlock(width: double.infinity, height: 180),
  errorWidget: (_, __, ___) => Icon(Icons.error),
)
```

### 12.5 AutomaticKeepAliveClientMixin
For tab preservation:
```dart
class _HomeFeedState extends State<HomeFeedScreen>
    with AutomaticKeepAliveClientMixin {
  @override
  bool get wantKeepAlive => true;
  // ...
}
```

---

*Widget trees cover all 121 screens · Last updated: July 2026*
