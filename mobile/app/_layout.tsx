import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Stack } from "expo-router";
import { initializeApiClient } from "../utils/api";
import { View, ActivityIndicator, useColorScheme, StyleSheet } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { NetworkProvider } from "../context/NetworkContext";
import { NetworkBanner } from "../components/NetworkBanner";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const tintColor = isDark ? "#fff" : "#007AFF";
  const [fontsLoaded] = useFonts({});
  const { isLoading, isSignedIn } = useAuth();

  console.log('🔐 Auth State in RootLayout:', { isSignedIn, isLoading });

  useEffect(() => {
    // Initialize API client
    initializeApiClient();
  }, []);

  useEffect(() => {
    if (fontsLoaded && !isLoading) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isLoading]);

  // Wait for fonts to load
  if (!fontsLoaded || isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  console.log('🔐 Rendering navigation based on isSignedIn:', isSignedIn);
  console.log('📱 Will show:', isSignedIn ? 'DASHBOARD' : 'LOGIN SCREEN');

  const styles = StyleSheet.create({
    headerStyle: {
      backgroundColor: isDark ? "#1a1a1a" : "#f9f9f9",
      borderBottomWidth: 1,
      borderBottomColor: isDark ? "#333" : "#f0f0f0",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    headerTitleStyle: {
      color: tintColor,
      fontWeight: "bold",
      fontSize: 18,
    },
  });

  return (
    <>
      <NetworkBanner />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        {isSignedIn ? (
          <Stack.Screen name="(app)" />
        ) : (
          <Stack.Screen name="auth" />
        )}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <NetworkProvider>
      <AuthProvider>
        <RootLayoutContent />
      </AuthProvider>
    </NetworkProvider>
  );
}

