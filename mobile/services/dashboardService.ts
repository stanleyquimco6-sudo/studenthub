/**
 * Dashboard Service
 * Handles dashboard data and statistics
 */

import { getApiClient } from '../utils/api';
import { DashboardStats } from '../types';
import { AxiosError } from 'axios';

export interface DashboardResponse {
  data: DashboardStats;
}

class DashboardService {
  /**
   * Get dashboard statistics and data
   */
  async getDashboardData(): Promise<DashboardStats> {
    try {
      console.log('📊 Fetching dashboard data');
      const client = await getApiClient();
      const response = await client.get<DashboardResponse>('/dashboard');
      
      const stats = response.data.data;
      console.log('✅ Dashboard data fetched successfully');
      
      return {
        total_tasks: stats.total_tasks,
        completed_tasks: stats.completed_tasks,
        pending_tasks: stats.pending_tasks,
        in_progress_tasks: stats.in_progress_tasks,
        total_notes: stats.total_notes,
        total_study_plans: stats.total_study_plans,
        total_grades: stats.total_grades,
        upcoming_studies: stats.upcoming_studies || [],
      };
    } catch (error) {
      console.error('❌ Failed to fetch dashboard data:', error);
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
        return new Error('Unauthorized. Please log in again.');
      }
      
      if (status === 403) {
        return new Error('You are not authorized to access this data');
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
