import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';

// ============================================================================
// CONFIGURE THIS: Backend API URL
// ============================================================================
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// For Android emulator (BlueStacks, Android Studio): http://10.0.2.2:8000/api  <-- USE THIS
// For iOS simulator: http://127.0.0.1:8000/api
export const API_BASE_URL = 'http://192.168.0.170:8000/api';

// Token storage key
const TOKEN_KEY = 'studenthub_auth_token';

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

  console.log('🔌 Initializing API client with URL:', API_BASE_URL);

  apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor - Add token to every request
  apiClient.interceptors.request.use((config) => {
    if (currentToken) {
      config.headers.Authorization = `Bearer ${currentToken}`;
      console.log('🔑 Token added to request:', config.url, 'Token:', currentToken.substring(0, 20) + '...');
    } else {
      console.warn('⚠️ No token available for request:', config.url);
    }
    return config;
  });

  // Response interceptor - Handle errors
  apiClient.interceptors.response.use(
    (response) => {
      console.log('✅ API Success:', response.config.url, response.status);
      return response;
    },
    (error: AxiosError) => {
      // Log error details (but not sensitive data)
      if (error.response) {
        console.error('❌ API Error:', error.response.status, error.response.statusText, error.config?.url);
        console.error('❌ Response data:', error.response.data);
        console.error('❌ Request headers:', error.config?.headers);
      } else if (error.request) {
        console.error('❌ Network Error: No response from', API_BASE_URL);
      } else {
        console.error('❌ Error:', error.message);
      }
      return Promise.reject(error);
    }
  );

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
 * Save authentication token to SecureStore
 */
export async function saveToken(token: string): Promise<void> {
  try {
    console.log('💾 Saving token to SecureStore...');
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    // Also store in memory for interceptor use
    currentToken = token;
    console.log('✅ Token saved successfully. First 20 chars:', token.substring(0, 20) + '...');
  } catch (error) {
    console.error('❌ Error saving token:', error);
    throw error;
  }
}

/**
 * Retrieve authentication token from SecureStore
 */
export async function getToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error retrieving token:', error);
    return null;
  }
}

/**
 * Clear authentication token from SecureStore
 */
export async function clearToken(): Promise<void> {
  try {
    console.log('🗑️ Attempting to clear token from SecureStore...');
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    // Also clear from memory
    currentToken = null;
    console.log('✅ Token cleared successfully');
    // Reset API client to force re-initialization
    apiClient = null;
  } catch (error) {
    console.error('❌ Error clearing token:', error);
    throw error;
  }
}

/**
 * Check if token exists and is valid
 */
export async function hasValidToken(): Promise<boolean> {
  try {
    const token = await getToken();
    if (token) {
      currentToken = token;
      console.log('🔄 Token restored from SecureStore');
    }
    return !!token;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
