import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useColorScheme,
  TouchableOpacity,
  Text,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { LoadingIndicator } from '../../components/LoadingIndicator';
import { useAuth } from '../../context/AuthContext';
import { taskService, noteService, gradeService } from '../../services';

/**
 * Dashboard Screen - Statistics Focused
 * Main hub showing user's statistics and quick access to key features
 */
export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalNotes: 0,
    totalGrades: 0,
    averageGrade: 0,
  });

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch tasks data
      const tasksData = await taskService.getTasks();
      const total = tasksData.length;
      const completed = tasksData.filter((t: any) => t.is_completed).length;
      const pending = total - completed;

      // Fetch notes data
      let notesCount = 0;
      try {
        const notesData = await noteService.getNotes();
        notesCount = notesData.length;
      } catch (error) {
        console.error('Failed to fetch notes:', error);
      }

      // Fetch grades data
      let gradesCount = 0;
      let averageGrade = 0;
      try {
        const gradesData = await gradeService.getGrades();
        gradesCount = gradesData.length;
        
        // Calculate average grade
        if (gradesCount > 0) {
          const gradeValues = gradesData
            .filter((g: any) => g.score)
            .map((g: any) => parseFloat(g.score));
          if (gradeValues.length > 0) {
            averageGrade = Math.round(
              gradeValues.reduce((a: number, b: number) => a + b, 0) / gradeValues.length
            );
          }
        }
      } catch (error) {
        console.error('Failed to fetch grades:', error);
      }

      setStats({
        totalTasks: total,
        completedTasks: completed,
        pendingTasks: pending,
        totalNotes: notesCount,
        totalGrades: gradesCount,
        averageGrade: averageGrade,
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadDashboardData();
    setIsRefreshing(false);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollView: {
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.lg,
      paddingBottom: Spacing.xxxl,
    },
    headerSection: {
      marginBottom: Spacing.xxxl,
    },
    welcomeText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.xs,
    },
    userNameText: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
    },
    sectionTitle: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      marginTop: Spacing.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginBottom: Spacing.lg,
      flexWrap: 'wrap',
    },
    statCardWrapper: {
      flex: 1,
      minWidth: '48%',
    },
    statCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    statIcon: {
      marginBottom: Spacing.sm,
    },
    statNumber: {
      fontSize: FontSize.h4,
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.xs,
    },
    statLabel: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontWeight: '600',
      textAlign: 'center',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    quickAccessContainer: {
      marginVertical: Spacing.lg,
    },
    quickAccessGrid: {
      flexDirection: 'row',
      gap: Spacing.md,
      justifyContent: 'space-between',
    },
    quickAccessCard: {
      flex: 1,
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.lg,
      paddingHorizontal: Spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 120,
      gap: Spacing.sm,
    },
    quickAccessCardSecondary: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    quickAccessText: {
      color: Colors.white,
      fontWeight: '700',
      fontSize: FontSize.sm,
      textAlign: 'center',
    },
    quickAccessTextSecondary: {
      color: isDark ? Colors.dark.text : Colors.text,
    },
  });

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingIndicator fullScreen size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userNameText}>{user?.name || 'User'}</Text>
        </View>

        {/* Statistics Section */}
        <Text style={styles.sectionTitle}>Your Statistics</Text>
        <View style={styles.statsGrid}>
          {/* Tasks Stats */}
          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="task" size={24} color={Colors.primary} style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.totalTasks}</Text>
              <Text style={styles.statLabel}>Total Tasks</Text>
            </View>
          </View>

          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="check-circle" size={24} color={Colors.success} style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.completedTasks}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>

          {/* Pending Tasks */}
          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="schedule" size={24} color={Colors.warning} style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.pendingTasks}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
          </View>

          {/* Notes */}
          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="note" size={24} color="#FF6B6B" style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.totalNotes}</Text>
              <Text style={styles.statLabel}>Notes</Text>
            </View>
          </View>

          {/* Grades */}
          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="grade" size={24} color="#4ECDC4" style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.totalGrades}</Text>
              <Text style={styles.statLabel}>Grades</Text>
            </View>
          </View>

          {/* Average Grade */}
          <View style={styles.statCardWrapper}>
            <View style={styles.statCard}>
              <MaterialIcons name="trending-up" size={24} color="#FFD93D" style={styles.statIcon} />
              <Text style={styles.statNumber}>{stats.averageGrade}%</Text>
              <Text style={styles.statLabel}>Average</Text>
            </View>
          </View>
        </View>

        {/* Quick Access Section */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.quickAccessContainer}>
          <View style={styles.quickAccessGrid}>
            <TouchableOpacity
              style={styles.quickAccessCard}
              onPress={() => router.push('/tasks')}
            >
              <MaterialIcons name="add-task" size={32} color={Colors.white} />
              <Text style={styles.quickAccessText}>New Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickAccessCard, styles.quickAccessCardSecondary]}
              onPress={() => router.push('/(app)/grades')}
            >
              <MaterialIcons name="school" size={32} color={isDark ? Colors.dark.text : Colors.text} />
              <Text style={[styles.quickAccessText, styles.quickAccessTextSecondary]}>Study Plan</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.quickAccessGrid, { marginTop: Spacing.md }]}>
            <TouchableOpacity
              style={[styles.quickAccessCard, styles.quickAccessCardSecondary]}
              onPress={() => router.push('/notes')}
            >
              <MaterialIcons name="note-add" size={32} color={isDark ? Colors.dark.text : Colors.text} />
              <Text style={[styles.quickAccessText, styles.quickAccessTextSecondary]}>New Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickAccessCard}
              onPress={() => router.push('/(app)/add-grade')}
            >
              <MaterialIcons name="grade" size={32} color={Colors.white} />
              <Text style={styles.quickAccessText}>New Grade</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
