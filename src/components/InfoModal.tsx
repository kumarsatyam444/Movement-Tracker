/**
 * Info modal component for displaying instructions about fetal movement tracking
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
} from 'react-native';

interface InfoModalProps {
  visible: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>How to Track Fetal Movements</Text>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={true}>
            <Text style={styles.description}>
              Follow these simple steps to accurately track your baby's fetal
              movements:
            </Text>

            <View style={styles.stepContainer}>
              <Text style={styles.stepNumber}>1</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Get Comfortable</Text>
                <Text style={styles.stepText}>
                  Find a comfortable position, either sitting or lying down. You
                  may want to place your hand on your belly to feel the
                  movements better.
                </Text>
              </View>
            </View>

            <View style={styles.stepContainer}>
              <Text style={styles.stepNumber}>2</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Start the Timer</Text>
                <Text style={styles.stepText}>
                  Press the play button to begin recording. The timer will start
                  from 00:00 and count upward.
                </Text>
              </View>
            </View>

            <View style={styles.stepContainer}>
              <Text style={styles.stepNumber}>3</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Count Each Kick</Text>
                <Text style={styles.stepText}>
                  Count each distinct fetal movement as a kick. This includes
                  rolls, flutters, jabs, and punches. Each distinct movement
                  equals one kick.
                </Text>
              </View>
            </View>

            <View style={styles.stepContainer}>
              <Text style={styles.stepNumber}>4</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Record at 10 Kicks</Text>
                <Text style={styles.stepText}>
                  Stop the timer once you've felt exactly 10 movements. Note the
                  time it took - this is important data about your baby's
                  activity level.
                </Text>
              </View>
            </View>

            <View style={styles.stepContainer}>
              <Text style={styles.stepNumber}>5</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Save Your Record</Text>
                <Text style={styles.stepText}>
                  Tap the Save button to store this session. The record will be
                  saved with today's date and the exact time it took to reach 10
                  kicks.
                </Text>
              </View>
            </View>

            <View style={styles.tipsContainer}>
              <Text style={styles.tipsTitle}>Tips for Better Results:</Text>
              <Text style={styles.tipItem}>
                • Do this tracking at the same time each day
              </Text>
              <Text style={styles.tipItem}>
                • Choose a time when baby is usually active
              </Text>
              <Text style={styles.tipItem}>
                • Avoid timing right after eating (movements increase then)
              </Text>
              <Text style={styles.tipItem}>
                • Keep a consistent record for better pattern recognition
              </Text>
              <Text style={styles.tipItem}>
                • Contact your healthcare provider if patterns change
              </Text>
            </View>
          </ScrollView>

          <Pressable style={styles.closeModalButton} onPress={onClose}>
            <Text style={styles.closeModalButtonText}>Got it</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
  },
  closeButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 24,
    color: '#666666',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  description: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 16,
    lineHeight: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
    textAlignVertical: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  stepText: {
    fontSize: 13,
    color: '#333333',
    lineHeight: 18,
  },
  tipsContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  tipItem: {
    fontSize: 13,
    color: '#333333',
    marginBottom: 6,
    lineHeight: 18,
  },
  closeModalButton: {
    marginHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    alignItems: 'center',
  },
  closeModalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default InfoModal;
