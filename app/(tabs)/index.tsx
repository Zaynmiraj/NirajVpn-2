import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import StatusIndicator from '@/components/StatusIndicator';
import ConnectButton from '@/components/ConnectButton';
import ConnectionStats from '@/components/ConnectionStats';
import { useVpnConnection } from '@/hooks/useVpnConnection';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Shield, Server } from 'lucide-react-native';

export default function ConnectScreen() {
  const { status, selectedServer, connectionStats, connect, disconnect } = useVpnConnection();

  const handleConnectPress = () => {
    if (status === 'connected') {
      disconnect();
    } else if (status === 'disconnected') {
      connect();
    }
  };

  const serverName = selectedServer ? `${selectedServer.city}, ${selectedServer.country}` : 'Fastest Server';

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(0,0,0,0.8)', 'rgba(18,18,18,1)']}
        style={styles.gradient}
      />
      
      <View style={styles.header}>
        <Shield size={24} color={Colors.dark.text} />
        <Text style={styles.title}>NirajVPN</Text>
      </View>
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StatusIndicator status={status} serverName={serverName} />
        
        <View style={styles.serverInfoContainer}>
          {selectedServer && (
            <View style={styles.serverInfoContent}>
              <Server size={18} color={Colors.dark.blue[500]} />
              <Text style={styles.serverInfoText}>
                {selectedServer.city}, {selectedServer.country}
              </Text>
            </View>
          )}
        </View>
        
        <View style={styles.buttonContainer}>
          <ConnectButton
            status={status}
            onPress={handleConnectPress}
          />
        </View>
        
        <View style={styles.statsContainer}>
          <ConnectionStats stats={connectionStats} isConnected={status === 'connected'} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 250,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Platform.OS === 'web' ? 20 : 10,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Extra padding for tab bar
  },
  serverInfoContainer: {
    alignItems: 'center',
    marginTop: -8,
    marginBottom: 32,
  },
  serverInfoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  serverInfoText: {
    color: Colors.dark.text,
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginLeft: 8,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  statsContainer: {
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 16,
    padding: 16,
  },
});