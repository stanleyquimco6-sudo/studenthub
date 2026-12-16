import React, { useState } from "react";
import {
  TextInput,
  StyleSheet,
  TextInputProps,
  useColorScheme,
  View,
} from "react-native";
import { Colors, Spacing, BorderRadius, FontSize, Shadows } from "../constants";

interface InputFieldProps extends TextInputProps {
  label?: string;
}

/**
 * Reusable Input Field component with theme support
 * Features: Blue focus border, proper padding, rounded corners, dark mode support
 */
export const InputField: React.FC<InputFieldProps> = ({
  label,
  ...props
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [isFocused, setIsFocused] = useState(false);

  const styles = StyleSheet.create({
    container: {
      position: "relative",
    },
    input: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      borderWidth: 2,
      borderColor: isFocused ? Colors.primary : (isDark ? Colors.dark.border : Colors.border),
      fontSize: FontSize.base,
      fontWeight: "400",
      transition: "all 0.2s ease-in-out",
      minHeight: Spacing.inputHeight,
    },
    focusedInput: {
      borderColor: Colors.primary,
      backgroundColor: isDark ? Colors.dark.surface : Colors.primaryLight,
      ...Shadows.md,
    },
  });

  return (
    <View style={styles.container}>
      <TextInput
        {...props}
        style={[
          styles.input,
          isFocused && styles.focusedInput,
          props.style,
        ]}
        placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          props.onBlur?.(e);
        }}
      />
    </View>
  );
};
