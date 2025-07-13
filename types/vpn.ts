export interface ServerLocation {
  id: string;
  country: string;
  city: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  ping: number;
  load: number; // 0-100
  premium: boolean;
  region: 'Americas' | 'Europe' | 'Asia' | 'Oceania' | 'Africa';
}

export interface ConnectionStats {
  download: number; // Mbps
  upload: number; // Mbps
  ping: number; // ms
  dataUsed: number; // MB
  timeConnected: number; // seconds
  ip: string;
  protocol: 'UDP' | 'TCP' | 'WireGuard';
  encryption: string;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'disconnecting';

export type VpnProtocol = 'automatic' | 'udp' | 'tcp' | 'wireguard';

export interface VpnSettings {
  autoConnect: boolean;
  killSwitch: boolean;
  splitTunneling: boolean;
  protocol: VpnProtocol;
  dns: string;
  customDns: string;
  notifications: boolean;
  darkMode: boolean;
}