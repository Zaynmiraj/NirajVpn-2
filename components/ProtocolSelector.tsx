import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from 'react-native';
import { VpnProtocol } from '@/types/vpn';
import Colors from '@/constants/Colors';
import { Check } from 'lucide-react-native';

interface ProtocolSelectorProps {
  visible: boolean;
  currentProtocol: VpnProtocol;
  onSelect: (protocol: VpnProtocol) => void;
  onClose: () => void;
}

const protocols: { value: VpnProtocol; label: string; description: string }[] = [
  {
    value: 'automatic',
    label: 'Automatic',
    description: 'Let the app choose the best protocol',
  },
  {
    value: 'udp',
    label: 'UDP',
    description: 'Faster but may be blocked by some networks',
  },
  {
    value: 'tcp',
    label: 'TCP',
    description: 'More reliable but slightly slower',
  },
  {
    value: 'wireguard',
    label: 'WireGuard',
    description: 'Modern, fast, and secure protocol',
  },
];

export default function ProtocolSelector({ visible, currentProtocol, onSelect, onClose }: ProtocolSelectorProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Select Protocol</Text>
          <ScrollView>
            {protocols.map((protocol) => (
              <Pressable
                key={protocol.value}
                style={styles.protocolItem}
                onPress={() => onSelect(protocol.value)}
              >
                <View style={styles.protocolInfo}>
                  <Text style={styles.protocolLabel}>{protocol.label}</Text>
                  <Text style={styles.protocolDescription}>{protocol.description}</Text>
                </View>
                {currentProtocol === protocol.value && (
                  <Check size={20} color={Colors.dark.tint} />
                )}
              </Pressable>
            ))}
          </ScrollView>
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: Colors.dark.cardBackground,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    color: Colors.dark.text,
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  protocolItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
  protocolInfo: {
    flex: 1,
    marginRight: 16,
  },
  protocolLabel: {
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 4,
  },
  protocolDescription: {
    color: Colors.dark.gray[500],
    fontSize: 14,
  },
  closeButton: {
    marginTop: 16,
    backgroundColor: Colors.dark.tint,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});