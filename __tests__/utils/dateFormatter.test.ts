/**
 * Tests for date formatting utilities
 */

import {
  secondsToMMSS,
  mmssToSeconds,
  formatDateForDisplay,
} from '../../src/utils/dateFormatter';

describe('DateFormatter Utilities', () => {
  describe('secondsToMMSS', () => {
    it('should convert seconds to mm:ss format', () => {
      expect(secondsToMMSS(0)).toBe('00:00');
      expect(secondsToMMSS(30)).toBe('00:30');
      expect(secondsToMMSS(60)).toBe('01:00');
      expect(secondsToMMSS(225)).toBe('03:45');
      expect(secondsToMMSS(599)).toBe('09:59');
      expect(secondsToMMSS(3600)).toBe('60:00');
    });

    it('should pad zeros correctly', () => {
      expect(secondsToMMSS(5)).toBe('00:05');
      expect(secondsToMMSS(65)).toBe('01:05');
    });
  });

  describe('mmssToSeconds', () => {
    it('should convert mm:ss format to seconds', () => {
      expect(mmssToSeconds('00:00')).toBe(0);
      expect(mmssToSeconds('00:30')).toBe(30);
      expect(mmssToSeconds('01:00')).toBe(60);
      expect(mmssToSeconds('03:45')).toBe(225);
      expect(mmssToSeconds('09:59')).toBe(599);
    });
  });

  describe('formatDateForDisplay', () => {
    it('should format date as "Monday – 13 Oct 2025" pattern', () => {
      // October 13, 2025 is a Monday
      const timestamp = new Date('2025-10-13').getTime();
      const formatted = formatDateForDisplay(timestamp);

      expect(formatted).toMatch(/^\w+ – \d{1,2} \w+ \d{4}$/);
      expect(formatted).toContain('13');
      expect(formatted).toContain('Oct');
      expect(formatted).toContain('2025');
    });

    it('should use current date when timestamp is not provided', () => {
      const formatted = formatDateForDisplay();

      expect(formatted).toMatch(/^\w+ – \d{1,2} \w+ \d{4}$/);
    });
  });
});
