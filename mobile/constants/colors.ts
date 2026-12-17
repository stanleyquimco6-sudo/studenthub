/**
 * Design System - Colors
 * Centralized color palette for StudentHub application
 * Blue and white professional theme
 */

export const Colors = {
  // Primary brand colors
  primary: '#2563EB',           // Main blue
  primaryDark: '#1E40AF',       // Darker blue for interactions
  primaryLight: '#EFF6FF',      // Very light blue background

  // Secondary colors
  secondary: '#64748B',         // Secondary text
  success: '#16A34A',           // Green for success
  warning: '#F59E0B',           // Amber for warnings
  danger: '#DC2626',            // Red for errors/delete

  // Neutral colors
  white: '#FFFFFF',
  background: '#F8FAFC',        // Light background
  surface: '#FFFFFF',           // Surface/card background
  card: '#FFFFFF',              // Card background (alias for surface)
  text: '#1E293B',              // Main text color
  textSecondary: '#64748B',     // Secondary text
  border: '#E2E8F0',            // Border color
  divider: '#E2E8F0',           // Divider/separator color

  // Grayscale
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',

  // Dark mode variants
  dark: {
    background: '#1a1a1a',
    surface: '#2a2a2a',
    card: '#2a2a2a',
    text: '#ffffff',
    textSecondary: '#aaa',
    border: '#444',
    divider: '#444',
    error: '#EF4444',
    success: '#22C55E',
  },

  // Semantic colors for specific use cases
  info: '#3B82F6',              // Information
  pending: '#F59E0B',           // Pending state
  completed: '#16A34A',         // Completed state
  inProgress: '#3B82F6',        // In progress state
  error: '#DC2626',             // Alias for danger

  // Dashboard card colors
  taskCard: '#FF6B6B',          // Task card accent
  gradeCard: '#4ECDC4',         // Grade card accent
  noteCard: '#FFE66D',          // Note card accent
  studyCard: '#95E1D3',         // Study plan card accent
};

// Shortcuts for common usage
export const Palette = {
  primary: Colors.primary,
  error: Colors.danger,
  success: Colors.success,
  warning: Colors.warning,
};

// Alias for error color
export const ErrorColor = Colors.danger;
