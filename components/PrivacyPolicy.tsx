import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Colors from '@/constants/Colors';

interface PrivacyPolicyProps {
  visible: boolean;
  onClose: () => void;
}

export default function PrivacyPolicy({ visible, onClose }: PrivacyPolicyProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Privacy Policy</Text>
          
          <ScrollView style={styles.scrollView}>
            <Text style={styles.sectionTitle}>1. Information Collection</Text>
            <Text style={styles.text}>
              This is a demo application and does not collect any real user data. In a real VPN application, we would collect minimal information necessary to provide the service, such as:
              {'\n'}- Account information (email)
              {'\n'}- Connection logs (timestamps only)
              {'\n'}- App usage statistics
            </Text>

            <Text style={styles.sectionTitle}>2. Data Usage</Text>
            <Text style={styles.text}>
              Any information collected would be used solely for:
              {'\n'}- Providing and maintaining the VPN service
              {'\n'}- Improving the application
              {'\n'}- Customer support
            </Text>

            <Text style={styles.sectionTitle}>3. Data Protection</Text>
            <Text style={styles.text}>
              We implement industry-standard security measures to protect any information that would be collected. This includes encryption, secure data storage, and regular security audits.
            </Text>

            <Text style={styles.sectionTitle}>4. Third-Party Services</Text>
            <Text style={styles.text}>
              This demo application does not integrate with any third-party services. In a production environment, we would clearly disclose any third-party integrations and their privacy implications.
            </Text>

            <Text style={styles.sectionTitle}>5. Updates to Privacy Policy</Text>
            <Text style={styles.text}>
              Users would be notified of any changes to our privacy policy. Continued use of the service after changes would constitute acceptance of the updated policy.
            </Text>
          </ScrollView>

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
    maxWidth: 600,
    maxHeight: '80%',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollView: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.dark.text,
    lineHeight: 24,
  },
  closeButton: {
    backgroundColor: Colors.dark.tint,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});