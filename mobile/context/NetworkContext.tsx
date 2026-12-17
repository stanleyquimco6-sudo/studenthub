/**
 * Network Connectivity Context
 * Provides global network state and handles internet connectivity detection
 * 
 * Features:
 * - Real-time internet connection monitoring
 * - Network status state management
 * - Connection type detection (WiFi, cellular, etc.)
 * - Automatic retry capability
 * 
 * Usage:
 *   const { isConnected, connectionType, isSlowConnection } = useNetwork();
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

export interface NetworkContextType {
  isConnected: boolean;
  connectionType: string;
  isSlowConnection: boolean;
  isCheckingConnection: boolean;
  checkConnection: () => Promise<boolean>;
  connectionStrength: number;
}

const NetworkContext = createContext<NetworkContextType | undefined>(undefined);

export interface NetworkProviderProps {
  children: React.ReactNode;
}

export function NetworkProvider({ children }: NetworkProviderProps) {
  const [state, setState] = useState<{
    isConnected: boolean;
    connectionType: string;
    isSlowConnection: boolean;
    isCheckingConnection: boolean;
    connectionStrength: number;
  }>({
    isConnected: true,
    connectionType: 'unknown',
    isSlowConnection: false,
    isCheckingConnection: false,
    connectionStrength: 0,
  });

  /**
   * Determine if connection is slow based on connection type
   */
  const isSlowConnection = useCallback((state: NetInfoState): boolean => {
    if (!state.isConnected) return false;
    
    // Check if using 2G or 3G connection (slow networks)
    if (state.type === 'cellular') {
      // On Android and iOS, we can check for specific cellular generations
      // For this implementation, we'll assume all cellular connections might be slower than WiFi
      return false; // Set to true if you want to treat cellular as slow
    }
    
    return false;
  }, []);

  /**
   * Handle network state changes
   */
  const handleNetworkStateChange = useCallback((netInfoState: NetInfoState) => {
    const connectionType =
      netInfoState.type === 'wifi'
        ? 'WiFi'
        : netInfoState.type === 'cellular'
        ? 'Cellular'
        : netInfoState.type === 'none'
        ? 'Offline'
        : netInfoState.type?.toUpperCase() || 'Unknown';

    setState((prevState) => ({
      ...prevState,
      isConnected: netInfoState.isConnected ?? false,
      connectionType,
      isSlowConnection: isSlowConnection(netInfoState),
      connectionStrength: netInfoState.isConnected ? 100 : 0,
    }));

    if (netInfoState.isConnected) {
      console.log(`📡 Connected to ${connectionType}`);
    } else {
      console.log('📡 Network disconnected');
    }
  }, [isSlowConnection]);

  /**
   * Manual connection check (useful for retry logic)
   */
  const checkConnection = useCallback(async (): Promise<boolean> => {
    setState((prevState) => ({ ...prevState, isCheckingConnection: true }));
    
    try {
      const state = await NetInfo.fetch();
      handleNetworkStateChange(state);
      return state.isConnected ?? false;
    } catch (error) {
      console.error('Error checking connection:', error);
      return false;
    } finally {
      setState((prevState) => ({ ...prevState, isCheckingConnection: false }));
    }
  }, [handleNetworkStateChange]);

  /**
   * Setup network listener on mount
   */
  useEffect(() => {
    // Check initial connection state
    const checkInitialState = async () => {
      try {
        const netInfoState = await NetInfo.fetch();
        handleNetworkStateChange(netInfoState);
      } catch (error) {
        console.error('Error fetching initial network state:', error);
      }
    };

    checkInitialState();

    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state) => {
      handleNetworkStateChange(state);
    });

    return () => {
      unsubscribe();
    };
  }, [handleNetworkStateChange]);

  const value: NetworkContextType = {
    isConnected: state.isConnected,
    connectionType: state.connectionType,
    isSlowConnection: state.isSlowConnection,
    isCheckingConnection: state.isCheckingConnection,
    checkConnection,
    connectionStrength: state.connectionStrength,
  };

  return <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>;
}

/**
 * Hook to use network context
 * Throws error if used outside NetworkProvider
 */
export function useNetwork(): NetworkContextType {
  const context = useContext(NetworkContext);
  if (context === undefined) {
    throw new Error('useNetwork must be used within a NetworkProvider');
  }
  return context;
}
