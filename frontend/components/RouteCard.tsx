// components/RouteCard.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme } from 'react-native';
import type { Route as RouteType } from '../theme/types';

export default function RouteCard({ route, onPress }: { route: RouteType; onPress: () => void; }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Open route ${route.name}`} style={({ pressed }) => [styles.card, isDark && styles.cardDark, pressed && { transform: [{ scale: 0.99 }] }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.name, isDark && styles.nameDark]}>{route.name}</Text>
        <View style={styles.pill}><Text style={styles.pillText}>{route.safety}</Text></View>
      </View>
      <Text style={[styles.meta, isDark && styles.metaDark]}>{route.distance} mi • {route.elevation} ft</Text>
      <View style={styles.tags}>
        {route.tags.map((t: string) => <Text key={t} style={styles.tag}>{t}</Text>)}
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 14, backgroundColor: '#fff', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  cardDark: { backgroundColor: '#111827' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  nameDark: { color: '#e5e7eb' },
  meta: { marginTop: 6, color: '#6b7280' },
  metaDark: { color: '#9ca3af' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  tag: { backgroundColor: '#eef2ff', color: '#3730a3', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 6, marginBottom: 6 },
  pill: { backgroundColor: '#e0f2fe', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  pillText: { color: '#0369a1', fontWeight: '700' }
});
