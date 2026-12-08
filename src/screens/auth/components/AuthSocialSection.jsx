import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import FacebookIcon from '../../../components/common/FacebookIcon';
import GoogleIcon from '../../../components/common/GoogleIcon';
import { colors } from '../../../theme/colors';
import { fontFamilies } from '../../../theme/fonts';

function SocialButton({ provider }) {
  const isGoogle = provider === 'google';

  return (
    <Pressable style={styles.socialButton} accessibilityRole="button">
      <View style={styles.socialIcon}>{isGoogle ? <GoogleIcon /> : <FacebookIcon />}</View>
      <Text style={styles.socialText}>Login with {isGoogle ? 'Google' : 'Facebook'}</Text>
    </Pressable>
  );
}

export default function AuthSocialSection({ isLogin, onChangeMode }) {
  return (
    <View style={styles.socialArea}>
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>
      <SocialButton provider="google" />
      <SocialButton provider="facebook" />
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>{isLogin ? 'Don’t have an account?  ' : 'Already have an account?  '}</Text>
        <Pressable onPress={() => onChangeMode(isLogin ? 'register' : 'login')} hitSlop={8}>
          <Text style={styles.switchAction}>{isLogin ? 'Sign up' : 'Sign in'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  socialArea: { alignItems: 'center', marginTop: 35 },
  orRow: { width: 275, flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 11 },
  line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: '#E4DFE9' },
  orText: { color: '#747688', fontSize: 16, fontFamily: fontFamilies.medium, lineHeight: 34 },
  socialButton: { width: 275, height: 56, borderRadius: 11, borderWidth: 1, borderColor: '#E4DFE9', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 17 },
  socialIcon: { marginRight: 16, alignItems: 'center', justifyContent: 'center' },
  socialText: { color: '#37364A', fontSize: 16, fontFamily: fontFamilies.regular },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 17 },
  switchText: { color: '#747688', fontSize: 15, fontFamily: fontFamilies.regular },
  switchAction: { color: colors.primary, fontSize: 15, fontFamily: fontFamilies.medium },
});
