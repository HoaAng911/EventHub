import React, { useEffect, useRef, useState } from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/common/ScreenHeader';
import PrimaryButton from '../../components/common/PrimaryButton';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const CODE_LENGTH = 4;
const RESEND_SECONDS = 20;

const formatCountdown = (seconds) => `0:${String(seconds).padStart(2, '0')}`;

// Figma: "Verification" — nhập mã 4 số, đếm ngược gửi lại mã
export default function VerificationScreen({ navigation, route }) {
  const target = route.params?.target || '+1 2620 0323 7631';
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [error, setError] = useState('');
  const inputs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleChange = (index, value) => {
    const typed = value.replace(/\D/g, '');
    const next = [...digits];
    if (!typed) {
      next[index] = '';
      setDigits(next);
      return;
    }
    // Dán/gõ nhiều số một lúc: rải lần lượt sang các ô phía sau
    const chars = typed.length > 1 && digits[index] ? typed.slice(1) : typed;
    let last = index;
    for (let i = 0; i < chars.length && index + i < CODE_LENGTH; i += 1) {
      next[index + i] = chars[i];
      last = index + i;
    }
    setDigits(next);
    setError('');
    if (last < CODE_LENGTH - 1) inputs.current[last + 1]?.focus();
  };

  const handleKeyPress = (index, key) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const submit = () => {
    if (digits.some((d) => !d)) {
      setError('Please enter the 4-digit code.');
      return;
    }
    // Luồng quên mật khẩu quay về Auth, luồng đăng ký vào thẳng Home
    navigation.replace(route.params?.next || 'Home');
  };

  const resend = () => {
    setDigits(Array(CODE_LENGTH).fill(''));
    setSecondsLeft(RESEND_SECONDS);
    inputs.current[0]?.focus();
  };

  return (
    <ImageBackground source={require('../../../assets/images/splash-img.png')} style={styles.flex} resizeMode="cover">
      <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScreenHeader onBack={() => navigation.goBack()} />
        <View style={styles.content}>
          <Text style={styles.title}>Verification</Text>
          <Text style={styles.subtitle}>
            We’ve send you the verification code on {target}
          </Text>

          <View style={styles.codeRow}>
            {digits.map((digit, index) => (
              <TextInput
                key={index}
                ref={(el) => { inputs.current[index] = el; }}
                value={digit}
                onChangeText={(v) => handleChange(index, v)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                onFocus={() => setFocusedIndex(index)}
                keyboardType="number-pad"
                maxLength={CODE_LENGTH}
                selectTextOnFocus
                placeholder="-"
                placeholderTextColor="#DADADA"
                autoFocus={index === 0}
                accessibilityLabel={`Digit ${index + 1}`}
                style={[styles.codeBox, focusedIndex === index && styles.codeBoxFocused]}
              />
            ))}
          </View>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <PrimaryButton label="Continue" onPress={submit} style={styles.button} />

          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Re-send code in </Text>
            {secondsLeft > 0 ? (
              <Text style={styles.countdown}>{formatCountdown(secondsLeft)}</Text>
            ) : (
              <Pressable onPress={resend} accessibilityRole="button" hitSlop={8}>
                <Text style={styles.countdown}>Resend</Text>
              </Pressable>
            )}
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: 28, paddingTop: 20 },
  title: { fontSize: 24, color: colors.text, fontFamily: fontFamilies.medium },
  subtitle: { marginTop: 12, width: 244, fontSize: 15, lineHeight: 25, color: colors.text, fontFamily: fontFamilies.regular },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 27, paddingHorizontal: 7 },
  codeBox: {
    width: 55,
    height: 55,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray3,
    backgroundColor: colors.white,
    textAlign: 'center',
    fontSize: 24,
    color: colors.text,
    fontFamily: fontFamilies.medium,
    outlineStyle: 'none',
  },
  codeBoxFocused: { borderColor: colors.primary },
  error: { marginTop: 12, color: colors.danger, fontSize: 13, textAlign: 'center', fontFamily: fontFamilies.regular },
  button: { marginTop: 40 },
  resendRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  resendText: { fontSize: 15, color: colors.text, fontFamily: fontFamilies.regular },
  countdown: { fontSize: 15, color: colors.primary, fontFamily: fontFamilies.regular },
});
