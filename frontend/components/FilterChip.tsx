// components/FilterChip.tsx
import React from 'react';
import { Pressable, Text, StyleSheet, useColorScheme, ViewStyle } from 'react-native';

export default function FilterChip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      accessibilityLabel={`Filter ${label}`}
      style={({ pressed }) => [
        styles.chip,
        isDark && styles.chipDark,
        active && (isDark ? styles.activeDark : styles.active),
        pressed && { opacity: 0.9 },
      ] as ViewStyle}
      hitSlop={8}
    >
      <Text style={[styles.text, isDark && styles.textDark, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: '#e5e7eb', marginRight: 8, marginBottom: 8, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  chipDark: { backgroundColor: '#1f2937', borderColor: '#374151' },
  active: { backgroundColor: '#0a84ff', borderColor: '#0a84ff' },
  activeDark: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  text: { color: '#374151', fontWeight: '600' },
  textDark: { color: '#e5e7eb' },
  textActive: { color: '#fff' }
});
