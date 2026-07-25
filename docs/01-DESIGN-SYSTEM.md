# 01 — Design System

> Complete design tokens, color palette, typography, spacing, shadows, and animation specs for Midan.

---

## 1. Color System

### 1.1 Brand Colors

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `primary` | `#C1121F` | `193, 18, 31` | Primary actions, CTAs, brand |
| `primary-dark` | `#8D0B16` | `141, 11, 22` | Pressed/hover states |
| `secondary` | `#003049` | `0, 48, 73` | Secondary actions, dark surfaces |
| `accent` | `#669BBC` | `102, 155, 188` | Accents, links, highlights |

### 1.2 Status Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `success` | `#16A34A` | Success states, positive trends |
| `warning` | `#F59E0B` | Warnings, medium impact |
| `error` | `#DC2626` | Errors, destructive actions |
| `info` | `#0EA5E9` | Info banners |

### 1.3 Light Mode Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#F8FAFC` | App background |
| `card` | `#FFFFFF` | Card surfaces |
| `popover` | `#FFFFFF` | Popover/dropdown |
| `foreground` | `#111827` | Primary text |
| `muted-foreground` | `#6B7280` | Secondary text |
| `muted` | `#F1F5F9` | Muted backgrounds |
| `border` | `#E5E7EB` | Borders, dividers |
| `input` | `#E5E7EB` | Input borders |

### 1.4 Dark Mode Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#0F172A` | App background |
| `card` | `#1E293B` | Card surfaces |
| `popover` | `#1E293B` | Popover/dropdown |
| `foreground` | `#F8FAFC` | Primary text |
| `muted-foreground` | `#94A3B8` | Secondary text |
| `muted` | `#334155` | Muted backgrounds |
| `border` | `#334155` | Borders, dividers |
| `input` | `#334155` | Input borders |
| `primary` (dark) | `#EF4444` | Brighter red for dark mode contrast |

### 1.5 Gradients

```css
/* Primary brand gradient */
.gradient-primary {
  background: linear-gradient(135deg, #C1121F 0%, #8D0B16 100%);
}

/* Secondary (dark blue) gradient */
.gradient-secondary {
  background: linear-gradient(135deg, #003049 0%, #1E3A5F 100%);
}

/* Accent gradient */
.gradient-accent {
  background: linear-gradient(135deg, #669BBC 0%, #003049 100%);
}

/* Surface gradient (subtle) */
.gradient-surface {
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
}
```

### 1.6 Flutter Implementation

```dart
// lib/core/theme/midan_colors.dart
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
  static const info = Color(0xFF0EA5E9);

  // Light surfaces
  static const backgroundLight = Color(0xFFF8FAFC);
  static const cardLight = Color(0xFFFFFFFF);
  static const foregroundLight = Color(0xFF111827);
  static const mutedForegroundLight = Color(0xFF6B7280);
  static const mutedLight = Color(0xFFF1F5F9);
  static const borderLight = Color(0xFFE5E7EB);

  // Dark surfaces
  static const backgroundDark = Color(0xFF0F172A);
  static const cardDark = Color(0xFF1E293B);
  static const foregroundDark = Color(0xFFF8FAFC);
  static const mutedForegroundDark = Color(0xFF94A3B8);
  static const mutedDark = Color(0xFF334155);
  static const borderDark = Color(0xFF334155);
  static const primaryDarkMode = Color(0xFFEF4444); // brighter for contrast

  // Gradients
  static const primaryGradient = LinearGradient(
    colors: [Color(0xFFC1121F), Color(0xFF8D0B16)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );
  static const secondaryGradient = LinearGradient(
    colors: [Color(0xFF003049), Color(0xFF1E3A5F)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );
}
```

---

## 2. Typography

### 2.1 Font Families

| Language | Font | Weights |
|----------|------|---------|
| English / Latin | **Inter** | 400 Regular, 500 Medium, 600 SemiBold, 700 Bold |
| Arabic | **IBM Plex Sans Arabic** | 300 Light, 400 Regular, 500 Medium, 600 SemiBold, 700 Bold |
| Mono (numbers/code) | **JetBrains Mono** | 400, 500 |

