import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import AuthIcon from './AuthIcon';
import { colors } from '../../../theme/colors';
import { fontFamilies } from '../../../theme/fonts';

export default function AuthField({ type, onToggle, secureTextEntry, ...props }) {
  return (
    <View style={styles.field}>
      <AuthIcon type={type} />
      <TextInput
        {...props}
        secureTextEntry={secureTextEntry}
        style={styles.input}
        placeholderTextColor="#9D9CA9"
        selectionColor={colors.primary}
        returnKeyType="next"
      />
      {onToggle && (
        <Pressable onPress={onToggle} style={styles.eye} hitSlop={8} accessibilityRole="button" accessibilityLabel="Show or hide password">
          <AuthIcon type="eye" />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { height: 56, borderWidth: 1, borderColor: '#E4DFDF', borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingLeft: 15, marginBottom: 19 },
  input: { flex: 1, height: '100%', paddingHorizontal: 14, color: '#120D26', fontSize: 14, fontFamily: fontFamilies.regular },
  eye: { height: 48, width: 48, justifyContent: 'center', alignItems: 'center' },
});
