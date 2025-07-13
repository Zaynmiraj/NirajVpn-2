import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { ServerLocation } from '../types/vpn';
import ServerItem from './ServerItem';
import Colors from '../constants/Colors';
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react-native';
import Layout from '../constants/Layout';

interface ServerListProps {
  servers: ServerLocation[];
  selectedServerId: string | null;
  onSelectServer: (serverId: string) => void;
}

export default function ServerList({ servers, selectedServerId, onSelectServer }: ServerListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'ping' | 'load' | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Get unique regions from servers
  const regions = [...new Set(servers.map(server => server.region))];

  // Filter and sort servers
  const filteredServers = servers.filter(server => {
    // Apply search filter
    const matchesSearch = searchQuery === '' || 
      server.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      server.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Apply region filter
    const matchesRegion = regionFilter === null || server.region === regionFilter;
    
    return matchesSearch && matchesRegion;
  }).sort((a, b) => {
    if (sortBy === 'ping') {
      return sortOrder === 'asc' ? a.ping - b.ping : b.ping - a.ping;
    } else if (sortBy === 'load') {
      return sortOrder === 'asc' ? a.load - b.load : b.load - a.load;
    }
    return 0;
  });

  const toggleSort = (newSortBy: 'ping' | 'load') => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={18} color={Colors.dark.gray[500]} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search locations..."
            placeholderTextColor={Colors.dark.gray[500]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <Pressable onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <X size={16} color={Colors.dark.gray[500]} />
            </Pressable>
          )}
        </View>
        <Pressable
          style={styles.filterButton}
          onPress={() => setFilterVisible(!filterVisible)}
        >
          {filterVisible ? 
            <ChevronUp size={20} color={Colors.dark.text} /> : 
            <ChevronDown size={20} color={Colors.dark.text} />
          }
        </Pressable>
      </View>

      {filterVisible && (
        <View style={styles.filtersContainer}>
          <Text style={styles.filtersTitle}>Regions:</Text>
          <View style={styles.regionFilters}>
            <Pressable
              style={[
                styles.regionChip,
                regionFilter === null && styles.activeRegionChip
              ]}
              onPress={() => setRegionFilter(null)}
            >
              <Text
                style={[
                  styles.regionChipText,
                  regionFilter === null && styles.activeRegionChipText
                ]}
              >
                All
              </Text>
            </Pressable>
            {regions.map(region => (
              <Pressable
                key={region}
                style={[
                  styles.regionChip,
                  regionFilter === region && styles.activeRegionChip
                ]}
                onPress={() => setRegionFilter(region)}
              >
                <Text
                  style={[
                    styles.regionChipText,
                    regionFilter === region && styles.activeRegionChipText
                  ]}
                >
                  {region}
                </Text>
              </Pressable>
            ))}
          </View>
          
          <Text style={styles.filtersTitle}>Sort by:</Text>
          <View style={styles.sortOptions}>
            <Pressable
              style={[
                styles.sortOption,
                sortBy === 'ping' && styles.activeSortOption
              ]}
              onPress={() => toggleSort('ping')}
            >
              <Text
                style={[
                  styles.sortOptionText,
                  sortBy === 'ping' && styles.activeSortOptionText
                ]}
              >
                Ping {sortBy === 'ping' && (sortOrder === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.sortOption,
                sortBy === 'load' && styles.activeSortOption
              ]}
              onPress={() => toggleSort('load')}
            >
              <Text
                style={[
                  styles.sortOptionText,
                  sortBy === 'load' && styles.activeSortOptionText
                ]}
              >
                Load {sortBy === 'load' && (sortOrder === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {filteredServers.length > 0 ? (
        <ScrollView
          style={styles.serversList}
          showsVerticalScrollIndicator={false}
        >
          {filteredServers.map(server => (
            <ServerItem
              key={server.id}
              server={server}
              isSelected={selectedServerId === server.id}
              onSelect={onSelectServer}
              style={styles.serverItem}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>No servers match your search</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: Colors.dark.text,
    fontSize: 16,
    height: '100%',
  },
  clearButton: {
    padding: 6,
  },
  filterButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 10,
    marginLeft: 8,
  },
  filtersContainer: {
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  filtersTitle: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  regionFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  regionChip: {
    backgroundColor: Colors.dark.background,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  activeRegionChip: {
    backgroundColor: Colors.dark.blue[700],
  },
  regionChipText: {
    color: Colors.dark.gray[400],
    fontSize: 14,
  },
  activeRegionChipText: {
    color: Colors.dark.text,
    fontWeight: '500',
  },
  sortOptions: {
    flexDirection: 'row',
  },
  sortOption: {
    backgroundColor: Colors.dark.background,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  activeSortOption: {
    backgroundColor: Colors.dark.blue[700],
  },
  sortOptionText: {
    color: Colors.dark.gray[400],
    fontSize: 14,
  },
  activeSortOptionText: {
    color: Colors.dark.text,
    fontWeight: '500',
  },
  serversList: {
    flex: 1,
  },
  serverItem: {
    marginBottom: 8,
  },
  noResultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  noResultsText: {
    color: Colors.dark.gray[500],
    fontSize: 16,
  },
});