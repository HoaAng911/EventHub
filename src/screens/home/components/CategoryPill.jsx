import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import AppIcon from '../../../components/common/AppIcon';
import { fontFamilies } from '../../../theme/fonts';

export default function CategoryPill({ label, color, icon, isActive, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.pill, { backgroundColor: color }, isActive && styles.active]}
      accessibilityRole="button"
    >
      {icon && <AppIcon type={icon} size={22} color="#FFFFFF" />}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 100,
    marginRight: 12,
    gap: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  active: { borderColor: '#FFFFFF' },
  label: { fontSize: 14, fontFamily: fontFamilies.medium, color: '#FFFFFF' },
});

