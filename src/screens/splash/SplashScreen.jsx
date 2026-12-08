import React, { useEffect } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LogoMark from '../../components/common/LogoMark';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const SPLASH_DURATION_MS = 1500;

// Figma: "Splash Screen" — logo mark thay chữ "E" của "EventHub" trên nền gradient mờ
export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Onboarding'), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground source={require('../../../assets/images/splash-img.png')} style={styles.root} resizeMode="cover">
      <StatusBar style="dark" />
      <View style={styles.brand} accessibilityRole="header" accessibilityLabel="EventHub">
        <LogoMark width={48} height={51} />
        <Text style={styles.wordmark}>ventHub</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center' },
  wordmark: {
    marginLeft: 8,
    fontSize: 45,
    lineHeight: 56,
    color: colors.textPrimary,
    fontFamily: fontFamilies.medium,
    letterSpacing: -1,
  },
});
