/**
 * Study Plan Service
 * Handles all study plan-related API operations
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface StudyPlan {
  id: number;
  user_id: number;
  subject: string;
  description: string | null;
  study_date: string; // YYYY-MM-DD
  start_time: string; // HH:mm
  end_time: string;   // HH:mm
  created_at: string;
  updated_at: string;
}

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
   * Get all study plans
   */
  async getStudyPlans(): Promise<StudyPlan[]> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudyPlansResponse>('/study-plans');
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get a single study plan by ID
   */
  async getStudyPlan(id: number): Promise<StudyPlan> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudyPlanResponse>(`/study-plans/${id}`);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new study plan
   */
  async createStudyPlan(data: CreateStudyPlanRequest): Promise<StudyPlan> {
    try {
      const client = await getApiClient();
      const response = await client.post<StudyPlanResponse>('/study-plans', data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing study plan
   */
  async updateStudyPlan(id: number, data: UpdateStudyPlanRequest): Promise<StudyPlan> {
    try {
      const client = await getApiClient();
      const response = await client.put<StudyPlanResponse>(`/study-plans/${id}`, data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete a study plan
   */
  async deleteStudyPlan(id: number): Promise<void> {
    try {
      const client = await getApiClient();
      await client.delete(`/study-plans/${id}`);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get upcoming study plans (next 7 days)
   */
  async getUpcomingStudyPlans(): Promise<StudyPlan[]> {
    try {
      const plans = await this.getStudyPlans();
      const today = new Date();
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      
      return plans.filter(plan => {
        const planDate = new Date(plan.study_date);
        return planDate >= today && planDate <= nextWeek;
      }).sort((a, b) => new Date(a.study_date).getTime() - new Date(b.study_date).getTime());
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