### 2.2 Type Scale

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `display-xl` | 48px | 56px | Bold (700) | Hero headlines |
| `display-lg` | 36px | 44px | Bold (700) | Splash screen |
| `display-md` | 30px | 38px | Bold (700) | Onboarding titles |
| `h1` | 24px | 32px | Bold (700) | Page titles |
| `h2` | 20px | 28px | Bold (700) | Section headers |
| `h3` | 16px | 24px | Bold (700) | Card titles |
| `body-lg` | 15px | 24px | Medium (500) | Article body |
| `body` | 14px | 22px | Medium (500) | Default body text |
| `body-sm` | 13px | 20px | Medium (500) | Secondary body |
| `caption` | 12px | 18px | Medium (500) | Helper text, metadata |
| `label` | 11px | 16px | SemiBold (600) | Labels, buttons |
| `overline` | 10px | 14px | SemiBold (600) | Badges, tags |
| `micro` | 9px | 12px | SemiBold (600) | Micro labels |

### 2.3 Weight Conventions

- **Headings**: Bold (700)
- **Body**: Medium (500)
- **Buttons**: SemiBold (600)
- **Captions**: Medium (500)
- **Labels**: SemiBold (600)

### 2.4 Flutter Implementation

```dart
// lib/core/theme/midan_typography.dart
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class MidanTypography {
  static TextTheme get light => TextTheme(
    displayLarge: GoogleFonts.inter(fontSize: 48, height: 1.17, fontWeight: FontWeight.w700),
    displayMedium: GoogleFonts.inter(fontSize: 36, height: 1.22, fontWeight: FontWeight.w700),
    displaySmall: GoogleFonts.inter(fontSize: 30, height: 1.27, fontWeight: FontWeight.w700),
    headlineLarge: GoogleFonts.inter(fontSize: 24, height: 1.33, fontWeight: FontWeight.w700),
    headlineMedium: GoogleFonts.inter(fontSize: 20, height: 1.4, fontWeight: FontWeight.w700),
    headlineSmall: GoogleFonts.inter(fontSize: 16, height: 1.5, fontWeight: FontWeight.w700),
    bodyLarge: GoogleFonts.inter(fontSize: 15, height: 1.6, fontWeight: FontWeight.w500),
    bodyMedium: GoogleFonts.inter(fontSize: 14, height: 1.57, fontWeight: FontWeight.w500),
    bodySmall: GoogleFonts.inter(fontSize: 13, height: 1.54, fontWeight: FontWeight.w500),
    labelLarge: GoogleFonts.inter(fontSize: 11, height: 1.45, fontWeight: FontWeight.w600),
    labelMedium: GoogleFonts.inter(fontSize: 10, height: 1.4, fontWeight: FontWeight.w600),
    labelSmall: GoogleFonts.inter(fontSize: 9, height: 1.33, fontWeight: FontWeight.w600),
  );

  // Arabic variant - use IBM Plex Sans Arabic
  static TextTheme get arabic => light.copyWith(
    displayLarge: GoogleFonts.ibmPlexSansArabic(fontSize: 48, height: 1.5, fontWeight: FontWeight.w700),
    displayMedium: GoogleFonts.ibmPlexSansArabic(fontSize: 36, height: 1.55, fontWeight: FontWeight.w700),
    displaySmall: GoogleFonts.ibmPlexSansArabic(fontSize: 30, height: 1.6, fontWeight: FontWeight.w700),
    headlineLarge: GoogleFonts.ibmPlexSansArabic(fontSize: 24, height: 1.67, fontWeight: FontWeight.w700),
    headlineMedium: GoogleFonts.ibmPlexSansArabic(fontSize: 20, height: 1.7, fontWeight: FontWeight.w700),
    headlineSmall: GoogleFonts.ibmPlexSansArabic(fontSize: 16, height: 1.75, fontWeight: FontWeight.w700),
    bodyLarge: GoogleFonts.ibmPlexSansArabic(fontSize: 15, height: 1.8, fontWeight: FontWeight.w500),
    bodyMedium: GoogleFonts.ibmPlexSansArabic(fontSize: 14, height: 1.78, fontWeight: FontWeight.w500),
    bodySmall: GoogleFonts.ibmPlexSansArabic(fontSize: 13, height: 1.77, fontWeight: FontWeight.w500),
  );
}
```

---

## 3. Spacing System

