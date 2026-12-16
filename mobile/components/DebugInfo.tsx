import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '../constants';
import { API_BASE_URL } from '../utils/api';

export function DebugInfo() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#333' : '#f0f0f0',
      padding: Spacing.sm,
      borderRadius: BorderRadius.sm,
      marginBottom: Spacing.md,
      borderLeftWidth: 3,
      borderLeftColor: Colors.warning,
    },
    title: {
      fontSize: FontSize.xs,
      fontWeight: '600',
      color: isDark ? '#888' : '#666',
      textTransform: 'uppercase',
      marginBottom: Spacing.xs,
    },
    value: {
      fontSize: FontSize.xs,
      color: isDark ? '#aaa' : '#333',
      fontFamily: 'monospace',
      wordBreak: 'break-all' as any,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔧 Debug Info</Text>
      <Text style={styles.value}>API Base URL: {API_BASE_URL}</Text>
    </View>
  );
}
