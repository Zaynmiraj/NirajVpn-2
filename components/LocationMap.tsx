import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { ServerLocation } from '../types/vpn';
import Colors from '../constants/Colors';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';

interface LocationMapProps {
  servers: ServerLocation[];
  selectedServer: ServerLocation | null;
  onSelectServer: (serverId: string) => void;
}

export default function LocationMap({ servers, selectedServer, onSelectServer }: LocationMapProps) {
  const [mapSize, setMapSize] = useState({ width: 0, height: 0 });
  const pulseAnim = useSharedValue(1);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1.6, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnim.value }],
    };
  });

  const positionDot = (server: ServerLocation) => {
    if (mapSize.width === 0 || mapSize.height === 0) return { top: 0, left: 0 };
    const x = ((server.longitude + 180) / 360) * mapSize.width;
    const y = ((90 - server.latitude) / 180) * mapSize.height;
    return {
      top: y - 8,
      left: x - 8,
    };
  };

  return (
    <View style={styles.container}>
      <View
        style={styles.mapContainer}
        onLayout={(e) => {
          setMapSize({
            width: e.nativeEvent.layout.width,
            height: e.nativeEvent.layout.height,
          });
        }}
      >
        <Image
          source={{ uri: 'https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg' }}
          style={styles.mapImage}
          resizeMode="cover"
        />

        {servers.map((server) => {
          const isSelected = selectedServer?.id === server.id;
          return (
            <View
              key={server.id}
              style={[
                styles.serverDotContainer,
                positionDot(server),
              ]}
            >
              {isSelected && (
                <Animated.View
                  style={[
                    styles.pulseEffect,
                    animatedPulseStyle,
                  ]}
                  pointerEvents="none"
                />
              )}
              <Pressable
                onPress={() => onSelectServer(server.id)}
                style={[
                  styles.serverDot,
                  isSelected && styles.selectedServerDot,
                  server.premium && styles.premiumServerDot,
                ]}
              />
            </View>
          );
        })}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.regularDot]} />
          <Text style={styles.legendText}>Regular Server</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.premiumDot]} />
          <Text style={styles.legendText}>Premium Server</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
    marginBottom: 16,
  },
  mapContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.dark.cardBackground,
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  serverDotContainer: {
    position: 'absolute',
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serverDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.dark.blue[500],
    borderWidth: 2,
    borderColor: Colors.dark.blue[800],
    zIndex: 2,
  },
  selectedServerDot: {
    borderColor: Colors.dark.text,
  },
  premiumServerDot: {
    backgroundColor: Colors.dark.warning,
    borderColor: 'rgba(255, 214, 10, 0.5)',
  },
  pulseEffect: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    zIndex: 1,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  regularDot: {
    backgroundColor: Colors.dark.blue[500],
  },
  premiumDot: {
    backgroundColor: Colors.dark.warning,
  },
  legendText: {
    color: Colors.dark.gray[500],
    fontSize: 12,
  },
});
