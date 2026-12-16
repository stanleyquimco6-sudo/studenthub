/**
 * App Navigation Layout with Top Bar and Drawer
 * Main navigation after authentication
 */

import React, { useState } from 'react';
import { View, useColorScheme, TouchableOpacity, Text } from 'react-native';
import { Stack, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerNavigator } from '../../components/DrawerNavigator';
import { Colors } from '../../constants';
import { useAuth } from '../../context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user } = useAuth();
  const insets = useSafeAreaInsets();

  console.log('🔝 AppLayout rendered');

  const handleOpenDrawer = () => {
    console.log('📂 Opening drawer');
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    console.log('📂 Closing drawer');
    setDrawerOpen(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Top Navigation Bar - Fixed at top */}
      <View
        style={{
          backgroundColor: Colors.primary,
          paddingTop: insets.top,
          paddingHorizontal: 16,
          paddingBottom: 10,
          paddingLeft: 16 + insets.left,
          paddingRight: 16 + insets.right,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity 
            onPress={handleOpenDrawer} 
            style={{ padding: 4 }}
            activeOpacity={0.7}
          >
            <MaterialIcons name="menu" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={{ flex: 1, paddingLeft: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#fff' }}>
              StudentHub
            </Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>
              Welcome, {user?.name || 'Student'}
            </Text>
          </View>

          <TouchableOpacity 
            style={{ padding: 4 }} 
            activeOpacity={0.7}
            onPress={() => router.push('/(app)/profile')}
          >
            <MaterialIcons name="person" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Screen Content - Fills remaining space */}
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="tasks" />
        <Stack.Screen name="grades" />
        <Stack.Screen name="notes" />
        <Stack.Screen name="profile" />
      </Stack>

      {/* Drawer Navigation */}
      <DrawerNavigator
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        activeRoute=""
      />
    </View>
  );
}
