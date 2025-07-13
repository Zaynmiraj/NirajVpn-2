import { useState, useEffect, useCallback } from 'react';
import { ConnectionStatus, ConnectionStats, ServerLocation } from '../types/vpn';
import { getServerById, getFastestServer } from '../data/servers';

const initialConnectionStats: ConnectionStats = {
  download: 0,
  upload: 0,
  ping: 0,
  dataUsed: 0,
  timeConnected: 0,
  ip: '0.0.0.0',
  protocol: 'UDP',
  encryption: 'AES-256-GCM',
};

export function useVpnConnection() {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedServer, setSelectedServer] = useState<ServerLocation | null>(null);
  const [connectionStats, setConnectionStats] = useState<ConnectionStats>(initialConnectionStats);
  const [connectionTimerId, setConnectionTimerId] = useState<NodeJS.Timeout | null>(null);

  // Simulate data usage increase
  useEffect(() => {
    let dataUsageTimer: NodeJS.Timeout;
    
    if (status === 'connected') {
      dataUsageTimer = setInterval(() => {
        setConnectionStats(prev => ({
          ...prev,
          dataUsed: prev.dataUsed + (Math.random() * 0.5), // Random data usage increase
          download: 20 + (Math.random() * 30), // Random download speed
          upload: 5 + (Math.random() * 15), // Random upload speed
        }));
      }, 3000);
    }
    
    return () => {
      if (dataUsageTimer) clearInterval(dataUsageTimer);
    };
  }, [status]);

  // Update timer
  useEffect(() => {
    if (status === 'connected') {
      const timer = setInterval(() => {
        setConnectionStats(prev => ({
          ...prev,
          timeConnected: prev.timeConnected + 1,
        }));
      }, 1000);
      
      setConnectionTimerId(timer);
    } else if (connectionTimerId) {
      clearInterval(connectionTimerId);
      setConnectionTimerId(null);
    }
    
    return () => {
      if (connectionTimerId) clearInterval(connectionTimerId);
    };
  }, [status]);

  const connect = useCallback((serverId?: string) => {
    if (status !== 'disconnected') return;
    
    const server = serverId
      ? getServerById(serverId)
      : getFastestServer();
      
    if (!server) return;
    
    setSelectedServer(server);
    setStatus('connecting');
    
    // Simulate connection delay
    setTimeout(() => {
      setStatus('connected');
      setConnectionStats({
        ...initialConnectionStats,
        ping: server.ping,
        ip: generateRandomIP(),
        protocol: 'UDP',
      });
    }, 2000);
  }, [status]);

  const disconnect = useCallback(() => {
    if (status !== 'connected') return;
    
    setStatus('disconnecting');
    
    // Simulate disconnection delay
    setTimeout(() => {
      setStatus('disconnected');
      setConnectionStats(initialConnectionStats);
    }, 1500);
  }, [status]);

  return {
    status,
    selectedServer,
    connectionStats,
    connect,
    disconnect,
    setSelectedServer,
  };
}

// Helper to generate random IP
function generateRandomIP(): string {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}