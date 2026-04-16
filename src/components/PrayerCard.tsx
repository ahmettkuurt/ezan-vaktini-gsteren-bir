import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PRAYER_NAMES, PRAYER_ICONS, PrayerTimes } from '../services/prayerService';
import { formatTime24 } from '../utils/timeFormatter';

interface Props {
  prayerKey: keyof PrayerTimes;
  time: string;
  isNext: boolean;
}

export default function PrayerCard({ prayerKey, time, isNext }: Props) {
  return (
    <View style={[styles.card, isNext && styles.activeCard]}>
      <Text style={styles.icon}>{PRAYER_ICONS[prayerKey]}</Text>
      <Text style={[styles.name, isNext && styles.activeName]}>
        {PRAYER_NAMES[prayerKey]}
      </Text>
      <Text style={[styles.time, isNext && styles.activeTime]}>
        {formatTime24(time)}
      </Text>
      {isNext && <View style={styles.badge}><Text style={styles.badgeText}>Sıradaki</Text></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginVertical: 4,
  },
  activeCard: {
    backgroundColor: 'rgba(255,215,0,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.5)',
  },
  icon: { fontSize: 22, width: 36 },
  name: { flex: 1, color: '#ccc', fontSize: 15 },
  activeName: { color: '#FFD700', fontWeight: '600' },
  time: { color: '#fff', fontSize: 16, fontWeight: '500' },
  activeTime: { color: '#FFD700', fontWeight: '700', fontSize: 18 },
  badge: {
    backgroundColor: '#FFD700',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  badgeText: { color: '#1a1a2e', fontSize: 10, fontWeight: '700' },
});
