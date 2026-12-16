import React from "react";
import { StyleSheet } from "react-native";
import { Colors, Spacing } from "../constants";
import { Card } from "./Card";
import { ThemedText } from "./ThemedText";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  borderColor?: string;
  icon?: string;
}

/**
 * Reusable Stat Card component for dashboard stats
 * Displays metrics with consistent styling and visual hierarchy
 */
export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  borderColor = Colors.primary,
  icon,
}) => {
  const styles = StyleSheet.create({
    container: {
      borderLeftColor: borderColor,
    },
    valueStyle: {
      color: borderColor,
      marginVertical: Spacing.sm,
    },
  });

  return (
    <Card style={styles.container} borderLeftColor={borderColor} variant="elevated">
      <ThemedText 
        variant="caption" 
        color="textSecondary"
        style={{ marginBottom: Spacing.xs }}
      >
        {title.toUpperCase()}
      </ThemedText>
      <ThemedText
        variant="h1"
        style={styles.valueStyle}
      >
        {value}
      </ThemedText>
      {subtitle && (
        <ThemedText 
          variant="caption" 
          color="textSecondary"
          style={{ marginTop: Spacing.sm }}
        >
          {subtitle}
        </ThemedText>
      )}
    </Card>
  );
};