### 3.1 8px Base System

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | 0px | No spacing |
| `space-1` | 4px | Tight gaps, icon padding |
| `space-2` | 8px | Default gap, small padding |
| `space-3` | 12px | Medium padding |
| `space-4` | 16px | Standard card padding |
| `space-5` | 20px | Large padding |
| `space-6` | 24px | Section spacing |
| `space-8` | 32px | Hero spacing |
| `space-10` | 40px | Page edge spacing |
| `space-12` | 48px | Major section breaks |
| `space-16` | 64px | Hero section breaks |

### 3.2 Flutter Implementation

```dart
// lib/core/theme/midan_spacing.dart
class MidanSpacing {
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double xxxl = 32;
  static const double hero = 48;
  static const double section = 64;
}

// EdgeInsets shortcuts
class MidanPadding {
  static const EdgeInsets screen = EdgeInsets.all(16);
  static const EdgeInsets card = EdgeInsets.all(12);
  static const EdgeInsets button = EdgeInsets.symmetric(horizontal: 24, vertical: 14);
  static const EdgeInsets input = EdgeInsets.symmetric(horizontal: 16, vertical: 14);
  static const EdgeInsets chip = EdgeInsets.symmetric(horizontal: 14, vertical: 8);
}
```

---

## 4. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-none` | 0px | Sharp corners (rare) |
| `radius-sm` | 8px | Small chips |
| `radius-md` | 12px | Badges, small buttons |
| `radius-lg` | 16px | Cards, inputs |
| `radius-xl` | 20px | Large cards |
| `radius-2xl` | 24px | Hero cards, modals, bottom sheets |
| `radius-3xl` | 32px | Phone frame corners |
| `radius-full` | 9999px | Pills, FABs, avatars |

### Flutter

```dart
class MidanRadius {
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double xxxl = 32;
  static const double full = 9999;

  static final smBorder = BorderRadius.circular(sm);
  static final mdBorder = BorderRadius.circular(md);
  static final lgBorder = BorderRadius.circular(lg);
  static final xlBorder = BorderRadius.circular(xl);
  static final xxlBorder = BorderRadius.circular(xxl);
}
```

---

## 5. Shadows

### 5.1 Shadow Tokens

```css
/* Subtle shadow for cards */
.shadow-soft {
  box-shadow:
    0 2px 8px -2px rgba(17, 24, 39, 0.06),
    0 4px 16px -4px rgba(17, 24, 39, 0.08);
}

/* Larger shadow for elevated cards */
.shadow-soft-lg {
  box-shadow:
    0 8px 32px -8px rgba(17, 24, 39, 0.12),
    0 16px 64px -16px rgba(17, 24, 39, 0.16);
}

/* Brand-colored shadow for primary CTAs */
.shadow-primary {
  box-shadow: 0 8px 24px -8px rgba(193, 18, 31, 0.4);
}

/* Dark mode shadows */
.dark .shadow-soft {
  box-shadow:
    0 2px 8px -2px rgba(0, 0, 0, 0.3),
    0 4px 16px -4px rgba(0, 0, 0, 0.4);
}
```

### 5.2 Flutter

```dart
class MidanShadows {
  static List<BoxShadow> soft = [
    BoxShadow(
      color: Color(0x0F111827),
      blurRadius: 8,
      offset: Offset(0, 2),
    ),
    BoxShadow(
      color: Color(0x14111827),
      blurRadius: 16,
      offset: Offset(0, 4),
    ),
  ];

  static List<BoxShadow> softLg = [
    BoxShadow(
      color: Color(0x1F111827),
      blurRadius: 32,
      offset: Offset(0, 8),
    ),
    BoxShadow(
      color: Color(0x29111827),
      blurRadius: 64,
      offset: Offset(0, 16),
    ),
  ];

  static List<BoxShadow> primary = [
    BoxShadow(
      color: Color(0x66C1121F),
      blurRadius: 24,
      offset: Offset(0, 8),
    ),
  ];
}
```

---

## 6. Glass Morphism

```css
.glass {
  background: rgba(255, 255, 255, 0.7);  /* light */
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.dark .glass {
  background: rgba(30, 41, 59, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Flutter

```dart
// lib/core/widgets/glass_container.dart
import 'dart:ui';
import 'package:flutter/material.dart';

