import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from './AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Thanh tiêu đề dùng chung (Figma: "Title Bar 2"): nút back, tiêu đề, các nút bên phải
export default function ScreenHeader({ title, onBack, right, color = colors.text }) {
  return (
    <View style={styles.bar}>
      {onBack ? (
        <Pressable onPress={onBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Back" style={styles.back}>
          <AppIcon type="back" size={22} color={color} />
        </Pressable>
      ) : null}
      {!!title && <Text style={[styles.title, { color }]} numberOfLines={1}>{title}</Text>}
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    height: 52,
  },
  back: { marginRight: 11 },
  title: { flex: 1, fontSize: 24, fontFamily: fontFamilies.medium },
  right: { flexDirection: 'row', alignItems: 'center', gap: 16, marginLeft: 'auto' },
});
