import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useColorScheme,
  TouchableOpacity,
  Text,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { Button } from '../../components/Button';
import { LoadingIndicator } from '../../components/LoadingIndicator';
import { getToken, API_BASE_URL } from '../../utils/api';

/**
 * Add Grade Screen
 * Allows users to add a new grade entry
 */
export default function AddGradeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [course, setCourse] = useState('');
  const [grade, setGrade] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!course.trim()) {
      newErrors.course = 'Course is required';
    }

    if (!grade.trim()) {
      newErrors.grade = 'Grade is required';
    } else {
      const gradeNum = parseFloat(grade);
      if (isNaN(gradeNum) || gradeNum < 1.0 || gradeNum > 5.0) {
        newErrors.grade = 'Grade must be between 1.0 and 5.0';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddGrade = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSaving(true);
      const token = await getToken();

      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${API_BASE_URL}/grades`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          course: course.trim(),
          score: parseFloat(grade),
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('❌ Failed to add grade:', response.status, errorData);
        throw new Error('Failed to add grade');
      }

      const data = await response.json();
      console.log('✅ Grade added successfully:', data);
      
      Alert.alert('Success', 'Grade added successfully!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add grade';
      console.error('❌ Error adding grade:', error);
      Alert.alert('Error', errorMessage);
      setErrors({ submit: errorMessage });
    } finally {
      setIsSaving(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    header: {
      marginBottom: Spacing.xxxl,
    },
    title: {
      fontSize: FontSize.h2,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    description: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 24,
    },
    formSection: {
      marginBottom: Spacing.xxxl,
    },
    inputGroup: {
      marginBottom: Spacing.xl,
    },
    label: {
      fontSize: FontSize.sm,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    input: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.text : Colors.text,
    },
    errorText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      marginTop: Spacing.xs,
      fontWeight: '500',
    },
    button: {
      height: 50,
      marginBottom: Spacing.lg,
    },
    errorAlert: {
      backgroundColor: Colors.danger + '15',
      borderLeftWidth: 4,
      borderLeftColor: Colors.danger,
      padding: Spacing.md,
      borderRadius: BorderRadius.md,
      marginBottom: Spacing.lg,
    },
    errorAlertText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      fontWeight: '500',
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Add Grade</Text>
          <Text style={styles.description}>
            Enter your course information and score
          </Text>
        </View>

        {/* Error Alert */}
        {errors.submit && (
          <View style={styles.errorAlert}>
            <Text style={styles.errorAlertText}>{errors.submit}</Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.formSection}>
          {/* Course Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Course</Text>
            <TextInput
              style={styles.input}
              placeholder="Course Name"
              placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
              value={course}
              onChangeText={(text) => {
                setCourse(text);
                if (errors.course) setErrors({ ...errors, course: '' });
              }}
              editable={!isSaving}
            />
            {errors.course && <Text style={styles.errorText}>{errors.course}</Text>}
          </View>

          {/* Grade Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Grade (1.0 - 5.0)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your grade"
              placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
              value={grade}
              onChangeText={(text) => {
                setGrade(text);
                if (errors.grade) setErrors({ ...errors, grade: '' });
              }}
              editable={!isSaving}
              keyboardType="decimal-pad"
              maxLength={3}
            />
            {errors.grade && <Text style={styles.errorText}>{errors.grade}</Text>}
          </View>

          {/* Add Grade Button */}
          {isSaving ? (
            <View style={styles.button}>
              <LoadingIndicator size="large" color={Colors.primary} />
            </View>
          ) : (
            <Button
              style={styles.button}
              onPress={handleAddGrade}
              title="Add Grade"
              variant="primary"
              size="medium"
            />
          )}

          {/* Cancel Button */}
          <Button
            style={styles.button}
            onPress={() => router.back()}
            title="Cancel"
            variant="secondary"
            size="medium"
            disabled={isSaving}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
