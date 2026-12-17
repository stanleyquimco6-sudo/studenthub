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
      
      console.log('🔍 === LOGIN REQUEST DETAILS ===');
      console.log('   Full URL:', `${client.defaults.baseURL}/auth/login`);
      console.log('   Method: POST');
      console.log('   Timeout:', client.defaults.timeout, 'ms');
      console.log('   Request Payload:');
      console.log('      - email:', credentials.email);
      console.log('      - password: [REDACTED]');
      
      const response = await client.post<AuthResponse>('/auth/login', credentials);
      
      console.log('🔍 === LOGIN RESPONSE DETAILS ===');
      console.log('   Status Code:', response.status);
      console.log('   User ID:', response.data.data.user.id);
      console.log('   Token Length:', response.data.data.access_token.length, 'characters');
      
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
      console.error('❌ Login failed with error:', error);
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
      console.log('🔍 === REGISTRATION REQUEST DETAILS ===');
      console.log('   Full URL:', `${client.defaults.baseURL}/auth/register`);
      console.log('   Method: POST');
      console.log('   Timeout:', client.defaults.timeout, 'ms');
      console.log('   Headers:', JSON.stringify(client.defaults.headers, null, 2));
      console.log('   Request Payload:');
      console.log('      - name:', data.name);
      console.log('      - email:', data.email);
      console.log('      - password: [REDACTED]');
      console.log('      - password_confirmation: [REDACTED]');
      
      const response = await client.post<AuthResponse>('/auth/register', data);
      
      console.log('🔍 === REGISTRATION RESPONSE DETAILS ===');
      console.log('   Status Code:', response.status);
      console.log('   Status Text:', response.statusText);
      console.log('   Headers:', JSON.stringify(response.headers, null, 2));
      console.log('   User ID:', response.data.data.user.id);
      console.log('   User Name:', response.data.data.user.name);
      console.log('   Token Length:', response.data.data.access_token.length, 'characters');
      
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
      console.error('❌ Registration failed with error:', error);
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
   * Handle API errors with detailed error messages
   */
  private handleError(error: any): Error {
    const axiosError = error as AxiosError<any>;
    
    console.error('🔍 Error Handler - Analyzing error type...');
    
    // Case 1: HTTP Response received with error status
    if (axiosError.response) {
      const status = axiosError.response.status;
      const data = axiosError.response.data;
      
      console.error('🔍 Error has response - Status:', status);
      
      if (status === 422 && data.errors) {
        // Validation error from Laravel
        const errorMessages = Object.values(data.errors)
          .flat()
          .map(msg => typeof msg === 'string' ? msg : JSON.stringify(msg))
          .join(', ');
        console.error('🔍 Validation Error (422):', errorMessages);
        return new Error(errorMessages);
      }
      
      if (status === 401) {
        console.error('🔍 Unauthorized (401)');
        return new Error('Invalid email or password');
      }
      
      if (status === 403) {
        console.error('🔍 Forbidden (403)');
        return new Error('Access denied');
      }
      
      if (status === 404) {
        console.error('🔍 Not Found (404)');
        return new Error('API endpoint not found. Check backend configuration.');
      }
      
      if (status === 500) {
        console.error('🔍 Server Error (500)');
        return new Error('Server error. Please try again later.');
      }
      
      if (data.message) {
        console.error('🔍 Server message:', data.message);
        return new Error(data.message);
      }
      
      console.error('🔍 HTTP Error:', status, data);
      return new Error(`HTTP Error ${status}: ${axiosError.response.statusText}`);
    }
    
    // Case 2: Request made but no response (network issue, timeout, DNS, connection refused, etc.)
    if (axiosError.request) {
      console.error('🔍 No response from server');
      
      // Check timeout
      if (error.code === 'ECONNABORTED') {
        console.error('🔍 Error Code: ECONNABORTED (Timeout)');
        return new Error('Request timeout. The server is taking too long to respond. Check your network connection and ensure the backend is running at http://192.168.0.170:8000');
      }
      
      // Check connection refused (server not running)
      if (error.code === 'ECONNREFUSED') {
        console.error('🔍 Error Code: ECONNREFUSED (Server not running)');
        return new Error('Cannot connect to server. Ensure the Laravel backend is running at http://192.168.0.170:8000');
      }
      
      // Check network unreachable
      if (error.code === 'ENOTFOUND' || error.code === 'ENETUNREACH') {
        console.error('🔍 Error Code:', error.code, '(Network/DNS issue)');
        return new Error('Cannot reach server. Check your network connection and ensure 192.168.0.170 is reachable.');
      }
      
      // Generic network error
      console.error('🔍 Network/Connection Error. Error code:', error.code);
      return new Error('Network error. Unable to reach the server. Please check your connection and ensure the backend is running.');
    }
    
    // Case 3: Error during request construction
    console.error('🔍 Request construction error:', axiosError.message);
    return new Error(axiosError.message || 'An unknown error occurred');
  }
}

export default new AuthService();
