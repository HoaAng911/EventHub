import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Bottom sheet trắng có thanh kéo + nền mờ (Figma: Share, Invite Friend)
export default function BottomSheet({ visible, onClose, title, children, style }) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close" />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }, style]}>
          <View style={styles.handle} />
          {!!title && <Text style={styles.title}>{title}</Text>}
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 24,
    paddingTop: 6,
  },
  handle: {
    alignSelf: 'center',
    width: 26,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(178,178,178,0.5)',
    marginBottom: 22,
  },
  title: { fontSize: 24, color: colors.text, fontFamily: fontFamilies.medium, marginBottom: 20 },
});
