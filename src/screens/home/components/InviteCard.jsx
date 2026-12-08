import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { fontFamilies } from '../../../theme/fonts';

const GIFT_IMAGE = require('../../../../assets/Group 33650.png');

export default function InviteCard() {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>Invite your friends</Text>
        <Text style={styles.subtitle}>Get $20 for ticket</Text>
        <Pressable style={styles.inviteBtn} accessibilityRole="button">
          <Text style={styles.inviteText}>INVITE</Text>
        </Pressable>
      </View>
      <View style={styles.illustrationWrap}>
        <Image source={GIFT_IMAGE} style={styles.illustration} resizeMode="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D6FEFD',
    borderRadius: 16,
    paddingLeft: 20,
    paddingRight: 12,
    paddingVertical: 14,
    marginHorizontal: 20,
    marginTop: 24,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontFamily: fontFamilies.bold,
    color: '#120D26',
  },
  subtitle: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: '#4A4A5A',
    marginTop: 4,
  },
  inviteBtn: {
    marginTop: 12,
    backgroundColor: '#00F8FF',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    alignSelf: 'flex-start',
    shadowColor: 'rgba(0,248,255,0.5)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  inviteText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  illustrationWrap: {
    width: 140,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: 140,
    height: 120,
  },
});
