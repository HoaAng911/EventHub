import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from './AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Nút xanh 271x58 bo 15 có vòng tròn mũi tên bên phải (Figma: "Button- Color")
export default function PrimaryButton({ label, onPress, disabled = false, showArrow = true, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && styles.pressed, style]}
    >
      <Text style={styles.label}>{label}</Text>
      {showArrow && (
        <View style={styles.arrowCircle}>
          <AppIcon type="arrowRight" size={16} color={colors.white} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    width: 271,
    height: 58,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6F7EC9',
    shadowOpacity: 0.25,
    shadowRadius: 17,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  pressed: { opacity: 0.86 },
  disabled: { opacity: 0.5 },
  label: {
    color: colors.white,
    fontSize: 16,
    fontFamily: fontFamilies.medium,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  arrowCircle: {
    position: 'absolute',
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
