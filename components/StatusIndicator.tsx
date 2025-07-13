import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence, interpolateColor } from 'react-native-reanimated';
import { ConnectionStatus } from '../types/vpn';
import Colors from '../constants/Colors';
import Layout from '../constants/Layout';

interface StatusIndicatorProps {
  status: ConnectionStatus;
  serverName?: string;
}

export default function StatusIndicator({ status, serverName }: StatusIndicatorProps) {
  const pulseAnim = useSharedValue(1);
  const colorAnim = useSharedValue(0);

  useEffect(() => {
    if (status === 'connecting') {
      // Pulse animation for connecting
      pulseAnim.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 800 }),
          withTiming(1, { duration: 800 })
        ),
        -1,
        true
      );
      colorAnim.value = withTiming(0.5, { duration: 500 });
    } else if (status === 'connected') {
      // Stop pulse and set to connected state
      pulseAnim.value = withTiming(1);
      colorAnim.value = withTiming(1, { duration: 500 });
    } else if (status === 'disconnecting') {
      // Different pulse for disconnecting
      pulseAnim.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 400 }),
          withTiming(1, { duration: 400 })
        ),
        -1,
        true
      );
      colorAnim.value = withTiming(0.5, { duration: 500 });
    } else {
      // Disconnected state
      pulseAnim.value = withTiming(1);
      colorAnim.value = withTiming(0, { duration: 500 });
    }
  }, [status, pulseAnim, colorAnim]);

  const innerCircleStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      colorAnim.value,
      [0, 0.5, 1],
      [Colors.dark.gray[700], Colors.dark.blue[600], Colors.dark.green[500]]
    );

    return {
      backgroundColor,
      transform: [{ scale: pulseAnim.value }],
    };
  });

  const outerCircleStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      colorAnim.value,
      [0, 0.5, 1],
      ['rgba(115, 115, 115, 0.2)', 'rgba(59, 130, 246, 0.2)', 'rgba(34, 197, 94, 0.2)']
    );

    return {
      backgroundColor,
      transform: [{ scale: pulseAnim.value }],
    };
  });

  const getStatusText = () => {
    switch (status) {
      case 'connected':
        return `Connected to ${serverName || 'VPN'}`;
      case 'connecting':
        return 'Connecting...';
      case 'disconnecting':
        return 'Disconnecting...';
      case 'disconnected':
      default:
        return 'Not Protected';
    }
  };

  const getStatusDescription = () => {
    switch (status) {
      case 'connected':
        return 'Your connection is secure';
      case 'connecting':
        return 'Establishing secure connection';
      case 'disconnecting':
        return 'Closing secure connection';
      case 'disconnected':
      default:
        return 'Your traffic is not encrypted';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusContainer}>
        <Animated.View style={[styles.outerCircle, outerCircleStyle]} />
        <Animated.View style={[styles.innerCircle, innerCircleStyle]} />
      </View>
      <Text style={styles.statusText}>{getStatusText()}</Text>
      <Text style={styles.statusDescription}>{getStatusDescription()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  outerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(115, 115, 115, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
  },
  innerCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.dark.gray[700],
  },
  statusText: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  statusDescription: {
    color: Colors.dark.gray[500],
    fontSize: 14,
  },
});