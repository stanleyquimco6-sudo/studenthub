import React from 'react';
import { View, TouchableOpacity, useColorScheme, StyleSheet, Text, SafeAreaView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '../constants';
import { useAuth } from '../context/AuthContext';

interface AppTopBarProps {
  onMenuPress: () => void;
}

export const AppTopBar: React.FC<AppTopBarProps> = ({ onMenuPress }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user } = useAuth();

  const styles = StyleSheet.create({
    safeArea: {
      backgroundColor: isDark ? '#1a1a1a' : Colors.primary,
    },
    headerContainer: {
      backgroundColor: isDark ? '#1a1a1a' : Colors.primary,
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : Colors.primary,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    titleContainer: {
      flex: 1,
      paddingLeft: 12,
    },
    title: {
      fontSize: FontSize.large,
      fontWeight: '700',
      color: Colors.white,
    },
    subtitle: {
      fontSize: FontSize.small,
      color: 'rgba(255, 255, 255, 0.8)',
      marginTop: 2,
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={onMenuPress}
          style={{ paddingHorizontal: 8, paddingVertical: 4 }}
        >
          <MaterialIcons
            name="menu"
            size={28}
            color={Colors.white}
          />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>StudentHub</Text>
          <Text style={styles.subtitle}>Welcome, {user?.name || 'Student'}</Text>
        </View>
        <TouchableOpacity style={{ paddingHorizontal: 8, paddingVertical: 4 }}>
          <MaterialIcons
            name="account-circle"
            size={28}
            color={Colors.white}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
