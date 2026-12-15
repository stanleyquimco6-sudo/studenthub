/**
 * Dashboard Screen
 * Displays aggregated data from the API
 * Shows tasks, notes, study plans, and grades statistics
 */

import { router, useFocusEffect } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState, useCallback } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { DashboardCard } from "../../components/DashboardCard";
import { LoadingIndicator } from "../../components/LoadingIndicator";
import { useAuth } from "../../context/AuthContext";
import dashboardService, { DashboardStats } from "../../services/dashboardService";
import taskService from "../../services/taskService";
import noteService from "../../services/noteService";
import gradeService from "../../services/gradeService";
import studyPlanService from "../../services/studyPlanService";
import { Colors, Spacing, FontSize, Shadows } from "../../constants";
import { getRandomStudyTip } from "../../constants/studyTips";

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [studyTip, setStudyTip] = useState<string>("");

  useEffect(() => {
    fetchDashboardStats();
    setStudyTip(getRandomStudyTip());
  }, []);

  // Refresh stats when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchDashboardStats();
    }, [])
  );

  const fetchDashboardStats = async () => {
    try {
      setError(null);
      const data = await dashboardService.getDashboardStats();
      
      console.log("📊 Dashboard API Response:", {
        total_tasks: data.total_tasks,
        completed_tasks: data.completed_tasks,
        in_progress_tasks: data.in_progress_tasks,
        pending_tasks: data.pending_tasks,
        total_notes: data.total_notes,
        total_study_plans: data.total_study_plans,
        total_grades: data.total_grades,
      });
      
      // Fetch each data type directly for accurate counts
      let updatedStats = { ...data };
      
      try {
        // Fetch tasks
        const tasks = await taskService.getTasks();
        updatedStats.total_tasks = tasks.length;
        updatedStats.completed_tasks = tasks.filter(t => t.status === 'completed').length;
        updatedStats.in_progress_tasks = tasks.filter(t => t.status === 'in_progress').length;
        updatedStats.pending_tasks = tasks.filter(t => t.status === 'pending').length;
        console.log("✅ Tasks fetched:", updatedStats.pending_tasks, "pending");
      } catch (taskErr) {
        console.error("❌ Error fetching tasks:", taskErr);
      }
      
      try {
        // Fetch notes
        const notes = await noteService.getNotes();
        updatedStats.total_notes = notes.length;
        console.log("✅ Notes fetched:", updatedStats.total_notes, "total");
      } catch (noteErr) {
        console.error("❌ Error fetching notes:", noteErr);
      }
      
      try {
        // Fetch grades
        const grades = await gradeService.getGrades();
        updatedStats.total_grades = grades.length;
        console.log("✅ Grades fetched:", updatedStats.total_grades, "total");
      } catch (gradeErr) {
        console.error("❌ Error fetching grades:", gradeErr);
      }
      
      try {
        // Fetch study plans
        const plans = await studyPlanService.getStudyPlans();
        updatedStats.total_study_plans = plans.length;
        console.log("✅ Study Plans fetched:", updatedStats.total_study_plans, "total");
      } catch (planErr) {
        console.error("❌ Error fetching study plans:", planErr);
      }
      
      console.log("🎯 Final stats for Quick Access:", {
        grades: updatedStats.total_grades,
        notes: updatedStats.total_notes,
        study_plans: updatedStats.total_study_plans,
        pending_tasks: updatedStats.pending_tasks,
      });
      
      setStats(updatedStats);
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard");
      console.error("❌ Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardStats();
    setRefreshing(false);
  };

  // Dashboard cards configuration
  const dashboardCards = [
    {
      title: "Grades",
      icon: "grade" as const,
      description: stats?.total_grades ? `${stats.total_grades} grade${stats.total_grades !== 1 ? "s" : ""}` : "0 grades",
      onPress: () => router.push("/(app)/grades"),
      backgroundColor: Colors.gradeCard,
    },
    {
      title: "Tasks",
      icon: "checklist" as const,
      description: stats?.pending_tasks ? `${stats.pending_tasks} pending` : "0 pending",
      onPress: () => router.push("/(app)/tasks"),
      backgroundColor: Colors.taskCard,
    },
    {
      title: "Notes",
      icon: "note" as const,
      description: stats?.total_notes ? `${stats.total_notes} note${stats.total_notes !== 1 ? "s" : ""}` : "0 notes",
      onPress: () => router.push("/(app)/notes"),
      backgroundColor: Colors.noteCard,
    },
    {
      title: "Study Plans",
      icon: "schedule" as const,
      description: stats?.total_study_plans ? `${stats.total_study_plans} scheduled` : "0 scheduled",
      onPress: () => router.push("/(app)/grades"),
      backgroundColor: Colors.studyCard,
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollView: {
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingVertical: Spacing.screenPaddingVertical,
    },
    errorContainer: {
      marginBottom: Spacing.lg,
      backgroundColor: `${Colors.danger}20`,
      borderRadius: 8,
      padding: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.danger,
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
    },
    errorText: {
      color: Colors.danger,
      fontSize: FontSize.base,
      fontWeight: "500",
      flex: 1,
    },
    errorClose: {
      paddingHorizontal: Spacing.sm,
    },
    headerContainer: {
      marginBottom: Spacing.xxl,
    },
    greeting: {
      fontSize: FontSize['2xl'],
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    userName: {
      fontSize: FontSize.lg,
      fontWeight: "600",
      color: Colors.primary,
      marginBottom: Spacing.md,
    },
    statsContainer: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: 12,
      padding: Spacing.lg,
      marginBottom: Spacing.xxl,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.md,
    },
    statsHeader: {
      marginBottom: Spacing.lg,
    },
    statsTitle: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textTransform: "uppercase",
      letterSpacing: 0.5,
      marginBottom: Spacing.md,
    },
    progressBarContainer: {
      height: 8,
      backgroundColor: isDark ? Colors.dark.text + "15" : Colors.text + "15",
      borderRadius: 4,
      overflow: "hidden",
      marginBottom: Spacing.lg,
    },
    progressBarFill: {
      height: "100%",
      backgroundColor: Colors.primary,
      borderRadius: 4,
    },
    statsGrid: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: Spacing.md,
    },
    statItem: {
      flex: 1,
    },
    statLabel: {
      fontSize: FontSize.xs,
      fontWeight: "600",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textTransform: "uppercase",
      marginBottom: Spacing.sm,
      letterSpacing: 0.5,
    },
    statValue: {
      fontSize: FontSize['2xl'],
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
    },
    statBadge: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      borderRadius: 8,
      marginBottom: Spacing.sm,
    },
    sectionTitle: {
      fontSize: FontSize.lg,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      marginTop: Spacing.lg,
    },
    cardsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginHorizontal: -Spacing.sm,
      marginBottom: Spacing.xxl,
    },
    cardWrapper: {
      width: "50%",
      paddingHorizontal: Spacing.sm,
      marginBottom: Spacing.md,
    },
    upcomingCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: 8,
      padding: Spacing.md,
      marginBottom: Spacing.sm,
      borderLeftWidth: 4,
      borderLeftColor: Colors.studyCard,
      ...Shadows.sm,
    },
    upcomingTitle: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    upcomingTime: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 18,
    },
    tipCard: {
      backgroundColor: `${Colors.primary}10`,
      borderRadius: 8,
      padding: Spacing.lg,
      marginBottom: Spacing.xxxl,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
    },
    tipIcon: {
      fontSize: FontSize.xl,
    },
    tipContent: {
      flex: 1,
    },
    tipTitle: {
      fontSize: FontSize.sm,
      fontWeight: "600",
      color: Colors.primary,
      textTransform: "uppercase",
      marginBottom: Spacing.xs,
    },
    tipText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.text : Colors.text,
      lineHeight: 20,
    },
  });

  if (loading) {
    return (
      <View style={styles.container}>
        <LoadingIndicator fullScreen label="Loading dashboard..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <MaterialIcons name="error" size={20} color={Colors.danger} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.errorClose}
              onPress={() => setError(null)}
            >
              <MaterialIcons name="close" size={18} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        )}

        {/* Header Section */}
        <View style={styles.headerContainer}>
          <Text style={styles.greeting}>Welcome back! 👋</Text>
          <Text style={styles.userName}>{user?.name || "Student"}</Text>
        </View>

        {/* Tip Card */}
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Study Tip</Text>
            <Text style={styles.tipText}>
              {studyTip}
            </Text>
          </View>
        </View>

        {/* Statistics Card */}
        {stats && (
          <View style={styles.statsContainer}>
            <View style={styles.statsHeader}>
              <Text style={styles.statsTitle}>📊 Your Progress</Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statBadge,
                    { backgroundColor: `${Colors.taskCard}20` },
                  ]}
                >
                  <MaterialIcons name="list" size={16} color={Colors.taskCard} />
                </View>
                <Text style={styles.statLabel}>Tasks</Text>
                <Text style={styles.statValue}>{stats.total_tasks}</Text>
              </View>
              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statBadge,
                    { backgroundColor: `${Colors.gradeCard}20` },
                  ]}
                >
                  <MaterialIcons name="grade" size={16} color={Colors.gradeCard} />
                </View>
                <Text style={styles.statLabel}>Grades</Text>
                <Text style={styles.statValue}>{stats.total_grades}</Text>
              </View>
              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statBadge,
                    { backgroundColor: `${Colors.noteCard}20` },
                  ]}
                >
                  <MaterialIcons name="note" size={16} color={Colors.noteCard} />
                </View>
                <Text style={styles.statLabel}>Notes</Text>
                <Text style={styles.statValue}>{stats.total_notes}</Text>
              </View>
              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statBadge,
                    { backgroundColor: `${Colors.studyCard}20` },
                  ]}
                >
                  <MaterialIcons name="schedule" size={16} color={Colors.studyCard} />
                </View>
                <Text style={styles.statLabel}>Study Plans</Text>
                <Text style={styles.statValue}>{stats.total_study_plans}</Text>
              </View>
            </View>

            {stats.total_tasks > 0 && (
              <>
                <Text style={[styles.statsTitle, { marginTop: Spacing.lg, marginBottom: Spacing.md }]}>
                  📋 Task Breakdown
                </Text>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${(stats.completed_tasks / stats.total_tasks) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.statLabel,
                    { marginBottom: Spacing.md, fontSize: FontSize.xs },
                  ]}
                >
                  {stats.completed_tasks} of {stats.total_tasks} completed
                </Text>

                <View style={[styles.statsGrid, { marginTop: Spacing.md }]}>
                  <View style={styles.statItem}>
                    <View
                      style={[
                        styles.statBadge,
                        { backgroundColor: "#10B98120" },
                      ]}
                    >
                      <MaterialIcons
                        name="check-circle"
                        size={16}
                        color="#10B981"
                      />
                    </View>
                    <Text style={styles.statLabel}>Completed</Text>
                    <Text style={styles.statValue}>{stats.completed_tasks}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <View
                      style={[
                        styles.statBadge,
                        { backgroundColor: "#F5A62320" },
                      ]}
                    >
                      <MaterialIcons
                        name="hourglass-bottom"
                        size={16}
                        color="#F5A623"
                      />
                    </View>
                    <Text style={styles.statLabel}>In Progress</Text>
                    <Text style={styles.statValue}>{stats.in_progress_tasks}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <View
                      style={[
                        styles.statBadge,
                        { backgroundColor: "#FF605020" },
                      ]}
                    >
                      <MaterialIcons
                        name="schedule"
                        size={16}
                        color="#FF6050"
                      />
                    </View>
                    <Text style={styles.statLabel}>Pending</Text>
                    <Text style={styles.statValue}>{stats.pending_tasks}</Text>
                  </View>
                </View>
              </>
            )}
          </View>
        )}

        {/* Quick Access Section */}
        <Text style={styles.sectionTitle}>Quick Access</Text>

        {/* Dashboard Cards Grid */}
        <View style={styles.cardsContainer}>
          {dashboardCards.map((card, index) => (
            <View key={index} style={styles.cardWrapper}>
              <DashboardCard
                title={card.title}
                icon={card.icon}
                description={card.description}
                onPress={card.onPress}
                backgroundColor={card.backgroundColor}
              />
            </View>
          ))}
        </View>

        {/* Upcoming Study Plans */}
        {stats?.upcoming_studies && stats.upcoming_studies.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Upcoming Study Plans</Text>
            {stats.upcoming_studies.slice(0, 3).map((study) => (
              <View key={study.id} style={styles.upcomingCard}>
                <Text style={styles.upcomingTitle}>{study.subject}</Text>
                <Text style={styles.upcomingTime}>
                  📅 {study.study_date} • 🕐 {study.start_time} - {study.end_time}
                </Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}
