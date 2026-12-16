/**
 * Note Service
 * Handles all note-related API operations
 */

import { getApiClient } from '../utils/api';
import { Note } from '../types';
import { AxiosError } from 'axios';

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
      console.log('📝 Fetching all notes');
      const client = await getApiClient();
      const response = await client.get<NotesResponse>('/notes');
      
      console.log(`✅ Fetched ${response.data.data.length} notes`);
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to fetch notes:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Get a single note by ID
   */
  async getNote(id: number): Promise<Note> {
    try {
      console.log(`📝 Fetching note ${id}`);
      const client = await getApiClient();
      const response = await client.get<NoteResponse>(`/notes/${id}`);
      
      console.log(`✅ Note ${id} fetched successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to fetch note ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Create a new note
   */
  async createNote(data: CreateNoteRequest): Promise<Note> {
    try {
      console.log('✍️ Creating new note:', data.title);
      const client = await getApiClient();
      const response = await client.post<NoteResponse>('/notes', data);
      
      console.log('✅ Note created successfully');
      return response.data.data;
    } catch (error) {
      console.error('❌ Failed to create note:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Update an existing note
   */
  async updateNote(id: number, data: UpdateNoteRequest): Promise<Note> {
    try {
      console.log(`📝 Updating note ${id}`);
      const client = await getApiClient();
      const response = await client.put<NoteResponse>(`/notes/${id}`, data);
      
      console.log(`✅ Note ${id} updated successfully`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ Failed to update note ${id}:`, error);
      throw this.handleError(error);
    }
  }

  /**
   * Delete a note
   */
  async deleteNote(id: number): Promise<void> {
    try {
      console.log(`🗑️ Deleting note ${id}`);
      const client = await getApiClient();
      await client.delete(`/notes/${id}`);
      
      console.log(`✅ Note ${id} deleted successfully`);
    } catch (error) {
      console.error(`❌ Failed to delete note ${id}:`, error);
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
