# Daily Fetal Movement Tracker

A production-ready React Native mobile app built with Expo for tracking daily fetal movements during pregnancy. The app works completely offline using local storage and provides an intuitive interface for recording and monitoring baby movement patterns.

## Overview

The Daily Fetal Movement Tracker helps pregnant women monitor their baby's health by recording fetal movement sessions. Users can time how long it takes to feel 10 distinct kicks, save these sessions, and track patterns over time. All data is stored locally on the device using AsyncStorage.

**Key Features:**
- ✅ Completely offline - no backend required
- ✅ Persistent storage across app restarts
- ✅ Clean, intuitive UI following design specifications
- ✅ Timer-based movement tracking
- ✅ Session history with sorting by most recent
- ✅ Educational content about fetal movement
- ✅ TypeScript for type safety
- ✅ Functional components with React Hooks only

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and deployment tools
- **Expo Router** - File-based routing system
- **TypeScript** - Type-safe JavaScript
- **AsyncStorage** - Local persistent storage
- **date-fns** - Date formatting utilities
- **uuid** - Unique ID generation
- **React Navigation** - Navigation management (via Expo Router)

## Project Structure

```
.
├── app/                           # Expo Router pages (entry points)
│   ├── _layout.tsx               # Root navigation layout
│   ├── index.tsx                 # Home screen
│   └── counter.tsx               # Counter/timer screen
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── ArticleCard.tsx      # Educational content card
│   │   ├── RecordItem.tsx       # Individual record display
│   │   └── InfoModal.tsx        # Info/instructions modal
│   ├── screens/                  # Full screen components
│   │   ├── HomeScreen.tsx       # Home/list screen
│   │   └── CounterScreen.tsx    # Timer/record screen
│   ├── storage/
│   │   └── fetalMovementStorage.ts  # AsyncStorage logic
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   └── utils/
│       └── dateFormatter.ts      # Date formatting helpers
├── package.json
├── tsconfig.json
├── app.json                      # Expo configuration
├── babel.config.js              # Babel configuration
└── README.md                     # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (optional, can use `npx expo`)

### Step 1: Clone/Setup the Project

```bash
cd "Movement Tracker"
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Run the App

**Option A: Using Expo Go (Recommended for testing)**
```bash
npm start
# Then:
# - Press 'i' for iOS simulator
# - Press 'a' for Android emulator
# - Scan QR code with Expo Go app on your phone
```

**Option B: iOS Simulator**
```bash
npm run ios
```

**Option C: Android Emulator**
```bash
npm run android
```

**Option D: Web (Development only)**
```bash
npm run web
```

## Usage Guide

### Home Screen
1. **Article Card** - Displays educational content about fetal movement tracking
2. **"Record fetal movement" Button** - Navigate to the counter screen to start a new session
3. **Past Records Section** - Shows all saved sessions sorted by most recent first
   - Each record displays the date and time taken to reach 10 kicks
   - Swipe or tap Delete to remove a record

### Counter Screen
1. **Header** - Back arrow (with confirmation) and info icon
2. **Instructions** - "Stop recording after 10 kicks"
3. **Timer Display** - Shows elapsed time in mm:ss format
4. **Play/Pause Button** - Start, pause, and resume the timer
5. **Save Button** - Save the session (disabled until timer starts)
6. **Info Modal** - Detailed instructions on how to track movements

### Info Modal
- Accessed via ℹ️ icon on Counter Screen
- Contains 5-step guide for accurate movement tracking
- Includes tips for better results
- Dismissible with "Got it" button or back button

## Data Structure

### FetalMovementRecord
```typescript
interface FetalMovementRecord {
  id: string;              // Unique UUID
  date: string;            // Formatted: "Monday – 13 Oct 2025"
  timeTaken: string;       // Formatted: "mm:ss" (e.g., "05:30")
  timestamp: number;       // Unix timestamp in milliseconds
}
```

### Storage Format
Data is stored in AsyncStorage under the key `@fetal_movement_tracker:records`:

```json
{
  "records": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "date": "Monday – 13 Oct 2025",
      "timeTaken": "03:45",
      "timestamp": 1697188800000
    },
    {
      "id": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
      "date": "Sunday – 12 Oct 2025",
      "timeTaken": "04:12",
      "timestamp": 1697102400000
    }
  ]
}
```

## API Reference

### Storage Functions (`src/storage/fetalMovementStorage.ts`)

#### `initializeStorage(): Promise<void>`
Initializes storage with empty records if not already initialized.

#### `getAllRecords(): Promise<FetalMovementRecord[]>`
Retrieves all records sorted by timestamp (descending - most recent first).

#### `addRecord(timeTaken: string, date: string): Promise<FetalMovementRecord>`
Adds a new record to storage.
- **Parameters:**
  - `timeTaken`: Time in mm:ss format
  - `date`: Formatted date string
