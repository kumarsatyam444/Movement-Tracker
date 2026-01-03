/**
 * AsyncStorage service for Fetal Movement Records
 * Handles all persistence logic for the app
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { FetalMovementRecord, StorageData } from '../types';

const STORAGE_KEY = '@fetal_movement_tracker:records';

/**
 * Generate a simple UUID v4-like string for React Native
 */
const generateId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

/**
 * Initialize storage with empty records if not exists
 */
export const initializeStorage = async (): Promise<void> => {
  try {
    const existingData = await AsyncStorage.getItem(STORAGE_KEY);
    if (!existingData) {
      const initialData: StorageData = { records: [] };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
};

/**
 * Get all fetal movement records sorted by most recent first
 */
export const getAllRecords = async (): Promise<FetalMovementRecord[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }

    const parsedData: StorageData = JSON.parse(data);
    // Sort by timestamp descending (most recent first)
    return parsedData.records.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('Error fetching records:', error);
    return [];
  }
};

/**
 * Add a new fetal movement record
 * @param timeTaken - Time taken to reach 10 kicks in mm:ss format
 * @param date - Formatted date string
 */
export const addRecord = async (
  timeTaken: string,
  date: string
): Promise<FetalMovementRecord> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    const storageData: StorageData = data ? JSON.parse(data) : { records: [] };

    const newRecord: FetalMovementRecord = {
      id: generateId(),
      date,
      timeTaken,
      timestamp: Date.now(),
    };

    storageData.records.push(newRecord);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storageData));

    return newRecord;
  } catch (error) {
    console.error('Error adding record:', error);
    throw error;
  }
};

/**
 * Delete a record by ID
 * @param recordId - ID of the record to delete
 */
export const deleteRecord = async (recordId: string): Promise<void> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (!data) return;

    const storageData: StorageData = JSON.parse(data);
    storageData.records = storageData.records.filter(
      (record) => record.id !== recordId
    );

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storageData));
  } catch (error) {
    console.error('Error deleting record:', error);
    throw error;
  }
};

/**
 * Clear all records (useful for testing/development)
 */
export const clearAllRecords = async (): Promise<void> => {
  try {
    const initialData: StorageData = { records: [] };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  } catch (error) {
    console.error('Error clearing records:', error);
    throw error;
  }
};
