import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import AuthField from './AuthField';
import AuthIcon from './AuthIcon';
import { colors } from '../../../theme/colors';
import { fontFamilies } from '../../../theme/fonts';

export default function AuthForm({
  isLogin,
  name,
  email,
  password,
  confirmPassword,
  showPassword,
  showConfirmation,
  rememberMe,
  message,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onTogglePassword,
  onToggleConfirmation,
  onToggleRememberMe,
  onSubmit,
  onForgotPassword,
}) {
  const isSuccessMessage = message.startsWith('Account created');

  return (
    <View style={styles.formArea}>
      {/* Chỉ hiển thị Title Sign in ở màn hình Login, Sign up sẽ hiển thị ngoài Header */}
      {isLogin && <Text style={styles.title}>Sign in</Text>}

      {!isLogin && (
        <AuthField
          value={name}
          onChangeText={onNameChange}
          placeholder="Full name"
          type="person"
          autoCapitalize="words"
        />
      )}
      <AuthField
        value={email}
        onChangeText={onEmailChange}
        placeholder="abc@email.com"
        type="mail"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AuthField
        value={password}
        onChangeText={onPasswordChange}
        placeholder="Your password"
        type="lock"
        secureTextEntry={!showPassword}
        onToggle={onTogglePassword}
      />
      {!isLogin && (
        <AuthField
          value={confirmPassword}
          onChangeText={onConfirmPasswordChange}
          placeholder="Confirm password"
          type="lock"
          secureTextEntry={!showConfirmation}
          onToggle={onToggleConfirmation}
        />
      )}

      {isLogin && (
        <View style={styles.options}>
          <View style={styles.remember}>
            {/* Đổi Checkbox thành Switch Toggle giống thiết kế */}
            <Switch
              value={rememberMe}
              onValueChange={onToggleRememberMe}
              trackColor={{ false: '#E4DFE9', true: colors.primary }}
              thumbColor={colors.white}
              ios_backgroundColor="#E4DFE9"
              style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
            />
            <Text style={styles.optionText}>Remember Me</Text>
          </View>
          <Pressable hitSlop={8} onPress={onForgotPassword} accessibilityRole="button">
            <Text style={styles.forgot}>Forgot Password?</Text>
          </Pressable>
        </View>
      )}

      {!!message && (
        <Text style={[styles.message, isSuccessMessage && styles.success]}>
          {message}
        </Text>
      )}

      <Pressable onPress={onSubmit} style={styles.submit} accessibilityRole="button">
        {({ pressed }) => (
          <LinearGradient
            colors={colors.brandGradient || ['#5669FF', '#5669FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.submitGradient, pressed && styles.pressed]}
          >
            {/* Chữ in hoa và nằm căn giữa */}
            <Text style={styles.submitText}>{isLogin ? 'SIGN IN' : 'SIGN UP'}</Text>

            {/* Icon mũi tên đặt trong hình tròn góc phải */}
            <View style={styles.iconCircle}>
              <AuthIcon type="arrow" color={colors.white} />
            </View>
          </LinearGradient>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  formArea: { width: '100%' },
  title: { color: '#120D26', fontSize: 24, fontFamily: fontFamilies.semiBold, marginBottom: 20 },
  options: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  remember: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  optionText: { color: '#120D26', fontSize: 14, fontFamily: fontFamilies.regular },
  forgot: { color: '#120D26', fontSize: 14, fontFamily: fontFamilies.regular },
  message: { color: '#DC3545', fontSize: 13, marginBottom: 10, fontFamily: fontFamilies.regular },
  success: { color: '#159B63' },

  /* Style cho nút Submit */
  submit: { alignSelf: 'center', width: 271, marginTop: 10 },
  submitGradient: {
    height: 58,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: 16,
    shadowColor: '#5669FF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  pressed: { opacity: 0.86 },
  submitText: { color: colors.white, fontSize: 16, fontFamily: fontFamilies.semiBold, letterSpacing: 1 },
  iconCircle: {
    position: 'absolute',
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});