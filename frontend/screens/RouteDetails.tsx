// screens/RouteDetails.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import { useApp } from '../navigation/AppContext';

export default function RouteDetails() {
  const { routeId } = useLocalSearchParams<{ routeId?: string }>();
  const router = useRouter();
  const scheme = useColorScheme();
  const arrowColor = scheme === 'dark' ? '#fff' : '#000';
  const { routes, endRoute } = useApp();
  const route = routes.find(r => r.id === routeId) ?? routes[0];

  const start = () => {
    // mock start then navigate
    Alert.alert('Map Route Started');
    // use endRoute to add session when ended in mini-player, but here we simulate immediate end for demo:
    if (route) {
      endRoute(route.id, { notes: 'Quick demo run' });
    }
    router.push({ pathname: '(tabs)/history' } as any);
  };

  if (!route) {
    return <EmptyState title="Route not found" subtitle="That route might have been removed." ctaText="Back to Home" onPress={() => router.push({ pathname: '/' } as any)} />;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back" style={{ paddingVertical: 8, marginBottom: 8 }}>
        <Ionicons name="arrow-back" size={22} color={arrowColor} />
      </TouchableOpacity>
      <Text style={styles.name}>{route.name}</Text>
      <Text style={styles.meta}>{route.distance} mi • {route.elevation} ft • {route.safety}</Text>
      <View style={styles.tags}>
        {route.tags.map((t: string) => <Text key={t} style={styles.tag}>{t}</Text>)}
      </View>

      <View style={styles.mapPlaceholder}><Text>Map placeholder</Text></View>

      <TouchableOpacity onPress={start} style={styles.startBtn} accessibilityRole="button" accessibilityLabel="Start this route">
        <Text style={styles.startBtnText}>Start Route</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  name: { fontSize: 20, fontWeight: '700' },
  meta: { marginTop: 6, color: '#666' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 12 },
  tag: { backgroundColor: '#eef', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 6, marginBottom: 6 },
  mapPlaceholder: { height: 200, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  startBtn: { backgroundColor: '#10b981', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  startBtnText: { color: '#fff', fontWeight: '700' }
});
