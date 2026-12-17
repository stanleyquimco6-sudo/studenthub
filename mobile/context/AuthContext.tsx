/**
 * Authentication Context
 * Provides global authentication state and methods
 * 
 * Usage:
 *   const { isLoading, isSignedIn, user, login, logout } = useAuth();
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authService, User } from '../services';
import { getToken, saveToken, clearToken, hasValidToken, initializeApiClient } from '../utils/api';

export interface AuthContextType {
  isLoading: boolean;
  isSignedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useState<{
    isLoading: boolean;
    isSignedIn: boolean;
    user: User | null;
  }>({
    isLoading: true,
    isSignedIn: false,
    user: null,
  });

  /**
   * Bootstrap authentication state on app startup
   * Check for existing token and restore user session
   */
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        console.log('🔐 Bootstrapping authentication...');
        
        // Initialize API client first
        await initializeApiClient();
        
        // Check if we have a valid token
        const token = await getToken();
        console.log('🔑 Token check - Token exists:', !!token);
        
        if (token && (await hasValidToken())) {
          console.log('✅ Valid token found, restoring session');
          
          // Fetch user profile to restore user data
          try {
            const user = await authService.getCurrentUser();
            console.log('👤 User data restored:', user.name, user.email);
            
            dispatch({
              isLoading: false,
              isSignedIn: true,
              user: user,
            });
          } catch (profileError) {
            console.error('⚠️ Could not fetch user profile, signing in without user data:', profileError);
            dispatch({
              isLoading: false,
              isSignedIn: true,
              user: null,
            });
          }
        } else {
          console.log('❌ No valid token found, showing login screen');
          dispatch({
            isLoading: false,
            isSignedIn: false,
            user: null,
          });
        }
      } catch (error) {
        console.error('❌ Bootstrap error:', error);
        dispatch({
          isLoading: false,
          isSignedIn: false,
          user: null,
        });
      }
    };

    bootstrapAsync();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      console.log('🔐 [LOGIN] Starting login for:', email);
      dispatch((prevState) => ({ ...prevState, isLoading: true }));
      console.log('🔐 [LOGIN] Dispatch: isLoading = true');

      console.log('🔐 [LOGIN] Calling authService.login...');
      const { token, user } = await authService.login({ email, password });
      console.log('🔐 [LOGIN] Got token and user from authService');

      // Save token to secure storage
      console.log('🔐 [LOGIN] Saving token to secure storage...');
      await saveToken(token);
      console.log('💾 [LOGIN] Token saved to secure storage');

      // Update context state
      console.log('🔐 [LOGIN] Dispatching final state: isSignedIn = true');
      dispatch({
        isLoading: false,
        isSignedIn: true,
        user,
      });

      console.log('✅ [LOGIN] Login successful, isSignedIn set to true');
    } catch (error) {
      console.error('❌ [LOGIN] Login error:', error);
      console.error('❌ [LOGIN] Error message:', error instanceof Error ? error.message : String(error));
      dispatch({
        isLoading: false,
        isSignedIn: false,
        user: null,
      });
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      console.log('🚪 Logging out user');
      dispatch((prevState) => ({ ...prevState, isLoading: true }));

      // Call logout endpoint (best effort)
      await authService.logout();

      // Clear token from secure storage
      await clearToken();

      // Update context state
      dispatch({
        isLoading: false,
        isSignedIn: false,
        user: null,
      });

      console.log('✅ Logout successful');
    } catch (error) {
      console.error('⚠️ Logout error (continuing):', error);
      // Still clear local state even if server logout fails
      await clearToken();
      dispatch({
        isLoading: false,
        isSignedIn: false,
        user: null,
      });
    }
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string, passwordConfirmation: string) => {
      try {
        console.log('📝 Registering new user:', email);
        dispatch((prevState) => ({ ...prevState, isLoading: true }));

        const { token, user } = await authService.register({
          name,
          email,
          password,
          password_confirmation: passwordConfirmation,
        });

        // Save token to secure storage
        await saveToken(token);
        console.log('💾 Token saved to secure storage after registration');

        // Update context state
        dispatch({
          isLoading: false,
          isSignedIn: true,
          user,
        });

        console.log('✅ Registration successful, isSignedIn set to true');
      } catch (error) {
        console.error('❌ Registration error:', error);
        dispatch({
          isLoading: false,
          isSignedIn: false,
          user: null,
        });
        throw error;
      }
    },
    []
  );

  const value: AuthContextType = {
    isLoading: state.isLoading,
    isSignedIn: state.isSignedIn,
    user: state.user,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to use authentication context
 * Throws error if used outside AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
