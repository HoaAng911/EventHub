import React, { useState, useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View, PanResponder } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import AppIcon from '../../components/common/AppIcon';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';
import { categories as dataCategories } from '../../data/events';

// Dùng categories từ data/events.js, map sang icon type có trong AppIcon
const CATEGORIES = dataCategories.map((cat) => ({
  id: cat.id,
  name: cat.label,
  icon: ({ sports: 'basketball', music: 'music', food: 'food', art: 'palette' })[cat.id] || cat.icon,
}));

const TIME_OPTIONS = ['Today', 'Tomorrow', 'This week'];
const PRICE_BARS = [15, 25, 40, 30, 20, 35, 50, 45, 30, 25, 15, 10];
const PRICE_MIN = 0;
const PRICE_MAX = 150;

export default function FilterScreen({ navigation }) {
  const [selectedTime, setSelectedTime] = useState('Tomorrow');
  const [activeCategories, setActiveCategories] = useState(['sports', 'art']);
  const [price, setPrice] = useState({ min: 20, max: 120 });

  // Animation refs
  const categoryScales = useRef({});
  const timeScales = useRef({});
  
  // Slider ref để measure position
  const sliderRef = useRef(null);
  
  // Slider positions and scales
  const minThumbPos = useRef(new Animated.Value((20 / PRICE_MAX) * 100)).current;
  const maxThumbPos = useRef(new Animated.Value((120 / PRICE_MAX) * 100)).current;
  const minThumbScale = useRef(new Animated.Value(1)).current;
  const maxThumbScale = useRef(new Animated.Value(1)).current;

  const toggleCategory = (id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Animate scale
    if (!categoryScales.current[id]) {
      categoryScales.current[id] = new Animated.Value(1);
    }
    
    Animated.sequence([
      Animated.timing(categoryScales.current[id], {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(categoryScales.current[id], {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setActiveCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleTimeSelect = (time) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (!timeScales.current[time]) {
      timeScales.current[time] = new Animated.Value(1);
    }
    
    Animated.sequence([
      Animated.timing(timeScales.current[time], {
        toValue: 0.92,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(timeScales.current[time], {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();

    setSelectedTime(time);
  };

  // PanResponder for min thumb
  const minPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        Animated.spring(minThumbScale, {
          toValue: 1.2,
          friction: 5,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderMove: (e, gestureState) => {
        if (sliderRef.current) {
          sliderRef.current.measure((x, y, width, height, pageX, pageY) => {
            const relativeX = gestureState.moveX - pageX;
            const percentage = Math.max(0, Math.min(100, (relativeX / width) * 100));
            const newPrice = Math.round((percentage / 100) * PRICE_MAX);
            
            // Không cho min vượt quá max - 10
            if (newPrice <= price.max - 10 && newPrice >= PRICE_MIN) {
              minThumbPos.setValue(percentage);
              setPrice((prev) => ({ ...prev, min: newPrice }));
            }
          });
        }
      },
      onPanResponderRelease: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Animated.spring(minThumbScale, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  // PanResponder for max thumb
  const maxPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        Animated.spring(maxThumbScale, {
          toValue: 1.2,
          friction: 5,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderMove: (e, gestureState) => {
        if (sliderRef.current) {
          sliderRef.current.measure((x, y, width, height, pageX, pageY) => {
            const relativeX = gestureState.moveX - pageX;
            const percentage = Math.max(0, Math.min(100, (relativeX / width) * 100));
            const newPrice = Math.round((percentage / 100) * PRICE_MAX);
            
            // Không cho max nhỏ hơn min + 10
            if (newPrice >= price.min + 10 && newPrice <= PRICE_MAX) {
              maxThumbPos.setValue(percentage);
              setPrice((prev) => ({ ...prev, max: newPrice }));
            }
          });
        }
      },
      onPanResponderRelease: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Animated.spring(maxThumbScale, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  const handleReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSelectedTime('Tomorrow');
    setActiveCategories(['sports', 'art']);
    setPrice({ min: 20, max: 120 });
    
    // Reset slider positions with spring animation
    Animated.parallel([
      Animated.spring(minThumbPos, {
        toValue: (20 / PRICE_MAX) * 100,
        friction: 8,
        tension: 40,
        useNativeDriver: false,
      }),
      Animated.spring(maxThumbPos, {
        toValue: (120 / PRICE_MAX) * 100,
        friction: 8,
        tension: 40,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleApply = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // TODO: Apply filters and navigate back
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={styles.backBtn} accessibilityRole="button">
          <AppIcon type="back" size={22} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Filter</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* 1. Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategories.includes(cat.id);
            
            if (!categoryScales.current[cat.id]) {
              categoryScales.current[cat.id] = new Animated.Value(1);
            }
            
            return (
              <Animated.View 
                key={cat.id} 
                style={{ transform: [{ scale: categoryScales.current[cat.id] }] }}
              >
                <Pressable style={styles.categoryItem} onPress={() => toggleCategory(cat.id)} accessibilityRole="button">
                  <View style={[styles.iconCircle, isSelected ? styles.iconCircleActive : styles.iconCircleInactive]}>
                    <AppIcon type={cat.icon} size={24} color={isSelected ? colors.white : colors.gray4} />
                  </View>
                  <Text style={[styles.categoryText, isSelected && styles.categoryTextActive]}>{cat.name}</Text>
                </Pressable>
              </Animated.View>
            );
          })}
        </ScrollView>

        {/* 2. Time & Date */}
        <Text style={styles.sectionTitle}>Time & Date</Text>
        <View style={styles.timeRow}>
          {TIME_OPTIONS.map((time) => {
            const isSelected = selectedTime === time;
            
            if (!timeScales.current[time]) {
              timeScales.current[time] = new Animated.Value(1);
            }
            
            return (
              <Animated.View 
                key={time}
                style={{ 
                  flex: 1,
                  transform: [{ scale: timeScales.current[time] }] 
                }}
              >
                <Pressable
                  style={[styles.timeButton, isSelected && styles.timeButtonActive]}
                  onPress={() => handleTimeSelect(time)}
                  accessibilityRole="button"
                >
                  <Text style={[styles.timeButtonText, isSelected && styles.timeButtonTextActive]}>{time}</Text>
                </Pressable>
              </Animated.View>
            );
          })}
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.selectRow,
            pressed && { backgroundColor: colors.surface, transform: [{ scale: 0.98 }] }
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            // TODO: Open calendar picker
          }} 
          accessibilityRole="button"
        >
          <View style={styles.selectLeft}>
            <View style={styles.selectIconBg}>
              <AppIcon type="calendar" size={18} color={colors.primary} />
            </View>
            <Text style={styles.selectTextMuted}>Choose from calendar</Text>
          </View>
          <AppIcon type="chevronRight" size={18} color={colors.primary} />
        </Pressable>

        {/* 3. Location */}
        <Text style={styles.sectionTitle}>Location</Text>
        <Pressable 
          style={({ pressed }) => [
            styles.selectRow,
            pressed && { backgroundColor: colors.surface, transform: [{ scale: 0.98 }] }
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            // TODO: Open location picker
          }} 
          accessibilityRole="button"
        >
          <View style={styles.selectLeft}>
            <View style={styles.selectIconBg}>
              <AppIcon type="location" size={18} color={colors.primary} />
            </View>
            <Text style={styles.selectText}>New York, USA</Text>
          </View>
          <AppIcon type="chevronRight" size={18} color={colors.primary} />
        </Pressable>

        {/* 4. Price range */}
        <View style={styles.priceHeader}>
          <Text style={styles.sectionTitle}>Select price range</Text>
          <Text style={styles.priceValue}>${price.min}-${price.max}</Text>
        </View>

        <View style={styles.sliderBlock}>
          <View style={styles.histogram}>
            {PRICE_BARS.map((h, i) => {
              const minPercentage = (price.min / PRICE_MAX) * 100;
              const maxPercentage = (price.max / PRICE_MAX) * 100;
              const barPercentage = (i / (PRICE_BARS.length - 1)) * 100;
              const active = barPercentage >= minPercentage && barPercentage <= maxPercentage;
              
              return (
                <View key={i} style={[styles.bar, { height: h }, active ? styles.barActive : styles.barInactive]} />
              );
            })}
          </View>
          
          <View 
            ref={sliderRef}
            style={styles.trackBg}
          >
            <Animated.View 
              style={[
                styles.trackActive, 
                {
                  left: minThumbPos.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%']
                  }),
                  right: maxThumbPos.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['100%', '0%']
                  })
                }
              ]} 
            />
            
            {/* Min Thumb */}
            <Animated.View 
              {...minPanResponder.panHandlers}
              style={[
                styles.thumb, 
                {
                  left: minThumbPos.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%']
                  })
                }
              ]}
            >
              <AppIcon type="sort" size={12} color={colors.primary} />
            </Animated.View>
            
            {/* Max Thumb */}
            <Animated.View 
              {...maxPanResponder.panHandlers}
              style={[
                styles.thumb, 
                {
                  left: maxThumbPos.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%']
                  })
                }
              ]}
            >
              <AppIcon type="sort" size={12} color={colors.primary} />
            </Animated.View>
          </View>
        </View>

        {/* 5. Action buttons */}
        <View style={styles.actionRow}>
          <Pressable style={styles.resetBtn} onPress={handleReset} accessibilityRole="button">
            <Text style={styles.resetBtnText}>RESET</Text>
          </Pressable>
          <Pressable style={styles.applyBtn} onPress={handleApply} accessibilityRole="button">
            <Text style={styles.applyBtnText}>APPLY</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: fontFamilies.bold,
    color: colors.text,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: fontFamilies.bold,
    color: colors.text,
    marginBottom: 12,
  },
  // Categories
  categoriesContent: {
    paddingRight: 20,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircleActive: {
    backgroundColor: colors.primary,
  },
  iconCircleInactive: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.gray3,
  },
  categoryText: {
    fontSize: 13,
    color: colors.gray,
    fontFamily: fontFamilies.medium,
  },
  categoryTextActive: {
    color: colors.text,
  },
  // Time & Date
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  timeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray3,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  timeButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeButtonText: {
    fontSize: 13,
    color: colors.gray4,
    fontFamily: fontFamilies.medium,
  },
  timeButtonTextActive: {
    color: colors.white,
    fontFamily: fontFamilies.semiBold,
  },
  // Select rows (calendar, location)
  selectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.gray3,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  selectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectIconBg: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.filterBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  selectText: {
    fontSize: 14,
    color: colors.text,
    fontFamily: fontFamilies.semiBold,
  },
  selectTextMuted: {
    fontSize: 14,
    color: colors.gray4,
    fontFamily: fontFamilies.regular,
  },
  // Price range
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceValue: {
    fontSize: 15,
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
  },
  sliderBlock: {
    marginVertical: 15,
  },
  histogram: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 50,
    paddingHorizontal: 20,
  },
  bar: {
    width: 12,
    borderRadius: 6,
  },
  barActive: {
    backgroundColor: colors.filterBg,
  },
  barInactive: {
    backgroundColor: colors.surface,
  },
  trackBg: {
    height: 3,
    backgroundColor: colors.gray3,
    position: 'relative',
    justifyContent: 'center',
    marginTop: -2,
  },
  trackActive: {
    position: 'absolute',
    height: 3,
    backgroundColor: colors.primary,
  },
  thumb: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    top: -10,
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  // Action buttons
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  resetBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.gray3,
    alignItems: 'center',
    marginRight: 10,
  },
  resetBtnText: {
    fontSize: 14,
    color: colors.text,
    fontFamily: fontFamilies.bold,
  },
  applyBtn: {
    flex: 1.5,
    paddingVertical: 15,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    marginLeft: 10,
  },
  applyBtnText: {
    fontSize: 14,
    color: colors.white,
    fontFamily: fontFamilies.bold,
  },
});

