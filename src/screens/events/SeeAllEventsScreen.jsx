import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import ScreenHeader from '../../components/common/ScreenHeader';
import EventListCard from '../../components/common/EventListCard';
import { allEvents } from '../../data/community';
import { colors } from '../../theme/colors';

// Figma: "See All Events" — danh sách dọc toàn bộ sự kiện
export default function SeeAllEventsScreen({ navigation, route }) {
  const events = route.params?.events || allEvents;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader
        title={route.params?.title || 'Events'}
        onBack={() => navigation.goBack()}
        right={
          <>
            <Pressable onPress={() => navigation.navigate('Search')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Search">
              <AppIcon type="search" size={22} color={colors.text} />
            </Pressable>
            <AppIcon type="more-vertical" size={22} color={colors.text} />
          </>
        }
      />
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EventListCard event={item} onPress={(event) => navigation.navigate('EventDetails', { event })} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  list: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 32 },
  separator: { height: 12 },
});
