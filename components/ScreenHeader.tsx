/**
 * ScreenHeader Component
 * Consistent screen header for all app screens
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
import { Colors, Spacing, FontSize, FontWeight } from '../constants';

interface ScreenHeaderProps {
  /**
   * Header title
   */
  title: string;

  /**
   * Optional subtitle
   */
  subtitle?: string;

  /**
   * Left icon name (for back button, menu, etc.)
   */
  leftIcon?: string;

  /**
   * Left icon callback
   */
  onLeftPress?: () => void;

  /**
   * Right icon name
   */
  rightIcon?: string;

  /**
   * Right icon callback
   */
  onRightPress?: () => void;

  /**
   * Custom left component
   */
  leftComponent?: React.ReactNode;

  /**
   * Custom right component
   */
  rightComponent?: React.ReactNode;

  /**
   * Whether to show divider at bottom
   * @default true
   */
  showDivider?: boolean;

  /**
   * Custom container style
   */
  style?: ViewStyle;

  /**
   * Custom title style
   */
  titleStyle?: TextStyle;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  leftIcon,
  onLeftPress,
  rightIcon,
  onRightPress,
  leftComponent,
  rightComponent,
  showDivider = true,
  style,
  titleStyle,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderBottomWidth: showDivider ? 1 : 0,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    contentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    titleContainer: {
      flex: 1,
      marginHorizontal: Spacing.md,
    },
    title: {
      fontSize: FontSize.xl,
      fontWeight: FontWeight.bold as any,
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: subtitle ? 2 : 0,
    },
    subtitle: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    iconButton: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.sm,
      minHeight: 44,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  return (
    <View style={[styles.container, style]}>
      <View style={styles.contentContainer}>
        {/* Left Icon/Component */}
        {leftComponent ? (
          leftComponent
        ) : leftIcon ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onLeftPress}
            disabled={!onLeftPress}
          >
            <MaterialIcons
              name={leftIcon as any}
              size={24}
              color={isDark ? Colors.dark.text : Colors.text}
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 44 }} />
        )}

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, titleStyle]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>

        {/* Right Icon/Component */}
        {rightComponent ? (
          rightComponent
        ) : rightIcon ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onRightPress}
            disabled={!onRightPress}
          >
            <MaterialIcons
              name={rightIcon as any}
              size={24}
              color={isDark ? Colors.dark.text : Colors.text}
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>
    </View>
  );
};
