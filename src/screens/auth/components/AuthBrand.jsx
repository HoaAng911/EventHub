import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import LogoMark from '../../../components/common/LogoMark';
import { colors } from '../../../theme/colors';
import { fontFamilies } from '../../../theme/fonts';

export default function AuthBrand() {
  return (
    <View style={styles.brand}>
      <LogoMark width={56} height={59} />
      <Text style={styles.brandName}>EventHub</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { alignItems: 'center', marginTop: 39, marginBottom: 26 },
  brandName: { marginTop: 6, color: colors.textPrimary, fontSize: 35, lineHeight: 48, fontFamily: fontFamilies.medium, letterSpacing: -1 },
});
