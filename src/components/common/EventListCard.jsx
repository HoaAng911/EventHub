import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from './AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Thẻ sự kiện dạng ngang (Figma: "Card/Light" 327x106) dùng ở See All Events, Map View, Organizer
export default function EventListCard({ event, onPress, showLocation = true, showBookmark = false, style }) {
  return (
    <Pressable
      onPress={() => onPress?.(event)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      <View style={[styles.thumb, { backgroundColor: event.imageColor || '#FFCD6C' }]}>
        <Image source={event.image} style={styles.thumbImage} resizeMode="cover" />
      </View>
      <View style={styles.body}>
        <View style={styles.dateRow}>
          <Text style={styles.date} numberOfLines={1}>{event.listDate}</Text>
          {showBookmark && <AppIcon type="bookmark" size={16} color="#EB5757" filled />}
        </View>
        <Text style={[styles.title, !showLocation && styles.titleLarge]} numberOfLines={2}>
          {event.fullTitle}
        </Text>
        {showLocation && (
          <View style={styles.locationRow}>
            <AppIcon type="location" size={14} color="#747688" />
            <Text style={styles.location} numberOfLines={1}>{event.location}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 8,
    minHeight: 106,
    shadowColor: '#575C8A',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
  },
  pressed: { opacity: 0.9 },
  thumb: { width: 79, height: 92, borderRadius: 10, overflow: 'hidden' },
  thumbImage: { width: '100%', height: '100%' },
  body: { flex: 1, marginLeft: 18, justifyContent: 'space-between', paddingVertical: 2 },
  dateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  date: { flex: 1, fontSize: 13, color: colors.primary, fontFamily: fontFamilies.regular },
  title: { fontSize: 15, color: colors.text, fontFamily: fontFamilies.medium, lineHeight: 20, marginTop: 4 },
  titleLarge: { fontSize: 18, lineHeight: 25 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  location: { flex: 1, fontSize: 13, color: '#747688', fontFamily: fontFamilies.regular },
});
