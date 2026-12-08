import React, { useState } from 'react';
import { FlatList, Platform, Pressable, ScrollView, StatusBar as RNStatusBar, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AppIcon from '../../components/common/AppIcon';
import CategoryPill from './components/CategoryPill';
import EventCard from './components/EventCard';
import InviteCard from './components/InviteCard';
import BottomTabBar from './components/BottomTabBar';
import { categories, upcomingEvents, nearbyEvents } from '../../data/events';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0;

function MainContent({ onEventPress, onSeeAll }) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        <Pressable accessibilityRole="button" onPress={onSeeAll}><Text style={styles.seeAll}>See All</Text></Pressable>
      </View>
      <FlatList data={upcomingEvents} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventsListContent} keyExtractor={(item) => item.id} renderItem={({ item }) => <EventCard event={item} onPress={onEventPress} />} />
      <InviteCard />
      <View style={[styles.sectionHeader, { marginTop: 24 }]}>
        <Text style={styles.sectionTitle}>Nearby You</Text>
        <Pressable accessibilityRole="button" onPress={onSeeAll}><Text style={styles.seeAll}>See All</Text></Pressable>
      </View>
      <FlatList data={nearbyEvents} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventsListContent} keyExtractor={(item) => item.id} renderItem={({ item }) => <EventCard event={item} onPress={onEventPress} />} />
    </>
  );
}

export default function HomeScreen({ navigation, onOpenMenu }) {
  const [activeCategory, setActiveCategory] = useState('music');
  const [activeTab, setActiveTab] = useState('explore');

  const handleEventPress = (event) => {
    navigation.navigate('EventDetails', { event });
  };

  const handleTabPress = (tab) => {
    // Các tab khác mở màn riêng nên giữ highlight ở Explore khi quay lại
    const routes = { events: 'Events', map: 'MapView', profile: 'MyProfile' };
    if (routes[tab]) {
      navigation.navigate(routes[tab]);
      return;
    }
    setActiveTab(tab);
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar style="light" />
      {/* Header tím theo target: chứa header + search + categories, bo góc dưới 40 */}
      <View style={[styles.purpleHeader, { paddingTop: STATUS_BAR_HEIGHT }]}>
        <View style={styles.header}>
          <Pressable onPress={onOpenMenu} hitSlop={12} accessibilityRole="button">
            <AppIcon type="menu" size={24} color="#FFFFFF" />
          </Pressable>
          <View style={styles.locationBlock}>
            <View style={styles.locationRow}>
              <Text style={styles.locationCaption}>Current Location</Text>
              <AppIcon type="chevronDown" size={14} color="rgba(255,255,255,0.65)" />
            </View>
            <Text style={styles.locationText}>New York, USA</Text>
          </View>
          <Pressable 
            onPress={() => navigation.navigate('Notification')} 
            hitSlop={12} 
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <View style={styles.bellCircle}>
              <AppIcon type="bell" size={18} color="#FFFFFF" />
              <View style={styles.bellDot} />
            </View>
          </Pressable>
        </View>
        <View style={styles.searchRow}>
          <Pressable style={styles.searchPill} accessibilityRole="button" onPress={() => navigation.navigate('Search')}>
            <AppIcon type="search" size={22} color="#FFFFFF" />
            <View style={styles.searchDivider} />
            <Text style={styles.searchPlaceholder}>Search...</Text>
          </Pressable>
          <Pressable style={styles.filterBtn} accessibilityRole="button" onPress={() => navigation.navigate('Filter')}>
            <View style={styles.filterIconCircle}>
              <AppIcon type="sort" size={12} color={colors.primary} />
            </View>
            <Text style={styles.filterText}>Filters</Text>
          </Pressable>
        </View>
        <View style={styles.categoriesWrap}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent} style={styles.categoriesScroll}>
            {categories.map((cat) => (<CategoryPill key={cat.id} label={cat.label} color={cat.color} icon={cat.icon} isActive={activeCategory === cat.id} onPress={() => setActiveCategory(cat.id)} />))}
          </ScrollView>
        </View>
      </View>
      <FlatList data={[]} renderItem={null} ListHeaderComponent={<MainContent onEventPress={handleEventPress} onSeeAll={() => navigation.navigate('SeeAllEvents')} />} contentContainerStyle={{ paddingBottom: 10 }} showsVerticalScrollIndicator={false} />
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  purpleHeader: {
    backgroundColor: colors.headerPurple,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  locationBlock: { alignItems: 'center' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  locationCaption: { fontSize: 12, color: colors.white2, fontFamily: fontFamilies.regular },
  locationText: { fontSize: 13, fontFamily: fontFamilies.semiBold, color: '#FFFFFF', marginTop: 2 },
  bellCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.bellCircle, alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: -2, right: -2, width: 10, height: 10, borderRadius: 5, backgroundColor: colors.bellDot, borderWidth: 2, borderColor: colors.bellCircle },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16, gap: 12 },
  searchPill: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  searchDivider: { width: 1, height: 18, marginHorizontal: 12, backgroundColor: colors.searchDivider },
  searchPlaceholder: { fontSize: 15, color: colors.searchDivider, fontFamily: fontFamilies.regular },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.filterPill, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 100 },
  filterIconCircle: { width: 19, height: 19, borderRadius: 10, backgroundColor: colors.searchDivider, alignItems: 'center', justifyContent: 'center' },
  filterText: { fontSize: 14, fontFamily: fontFamilies.medium, color: '#FFFFFF', marginLeft: 8 },
  categoriesWrap: { marginBottom: -14 },
  categoriesScroll: { maxHeight: 48 },
  categoriesContent: { paddingHorizontal: 16, paddingBottom: 4 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontFamily: fontFamilies.bold, color: colors.text },
  seeAll: { fontSize: 14, fontFamily: fontFamilies.medium, color: colors.gray },
  eventsListContent: { paddingLeft: 20, paddingRight: 4 },
});
