import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import AppIcon from '../../../components/common/AppIcon';
import { fontFamilies } from '../../../theme/fonts';

const DEMO_IMAGE = require('../../../../assets/images/demo-event-image.png');

function resolveImageSource(source) {
  if (typeof source === 'number') return source;
  if (source && typeof source === 'object' && source.uri) return source;
  if (typeof source === 'string' && source.length > 0) return { uri: source };
  return null;
}

export default function EventCard({ event, onPress }) {
  const [hasError, setHasError] = useState(false);
  const [demoError, setDemoError] = useState(false);

  const rawSource = hasError ? DEMO_IMAGE : event?.image || DEMO_IMAGE;
  const imageSource = resolveImageSource(rawSource);
  const showImage = !!imageSource && !demoError;

  const handleError = () => {
    if (hasError) {
      setDemoError(true);
    } else {
      setHasError(true);
    }
  };

  return (
    <Pressable onPress={() => onPress?.(event)} style={styles.card} accessibilityRole="button">
      <View style={styles.imageWrapper}>
        <View style={[styles.imageFallback, { backgroundColor: event.imageColor || '#FFB5A7' }]} />
        {showImage ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
            onError={handleError}
          />
        ) : null}
        <View style={styles.dateBadge}>
          <Text style={styles.dateDay}>{event.date}</Text>
          <Text style={styles.dateMonth}>{event.month}</Text>
        </View>
        <View style={styles.bookmarkBadge}>
          <AppIcon type="bookmark" size={14} color="#EE544A" />
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {event.title}
        </Text>
        <View style={styles.goingRow}>
          <View style={styles.avatars}>
            <View style={[styles.avatar, { backgroundColor: '#FFD6CC', zIndex: 3 }]} />
            <View style={[styles.avatar, { backgroundColor: '#C8E6FF', marginLeft: -8, zIndex: 2 }]} />
            <View style={[styles.avatar, { backgroundColor: '#D4F5D4', marginLeft: -8, zIndex: 1 }]} />
          </View>
          <Text style={styles.goingText}>+{event.going} Going</Text>
        </View>
        <View style={styles.locationRow}>
          <AppIcon type="location" size={12} color="#8B8B9A" />
          <Text style={styles.location} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 237,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    shadowColor: 'rgba(0,0,0,0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F1F8',
  },
  imageWrapper: {
    height: 140,
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFF0EB',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
    zIndex: 2,
  },
  dateDay: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: '#EE544A',
    lineHeight: 18,
  },
  dateMonth: {
    fontSize: 10,
    fontFamily: fontFamilies.semiBold,
    color: '#EE544A',
    marginTop: 1,
    letterSpacing: 0.5,
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  info: {
    padding: 12,
    paddingTop: 10,
  },
  title: {
    fontSize: 15,
    fontFamily: fontFamilies.semiBold,
    color: '#120D26',
    lineHeight: 20,
  },
  goingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  avatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  goingText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: '#5669FF',
    marginLeft: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  location: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: '#8B8B9A',
    marginLeft: 4,
    flex: 1,
  },
});
