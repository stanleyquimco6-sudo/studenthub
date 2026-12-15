/**
 * Grade Service
 * Handles all grade-related API operations
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface Grade {
  id: number;
  user_id: number;
  subject: string;
  grade: string; // Letter grade (A, B, C, etc.) or percentage
  remarks: string | null;
  created_at: string;
  updated_at: string;
}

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

class GradeService {
  /**
   * Get all grades
   */
  async getGrades(): Promise<Grade[]> {
    try {
      const client = await getApiClient();
      const response = await client.get<GradesResponse>('/grades');
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get a single grade by ID
   */
  async getGrade(id: number): Promise<Grade> {
    try {
      const client = await getApiClient();
      const response = await client.get<GradeResponse>(`/grades/${id}`);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new grade record
   */
  async createGrade(data: CreateGradeRequest): Promise<Grade> {
    try {
      const client = await getApiClient();
      const response = await client.post<GradeResponse>('/grades', data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing grade
   */
  async updateGrade(id: number, data: UpdateGradeRequest): Promise<Grade> {
    try {
      const client = await getApiClient();
      const response = await client.put<GradeResponse>(`/grades/${id}`, data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete a grade
   */
  async deleteGrade(id: number): Promise<void> {
    try {
      const client = await getApiClient();
      await client.delete(`/grades/${id}`);
    } catch (error) {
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
