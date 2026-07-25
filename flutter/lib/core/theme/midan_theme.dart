import 'package:flutter/material.dart';
import 'midan_colors.dart';
import 'midan_typography.dart';
import 'midan_spacing.dart';

/// Midan Theme Data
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
    textTheme: MidanTypography.textTheme,
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      centerTitle: true,
      titleTextStyle: MidanTypography.textTheme.headlineSmall,
    ),
    cardTheme: CardTheme(
      color: MidanColors.cardLight,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: MidanRadius.lgBorder,
      ),
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: MidanColors.primary,
        foregroundColor: Colors.white,
        elevation: 0,
        padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 24),
        shape: RoundedRectangleBorder(
          borderRadius: MidanRadius.lgBorder,
        ),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: MidanColors.mutedLight,
      border: OutlineInputBorder(
        borderRadius: MidanRadius.lgBorder,
        borderSide: BorderSide.none,
      ),
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
    ),
    dividerTheme: DividerThemeData(
      color: MidanColors.borderLight,
      thickness: 1,
    ),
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
    textTheme: MidanTypography.textTheme,
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      centerTitle: true,
    ),
    cardTheme: CardTheme(
      color: MidanColors.cardDark,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: MidanRadius.lgBorder,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: MidanColors.mutedDark,
      border: OutlineInputBorder(
        borderRadius: MidanRadius.lgBorder,
        borderSide: BorderSide.none,
      ),
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
    ),
    dividerTheme: DividerThemeData(
      color: MidanColors.borderDark,
      thickness: 1,
    ),
  );
}
