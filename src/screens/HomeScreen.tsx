import React, { useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Switch, SafeAreaView,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import { useLocation } from '../hooks/useLocation';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import PrayerCard from '../components/PrayerCard';
import CountdownTimer from '../components/CountdownTimer';
import CityPicker from '../components/CityPicker';
import { PrayerTimes, getNextPrayer } from '../services/prayerService';
import { City } from '../services/locationService';
import { schedulePrayerNotifications, cancelAllNotifications, requestNotificationPermission } from '../services/notificationService';

const PRAYER_ORDER: Array<keyof PrayerTimes> = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export default function HomeScreen() {
  const { state, dispatch } = useAppContext();
  const { fetchGPS } = useLocation();
  const { load } = usePrayerTimes();

  const nextPrayer = state.prayerTimes ? getNextPrayer(state.prayerTimes) : null;

  async function handleNotificationToggle(value: boolean) {
    if (value) {
      const granted = await requestNotificationPermission();
      if (!granted) return;
      if (state.prayerTimes) await schedulePrayerNotifications(state.prayerTimes);
    } else {
      await cancelAllNotifications();
    }
    dispatch({ type: 'SET_NOTIFICATIONS', payload: value });
  }

  function handleCitySelect(city: City) {
    dispatch({ type: 'SET_SELECTED_CITY', payload: city });
    dispatch({ type: 'SET_CITY_NAME', payload: city.name });
    dispatch({ type: 'SET_LOCATION_MODE', payload: 'city' });
  }

  async function handleGPS() {
    dispatch({ type: 'SET_SELECTED_CITY', payload: null });
    dispatch({ type: 'SET_LOCATION_MODE', payload: 'gps' });
    await fetchGPS();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Ezan Vakitleri</Text>
          <Text style={styles.cityName}>{state.cityName}</Text>
        </View>

        <View style={styles.locationRow}>
          <TouchableOpacity style={styles.gpsBtn} onPress={handleGPS}>
            <Text style={styles.gpsBtnText}>📡 GPS</Text>
          </TouchableOpacity>
          <CityPicker selectedCity={state.selectedCity} onSelect={handleCitySelect} />
        </View>

        {state.loading && (
          <ActivityIndicator color="#FFD700" size="large" style={{ marginTop: 40 }} />
        )}
        {state.error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{state.error}</Text>
            <TouchableOpacity onPress={load} style={styles.retryBtn}>
              <Text style={styles.retryText}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        )}

        {nextPrayer && !state.loading && (
          <CountdownTimer nextPrayerName={nextPrayer.name} nextPrayerTime={nextPrayer.time} />
        )}

        {state.prayerTimes && !state.loading && (
          <View style={styles.prayerList}>
            {PRAYER_ORDER.map((key) => (
              <PrayerCard
                key={key}
                prayerKey={key}
                time={state.prayerTimes![key] as string}
                isNext={nextPrayer?.name === getNextPrayerLabelFromKey(key)}
              />
            ))}
          </View>
        )}

        {!state.prayerTimes && !state.loading && !state.error && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Konum seçin veya GPS kullanın</Text>
          </View>
        )}

        <View style={styles.notifRow}>
          <Text style={styles.notifLabel}>Ezan Bildirimleri</Text>
          <Switch
            value={state.notificationsEnabled}
            onValueChange={handleNotificationToggle}
            trackColor={{ false: '#333', true: '#FFD70060' }}
            thumbColor={state.notificationsEnabled ? '#FFD700' : '#888'}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const PRAYER_LABELS: Record<string, string> = {
  Fajr: 'İmsak', Sunrise: 'Güneş', Dhuhr: 'Öğle', Asr: 'İkindi', Maghrib: 'Akşam', Isha: 'Yatsı',
};
function getNextPrayerLabelFromKey(key: keyof PrayerTimes): string {
  return PRAYER_LABELS[key as string] || '';
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 16 },
  title: { color: '#FFD700', fontSize: 24, fontWeight: '700', letterSpacing: 1 },
  cityName: { color: '#aaa', fontSize: 14, marginTop: 4 },
  locationRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  gpsBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  gpsBtnText: { color: '#fff', fontSize: 14 },
  errorBox: { alignItems: 'center', marginTop: 20 },
  errorText: { color: '#ff6b6b', textAlign: 'center', marginBottom: 10 },
  retryBtn: { backgroundColor: '#FFD70020', borderRadius: 8, padding: 10 },
  retryText: { color: '#FFD700' },
  prayerList: { marginTop: 8 },
  emptyBox: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: '#555', fontSize: 15 },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: 16,
  },
  notifLabel: { color: '#ccc', fontSize: 15 },
});
