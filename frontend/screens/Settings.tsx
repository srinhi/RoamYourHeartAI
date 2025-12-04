// screens/Settings.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';

export default function Settings() {
  const [metric, setMetric] = useState(false);
  const [locPerm, setLocPerm] = useState(true);
  const [healthPerm, setHealthPerm] = useState(false);
  const [shareLive, setShareLive] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Units</Text>
      <Row label="Use Metric (km)" subtitle="Switch to metric units" value={metric} onChange={setMetric} />

      <Text style={styles.sectionTitle}>Permissions</Text>
      <Row label="Location Access" subtitle="Required for route tracking." value={locPerm} onChange={setLocPerm} />
      <Row label="Health Access" subtitle="For calories and activity sync." value={healthPerm} onChange={setHealthPerm} />

      <Text style={styles.sectionTitle}>Privacy</Text>
      <Row label="Share live location" subtitle="Share temporary location during a route." value={shareLive} onChange={setShareLive} />
      <TouchableOpacity disabled style={styles.disabledBtn}>
        <Text style={styles.disabledText}>Export data (mock)</Text>
      </TouchableOpacity>
      <TouchableOpacity disabled style={styles.disabledBtn}>
        <Text style={styles.disabledText}>Delete account (mock)</Text>
      </TouchableOpacity>
    </View>
  );
}

function Row({ label, subtitle, value, onChange }: { label: string; subtitle?: string; value: boolean; onChange: (v: boolean) => void; }) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 12, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  label: { fontSize: 16 },
  subtitle: { color: '#666', fontSize: 12 },
  disabledBtn: { marginTop: 12, padding: 12, borderRadius: 10, backgroundColor: '#f3f4f6', alignItems: 'center' },
  disabledText: { color: '#999' }
});
