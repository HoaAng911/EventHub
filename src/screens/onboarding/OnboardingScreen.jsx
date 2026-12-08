import React, { useCallback, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import OnboardingIllustration from './components/OnboardingIllustration';
import { onboardingSlides } from '../../data/slides';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const DESIGN_WIDTH = 375;
const DESIGN_HEIGHT = 812;
const LAST_SLIDE_INDEX = onboardingSlides.length - 1;

export default function OnboardingScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const scale = width / DESIGN_WIDTH;
  const screenHeight = Math.max(height, DESIGN_HEIGHT * scale);

  const finish = useCallback(() => {
    navigation.replace('Auth');
  }, [navigation]);

  const handleNext = useCallback(() => {
    if (activeIndex === LAST_SLIDE_INDEX) {
      finish();
      return;
    }

    scrollRef.current?.scrollTo({
      x: (activeIndex + 1) * width,
      animated: true,
    });
  }, [activeIndex, finish, width]);

  const handleScrollEnd = (event) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(nextIndex);
  };

  const scaledLayout = {
    screen: { width, height: screenHeight, backgroundColor: colors.white },
    base: { top: 524 * scale },
    artwork: { top: 63 * scale, height: 475 * scale },
    copy: { top: 564 * scale, left: 40 * scale, width: 295 * scale },
    navigation: {
      top: 741 * scale,
      left: 40 * scale,
      width: 295 * scale,
      height: 34 * scale,
    },
    title: { fontSize: 22 * scale, lineHeight: 34 * scale },
    description: {
      marginTop: 16 * scale,
      fontSize: 15 * scale,
      lineHeight: 25 * scale,
    },
    navText: { fontSize: 18 * scale, lineHeight: 34 * scale },
    dot: {
      width: 8 * scale,
      height: 8 * scale,
      borderRadius: 4 * scale,
    },
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar style="dark" translucent />
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
      >
        {onboardingSlides.map((slide) => (
          <View key={slide.id} style={scaledLayout.screen}>
            <View style={[styles.base, scaledLayout.base]} />
            <View style={[styles.artwork, scaledLayout.artwork]}>
              <OnboardingIllustration type={slide.illustration} />
            </View>
            <View style={[styles.copy, scaledLayout.copy]}>
              <Text style={[styles.title, scaledLayout.title]}>{slide.title}</Text>
              <Text style={[styles.description, scaledLayout.description]}>
                {slide.description}
              </Text>
            </View>
            <View style={[styles.navigation, scaledLayout.navigation]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Skip onboarding"
                onPress={finish}
                hitSlop={12}
              >
                <Text style={[styles.navText, scaledLayout.navText]}>Skip</Text>
              </Pressable>
              <View style={styles.dots}>
                {onboardingSlides.map((item, index) => (
                  <View
                    key={item.id}
                    style={[
                      styles.dot,
                      scaledLayout.dot,
                      { opacity: index === activeIndex ? 1 : 0.55 },
                    ]}
                  />
                ))}
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Next onboarding screen"
                onPress={handleNext}
                hitSlop={12}
              >
                <Text style={[styles.navText, scaledLayout.navText]}>Next</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  base: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
  },
  artwork: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  copy: {
    position: 'absolute',
    alignItems: 'center',
  },
  title: {
    color: colors.white,
    fontFamily: fontFamilies.medium,
    textAlign: 'center',
  },
  description: {
    color: colors.white,
    fontFamily: fontFamilies.regular,
    textAlign: 'center',
  },
  navigation: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navText: {
    color: colors.white,
    fontFamily: fontFamilies.medium,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    backgroundColor: colors.white,
  },
});

