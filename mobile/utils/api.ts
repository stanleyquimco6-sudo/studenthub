import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// For Android emulator (BlueStacks, Android Studio): http://10.0.2.2:8000/api  <-- USE THIS
export const API_BASE_URL = 'https://studenthubv1.onrender.com/api'; // <-- Change this to your backend URL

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
    
    // Force JSON serialization of data if it's an object
    if (config.data && typeof config.data === 'object') {
      config.data = JSON.stringify(config.data);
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
      } else if (error.request) {
        console.error('Network Error:', error.request);
      } else {
        console.error('Error:', error.message);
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
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    // Also store in memory for interceptor use
    currentToken = token;
  } catch (error) {
    console.error('Error saving token:', error);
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
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    // Also clear from memory
    currentToken = null;
    // Reset API client to force re-initialization
    apiClient = null;
  } catch (error) {
    console.error('Error clearing token:', error);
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
    }
    return !!token;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
