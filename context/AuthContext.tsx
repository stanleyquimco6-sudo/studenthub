/**
 * Authentication Context
 * Global state management for authentication and user data
 * Handles initial login check, token persistence, and user session
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import authService from '../services/authService';
import { getToken, clearToken } from '../utils/api';

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignedIn: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; email?: string }) => Promise<void>;
  clearError: () => void;
  checkSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider component - Wrap your app with this to access auth context
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Check for existing session on app startup
   */
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const token = await getToken();
      if (!token) {
        console.log('ℹ️ No token found, redirecting to login');
        setIsSignedIn(false);
        setUser(null);
        return;
      }

      console.log('🔍 Validating existing token...');
      
      // Validate token by fetching current user with timeout
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('API request timeout')), 8000)
      );
      
      const response = await Promise.race([
        authService.getCurrentUser(),
        timeoutPromise
      ]);
      
      setUser((response as any).data);
      setIsSignedIn(true);
      console.log('✅ Session validated');
    } catch (err: any) {
      console.error('❌ Session check failed:', err.message);
      // Token is invalid or expired or unreachable
      await clearToken();
      setIsSignedIn(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.login({ email, password });
      setUser(response.data.user);
      setIsSignedIn(true);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      setIsSignedIn(false);
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.register({
        name,
        email,
        password,
        password_confirmation: password,
      });
      setUser(response.data.user);
      setIsSignedIn(true);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      setIsSignedIn(false);
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setUser(null);
      setIsSignedIn(false);
      setError(null);
    } catch (err: any) {
      // Still clear local state even if logout API fails
      setUser(null);
      setIsSignedIn(false);
      setError(null);
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (data: { name?: string; email?: string }) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.updateProfile(data);
      setUser(response.data);
      console.log("🎉 Profile updated in context:", response.data);
    } catch (err: any) {
      setError(err.message || 'Profile update failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isSignedIn,
    error,
    login,
    register,
    logout,
    updateProfile,
    clearError,
    checkSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to use authentication context
 * Usage: const auth = useAuth();
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
