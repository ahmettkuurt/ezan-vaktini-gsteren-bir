import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getSecondsUntil, formatCountdown } from '../utils/timeFormatter';

interface Props {
  nextPrayerName: string;
  nextPrayerTime: string;
}

export default function CountdownTimer({ nextPrayerName, nextPrayerTime }: Props) {
  const [seconds, setSeconds] = useState(() => getSecondsUntil(nextPrayerTime));

  useEffect(() => {
    setSeconds(getSecondsUntil(nextPrayerTime));
    const interval = setInterval(() => {
      setSeconds(getSecondsUntil(nextPrayerTime));
    }, 1000);
    return () => clearInterval(interval);
  }, [nextPrayerTime]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{nextPrayerName} vaktine kalan süre</Text>
      <Text style={styles.countdown}>{formatCountdown(seconds)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  label: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  countdown: {
    color: '#FFD700',
    fontSize: 44,
    fontWeight: '200',
    letterSpacing: 4,
    fontVariant: ['tabular-nums'],
  },
});
