/**
 * Services Barrel Export
 * Central point for importing all services
 */

export { default as authService } from './authService';
export { default as taskService } from './taskService';
export { default as noteService } from './noteService';
export { default as studyPlanService } from './studyPlanService';
export { default as gradeService } from './gradeService';
export { default as dashboardService } from './dashboardService';
export { getApiClient } from '../utils/api';

export * from './authService';
export * from './taskService';
export * from './noteService';
export * from './studyPlanService';
export * from './gradeService';
export * from './dashboardService';
