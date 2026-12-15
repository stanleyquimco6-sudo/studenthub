/**
 * EmptyState Component
 * Display when no data is available
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '../constants';

interface EmptyStateProps {
  /**
   * Icon name from MaterialIcons
   * @default 'info'
   */
  icon?: string;

  /**
   * Icon color
   * @default Colors.primary
   */
  iconColor?: string;

  /**
   * Icon size
   * @default 64
   */
  iconSize?: number;

  /**
   * Title text
   */
  title: string;

  /**
   * Description text
   */
  description?: string;

  /**
   * Action button text
   */
  actionLabel?: string;

  /**
   * Action button callback
   */
  onAction?: () => void;

  /**
   * Custom container style
   */
  style?: ViewStyle;

  /**
   * Custom title style
   */
  titleStyle?: TextStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'info',
  iconColor = Colors.primary,
  iconSize = 64,
  title,
  description,
  actionLabel,
  onAction,
  style,
  titleStyle,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xxxl,
    },
    icon: {
      marginBottom: Spacing.lg,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    description: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      marginBottom: Spacing.lg,
      lineHeight: 20,
    },
    actionButton: {
      backgroundColor: Colors.primary,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.sm,
    },
    actionButtonText: {
      color: Colors.white,
      fontSize: FontSize.base,
      fontWeight: '600',
    },
  });

  return (
    <View style={[styles.container, style]}>
      <View style={styles.icon}>
        <MaterialIcons name={icon as any} size={iconSize} color={iconColor} />
      </View>

      <Text style={[styles.title, titleStyle]}>{title}</Text>

      {description && <Text style={styles.description}>{description}</Text>}

      {actionLabel && onAction && (
        <TouchableOpacity style={styles.actionButton} onPress={onAction}>
          <MaterialIcons name="add" size={20} color={Colors.white} />
          <Text style={styles.actionButtonText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
