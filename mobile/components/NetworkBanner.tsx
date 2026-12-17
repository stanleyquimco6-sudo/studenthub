/**
 * Network Banner Component
 * Displays network connection status at the top of the screen
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  useColorScheme,
  ViewStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNetwork } from '../context/NetworkContext';
import { Colors, Spacing, FontSize } from '../constants';

interface NetworkBannerProps {
  style?: ViewStyle;
}

export const NetworkBanner: React.FC<NetworkBannerProps> = ({ style }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { isConnected, connectionType, isSlowConnection } = useNetwork();

  const [bannerAnimation] = useState(new Animated.Value(isConnected ? 0 : 1));
  const [previousConnectionState, setPreviousConnectionState] = useState(isConnected);

  useEffect(() => {
    if (isConnected === previousConnectionState) {
      return;
    }

    const toValue = isConnected ? 0 : 1;

    Animated.timing(bannerAnimation, {
      toValue,
      duration: 300,
      useNativeDriver: true,
    }).start();

    setPreviousConnectionState(isConnected);
  }, [isConnected, previousConnectionState, bannerAnimation]);

  const translateY = bannerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -100],
  });

  const styles = StyleSheet.create({
    container: {
      transform: [{ translateY }],
    },
    banner: {
      backgroundColor: isConnected
        ? isDark
          ? '#22C55E'
          : '#4CAF50'
        : isDark
        ? '#EF4444'
        : '#DC2626',
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: isDark
        ? isConnected
          ? '#16A34A'
          : '#DC2626'
        : isConnected
        ? '#45a049'
        : '#d32f2f',
    },
    content: {
      flex: 1,
      justifyContent: 'center',
    },
    text: {
      color: '#fff',
      fontSize: FontSize.sm,
      fontWeight: '600',
      marginBottom: Spacing.xs,
    },
    subText: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: FontSize.xs,
    },
    icon: {
      color: '#fff',
    },
  });

  if (isConnected && !isSlowConnection) {
    return null;
  }

  const getMessage = () => {
    if (!isConnected) {
      return {
        title: 'No Internet Connection',
        subtitle: 'Check your WiFi or mobile data',
        icon: 'wifi-off' as const,
      };
    }

    if (isSlowConnection) {
      return {
        title: 'Slow Connection',
        subtitle: `Connected via ${connectionType} (slow)`,
        icon: 'signal-cellular-alt' as const,
      };
    }

    return null;
  };

  const message = getMessage();

  if (!message) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, style]}>
      <View style={styles.banner}>
        <MaterialIcons name={message.icon} size={24} style={styles.icon} />
        <View style={styles.content}>
          <Text style={styles.text}>{message.title}</Text>
          <Text style={styles.subText}>{message.subtitle}</Text>
        </View>
      </View>
    </Animated.View>
  );
};
