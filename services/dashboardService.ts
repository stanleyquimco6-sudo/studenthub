/**
 * Dashboard Service
 * Handles dashboard data aggregation from the API
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface DashboardStats {
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  in_progress_tasks: number;
  total_notes: number;
  total_study_plans: number;
  upcoming_studies: Array<{
    id: number;
    subject: string;
    study_date: string;
    start_time: string;
    end_time: string;
  }>;
  total_grades: number;
  average_grade?: number;
}

export interface DashboardResponse {
  data: DashboardStats;
}

class DashboardService {
  /**
   * Get dashboard statistics and aggregated data
   */
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const client = await getApiClient();
      const response = await client.get<DashboardResponse>('/dashboard');
      const stats = response.data.data;
      
      console.log("Dashboard API response:", {
        status: response.status,
        data: {
          total_tasks: stats.total_tasks,
          completed_tasks: stats.completed_tasks,
          pending_tasks: stats.pending_tasks,
          in_progress_tasks: stats.in_progress_tasks,
          total_notes: stats.total_notes,
          total_study_plans: stats.total_study_plans,
          total_grades: stats.total_grades,
        }
      });
      
      return stats;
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
      
      if (status === 401) {
        return new Error('Not authenticated. Please log in.');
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

export default new DashboardService();