- **Returns:** The created record with ID and timestamp

#### `deleteRecord(recordId: string): Promise<void>`
Deletes a record by ID.

#### `clearAllRecords(): Promise<void>`
Clears all records (for testing only).

### Utility Functions (`src/utils/dateFormatter.ts`)

#### `secondsToMMSS(seconds: number): string`
Converts seconds to mm:ss format.

#### `mmssToSeconds(timeStr: string): number`
Converts mm:ss format to seconds.

#### `formatDateForDisplay(timestamp?: number): string`
Formats date to "Monday – 13 Oct 2025" format.

## Screen Flow

```
Home Screen
├── Record fetal movement button → Counter Screen
│   ├── Start/Pause/Resume timer
│   ├── View info (ℹ️) → Info Modal
│   ├── Save session → Back to Home Screen
│   └── Back arrow → Confirmation → Home Screen
└── Past Records
    ├── View all saved sessions
    ├── Delete individual records
    └── Pull to refresh
```

## Assumptions & Design Decisions

1. **Date Format**: Uses "Monday – 13 Oct 2025" format for user-friendly display
2. **Timestamp Storage**: Unix timestamps are stored for reliable sorting across timezones
3. **No Edited Records**: Once saved, records cannot be edited (only deleted)
4. **Automatic Sorting**: Records are automatically sorted by most recent first
5. **Single Day Sessions**: App assumes users create one session per day (not enforced)
6. **Kick Count**: App assumes exactly 10 kicks per session (as per requirements)
7. **Offline Only**: No cloud sync, no backend validation
8. **UUID for IDs**: Uses UUID v4 for globally unique record identification
9. **Date-FNS Library**: Uses date-fns for reliable cross-platform date handling
10. **Confirmation Dialogs**: Back button confirms unsaved changes to prevent data loss

## Testing Checklist

- [ ] App launches without errors
- [ ] Records can be added via Counter Screen
- [ ] Timer starts, pauses, and resumes correctly
- [ ] Saved records appear on Home Screen immediately
- [ ] Records persist after app restart
- [ ] Records are sorted by most recent first
- [ ] Delete functionality removes records
- [ ] Info modal displays and is dismissible
- [ ] Back button confirms when timer has started
- [ ] Save button is disabled until timer starts
- [ ] Date formatting matches design specification
- [ ] App works offline completely
- [ ] No crashes on repeated use

## Known Limitations

1. **No Data Export**: Records cannot be exported (can be added as future feature)
2. **No Cloud Backup**: Data is local only (by design)
3. **Single Device**: Data doesn't sync across devices
4. **No Notifications**: No movement reminders (can be added)
5. **No Analytics**: No trends or statistics calculated (can be added)
6. **No Password Protection**: Device security assumed (can be added)

## Future Enhancements

- [ ] Data export to CSV/PDF
- [ ] Push notifications for tracking reminders
- [ ] Movement statistics and trends
- [ ] Multiple pregnancy tracking
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Health provider sharing (with QR code)
- [ ] Integration with health apps
- [ ] Backup and restore functionality

## Performance Optimizations

- Functional components with React hooks
- Memo optimization for list items
- Efficient state management
- AsyncStorage batching for writes
- Minimal re-renders using useCallback
- Proper cleanup in useEffect hooks

## Code Quality

- **TypeScript Strict Mode** - Full type safety
- **Consistent Naming** - Clear component and function names
- **Documentation** - JSDoc comments on all functions
- **Error Handling** - Try-catch blocks with user feedback
- **Code Organization** - Logical folder structure
- **No External State Management** - Uses React hooks only
- **Accessibility** - Basic accessibility support
- **Testing Ready** - Modular, testable components

## Build & Deployment

### Build APK (Android)
```bash
npx eas build --platform android --local
```

### Build IPA (iOS)
```bash
npx eas build --platform ios --local
```

### Web Build
```bash
npm run web
```

## Troubleshooting

### AsyncStorage Not Persisting
- Ensure `initializeStorage()` is called on app start
- Check AsyncStorage permissions in app.json
- Clear app cache and reinstall

### Timer Not Starting
- Ensure play button is pressed before time updates
- Check for console errors in Expo CLI

### Records Not Showing
- Pull down to refresh on Home Screen
- Clear AsyncStorage and restart app
- Check AsyncStorage key: `@fetal_movement_tracker:records`

### Date Formatting Issues
- Ensure device date/time is correct
- date-fns handles most timezones automatically
- Check console for date-fns warnings

## Support & Contributions

This is a production-ready assignment submission. For improvements or bug reports, please refer to code structure for adding features.

## License

This project is provided as-is for educational and clinical use.

---

**Version:** 1.0.0  
**Last Updated:** January 2025  
**Status:** Production Ready
