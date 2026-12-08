import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import ScreenHeader from '../../components/common/ScreenHeader';
import PrimaryButton from '../../components/common/PrimaryButton';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

// Figma: "Resset Password" — nhập email để nhận mã đặt lại mật khẩu
export default function ResetPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    navigation.navigate('Verification', { target: trimmed, next: 'Auth' });
  };

  return (
    <ImageBackground source={require('../../../assets/images/splash-img.png')} style={styles.flex} resizeMode="cover">
      <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScreenHeader onBack={() => navigation.goBack()} />
        <View style={styles.content}>
          <Text style={styles.title}>Resset Password</Text>
          <Text style={styles.subtitle}>Please enter your email address to request a password reset</Text>

          <View style={[styles.field, !!error && styles.fieldError]}>
            <AppIcon type="mail" size={22} color="#807A7A" />
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); setError(''); }}
              placeholder="abc@email.com"
              placeholderTextColor="#747688"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              onSubmitEditing={submit}
              accessibilityLabel="Email"
            />
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}

          <PrimaryButton label="Send" onPress={submit} style={styles.button} />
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
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    marginTop: 26,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray3,
    backgroundColor: colors.white,
  },
  fieldError: { borderColor: colors.danger },
  input: { flex: 1, marginLeft: 14, fontSize: 14, color: colors.text, fontFamily: fontFamilies.regular },
  error: { marginTop: 8, color: colors.danger, fontSize: 13, fontFamily: fontFamilies.regular },
  button: { marginTop: 40 },
});
