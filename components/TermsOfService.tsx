import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Colors from '@/constants/Colors';

interface TermsOfServiceProps {
  visible: boolean;
  onClose: () => void;
}

export default function TermsOfService({ visible, onClose }: TermsOfServiceProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Terms of Service</Text>
          
          <ScrollView style={styles.scrollView}>
            <Text style={styles.sectionTitle}>1. Service Description</Text>
            <Text style={styles.text}>
              This is a demo VPN application created for demonstration purposes only. It does not provide actual VPN functionality or services. In a real VPN service, this section would detail the specific features and limitations of the service.
            </Text>

            <Text style={styles.sectionTitle}>2. User Responsibilities</Text>
            <Text style={styles.text}>
              Users agree to:
              {'\n'}- Use the service in compliance with all applicable laws
              {'\n'}- Maintain the security of their account credentials
              {'\n'}- Not attempt to circumvent or disable any security features
              {'\n'}- Not use the service for any illegal activities
            </Text>

            <Text style={styles.sectionTitle}>3. Service Limitations</Text>
            <Text style={styles.text}>
              This demo application:
              {'\n'}- Does not provide actual VPN functionality
              {'\n'}- Should not be used for privacy or security purposes
              {'\n'}- Is intended for demonstration only
            </Text>

            <Text style={styles.sectionTitle}>4. Disclaimer of Warranties</Text>
            <Text style={styles.text}>
              This demo application is provided "as is" without any warranties of any kind, either express or implied. We make no guarantees regarding the functionality, reliability, or security of this demo application.
            </Text>

            <Text style={styles.sectionTitle}>5. Limitation of Liability</Text>
            <Text style={styles.text}>
              We shall not be liable for any damages arising from the use or inability to use this demo application. This includes any direct, indirect, incidental, or consequential damages.
            </Text>

            <Text style={styles.sectionTitle}>6. Changes to Terms</Text>
            <Text style={styles.text}>
              We reserve the right to modify these terms at any time. Users would be notified of any changes, and continued use of the service would constitute acceptance of the modified terms.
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