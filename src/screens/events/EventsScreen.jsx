import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import AppIcon from '../../components/common/AppIcon';
import ScreenHeader from '../../components/common/ScreenHeader';
import PrimaryButton from '../../components/common/PrimaryButton';
import EventListCard from '../../components/common/EventListCard';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const TABS = [
  { id: 'upcoming', label: 'UPCOMING' },
  { id: 'past', label: 'PAST EVENTS' },
];

// Minh hoạ lịch trong vòng tròn (Figma: "Empty Events" / schedule)
function EmptyIllustration() {
  return (
    <View style={styles.illustration}>
      <Svg width={202} height={202} viewBox="0 0 202 202">
        <Circle cx="101" cy="101" r="101" fill="#EBF5FC" />
        <Rect x="48" y="52" width="106" height="98" rx="12" fill="#FFFFFF" stroke="#5669FF" strokeWidth="3" />
        <Rect x="48" y="52" width="106" height="26" rx="12" fill="#F0635A" />
        <Path d="M72 42v20M130 42v20" stroke="#120D26" strokeWidth="5" strokeLinecap="round" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <Rect
              key={`${row}-${col}`}
              x={62 + col * 22}
              y={90 + row * 18}
              width="12"
              height="10"
              rx="2"
              fill="#3D56F0"
            />
          )),
        )}
        <Circle cx="146" cy="142" r="22" fill="#FFFFFF" stroke="#5669FF" strokeWidth="3" />
        <Path d="M146 130v12l8 6" stroke="#5669FF" strokeWidth="3" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

// Figma: "Empty Events" — tab UPCOMING / PAST EVENTS, trạng thái rỗng + nút Explore
export default function EventsScreen({ navigation, route }) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const lists = route.params?.lists || { upcoming: [], past: [] };
  const data = lists[activeTab] || [];
  const isUpcoming = activeTab === 'upcoming';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader
        title="Events"
        onBack={() => navigation.goBack()}
        right={<AppIcon type="more-vertical" size={22} color={colors.text} />}
      />

      <View style={styles.segment} accessibilityRole="tablist">
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[styles.segmentItem, active && styles.segmentItemActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, data.length === 0 && styles.listEmpty]}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => (
          <EventListCard event={item} onPress={(event) => navigation.navigate('EventDetails', { event })} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <EmptyIllustration />
            <Text style={styles.emptyTitle}>{isUpcoming ? 'No Upcoming Event' : 'No Past Event'}</Text>
            <Text style={styles.emptyText}>Lorem ipsum dolor sit amet, consectetur</Text>
          </View>
        }
      />

      <PrimaryButton label="Explore Events" onPress={() => navigation.navigate('SeeAllEvents')} style={styles.button} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  segment: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: 295,
    height: 45,
    padding: 5,
    marginTop: 20,
    borderRadius: 100,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  segmentItem: { flex: 1, borderRadius: 100, alignItems: 'center', justifyContent: 'center' },
  segmentItemActive: {
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  segmentText: { fontSize: 15, color: '#9B9B9B', fontFamily: fontFamilies.regular },
  segmentTextActive: { color: colors.primary },
  list: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 24 },
  listEmpty: { flexGrow: 1, justifyContent: 'center' },
  empty: { alignItems: 'center', paddingHorizontal: 30 },
  illustration: { marginBottom: 31 },
  emptyTitle: { fontSize: 24, color: colors.text, fontFamily: fontFamilies.medium, textAlign: 'center' },
  emptyText: { marginTop: 13, fontSize: 16, lineHeight: 25, color: '#747688', fontFamily: fontFamilies.regular, textAlign: 'center' },
  button: { marginBottom: 24 },
});