class GlassContainer extends StatelessWidget {
  final Widget child;
  final EdgeInsets padding;
  final BorderRadius borderRadius;

  const GlassContainer({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(12),
    this.borderRadius = const BorderRadius.all(Radius.circular(16)),
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return ClipRRect(
      borderRadius: borderRadius,
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            color: isDark
                ? Color(0xB31E293B) // 70% opacity
                : Color(0xB3FFFFFF),
            border: Border.all(
              color: isDark
                  ? Color(0x1AFFFFFF)
                  : Color(0x80FFFFFF),
            ),
            borderRadius: borderRadius,
          ),
          child: child,
        ),
      ),
    );
  }
}
```

---

## 7. Animations

### 7.1 Duration Tokens

| Token | Duration | Usage |
|-------|----------|-------|
| `duration-instant` | 100ms | Micro interactions |
| `duration-fast` | 200ms | Tap feedback, hover |
| `duration-normal` | 300ms | Standard transitions |
| `duration-slow` | 400ms | Page transitions |
| `duration-slower` | 500ms | Onboarding slides |

### 7.2 Easing Curves

```css
/* Standard easing */
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);

/* Decelerate (entering screen) */
--ease-decelerate: cubic-bezier(0, 0, 0.2, 1);

/* Accelerate (exiting screen) */
--ease-accelerate: cubic-bezier(0.4, 0, 1, 1);

/* Spring (playful) */
--ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
```

### 7.3 Animation Patterns

| Pattern | Duration | Curve | Usage |
|---------|----------|-------|-------|
| Fade in | 300ms | decelerate | Screen enter |
| Slide up | 400ms | spring | Bottom sheets, cards |
| Scale in | 300ms | spring | Modals, popovers |
| Shimmer | 1500ms | linear (infinite) | Loading skeletons |
| Pulse | 2000ms | ease-in-out (infinite) | Live indicators |
| Bounce | 400ms | spring | Typing indicator dots |

### 7.4 Flutter

```dart
class MidanDurations {
  static const instant = Duration(milliseconds: 100);
  static const fast = Duration(milliseconds: 200);
  static const normal = Duration(milliseconds: 300);
  static const slow = Duration(milliseconds: 400);
  static const slower = Duration(milliseconds: 500);
}

class MidanCurves {
  static const standard = Curves.easeInOut;
  static const decelerate = Curves.decelerate;
  static const accelerate = Curves.accelerate;
  static const spring = Curves.fastOutSlowIn;
}
```

---

## 8. Iconography

### 8.1 Icon Set
- **Library**: Lucide Icons (https://lucide.dev)
- **Default size**: 20px
- **Stroke width**: 2px
- **Style**: Outline (consistent line weight)

### 8.2 Icon Sizes

| Token | Size | Usage |
|-------|------|-------|
| `icon-xs` | 12px | Inline icons in text |
| `icon-sm` | 14px | Small UI elements |
| `icon-md` | 16px | Default |
| `icon-lg` | 20px | Buttons, list items |
| `icon-xl` | 24px | Navigation, headers |
| `icon-2xl` | 32px | Empty states |
| `icon-3xl` | 48px | Feature highlights |

### 8.3 Flutter

```dart
// Use lucide_icons package
// https://pub.dev/packages/lucide_icons

import 'package:lucide_icons/lucide_icons.dart';

Icon(LucideIcons.home, size: 20, color: MidanColors.primary)
```

---

## 9. Dark/Light Theming

### 9.1 Theme Switching Strategy

- Default: System preference
- User can override: Light / Dark / System
- Persisted in `SharedPreferences`
- Applied via `ThemeMode` in `MaterialApp`

### 9.2 Color Token Mapping

| Token | Light | Dark |
|-------|-------|------|
| `background` | `#F8FAFC` | `#0F172A` |
| `card` | `#FFFFFF` | `#1E293B` |
| `foreground` | `#111827` | `#F8FAFC` |
| `primary` | `#C1121F` | `#EF4444` (brighter) |
| `border` | `#E5E7EB` | `#334155` |
| `muted` | `#F1F5F9` | `#334155` |

### 9.3 Flutter ThemeData

