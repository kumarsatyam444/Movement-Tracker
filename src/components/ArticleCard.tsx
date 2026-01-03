/**
 * Static article card component for Home screen
 * Displays educational content about fetal movement tracking
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';

const ArticleCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tracking Fetal Movements</Text>
        <Text style={styles.subtitle}>
          A Simple Way to Monitor Your Baby's Health
        </Text>

        <Text style={styles.content}>
          Fetal movement counting is a simple and effective way to monitor your
          baby's health during pregnancy. Most pregnant women feel their baby
          move around 16-25 weeks of pregnancy, though some may notice movements
          earlier or later.
        </Text>

        <Text style={styles.sectionTitle}>Why Track Movements?</Text>
        <Text style={styles.content}>
          Regular fetal movement is a sign that your baby is healthy. A decrease
          in fetal movements can sometimes indicate complications that need
          medical attention. By keeping track of these movements daily, you can
          alert your healthcare provider to any concerning changes.
        </Text>

        <Text style={styles.sectionTitle}>What is Normal?</Text>
        <Text style={styles.content}>
          There is no set number of "normal" movements. Every baby has their own
          pattern. What matters most is knowing your baby's usual pattern and
          noticing any significant changes. Some babies are very active, while
          others are quieter but still healthy.
        </Text>

        <Text style={styles.sectionTitle}>When to Seek Help</Text>
        <Text style={styles.content}>
          Contact your healthcare provider immediately if you notice:
        </Text>
        <Text style={styles.bulletPoint}>• A sudden decrease in movements</Text>
        <Text style={styles.bulletPoint}>
          • No movements for several hours during active times
        </Text>
        <Text style={styles.bulletPoint}>
          • Movements that feel painful or abnormal
        </Text>
        <Text style={styles.bulletPoint}>• Difficulty counting movements</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
    fontWeight: '500',
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333333',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 8,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 8,
    marginBottom: 4,
    lineHeight: 20,
  },
});

export default ArticleCard;
