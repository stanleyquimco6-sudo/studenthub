/**
 * Note Service
 * Handles all note-related API operations
 */

import { getApiClient } from '../utils/api';
import { AxiosError } from 'axios';

export interface Note {
  id: number;
  user_id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface CreateNoteRequest {
  title: string;
  content: string;
}

export interface UpdateNoteRequest {
  title?: string;
  content?: string;
}

export interface NotesResponse {
  data: Note[];
}

export interface NoteResponse {
  data: Note;
}

class NoteService {
  /**
   * Get all notes
   */
  async getNotes(): Promise<Note[]> {
    try {
      const client = await getApiClient();
      const response = await client.get<NotesResponse>('/notes');
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get a single note by ID
   */
  async getNote(id: number): Promise<Note> {
    try {
      const client = await getApiClient();
      const response = await client.get<NoteResponse>(`/notes/${id}`);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new note
   */
  async createNote(data: CreateNoteRequest): Promise<Note> {
    try {
      const client = await getApiClient();
      const response = await client.post<NoteResponse>('/notes', data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing note
   */
  async updateNote(id: number, data: UpdateNoteRequest): Promise<Note> {
    try {
      const client = await getApiClient();
      const response = await client.put<NoteResponse>(`/notes/${id}`, data);
      return response.data.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete a note
   */
  async deleteNote(id: number): Promise<void> {
    try {
      const client = await getApiClient();
      await client.delete(`/notes/${id}`);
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
        return new Error('Note not found');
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

export default new NoteService();
