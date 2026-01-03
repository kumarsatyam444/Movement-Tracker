/**
 * Record item component for displaying individual fetal movement sessions
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { FetalMovementRecord } from '../types';

interface RecordItemProps {
  record: FetalMovementRecord;
  onDelete?: (recordId: string) => void;
}

const RecordItem: React.FC<RecordItemProps> = ({ record, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.date}>{record.date}</Text>
        <View style={styles.timeContainer}>
          <Text style={styles.label}>Time to 10 kicks:</Text>
          <Text style={styles.time}>{record.timeTaken}</Text>
        </View>
      </View>

      {onDelete && (
        <Pressable
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.deleteButtonPressed,
          ]}
          onPress={() => onDelete(record.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    color: '#666666',
    marginRight: 6,
  },
  time: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  deleteButtonPressed: {
    opacity: 0.7,
    backgroundColor: '#FEE2E2',
  },
  deleteText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#EF4444',
  },
});

export default RecordItem;
