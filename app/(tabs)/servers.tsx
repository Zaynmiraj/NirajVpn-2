import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ServerList from '@/components/ServerList';
import LocationMap from '@/components/LocationMap';
import { servers, getServerById } from '@/data/servers';
import { useVpnConnection } from '@/hooks/useVpnConnection';
import Colors from '@/constants/Colors';
import { Globe } from 'lucide-react-native';

export default function ServersScreen() {
  const { selectedServer, setSelectedServer, connect, status } = useVpnConnection();
  const [activeServerSelection, setActiveServerSelection] = useState<string | null>(
    selectedServer?.id || null
  );

  const handleSelectServer = (serverId: string) => {
    const server = getServerById(serverId);
    if (server) {
      setActiveServerSelection(serverId);
      setSelectedServer(server);
      
      // If the user is already connected, reconnect to the new server
      if (status === 'connected') {
        // Implement reconnection logic here if needed
      }
    }
  };

  const handleConnectToSelected = () => {
    if (activeServerSelection) {
      connect(activeServerSelection);
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Globe size={24} color={Colors.dark.text} />
        <Text style={styles.title}>Server Locations</Text>
      </View>
      
      <View style={styles.content}>
        <LocationMap
          servers={servers}
          selectedServer={activeServerSelection ? getServerById(activeServerSelection) : null}
          onSelectServer={handleSelectServer}
        />
        
        <ServerList
          servers={servers}
          selectedServerId={activeServerSelection}
          onSelectServer={handleSelectServer}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 80, // Extra padding for tab bar
  },
});