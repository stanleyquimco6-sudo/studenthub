/**
 * Task Service
 * Handles all task-related API operations
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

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

export interface CreateTaskRequest {
  title: string;
  description?: string;
  due_date?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  due_date?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface TasksResponse {
  data: Task[];
}

export interface TaskResponse {
  data: Task;
}

class TaskService {
  /**
   * Get all tasks with optional filtering
   */
  async getTasks(
    filters?: {
      status?: 'pending' | 'in_progress' | 'completed';
      priority?: 'low' | 'medium' | 'high';
    }
  ): Promise<Task[]> {
    try {
      const client = await getApiClient();
      
      let url = '/tasks';
      const params = new URLSearchParams();
      
      if (filters?.status) {
        params.append('status', filters.status);
      }
      if (filters?.priority) {
        params.append('priority', filters.priority);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await client.get<TasksResponse>(url);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get a single task by ID
   */
  async getTask(id: number): Promise<Task> {
    try {
      const client = await getApiClient();
      const response = await client.get<TaskResponse>(`/tasks/${id}`);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new task
   */
  async createTask(data: CreateTaskRequest): Promise<Task> {
    try {
      const client = await getApiClient();
      const response = await client.post<TaskResponse>('/tasks', data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing task
   */
  async updateTask(id: number, data: UpdateTaskRequest): Promise<Task> {
    try {
      const client = await getApiClient();
      const response = await client.put<TaskResponse>(`/tasks/${id}`, data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete a task
   */
  async deleteTask(id: number): Promise<void> {
    try {
      const client = await getApiClient();
      await client.delete(`/tasks/${id}`);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get task statistics
   */
  async getTaskStats(): Promise<{
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
  }> {
    try {
      const tasks = await this.getTasks();
      return {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        pending: tasks.filter(t => t.status === 'pending').length,
        inProgress: tasks.filter(t => t.status === 'in_progress').length,
      };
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
        return new Error('Task not found');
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

export default new TaskService();
