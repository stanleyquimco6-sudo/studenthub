/**
 * Grade Service
 * Handles all grade-related API operations
 */

import { getApiClient } from '../utils/api';
import { Grade } from '../types';
import { AxiosError } from 'axios';

export interface CreateGradeRequest {
  subject: string;
  grade: string;
  remarks?: string;
}

export interface UpdateGradeRequest {
  subject?: string;
  grade?: string;
  remarks?: string;
}

export interface GradesResponse {
  data: Grade[];
}

export interface GradeResponse {
  data: Grade;
}

export interface GradeStatsResponse {
  data: {
    average: number;
    highest: string;
    lowest: string;
    total: number;
  };
}

class GradeService {
  /**
   * Get all grades with optional filtering
   */
  async getGrades(filters?: {
    subject?: string;
  }): Promise<Grade[]> {
    try {
      console.log('📊 Fetching grades');
      const client = await getApiClient();
      
      let url = '/grades';
      const params = new URLSearchParams();
      
      if (filters?.subject) {
        params.append('subject', filters.subject);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await client.get<GradesResponse>(url);
      
      console.log(`✅ Fetched ${response.data.data.length} grades`);
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to fetch grades:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Get a single grade by ID
   */
  async getGrade(id: number): Promise<Grade> {
    try {
      console.log(`📊 Fetching grade ${id}`);
      const client = await getApiClient();
      const response = await client.get<GradeResponse>(`/grades/${id}`);
      
      console.log(`✅ Grade ${id} fetched successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to fetch grade ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Create a new grade
   */
  async createGrade(data: CreateGradeRequest): Promise<Grade> {
    try {
      console.log('✍️ Creating new grade for:', data.subject);
      const client = await getApiClient();
      const response = await client.post<GradeResponse>('/grades', data);
      
      console.log('✅ Grade created successfully');
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to create grade:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing grade
   */
  async updateGrade(id: number, data: UpdateGradeRequest): Promise<Grade> {
    try {
      console.log(`📊 Updating grade ${id}`);
      const client = await getApiClient();
      const response = await client.put<GradeResponse>(`/grades/${id}`, data);
      
      console.log(`✅ Grade ${id} updated successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to update grade ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Delete a grade
   */
  async deleteGrade(id: number): Promise<void> {
    try {
      console.log(`🗑️ Deleting grade ${id}`);
      const client = await getApiClient();
      await client.delete(`/grades/${id}`);
      
      console.log(`✅ Grade ${id} deleted successfully`);
    } catch (error) {
      console.error(`❌ Failed to delete grade ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Get grade statistics
   */
  async getGradeStats(): Promise<{
    average: number;
    highest: string;
    lowest: string;
    total: number;
  }> {
    try {
      console.log('📊 Fetching grade statistics');
      const client = await getApiClient();
      const response = await client.get<GradeStatsResponse>('/grades/stats');
      
      console.log('✅ Grade statistics fetched successfully');
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to fetch grade statistics:', error);
      throw this.handleError(error);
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
        return new Error('Unauthorized. Please log in again.');
      }
      
      if (status === 403) {
        return new Error('You are not authorized to perform this action');
      }
      
      if (status === 404) {
        return new Error('Grade not found');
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

export default new GradeService();
