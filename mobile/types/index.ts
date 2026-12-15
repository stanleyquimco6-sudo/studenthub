// Type definitions for StudentHub
// Used by all members - coordinate changes with Member 5

/**
 * Task model for task management (API format)
 */
export interface Task {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  created_at: string;
  updated_at: string;
}

/**
 * Grade model for grade tracking (API format)
 */
export interface Grade {
  id: number;
  user_id: number;
  subject: string;
  grade: string;
  remarks: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Note model for note-taking (API format)
 */
export interface Note {
  id: number;
  user_id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

/**
 * Study Plan model
 */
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

/**
 * Group member model for profile management
 */
export interface GroupMember {
  id: number;
  name: string;
  role: string;
}

/**
 * User profile model
 */
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

/**
 * Dashboard statistics (API format)
 */
export interface DashboardStats {
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  in_progress_tasks: number;
  total_notes: number;
  total_study_plans: number;
  total_grades: number;
  upcoming_studies?: Array<{
    id: number;
    subject: string;
    study_date: string;
    start_time: string;
    end_time: string;
  }>;
}
