/**
 * Study Session Service
 * Handles tracking of completed study sessions and study statistics
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface StudySession {
  id: number;
  user_id: number;
  study_plan_id: number;
  subject: string;
  duration_minutes: number;
  start_time: string; // ISO 8601
  end_time: string;   // ISO 8601
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface StudyStats {
  total_hours: number;
  total_sessions: number;
  average_session_minutes: number;
  weekly_hours: number;
  monthly_hours: number;
  current_streak_days: number;
  top_subjects: Array<{
    subject: string;
    hours: number;
    sessions: number;
  }>;
}

export interface CreateStudySessionRequest {
  study_plan_id?: number;
  subject: string;
  duration_minutes: number;
  notes?: string;
}

export interface StudySessionsResponse {
  data: StudySession[];
}

export interface StudySessionResponse {
  data: StudySession;
}

export interface StudyStatsResponse {
  data: StudyStats;
}

class StudySessionService {
  /**
   * Get all study sessions
   */
  async getStudySessions(): Promise<StudySession[]> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudySessionsResponse>('/study-sessions');
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get study sessions for a specific subject
   */
  async getStudySessionsBySubject(subject: string): Promise<StudySession[]> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudySessionsResponse>('/study-sessions', {
        params: { subject },
      });
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new study session (log completed session)
   */
  async createStudySession(data: CreateStudySessionRequest): Promise<StudySession> {
    try {
      console.log('📝 Creating study session with data:', data);
      const client = await getApiClient();
      const response = await client.post<StudySessionResponse>('/study-sessions', data);
      console.log('✅ Study session created:', response.data.data);
      return response.data.data;
    } catch (error: any) {
      console.error('❌ Failed to create study session:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });
      throw this.handleError(error);
    }
  }

  /**
   * Get study statistics
   */
  async getStudyStats(): Promise<StudyStats> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudyStatsResponse>('/study-stats');
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get study stats for a specific date range
   */
  async getStudyStatsByDateRange(startDate: string, endDate: string): Promise<StudyStats> {
    try {
      const client = await getApiClient();
      const response = await client.get<StudyStatsResponse>('/study-stats', {
        params: { start_date: startDate, end_date: endDate },
      });
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete a study session
   */
  async deleteStudySession(id: number): Promise<void> {
    try {
      const client = await getApiClient();
      await client.delete(`/study-sessions/${id}`);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Calculate duration in minutes from start and end times
   */
  calculateDuration(startTime: Date, endTime: Date): number {
    return Math.round((endTime.getTime() - startTime.getTime()) / (1000 * 60));
  }

  /**
   * Format minutes to readable duration
   */
  formatDuration(minutes: number): string {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
      return `${hours}h`;
    }
    return `${hours}h ${mins}m`;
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
      
      if (status === 404) {
        return new Error('Study session not found');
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

export default new StudySessionService();
