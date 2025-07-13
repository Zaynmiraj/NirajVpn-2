import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Platform, Pressable, Linking, Modal } from 'react-native';
import SettingsItem from '@/components/SettingsItem';
import Colors from '@/constants/Colors';
import { Settings, Shield, Globe, Server, Lock, Database, Zap, Info, ExternalLink } from 'lucide-react-native';
import { VpnSettings, VpnProtocol } from '@/types/vpn';
import ProtocolSelector from '@/components/ProtocolSelector';
import DnsSelector from '@/components/DnsSelector';
import PrivacyPolicy from '@/components/PrivacyPolicy';
import TermsOfService from '@/components/TermsOfService';

export default function SettingsScreen() {
  const [settings, setSettings] = useState<VpnSettings>({
    autoConnect: false,
    killSwitch: true,
    splitTunneling: false,
    protocol: 'automatic',
    dns: 'automatic',
    customDns: '',
    notifications: true,
    darkMode: true,
  });

  const [showProtocolModal, setShowProtocolModal] = useState(false);
  const [showDnsModal, setShowDnsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const handleToggleSetting = (key: keyof VpnSettings, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleProtocolChange = (protocol: VpnProtocol) => {
    setSettings(prev => ({
      ...prev,
      protocol,
    }));
    setShowProtocolModal(false);
  };

  const handleDnsChange = (dns: string, customDns?: string) => {
    setSettings(prev => ({
      ...prev,
      dns,
      customDns: customDns || prev.customDns,
    }));
    setShowDnsModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Settings size={24} color={Colors.dark.text} />
        <Text style={styles.title}>Settings</Text>
      </View>
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Connection</Text>
        <View style={styles.settingsGroup}>
          <SettingsItem
            title="Auto-Connect"
            description="Connect to VPN when app starts"
            type="switch"
            value={settings.autoConnect}
            onValueChange={(value) => handleToggleSetting('autoConnect', value)}
          />
          
          <SettingsItem
            title="Kill Switch"
            description="Block all connections when VPN is disconnected"
            type="switch"
            value={settings.killSwitch}
            onValueChange={(value) => handleToggleSetting('killSwitch', value)}
          />
          
          <SettingsItem
            title="Split Tunneling"
            description="Choose which apps use the VPN"
            type="switch"
            value={settings.splitTunneling}
            onValueChange={(value) => handleToggleSetting('splitTunneling', value)}
          />
          
          <SettingsItem
            title="Protocol"
            description={`Current: ${settings.protocol.toUpperCase()}`}
            type="action"
            onPress={() => setShowProtocolModal(true)}
          />
          
          <SettingsItem
            title="DNS Settings"
            description={`Current: ${settings.dns}`}
            type="action"
            onPress={() => setShowDnsModal(true)}
          />
        </View>
        
        <Text style={styles.sectionTitle}>App Settings</Text>
        <View style={styles.settingsGroup}>
          <SettingsItem
            title="Notifications"
            description="Show connection status notifications"
            type="switch"
            value={settings.notifications}
            onValueChange={(value) => handleToggleSetting('notifications', value)}
          />
          
          {/* <SettingsItem
            title="Dark Mode"
            description="Use dark theme"
            type="switch"
            value={settings.darkMode}
            onValueChange={(value) => handleToggleSetting('darkMode', value)}
          /> */}
        </View>
        
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.settingsGroup}>
          <SettingsItem
            title="Privacy Policy"
            type="action"
            onPress={() => setShowPrivacyModal(true)}
          />
          
          <SettingsItem
            title="Terms of Service"
            type="action"
            onPress={() => setShowTermsModal(true)}
          />
          
          <SettingsItem
            title="App Version"
            description="1.0.0"
            type="action"
            disabled={true}
          />
        </View>
        
        {/* <View style={styles.footer}>
          <Text style={styles.footerText}>
            This is a demo VPN application created for demonstration purposes only. It does not provide actual VPN functionality.
          </Text>
          
          <Pressable
            style={styles.footerLink}
            onPress={() => Linking.openURL('https://expo.dev')}
          >
            <Text style={styles.footerLinkText}>Built with Expo</Text>
            <ExternalLink size={14} color={Colors.dark.blue[400]} />
          </Pressable>
        </View> */}
      </ScrollView>

      <ProtocolSelector
        visible={showProtocolModal}
        currentProtocol={settings.protocol}
        onSelect={handleProtocolChange}
        onClose={() => setShowProtocolModal(false)}
      />

      <DnsSelector
        visible={showDnsModal}
        currentDns={settings.dns}
        customDns={settings.customDns}
        onSelect={handleDnsChange}
        onClose={() => setShowDnsModal(false)}
      />

      <PrivacyPolicy
        visible={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />

      <TermsOfService
        visible={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 100,
  },
  sectionTitle: {
    color: Colors.dark.tint,
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 12,
    marginTop: 24,
  },
  settingsGroup: {
    marginBottom: 16,
  },
  footer: {
    marginTop: 32,
    marginBottom: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.dark.border,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.dark.gray[500],
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
  },
  footerLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerLinkText: {
    color: Colors.dark.blue[400],
    fontSize: 14,
    marginRight: 4,
  },
});