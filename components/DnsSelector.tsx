import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import Colors from '@/constants/Colors';

interface DnsSelectorProps {
  visible: boolean;
  currentDns: string;
  customDns: string;
  onSelect: (dns: string, customDns?: string) => void;
  onClose: () => void;
}

const DNS_OPTIONS = [
  { id: 'automatic', label: 'Automatic' },
  { id: 'cloudflare', label: 'Cloudflare (1.1.1.1)' },
  { id: 'google', label: 'Google (8.8.8.8)' },
  { id: 'custom', label: 'Custom DNS' },
];

export default function DnsSelector({ visible, currentDns, customDns, onSelect, onClose }: DnsSelectorProps) {
  const [tempCustomDns, setTempCustomDns] = React.useState(customDns);

  const handleSelect = (dns: string) => {
    if (dns === 'custom') {
      onSelect(dns, tempCustomDns);
    } else {
      onSelect(dns);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>DNS Settings</Text>
          
          {DNS_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.option,
                currentDns === option.id && styles.selectedOption
              ]}
              onPress={() => handleSelect(option.id)}
            >
              <Text style={[
                styles.optionText,
                currentDns === option.id && styles.selectedOptionText
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}

          {currentDns === 'custom' && (
            <TextInput
              style={styles.input}
              placeholder="Enter custom DNS (e.g., 1.1.1.1)"
              value={tempCustomDns}
              onChangeText={setTempCustomDns}
              keyboardType="numeric"
              placeholderTextColor={Colors.dark.gray[400]}
            />
          )}

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: Colors.dark.background,
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  option: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: Colors.dark.gray[100],
  },
  selectedOption: {
    backgroundColor: Colors.dark.blue[600],
  },
  optionText: {
    fontSize: 16,
    color: Colors.dark.text,
    fontFamily: 'Inter-Regular',
  },
  selectedOptionText: {
    fontFamily: 'Inter-SemiBold',
  },
  input: {
    backgroundColor: Colors.dark.gray[800],
    padding: 12,
    borderRadius: 8,
    color: Colors.dark.text,
    marginTop: 10,
    marginBottom: 20,
    fontFamily: 'Inter-Regular',
  },
  closeButton: {
    backgroundColor:  Colors.dark.tint,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});