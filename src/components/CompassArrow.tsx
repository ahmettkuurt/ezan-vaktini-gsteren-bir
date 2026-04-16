import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface Props {
  rotation: number;
}

export default function CompassArrow({ rotation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.compass}>
        <View style={[styles.arrowContainer, { transform: [{ rotate: `${rotation}deg` }] }]}>
          <View style={styles.arrowUp} />
          <View style={styles.arrowDown} />
        </View>
        <View style={styles.center} />
        <Text style={[styles.direction, styles.north]}>K</Text>
        <Text style={[styles.direction, styles.south]}>G</Text>
        <Text style={[styles.direction, styles.east]}>D</Text>
        <Text style={[styles.direction, styles.west]}>B</Text>
      </View>
      <Text style={styles.label}>Kıble Yönü</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  compass: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    borderColor: 'rgba(255,215,0,0.4)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  arrowContainer: {
    width: 10,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowUp: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 70,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FFD700',
  },
  arrowDown: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 70,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: 'rgba(255,255,255,0.3)',
  },
  center: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFD700',
  },
  direction: {
    position: 'absolute',
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
  },
  north: { top: 8 },
  south: { bottom: 8 },
  east: { right: 8 },
  west: { left: 8 },
  label: { color: '#aaa', marginTop: 12, fontSize: 14 },
});
