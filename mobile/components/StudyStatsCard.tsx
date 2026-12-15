/**
 * Study Statistics Card Component
 * Displays weekly/monthly study statistics and achievements
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from '../constants';
import studySessionService from '../services/studySessionService';

interface StudyStatsCardProps {
  compact?: boolean;
  onPress?: () => void;
}

export const StudyStatsCard: React.FC<StudyStatsCardProps> = ({
  compact = false,
  onPress,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await studySessionService.getStudyStats();
      setStats(data);
    } catch (err: any) {
      console.error('Error fetching study stats:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.lg,
      borderTopWidth: 4,
      borderTopColor: Colors.primary,
      ...Shadows.md,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.lg,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.sm,
    },
    refreshButton: {
      padding: Spacing.sm,
      borderRadius: BorderRadius.md,
      backgroundColor: `${Colors.primary}10`,
    },
    statsGrid: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: Spacing.lg,
      gap: Spacing.md,
    },
    statBox: {
      flex: 1,
      backgroundColor: `${Colors.primary}10`,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      alignItems: 'center',
    },
    statValue: {
      fontSize: FontSize.xl,
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.xs,
    },
    statLabel: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      fontWeight: '600',
    },
    streakContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: `${Colors.warning}15`,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.lg,
      gap: Spacing.md,
    },
    streakIcon: {
      fontSize: FontSize['2xl'],
    },
    streakText: {
      flex: 1,
    },
    streakValue: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: Colors.warning,
    },
    streakLabel: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    topSubjectsContainer: {
      marginTop: Spacing.lg,
    },
    topSubjectsTitle: {
      fontSize: FontSize.base,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
    },
    subjectItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      marginBottom: Spacing.sm,
    },
    subjectName: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
    },
    subjectStats: {
      fontSize: FontSize.sm,
      color: Colors.primary,
      fontWeight: '600',
    },
    loadingContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: Spacing.xxxl,
    },
    errorContainer: {
      backgroundColor: `${Colors.danger}10`,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      alignItems: 'center',
    },
    errorText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      fontWeight: '600',
      marginBottom: Spacing.sm,
    },
    emptyText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      marginTop: Spacing.lg,
    },
  });

  if (loading) {
    return (
      <View style={styles.card}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.card}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchStats}
          >
            <MaterialIcons name="refresh" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!stats) {
    return (
      <View style={styles.card}>
        <Text style={styles.emptyText}>No study data yet. Start studying! 📚</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          <MaterialIcons name="trending-up" size={20} color={Colors.primary} />
          Study Stats
        </Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={fetchStats}
        >
          <MaterialIcons name="refresh" size={18} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Key Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {Math.round(stats.weekly_hours * 10) / 10}h
          </Text>
          <Text style={styles.statLabel}>This Week</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {Math.round(stats.total_hours * 10) / 10}h
          </Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {stats.total_sessions}
          </Text>
          <Text style={styles.statLabel}>Sessions</Text>
        </View>
      </View>

      {/* Study Streak */}
      <View style={styles.streakContainer}>
        <Text style={styles.streakIcon}>🔥</Text>
        <View style={styles.streakText}>
          <Text style={styles.streakValue}>
            {stats.current_streak_days} day streak!
          </Text>
          <Text style={styles.streakLabel}>Keep it up! 💪</Text>
        </View>
      </View>

      {/* Top Subjects */}
      {stats.top_subjects && stats.top_subjects.length > 0 && (
        <View style={styles.topSubjectsContainer}>
          <Text style={styles.topSubjectsTitle}>📚 Top Subjects</Text>
          {stats.top_subjects.slice(0, compact ? 2 : 5).map((subject: any, index: number) => (
            <View key={index} style={styles.subjectItem}>
              <Text style={styles.subjectName}>{subject.subject}</Text>
              <Text style={styles.subjectStats}>
                {Math.round(subject.hours * 10) / 10}h
              </Text>
            </View>
          ))}
        </View>
      )}

      {stats.total_sessions === 0 && (
        <Text style={styles.emptyText}>
          Start a study session to see your progress! 🚀
        </Text>
      )}
    </TouchableOpacity>
  );
};
