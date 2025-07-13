import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Server, ArrowDown, ArrowUp, Clock, Database } from 'lucide-react-native';
import { ConnectionStats as ConnectionStatsType } from '../types/vpn';
import Colors from '../constants/Colors';
import { formatDuration } from '../utils/timeFormatter';

interface ConnectionStatsProps {
  stats: ConnectionStatsType;
  isConnected: boolean;
}

export default function ConnectionStats({ stats, isConnected }: ConnectionStatsProps) {
  if (!isConnected) {
    return (
      <View style={styles.container}>
        <Text style={styles.notConnectedText}>Not connected</Text>
        <Text style={styles.subText}>Connect to view statistics</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.statRow}>
        <View style={styles.statItem}>
          <View style={styles.iconContainer}>
            <ArrowDown size={18} color={Colors.dark.green[400]} />
          </View>
          <View>
            <Text style={styles.statValue}>{stats.download.toFixed(1)} Mbps</Text>
            <Text style={styles.statLabel}>Download</Text>
          </View>
        </View>
        
        <View style={styles.statItem}>
          <View style={styles.iconContainer}>
            <ArrowUp size={18} color={Colors.dark.blue[400]} />
          </View>
          <View>
            <Text style={styles.statValue}>{stats.upload.toFixed(1)} Mbps</Text>
            <Text style={styles.statLabel}>Upload</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.statRow}>
        <View style={styles.statItem}>
          <View style={styles.iconContainer}>
            <Server size={18} color={Colors.dark.blue[400]} />
          </View>
          <View>
            <Text style={styles.statValue}>{stats.ping} ms</Text>
            <Text style={styles.statLabel}>Ping</Text>
          </View>
        </View>
        
        <View style={styles.statItem}>
          <View style={styles.iconContainer}>
            <Database size={18} color={Colors.dark.blue[400]} />
          </View>
          <View>
            <Text style={styles.statValue}>{stats.dataUsed.toFixed(2)} MB</Text>
            <Text style={styles.statLabel}>Data Used</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.timeRow}>
        <Clock size={16} color={Colors.dark.gray[500]} />
        <Text style={styles.timeText}>
          {formatDuration(stats.timeConnected)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.dark.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statValue: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: '600',
  },
  statLabel: {
    color: Colors.dark.gray[500],
    fontSize: 12,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  timeText: {
    color: Colors.dark.gray[500],
    fontSize: 14,
    marginLeft: 6,
  },
  notConnectedText: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  subText: {
    color: Colors.dark.gray[500],
    fontSize: 14,
    textAlign: 'center',
  },
});