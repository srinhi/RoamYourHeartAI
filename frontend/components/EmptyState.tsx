// components/EmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function EmptyState({ title, subtitle, ctaText, onPress }: { title: string; subtitle?: string; ctaText?: string; onPress?: () => void; }) {
  return (
    <View style={styles.container} accessibilityRole="summary">
      <View style={styles.illustration} accessible accessibilityLabel="Empty state illustration" />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {ctaText && onPress ? (
        <TouchableOpacity onPress={onPress} style={styles.cta} accessibilityRole="button" accessibilityLabel={ctaText}>
          <Text style={styles.ctaText}>{ctaText}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { padding: 24, alignItems: 'center', justifyContent: 'center' },
  illustration: { width: 140, height: 110, backgroundColor: '#f3f4f6', borderRadius: 16, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', textAlign: 'center' },
  cta: { marginTop: 14, paddingVertical: 12, paddingHorizontal: 16, backgroundColor: '#0a84ff', borderRadius: 12, minWidth: 160, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' }
});
