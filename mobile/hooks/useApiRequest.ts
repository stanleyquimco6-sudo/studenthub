/**
 * useApiRequest Hook
 * Handles API requests with built-in error handling, loading states, and retry logic
 * 
 * Features:
 * - Automatic error parsing
 * - Loading state management
 * - Retry functionality for GET requests
 * - User-friendly error messages
 * - Request state tracking
 * 
 * Usage:
 *   const { data, loading, error, retry } = useApiRequest(() => taskService.getTasks());
 */

import { useCallback, useState, useRef, useEffect } from 'react';
import { parseApiError, ParsedError, isRetryableError } from '../utils/errorHandler';
import { useNetwork } from '../context/NetworkContext';

interface UseApiRequestState<T> {
  data: T | null;
  loading: boolean;
  error: ParsedError | null;
  retry: () => Promise<void>;
  refresh: () => Promise<void>;
  retryCount: number;
  maxRetries: number;
}

interface UseApiRequestOptions {
  /**
   * Run request automatically on mount
   * @default true
   */
  autoRun?: boolean;

  /**
   * Maximum number of retry attempts
   * @default 3
   */
  maxRetries?: number;

  /**
   * Delay between retry attempts in milliseconds
   * @default 1000
   */
  retryDelay?: number;

  /**
   * Only allow retries for GET requests
   * @default true
   */
  onlyRetryGetRequests?: boolean;

  /**
   * Callback when data is successfully loaded
   */
  onSuccess?: (data: any) => void;

  /**
   * Callback when request fails
   */
  onError?: (error: ParsedError) => void;
}

/**
 * Hook for handling API requests with retry logic
 */
export function useApiRequest<T>(
  requestFn: () => Promise<T>,
  options: UseApiRequestOptions = {}
): UseApiRequestState<T> {
  const {
    autoRun = true,
    maxRetries = 3,
    retryDelay = 1000,
    onlyRetryGetRequests = true,
    onSuccess,
    onError,
  } = options;

  const { isConnected } = useNetwork();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const isMountedRef = useRef(true);
  const requestInProgressRef = useRef(false);

  /**
   * Execute the API request
   */
  const executeRequest = useCallback(async () => {
    // Prevent duplicate simultaneous requests
    if (requestInProgressRef.current) {
      console.warn('Request already in progress, skipping duplicate');
      return;
    }

    requestInProgressRef.current = true;

    if (!isMountedRef.current) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = await requestFn();

      if (!isMountedRef.current) {
        return;
      }

      setData(result);
      setError(null);
      setRetryCount(0);

      onSuccess?.(result);
    } catch (err: any) {
      if (!isMountedRef.current) {
        return;
      }

      const parsedError = parseApiError(err);
      setError(parsedError);

      onError?.(parsedError);

      // Log error for debugging
      console.error('API Request Error:', {
        type: parsedError.type,
        message: parsedError.message,
        statusCode: parsedError.statusCode,
      });
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
      requestInProgressRef.current = false;
    }
  }, [requestFn, onSuccess, onError]);

  /**
   * Retry the request with exponential backoff
   */
  const retry = useCallback(async () => {
    // Only retry if not connected, don't auto-retry
    if (!isConnected) {
      console.warn('Cannot retry: no network connection');
      return;
    }

    if (retryCount >= maxRetries) {
      console.warn('Max retries exceeded');
      return;
    }

    // Calculate delay with exponential backoff
    const delay = retryDelay * Math.pow(2, retryCount);

    console.log(`Retrying request (attempt ${retryCount + 1}/${maxRetries}) after ${delay}ms`);

    setRetryCount((prev) => prev + 1);

    // Wait before retrying
    await new Promise((resolve) => setTimeout(resolve, delay));

    await executeRequest();
  }, [executeRequest, retryCount, maxRetries, retryDelay, isConnected]);

  /**
   * Refresh the request (reset retry count)
   */
  const refresh = useCallback(async () => {
    setRetryCount(0);
    await executeRequest();
  }, [executeRequest]);

  /**
   * Auto-run on mount if enabled
   */
  useEffect(() => {
    if (autoRun) {
      executeRequest();
    }

    return () => {
      isMountedRef.current = false;
    };
  }, [autoRun, executeRequest]);

  return {
    data,
    loading,
    error,
    retry,
    refresh,
    retryCount,
    maxRetries,
  };
}

/**
 * Hook for handling paginated API requests
 */
export function useApiRequestPaginated<T>(
  requestFn: (page: number) => Promise<T[]>,
  initialPage: number = 1,
  options: UseApiRequestOptions = {}
): UseApiRequestState<T[]> & { page: number; nextPage: () => void; previousPage: () => void } {
  const [page, setPage] = useState(initialPage);
  const baseHook = useApiRequest(() => requestFn(page), options);

  const nextPage = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  const previousPage = useCallback(() => {
    setPage((prev) => Math.max(1, prev - 1));
  }, []);

  return {
    ...baseHook,
    page,
    nextPage,
    previousPage,
  };
}
