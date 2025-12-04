// screens/Profile.tsx
import React, { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Badge from '../components/Badge';
import StatCard from '../components/StatCard';
import { useApp } from '../navigation/AppContext';

export default function Profile() {
  const { profile, badges, stats, updateProfile } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);

  const save = () => {
    updateProfile({ name });
    setEditing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: profile.avatar }}
          style={styles.avatar}
          accessibilityLabel="Avatar"
        />
        {editing ? (
          <TextInput value={name} onChangeText={setName} style={styles.input} accessibilityLabel="Edit name" />
        ) : (
          <Text style={styles.name}>{profile.name}</Text>
        )}
        <TouchableOpacity onPress={() => (editing ? save() : setEditing(true))} style={styles.editBtn} accessibilityRole="button" accessibilityLabel={editing ? 'Save profile' : 'Edit profile'}>
          <Text style={styles.editBtnText}>{editing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Badges</Text>
      <View style={styles.grid}>
        {badges.map(b => <Badge key={b.id} badge={b} />)}
      </View>

      <Text style={styles.sectionTitle}>Stats</Text>
      <View style={styles.statsRow}>
        <StatCard label="Unique routes" value={String(stats.uniqueRoutes)} />
        <StatCard label="Total routes" value={String(stats.totalRoutes)} />
        <StatCard label="Longest (mi)" value={String(stats.longest)} />
      </View>

      <Text style={styles.sectionTitle}>Health</Text>
      <Text style={styles.muted}>Connect to your Health provider to sync calories (mock)</Text>
      <Button title="Connect Health (mock)" onPress={() => alert('Mock connect: success')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 32 },
  header: { alignItems: 'center', marginBottom: 20, marginTop: 24 },
  avatar: { width: 112, height: 112, borderRadius: 56, backgroundColor: '#ddd', marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  name: { fontSize: 20, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#e5e7eb', padding: 8, borderRadius: 8, width: '70%', marginBottom: 8 },
  editBtn: { marginTop: 8, backgroundColor: '#0ea5e9', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  editBtnText: { color: '#fff', fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  muted: { color: '#666', marginBottom: 8 }
});
