// screens/Home.tsx
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import FilterChip from '../components/FilterChip';
import RouteCard from '../components/RouteCard';
import { useApp } from '../navigation/AppContext';

export default function Home() {
  const router = useRouter();
  const { routes, startRoute, sessions } = useApp();
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filters = ['< 10 min', '10–15 min', '15–30 min', '> 30 min', 'Loop', 'No loop'];

  const filtered = useMemo(() => {
    if (selectedFilters.length === 0) return routes;
    return routes.filter(r => {
      const estMin = Math.round(r.distance * 10);
      const matchTime = (
        (selectedFilters.includes('< 10 min') && estMin < 10) ||
        (selectedFilters.includes('10–15 min') && estMin >= 10 && estMin <= 15) ||
        (selectedFilters.includes('15–30 min') && estMin > 15 && estMin <= 30) ||
        (selectedFilters.includes('> 30 min') && estMin > 30)
      );
      const wantLoop = selectedFilters.includes('Loop');
      const wantNoLoop = selectedFilters.includes('No loop');
      const matchLoop = (!wantLoop && !wantNoLoop) || (wantLoop && r.tags.includes('Loop')) || (wantNoLoop && r.tags.includes('No loop'));
      const hasTimeSelection = ['< 10 min','10–15 min','15–30 min','> 30 min'].some(f => selectedFilters.includes(f));
      return (hasTimeSelection ? matchTime : true) && matchLoop;
    });
  }, [routes, selectedFilters]);

  const generate = async () => {
    setIsGenerating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location access is required to generate routes.');
        setIsGenerating(false);
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      console.log('Generating route from:', latitude, longitude);
      let distanceMiles = 2.0;
      if (selectedFilters.includes('< 10 min')) distanceMiles = 0.8;
      else if (selectedFilters.includes('10–15 min')) distanceMiles = 1.2;
      else if (selectedFilters.includes('15–30 min')) distanceMiles = 2.0;
      else if (selectedFilters.includes('> 30 min')) distanceMiles = 3.0;
      const response = await fetch('http://100.69.122.22:3000/api/generate-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat: latitude, lon: longitude, distanceMiles: distanceMiles })
      });
      const data = await response.json();
      if (!data.success) {
        Alert.alert('Route Generation Failed', data.error || 'Could not generate route.');
        setIsGenerating(false);
        return;
      }
      console.log('Route generated:', data.route.distance, 'mi');
      Alert.alert('Route Generated!', `Distance: ${data.route.distance.toFixed(2)} mi\nTime: ${data.route.estimatedTime} min\nPoints: ${data.route.pointsInRoute}`, [{ text: 'OK' }]);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Connection Error', 'Could not connect to routing service. Make sure backend is running.');
    } finally {
      setIsGenerating(false);
    }
  };

  const start = () => {
    if (!selectedRouteId) {
      Alert.alert('No route selected', 'Please select a route from Suggested routes or Generate one first.');
      return;
    }
    startRoute(selectedRouteId);
    Alert.alert('Map Route Started');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heroTitle}>Pick a route and go</Text>
      <View style={styles.actionsRow}>
        <TouchableOpacity style={[styles.primaryBtn, isGenerating && styles.primaryBtnDisabled]} accessibilityRole="button" accessibilityLabel="Generate a route" onPress={generate} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <ActivityIndicator color="#fff" size="small" style={{ marginRight: 8 }} />
              <Text style={styles.primaryBtnText}>Generating...</Text>
            </>
          ) : (
            <>
              <Ionicons name="sparkles-outline" size={18} style={{ marginRight: 8 }} />
              <Text style={styles.primaryBtnText}>Generate Route</Text>
            </>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} accessibilityRole="button" accessibilityLabel="Start selected route" onPress={start}>
          <Ionicons name="play-outline" size={18} style={{ marginRight: 8 }} />
          <Text style={styles.secondaryBtnText}>Start Route</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick filters</Text>
        <View style={styles.chipsRow}>
          {filters.map(f => (
            <FilterChip key={f} label={f} active={selectedFilters.includes(f)} onPress={() => setSelectedFilters(prev => prev.includes(f) ? prev.filter(p => p !== f) : [...prev, f])} />
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suggested routes</Text>
        {filtered.length === 0 ? (
          <EmptyState title="No suggestions" subtitle="Try adjusting filters to see routes." ctaText="Clear filters" onPress={() => setSelectedFilters([])} />
        ) : (
          filtered.map(r => (
            <Pressable key={r.id} onPress={() => { setSelectedRouteId(r.id); router.push(`/route/${r.id}`); }} accessibilityRole="link">
              <RouteCard route={r} onPress={() => router.push(`/route/${r.id}`)} />
            </Pressable>
          ))
        )}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent</Text>
        {sessions.length === 0 ? (
          <Text style={styles.muted}>No recent sessions — complete a route to see it here.</Text>
        ) : (
          sessions.slice(0, 3).map(s => (
            <View key={s.id} style={styles.recentItem}>
              <Text style={styles.recentTitle}>{s.name}</Text>
              <Text style={styles.muted}>{s.distance} mi • {s.duration} min</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  heroTitle: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  actionsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12, backgroundColor: '#0a84ff', minWidth: 150 },
  primaryBtnDisabled: { opacity: 0.6 },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  secondaryBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: '#0a84ff', marginLeft: 12 },
  secondaryBtnText: { color: '#0a84ff', fontWeight: '700' },
  section: { marginTop: 18 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  muted: { color: '#666' },
  recentItem: { paddingVertical: 8 },
  recentTitle: { fontWeight: '600' }
});