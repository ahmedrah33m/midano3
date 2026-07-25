# Midan منصة ميدان — Premium Mobile Design System

> Iraqi Economic & Professional Platform — Premium mobile app design system with 45+ high-fidelity screens, complete component library, and UI Kit ready for Flutter implementation.

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Design System](#design-system)
3. [Color Palette](#color-palette)
4. [Typography](#typography)
5. [Spacing & Layout](#spacing--layout)
6. [Components](#components)
7. [Screens](#screens)
8. [User Flows](#user-flows)
9. [Internationalization (i18n)](#internationalization-i18n)
10. [Theming](#theming)
11. [File Structure](#file-structure)
12. [Technology Stack](#technology-stack)
13. [Getting Started](#getting-started)
14. [Flutter Implementation Notes](#flutter-implementation-notes)

---

## Overview

**Midan** (منصة ميدان) is a premium mobile application design system for an Iraqi economic and professional platform that combines the best of:

- **Facebook** — Feed experience & social interactions
- **LinkedIn** — Professional networking & jobs
- **Bloomberg** — Financial information & market data
- **Google Material Design 3** — Modern component patterns
- **Apple Human Interface Guidelines** — Premium feel & polish

The design is minimal, clean, professional, with rounded corners (16-24px), glass effects, soft shadows, smooth animations, large spacing, and excellent readability.

---

## Design System

### Design Principles

| Principle | Description |
|-----------|-------------|
| **Minimal** | Reduce visual noise, focus on content |
| **Clean** | Generous whitespace, clear hierarchy |
| **Professional** | Trustworthy, premium feel |
| **Rounded** | 16-24px corner radius throughout |
| **Glass Effects** | Subtle backdrop-blur on headers & overlays |
| **Soft Shadows** | Layered, soft shadows (not harsh) |
| **Smooth Animations** | 300-500ms cubic-bezier transitions |
| **Large Spacing** | 8px spacing system, generous padding |
| **Excellent Readability** | High contrast, optimized type scale |

---

## Color Palette

### Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--midan-primary` | `#C1121F` | Primary actions, brand |
| `--midan-primary-dark` | `#8D0B16` | Pressed/hover states |
| `--midan-secondary` | `#003049` | Secondary actions, dark surfaces |
| `--midan-accent` | `#669BBC` | Accents, links, highlights |
| `--midan-success` | `#16A34A` | Success states, positive trends |
| `--midan-warning` | `#F59E0B` | Warnings, medium impact |
| `--midan-error` | `#DC2626` | Errors, destructive actions |

### Light Mode Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#F8FAFC` | App background |
| `--card` | `#FFFFFF` | Card surfaces |
| `--foreground` | `#111827` | Primary text |
| `--muted-foreground` | `#6B7280` | Secondary text |
| `--border` | `#E5E7EB` | Borders & dividers |
| `--muted` | `#F1F5F9` | Muted backgrounds |

### Dark Mode Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#0F172A` | App background |
| `--card` | `#1E293B` | Card surfaces |
| `--foreground` | `#F8FAFC` | Primary text |
| `--muted-foreground` | `#94A3B8` | Secondary text |
| `--border` | `#334155` | Borders & dividers |
| `--muted` | `#334155` | Muted backgrounds |

### Gradients

```css
.gradient-primary  { background: linear-gradient(135deg, #C1121F 0%, #8D0B16 100%); }
.gradient-secondary { background: linear-gradient(135deg, #003049 0%, #1E3A5F 100%); }
.gradient-accent   { background: linear-gradient(135deg, #669BBC 0%, #003049 100%); }
```

---

## Typography

### Font Families

| Language | Font | Weights |
|----------|------|---------|
| English / Latin | **Inter** | 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold) |
| Arabic | **IBM Plex Sans Arabic** | 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold) |

### Type Scale

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| Display | 32-48px | Bold | Hero headlines |
| H1 | 24-28px | Bold | Page titles |
| H2 | 18-22px | Bold | Section headers |
| H3 | 14-16px | Bold | Card titles |
| Body | 12-14px | Medium | Default text |
| Caption | 10-11px | Medium | Helper text, metadata |
| Micro | 9-10px | SemiBold | Badges, labels |

### Weight Conventions

- **Headings**: Bold (700)
- **Body**: Medium (500)
- **Buttons**: SemiBold (600)

---

## Spacing & Layout

### 8px Spacing System

```
4px  (1) — Tight gaps, icon padding
8px  (2) — Default gap, small padding
12px (3) — Medium padding
16px (4) — Standard card padding
20px (5) — Large padding
24px (6) — Section spacing
32px (8) — Hero spacing
```

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 12px | Small chips, badges |
| `--radius-md` | 14px | Inputs, small buttons |
| `--radius-lg` | 16px | Cards, containers |
| `--radius-xl` | 20px | Large cards, modals |
| `--radius-2xl` | 24px | Hero cards, sheets |
| `--radius-full` | 9999px | Pills, FABs, avatars |

### Shadows

```css
.shadow-soft      { box-shadow: 0 2px 8px -2px rgba(17,24,39,0.06), 0 4px 16px -4px rgba(17,24,39,0.08); }
.shadow-soft-lg   { box-shadow: 0 8px 32px -8px rgba(17,24,39,0.12), 0 16px 64px -16px rgba(17,24,39,0.16); }
.shadow-primary   { box-shadow: 0 8px 24px -8px rgba(193,18,31,0.4); }
```

---

## Components

### Reusable Midan UI Components

Located in `src/components/midan-ui/index.tsx`:

| Component | Description |
|-----------|-------------|
| `MidanLogo` | Brand logo with optional text label |
| `GlassHeader` | Sticky top header with glass morphism |
| `ScreenWrapper` | Full-screen container with optional scroll |
| `BottomNav` | Bottom navigation bar with FAB |
| `MidanAvatar` | User avatar with verified badge |
| `VerifiedBadge` | Blue verified checkmark |
| `CategoryChip` | Filter chip with active state |
| `StatBlock` | Stat card with label, value, change |
| `ActionRow` | Like/Comment/Share/Bookmark row |
| `Sparkline` | Mini SVG line chart |
| `SectionHeader` | Section title with optional action |
| `Tag` | Colored pill badge |
| `ShimmerBlock` | Loading skeleton with shimmer |
| `MidanSearchBar` | Pill-shaped search input |
| `IconButton` | Circular icon button with badge |

### shadcn/ui Components Used

Located in `src/components/ui/`:
- Avatar, Badge, Button, Card, Dialog, Drawer, Dropdown, Input, Label, Select, Skeleton, Switch, Tabs, Toast, Tooltip, and 40+ more

---

## Screens

### Complete Screen Inventory (45+ screens)

#### 🚀 Onboarding (5)
1. **Splash Screen** — Animated logo with loading spinner
2. **Onboarding 1** — "Iraq's Economy in Your Hands"
3. **Onboarding 2** — "Build Your Professional Network" (network illustration)
4. **Onboarding 3** — "Invest Smarter" (chart illustration)
5. **Language Select** — English / العربية picker

#### 🔐 Authentication (3)
6. **Login** — Email + password, Google/Apple social login
7. **Register** — Multi-field signup with avatar picker
8. **OTP Verification** — 4-digit code input with resend timer

#### 🏠 Feed & Discovery (6)
9. **Home Feed** — Stories, categories, market snapshot, news/job/article cards
10. **News Feed** — Filtered news with breaking banner
11. **Jobs Feed** — Recommended jobs banner + job cards
12. **Experts** — Expert cards with rating, price, book CTA
13. **Companies** — Company cards with cover, stats, follow
14. **Loading Skeleton** — Shimmer loading state

#### 🔍 Search & Post (5)
15. **Search** — Trending, recent searches, tabs
16. **Search Results** — Filtered people results
17. **Create Post** — 8 post types, rich editor, privacy
18. **Post Detail** — Full post with comments section
19. **Empty State** — No results with suggestions

#### 💬 Messages (4)
20. **Messages List** — Active stories, chat list with typing indicators
21. **Chat Detail** — Voice messages, read receipts, typing dots
22. **Connection Requests** — Accept/decline with mutual friends
23. *(Notifications live in their own category)*

#### 👤 Profiles (5)
24. **User Profile** — Cover, avatar, stats, skills, experience, achievements
25. **Edit Profile** — Form with avatar picker, skills manager
26. **Company Profile** — Logo, cover, about, open jobs
27. **Saved Posts** — Bookmarked posts with category filter
28. **Followers** — Follower list with follow back

#### 💼 Jobs & Experts (4)
29. **Job Details** — Full job info, skills, description, applicants
30. **Apply to Job** — Multi-step application with screening questions
31. **Expert Profile** — Rating, booking card, reviews
32. **Book Consultation** — Date/time picker, session type, summary

#### 📊 Economic (8)
33. **Economic Dashboard** — ISX index, currency rates, commodities
34. **Economic Calendar** — Week selector, impact-coded events
35. **Investment** — Opportunities with ROI, budget, duration
36. **Training Courses** — Course cards with instructor, rating
37. **Events** — Featured event + event cards
38. **Wallet** — Balance card, transactions, quick stats
39. **Event Details** — Hero, info, speakers, agenda
40. **Course Details** — Curriculum, learning outcomes

#### ⚙️ Settings (5)
41. **Settings Home** — Account, preferences, support sections
42. **Language Settings** — English/Arabic picker
43. **Appearance** — Light/Dark/System with preview cards, accent colors
44. **Notification Settings** — Channels, types, quiet hours
45. **Privacy & Security** — Visibility, data, biometric, 2FA, danger zone

---

## User Flows

### Primary User Flow

```
Splash Screen
    ↓
Onboarding (1 → 2 → 3)
    ↓
Language Select
    ↓
Login / Register → OTP Verification
    ↓
Home Feed
    ├── News (tab)
    ├── Jobs (tab)
    ├── Experts (tab)
    ├── Companies (tab)
    ├── Investment (tab)
    ├── Events (tab)
    ├── Courses (tab)
    ├── Market Prices (dashboard)
    └── Economic Calendar
    ↓
Search → Create Post → Post Detail
    ↓
Notifications → Connection Requests
    ↓
Messages → Chat Detail
    ↓
Profile → Edit Profile → Settings
    ↓
Logout
```

### Job Application Flow
```
Jobs Feed → Job Details → Apply to Job (4 steps)
    ├── Step 1: CV upload
    ├── Step 2: Personal info
    ├── Step 3: Screening questions
    └── Step 4: Review & submit
```

### Expert Booking Flow
```
Experts → Expert Profile → Book Consultation
    ├── Date picker
    ├── Time picker
    ├── Session type (Video/Voice/Chat)
    ├── Topic description
    └── Payment summary
```

---

## Internationalization (i18n)

### Supported Languages

| Code | Language | Direction | Font |
|------|----------|-----------|------|
| `en` | English | LTR | Inter |
| `ar` | العربية (Arabic) | RTL | IBM Plex Sans Arabic |

### Implementation

- Language toggle in top navigation (EN / ع)
- All text content is bilingual via `lang === "ar" ? "نص عربي" : "English text"` pattern
- Document direction auto-updates: `dir="rtl"` for Arabic, `dir="ltr"` for English
- `.rtl-flip` utility class mirrors directional icons (chevrons, arrows)
- Arabic font automatically applied via `.font-arabic` utility class

---

## Theming

### Light/Dark Mode

- Theme toggle in top navigation (sun/moon icon)
- CSS variables swap automatically via `.dark` class on `<html>`
- All components use semantic tokens (`bg-background`, `text-foreground`, etc.)
- Theme state persists via `ShowcaseContext`

### Theme Tokens

```css
:root {
  --background: #F8FAFC;
  --foreground: #111827;
  --card: #FFFFFF;
  --primary: #C1121F;
  /* ... etc */
}

.dark {
  --background: #0F172A;
  --foreground: #F8FAFC;
  --card: #1E293B;
  --primary: #EF4444;
  /* ... etc */
}
```

### Glass Morphism

```css
.glass {
  background: rgba(255, 255, 255, 0.7);  /* light */
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.5);
}
```

---

## File Structure

```
midan-design-system/
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens, utilities, animations
│   │   ├── layout.tsx           # Root layout with fonts
│   │   └── page.tsx             # Main showcase page
│   ├── components/
│   │   ├── midan-ui/
│   │   │   └── index.tsx        # Reusable Midan UI components
│   │   ├── showcase/
│   │   │   ├── phone-frame.tsx  # iPhone mockup frame
│   │   │   └── showcase-context.tsx  # Theme/language state
│   │   ├── screens/             # All 45+ screens
│   │   │   ├── onboarding-auth.tsx                          # 8 screens
│   │   │   ├── home-feed.tsx                                 # 5 screens
│   │   │   ├── search-post-notifications-messages.tsx       # 5 screens
│   │   │   ├── profile-company-job-expert.tsx               # 5 screens
│   │   │   ├── dashboard-investment-training-events.tsx     # 5 screens
│   │   │   ├── settings-other.tsx                           # 6 screens
│   │   │   └── extra-screens.tsx                            # 11 screens
│   │   └── ui/                  # shadcn/ui components (60+)
│   ├── lib/
│   │   ├── midan-data.ts        # Mock data (users, jobs, news, market)
│   │   ├── db.ts                # Prisma client
│   │   └── utils.ts             # Utility functions
│   └── hooks/
│       ├── use-mobile.ts
│       └── use-toast.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **UI Library** | shadcn/ui (New York) |
| **Icons** | Lucide React |
| **Fonts** | Inter, IBM Plex Sans Arabic (Google Fonts) |
| **Charts** | Recharts, custom SVG sparklines |
| **State** | React Context (showcase), useState |
| **Animations** | CSS transitions, tw-animate-css |

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or bun

### Installation

```bash
# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun run dev
```

Open `http://localhost:3000` in your browser.

### Build

```bash
npm run build
npm run start
```

---

## Flutter Implementation Notes

This design system is **ready for Flutter implementation**. Here are key mapping notes:

### Color Tokens → Flutter ThemeData

```dart
class MidanColors {
  static const primary = Color(0xFFC1121F);
  static const primaryDark = Color(0xFF8D0B16);
  static const secondary = Color(0xFF003049);
  static const accent = Color(0xFF669BBC);
  static const success = Color(0xFF16A34A);
  static const warning = Color(0xFFF59E0B);
  static const error = Color(0xFFDC2626);
  
  // Light
  static const backgroundLight = Color(0xFFF8FAFC);
  static const cardLight = Color(0xFFFFFFFF);
  static const foregroundLight = Color(0xFF111827);
  static const mutedForegroundLight = Color(0xFF6B7280);
  static const borderLight = Color(0xFFE5E7EB);
  
  // Dark
  static const backgroundDark = Color(0xFF0F172A);
  static const cardDark = Color(0xFF1E293B);
  static const foregroundDark = Color(0xFFF8FAFC);
  static const mutedForegroundDark = Color(0xFF94A3B8);
  static const borderDark = Color(0xFF334155);
}
```

### Typography → Flutter TextTheme

```dart
TextTheme(
  displayLarge: TextStyle(fontFamily: 'Inter', fontSize: 32, fontWeight: FontWeight.w700),
  headlineLarge: TextStyle(fontFamily: 'Inter', fontSize: 24, fontWeight: FontWeight.w700),
  titleLarge: TextStyle(fontFamily: 'Inter', fontSize: 18, fontWeight: FontWeight.w700),
  titleMedium: TextStyle(fontFamily: 'Inter', fontSize: 14, fontWeight: FontWeight.w700),
  bodyMedium: TextStyle(fontFamily: 'Inter', fontSize: 13, fontWeight: FontWeight.w500),
  labelSmall: TextStyle(fontFamily: 'Inter', fontSize: 10, fontWeight: FontWeight.w600),
)
```

### Spacing → Flutter constants

```dart
class MidanSpacing {
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double xxxl = 32;
}
```

### Radius → Flutter BorderRadius

```dart
class MidanRadius {
  static const double sm = 12;
  static const double md = 14;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double full = 9999;
}
```

### Components → Flutter Widgets

| React Component | Flutter Widget |
|----------------|---------------|
| `MidanAvatar` | `CircleAvatar` with `Badge` |
| `BottomNav` | `BottomNavigationBar` + `FloatingActionButton` |
| `GlassHeader` | `SliverAppBar` with `BackdropFilter` |
| `CategoryChip` | `ChoiceChip` |
| `Tag` | `Container` with `BoxDecoration` |
| `ShimmerBlock` | `Shimmer` package |
| `PhoneFrame` | `DeviceFrame` package |

### Recommended Flutter Packages

- `google_fonts` — For Inter & IBM Plex Sans Arabic
- `flutter_svg` — For SVG icons & illustrations
- `shimmer` — For loading skeletons
- `fl_chart` — For charts & sparklines
- `glassmorphism` — For glass effects
- `flutter_hooks` — For state management
- `go_router` — For navigation
- `flutter_localizations` — For i18n with RTL support

### RTL Support in Flutter

```dart
MaterialApp(
  localizationsDelegates: [
    AppLocalizations.delegate,
    GlobalMaterialLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
  ],
  supportedLocales: [Locale('en'), Locale('ar')],
  // Directionality auto-handled by MaterialApp
)
```

---

## License

© 2026 Midan — Designed in Iraq

All rights reserved. This design system is provided as a reference for the Midan platform.
