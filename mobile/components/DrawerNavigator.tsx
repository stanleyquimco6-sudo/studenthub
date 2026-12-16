/**
 * DrawerNavigator Component
 * Custom left-side navigation drawer for StudentHub
 * Displays navigation items, user info, and logout
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Spacing, FontSize, FontWeight } from '../constants';
import { useAuth } from '../context/AuthContext';
import { ConfirmationDialog } from './ConfirmationDialog';

interface DrawerItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

interface DrawerNavigatorProps {
  /**
   * Whether drawer is open
   */
  isOpen: boolean;

  /**
   * Callback when drawer should close
   */
  onClose: () => void;

  /**
   * Currently active route
   */
  activeRoute?: string;
}

export const DrawerNavigator: React.FC<DrawerNavigatorProps> = ({
  isOpen,
  onClose,
  activeRoute,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user, logout } = useAuth();
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const screenWidth = Dimensions.get('window').width;
  const drawerWidth = Math.min(screenWidth * 0.75, 280);

  const navigationItems: DrawerItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/(app)/dashboard' },
    { label: 'Tasks', icon: 'checklist', route: '/(app)/tasks' },
    { label: 'Notes', icon: 'note', route: '/(app)/notes' },
    { label: 'Study Planner', icon: 'schedule', route: '/(app)/grades' },
    { label: 'Add Grade', icon: 'add-circle', route: '/(app)/add-grade' },
    { label: 'Profile', icon: 'person', route: '/(app)/profile' },
  ];

  const handleNavigate = (route: string) => {
    router.push(route as any);
    onClose();
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setLogoutConfirmVisible(false);
      router.replace('/auth/login');
    } catch (err: any) {
      console.error('Logout failed:', err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const styles = StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    drawerContainer: {
      flex: 1,
      width: drawerWidth,
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      flexDirection: 'column',
    },
    header: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.md,
    },
    branding: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.sm,
    },
    brandIcon: {
      fontSize: 28,
    },
    brandText: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold as any,
      color: isDark ? Colors.dark.text : Colors.text,
    },
    closeButton: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.sm,
    },
    userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.md,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      color: Colors.white,
      fontWeight: FontWeight.bold as any,
      fontSize: FontSize.md,
    },
    userDetails: {
      flex: 1,
    },
    userName: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: 2,
    },
    userEmail: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    content: {
      flex: 1,
      paddingVertical: Spacing.md,
    },
    navigationItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      marginVertical: 2,
    },
    activeNavItem: {
      backgroundColor: isDark ? Colors.dark.border : Colors.primaryLight,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
    },
    navIcon: {
      marginRight: Spacing.md,
    },
    navLabel: {
      fontSize: FontSize.base,
      fontWeight: '500',
      color: isDark ? Colors.dark.textSecondary : Colors.text,
      flex: 1,
    },
    activeNavLabel: {
      color: Colors.primary,
      fontWeight: '600',
    },
    divider: {
      height: 1,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
      marginVertical: Spacing.md,
    },
    footer: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderTopWidth: 1,
      borderTopColor: isDark ? Colors.dark.border : Colors.border,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.danger,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: 8,
      gap: Spacing.md,
    },
    logoutButtonText: {
      color: Colors.white,
      fontWeight: '600',
      fontSize: FontSize.base,
    },
  });

  return (
    <>
      <Modal
        visible={isOpen}
        transparent
        animationType="none"
        onRequestClose={onClose}
      >
        <View style={{ flexDirection: 'row', flex: 1 }}>
          {/* Drawer */}
          <SafeAreaView style={styles.drawerContainer}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerTop}>
                <View style={styles.branding}>
                  <Text style={styles.brandIcon}>📚</Text>
                  <Text style={styles.brandText}>StudentHub</Text>
                </View>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={onClose}
                >
                  <MaterialIcons
                    name="close"
                    size={24}
                    color={isDark ? Colors.dark.text : Colors.text}
                  />
                </TouchableOpacity>
              </View>

              {/* User Info */}
              <View style={styles.userInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {getInitials(user?.name)}
                  </Text>
                </View>
                <View style={styles.userDetails}>
                  <Text
                    style={styles.userName}
                    numberOfLines={1}
                  >
                    {user?.name || 'User'}
                  </Text>
                  <Text
                    style={styles.userEmail}
                    numberOfLines={1}
                  >
                    {user?.email || 'No email'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Navigation Items */}
            <ScrollView style={styles.content}>
              {navigationItems.map((item, index) => (
                <TouchableOpacity
                  key={item.route}
                  style={[
                    styles.navigationItem,
                    activeRoute === item.route && styles.activeNavItem,
                  ]}
                  onPress={() => handleNavigate(item.route)}
                >
                  <MaterialIcons
                    name={item.icon as any}
                    size={22}
                    color={
                      activeRoute === item.route
                        ? Colors.primary
                        : isDark
                        ? Colors.dark.textSecondary
                        : Colors.textSecondary
                    }
                    style={styles.navIcon}
                  />
                  <Text
                    style={[
                      styles.navLabel,
                      activeRoute === item.route &&
                        styles.activeNavLabel,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Footer - Logout */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={() => setLogoutConfirmVisible(true)}
              >
                <MaterialIcons
                  name="logout"
                  size={20}
                  color={Colors.white}
                />
                <Text style={styles.logoutButtonText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>

          {/* Overlay */}
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={onClose}
          />
        </View>
      </Modal>

      {/* Logout Confirmation Dialog */}
      <ConfirmationDialog
        visible={logoutConfirmVisible}
        title="Logout"
        message="Are you sure you want to logout from StudentHub?"
        confirmLabel="Logout"
        confirmStyle="danger"
        icon="logout"
        iconColor={Colors.danger}
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmVisible(false)}
        isLoading={isLoggingOut}
      />
    </>
  );
};
