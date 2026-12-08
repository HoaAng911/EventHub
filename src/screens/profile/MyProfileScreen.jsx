import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const MyProfileScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('ABOUT');

  // Dummy data - bạn có thể thay đổi thành data thật
  const userData = {
    name: 'Ashfak Sayem',
    avatar: 'https://i.pravatar.cc/150?img=12',
    following: 350,
    followers: 346,
  };

  const aboutText = "Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Read More";

  const interests = [
    { label: 'Games Online', color: '#F97316' },
    { label: 'Concert', color: '#EF4444' },
    { label: 'Music', color: '#8B5CF6' },
    { label: 'Art', color: '#06B6D4' },
    { label: 'Movie', color: '#10B981' },
    { label: 'Others', color: '#3B82F6' },
  ];

  const events = [
    {
      id: '1',
      title: 'A virtual evening of smooth jazz',
      date: '1ST MAY - SAT - 2:00 PM',
      location: 'Gala Convention Center',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    },
    {
      id: '2',
      title: "Jo malone london's mother's day",
      date: '1ST MAY - SAT - 2:00 PM',
      location: 'Radius Gallery • Santa Cruz',
      image: 'https://images.unsplash.com/photo-1522057306606-c2e0e2d5e1e7?w=400',
    },
    {
      id: '3',
      title: "Women's leadership conference",
      date: '1ST MAY - SAT - 2:00 PM',
      location: 'Lot 13 • Oakland',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
    },
  ];

  const reviews = [
    {
      id: '1',
      userName: 'Rocks Velkeinjen',
      avatar: 'https://i.pravatar.cc/150?img=33',
      rating: 5,
      date: '10 Feb',
      comment: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
      id: '2',
      userName: 'Angelina Zolly',
      avatar: 'https://i.pravatar.cc/150?img=45',
      rating: 4,
      date: '10 Feb',
      comment: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
      id: '3',
      userName: 'Zenifero Bolex',
      avatar: 'https://i.pravatar.cc/150?img=52',
      rating: 5,
      date: '10 Feb',
      comment: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
  ];

  const renderTabContent = () => {
    if (activeTab === 'ABOUT') {
      return (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>{aboutText}</Text>

          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>Interest</Text>
            <Pressable>
              <AppIcon type="edit" size={20} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.interestGrid}>
            {interests.map((item, index) => (
              <View key={index} style={[styles.interestPill, { backgroundColor: item.color }]}>
                <Text style={styles.interestText}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    } else if (activeTab === 'EVENT') {
      return (
        <View style={styles.tabContent}>
          {events.map((event) => (
            <View key={event.id} style={styles.eventCard}>
              <Image source={{ uri: event.image }} style={styles.eventImage} />
              <View style={styles.eventInfo}>
                <Text style={styles.eventDate}>{event.date}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <View style={styles.eventLocationRow}>
                  <AppIcon type="location" size={16} color={colors.textSecondary} />
                  <Text style={styles.eventLocation}>{event.location}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      );
    } else if (activeTab === 'REVIEWS') {
      return (
        <View style={styles.tabContent}>
          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />
                <View style={styles.reviewUserInfo}>
                  <Text style={styles.reviewUserName}>{review.userName}</Text>
                  <View style={styles.reviewRatingRow}>
                    {[...Array(5)].map((_, i) => (
                      <AppIcon 
                        key={i} 
                        type="star" 
                        size={14} 
                        color={i < review.rating ? '#FFD700' : colors.gray3} 
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewDate}>{review.date}</Text>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <AppIcon type="back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Profile</Text>
        <Pressable 
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="More options"
        >
          <AppIcon type="more-vertical" size={24} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: userData.avatar }} 
              style={styles.avatar}
            />
          </View>
          
          <Text style={styles.userName}>{userData.name}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userData.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userData.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <Pressable style={styles.editButton} accessibilityRole="button">
            <AppIcon type="edit" size={18} color={colors.primary} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          <Pressable
            style={[styles.tab, activeTab === 'ABOUT' && styles.tabActive]}
            onPress={() => setActiveTab('ABOUT')}
            accessibilityRole="tab"
          >
            <Text style={[styles.tabText, activeTab === 'ABOUT' && styles.tabTextActive]}>
              ABOUT
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === 'EVENT' && styles.tabActive]}
            onPress={() => setActiveTab('EVENT')}
            accessibilityRole="tab"
          >
            <Text style={[styles.tabText, activeTab === 'EVENT' && styles.tabTextActive]}>
              EVENT
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === 'REVIEWS' && styles.tabActive]}
            onPress={() => setActiveTab('REVIEWS')}
            accessibilityRole="tab"
          >
            <Text style={[styles.tabText, activeTab === 'REVIEWS' && styles.tabTextActive]}>
              REVIEWS
            </Text>
          </Pressable>
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: fontFamilies.medium,
    color: colors.text,
  },
  menuButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: 'hidden',
    marginBottom: 16,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontSize: 24,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statNumber: {
    fontSize: 16,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.gray3,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    gap: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: colors.primary,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.gray3,
    paddingHorizontal: 24,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 24,
  },
  interestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  interestGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  interestPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  interestText: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.white,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 40,
  },
  // Event Card Styles
  eventCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.gray3,
  },
  eventImage: {
    width: 100,
    height: 100,
  },
  eventInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  eventDate: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.primary,
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 8,
  },
  eventLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventLocation: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  // Review Card Styles
  reviewCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.gray3,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  reviewAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  reviewUserInfo: {
    flex: 1,
  },
  reviewUserName: {
    fontSize: 16,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 4,
  },
  reviewRatingRow: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewDate: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  reviewComment: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default MyProfileScreen;
