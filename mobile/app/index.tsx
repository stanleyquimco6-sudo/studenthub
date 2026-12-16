import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { View, ActivityIndicator } from "react-native";
import { useAuth } from "../context/AuthContext";

/**
 * Root index page - acts as a router
 * Redirects authenticated users to (app)/dashboard
 * Redirects unauthenticated users to auth/login
 */
export default function IndexScreen() {
  const { isSignedIn, isLoading } = useAuth();

  useFocusEffect(
    useCallback(() => {
      console.log('📍 Index screen focused - isSignedIn:', isSignedIn, 'isLoading:', isLoading);
      
      if (!isLoading) {
        if (isSignedIn) {
          console.log('✅ User authenticated, redirecting to dashboard');
          router.replace('/(app)/dashboard');
        } else {
          console.log('❌ User not authenticated, redirecting to login');
          router.replace('/auth/login');
        }
      }
    }, [isSignedIn, isLoading])
  );

  // Show loading while determining auth state
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
