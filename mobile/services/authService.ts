/**
 * Authentication Service
 * Handles all authentication-related API operations
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  data: {
    access_token: string;
    user: {
      id: number;
      name: string;
      email: string;
      student_id?: string;
      course?: string;
      year_section?: string;
      created_at: string;
      updated_at: string;
    };
  };
}

export interface UserResponse {
  data: {
    id: number;
    name: string;
    email: string;
    student_id?: string;
    course?: string;
    year_section?: string;
    created_at: string;
    updated_at: string;
  };
}

export interface User {
  id: number;
  name: string;
  email: string;
  student_id?: string;
  course?: string;
  year_section?: string;
  created_at: string;
  updated_at: string;
}

class AuthService {
  /**
   * Login with email and password
   */
  async login(credentials: LoginRequest): Promise<{ token: string; user: User }> {
    try {
      console.log('🔐 Authenticating user:', credentials.email);
      const client = await getApiClient();
      const response = await client.post<AuthResponse>('/auth/login', credentials);
      
      const { access_token, user } = response.data.data;
      console.log('✅ Login successful for:', user.email);
      
      return {
        token: access_token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          student_id: user.student_id,
          course: user.course,
          year_section: user.year_section,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
      };
    } catch (error) {
      console.error('❌ Login failed:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Register a new user
   */
  async register(data: RegisterRequest): Promise<{ token: string; user: User }> {
    try {
      console.log('📝 Registering new user:', data.email);
      const client = await getApiClient();
      
      // Log detailed request info for debugging
      console.log('🔍 Request Details:');
      console.log('   URL:', `${client.defaults.baseURL}/auth/register`);
      console.log('   Method: POST');
      console.log('   Headers:', client.defaults.headers);
      console.log('   Payload:', JSON.stringify(data, null, 2));
      
      const response = await client.post<AuthResponse>('/auth/register', data);
      
      console.log('🔍 Response Details:');
      console.log('   Status:', response.status);
      console.log('   Data:', JSON.stringify(response.data, null, 2));
      
      const { access_token, user } = response.data.data;
      console.log('✅ Registration successful for:', user.email);
      
      return {
        token: access_token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          student_id: user.student_id,
          course: user.course,
          year_section: user.year_section,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
      };
    } catch (error) {
      console.error('❌ Registration failed:', error);
      console.log('🔍 Error Details:', JSON.stringify(error, null, 2));
      throw this.handleError(error);
    }
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    try {
      console.log('👤 Fetching current user');
      const client = await getApiClient();
      const response = await client.get<UserResponse>('/auth/me');
      
      const user = response.data.data;
      console.log('✅ Current user fetched:', user.email);
      
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        student_id: user.student_id,
        course: user.course,
        year_section: user.year_section,
        created_at: user.created_at,
        updated_at: user.updated_at,
      };
    } catch (error) {
      console.error('❌ Failed to fetch current user:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Logout - server-side token invalidation
   */
  async logout(): Promise<void> {
    try {
      console.log('🚪 Logging out user');
      const client = await getApiClient();
      await client.post('/auth/logout', {});
      console.log('✅ Logout successful');
    } catch (error) {
      console.error('❌ Logout failed:', error);
      // Don't throw here - logout should always clear local state
      // even if server request fails
    }
  }

  /**
   * Handle API errors
   */
  private handleError(error: any): Error {
    const axiosError = error as AxiosError<any>;
    
    if (axiosError.response) {
      const status = axiosError.response.status;
      const data = axiosError.response.data;
      
      if (status === 422 && data.errors) {
        const errorMessages = Object.values(data.errors).flat().join(', ');
        return new Error(errorMessages);
      }
      
      if (status === 401) {
        return new Error('Invalid email or password');
      }
      
      if (status === 403) {
        return new Error('Access denied');
      }
      
      if (status === 404) {
        return new Error('User not found');
      }
      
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
