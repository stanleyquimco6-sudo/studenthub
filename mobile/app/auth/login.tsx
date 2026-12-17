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
 * Login Screen - Professional Design
 * Clean, modern login interface for user authentication
 */
export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setErrors({});
      await login(email, password);
      // Don't navigate - let AuthContext state change trigger navigation
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      Alert.alert('Login Error', errorMessage);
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
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: Spacing.xl,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
    },
    dividerText: {
      marginHorizontal: Spacing.md,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontSize: FontSize.sm,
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
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.description}>
            Sign in to your account to continue your learning journey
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

          {/* Sign In Button */}
          {isLoading ? (
            <LoadingIndicator size="large" color={Colors.primary} />
          ) : (
            <Button
              style={styles.button}
              onPress={handleLogin}
              title="Sign In"
              variant="primary"
              size="medium"
            />
          )}
        </View>

        {/* Footer */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>Don&apos;t have an account?</Text>
          <TouchableOpacity
            style={styles.footerLink}
            onPress={() => router.push('/auth/register')}
          >
            <Text style={styles.footerLinkText}>Create a new account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
