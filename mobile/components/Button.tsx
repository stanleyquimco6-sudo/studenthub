import React from "react";
import {
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    useColorScheme,
    ViewStyle,
    ActivityIndicator,
} from "react-native";
import { BorderRadius, Colors, FontSize, Spacing, Shadows } from "../constants";

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "small" | "medium" | "large";
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
  isLoading?: boolean;
}

/**
 * Reusable Button component with multiple variants
 * Uses design system colors, typography, and shadows
 */
export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = "primary",
  size = "medium",
  style,
  textStyle,
  disabled = false,
  isLoading = false,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return { 
          backgroundColor: Colors.primary,
          shadowColor: Colors.primary,
        };
      case "secondary":
        return {
          backgroundColor: isDark ? Colors.dark.border : Colors.border,
        };
      case "danger":
        return { 
          backgroundColor: Colors.danger,
          shadowColor: Colors.danger,
        };
      case "success":
        return { 
          backgroundColor: Colors.success,
          shadowColor: Colors.success,
        };
      default:
        return { backgroundColor: Colors.primary };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md };
      case "medium":
        return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg };
      case "large":
        return { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xl };
      default:
        return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg };
    }
  };

  const getTextSize = () => {
    switch (size) {
      case "small":
        return FontSize.sm;
      case "medium":
        return FontSize.base;
      case "large":
        return FontSize.md;
      default:
        return FontSize.base;
    }
  };

  const styles = StyleSheet.create({
    button: {
      borderRadius: BorderRadius.md,
      justifyContent: "center",
      alignItems: "center",
      opacity: disabled ? 0.5 : 1,
      flexDirection: "row",
      gap: Spacing.sm,
      ...Shadows.md,
    },
    text: {
      fontWeight: "600",
      color: variant === "secondary" ? (isDark ? Colors.dark.text : Colors.text) : Colors.white,
    },
  });

  return (
    <TouchableOpacity
      style={[styles.button, getVariantStyles(), getSizeStyles(), style]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === "secondary" ? (isDark ? Colors.dark.text : Colors.text) : Colors.white} 
        />
      ) : null}
      <Text style={[styles.text, { fontSize: getTextSize() }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