```dart
// lib/core/theme/midan_theme.dart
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
    textTheme: MidanTypography.light,
    // ... (full theme configuration)
  );

  static ThemeData get dark => ThemeData(
    useMaterial3: true,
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
    textTheme: MidanTypography.light, // Inter works in dark too
    // ...
  );
}
```

---

## 10. RTL (Right-to-Left) Support

### 10.1 Strategy
- Arabic (`ar`): RTL layout
- English (`en`): LTR layout
- Auto-detected from locale
- All directional icons mirror automatically

### 10.2 Implementation Rules
- Use `Directionality` widget or rely on `MaterialApp` locale
- Use `start`/`end` instead of `left`/`right` for padding/margin
- Use `DirectionalIcons` for chevrons, arrows
- Text alignment defaults to `start`

### 10.3 Flutter

```dart
MaterialApp(
  localizationsDelegates: [
    AppLocalizations.delegate,
    GlobalMaterialLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
  ],
  supportedLocales: [Locale('en'), Locale('ar')],
  // Directionality is handled automatically based on locale
)

// For directional icons
Icon(
  isRTL ? LucideIcons.chevronLeft : LucideIcons.chevronRight,
)
```

---

## 11. Accessibility

### 11.1 Contrast Ratios (WCAG AA)

| Combination | Ratio | Grade |
|-------------|-------|-------|
| foreground / background | 15.3:1 | AAA |
| muted-foreground / background | 4.7:1 | AA |
| primary / white | 5.2:1 | AA |
| primary / background | 5.8:1 | AA |

### 11.2 Touch Targets
- Minimum: 44×44px (iOS HIG) / 48×48px (Material)
- Recommended: 48×48px
- Spacing between targets: minimum 8px

### 11.3 Flutter

```dart
// Ensure all interactive elements meet minimum touch target
ElevatedButton(
  style: ElevatedButton.styleFrom(
    minimumSize: Size(48, 48), // Material minimum
    padding: EdgeInsets.symmetric(horizontal: 24, vertical: 14),
  ),
  // ...
)
```

---

## 12. Design Tokens Summary (JSON)

```json
{
  "colors": {
    "brand": {
      "primary": "#C1121F",
      "primaryDark": "#8D0B16",
      "secondary": "#003049",
      "accent": "#669BBC"
    },
    "status": {
      "success": "#16A34A",
      "warning": "#F59E0B",
      "error": "#DC2626",
      "info": "#0EA5E9"
    },
    "light": {
      "background": "#F8FAFC",
      "card": "#FFFFFF",
      "foreground": "#111827",
      "mutedForeground": "#6B7280",
      "border": "#E5E7EB"
    },
    "dark": {
      "background": "#0F172A",
      "card": "#1E293B",
      "foreground": "#F8FAFC",
      "mutedForeground": "#94A3B8",
      "border": "#334155"
    }
  },
  "typography": {
    "fonts": {
      "english": "Inter",
      "arabic": "IBM Plex Sans Arabic",
      "mono": "JetBrains Mono"
    },
    "scale": {
      "displayXl": { "size": 48, "weight": 700 },
      "h1": { "size": 24, "weight": 700 },
      "h2": { "size": 20, "weight": 700 },
      "h3": { "size": 16, "weight": 700 },
      "body": { "size": 14, "weight": 500 },
      "caption": { "size": 12, "weight": 500 },
      "label": { "size": 11, "weight": 600 }
    }
  },
  "spacing": {
    "base": 8,
    "scale": [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64]
  },
  "radius": {
    "sm": 8,
    "md": 12,
    "lg": 16,
    "xl": 20,
    "2xl": 24,
    "full": 9999
  },
  "shadows": {
    "soft": "0 2px 8px -2px rgba(17,24,39,0.06), 0 4px 16px -4px rgba(17,24,39,0.08)",
    "softLg": "0 8px 32px -8px rgba(17,24,39,0.12), 0 16px 64px -16px rgba(17,24,39,0.16)",
    "primary": "0 8px 24px -8px rgba(193,18,31,0.4)"
  },
  "animations": {
    "durations": { "fast": 200, "normal": 300, "slow": 400 },
    "curves": {
      "standard": "cubic-bezier(0.4, 0, 0.2, 1)",
      "spring": "cubic-bezier(0.16, 1, 0.3, 1)"
    }
  }
}
```

---

*Last updated: July 2026 · Midan Design Team*
