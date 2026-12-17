/**
 * ApiScreenContainer Component
 * Reusable container for screens that fetch API data
 * Provides loading state, error handling, and retry functionality
 */

import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  useColorScheme,
  ViewStyle,
} from 'react-native';
import { Colors, Spacing } from '../constants';
import { LoadingIndicator } from './LoadingIndicator';
import { ErrorAlert } from './ErrorAlert';
import { ParsedError } from '../utils/errorHandler';

interface ApiScreenContainerProps {
  isLoading?: boolean;
  isRefreshing?: boolean;
  error?: ParsedError | null;
  onRetry?: () => void;
  onRefresh?: () => void;
  isRetryLoading?: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
  scrollable?: boolean;
  emptyStateContent?: React.ReactNode;
  isEmpty?: boolean;
  loadingLabel?: string;
}

export const ApiScreenContainer: React.FC<ApiScreenContainerProps> = ({
  isLoading = false,
  isRefreshing = false,
  error = null,
  onRetry,
  onRefresh,
  isRetryLoading = false,
  children,
  style,
  scrollable = true,
  emptyStateContent,
  isEmpty = false,
  loadingLabel = 'Loading...',
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    contentWrapper: {
      flex: 1,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    centerContent: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorAlertContainer: {
      marginHorizontal: -Spacing.lg,
    },
  });

  if (isLoading && !isRefreshing) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <LoadingIndicator fullScreen label={loadingLabel} />
      </View>
    );
  }

  const Content = () => (
    <View style={[styles.container, style]}>
      {error && (
        <ErrorAlert
          visible={!!error}
          message={error.userMessage}
          showRetry={error.isRetryable && !!onRetry}
          onRetry={onRetry}
          isRetryLoading={isRetryLoading}
          autoHideDuration={error.isRetryable ? undefined : 5000}
          style={styles.errorAlertContainer}
        />
      )}

      {isEmpty && emptyStateContent && <View>{emptyStateContent}</View>}

      {!error && !isEmpty && children}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
          ) : undefined
        }
      >
        <Content />
      </ScrollView>
    );
  }

  return <Content />;
};
