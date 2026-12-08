import React, { useRef, useState } from 'react';
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import EventListCard from '../../components/common/EventListCard';
import { allEvents } from '../../data/community';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const CARD_WIDTH = 327;
const CARD_GAP = 13;

const CATEGORY_TABS = [
  { id: 'sports', label: 'Sports', icon: 'sports', color: colors.sportsOrange },
  { id: 'music', label: 'Music', icon: 'music', color: colors.musicPurple },
  { id: 'food', label: 'Food', icon: 'food', color: colors.foodGreen },
  { id: 'art', label: 'Art', icon: 'art', color: colors.artBlue },
];

// Vị trí pin theo Figma (toạ độ tương đối trên khung 375x812)
const PINS = [
  { id: 'p1', category: 'music', x: 81, y: 267, eventIndex: 0 },
  { id: 'p2', category: 'food', x: 225, y: 193, eventIndex: 1 },
  { id: 'p3', category: 'art', x: 257, y: 337, eventIndex: 2 },
  { id: 'p4', category: 'sports', x: 123, y: 416, eventIndex: 3 },
];

const MAP_IMAGE = require('../../../assets/images/figma/map.png');

function MapPin({ pin, active, onPress }) {
  const tab = CATEGORY_TABS.find((t) => t.id === pin.category);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${tab.label} event`}
      style={[styles.pin, { left: pin.x, top: pin.y }, active && styles.pinActive]}
    >
      <View style={[styles.pinIcon, { backgroundColor: tab.color }]}>
        <AppIcon type={tab.icon} size={16} color={colors.white} />
      </View>
      <View style={styles.pinTail} />
    </Pressable>
  );
}

// Figma: "Map View" — bản đồ, pin sự kiện, danh sách thẻ trượt ngang
export default function MapViewScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const sideInset = Math.max((width - CARD_WIDTH) / 2, 16);

  const focusEvent = (index) => {
    setActiveIndex(index);
    listRef.current?.scrollToIndex({ index, animated: true });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      {/* Ảnh bản đồ export từ Figma (Map View / image 23) */}
      <Image source={MAP_IMAGE} style={[StyleSheet.absoluteFill, { width, height }]} resizeMode="cover" />
      {PINS.map((pin) => (
        <MapPin key={pin.id} pin={pin} active={pin.eventIndex === activeIndex} onPress={() => focusEvent(pin.eventIndex)} />
      ))}

      <SafeAreaView edges={['top']} style={styles.top}>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
              <View style={styles.backChevron}><AppIcon type="back" size={18} color={colors.text} /></View>
            </Pressable>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="rgba(97,102,121,0.5)"
              style={styles.searchInput}
              onSubmitEditing={() => navigation.navigate('Search')}
            />
          </View>
          <Pressable style={styles.squareBtn} accessibilityRole="button" accessibilityLabel="My location">
            <AppIcon type="target" size={22} color={colors.primary} />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {CATEGORY_TABS.map((tab) => (
            <View key={tab.id} style={styles.tab}>
              <AppIcon type={tab.icon} size={18} color={tab.color} />
              <Text style={styles.tabText}>{tab.label}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>

      <View style={styles.bottom}>
        <Pressable style={styles.locateBtn} accessibilityRole="button" accessibilityLabel="Filter" onPress={() => navigation.navigate('Filter')}>
          <View style={styles.filterCircle}>
            <AppIcon type="filter" size={16} color={colors.white} />
          </View>
        </Pressable>
        <FlatList
          ref={listRef}
          data={allEvents}
          horizontal
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + CARD_GAP}
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: sideInset }}
          getItemLayout={(_, index) => ({ length: CARD_WIDTH + CARD_GAP, offset: (CARD_WIDTH + CARD_GAP) * index, index })}
          onMomentumScrollEnd={(e) => setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / (CARD_WIDTH + CARD_GAP)))}
          renderItem={({ item }) => (
            <EventListCard
              event={item}
              style={styles.card}
              showBookmark
              onPress={(event) => navigation.navigate('EventDetails', { event })}
            />
          )}
        />
      </View>
    </View>
  );
}

const shadow = {
  shadowColor: '#D3D1D8',
  shadowOpacity: 0.5,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 10 },
  elevation: 4,
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F9F9F9' },
  top: { position: 'absolute', top: 0, left: 0, right: 0 },
  searchRow: { flexDirection: 'row', paddingHorizontal: 25, paddingTop: 12, gap: 12 },
  searchBox: {
    flex: 1,
    height: 51,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: colors.white,
    ...shadow,
  },
  backChevron: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 14, color: colors.text, fontFamily: fontFamilies.regular },
  squareBtn: {
    width: 51,
    height: 51,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  tabs: { paddingHorizontal: 25, paddingVertical: 20, gap: 10 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 107,
    backgroundColor: colors.white,
    gap: 8,
    shadowColor: '#ADAFBB',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tabText: { fontSize: 16, color: '#8A8D9F', fontFamily: fontFamilies.regular },
  pin: { position: 'absolute', alignItems: 'center' },
  pinActive: { transform: [{ scale: 1.15 }] },
  pinIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  pinTail: {
    width: 10,
    height: 10,
    marginTop: -6,
    backgroundColor: colors.white,
    transform: [{ rotate: '45deg' }],
  },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 32 },
  locateBtn: {
    alignSelf: 'flex-end',
    marginRight: 25,
    marginBottom: 38,
    width: 51,
    height: 51,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  filterCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: CARD_WIDTH,
    marginRight: CARD_GAP,
    shadowColor: '#493E83',
    shadowOpacity: 0.12,
    shadowRadius: 32,
    shadowOffset: { width: 0, height: 16 },
  },
});
