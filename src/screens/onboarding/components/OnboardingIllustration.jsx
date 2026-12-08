import React from 'react';
import { Image, StyleSheet } from 'react-native';

const ILLUSTRATIONS = {
  events: require('../../../../assets/images/onboarding-1.png'),
  calendar: require('../../../../assets/images/onboarding-2.png'),
  map: require('../../../../assets/images/onboarding-3.png'),
};

export default function OnboardingIllustration({ type = 'events' }) {
  return (
    <Image
      accessibilityIgnoresInvertColors
      resizeMode="contain"
      source={ILLUSTRATIONS[type] ?? ILLUSTRATIONS.events}
      style={styles.image}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});

