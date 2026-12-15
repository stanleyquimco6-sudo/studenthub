import React from "react";
import { Text, StyleSheet, TextStyle, useColorScheme } from "react-native";
import { Colors, FontSize, FontWeight } from "../constants";

interface ThemedTextProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "body" | "caption";
  weight?: keyof typeof FontWeight;
  color?: "primary" | "secondary" | "text" | "textSecondary";
  style?: TextStyle;
}

/**
 * Reusable Text component with theme-aware colors and typography
 * Use for consistent text styling across screens
 */
export const ThemedText: React.FC<ThemedTextProps> = ({
  children,
  variant = "body",
  weight = "normal",
  color = "text",
  style,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const getColor = () => {
    switch (color) {
      case "primary":
        return Colors.primary;
      case "secondary":
        return Colors.secondary;
      case "text":
        return isDark ? Colors.dark.text : Colors.text;
      case "textSecondary":
        return isDark ? Colors.dark.textSecondary : Colors.textSecondary;
      default:
        return isDark ? Colors.dark.text : Colors.text;
    }
  };

  const getSize = () => {
    switch (variant) {
      case "h1":
        return FontSize['4xl'];
      case "h2":
        return FontSize['3xl'];
      case "h3":
        return FontSize['2xl'];
      case "h4":
        return FontSize.xl;
      case "h5":
        return FontSize.lg;
      case "h6":
        return FontSize.md;
      case "body":
        return FontSize.base;
      case "caption":
        return FontSize.sm;
      default:
        return FontSize.base;
    }
  };

  const styles = StyleSheet.create({
    text: {
      fontSize: getSize(),
      fontWeight: weight as any,
      color: getColor(),
    },
  });

  return <Text style={[styles.text, style]}>{children}</Text>;
};
