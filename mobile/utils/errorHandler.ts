/**
 * Error Handler Utility
 * Centralized error handling and user-friendly error message generation
 */

import { AxiosError } from 'axios';

export enum ErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT = 'TIMEOUT',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
  RENDER_WAKING_UP = 'RENDER_WAKING_UP',
}

export interface ParsedError {
  type: ErrorType;
  message: string;
  userMessage: string;
  statusCode?: number;
  details?: any;
  isRetryable: boolean;
}

/**
 * Parse Axios error into a standardized format
 */
export function parseApiError(error: any): ParsedError {
  const axiosError = error as AxiosError<any>;

  // Network error (no connection)
  if (!axiosError.response && axiosError.request) {
    // Check if it's likely a Render cold start
    if (axiosError.code === 'ECONNABORTED' || axiosError.message?.includes('timeout')) {
      return {
        type: ErrorType.TIMEOUT,
        message: 'Request timeout',
        userMessage: 'Connecting to StudentHub server... This may take a moment.',
        statusCode: undefined,
        isRetryable: true,
      };
    }

    return {
      type: ErrorType.NETWORK_ERROR,
      message: 'Network request failed',
      userMessage: 'Please check your internet connection.',
      statusCode: undefined,
      isRetryable: true,
    };
  }

  // Server error responses
  if (axiosError.response) {
    const status = axiosError.response.status;
    const data = axiosError.response.data;

    // Validation errors (422)
    if (status === 422) {
      let errorMessage = 'Please check your input.';
      const errors: any = {};

      if (data.errors && typeof data.errors === 'object') {
        const errorMessages = Object.entries(data.errors)
          .map(([field, messages]: [string, any]) => {
            if (Array.isArray(messages)) {
              errors[field] = messages[0];
              return messages[0];
            }
            errors[field] = messages;
            return messages;
          })
          .filter(Boolean);

        if (errorMessages.length > 0) {
          errorMessage = errorMessages[0];
        }
      }

      return {
        type: ErrorType.VALIDATION_ERROR,
        message: data.message || 'Validation failed',
        userMessage: errorMessage,
        statusCode: status,
        details: errors,
        isRetryable: false,
      };
    }

    // Unauthorized (401)
    if (status === 401) {
      return {
        type: ErrorType.UNAUTHORIZED,
        message: 'Unauthorized',
        userMessage: 'Your session has expired. Please log in again.',
        statusCode: status,
        isRetryable: false,
      };
    }

    // Forbidden (403)
    if (status === 403) {
      return {
        type: ErrorType.FORBIDDEN,
        message: 'Forbidden',
        userMessage: 'You do not have permission to perform this action.',
        statusCode: status,
        isRetryable: false,
      };
    }

    // Not found (404)
    if (status === 404) {
      return {
        type: ErrorType.NOT_FOUND,
        message: 'Not found',
        userMessage: 'The requested resource was not found.',
        statusCode: status,
        isRetryable: false,
      };
    }

    // Server errors (5xx)
    if (status >= 500) {
      // Check if it's a Render cold start (usually 502/503)
      if (status === 502 || status === 503) {
        return {
          type: ErrorType.RENDER_WAKING_UP,
          message: 'Server unavailable',
          userMessage: 'StudentHub server is waking up. Please try again in a moment.',
          statusCode: status,
          isRetryable: true,
        };
      }

      return {
        type: ErrorType.SERVER_ERROR,
        message: `Server error: ${status}`,
        userMessage: 'The server encountered an error. Please try again later.',
        statusCode: status,
        isRetryable: true,
      };
    }

    // Generic error response
    if (data.message) {
      return {
        type: ErrorType.UNKNOWN_ERROR,
        message: data.message,
        userMessage: data.message,
        statusCode: status,
        isRetryable: status >= 500,
      };
    }

    return {
      type: ErrorType.UNKNOWN_ERROR,
      message: `HTTP Error ${status}`,
      userMessage: 'An error occurred. Please try again.',
      statusCode: status,
      isRetryable: status >= 500,
    };
  }

  // Unknown error
  return {
    type: ErrorType.UNKNOWN_ERROR,
    message: error.message || 'Unknown error',
    userMessage: 'An unexpected error occurred. Please try again.',
    isRetryable: false,
  };
}

/**
 * Check if an error is retryable
 */
export function isRetryableError(error: any): boolean {
  const parsed = parseApiError(error);
  return parsed.isRetryable;
}

/**
 * Get user-friendly error message
 */
export function getUserFriendlyErrorMessage(error: any): string {
  const parsed = parseApiError(error);
  return parsed.userMessage;
}

/**
 * Check if error is due to Render cold start
 */
export function isRenderColdStart(error: any): boolean {
  const parsed = parseApiError(error);
  return parsed.type === ErrorType.RENDER_WAKING_UP;
}

/**
 * Check if error is auth-related
 */
export function isAuthError(error: any): boolean {
  const parsed = parseApiError(error);
  return parsed.type === ErrorType.UNAUTHORIZED || parsed.type === ErrorType.FORBIDDEN;
}
