import 'package:flutter/material.dart';

/// Midan Color System
/// Based on the design system specification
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
  static const primaryDarkMode = Color(0xFFEF4444);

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
