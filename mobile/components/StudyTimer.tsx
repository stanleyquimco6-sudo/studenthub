/**
 * Study Timer Component
 * Full-screen timer for active study sessions with countdown and progress tracking
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  Modal,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from '../constants';
import studySessionService from '../services/studySessionService';

export interface StudyTimerProps {
  visible: boolean;
  subject: string;
  plannedDurationMinutes: number;
  studyPlanId?: number;
  onClose: () => void;
  onSessionComplete: (durationMinutes: number) => void;
}

export const StudyTimer: React.FC<StudyTimerProps> = ({
  visible,
  subject,
  plannedDurationMinutes,
  studyPlanId,
  onClose,
  onSessionComplete,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [isRunning, setIsRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(plannedDurationMinutes * 60); // in seconds
  const [timeElapsed, setTimeElapsed] = useState(0); // in seconds
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Reset timer when modal opens
  useEffect(() => {
    if (visible) {
      setTimeRemaining(plannedDurationMinutes * 60);
      setTimeElapsed(0);
      setIsRunning(false);
      startTimeRef.current = null;
    }
  }, [visible, plannedDurationMinutes]);

  // Timer countdown logic
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeRemaining]);

  const handleStart = () => {
    if (!isRunning) {
      startTimeRef.current = Date.now();
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    Alert.alert(
      'Stop Session?',
      `You've studied for ${formatTime(timeElapsed)}. Do you want to save this session?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Discard',
          onPress: () => {
            resetTimer();
            onClose();
          },
          style: 'destructive',
        },
        {
          text: 'Save Session',
          onPress: () => saveSession(timeElapsed),
          style: 'default',
        },
      ]
    );
  };

  const handleTimerComplete = () => {
    Alert.alert(
      '🎉 Study Session Complete!',
      `Great job! You completed ${plannedDurationMinutes} minutes of focused study on ${subject}.`,
      [
        {
          text: 'Save & Close',
          onPress: () => saveSession(timeElapsed),
        },
        {
          text: 'Continue Studying',
          onPress: () => {
            // Add another session
            setTimeRemaining(plannedDurationMinutes * 60);
            setTimeElapsed(0);
            setIsRunning(false);
          },
        },
      ]
    );
  };

  const saveSession = async (durationSeconds: number) => {
    try {
      const durationMinutes = Math.round(durationSeconds / 60);
      
      await studySessionService.createStudySession({
        study_plan_id: studyPlanId,
        subject,
        duration_minutes: durationMinutes,
        notes: `Auto-logged from study timer - ${new Date().toLocaleString()}`,
      });

      Alert.alert('Success', '✅ Study session saved!');
      onSessionComplete(durationMinutes);
      resetTimer();
      onClose();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save session');
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeRemaining(plannedDurationMinutes * 60);
    setTimeElapsed(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    return `${minutes}m ${secs}s`;
  };

  const progressPercent = (timeElapsed / (plannedDurationMinutes * 60)) * 100;

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
    },
    container: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
    },
    header: {
      alignItems: 'center',
      marginBottom: Spacing.xxxl,
    },
    subject: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.md,
    },
    badge: {
      backgroundColor: `${Colors.primary}20`,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.md,
      borderRadius: BorderRadius.full,
      marginBottom: Spacing.md,
    },
    badgeText: {
      fontSize: FontSize.sm,
      fontWeight: '600',
      color: Colors.primary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    timerDisplay: {
      marginBottom: Spacing.xxxl,
    },
    timeRemaining: {
      fontSize: FontSize['4xl'],
      fontWeight: '700',
      color: Colors.primary,
      textAlign: 'center',
      marginBottom: Spacing.lg,
      letterSpacing: 2,
    },
    timeElapsed: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      marginBottom: Spacing.lg,
    },
    progressContainer: {
      width: '100%',
      height: 8,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
      borderRadius: BorderRadius.full,
      overflow: 'hidden',
      marginBottom: Spacing.lg,
    },
    progressBar: {
      height: '100%',
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.full,
    },
    statusText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.text : Colors.text,
      textAlign: 'center',
      fontWeight: '600',
    },
    controls: {
      flexDirection: 'row',
      gap: Spacing.lg,
      marginBottom: Spacing.xxxl,
      justifyContent: 'center',
    },
    controlButton: {
      width: 70,
      height: 70,
      borderRadius: BorderRadius.full,
      justifyContent: 'center',
      alignItems: 'center',
      ...Shadows.md,
    },
    startButton: {
      backgroundColor: Colors.success,
    },
    pauseButton: {
      backgroundColor: Colors.warning,
    },
    stopButton: {
      backgroundColor: Colors.danger,
    },
    closeButton: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: BorderRadius.lg,
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderWidth: 2,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    closeButtonText: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      textAlign: 'center',
    },
    extendButton: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: BorderRadius.lg,
      backgroundColor: Colors.primary,
      flexDirection: 'row',
      justifyContent: 'center',
      gap: Spacing.sm,
      marginBottom: Spacing.md,
    },
    extendButtonText: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: Colors.white,
    },
  });

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>⏱️ Study Session</Text>
            </View>
            <Text style={styles.subject}>{subject}</Text>
          </View>

          {/* Timer Display */}
          <View style={styles.timerDisplay}>
            <Text style={styles.timeRemaining}>
              {formatTime(timeRemaining)}
            </Text>
            <Text style={styles.timeElapsed}>
              ⏰ {formatTime(timeElapsed)} elapsed
            </Text>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View
                style={[
                  styles.progressBar,
                  { width: `${Math.min(progressPercent, 100)}%` },
                ]}
              />
            </View>

            <Text style={styles.statusText}>
              {isRunning
                ? '▶️ Studying...'
                : timeElapsed === 0
                ? '⏸️ Ready to start'
                : '⏸️ Paused'}
            </Text>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            {!isRunning && timeElapsed === 0 && (
              <TouchableOpacity
                style={[styles.controlButton, styles.startButton]}
                onPress={handleStart}
              >
                <MaterialIcons name="play-arrow" size={32} color={Colors.white} />
              </TouchableOpacity>
            )}

            {isRunning && (
              <TouchableOpacity
                style={[styles.controlButton, styles.pauseButton]}
                onPress={handlePause}
              >
                <MaterialIcons name="pause" size={32} color={Colors.white} />
              </TouchableOpacity>
            )}

            {!isRunning && timeElapsed > 0 && (
              <TouchableOpacity
                style={[styles.controlButton, styles.startButton]}
                onPress={handleResume}
              >
                <MaterialIcons name="play-arrow" size={32} color={Colors.white} />
              </TouchableOpacity>
            )}

            {timeElapsed > 0 && (
              <TouchableOpacity
                style={[styles.controlButton, styles.stopButton]}
                onPress={handleStop}
              >
                <MaterialIcons name="stop" size={32} color={Colors.white} />
              </TouchableOpacity>
            )}
          </View>

          {/* Options */}
          {timeElapsed === 0 && (
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          )}

          {timeElapsed > 0 && !isRunning && (
            <TouchableOpacity
              style={styles.extendButton}
              onPress={() => {
                setTimeRemaining((prev) => prev + 15 * 60); // Add 15 minutes
              }}
            >
              <MaterialIcons name="add-circle" size={20} color={Colors.white} />
              <Text style={styles.extendButtonText}>Extend 15 min</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};
