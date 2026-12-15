/**
 * App Drawer Layout with Stack Navigator
 * Main navigation after authentication
 * Uses drawer for sidebar navigation + stack for screens
 */

import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Stack, usePathname } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerNavigator } from '../../components/DrawerNavigator';
import { Colors } from '../../constants';

export default function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  const handleOpenDrawer = () => {
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  // Menu button component
  const MenuButton = () => {
    return (
      <TouchableOpacity
        onPress={handleOpenDrawer}
        style={{ paddingHorizontal: 16, paddingVertical: 8 }}
      >
        <MaterialIcons
          name="menu"
          size={24}
          color={Colors.text}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            color: Colors.text,
            fontWeight: '600',
            fontSize: 18,
          },
          headerLeft: MenuButton,
        }}
      >
        <Stack.Screen
          name="dashboard"
          options={{
            title: 'Dashboard',
          }}
        />
        <Stack.Screen
          name="tasks"
          options={{
            title: 'Tasks',
          }}
        />
        <Stack.Screen
          name="grades"
          options={{
            title: 'Study Planner',
          }}
        />
        <Stack.Screen
          name="notes"
          options={{
            title: 'Notes',
          }}
        />
        <Stack.Screen
          name="profile"
          options={{
            title: 'Profile',
          }}
        />
        <Stack.Screen
          name="about"
          options={{
            title: 'About',
          }}
        />
      </Stack>

      <DrawerNavigator
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        activeRoute={pathname}
      />
    </View>
  );
}
