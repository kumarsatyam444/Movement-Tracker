/**
 * Type definitions for Fetal Movement Tracker
 */

export interface FetalMovementRecord {
  id: string;
  date: string; // Formatted date like "Monday – 13 Oct 2025"
  timeTaken: string; // mm:ss format
  timestamp: number; // Unix timestamp for sorting
}

export interface TimerState {
  isRunning: boolean;
  time: number; // in seconds
}

export interface StorageData {
  records: FetalMovementRecord[];
}
