// screens/HistoryDetails.tsx
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../navigation/AppContext';

export default function HistoryDetails() {
  const { sessionId } = useLocalSearchParams<{ sessionId?: string }>();
  const { sessions } = useApp();
  const s = sessions.find(x => x.id === sessionId) ?? sessions[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{s.name}</Text>
      <Text style={styles.meta}>{s.date} • {s.distance} mi • {s.duration} min • {s.calories} kcal</Text>

      <View style={styles.mapPlaceholder}><Text>Map placeholder</Text></View>

      <Text style={styles.sectionTitle}>Stats</Text>
      <View style={styles.statsRow}>
        <View style={styles.statCard}><Text style={styles.statLabel}>Avg pace</Text><Text style={styles.statValue}>{Math.round(s.duration / s.distance)} min/mi</Text></View>
        <View style={styles.statCard}><Text style={styles.statLabel}>Elevation</Text><Text style={styles.statValue}>{(Math.random() * 200).toFixed(0)} ft</Text></View>
      </View>

      <Text style={styles.sectionTitle}>Notes</Text>
      <Text style={styles.notes}>{s.notes ?? 'No notes for this session.'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700' },
  meta: { color: '#666', marginTop: 6 },
  mapPlaceholder: { height: 180, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginTop: 12 },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  statCard: { backgroundColor: '#fff', padding: 12, borderRadius: 10, minWidth: 140 },
  statLabel: { color: '#666' },
  statValue: { fontWeight: '700', marginTop: 6 },
  notes: { marginTop: 8, color: '#333' }
});
