import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// For Android emulator (BlueStacks, Android Studio): http://10.0.2.2:8000/api  <-- USE THIS
export const API_BASE_URL = 'https://studenthubv1.onrender.com/api'; // <-- Change this to your backend URL

// Token storage keys
const TOKEN_KEY = 'studenthub_auth_token';
const ASYNC_TOKEN_KEY = 'studenthub_auth_token_async'; // Fallback for Expo Go

// In-memory token
let inMemoryToken: string | null = null;

// ============================================================================
// API Instance with Interceptors
// ============================================================================
let apiClient: AxiosInstance | null = null;
let currentToken: string | null = null;

/**
 * Initialize API client with token from SecureStore
 * Called once at app startup and after login
 */
export async function initializeApiClient(): Promise<AxiosInstance> {
  if (apiClient) {
    return apiClient;
  }

  apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20000,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor - Add token to every request
  apiClient.interceptors.request.use((config) => {
    // Ensure Content-Type is set to application/json
    if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }
    
    if (currentToken) {
      config.headers.Authorization = `Bearer ${currentToken}`;
    }
    return config;
  });

  // Response interceptor - Handle errors
  apiClient.interceptors.response.use(
    (response) => {
      return response;
    },
    (error: AxiosError) => {
      // Log only essential error info for debugging
      if (error.response) {
        console.error('API Error:', error.response.status, error.config?.url);
        
        // Handle 502/503 (Render waking up)
        if (error.response.status === 502 || error.response.status === 503) {
          console.warn('Server may be waking up (Render cold start)');
        }
      } else if (error.request) {
        console.error('Network Error:', error.message);
      } else {
        console.error('Error:', error.message);
      }
      return Promise.reject(error);
    }
  );

  // Set longer timeout for Render free tier
  apiClient.defaults.timeout = 30000;

  return apiClient;
}

/**
 * Get the API client instance
 */
export async function getApiClient(): Promise<AxiosInstance> {
  if (!apiClient) {
    return await initializeApiClient();
  }
  return apiClient;
}

/**
 * Save authentication token
 * Tries SecureStore first, falls back to AsyncStorage, then in-memory
 */
export async function saveToken(token: string): Promise<void> {
  // Always keep in memory
  inMemoryToken = token;
  currentToken = token;
  
  try {
    // Try SecureStore first (production)
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    console.log('💾 Token saved to SecureStore');
    return;
  } catch (error) {
    console.warn('⚠️ SecureStore unavailable, trying AsyncStorage:', error);
  }
  
  try {
    // Fall back to AsyncStorage (Expo Go)
    await AsyncStorage.setItem(ASYNC_TOKEN_KEY, token);
    console.log('💾 Token saved to AsyncStorage (Expo Go mode)');
    return;
  } catch (error) {
    console.warn('⚠️ AsyncStorage also failed, using in-memory only:', error);
  }
  
  console.log('💾 Token saved to in-memory storage only');
}

/**
 * Retrieve authentication token
 * Tries SecureStore, AsyncStorage, then in-memory
 */
export async function getToken(): Promise<string | null> {
  // Check in-memory first
  if (inMemoryToken) {
    currentToken = inMemoryToken;
    return inMemoryToken;
  }
  
  try {
    // Try SecureStore first (production)
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (token) {
      inMemoryToken = token;
      currentToken = token;
      return token;
    }
  } catch (error) {
    console.warn('⚠️ Error reading from SecureStore:', error);
  }
  
  try {
    // Fall back to AsyncStorage (Expo Go)
    const token = await AsyncStorage.getItem(ASYNC_TOKEN_KEY);
    if (token) {
      inMemoryToken = token;
      currentToken = token;
      console.log('🔑 Token restored from AsyncStorage');
      return token;
    }
  } catch (error) {
    console.warn('⚠️ Error reading from AsyncStorage:', error);
  }
  
  console.log('❌ No token found in any storage');
  return null;
}

/**
 * Clear authentication token from all storage
 */
export async function clearToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.warn('⚠️ Error clearing SecureStore:', error);
  }
  
  try {
    await AsyncStorage.removeItem(ASYNC_TOKEN_KEY);
  } catch (error) {
    console.warn('⚠️ Error clearing AsyncStorage:', error);
  }
  
  inMemoryToken = null;
  currentToken = null;
  apiClient = null;
}

/**
 * Check if token exists and is valid
 */
export async function hasValidToken(): Promise<boolean> {
  try {
    const token = await getToken();
    return !!token;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
