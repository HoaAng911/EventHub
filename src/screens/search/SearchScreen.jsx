import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppIcon from '../../components/common/AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

// Dữ liệu mẫu (Dummy Data) — cấu trúc giống data/events.js để tương thích EventDetailsScreen
const DATA = [
  {
    id: '1',
    title: 'A virtual evening of smooth jazz',
    fullTitle: 'A virtual evening of smooth jazz',
    date: '01',
    month: 'MAY',
    going: 34,
    location: 'Gala Convention Center',
    venue: 'Gala Convention Center',
    dateTime: '1 May, 2021',
    timeRange: 'Saturday, 2:00PM - 5:00PM',
    organizer: 'Melody Studio',
    organizerRole: 'Organiser',
    price: 45,
    description:
      'Enjoy your favorite smooth jazz performances live in a virtual evening with your friends and family.',
    category: 'music',
    imageColor: '#560CCE',
  },
  {
    id: '2',
    title: "Jo malone london's mother's day",
    fullTitle: "Jo malone london's mother's day",
    date: '01',
    month: 'MAY',
    going: 21,
    location: 'Radius Gallery, London',
    venue: 'Radius Gallery',
    dateTime: '1 May, 2021',
    timeRange: 'Saturday, 10:00AM - 4:00PM',
    organizer: 'Jo Malone London',
    organizerRole: 'Organiser',
    price: 60,
    description:
      "Celebrate mother's day with Jo Malone London and enjoy exclusive fragrance workshops and gifts.",
    category: 'food',
    imageColor: '#FFB6C1',
  },
  {
    id: '3',
    title: "Women's leadership conference",
    fullTitle: "Women's leadership conference",
    date: '01',
    month: 'MAY',
    going: 52,
    location: 'Metropolitan Hall, New York',
    venue: 'Metropolitan Hall',
    dateTime: '1 May, 2021',
    timeRange: 'Saturday, 9:00AM - 6:00PM',
    organizer: 'She Leads',
    organizerRole: 'Organiser',
    price: 80,
    description:
      'A full-day conference with inspiring talks and workshops from women leaders across industries.',
    category: 'tech',
    imageColor: '#4B0082',
  },
  {
    id: '4',
    title: 'International kids safe parents night out',
    fullTitle: 'International kids safe parents night out',
    date: '01',
    month: 'MAY',
    going: 18,
    location: 'Hyde Park, London',
    venue: 'Hyde Park',
    dateTime: '1 May, 2021',
    timeRange: 'Saturday, 6:00PM - 10:00PM',
    organizer: 'Family First',
    organizerRole: 'Organiser',
    price: 35,
    description:
      'A fun and safe evening of games and activities for kids while parents enjoy a relaxing night out.',
    category: 'sports',
    imageColor: '#87CEFA',
  },
  {
    id: '5',
    title: 'International gala music festival',
    fullTitle: 'International gala music festival',
    date: '01',
    month: 'MAY',
    going: 40,
    location: 'Main Stage, London',
    venue: 'Main Stage',
    dateTime: '1 May, 2021',
    timeRange: 'Saturday, 4:00PM - 11:00PM',
    organizer: 'Gala Events',
    organizerRole: 'Organiser',
    price: 120,
    description:
      'The biggest music gala of the year with international artists performing live on the main stage.',
    category: 'music',
    imageColor: '#20B2AA',
  },
];


export default function SearchScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');

  const filteredData = DATA.filter((item) => {
    const keyword = searchText.trim().toLowerCase();
    if (!keyword) return true;
    return (
      item.title.toLowerCase().includes(keyword) ||
      item.fullTitle.toLowerCase().includes(keyword) ||
      item.location.toLowerCase().includes(keyword)
    );
  });

  // Hàm render cho từng thẻ sự kiện
  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => navigation.navigate('EventDetails', { event: item })}
      accessibilityRole="button"
    >
      {/* Hình thu nhỏ màu (thay cho ảnh URL) + badge ngày */}
      <View style={[styles.cardImage, { backgroundColor: item.imageColor }]}>
        <View style={styles.dateBadge}>
          <Text style={styles.dateDay}>{item.date}</Text>
          <Text style={styles.dateMonth}>{item.month}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.dateText}>
          {item.date} {item.month} - {item.going} Going
        </Text>
        <Text style={styles.titleText} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.locationRow}>
          <AppIcon type="location" size={13} color={colors.gray} />
          <Text style={styles.locationText} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />

      {/* Header: Nút back & Tiêu đề */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={12}
          accessibilityRole="button"
        >
          <AppIcon type="back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Thanh Tìm kiếm & Nút Filter */}
      <View style={styles.searchSection}>
        <View style={styles.searchInputContainer}>
          <AppIcon type="search" size={20} color={colors.primary} />
          <TextInput
            style={styles.input}
            placeholder="Search..."
            placeholderTextColor={colors.textMuted}
            value={searchText}
            onChangeText={setSearchText}
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>

        <Pressable
          style={styles.filterButton}
          onPress={() => navigation.navigate('Filter')}
          accessibilityRole="button"
        >
          <View style={styles.filterIconCircle}>
            <AppIcon type="sort" size={12} color={colors.primary} />
          </View>
          <Text style={styles.filterText}>Filters</Text>
        </Pressable>
      </View>

      {/* Danh sách các kết quả */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>No events found for "{searchText}"</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Header styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  backButton: {
    marginRight: 16,
    padding: 2,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: colors.text,
  },
  // Search section styles
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.searchBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.text,
    paddingVertical: 0,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.filterPill,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 100,
  },
  filterIconCircle: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: colors.searchDivider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterText: {
    color: colors.white,
    fontSize: 12,
    fontFamily: fontFamilies.medium,
    marginLeft: 6,
  },
  // List & Card styles
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: 'flex-end',
    padding: 6,
    overflow: 'hidden',
  },
  dateBadge: {
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dateDay: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: colors.text,
  },
  dateMonth: {
    fontSize: 9,
    fontFamily: fontFamilies.semiBold,
    color: colors.gray,
    marginTop: 1,
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  dateText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.primary,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  titleText: {
    fontSize: 15,
    fontFamily: fontFamilies.semiBold,
    color: colors.text,
    lineHeight: 20,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  locationText: {
    flex: 1,
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.gray,
    marginLeft: 4,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: fontFamilies.medium,
    color: colors.textMuted,
  },
});
