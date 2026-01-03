/**
 * Home Screen - Main screen showing article and past records
 * Displays all saved fetal movement sessions sorted by most recent
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import ArticleCard from '../components/ArticleCard';
import RecordItem from '../components/RecordItem';
import {
  getAllRecords,
  initializeStorage,
  deleteRecord,
} from '../storage/fetalMovementStorage';
import { FetalMovementRecord } from '../types';

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const [records, setRecords] = useState<FetalMovementRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Load records when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadRecords();
    }, [])
  );

  // Initialize storage on component mount
  useEffect(() => {
    initStorage();
  }, []);

  const initStorage = async () => {
    try {
      await initializeStorage();
      await loadRecords();
    } catch (error) {
      console.error('Error initializing storage:', error);
      setLoading(false);
    }
  };

  const loadRecords = async () => {
    try {
      const loadedRecords = await getAllRecords();
      setRecords(loadedRecords);
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadRecords();
    setRefreshing(false);
  };

  const handleDeleteRecord = async (recordId: string) => {
    try {
      await deleteRecord(recordId);
      setRecords((prev) => prev.filter((record) => record.id !== recordId));
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  };

  const navigateToCounter = () => {
    router.push('/counter');
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Pressable
        style={({ pressed }) => [
          styles.recordButton,
          pressed && styles.recordButtonPressed,
        ]}
        onPress={navigateToCounter}
      >
        <Text style={styles.recordButtonText}>Record fetal movement</Text>
      </Pressable>

      <ArticleCard />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Past Records ({records.length})
        </Text>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No records yet</Text>
      <Text style={styles.emptySubtext}>
        Start by recording your first fetal movement session
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={records}
        renderItem={({ item }) => (
          <RecordItem
            record={item}
            onDelete={handleDeleteRecord}
          />
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={
          records.length === 0 ? styles.emptyListContent : undefined
        }
        scrollEnabled={records.length > 0}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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
    paddingBottom: 8,
  },
  recordButton: {
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recordButtonPressed: {
    opacity: 0.8,
    backgroundColor: '#1D4ED8',
  },
  recordButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
});

export default HomeScreen;
