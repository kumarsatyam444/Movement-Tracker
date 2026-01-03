/**
 * Date formatting utilities for the app
 */

import { format } from 'date-fns';

/**
 * Format seconds to mm:ss format
 * @param seconds - Number of seconds
 * @returns Formatted string like "05:30"
 */
export const secondsToMMSS = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

/**
 * Convert mm:ss format to seconds
 * @param timeStr - Time string in mm:ss format
 * @returns Total seconds
 */
export const mmssToSeconds = (timeStr: string): number => {
  const [mins, secs] = timeStr.split(':').map(Number);
  return mins * 60 + secs;
};

/**
 * Format current date to "Monday – 13 Oct 2025" format
 * @param timestamp - Optional Unix timestamp (defaults to current time)
 * @returns Formatted date string
 */
export const formatDateForDisplay = (timestamp?: number): string => {
  const date = timestamp ? new Date(timestamp) : new Date();
  return format(date, 'EEEE – d MMM yyyy');
};

/**
 * Get short formatted date for list display
 * @param timestamp - Unix timestamp
 * @returns Short formatted date
 */
export const getFormattedDate = (timestamp: number): string => {
  return formatDateForDisplay(timestamp);
};
