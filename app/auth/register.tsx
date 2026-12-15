/**
 * Register Screen
 * New user registration
 */

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { router } from "expo-router";

export default function RegisterScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { register, isLoading, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    try {
      clearError();
      await register(name, email, password);
      // Navigation is handled by AuthContext
      router.replace("/(app)/dashboard");
    } catch (err: any) {
      Alert.alert("Registration Failed", err.message || "An error occurred");
    }
  };

  const handleBackToLogin = () => {
    router.back();
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#1a1a1a" : "#f9f9f9",
    },
    scrollView: {
      flexGrow: 1,
      justifyContent: "center",
    },
    scrollContent: {
      paddingHorizontal: 20,
    },
    header: {
      alignItems: "center",
      marginBottom: 40,
    },
    logo: {
      fontSize: 48,
      marginBottom: 16,
    },
    title: {
      fontSize: 28,
      fontWeight: "bold",
      color: isDark ? "#fff" : "#000",
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: isDark ? "#aaa" : "#666",
    },
    form: {
      marginBottom: 24,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      color: isDark ? "#ddd" : "#333",
      marginBottom: 8,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? "#2a2a2a" : "#fff",
      borderRadius: 8,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: isDark ? "#444" : "#ddd",
    },
    input: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 8,
      color: isDark ? "#fff" : "#000",
      fontSize: 16,
    },
    eyeIcon: {
      padding: 8,
    },
    errorText: {
      color: "#FF6B6B",
      fontSize: 12,
      marginBottom: 12,
    },
    registerButton: {
      backgroundColor: "#007AFF",
      borderRadius: 8,
      paddingVertical: 14,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
    },
    registerButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },
    divider: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 24,
      gap: 12,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: isDark ? "#444" : "#ddd",
    },
    dividerText: {
      color: isDark ? "#aaa" : "#666",
      fontSize: 14,
    },
    loginContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 8,
    },
    loginText: {
      color: isDark ? "#aaa" : "#666",
      fontSize: 14,
    },
    loginLink: {
      color: "#007AFF",
      fontWeight: "600",
      fontSize: 14,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollContent}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>📚</Text>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join StudentHub Today</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {error && <Text style={styles.errorText}>{error}</Text>}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons
              name="person"
              size={20}
              color={isDark ? "#888" : "#ccc"}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor={isDark ? "#666" : "#999"}
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons
              name="email"
              size={20}
              color={isDark ? "#888" : "#ccc"}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={isDark ? "#666" : "#999"}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!isLoading}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons
              name="lock"
              size={20}
              color={isDark ? "#888" : "#ccc"}
            />
            <TextInput
              style={styles.input}
              placeholder="Create a password"
              placeholderTextColor={isDark ? "#666" : "#999"}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              editable={!isLoading}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialIcons
                name={showPassword ? "visibility" : "visibility-off"}
                size={20}
                color={isDark ? "#888" : "#ccc"}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons
              name="lock"
              size={20}
              color={isDark ? "#888" : "#ccc"}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor={isDark ? "#666" : "#999"}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              editable={!isLoading}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <MaterialIcons
                name={showConfirmPassword ? "visibility" : "visibility-off"}
                size={20}
                color={isDark ? "#888" : "#ccc"}
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.registerButton, isLoading && { opacity: 0.6 }]}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.registerButtonText}>Creating Account...</Text>
            </>
          ) : (
            <>
              <MaterialIcons name="person-add" size={20} color="#fff" />
              <Text style={styles.registerButtonText}>Sign Up</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Login Link */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account?</Text>
        <TouchableOpacity onPress={handleBackToLogin} disabled={isLoading}>
          <Text style={styles.loginLink}>Log In</Text>
        </TouchableOpacity>
      </View>
        </View>
      </ScrollView>
    </View>
  );
}
