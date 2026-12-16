/**
 * ConfirmationDialog Component
 * Reusable modal for confirmations with blue theme and shadows
 */

import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  ViewStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from '../constants';

interface ConfirmationDialogProps {
  /**
   * Whether the dialog is visible
   */
  visible: boolean;

  /**
   * Dialog title
   */
  title: string;

  /**
   * Dialog message/description
   */
  message: string;

  /**
   * Confirm button text
   * @default 'Confirm'
   */
  confirmLabel?: string;

  /**
   * Cancel button text
   * @default 'Cancel'
   */
  cancelLabel?: string;

  /**
   * Confirm button style: 'danger' for destructive actions
   * @default 'primary'
   */
  confirmStyle?: 'primary' | 'danger';

  /**
   * Icon name from MaterialIcons
   */
  icon?: string;

  /**
   * Icon color
   */
  iconColor?: string;

  /**
   * Callback when confirm is pressed
   */
  onConfirm: () => void;

  /**
   * Callback when cancel is pressed or dialog is dismissed
   */
  onCancel: () => void;

  /**
   * Whether confirm button is loading
   */
  isLoading?: boolean;

  /**
   * Custom container style
   */
  style?: ViewStyle;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmStyle = 'primary',
  icon,
  iconColor,
  onConfirm,
  onCancel,
  isLoading = false,
  style,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const confirmColor = confirmStyle === 'danger' ? Colors.danger : Colors.primary;

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xl,
      marginHorizontal: Spacing.lg,
      alignItems: 'center',
      minWidth: '80%',
      maxWidth: '90%',
      ...Shadows.xl,
    },
    icon: {
      marginBottom: Spacing.md,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      textAlign: 'center',
    },
    message: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      marginBottom: Spacing.xl,
      lineHeight: 20,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: Spacing.md,
      width: '100%',
    },
    button: {
      flex: 1,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 44,
      ...Shadows.md,
    },
    confirmButton: {
      backgroundColor: confirmColor,
    },
    cancelButton: {
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
    },
    buttonText: {
      fontSize: FontSize.base,
      fontWeight: '600',
    },
    confirmText: {
      color: Colors.white,
    },
    cancelText: {
      color: isDark ? Colors.dark.text : Colors.text,
    },
    disabledButton: {
      opacity: 0.6,
    },
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, style]}>
          {icon && (
            <View style={styles.icon}>
              <MaterialIcons
                name={icon as any}
                size={48}
                color={iconColor || Colors.primary}
              />
            </View>
          )}

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={[styles.buttonText, styles.cancelText]}>
                {cancelLabel}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.confirmButton,
                isLoading && styles.disabledButton,
              ]}
              onPress={onConfirm}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <MaterialIcons
                  name="hourglass-bottom"
                  size={20}
                  color={Colors.white}
                />
              ) : (
                <Text style={[styles.buttonText, styles.confirmText]}>
                  {confirmLabel}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
