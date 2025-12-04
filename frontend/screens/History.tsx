// screens/History.tsx
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import FilterChip from '../components/FilterChip';
import { useApp } from '../navigation/AppContext';

export default function History() {
  const router = useRouter();
  const { sessions } = useApp();
  const [chips, setChips] = useState<string[]>([]);
  const chipOptions = ['< 10 min', '10–15 min', '15–30 min', '> 30 min'];

  const filtered = useMemo(() => {
    if (chips.length === 0) return sessions;
    return sessions.filter(s => {
      if (chips.includes('< 10 min') && s.duration < 10) return true;
      if (chips.includes('10–15 min') && s.duration >= 10 && s.duration <= 15) return true;
      if (chips.includes('15–30 min') && s.duration > 15 && s.duration <= 30) return true;
      if (chips.includes('> 30 min') && s.duration > 30) return true;
      return false;
    });
  }, [sessions, chips]);

  if (!sessions || sessions.length === 0) {
    return <EmptyState title="No History yet" subtitle="Your completed routes will show up here." ctaText="Start a route" onPress={() => router.push('/')} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Filters</Text>
      <View style={styles.chipsRow}>
        {chipOptions.map(c => <FilterChip key={c} label={c} active={chips.includes(c)} onPress={() => setChips(prev => prev.includes(c) ? prev.filter(p => p !== c) : [...prev, c])} />)}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={s => s.id}
        contentContainerStyle={{ paddingVertical: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push({ pathname: 'history/[sessionId]', params: { sessionId: item.id } } as any)} style={styles.item}>
            <View>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.meta}>{item.date} • {item.distance} mi • {item.duration} min</Text>
            </View>
            <View style={styles.pill}><Text style={styles.pillText}>{item.calories} kcal</Text></View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 },
  item: { padding: 16, borderRadius: 12, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  title: { fontWeight: '800', fontSize: 16 },
  meta: { color: '#666', marginTop: 2 },
  pill: { backgroundColor: '#eef', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  pillText: { color: '#333', fontWeight: '700' }
});
