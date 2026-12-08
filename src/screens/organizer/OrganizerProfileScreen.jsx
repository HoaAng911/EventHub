import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import ScreenHeader from '../../components/common/ScreenHeader';
import EventListCard from '../../components/common/EventListCard';
import { friends, getInitials, organizerProfile } from '../../data/community';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const TABS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'event', label: 'EVENT' },
  { id: 'reviews', label: 'REVIEWS' },
];

function Avatar({ name, size, image, color = '#EDEEFB', textColor = colors.primary }) {
  if (image) {
    return <Image source={image} style={{ width: size, height: size, borderRadius: size / 2 }} accessibilityLabel={name} />;
  }
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}>
      <Text style={[styles.avatarText, { color: textColor, fontSize: size * 0.36 }]}>{getInitials(name)}</Text>
    </View>
  );
}

function AboutTab({ text }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Text style={styles.about} numberOfLines={expanded ? undefined : 4}>
      {text}{' '}
      <Text style={styles.readMore} onPress={() => setExpanded(!expanded)}>
        {expanded ? 'Show less' : 'Read More'}
      </Text>
    </Text>
  );
}

function ReviewItem({ review }) {
  return (
    <View style={styles.review}>
      <Avatar name={review.name} size={34} color={review.color} textColor={colors.white} />
      <View style={styles.reviewBody}>
        <View style={styles.reviewHeader}>
          <Text style={styles.reviewName}>{review.name}</Text>
          <Text style={styles.reviewDate}>{review.date}</Text>
        </View>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <AppIcon key={n} type="star" size={16} color="#FFC53D" filled={n <= review.rating} />
          ))}
        </View>
        <Text style={styles.reviewText}>{review.text}</Text>
      </View>
    </View>
  );
}

// Figma: "Organizer Profile- About / Event / Review" gộp thành một màn có tab
export default function OrganizerProfileScreen({ navigation, route }) {
  // Mở từ Event Details: dùng tên người tổ chức của sự kiện, ảnh lấy từ danh sách bạn bè nếu có
  const organizerName = route.params?.organizer;
  const friend = friends.find((f) => f.name === organizerName);
  const profile = organizerName
    ? { ...organizerProfile, name: organizerName, avatar: friend?.avatar || organizerProfile.avatar }
    : organizerProfile;
  const [activeTab, setActiveTab] = useState(route.params?.tab || 'about');
  const [following, setFollowing] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader
        onBack={() => navigation.goBack()}
        right={<AppIcon type="more-vertical" size={22} color={colors.text} />}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <Avatar name={profile.name} size={96} image={profile.avatar} />
          <Text style={styles.name}>{profile.name}</Text>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{profile.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{profile.followers + (following ? 1 : 0)}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => setFollowing(!following)}
            style={[styles.actionBtn, styles.followBtn]}
            accessibilityRole="button"
          >
            <AppIcon type={following ? 'checkCircle' : 'userPlus'} size={20} color={colors.white} />
            <Text style={styles.followText}>{following ? 'Following' : 'Follow'}</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.messageBtn]} accessibilityRole="button">
            <AppIcon type="message" size={20} color={colors.primary} />
            <Text style={styles.messageText}>Messages</Text>
          </Pressable>
        </View>

        <View style={styles.tabs} accessibilityRole="tablist">
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={styles.tab}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
                <View style={[styles.tabIndicator, active && styles.tabIndicatorActive]} />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.tabContent}>
          {activeTab === 'about' && <AboutTab text={profile.about} />}
          {activeTab === 'event' &&
            profile.events.map((event) => (
              <EventListCard
                key={event.id}
                event={event}
                showLocation={false}
                style={styles.eventCard}
                onPress={(e) => navigation.navigate('EventDetails', { event: e })}
              />
            ))}
          {activeTab === 'reviews' && profile.reviews.map((review) => <ReviewItem key={review.id} review={review} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  scroll: { paddingBottom: 40 },
  profile: { alignItems: 'center', marginTop: 4 },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fontFamilies.semiBold },
  name: { marginTop: 20, fontSize: 24, color: colors.text, fontFamily: fontFamilies.medium },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 9 },
  stat: { alignItems: 'center', width: 70 },
  statValue: { fontSize: 16, lineHeight: 34, color: colors.text, fontFamily: fontFamilies.medium },
  statLabel: { fontSize: 14, lineHeight: 23, color: '#747688', fontFamily: fontFamilies.regular },
  statDivider: { width: 1, height: 32, marginHorizontal: 18, backgroundColor: '#DDDDDD' },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: 17, marginTop: 21, paddingHorizontal: 25 },
  actionBtn: {
    flex: 1,
    maxWidth: 154,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  followBtn: { backgroundColor: colors.primary },
  messageBtn: { backgroundColor: colors.white },
  followText: { fontSize: 16, color: colors.white, fontFamily: fontFamilies.regular },
  messageText: { fontSize: 16, color: colors.primary, fontFamily: fontFamilies.regular },
  tabs: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, marginTop: 30 },
  tab: { alignItems: 'center' },
  tabText: { fontSize: 16, color: '#747688', fontFamily: fontFamilies.regular },
  tabTextActive: { color: colors.primary, fontFamily: fontFamilies.medium },
  tabIndicator: { marginTop: 10, height: 3, width: 58, borderRadius: 12, backgroundColor: 'transparent' },
  tabIndicatorActive: { backgroundColor: colors.primary },
  tabContent: { paddingHorizontal: 24, paddingTop: 20 },
  about: { fontSize: 16, lineHeight: 25, color: '#3C3E56', fontFamily: fontFamilies.regular },
  readMore: { color: colors.primary, fontFamily: fontFamilies.medium },
  eventCard: { marginBottom: 16 },
  review: { flexDirection: 'row', marginBottom: 15 },
  reviewBody: { flex: 1, marginLeft: 16 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewName: { fontSize: 18, lineHeight: 34, color: '#000000', fontFamily: fontFamilies.medium },
  reviewDate: { fontSize: 15, color: '#ADAFBB', fontFamily: fontFamilies.regular },
  stars: { flexDirection: 'row', gap: 4 },
  reviewText: { marginTop: 8, fontSize: 15, lineHeight: 25, color: '#000000', fontFamily: fontFamilies.regular },
});
