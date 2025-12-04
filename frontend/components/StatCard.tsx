// components/StatCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.card} accessibilityRole="summary" accessibilityLabel={`${label}: ${value}`}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginRight: 8, marginBottom: 8, minWidth: 110, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  label: { color: '#6b7280' },
  value: { fontSize: 18, fontWeight: '800' }
});
