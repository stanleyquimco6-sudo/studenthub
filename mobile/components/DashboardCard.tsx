import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from "react-native";
import { Colors, BorderRadius, Spacing, FontSize, Shadows } from "../constants";

interface DashboardCardProps {
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  value?: string;
  description?: string;
  onPress: () => void;
  backgroundColor?: string;
  iconColor?: string;
}

/**
 * Reusable dashboard card component
 * Displays a feature card with icon, title, and navigation
 * Uses design system colors and typography
 */
export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  icon,
  value,
  description,
  onPress,
  backgroundColor = Colors.primary,
  iconColor = Colors.white,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginHorizontal: Spacing.sm,
      marginVertical: Spacing.md,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      ...Shadows.md,
    },
    pressedContainer: {
      opacity: 0.7,
      transform: [{ scale: 0.98 }],
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: BorderRadius.full,
      backgroundColor: backgroundColor,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: Spacing.md,
      ...Shadows.lg,
    },
    title: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      textAlign: "center",
      marginBottom: Spacing.xs,
    },
    value: {
      fontSize: FontSize.lg,
      fontWeight: "bold",
      color: backgroundColor,
      textAlign: "center",
      marginBottom: Spacing.xs,
    },
    description: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: "center",
    },
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressedContainer,
      ]}
    >
      <View style={styles.iconContainer}>
        <MaterialIcons name={icon} size={28} color={iconColor} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {value && <Text style={styles.value}>{value}</Text>}
      {description && <Text style={styles.description}>{description}</Text>}
    </Pressable>
  );
};
