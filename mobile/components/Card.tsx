import React from "react";
import { StyleSheet, View, ViewStyle, useColorScheme } from "react-native";
import { BorderRadius, Colors, Spacing, Shadows } from "../constants";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  borderLeftColor?: string;
  padding?: number;
  variant?: "default" | "elevated";
}

/**
 * Reusable Card component for consistent styling
 * Uses design system shadows, spacing, and colors
 */
export const Card: React.FC<CardProps> = ({
  children,
  style,
  borderLeftColor,
  padding = Spacing.cardPadding,
  variant = "default",
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const styles = StyleSheet.create({
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      padding,
      marginBottom: Spacing.md,
      borderLeftWidth: borderLeftColor ? 4 : 0,
      borderLeftColor: borderLeftColor || "transparent",
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      ...(variant === "elevated" ? Shadows.lg : Shadows.md),
    },
  });

  return <View style={[styles.card, style]}>{children}</View>;
};
