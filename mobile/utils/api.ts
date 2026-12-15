/**
 * API Configuration and HTTP Client Setup
 * Centralized API configuration with Axios
 * 
 * IMPORTANT: Before running the app on a physical device:
 * 1. Find your computer's local IPv4 address (run: ipconfig)
 * 2. Replace API_BASE_URL with your actual backend URL
 * Example: http://192.168.1.100:8000/api
 */

import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';

// ============================================================================
// CONFIGURE THIS: Backend API URL
// ============================================================================
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// Ask user if not set
export const API_BASE_URL = 'http://192.168.0.170:8000/api';

// Token storage key
const TOKEN_KEY = 'studenthub_auth_token';

// ============================================================================
// API Instance with Interceptors
// ============================================================================
let apiClient: AxiosInstance | null = null;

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
  apiClient.interceptors.request.use(
    async (config) => {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_KEY);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.error('Error retrieving token:', error);
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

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
    await SecureStore.setItemAsync(TOKEN_KEY, token);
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
    return !!token;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
