/**
 * Tests for fetal movement storage functions
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  initializeStorage,
  getAllRecords,
  addRecord,
  deleteRecord,
  clearAllRecords,
} from '../../src/storage/fetalMovementStorage';
import { FetalMovementRecord } from '../../src/types';

jest.mock('@react-native-async-storage/async-storage');

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe('FetalMovementStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('initializeStorage', () => {
    it('should initialize storage with empty records if not exists', async () => {
      mockAsyncStorage.getItem.mockResolvedValueOnce(null);

      await initializeStorage();

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@fetal_movement_tracker:records',
        JSON.stringify({ records: [] })
      );
    });

    it('should not overwrite existing data', async () => {
      const existingData = JSON.stringify({
        records: [{ id: '1', date: 'Monday – 13 Oct 2025', timeTaken: '03:45' }],
      });
      mockAsyncStorage.getItem.mockResolvedValueOnce(existingData);

      await initializeStorage();

      expect(mockAsyncStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe('getAllRecords', () => {
    it('should return empty array when no records exist', async () => {
      mockAsyncStorage.getItem.mockResolvedValueOnce(null);

      const records = await getAllRecords();

      expect(records).toEqual([]);
    });

    it('should return records sorted by timestamp descending', async () => {
      const data = {
        records: [
          {
            id: '1',
            date: 'Monday – 13 Oct 2025',
            timeTaken: '03:45',
            timestamp: 1000,
          },
          {
            id: '2',
            date: 'Sunday – 12 Oct 2025',
            timeTaken: '04:12',
            timestamp: 2000,
          },
        ],
      };
      mockAsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(data));

      const records = await getAllRecords();

      expect(records[0].timestamp).toBe(2000);
      expect(records[1].timestamp).toBe(1000);
    });
  });

  describe('addRecord', () => {
    it('should add a new record and return it with ID and timestamp', async () => {
      mockAsyncStorage.getItem.mockResolvedValueOnce(
        JSON.stringify({ records: [] })
      );

      const result = await addRecord('03:45', 'Monday – 13 Oct 2025');

      expect(result.id).toBeDefined();
      expect(result.date).toBe('Monday – 13 Oct 2025');
      expect(result.timeTaken).toBe('03:45');
      expect(result.timestamp).toBeDefined();
      expect(mockAsyncStorage.setItem).toHaveBeenCalled();
    });

    it('should append to existing records', async () => {
      const existingData = {
        records: [
          {
            id: '1',
            date: 'Monday – 13 Oct 2025',
            timeTaken: '03:45',
            timestamp: 1000,
          },
        ],
      };
      mockAsyncStorage.getItem.mockResolvedValueOnce(
        JSON.stringify(existingData)
      );

      await addRecord('04:12', 'Sunday – 12 Oct 2025');

      const setItemCalls = mockAsyncStorage.setItem.mock.calls;
      const savedData = JSON.parse(
        setItemCalls[setItemCalls.length - 1][1] as string
      );

      expect(savedData.records.length).toBe(2);
    });
  });

  describe('deleteRecord', () => {
    it('should delete record by ID', async () => {
      const existingData = {
        records: [
          {
            id: '1',
            date: 'Monday – 13 Oct 2025',
            timeTaken: '03:45',
            timestamp: 1000,
          },
          {
            id: '2',
            date: 'Sunday – 12 Oct 2025',
            timeTaken: '04:12',
            timestamp: 2000,
          },
        ],
      };
      mockAsyncStorage.getItem.mockResolvedValueOnce(
        JSON.stringify(existingData)
      );

      await deleteRecord('1');

      const setItemCalls = mockAsyncStorage.setItem.mock.calls;
      const savedData = JSON.parse(
        setItemCalls[setItemCalls.length - 1][1] as string
      );

      expect(savedData.records.length).toBe(1);
      expect(savedData.records[0].id).toBe('2');
    });
  });

  describe('clearAllRecords', () => {
    it('should clear all records', async () => {
      await clearAllRecords();

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@fetal_movement_tracker:records',
        JSON.stringify({ records: [] })
      );
    });
  });
});
