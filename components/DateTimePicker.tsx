/**
 * DateTimePicker Component
 * Reusable date and time picker with native picker support
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePickerModule from '@react-native-community/datetimepicker';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants';

interface DateTimePickerProps {
  /**
   * Label for the field
   */
  label: string;

  /**
   * Selected value (Date object or null)
   */
  value: Date | null;

  /**
   * Callback when date is selected
   */
  onChange: (date: Date) => void;

  /**
   * Type of picker: 'date', 'time', or 'datetime'
   * @default 'date'
   */
  mode?: 'date' | 'time' | 'datetime';

  /**
   * Placeholder text when no value selected
   */
  placeholder?: string;

  /**
   * Display format for the selected value
   */
  displayFormat?: (date: Date) => string;

  /**
   * Whether field is required
   */
  required?: boolean;

  /**
   * Custom style
   */
  style?: any;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  label,
  value,
  onChange,
  mode = 'date',
  placeholder = 'Select date/time',
  displayFormat,
  required = false,
  style,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>(
    mode === 'datetime' ? 'date' : mode
  );

  // Default display format based on mode
  const getDefaultFormat = (date: Date) => {
    if (mode === 'date') {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    } else if (mode === 'time') {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else {
      return (
        date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }) +
        ' ' +
        date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }
  };

  const displayValue = value ? (displayFormat ? displayFormat(value) : getDefaultFormat(value)) : placeholder;

  const handleDateTimeChange = (event: any, selectedDate: Date | undefined) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (selectedDate) {
      if (mode === 'datetime' && pickerMode === 'date') {
        // After selecting date, show time picker
        setPickerMode('time');
        // Update the date part but keep existing time
        const newDate = new Date(selectedDate);
        if (value) {
          newDate.setHours(value.getHours(), value.getMinutes());
        }
        onChange(newDate);
      } else {
        // Final selection (either date-only, time-only, or datetime after time)
        onChange(selectedDate);
        if (mode !== 'datetime' || pickerMode === 'time') {
          setShowPicker(false);
          if (mode === 'datetime') {
            setPickerMode('date');
          }
        }
      }
    }
  };

  const handleClose = () => {
    setShowPicker(false);
    if (mode === 'datetime') {
      setPickerMode('date');
    }
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: Spacing.md,
    },
    label: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.xs,
    },
    labelText: {
      flex: 1,
    },
    requiredAsterisk: {
      color: Colors.danger,
      fontSize: FontSize.lg,
    },
    button: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.md,
      minHeight: 48,
    },
    buttonText: {
      flex: 1,
      fontSize: FontSize.base,
      color: value ? (isDark ? Colors.dark.text : Colors.text) : (isDark ? Colors.dark.textSecondary : Colors.textSecondary),
    },
    icon: {
      color: Colors.primary,
    },
    pickerContainer: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      paddingBottom: Spacing.lg,
    },
    pickerHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    pickerTitle: {
      fontSize: FontSize.lg,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
    },
    pickerButtons: {
      flexDirection: 'row',
      gap: Spacing.md,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
    },
    cancelButton: {
      flex: 1,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
      alignItems: 'center',
    },
    cancelButtonText: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
    },
    confirmButton: {
      flex: 1,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      backgroundColor: Colors.primary,
      alignItems: 'center',
    },
    confirmButtonText: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: Colors.white,
    },
  });

  const getIconName = () => {
    if (mode === 'date') return 'calendar-today';
    if (mode === 'time') return 'access-time';
    return 'schedule';
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.label}>
        <Text style={styles.labelText}>{label}</Text>
        {required && <Text style={styles.requiredAsterisk}>*</Text>}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setShowPicker(true);
          setPickerMode(mode === 'datetime' ? 'date' : mode);
        }}
      >
        <Text style={styles.buttonText}>{displayValue}</Text>
        <MaterialIcons name={getIconName() as any} size={20} style={styles.icon} />
      </TouchableOpacity>

      {/* Native Picker */}
      {showPicker && (
        <>
          {Platform.OS === 'ios' ? (
            <Modal
              transparent
              animationType="slide"
              visible={showPicker}
              onRequestClose={handleClose}
            >
              <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                <View style={styles.pickerContainer}>
                  <View style={styles.pickerHeader}>
                    <Text style={styles.pickerTitle}>
                      {pickerMode === 'date' ? 'Select Date' : 'Select Time'}
                    </Text>
                  </View>

                  <DateTimePickerModule
                    value={value || new Date()}
                    mode={pickerMode}
                    display="spinner"
                    onChange={handleDateTimeChange}
                    textColor={isDark ? Colors.dark.text : Colors.text}
                  />

                  <View style={styles.pickerButtons}>
                    <TouchableOpacity
                      style={styles.cancelButton}
                      onPress={handleClose}
                    >
                      <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.confirmButton}
                      onPress={() => {
                        if (mode !== 'datetime' || pickerMode === 'time') {
                          setShowPicker(false);
                          if (mode === 'datetime') {
                            setPickerMode('date');
                          }
                        } else if (pickerMode === 'date') {
                          setPickerMode('time');
                        }
                      }}
                    >
                      <Text style={styles.confirmButtonText}>
                        {mode === 'datetime' && pickerMode === 'date'
                          ? 'Next'
                          : 'Done'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          ) : (
            <DateTimePickerModule
              value={value || new Date()}
              mode={pickerMode}
              display="default"
              onChange={handleDateTimeChange}
            />
          )}
        </>
      )}
    </View>
  );
};
