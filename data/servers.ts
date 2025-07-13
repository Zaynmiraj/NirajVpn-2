import { ServerLocation } from '../types/vpn';

export const servers: ServerLocation[] = [
  {
    id: 'us-nyc-01',
    country: 'United States',
    city: 'New York',
    countryCode: 'US',
    latitude: 40.7128,
    longitude: -74.0060,
    ping: 35,
    load: 65,
    premium: false,
    region: 'Americas'
  },
  {
    id: 'us-la-01',
    country: 'United States',
    city: 'Los Angeles',
    countryCode: 'US',
    latitude: 34.0522,
    longitude: -118.2437,
    ping: 45,
    load: 48,
    premium: false,
    region: 'Americas'
  },
  {
    id: 'ca-tor-01',
    country: 'Canada',
    city: 'Toronto',
    countryCode: 'CA',
    latitude: 43.6532,
    longitude: -79.3832,
    ping: 50,
    load: 35,
    premium: false,
    region: 'Americas'
  },
  {
    id: 'uk-lon-01',
    country: 'United Kingdom',
    city: 'London',
    countryCode: 'GB',
    latitude: 51.5074,
    longitude: -0.1278,
    ping: 85,
    load: 72,
    premium: false,
    region: 'Europe'
  },
  {
    id: 'de-fra-01',
    country: 'Germany',
    city: 'Frankfurt',
    countryCode: 'DE',
    latitude: 50.1109,
    longitude: 8.6821,
    ping: 90,
    load: 55,
    premium: false,
    region: 'Europe'
  },
  {
    id: 'fr-par-01',
    country: 'France',
    city: 'Paris',
    countryCode: 'FR',
    latitude: 48.8566,
    longitude: 2.3522,
    ping: 88,
    load: 42,
    premium: false,
    region: 'Europe'
  },
  {
    id: 'jp-tok-01',
    country: 'Japan',
    city: 'Tokyo',
    countryCode: 'JP',
    latitude: 35.6762,
    longitude: 139.6503,
    ping: 120,
    load: 38,
    premium: true,
    region: 'Asia'
  },
  {
    id: 'sg-sin-01',
    country: 'Singapore',
    city: 'Singapore',
    countryCode: 'SG',
    latitude: 1.3521,
    longitude: 103.8198,
    ping: 130,
    load: 40,
    premium: true,
    region: 'Asia'
  },
  {
    id: 'au-syd-01',
    country: 'Australia',
    city: 'Sydney',
    countryCode: 'AU',
    latitude: -33.8688,
    longitude: 151.2093,
    ping: 160,
    load: 25,
    premium: true,
    region: 'Oceania'
  },
  {
    id: 'br-sao-01',
    country: 'Brazil',
    city: 'São Paulo',
    countryCode: 'BR',
    latitude: -23.5505,
    longitude: -46.6333,
    ping: 140,
    load: 30,
    premium: true,
    region: 'Americas'
  },
  {
    id: 'za-jnb-01',
    country: 'South Africa',
    city: 'Johannesburg',
    countryCode: 'ZA',
    latitude: -26.2041,
    longitude: 28.0473,
    ping: 180,
    load: 20,
    premium: true,
    region: 'Africa'
  },
  {
    id: 'in-mum-01',
    country: 'India',
    city: 'Mumbai',
    countryCode: 'IN',
    latitude: 19.0760,
    longitude: 72.8777,
    ping: 150,
    load: 45,
    premium: true,
    region: 'Asia'
  }
];

export const getFastestServer = (): ServerLocation => {
  return servers.reduce((fastest, current) => 
    current.ping < fastest.ping ? current : fastest, servers[0]);
};

export const getServerById = (id: string): ServerLocation | undefined => {
  return servers.find(server => server.id === id);
};

export const getServersByRegion = (region: string): ServerLocation[] => {
  return servers.filter(server => server.region === region);
};

export const getAvailableRegions = (): string[] => {
  const regions = new Set<string>();
  servers.forEach(server => regions.add(server.region));
  return Array.from(regions);
};