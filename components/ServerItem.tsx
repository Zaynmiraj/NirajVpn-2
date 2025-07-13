import React from 'react';
import { View, Text, StyleSheet, Pressable, ViewStyle } from 'react-native';
import { ServerLocation } from '../types/vpn';
import { Globe, Signal, Crown } from 'lucide-react-native';
import Colors from '../constants/Colors';

interface ServerItemProps {
  server: ServerLocation;
  isSelected: boolean;
  onSelect: (serverId: string) => void;
  style?: ViewStyle;
}

export default function ServerItem({ server, isSelected, onSelect, style }: ServerItemProps) {
  const renderLoadIndicator = () => {
    let color;
    if (server.load < 30) {
      color = Colors.dark.green[500];
    } else if (server.load < 70) {
      color = Colors.dark.warning;
    } else {
      color = Colors.dark.error;
    }

    return (
      <View style={styles.loadContainer}>
        <Signal size={16} color={color} />
        <Text style={[styles.loadText, { color }]}>{server.load}%</Text>
      </View>
    );
  };

  return (
    <Pressable
      style={[
        styles.container, 
        isSelected && styles.selectedContainer,
        style
      ]}
      onPress={() => onSelect(server.id)}
    >
      <View style={styles.leftContent}>
        <View style={styles.flagContainer}>
          <Text style={styles.flagEmoji}>{getFlagEmoji(server.countryCode)}</Text>
        </View>
        <View style={styles.locationInfo}>
          <View style={styles.titleRow}>
            <Text style={styles.locationName}>{server.city}</Text>
            {server.premium && (
              <View style={styles.premiumBadge}>
                <Crown size={12} color={Colors.dark.warning} />
                <Text style={styles.premiumText}>Premium</Text>
              </View>
            )}
          </View>
          <Text style={styles.countryName}>{server.country}</Text>
        </View>
      </View>
      
      <View style={styles.rightContent}>
        {renderLoadIndicator()}
        <Text style={styles.pingText}>{server.ping} ms</Text>
      </View>
    </Pressable>
  );
}

// Helper function to get flag emoji from country code
function getFlagEmoji(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 12,
    marginBottom: 8,
  },
  selectedContainer: {
    borderColor: Colors.dark.tint,
    borderWidth: 1,
    backgroundColor: Colors.dark.blue[900],
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.dark.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  flagEmoji: {
    fontSize: 18,
  },
  locationInfo: {
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationName: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  countryName: {
    color: Colors.dark.gray[500],
    fontSize: 14,
  },
  rightContent: {
    alignItems: 'flex-end',
  },
  loadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  loadText: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  pingText: {
    color: Colors.dark.gray[500],
    fontSize: 12,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 214, 10, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  premiumText: {
    color: Colors.dark.warning,
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
});