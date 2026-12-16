import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  useColorScheme,
  Modal,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { getToken, API_BASE_URL } from '../../utils/api';

interface StudySession {
  id: number;
  user_id: number;
  subject: string;
  description: string | null;
  study_date: string;
  start_time: string;
  end_time: string;
  created_at: string;
  updated_at: string;
}

export default function StudyPlannerScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState<number | null>(null);
  const [timerPaused, setTimerPaused] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerDuration, setTimerDuration] = useState(0);

  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    study_date: new Date().toISOString().split('T')[0],
    duration_minutes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch study sessions from backend
  const loadSessions = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = await getToken();
      console.log('🔑 Retrieved token for loadSessions:', token ? `${token.substring(0, 20)}...` : 'NULL');

      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(
        `${API_BASE_URL}/study-plans`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.text();
        console.error('❌ Failed to fetch sessions. Status:', response.status, 'Error:', errorData);
        throw new Error('Failed to fetch study sessions');
      }

      const data = await response.json();
      setSessions(data.data || []);
      console.log(`✅ Loaded ${data.data?.length || 0} study sessions`);
    } catch (error) {
      console.error('❌ Failed to load study sessions:', error);
      Alert.alert('Error', 'Failed to load study sessions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Reload sessions when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadSessions();
    }, [loadSessions])
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadSessions();
    setIsRefreshing(false);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.study_date.trim()) {
      newErrors.study_date = 'Date is required';
    }
    if (!formData.duration_minutes.trim()) {
      newErrors.duration_minutes = 'Duration is required';
    } else if (isNaN(Number(formData.duration_minutes)) || Number(formData.duration_minutes) <= 0) {
      newErrors.duration_minutes = 'Duration must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveSession = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSaving(true);
      const token = await getToken();

      if (!token) {
        throw new Error('No authentication token found');
      }

      // Ensure times are properly formatted before sending
      const dataToSend = {
        subject: formData.subject,
        description: formData.description,
        study_date: formData.study_date,
        duration_minutes: formData.duration_minutes,
      };

      if (editingId) {
        // Update existing session
        const response = await fetch(
          `${API_BASE_URL}/study-plans/${editingId}`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend),
          }
        );

        if (!response.ok) {
          const errorData = await response.text();
          console.error('❌ Backend error response:', response.status, errorData);
          throw new Error(`Failed to update study session: ${response.status} ${errorData}`);
        }

        const data = await response.json();
        setSessions(
          sessions.map((s) => (s.id === editingId ? data.data : s))
        );
        console.log(`✅ Study session ${editingId} updated`);
      } else {
        // Create new session
        const response = await fetch(
          `${API_BASE_URL}/study-plans`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend),
          }
        );

        if (!response.ok) {
          const errorData = await response.text();
          console.error('❌ Backend error response:', response.status, errorData);
          throw new Error(`Failed to create study session: ${response.status} ${errorData}`);
        }

        const data = await response.json();
        console.log('✅ Create response data:', data);
        setSessions([data.data, ...sessions]);
        console.log('✅ New study session created');
      }

      closeModal();
      Alert.alert('Success', editingId ? 'Session updated!' : 'Session created!');
    } catch (error) {
      console.error('❌ Failed to save session:', error);
      Alert.alert('Error', 'Failed to save session');
    } finally {
      setIsSaving(false);
    }
  };

  const deleteSession = async (id: number) => {
    Alert.alert(
      'Delete Session',
      'Are you sure you want to delete this session?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              const token = await getToken();

              if (!token) {
                throw new Error('No authentication token found');
              }

              const response = await fetch(
                `${API_BASE_URL}/study-plans/${id}`,
                {
                  method: 'DELETE',
                  headers: {
                    'Authorization': `Bearer ${token}`,
                  },
                }
              );

              if (!response.ok) {
                throw new Error('Failed to delete session');
              }

              setSessions(sessions.filter((s) => s.id !== id));
              console.log(`✅ Session ${id} deleted`);
            } catch (error) {
              console.error('❌ Failed to delete session:', error);
              Alert.alert('Error', 'Failed to delete session');
            }
          },
        },
      ]
    );
  };

  const openModal = (session?: StudySession) => {
    if (session) {
      setFormData({
        subject: session.subject,
        description: session.description || '',
        study_date: session.study_date,
        duration_minutes: calculateDuration(session.start_time, session.end_time).toString(),
      });
      setEditingId(session.id);
    } else {
      setFormData({
        subject: '',
        description: '',
        study_date: new Date().toISOString().split('T')[0],
        duration_minutes: '',
      });
      setEditingId(null);
    }
    setErrors({});
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingId(null);
    setErrors({});
  };

  const formatDate = (dateStr: string): string => {
    try {
      const date = new Date(dateStr);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      // Format date without time part for comparison
      const dateOnly = date.toDateString();
      const todayOnly = today.toDateString();
      const yesterdayOnly = yesterday.toDateString();

      if (dateOnly === todayOnly) {
        return 'Today';
      } else if (dateOnly === yesterdayOnly) {
        return 'Yesterday';
      } else {
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        });
      }
    } catch {
      return dateStr;
    }
  };

  /**
   * Calculate duration between start and end time in minutes
   */
  const calculateDuration = (startTime: string, endTime: string): number => {
    try {
      const [startHour, startMin] = startTime.split(':').map(Number);
      const [endHour, endMin] = endTime.split(':').map(Number);

      const startTotalMin = startHour * 60 + startMin;
      const endTotalMin = endHour * 60 + endMin;

      let duration = endTotalMin - startTotalMin;
      if (duration < 0) duration += 24 * 60; // Handle next day case

      return duration;
    } catch {
      return 0;
    }
  };

  /**
   * Format seconds into HH:MM:SS
   */
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const pad = (num: number) => num.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(secs)}`;
  };

  // Timer effect - counts DOWN from duration
  useEffect(() => {
    if (timerActive === null || timerPaused || timerSeconds < 0) return;

    // Don't start interval if already at 0
    if (timerSeconds === 0) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        const next = prev - 1;
        return Math.max(next, 0); // Keep it at 0, don't go negative
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive, timerPaused, timerSeconds]);

  /**
   * Format and validate time input (HH:MM format)
   * Accepts 1:30, 13:30, 01:30 and returns HH:MM format
   */
  const formatTimeInput = (input: string): string => {
    if (!input) return '';
    
    // Trim whitespace
    let cleaned = input.trim();
    
    // Remove any characters that aren't digits or colon
    cleaned = cleaned.replace(/[^\d:]/g, '');
    
    // Split by colon
    const parts = cleaned.split(':');
    
    if (parts.length !== 2) return cleaned; // Return as-is if not exactly 2 parts
    
    let hours = parts[0];
    let minutes = parts[1];
    
    // Handle empty parts
    if (!hours) hours = '0';
    if (!minutes) minutes = '0';
    
    // Convert to numbers to validate range
    const hoursNum = parseInt(hours, 10);
    const minutesNum = parseInt(minutes, 10);
    
    // Pad with leading zeros
    hours = hoursNum.toString().padStart(2, '0');
    minutes = minutesNum.toString().padStart(2, '0');
    
    return `${hours}:${minutes}`;
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    content: {
      padding: Spacing.lg,
    },
    header: {
      marginBottom: Spacing.xl,
      alignItems: 'center',
    },
    title: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    subtitle: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
    },
    statsContainer: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginBottom: Spacing.xl,
    },
    statCard: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    statNumber: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.xs,
    },
    statLabel: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
    },
    addButton: {
      backgroundColor: Colors.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      marginBottom: Spacing.lg,
      gap: Spacing.sm,
    },
    addButtonText: {
      color: Colors.white,
      fontSize: FontSize.base,
      fontWeight: '600',
    },
    sectionTitle: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      marginTop: Spacing.lg,
    },
    sessionCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    sessionSubject: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.xs,
    },
    sessionDescription: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.sm,
    },
    sessionDetails: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginBottom: Spacing.md,
      flexWrap: 'wrap',
    },
    detailItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.xs,
    },
    detailText: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    sessionActions: {
      flexDirection: 'row',
      gap: Spacing.sm,
      marginTop: Spacing.md,
      paddingTop: Spacing.md,
      borderTopWidth: 1,
      borderTopColor: isDark ? Colors.dark.border : Colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      borderRadius: BorderRadius.md,
      gap: Spacing.xs,
      flex: 1,
      justifyContent: 'center',
    },
    editButton: {
      backgroundColor: Colors.primary + '20',
    },
    deleteButton: {
      backgroundColor: Colors.danger + '20',
    },
    actionButtonText: {
      fontSize: FontSize.sm,
      fontWeight: '600',
      color: Colors.primary,
    },
    deleteButtonText: {
      color: Colors.danger,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: Spacing.xxxl,
    },
    emptyIcon: {
      marginBottom: Spacing.lg,
    },
    emptyTitle: {
      fontSize: FontSize.h4,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      textAlign: 'center',
    },
    emptyText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
    },
    modalContainer: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderTopLeftRadius: BorderRadius.xl,
      borderTopRightRadius: BorderRadius.xl,
      paddingHorizontal: Spacing.lg,
      paddingBottom: Spacing.lg,
      paddingTop: Spacing.md,
      maxHeight: '80%',
    },
    scrollContent: {
      paddingBottom: Spacing.lg,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.lg,
      paddingBottom: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    modalTitle: {
      fontSize: FontSize.h4,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
    },
    formGroup: {
      marginBottom: Spacing.lg,
    },
    label: {
      fontSize: FontSize.sm,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.xs,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    input: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      fontSize: FontSize.base,
    },
    errorText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      marginTop: Spacing.xs,
      fontWeight: '500',
    },
    formActions: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginTop: Spacing.lg,
      paddingTop: Spacing.lg,
      borderTopWidth: 1,
      borderTopColor: isDark ? Colors.dark.border : Colors.border,
    },
    saveButton: {
      flex: 1,
      backgroundColor: Colors.primary,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      alignItems: 'center',
    },
    saveButtonText: {
      color: Colors.white,
      fontWeight: '600',
      fontSize: FontSize.base,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      alignItems: 'center',
    },
    cancelButtonText: {
      color: isDark ? Colors.dark.text : Colors.text,
      fontWeight: '600',
      fontSize: FontSize.base,
    },
    timerContainer: {
      backgroundColor: Colors.primary + '10',
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.primary,
    },
    timerDisplay: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: Colors.primary,
      fontFamily: 'monospace',
      marginBottom: Spacing.sm,
    },
    timerLabel: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.md,
    },
    timerButtonGroup: {
      flexDirection: 'row',
      gap: Spacing.sm,
    },
    timerButton: {
      flexDirection: 'row',
      flex: 1,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      borderRadius: BorderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.primary,
    },
    timerButtonStop: {
      backgroundColor: Colors.danger,
    },
    timerButtonText: {
      color: Colors.white,
      fontWeight: '600',
      fontSize: FontSize.sm,
    },
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  const totalSessions = sessions.length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Study Planner</Text>
          <Text style={styles.subtitle}>Plan and track your study sessions</Text>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialIcons name="school" size={24} color={Colors.primary} />
            <Text style={styles.statNumber}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Total Sessions</Text>
          </View>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
          <MaterialIcons name="add-circle" size={20} color={Colors.white} />
          <Text style={styles.addButtonText}>Add Study Session</Text>
        </TouchableOpacity>

        {/* Sessions List */}
        {sessions.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Your Study Sessions</Text>
            <FlatList
              data={sessions}
              scrollEnabled={false}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={styles.sessionCard}>
                  <Text style={styles.sessionSubject}>{item.subject}</Text>
                  {item.description && (
                    <Text style={styles.sessionDescription}>{item.description}</Text>
                  )}

                  <View style={styles.sessionDetails}>
                    <View style={styles.detailItem}>
                      <MaterialIcons name="calendar-today" size={14} color={Colors.primary} />
                      <Text style={styles.detailText}>{formatDate(item.study_date)}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <MaterialIcons name="timer" size={14} color={Colors.primary} />
                      <Text style={styles.detailText}>
                        {calculateDuration(item.start_time, item.end_time)} min
                      </Text>
                    </View>
                  </View>

                  {/* Timer for active session */}
                  {timerActive === item.id && (
                    <View style={styles.timerContainer}>
                      <Text style={styles.timerLabel}>
                        {timerPaused ? '⏸️ Paused' : timerSeconds === 0 ? '✅ Completed!' : '⏱️ Session Timer'}
                      </Text>
                      <Text style={styles.timerDisplay}>{formatTime(timerSeconds)}</Text>
                      
                      {/* Show completion message */}
                      {timerSeconds === 0 && (
                        <Text
                          style={[
                            styles.timerLabel,
                            {
                              color: Colors.primary,
                              fontSize: FontSize.base,
                              fontWeight: '600',
                              marginBottom: Spacing.md,
                            },
                          ]}
                        >
                          Great job! Session completed!
                        </Text>
                      )}
                      
                      <View style={styles.timerButtonGroup}>
                        <TouchableOpacity
                          style={[styles.timerButton, styles.timerButtonStop]}
                          onPress={() => {
                            setTimerActive(null);
                            setTimerSeconds(0);
                            setTimerPaused(false);
                          }}
                        >
                          <MaterialIcons
                            name={timerSeconds === 0 ? 'check-circle' : 'stop-circle'}
                            size={20}
                            color={Colors.white}
                            style={{ marginRight: Spacing.xs }}
                          />
                          <Text style={styles.timerButtonText}>
                            {timerSeconds === 0 ? 'Done' : 'Stop'}
                          </Text>
                        </TouchableOpacity>
                        {timerSeconds > 0 && (
                          <TouchableOpacity
                            style={styles.timerButton}
                            onPress={() => setTimerPaused(!timerPaused)}
                          >
                            <MaterialIcons
                              name={timerPaused ? 'play-circle' : 'pause-circle'}
                              size={20}
                              color={Colors.white}
                              style={{ marginRight: Spacing.xs }}
                            />
                            <Text style={styles.timerButtonText}>
                              {timerPaused ? 'Resume' : 'Pause'}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  )}

                  <View style={styles.sessionActions}>
                    {timerActive !== item.id && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: Colors.primary + '20' }]}
                        onPress={() => {
                          const durationInSeconds = calculateDuration(item.start_time, item.end_time) * 60;
                          setTimerActive(item.id);
                          setTimerSeconds(durationInSeconds);
                          setTimerDuration(durationInSeconds);
                          setTimerPaused(false);
                        }}
                      >
                        <MaterialIcons name="timer" size={16} color={Colors.primary} />
                        <Text style={styles.actionButtonText}>Start Timer</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={[styles.actionButton, styles.editButton]}
                      onPress={() => openModal(item)}
                    >
                      <MaterialIcons name="edit" size={16} color={Colors.primary} />
                      <Text style={styles.actionButtonText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionButton, styles.deleteButton]}
                      onPress={() => deleteSession(item.id)}
                    >
                      <MaterialIcons name="delete" size={16} color={Colors.danger} />
                      <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <MaterialIcons name="school" size={56} color={Colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Study Sessions</Text>
            <Text style={styles.emptyText}>
              Create your first study session to get started
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingId ? 'Edit Session' : 'Add Study Session'}
              </Text>
              <TouchableOpacity onPress={closeModal}>
                <MaterialIcons name="close" size={24} color={isDark ? Colors.dark.text : Colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
              {/* Subject */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>Subject</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Mathematics, Physics"
                  placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                  value={formData.subject}
                  onChangeText={(text) => {
                    setFormData({ ...formData, subject: text });
                    if (errors.subject) setErrors({ ...errors, subject: '' });
                  }}
                />
                {errors.subject && <Text style={styles.errorText}>{errors.subject}</Text>}
              </View>

              {/* Description */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>Description (Optional)</Text>
                <TextInput
                  style={[styles.input, { height: 80 }]}
                  placeholder="What will you study?"
                  placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                  value={formData.description}
                  onChangeText={(text) => setFormData({ ...formData, description: text })}
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* Date */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                  value={formData.study_date}
                  onChangeText={(text) => {
                    setFormData({ ...formData, study_date: text });
                    if (errors.study_date) setErrors({ ...errors, study_date: '' });
                  }}
                />
                {errors.study_date && <Text style={styles.errorText}>{errors.study_date}</Text>}
              </View>

              {/* Duration */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>Duration (Minutes)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 60, 90, 120"
                  placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                  value={formData.duration_minutes}
                  onChangeText={(text) => {
                    setFormData({ ...formData, duration_minutes: text });
                    if (errors.duration_minutes) setErrors({ ...errors, duration_minutes: '' });
                  }}
                  keyboardType="numeric"
                />
                {errors.duration_minutes && <Text style={styles.errorText}>{errors.duration_minutes}</Text>}
              </View>
            </ScrollView>

            {/* Actions */}
            <View style={styles.formActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={closeModal} disabled={isSaving}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveSession}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color={Colors.white} />
                ) : (
                  <Text style={styles.saveButtonText}>
                    {editingId ? 'Update' : 'Create'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
