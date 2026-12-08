import React from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppIcon from '../common/AppIcon';
import BottomSheet from '../common/BottomSheet';
import { shareTargets } from '../../data/community';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

function TargetIcon({ target }) {
  const isIcon = target.glyph === 'link' || target.glyph === 'message';
  const lightBg = target.id === 'copy';
  return (
    <LinearGradient colors={target.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.icon}>
      {isIcon ? (
        <AppIcon type={target.glyph} size={20} color={lightBg ? '#5D5D5D' : colors.white} />
      ) : (
        <Text style={styles.glyph}>{target.glyph}</Text>
      )}
    </LinearGradient>
  );
}

// Figma: "Share" — bottom sheet "Share with friends" lưới 4x2 + nút cancel
export default function ShareSheet({ visible, onClose, event }) {
  const handlePress = async () => {
    // Dùng Share API của hệ điều hành; các app thật sẽ do người dùng chọn
    try {
      await Share.share({ message: `${event?.fullTitle || 'EventHub event'} — join me on EventHub!` });
    } catch {
      // Người dùng huỷ hoặc nền tảng không hỗ trợ: không cần báo lỗi
    }
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Share with friends">
      <View style={styles.grid}>
        {shareTargets.map((target) => (
          <Pressable key={target.id} onPress={handlePress} style={styles.item} accessibilityRole="button" accessibilityLabel={target.label}>
            <TargetIcon target={target} />
            <Text style={styles.label}>{target.label}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={onClose} style={styles.cancel} accessibilityRole="button">
        <Text style={styles.cancelText}>CANCEL</Text>
      </Pressable>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 22, marginTop: 4 },
  item: { width: '25%', alignItems: 'center' },
  icon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  glyph: { color: colors.white, fontSize: 18, fontFamily: fontFamilies.bold },
  label: { marginTop: 10, fontSize: 13, color: '#3C3E56', fontFamily: fontFamilies.regular },
  cancel: {
    alignSelf: 'center',
    width: 271,
    height: 58,
    marginTop: 34,
    borderRadius: 15,
    backgroundColor: '#EEEEEF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { fontSize: 16, color: '#484646', fontFamily: fontFamilies.medium, letterSpacing: 1 },
});
