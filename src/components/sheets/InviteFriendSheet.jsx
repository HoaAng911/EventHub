import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import AppIcon from '../common/AppIcon';
import BottomSheet from '../common/BottomSheet';
import PrimaryButton from '../common/PrimaryButton';
import { friends, getInitials } from '../../data/community';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Figma: "Invite Friend v1" — tìm kiếm, chọn nhiều bạn, nút Invite
export default function InviteFriendSheet({ visible, onClose, onInvite }) {
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(() => new Set(['f1', 'f3', 'f5', 'f7', 'f9']));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? friends.filter((f) => f.name.toLowerCase().includes(q)) : friends;
  }, [query]);

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const invite = () => {
    onInvite?.(friends.filter((f) => selected.has(f.id)));
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Invite Friend" style={{ height: height * 0.9 }}>
      <View style={styles.search}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search"
          placeholderTextColor="rgba(129,147,174,0.7)"
          style={styles.searchInput}
          accessibilityLabel="Search friends"
        />
        <AppIcon type="search" size={18} color={colors.primary} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>No friends found</Text>}
        renderItem={({ item }) => {
          const isSelected = selected.has(item.id);
          return (
            <Pressable
              onPress={() => toggle(item.id)}
              style={styles.row}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
            >
              {item.avatar ? (
                <Image source={item.avatar} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, { backgroundColor: item.color }]}>
                  <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
                </View>
              )}
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.followers}>{item.followers}</Text>
              </View>
              <AppIcon type="checkCircle" size={22} color={isSelected ? colors.primary : '#E5E5E5'} filled={isSelected} />
            </Pressable>
          );
        }}
      />

      <PrimaryButton label={`Invite${selected.size ? ` (${selected.size})` : ''}`} onPress={invite} disabled={!selected.size} style={styles.button} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    paddingHorizontal: 30,
    borderRadius: 100,
    borderWidth: 1.2,
    borderColor: '#F0F0F0',
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text, fontFamily: fontFamilies.regular },
  // minHeight: 0 để list co lại trong sheet (cần cho web) và nút Invite luôn hiển thị
  list: { flex: 1, minHeight: 0, marginTop: 20 },
  listContent: { paddingBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  avatar: { width: 45, height: 45, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.white, fontSize: 15, fontFamily: fontFamilies.semiBold },
  info: { flex: 1, marginLeft: 11 },
  name: { fontSize: 14, color: colors.text, fontFamily: fontFamilies.medium },
  followers: { marginTop: 4, fontSize: 13, color: '#747688', fontFamily: fontFamilies.regular },
  empty: { textAlign: 'center', marginTop: 40, color: '#747688', fontFamily: fontFamilies.regular },
  button: { marginTop: 8 },
});
