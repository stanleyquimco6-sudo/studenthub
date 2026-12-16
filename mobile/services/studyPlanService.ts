/**
 * Study Plan Service
 * Handles all study plan-related API operations
 */

import { getApiClient } from '../utils/api';
import { StudyPlan } from '../types';
import { AxiosError } from 'axios';

export interface CreateStudyPlanRequest {
  subject: string;
  description?: string;
  study_date: string; // YYYY-MM-DD
  start_time: string; // HH:mm
  end_time: string;   // HH:mm
}

export interface UpdateStudyPlanRequest {
  subject?: string;
  description?: string;
  study_date?: string;
  start_time?: string;
  end_time?: string;
}

export interface StudyPlansResponse {
  data: StudyPlan[];
}

export interface StudyPlanResponse {
  data: StudyPlan;
}

class StudyPlanService {
  /**
   * Get all study plans with optional filtering
   */
  async getStudyPlans(filters?: {
    subject?: string;
    date?: string;
  }): Promise<StudyPlan[]> {
    try {
      console.log('📅 Fetching study plans');
      const client = await getApiClient();
      
      let url = '/study-plans';
      const params = new URLSearchParams();
      
      if (filters?.subject) {
        params.append('subject', filters.subject);
      }
      if (filters?.date) {
        params.append('date', filters.date);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await client.get<StudyPlansResponse>(url);
      
      console.log(`✅ Fetched ${response.data.data.length} study plans`);
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to fetch study plans:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Get a single study plan by ID
   */
  async getStudyPlan(id: number): Promise<StudyPlan> {
    try {
      console.log(`📅 Fetching study plan ${id}`);
      const client = await getApiClient();
      const response = await client.get<StudyPlanResponse>(`/study-plans/${id}`);
      
      console.log(`✅ Study plan ${id} fetched successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to fetch study plan ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Create a new study plan
   */
  async createStudyPlan(data: CreateStudyPlanRequest): Promise<StudyPlan> {
    try {
      console.log('✍️ Creating new study plan:', data.subject);
      const client = await getApiClient();
      const response = await client.post<StudyPlanResponse>('/study-plans', data);
      
      console.log('✅ Study plan created successfully');
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to create study plan:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing study plan
   */
  async updateStudyPlan(id: number, data: UpdateStudyPlanRequest): Promise<StudyPlan> {
    try {
      console.log(`📅 Updating study plan ${id}`);
      const client = await getApiClient();
      const response = await client.put<StudyPlanResponse>(`/study-plans/${id}`, data);
      
      console.log(`✅ Study plan ${id} updated successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to update study plan ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Delete a study plan
   */
  async deleteStudyPlan(id: number): Promise<void> {
    try {
      console.log(`🗑️ Deleting study plan ${id}`);
      const client = await getApiClient();
      await client.delete(`/study-plans/${id}`);
      
      console.log(`✅ Study plan ${id} deleted successfully`);
    } catch (error) {
      console.error(`❌ Failed to delete study plan ${id}:`, error);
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
        return new Error('Study plan not found');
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

export default new StudyPlanService();
