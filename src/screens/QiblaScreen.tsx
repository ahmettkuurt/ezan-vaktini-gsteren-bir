import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { useQibla } from '../hooks/useQibla';
import CompassArrow from '../components/CompassArrow';

export default function QiblaScreen() {
  const { state } = useAppContext();
  const coords = state.coords;
  const { heading, qiblaAngle, rotation } = useQibla(
    coords?.latitude ?? null,
    coords?.longitude ?? null
  );

  if (!coords) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.info}>Kıble yönü için ana sayfadan konumunuzu belirleyin.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.title}>Kıble Yönü</Text>
        <Text style={styles.subtitle}>Kâbe'ye olan yönünüz</Text>

        <View style={styles.compassWrapper}>
          <CompassArrow rotation={rotation} />
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Pusula</Text>
            <Text style={styles.infoValue}>{Math.round(heading)}°</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Kıble Açısı</Text>
            <Text style={styles.infoValue}>{Math.round(qiblaAngle)}°</Text>
          </View>
        </View>

        <Text style={styles.note}>
          Altın ok Kâbe yönünü gösterir.{'\n'}
          Telefonu yatay tutun.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  content: { flex: 1, alignItems: 'center', paddingTop: 30, padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  info: { color: '#aaa', fontSize: 15, textAlign: 'center' },
  title: { color: '#FFD700', fontSize: 24, fontWeight: '700' },
  subtitle: { color: '#888', fontSize: 14, marginTop: 4, marginBottom: 40 },
  compassWrapper: { marginBottom: 40 },
  infoRow: { flexDirection: 'row', gap: 20, marginBottom: 30 },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    minWidth: 110,
  },
  infoLabel: { color: '#888', fontSize: 12, marginBottom: 4 },
  infoValue: { color: '#FFD700', fontSize: 22, fontWeight: '600' },
  note: { color: '#555', fontSize: 13, textAlign: 'center', lineHeight: 20 },
});
