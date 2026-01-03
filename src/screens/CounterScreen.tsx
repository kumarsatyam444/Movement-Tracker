/**
 * Counter Screen - Timer-based fetal movement recording
 * Allows users to time 10 fetal kicks and save the session
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { secondsToMMSS, formatDateForDisplay } from '../utils/dateFormatter';
import { addRecord } from '../storage/fetalMovementStorage';
import InfoModal from '../components/InfoModal';

const CounterScreen: React.FC = () => {
  const router = useRouter();
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const handleSave = async () => {
    if (time === 0) {
      Alert.alert('No Time', 'Please start the timer before saving');
      return;
    }

    try {
      const timeTaken = secondsToMMSS(time);
      const date = formatDateForDisplay();

      await addRecord(timeTaken, date);

      // Reset state and navigate back
      setTime(0);
      setIsRunning(false);
      Alert.alert('Success', 'Session saved successfully!', [
        {
          text: 'OK',
          onPress: () => {
            router.back();
          },
        },
      ]);
    } catch (error) {
      console.error('Error saving record:', error);
      Alert.alert('Error', 'Failed to save session. Please try again.');
    }
  };

  const handleBack = () => {
    if (time > 0) {
      Alert.alert(
        'Discard Session?',
        'Are you sure you want to go back without saving?',
        [
          {
            text: 'Cancel',
            onPress: () => {},
            style: 'cancel',
          },
          {
            text: 'Discard',
            onPress: () => {
              setTime(0);
              setIsRunning(false);
              router.back();
            },
            style: 'destructive',
          },
        ]
      );
    } else {
      router.back();
    }
  };

  const formattedTime = secondsToMMSS(time);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={handleBack}
        >
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.infoButton,
            pressed && styles.infoButtonPressed,
          ]}
          onPress={() => setShowInfoModal(true)}
        >
          <Text style={styles.infoButtonText}>ℹ️</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.instruction}>Stop recording after 10 kicks</Text>

        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formattedTime}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.playButton,
            pressed && styles.playButtonPressed,
            !isRunning && styles.playButtonInactive,
          ]}
          onPress={toggleTimer}
        >
          <Text style={styles.playButtonText}>
            {isRunning ? '⏸ Pause' : '▶ Play'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
            time === 0 && styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={time === 0}
        >
          <Text style={styles.saveButtonText}>Save</Text>
        </Pressable>
      </View>

      <InfoModal
        visible={showInfoModal}
        onClose={() => setShowInfoModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 8,
    borderRadius: 6,
  },
  backButtonPressed: {
    backgroundColor: '#E5E7EB',
  },
  backButtonText: {
    fontSize: 24,
    color: '#1A1A1A',
  },
  infoButton: {
    padding: 8,
    borderRadius: 6,
  },
  infoButtonPressed: {
    backgroundColor: '#E5E7EB',
  },
  infoButtonText: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  instruction: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 40,
    textAlign: 'center',
  },
  timerContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 60,
    paddingHorizontal: 40,
    marginBottom: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 72,
    fontWeight: '700',
    color: '#2563EB',
    fontVariant: ['tabular-nums'],
  },
  playButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  playButtonPressed: {
    opacity: 0.8,
    backgroundColor: '#1D4ED8',
  },
  playButtonInactive: {
    backgroundColor: '#60A5FA',
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  saveButton: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    backgroundColor: '#10B981',
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonPressed: {
    opacity: 0.8,
    backgroundColor: '#059669',
  },
  saveButtonDisabled: {
    backgroundColor: '#D1D5DB',
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default CounterScreen;
