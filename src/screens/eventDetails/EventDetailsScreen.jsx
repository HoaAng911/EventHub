import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../../components/common/AppIcon';
import InviteFriendSheet from '../../components/sheets/InviteFriendSheet';
import ShareSheet from '../../components/sheets/ShareSheet';
import { fontFamilies } from '../../theme/fonts';

const FALLBACK_HERO = require('../../../assets/images/demo-event-image.png');

function resolveImageSource(source) {
  if (typeof source === 'number') return source;
  if (source && typeof source === 'object' && source.uri) return source;
  if (typeof source === 'string' && source.length > 0) return { uri: source };
  return null;
}

export default function EventDetailsScreen({ navigation, route }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [demoError, setDemoError] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const e = route?.params?.event || {};
  const rawHero = hasError ? FALLBACK_HERO : e.image || FALLBACK_HERO;
  const heroSource = resolveImageSource(rawHero);
  const showHero = !!heroSource && !demoError;

  const handleHeroError = () => {
    if (hasError) {
      setDemoError(true);
    } else {
      setHasError(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.hero}>
          <View style={[styles.heroFallback, { backgroundColor: e.imageColor || '#FFB5A7' }]} />
          {showHero ? (
            <Image source={heroSource} style={styles.heroImage} resizeMode="cover" onError={handleHeroError} />
          ) : null}
          <View style={styles.heroOverlay}>
            <Pressable onPress={() => navigation.goBack()} style={styles.navBtn}><AppIcon type="back" size={22} color="#FFFFFF" /></Pressable>
            <View style={styles.heroActions}>
              <Pressable onPress={() => setShareOpen(true)} style={styles.navBtn} accessibilityLabel="Share"><AppIcon type="share" size={20} color="#FFFFFF" /></Pressable>
              <Pressable onPress={() => setBookmarked(!bookmarked)} style={styles.navBtn} accessibilityLabel="Bookmark"><AppIcon type="bookmark" size={22} color="#FFFFFF" filled={bookmarked} /></Pressable>
            </View>
          </View>
        </View>
        <GoingRow going={e.going} onInvite={() => setInviteOpen(true)} />
        <View style={styles.contentPad}>
          <Text style={styles.title}>{e.fullTitle || 'International Band Music Concert'}</Text>
          <InfoRow icon="calendar" text={e.dateTime || '14 December, 2021'} />
          <InfoRow icon="clock" text={e.timeRange || 'Tuesday, 4:00PM - 9:00PM'} />
          <InfoRow icon="location" text={e.venue || 'Gala Convention Center'} />
          <OrganizerSection organizer={e.organizer} role={e.organizerRole} onPress={() => navigation.navigate('OrganizerProfile', { organizer: e.organizer })} />
          <Text style={styles.aboutTitle}>About Event</Text>
          <Text style={styles.aboutText}>{e.description || 'Enjoy your favorite dishe and a lovely your friends and family and have a great time.'}</Text>
        </View>
      </ScrollView>
      <View style={styles.bottomBar}>
        <Pressable style={styles.buyTicketBtn}><Text style={styles.buyTicketText}>BUY TICKET ${e.price || 120}</Text></Pressable>
      </View>
      <InviteFriendSheet visible={inviteOpen} onClose={() => setInviteOpen(false)} />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} event={e} />
    </SafeAreaView>
  );
}

function GoingRow({ going = 20, onInvite }) {
  return (
    <View style={styles.goingRow}>
      <View style={styles.avatarsRow}>
        {[1, 2, 3].map((i) => (<View key={i} style={[styles.avatar, { marginLeft: i > 1 ? -8 : 0, zIndex: 4 - i, backgroundColor: ['#FFD6CC', '#C8E6FF', '#D4F5D4'][i - 1] }]} />))}
        <View style={styles.plusAvatar}><Text style={styles.plusText}>+{going}</Text></View>
        <Text style={styles.goingLabel}>Going</Text>
      </View>
      <Pressable style={styles.inviteBtn} onPress={onInvite}><AppIcon type="plus" size={16} color="#FFFFFF" /><Text style={styles.inviteText}>Invite</Text></Pressable>
    </View>
  );
}

function InfoRow({ icon, text }) {
  return (<View style={styles.infoRow}><AppIcon type={icon} size={18} color="#5669FF" /><Text style={styles.infoText}>{text}</Text></View>);
}

function OrganizerSection({ organizer, role, onPress }) {
  return (
    <View style={styles.organizerRow}>
      <Pressable style={styles.organizerInfo} onPress={onPress} accessibilityRole="button">
        <View style={styles.organizerAvatar}><Text style={styles.organizerInitials}>AS</Text></View>
        <View><Text style={styles.organizerName}>{organizer || 'Ashfak Sayem'}</Text><Text style={styles.organizerRole}>{role || 'Organiser'}</Text></View>
      </Pressable>
      <Pressable style={styles.followBtn}><Text style={styles.followText}>Follow</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  hero: { height: 280, justifyContent: 'flex-start', overflow: 'hidden', backgroundColor: '#FFF0EB' },
  heroImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  heroFallback: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  heroActions: { flexDirection: 'row', gap: 10 },
  heroOverlay: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12, paddingHorizontal: 20 },
  navBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  goingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: -24, marginBottom: 16 },
  avatarsRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: '#FFFFFF' },
  plusAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#5669FF', alignItems: 'center', justifyContent: 'center', marginLeft: -8, borderWidth: 2, borderColor: '#FFFFFF' },
  plusText: { fontSize: 11, fontFamily: fontFamilies.bold, color: '#FFFFFF' },
  goingLabel: { fontSize: 14, fontFamily: fontFamilies.semiBold, color: '#37364A', marginLeft: 10 },
  inviteBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5669FF', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, gap: 6 },
  inviteText: { fontSize: 14, fontFamily: fontFamilies.semiBold, color: '#FFFFFF' },
  contentPad: { paddingHorizontal: 20 },
  title: { fontSize: 22, fontFamily: fontFamilies.bold, color: '#37364A', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  infoText: { fontSize: 14, color: '#37364A', fontFamily: fontFamilies.medium },
  organizerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 24, paddingVertical: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F0F1F8' },
  organizerInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  organizerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#EDEEFB', alignItems: 'center', justifyContent: 'center' },
  organizerInitials: { fontSize: 16, fontFamily: fontFamilies.bold, color: '#5669FF' },
  organizerName: { fontSize: 15, fontFamily: fontFamilies.semiBold, color: '#37364A' },
  organizerRole: { fontSize: 13, color: '#8B8B9A', marginTop: 2, fontFamily: fontFamilies.regular },
  followBtn: { borderWidth: 1.5, borderColor: '#5669FF', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  followText: { fontSize: 14, fontFamily: fontFamilies.semiBold, color: '#5669FF' },
  aboutTitle: { fontSize: 17, fontFamily: fontFamilies.bold, color: '#37364A', marginBottom: 10 },
  aboutText: { fontSize: 14, lineHeight: 22, color: '#8B8B9A', fontFamily: fontFamilies.regular },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingBottom: 24, paddingTop: 12, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#F0F1F8' },
  buyTicketBtn: { backgroundColor: '#5669FF', borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  buyTicketText: { fontSize: 16, fontFamily: fontFamilies.bold, color: '#FFFFFF', letterSpacing: 0.5 },
});
