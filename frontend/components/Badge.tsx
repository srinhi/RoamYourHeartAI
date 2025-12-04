// components/Badge.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Badge as BadgeType } from '../theme/types';

export default function Badge({ badge }: { badge: BadgeType }) {
  const achieved = badge.achieved;
  return (
    <View style={[styles.container, achieved ? styles.achieved : styles.locked]} accessible accessibilityRole="image" accessibilityLabel={`${badge.name} badge ${achieved ? 'achieved' : 'locked'}`}>
      <Text style={[styles.name, !achieved && styles.lockedText]}>{badge.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, marginRight: 8, marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  achieved: { backgroundColor: '#fef3c7', borderWidth: 1, borderColor: '#fde68a' },
  locked: { backgroundColor: '#f3f4f6', borderWidth: 1, borderColor: '#e5e7eb' },
  name: { fontWeight: '700', color: '#111827' },
  lockedText: { color: '#9ca3af' }
});
