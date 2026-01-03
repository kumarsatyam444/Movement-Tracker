// Jest setup file for test configuration
import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
  const Animated = require('react-native').Animated;
  return {
    ...require('react-native-reanimated/mock'),
    interpolate: jest.fn(
      (value, input, output) =>
        input[0] === input[1] ? output[0] : output[1]
    ),
  };
});

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));
