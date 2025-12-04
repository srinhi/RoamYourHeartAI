// components/HeaderIconButton.tsx
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function HeaderIconButton({ iconName, onPress, accessibilityLabel }: { iconName: string; onPress: () => void; accessibilityLabel?: string }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 8 }} accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? iconName}>
      <Ionicons name={iconName as any} size={20} />
    </TouchableOpacity>
  );
}
