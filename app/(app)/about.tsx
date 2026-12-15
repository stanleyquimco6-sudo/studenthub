/**
 * About Screen
 * Information about StudentHub application
 * Features, tech stack, and developer credits
 */

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from "../../constants";

export default function AboutScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const appVersion = "1.0.0";
  const buildDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const features = [
    {
      icon: "dashboard",
      title: "Dashboard Overview",
      description: "Quick stats on tasks, grades, and study plans at a glance",
    },
    {
      icon: "checklist",
      title: "Task Management",
      description: "Create, complete, and track your academic assignments",
    },
    {
      icon: "schedule",
      title: "Study Planning",
      description: "Plan your study sessions with native date/time pickers",
    },
    {
      icon: "grade",
      title: "Grade Tracking",
      description: "Log and monitor your course grades and progress",
    },
    {
      icon: "note",
      title: "Note Taking",
      description: "Organize and manage your class notes by subject",
    },
    {
      icon: "person",
      title: "Profile Management",
      description: "Manage your account settings and preferences",
    },
  ];

  const techStack = [
    {
      name: "React Native",
      version: "0.81.5",
      description: "Cross-platform mobile framework",
    },
    {
      name: "Expo",
      version: "54.0.36",
      description: "React Native development platform",
    },
    {
      name: "Expo Router",
      version: "6.0.24",
      description: "File-based routing for navigation",
    },
    {
      name: "TypeScript",
      version: "5.9.2",
      description: "Type-safe JavaScript",
    },
    {
      name: "Laravel",
      version: "Backend",
      description: "RESTful API with Sanctum authentication",
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      paddingVertical: Spacing.lg,
    },
    header: {
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xl,
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    appIcon: {
      fontSize: 64,
      marginBottom: Spacing.md,
    },
    appName: {
      fontSize: FontSize['2xl'],
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    tagline: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.md,
      textAlign: "center",
    },
    versionBadge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: `${Colors.primary}15`,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.md,
      borderRadius: BorderRadius.md,
      gap: Spacing.sm,
    },
    versionText: {
      fontSize: FontSize.sm,
      fontWeight: "600",
      color: Colors.primary,
    },
    section: {
      marginTop: Spacing.lg,
      paddingHorizontal: Spacing.lg,
    },
    sectionTitle: {
      fontSize: FontSize.lg,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    description: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 22,
      marginBottom: Spacing.lg,
    },
    featureGrid: {
      gap: Spacing.md,
    },
    featureCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.sm,
    },
    featureHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      marginBottom: Spacing.md,
    },
    featureIcon: {
      width: 40,
      height: 40,
      borderRadius: BorderRadius.md,
      backgroundColor: `${Colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
    },
    featureTitle: {
      fontSize: FontSize.base,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
    },
    featureDescription: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 20,
    },
    techCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderLeftWidth: 4,
      borderLeftColor: Colors.success,
      ...Shadows.sm,
    },
    techInfo: {
      flex: 1,
    },
    techName: {
      fontSize: FontSize.base,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.xs,
    },
    techVersion: {
      fontSize: FontSize.sm,
      color: Colors.success,
      fontWeight: "600",
      marginBottom: Spacing.xs,
    },
    techDescription: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    techBadge: {
      backgroundColor: `${Colors.success}15`,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.sm,
      borderRadius: BorderRadius.sm,
    },
    creditsContainer: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.warning,
      ...Shadows.sm,
    },
    creditTitle: {
      fontSize: FontSize.base,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
    },
    creditRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: Spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    creditRow_last: {
      borderBottomWidth: 0,
    },
    creditLabel: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontWeight: "600",
    },
    creditValue: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.text : Colors.text,
      fontWeight: "600",
    },
    linkButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: `${Colors.primary}15`,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      marginBottom: Spacing.md,
      justifyContent: "center",
      gap: Spacing.md,
    },
    linkButtonText: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: Colors.primary,
    },
    footer: {
      textAlign: "center",
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      marginTop: Spacing.lg,
      borderTopWidth: 1,
      borderTopColor: isDark ? Colors.dark.border : Colors.border,
    },
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.appIcon}>📚</Text>
        <Text style={styles.appName}>StudentHub</Text>
        <Text style={styles.tagline}>Your Personal Study Assistant</Text>
        <View style={styles.versionBadge}>
          <MaterialIcons name="info" size={16} color={Colors.primary} />
          <Text style={styles.versionText}>v{appVersion} • Build {buildDate}</Text>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors.primary }]}>📖 About</Text>
        <Text style={styles.description}>
          StudentHub is a modern, professional university productivity application designed to help students organize their academic life. Manage your tasks, track your grades, plan your study sessions, and take organized notes—all in one beautiful, intuitive app.
        </Text>
        <Text style={styles.description}>
          Built with modern technologies and designed with student needs in mind, StudentHub makes academic organization simple, effective, and enjoyable.
        </Text>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors.primary }]}>✨ Features</Text>
        <View style={styles.featureGrid}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <View style={styles.featureHeader}>
                <View style={styles.featureIcon}>
                  <MaterialIcons
                    name={feature.icon as any}
                    size={20}
                    color={Colors.primary}
                  />
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
              </View>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Technology Stack Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors.success }]}>⚙️ Technology Stack</Text>
        {techStack.map((tech, index) => (
          <View key={index} style={styles.techCard}>
            <View style={styles.techInfo}>
              <Text style={styles.techName}>{tech.name}</Text>
              <Text style={styles.techVersion}>{tech.version}</Text>
              <Text style={styles.techDescription}>{tech.description}</Text>
            </View>
            <View style={styles.techBadge}>
              <MaterialIcons name="check" size={16} color={Colors.success} />
            </View>
          </View>
        ))}
      </View>

      {/* Credits Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors.warning }]}>🏆 Credits</Text>
        <View style={styles.creditsContainer}>
          <Text style={styles.creditTitle}>Development Team</Text>

          <View style={[styles.creditRow]}>
            <Text style={styles.creditLabel}>Project</Text>
            <Text style={styles.creditValue}>Group 4 Project</Text>
          </View>

          <View style={[styles.creditRow]}>
            <Text style={styles.creditLabel}>Purpose</Text>
            <Text style={styles.creditValue}>Educational</Text>
          </View>

          <View style={[styles.creditRow]}>
            <Text style={styles.creditLabel}>Backend</Text>
            <Text style={styles.creditValue}>Laravel API</Text>
          </View>

          <View style={[styles.creditRow]}>
            <Text style={styles.creditLabel}>Frontend</Text>
            <Text style={styles.creditValue}>React Native</Text>
          </View>

          <View style={[styles.creditRow, styles.creditRow_last]}>
            <Text style={styles.creditLabel}>Designed For</Text>
            <Text style={styles.creditValue}>Android & iOS</Text>
          </View>
        </View>
      </View>

      {/* Key Highlights */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors.warning }]}>🌟 Highlights</Text>

        <TouchableOpacity style={styles.linkButton}>
          <MaterialIcons name="design-services" size={20} color={Colors.primary} />
          <Text style={styles.linkButtonText}>Modern Design System</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton}>
          <MaterialIcons name="dark-mode" size={20} color={Colors.primary} />
          <Text style={styles.linkButtonText}>Full Dark Mode Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton}>
          <MaterialIcons name="security" size={20} color={Colors.primary} />
          <Text style={styles.linkButtonText}>Secure Authentication</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton}>
          <MaterialIcons name="phone" size={20} color={Colors.primary} />
          <Text style={styles.linkButtonText}>Responsive Design</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Made with ❤️ by students, for students{"\n"}
        © 2024 StudentHub. All rights reserved.
      </Text>
    </ScrollView>
  );
}
