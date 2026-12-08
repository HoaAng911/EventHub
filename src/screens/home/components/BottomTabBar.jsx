import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from '../../../components/common/AppIcon';
import { fontFamilies } from '../../../theme/fonts';

const tabs = [
  { id: 'explore', label: 'Explore', icon: 'explore' },
  { id: 'events', label: 'Events', icon: 'events' },
  { id: 'add', label: '', icon: 'addSquare', isAdd: true },
  { id: 'map', label: 'Map', icon: 'map' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
];

export default function BottomTabBar({ activeTab, onTabPress }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const color = isActive ? '#5669FF' : '#d9d9d9';

        if (tab.isAdd) {
          return (
            <Pressable
              key={tab.id}
              onPress={() => onTabPress?.(tab.id)}
              style={styles.addWrap}
              accessibilityRole="button"
              accessibilityLabel="Add new event"
            >
              <View style={styles.addCircle}>
                <AppIcon type="addSquare" size={24} color="#FFFFFF" />
              </View>
            </Pressable>
          );
        }

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabPress?.(tab.id)}
            style={styles.tabItem}
            accessibilityRole="tab"
          >
            <AppIcon type={tab.icon} size={24} color={color} />
            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F1F8',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  label: {
    fontSize: 12,
    fontFamily: fontFamilies.medium,
    marginTop: 4,
  },
  addWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#5669FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    shadowColor: 'rgba(0,0,0,0.5)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
});

