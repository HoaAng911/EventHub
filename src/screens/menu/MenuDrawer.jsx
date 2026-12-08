import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from '../../components/common/AppIcon';
import { fontFamilies } from '../../theme/fonts';
import { menuItems } from '../../data/events';

export default function MenuDrawer({ visible, onClose }) {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.drawer}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AS</Text>
            </View>
          </View>
          <Text style={styles.userName}>Ashfak Sayem</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <Pressable key={item.id} style={styles.menuItem} accessibilityRole="button">
              <AppIcon type={item.icon} size={20} color="#807A7A" />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Upgrade Pro Button */}
        <Pressable style={styles.upgradeBtn} accessibilityRole="button">
          <AppIcon type="crown" size={18} color="#00F8FF" />
          <Text style={styles.upgradeText}>Upgrade Pro</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  drawer: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 280, backgroundColor: '#FFFFFF', paddingTop: 50, paddingHorizontal: 20 },
  profileSection: { alignItems: 'center', marginBottom: 32 },
  avatarWrap: { marginBottom: 12 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#DADADA', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 22, fontFamily: fontFamilies.bold, color: '#FFFFFF' },
  userName: { fontSize: 18, fontFamily: fontFamilies.semiBold, color: '#120D26' },
  menuList: { flex: 1 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14 },
  menuLabel: { fontSize: 14, fontFamily: fontFamilies.medium, color: '#120D26' },
  upgradeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,248,255,0.2)', borderRadius: 14, paddingVertical: 14, gap: 8, marginBottom: 30 },
  upgradeText: { fontSize: 15, fontFamily: fontFamilies.bold, color: '#00F8FF' },
});
