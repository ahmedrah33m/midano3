import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// Midan Typography System
class MidanTypography {
  static TextTheme get textTheme => TextTheme(
    // Display
    displayLarge: GoogleFonts.inter(
      fontSize: 48,
      height: 1.17,
      fontWeight: FontWeight.w700,
    ),
    displayMedium: GoogleFonts.inter(
      fontSize: 36,
      height: 1.22,
      fontWeight: FontWeight.w700,
    ),
    displaySmall: GoogleFonts.inter(
      fontSize: 30,
      height: 1.27,
      fontWeight: FontWeight.w700,
    ),

    // Headlines
    headlineLarge: GoogleFonts.inter(
      fontSize: 24,
      height: 1.33,
      fontWeight: FontWeight.w700,
    ),
    headlineMedium: GoogleFonts.inter(
      fontSize: 20,
      height: 1.4,
      fontWeight: FontWeight.w700,
    ),
    headlineSmall: GoogleFonts.inter(
      fontSize: 16,
      height: 1.5,
      fontWeight: FontWeight.w700,
    ),

    // Body
    bodyLarge: GoogleFonts.inter(
      fontSize: 15,
      height: 1.6,
      fontWeight: FontWeight.w500,
    ),
    bodyMedium: GoogleFonts.inter(
      fontSize: 14,
      height: 1.57,
      fontWeight: FontWeight.w500,
    ),
    bodySmall: GoogleFonts.inter(
      fontSize: 13,
      height: 1.54,
      fontWeight: FontWeight.w500,
    ),

    // Labels
    labelLarge: GoogleFonts.inter(
      fontSize: 11,
      height: 1.45,
      fontWeight: FontWeight.w600,
    ),
    labelMedium: GoogleFonts.inter(
      fontSize: 10,
      height: 1.4,
      fontWeight: FontWeight.w600,
    ),
    labelSmall: GoogleFonts.inter(
      fontSize: 9,
      height: 1.33,
      fontWeight: FontWeight.w600,
    ),
  );

  // Arabic variant
  static TextTheme get arabicTextTheme => textTheme.copyWith(
    displayLarge: GoogleFonts.ibmPlexSansArabic(
      fontSize: 48,
      height: 1.5,
      fontWeight: FontWeight.w700,
    ),
    displayMedium: GoogleFonts.ibmPlexSansArabic(
      fontSize: 36,
      height: 1.55,
      fontWeight: FontWeight.w700,
    ),
    headlineLarge: GoogleFonts.ibmPlexSansArabic(
      fontSize: 24,
      height: 1.67,
      fontWeight: FontWeight.w700,
    ),
    headlineMedium: GoogleFonts.ibmPlexSansArabic(
      fontSize: 20,
      height: 1.7,
      fontWeight: FontWeight.w700,
    ),
    bodyLarge: GoogleFonts.ibmPlexSansArabic(
      fontSize: 15,
      height: 1.8,
      fontWeight: FontWeight.w500,
    ),
    bodyMedium: GoogleFonts.ibmPlexSansArabic(
      fontSize: 14,
      height: 1.78,
      fontWeight: FontWeight.w500,
    ),
  );
}
