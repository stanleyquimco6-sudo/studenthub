/**
 * Error Alert Component
 * Displays error messages with retry and dismiss options
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  useColorScheme,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, Shadows } from '../constants';

interface ErrorAlertProps {
  /**
   * Error message to display
   */
  message?: string;

  /**
   * Whether to show retry button
   * @default false
   */
  showRetry?: boolean;

  /**
   * Callback when retry button is pressed
   */
  onRetry?: () => void;

  /**
   * Callback when alert is dismissed
   */
  onDismiss?: () => void;

  /**
   * Whether the alert is visible
   * @default false
   */
  visible?: boolean;

  /**
   * Auto-dismiss after this many milliseconds
   * @default undefined (no auto-dismiss)
   */
  autoHideDuration?: number;

  /**
   * Custom style
   */
  style?: ViewStyle;

  /**
   * Whether retry is loading
   * @default false
   */
  isRetryLoading?: boolean;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  message = 'An error occurred',
  showRetry = false,
  onRetry,
  onDismiss,
  visible = false,
  autoHideDuration,
  style,
  isRetryLoading = false,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isVisible, setIsVisible] = useState(visible);
  const [animationValue] = useState(new Animated.Value(0));

  /**
   * Handle dismissing the alert
   */
  const handleDismiss = React.useCallback(() => {
    Animated.timing(animationValue, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setIsVisible(false);
      onDismiss?.();
    });
  }, [animationValue, onDismiss]);

  /**
   * Animate alert in/out
   */
  useEffect(() => {
    if (visible !== isVisible) {
      Animated.timing(animationValue, {
        toValue: visible ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();

      setIsVisible(visible);
    }
  }, [visible, isVisible, animationValue]);

  /**
   * Auto-hide alert after duration
   */
  useEffect(() => {
    if (visible && autoHideDuration) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [visible, autoHideDuration, handleDismiss]);

  const opacity = animationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const translateY = animationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-50, 0],
  });

  const styles = StyleSheet.create({
    container: {
      opacity,
      transform: [{ translateY }],
      marginHorizontal: Spacing.lg,
      marginTop: Spacing.lg,
      borderRadius: 8,
      overflow: 'hidden',
      ...Shadows.md,
    },
    alert: {
      backgroundColor: isDark ? '#EF4444' : Colors.error,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: Spacing.md,
    },
    icon: {
      marginTop: 2,
      color: '#fff',
      flexShrink: 0,
    },
    content: {
      flex: 1,
      gap: Spacing.sm,
    },
    message: {
      color: '#fff',
      fontSize: FontSize.sm,
      fontWeight: '500',
      lineHeight: FontSize.sm * 1.4,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginTop: Spacing.sm,
    },
    button: {
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      borderRadius: 6,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 32,
    },
    buttonRetry: {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    buttonText: {
      color: '#fff',
      fontSize: FontSize.xs,
      fontWeight: '600',
    },
    dismissIcon: {
      position: 'absolute',
      top: Spacing.md,
      right: Spacing.md,
      padding: Spacing.sm,
    },
  });

  if (!isVisible) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, style]}>
      <View style={styles.alert}>
        <MaterialIcons name="error" size={20} style={styles.icon} />
        <View style={styles.content}>
          <Text style={styles.message}>{message}</Text>

          {(showRetry || onRetry) && (
            <View style={styles.buttonContainer}>
              {showRetry && onRetry && (
                <TouchableOpacity
                  style={[styles.button, styles.buttonRetry]}
                  onPress={onRetry}
                  disabled={isRetryLoading}
                >
                  <Text style={styles.buttonText}>
                    {isRetryLoading ? 'Retrying...' : 'Retry'}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity style={styles.button} onPress={handleDismiss}>
                <Text style={styles.buttonText}>Dismiss</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {!showRetry && (
          <TouchableOpacity
            style={styles.dismissIcon}
            onPress={handleDismiss}
          >
            <MaterialIcons name="close" size={20} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};
