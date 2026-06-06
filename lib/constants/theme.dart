import 'package:flutter/material.dart';

class CineColors {
  static const Color background = Color(0xFF0F1E24); // Obsidian ocean dark
  static const Color surface = Color(0xFF172C33);    // Soft card charcoal blue
  static const Color primary = Color(0xFFE5A93B);    // Gold branding yellow
  static const Color textMain = Color(0xFFFFFFFF);   // Pure white headings
  static const Color textMuted = Color(0xFF90A4AE);  // Slate silver subtext
  static const Color error = Color(0xFFE57373);      // Crimson red
  static const Color accentRed = Color(0xFFFF5252);  // The Batman Profile Cover vibe
}

class CineTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: CineColors.primary,
      scaffoldBackgroundColor: CineColors.background,
      cardColor: CineColors.surface,
      appBarTheme: const AppBarTheme(
        backgroundColor: CineColors.background,
        elevation: 0,
        centerTitle: true,
        iconTheme: IconThemeData(color: CineColors.primary),
        titleTextStyle: TextStyle(
          color: CineColors.textMain,
          fontSize: 20,
          fontWeight: FontWeight.bold,
          letterSpacing: 1.2,
        ),
      ),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: CineColors.background,
        selectedItemColor: CineColors.primary,
        unselectedItemColor: CineColors.textMuted,
        elevation: 8,
        type: BottomNavigationBarType.fixed,
      ),
      textTheme: const TextTheme(
        headlineLarge: TextStyle(
          color: CineColors.textMain,
          fontSize: 28,
          fontWeight: FontWeight.bold,
          letterSpacing: -0.5,
        ),
        headlineMedium: TextStyle(
          color: CineColors.textMain,
          fontSize: 20,
          fontWeight: FontWeight.bold,
        ),
        bodyLarge: TextStyle(
          color: CineColors.textMain,
          fontSize: 16,
        ),
        bodyMedium: TextStyle(
          color: CineColors.textMuted,
          fontSize: 14,
        ),
      ),
      colorScheme: const ColorScheme.dark(
        primary: CineColors.primary,
        surface: CineColors.surface,
        error: CineColors.error,
      ),
    );
  }
}
