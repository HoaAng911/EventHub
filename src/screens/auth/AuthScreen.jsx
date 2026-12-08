import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import AuthBrand from './components/AuthBrand';
import AuthForm from './components/AuthForm';
import AuthIcon from './components/AuthIcon';
import AuthSocialSection from './components/AuthSocialSection';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/fonts';
import { FAKE_ACCOUNT } from '../../data/demoAccount';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export default function AuthScreen({ navigation, onLogin, onRegister }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const isLogin = mode === 'login';

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setMessage('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmation(false);
  };

  const submit = () => {
    let error = '';

    if (!isLogin && name.trim().length < 2) {
      error = 'Please enter a name with at least 2 characters.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      error = 'Please enter a valid email address.';
    } else if (password.length < 6) {
      error = 'Password must contain at least 6 characters.';
    } else if (!isLogin && password !== confirmPassword) {
      error = 'Passwords do not match.';
    }

    if (error) {
      setMessage(error);
      return;
    }

    if (isLogin) {
      const result = onLogin({ email, password });

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      navigation.replace('Home');
      return;
    }

    onRegister({ name: name.trim(), email, password });
    setEmail(email.trim().toLowerCase());
    setMode('login');
    setPassword('');
    setConfirmPassword('');
    setMessage('');
    // Figma: sau Sign up chuyển sang màn Verification
    navigation.navigate('Verification', { target: email.trim().toLowerCase(), next: 'Home' });
  };

  const loginWithDemo = () => {
    setEmail(FAKE_ACCOUNT.email);
    setPassword(FAKE_ACCOUNT.password);
    setMessage('');
    const result = onLogin({ email: FAKE_ACCOUNT.email, password: FAKE_ACCOUNT.password });

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={[styles.header, !isLogin && styles.headerSignup]}>
            {!isLogin && (
              <Pressable onPress={() => changeMode('login')} style={styles.back} accessibilityRole="button" accessibilityLabel="Back to sign in">
                <AuthIcon type="back" />
              </Pressable>
            )}
            {isLogin && <AuthBrand />}
          </View>
          <AuthForm
            isLogin={isLogin}
            name={name}
            email={email}
            password={password}
            confirmPassword={confirmPassword}
            showPassword={showPassword}
            showConfirmation={showConfirmation}
            rememberMe={rememberMe}
            message={message}
            onNameChange={setName}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onConfirmPasswordChange={setConfirmPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
            onToggleConfirmation={() => setShowConfirmation(!showConfirmation)}
            onToggleRememberMe={() => setRememberMe(!rememberMe)}
            onSubmit={submit}
            onForgotPassword={() => navigation.navigate('ResetPassword')}
          />
          {isLogin && (
            <Pressable onPress={loginWithDemo} style={styles.demoButton} accessibilityRole="button">
              <Text style={styles.demoButtonText}>Đăng nhập nhanh bằng tài khoản demo</Text>
            </Pressable>
          )}
          <AuthSocialSection isLogin={isLogin} onChangeMode={changeMode} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 29, paddingBottom: 28 },
  header: { position: 'relative', width: '100%' },
  headerSignup: { height: 43, marginBottom: 8 },
  back: { position: 'absolute', top: 0, left: 0, width: 43, height: 43, justifyContent: 'center' },
  demoButton: {
    alignSelf: 'center',
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  demoButtonText: { color: colors.primary, fontSize: 14, fontFamily: fontFamilies.semiBold },
});

