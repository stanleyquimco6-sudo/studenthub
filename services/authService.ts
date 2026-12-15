/**
 * Authentication Service
 * Handles login, registration, logout, and user profile operations
 */

import { getApiClient, saveToken, getToken, clearToken } from '../utils/api';
import { AxiosError } from 'axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: {
      id: number;
      name: string;
      email: string;
      created_at: string;
      updated_at: string;
    };
    token: string;
  };
}

export interface UserResponse {
  data: {
    id: number;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

class AuthService {
  /**
   * Register a new user
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      const client = await getApiClient();
      const response = await client.post<AuthResponse>('/register', credentials);
      
      if (response.data.data.token) {
        await saveToken(response.data.data.token);
      }
      
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const client = await getApiClient();
      const response = await client.post<AuthResponse>('/login', credentials);
      
      if (response.data.data.token) {
        await saveToken(response.data.data.token);
      }
      
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<UserResponse> {
    try {
      const client = await getApiClient();
      const response = await client.get<UserResponse>('/user');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(data: { name?: string; email?: string }): Promise<UserResponse> {
    try {
      const client = await getApiClient();
      
      console.log("📝 Attempting to update profile with data:", data);
      
      // Try POST to /user/update first (most common Laravel pattern)
      try {
        console.log("📝 Trying POST /user/update");
        const response = await client.post<UserResponse>('/user/update', data);
        console.log("✅ Profile updated successfully via POST /user/update:", response.data.data);
        return response.data;
      } catch (err1: any) {
        console.error("❌ POST /user/update failed:", err1.message);
      }
      
      // Try POST /user
      try {
        console.log("📝 Trying POST /user");
        const response = await client.post<UserResponse>('/user', data);
        console.log("✅ Profile updated successfully via POST /user:", response.data.data);
        return response.data;
      } catch (err2: any) {
        console.error("❌ POST /user failed:", err2.message);
      }
      
      // Try PATCH /user
      try {
        console.log("📝 Trying PATCH /user");
        const response = await client.patch<UserResponse>('/user', data);
        console.log("✅ Profile updated successfully via PATCH /user:", response.data.data);
        return response.data;
      } catch (err3: any) {
        console.error("❌ PATCH /user failed:", err3.message);
      }
      
      // Try POST /api/profile/update
      try {
        console.log("📝 Trying POST /api/profile/update");
        const response = await client.post<UserResponse>('/profile/update', data);
        console.log("✅ Profile updated successfully via POST /profile/update:", response.data.data);
        return response.data;
      } catch (err4: any) {
        console.error("❌ POST /profile/update failed:", err4.message);
      }
      
      // If all fail, throw error
      throw new Error("No valid profile update endpoint found. Tried: POST /user/update, POST /user, PATCH /user, POST /profile/update");
    } catch (error) {
      console.error("❌ Profile update failed on all endpoints:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Logout current user
   */
  async logout(): Promise<LogoutResponse> {
    try {
      const client = await getApiClient();
      const response = await client.post<LogoutResponse>('/logout');
      await clearToken();
      return response.data;
    } catch (error) {
      // Always clear token on logout attempt, even if API call fails
      await clearToken();
      throw this.handleError(error);
    }
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await getToken();
      if (!token) {
        return false;
      }
      
      // Verify token is still valid by calling /user endpoint
      await this.getCurrentUser();
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Handle API errors and return user-friendly messages
   */
  private handleError(error: any): Error {
    const axiosError = error as AxiosError<any>;
    
    if (axiosError.response) {
      const status = axiosError.response.status;
      const data = axiosError.response.data;
      
      // Handle validation errors
      if (status === 422 && data.errors) {
        const errorMessages = Object.values(data.errors).flat().join(', ');
        return new Error(errorMessages);
      }
      
      // Handle unauthorized
      if (status === 401) {
        return new Error('Invalid email or password');
      }
      
      // Handle server errors
      if (status >= 500) {
        return new Error('Server error. Please try again later.');
      }
      
      // Use API message if available
      if (data.message) {
        return new Error(data.message);
      }
      
      return new Error(`Error: ${status}`);
    }
    
    if (axiosError.request) {
      return new Error('Network error. Please check your connection.');
    }
    
    return new Error(axiosError.message || 'An unknown error occurred');
  }
}

export default new AuthService();
