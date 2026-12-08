import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const NotificationScreen = ({ navigation }) => {
  // Toggle để demo empty state và có data
  const [hasNotifications, setHasNotifications] = useState(true);

  const notifications = [
    {
      id: '1',
      userName: 'David Silbia',
      avatar: 'https://i.pravatar.cc/150?img=12',
      action: 'invite Jo Malone London',
      time: 'Just now',
      type: 'invite',
    },
    {
      id: '2',
      userName: 'Adnan Safi',
      avatar: 'https://i.pravatar.cc/150?img=33',
      action: 'Started following you',
      time: '5 min ago',
      type: 'follow',
    },
    {
      id: '3',
      userName: 'Joan Baker',
      avatar: 'https://i.pravatar.cc/150?img=45',
      action: 'Invite A virtual evening of Smooth Jazz',
      time: '20 min ago',
      type: 'invite',
    },
    {
      id: '4',
      userName: 'Ronald C. Kinch',
      avatar: 'https://i.pravatar.cc/150?img=52',
      action: 'Like your events',
      time: '1 hr ago',
      type: 'like',
    },
    {
      id: '5',
      userName: 'Clara Tolson',
      avatar: 'https://i.pravatar.cc/150?img=23',
      action: 'Join your Event Gala Music Festival',
      time: '3 hr ago',
      type: 'join',
    },
    {
      id: '6',
      userName: 'Jennifer Fritz',
      avatar: 'https://i.pravatar.cc/150?img=47',
      action: 'Invite you International Kids Safe',
      time: 'Tue, 6:50 pm',
      type: 'invite',
    },
    {
      id: '7',
      userName: 'Eric G. Pickett',
      avatar: 'https://i.pravatar.cc/150?img=60',
      action: 'Started following you',
      time: 'Wed, 3:30 pm',
      type: 'follow',
    },
  ];

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconWrapper}>
        <View style={styles.emptyIconCircle}>
          <AppIcon type="bell" size={40} color={colors.primary} />
        </View>
      </View>
      <Text style={styles.emptyTitle}>No Notifications!</Text>
      <Text style={styles.emptyDescription}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor
      </Text>
    </View>
  );

  const renderNotificationItem = (item) => {
    const isInvite = item.type === 'invite';

    return (
      <View key={item.id} style={styles.notificationItem}>
        <Image source={{ uri: item.avatar }} style={styles.notificationAvatar} />

        <View style={styles.notificationContent}>
          <Text style={styles.notificationText}>
            <Text style={styles.notificationUserName}>{item.userName}</Text>
            <Text style={styles.notificationAction}> {item.action}</Text>
          </Text>

          {isInvite && (
            <View style={styles.notificationActions}>
              <Pressable
                style={styles.rejectButton}
                accessibilityRole="button"
                accessibilityLabel="Reject invitation"
              >
                <Text style={styles.rejectButtonText}>Reject</Text>
              </Pressable>

              <Pressable
                style={styles.acceptButton}
                accessibilityRole="button"
                accessibilityLabel="Accept invitation"
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </Pressable>
            </View>
          )}
        </View>

        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
    );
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
        <Text style={styles.headerTitle}>Notification</Text>
        <Pressable
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="More options"
        >
          <AppIcon type="more-vertical" size={24} color={colors.text} />
        </Pressable>
      </View>

      {hasNotifications ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {notifications.map(renderNotificationItem)}
        </ScrollView>
      ) : (
        renderEmptyState()
      )}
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray3,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: fontFamilies.medium,
    color: colors.text,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 8,
  },
  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIconWrapper: {
    marginBottom: 32,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 24,
    fontFamily: fontFamilies.medium,
    color: colors.text,
    marginBottom: 12,
  },
  emptyDescription: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  // Notification Item
  notificationItem: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray3,
  },
  notificationAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
    marginRight: 12,
  },
  notificationText: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text,
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationUserName: {
    fontFamily: fontFamilies.medium,
    color: colors.text,
  },
  notificationAction: {
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  notificationTime: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.textSecondary,
  },
  notificationActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  rejectButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray3,
  },
  rejectButtonText: {
    fontSize: 12,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  acceptButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  acceptButtonText: {
    fontSize: 12,
    fontFamily: fontFamilies.medium,
    color: colors.white,
  },
});


export default NotificationScreen;



