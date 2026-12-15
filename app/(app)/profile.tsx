/**
 * Profile Screen
 * Displays user information and account settings
 * Professional profile management interface
 */

import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Modal,
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { router } from "expo-router";
import { useState } from "react";
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from "../../constants";
import { ConfirmationDialog } from "../../components/ConfirmationDialog";

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { user, logout, isLoading, updateProfile } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [updating, setUpdating] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      setLogoutConfirmVisible(false);
      router.replace("/auth/login");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!editName.trim() || !editEmail.trim()) {
      Alert.alert("Error", "Name and email cannot be empty");
      return;
    }

    try {
      setUpdating(true);
      await updateProfile({ name: editName.trim() });
      setEditModalVisible(false);
      Alert.alert("Success", "Profile updated successfully!");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getMemberDuration = (createdAt?: string) => {
    if (!createdAt) return "Recently joined";
    const created = new Date(createdAt);
    const now = new Date();
    const months = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));

    if (months > 0) {
      return `Member for ${months} month${months > 1 ? "s" : ""}`;
    }
    return `Member for ${days} day${days > 1 ? "s" : ""}`;
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      paddingVertical: Spacing.lg,
    },
    profileHeader: {
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xl,
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: Colors.primary,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: Spacing.lg,
      ...Shadows.lg,
    },
    avatarText: {
      color: Colors.white,
      fontWeight: "700",
      fontSize: FontSize['2xl'],
    },
    name: {
      fontSize: FontSize.xl,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    email: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.md,
    },
    memberStatus: {
      fontSize: FontSize.sm,
      color: Colors.primary,
      fontWeight: "600",
      backgroundColor: `${Colors.primary}15`,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.md,
      borderRadius: BorderRadius.md,
    },
    section: {
      marginTop: Spacing.lg,
      paddingHorizontal: Spacing.lg,
    },
    sectionTitle: {
      fontSize: FontSize.base,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.sm,
    },
    cardLabel: {
      fontSize: FontSize.sm,
      fontWeight: "600",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textTransform: "uppercase",
      marginBottom: Spacing.sm,
      letterSpacing: 0.5,
    },
    cardValue: {
      fontSize: FontSize.lg,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
    },
    statsContainer: {
      flexDirection: "row",
      gap: Spacing.md,
      marginTop: Spacing.lg,
    },
    statCard: {
      flex: 1,
      backgroundColor: `${Colors.primary}10`,
      borderRadius: BorderRadius.lg,
      padding: Spacing.md,
      alignItems: "center",
    },
    statValue: {
      fontSize: FontSize.xl,
      fontWeight: "700",
      color: Colors.primary,
      marginBottom: Spacing.xs,
    },
    statLabel: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: "center",
      fontWeight: "600",
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      marginBottom: Spacing.md,
      justifyContent: "space-between",
      ...Shadows.sm,
    },
    menuItemContent: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      gap: Spacing.md,
    },
    menuItemIcon: {
      width: 40,
      height: 40,
      borderRadius: BorderRadius.md,
      backgroundColor: `${Colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
    },
    menuItemText: {
      fontSize: FontSize.base,
      fontWeight: "500",
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
    },
    menuItemDescription: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xs,
    },
    logoutButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: `${Colors.danger}15`,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      marginBottom: Spacing.xxxl,
      justifyContent: "center",
      gap: Spacing.md,
      marginHorizontal: Spacing.lg,
      ...Shadows.sm,
    },
    logoutButtonText: {
      color: Colors.danger,
      fontWeight: "700",
      fontSize: FontSize.base,
    },
    editButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      backgroundColor: Colors.primary,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      borderRadius: BorderRadius.md,
    },
    editButtonText: {
      color: Colors.white,
      fontWeight: "600",
      fontSize: FontSize.sm,
    },
    divider: {
      height: 1,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
      marginVertical: Spacing.md,
    },
    modalContent: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    modalTitle: {
      fontSize: FontSize.xl,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
    },
    modalScrollContent: {
      padding: Spacing.lg,
    },
    inputGroup: {
      marginBottom: Spacing.lg,
    },
    label: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    input: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.background,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      fontSize: FontSize.base,
    },
    saveButton: {
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: Spacing.md,
      marginTop: Spacing.lg,
      ...Shadows.md,
    },
    saveButtonText: {
      color: Colors.white,
      fontWeight: "700",
      fontSize: FontSize.base,
    },
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(user?.name)}</Text>
          </View>

          <Text style={styles.name}>{user?.name || "Student"}</Text>
          <Text style={styles.email}>{user?.email || "No email"}</Text>
          <Text style={styles.memberStatus}>
            {getMemberDuration(user?.created_at)}
          </Text>
        </View>

        {/* Account Information Section */}
        <View style={styles.section}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[styles.sectionTitle, { color: Colors.primary }]}>📋 Account</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                setEditName(user?.name || "");
                setEditEmail(user?.email || "");
                setEditModalVisible(true);
              }}
            >
              <MaterialIcons name="edit" size={16} color={Colors.white} />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Full Name</Text>
            <Text style={styles.cardValue}>{user?.name || "N/A"}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Email Address</Text>
            <Text style={styles.cardValue}>{user?.email || "N/A"}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Member Since</Text>
            <Text style={styles.cardValue}>
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "N/A"}
            </Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: Colors.primary }]}>📊 Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>∞</Text>
              <Text style={styles.statLabel}>Unlimited Access</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>✓</Text>
              <Text style={styles.statLabel}>Account Active</Text>
            </View>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: Colors.primary }]}>⚙️ Settings</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <View style={styles.menuItemIcon}>
                <MaterialIcons name="notifications" size={20} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuItemText}>Notifications</Text>
                <Text style={styles.menuItemDescription}>
                  Manage notification preferences
                </Text>
              </View>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={24}
              color={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <View style={styles.menuItemIcon}>
                <MaterialIcons name="privacy-tip" size={20} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuItemText}>Privacy & Security</Text>
                <Text style={styles.menuItemDescription}>
                  Manage your privacy settings
                </Text>
              </View>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={24}
              color={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <View style={styles.menuItemIcon}>
                <MaterialIcons name="help" size={20} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuItemText}>Help & Support</Text>
                <Text style={styles.menuItemDescription}>
                  Get help or contact support
                </Text>
              </View>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={24}
              color={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setLogoutConfirmVisible(true)}
            disabled={loggingOut}
          >
            <MaterialIcons name="logout" size={20} color={Colors.danger} />
            <Text style={styles.logoutButtonText}>
              {loggingOut ? "Logging out..." : "Logout"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>✏️ Edit Profile</Text>
            <TouchableOpacity onPress={() => setEditModalVisible(false)}>
              <MaterialIcons
                name="close"
                size={24}
                color={isDark ? Colors.dark.text : Colors.text}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.modalScrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor={
                  isDark ? Colors.dark.textSecondary : Colors.textSecondary
                }
                value={editName}
                onChangeText={setEditName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor={
                  isDark ? Colors.dark.textSecondary : Colors.textSecondary
                }
                value={editEmail}
                onChangeText={setEditEmail}
                keyboardType="email-address"
                editable={false}
              />
              <Text style={[styles.cardLabel, { marginTop: Spacing.sm }]}>
                Email cannot be changed
              </Text>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile} disabled={updating}>
              <MaterialIcons name="check-circle" size={20} color={Colors.white} />
              <Text style={styles.saveButtonText}>{updating ? "Saving..." : "Save Changes"}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>

      {/* Logout Confirmation Dialog */}
      <ConfirmationDialog
        visible={logoutConfirmVisible}
        title="Logout"
        message="Are you sure you want to logout from StudentHub? You'll need to log back in to access your account."
        confirmLabel="Logout"
        confirmStyle="danger"
        icon="logout"
        iconColor={Colors.danger}
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmVisible(false)}
        isLoading={loggingOut}
      />
    </>
  );
}
