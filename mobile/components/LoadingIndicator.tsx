/**
 * LoadingIndicator Component
 * Reusable loading spinner with optional label and overlay
 */

import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  useColorScheme,
  ViewStyle,
} from 'react-native';
import { Colors, Spacing, FontSize, Shadows } from '../constants';

interface LoadingIndicatorProps {
  /**
   * Show full screen loading overlay
   * @default false
   */
  fullScreen?: boolean;

  /**
   * Size of the spinner
   * @default 'large'
   */
  size?: 'small' | 'large';

  /**
   * Color of the spinner
   * @default Colors.primary
   */
  color?: string;

  /**
   * Optional label text
   */
  label?: string;

  /**
   * Custom container style
   */
  style?: ViewStyle;
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  fullScreen = false,
  size = 'large',
  color = Colors.primary,
  label,
  style,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: Spacing.xxxl,
    },
    fullScreenContainer: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 999,
    },
    content: {
      alignItems: 'center',
      gap: Spacing.md,
      padding: Spacing.lg,
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: 12,
      ...Shadows.lg,
    },
    label: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.text : Colors.text,
      marginTop: Spacing.md,
      fontWeight: '500',
    },
  });

  const containerStyle = fullScreen ? styles.fullScreenContainer : styles.container;

  return (
    <View style={[containerStyle, style]}>
      <View style={fullScreen ? styles.content : undefined}>
        <ActivityIndicator size={size} color={color} />
        {label && <Text style={styles.label}>{label}</Text>}
      </View>
    </View>
  );
};
