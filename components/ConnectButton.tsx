import React, { useEffect } from 'react';
import { StyleSheet, Pressable, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  interpolateColor,
} from 'react-native-reanimated';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Activity as ActivityIcon,
} from 'lucide-react-native';
import { ConnectionStatus } from '../types/vpn';
import Colors from '../constants/Colors';

interface ConnectButtonProps {
  status: ConnectionStatus;
  onPress: () => void;
  style?: ViewStyle;
}

export default function ConnectButton({ status, onPress, style }: ConnectButtonProps) {
  const progress = useSharedValue(0);
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (status === 'connecting' || status === 'disconnecting') {
      rotation.value = withRepeat(
        withTiming(1, { duration: 1000 }),
        -1,
        false
      );
    } else {
      rotation.value = 0;
    }

    progress.value = withTiming(
      status === 'disconnected' ? 0 :
      status === 'connecting' ? 0.5 :
      status === 'connected' ? 1 : 0.5,
      { duration: 500 }
    );
  }, [status]);

  const buttonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 0.5, 1],
      [Colors.dark.cardBackground, Colors.dark.blue[600], Colors.dark.green[500]]
    );

    const scale = 1 + progress.value * 0.05;

    return {
      backgroundColor,
      transform: [{ scale }],
    };
  });

  const rotationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${(rotation.value % 1) * 360}deg`,
        },
      ],
    };
  });

  const renderIcon = () => {
    switch (status) {
      case 'connected':
        return <ShieldCheck size={32} color={Colors.dark.text} />;
      case 'disconnected':
        return <Shield size={32} color={Colors.dark.text} />;
      case 'connecting':
      case 'disconnecting':
        return (
          <Animated.View style={rotationStyle}>
            <ActivityIcon size={32} color={Colors.dark.text} />
          </Animated.View>
        );
      default:
        return <ShieldAlert size={32} color={Colors.dark.text} />;
    }
  };

  return (
    <Pressable onPress={onPress} style={[styles.container, style]}>
      <Animated.View style={[styles.button, buttonStyle]}>
        {renderIcon()}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
});
