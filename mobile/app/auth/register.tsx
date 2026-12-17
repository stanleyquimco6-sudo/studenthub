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
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { Button } from '../../components/Button';
import { InputField } from '../../components/InputField';
import { LoadingIndicator } from '../../components/LoadingIndicator';
import { useAuth } from '../../context/AuthContext';

/**
 * Register Screen - Professional Design
 * Clean, modern registration interface for new users
 */
export default function RegisterScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { register, isLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setErrors({});
      await register(name, email, password, confirmPassword);
      // Don't navigate - let AuthContext state change trigger navigation
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      Alert.alert('Registration Error', errorMessage);
      setErrors({ submit: errorMessage });
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xxxl,
    },
    headerSection: {
      marginBottom: Spacing.xxxl,
      alignItems: 'center',
    },
    logo: {
      width: 100,
      height: 100,
      marginBottom: Spacing.sm,
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    appName: {
      fontSize: FontSize.h3,
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.xxxl,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    title: {
      fontSize: FontSize.h2,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    description: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 24,
    },
    formSection: {
      marginBottom: Spacing.xl,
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
    inputWrapper: {
      position: 'relative',
    },
    input: {
      paddingRight: Spacing.xl + 12,
    },
    iconContainer: {
      position: 'absolute',
      right: Spacing.md,
      top: 0,
      paddingHorizontal: Spacing.sm,
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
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
    footerSection: {
      alignItems: 'center',
    },
    footerText: {
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontSize: FontSize.base,
    },
    footerLink: {
      marginTop: Spacing.sm,
    },
    footerLinkText: {
      color: Colors.primary,
      fontWeight: '600',
      fontSize: FontSize.base,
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
        <View style={styles.headerSection}>
          <Image
            source={require('../../assets/images/studenthub-app-icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>StudentHub</Text>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.description}>
            Get started on your learning path with a new account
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
          {/* Full Name Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                editable={!isLoading}
                autoCapitalize="words"
              />
              <View style={styles.iconContainer}>
                <MaterialIcons name="person" size={18} color={Colors.primary} />
              </View>
            </View>
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                editable={!isLoading}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <View style={styles.iconContainer}>
                <MaterialIcons name="email" size={18} color={Colors.primary} />
              </View>
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="Enter Password"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                editable={!isLoading}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.iconContainer}
                onPress={() => setShowPassword(!showPassword)}
              >
                <MaterialIcons
                  name={showPassword ? 'visibility' : 'visibility-off'}
                  size={18}
                  color={Colors.primary}
                />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                }}
                editable={!isLoading}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                style={styles.iconContainer}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <MaterialIcons
                  name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                  size={18}
                  color={Colors.primary}
                />
              </TouchableOpacity>
            </View>
            {errors.confirmPassword && (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            )}
          </View>

          {/* Register Button */}
          {isLoading ? (
            <LoadingIndicator size="large" color={Colors.primary} />
          ) : (
            <Button
              style={styles.button}
              onPress={handleRegister}
              title="Create Account"
              variant="primary"
              size="medium"
            />
          )}
        </View>

        {/* Footer */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity
            style={styles.footerLink}
            onPress={() => router.push('/auth/login')}
          >
            <Text style={styles.footerLinkText}>Sign in here</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
