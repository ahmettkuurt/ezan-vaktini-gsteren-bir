import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  ActivityIndicator, ScrollView, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchVerseOfDay, fetchRandomVerse, Verse } from '../services/quranService';

export default function HadithScreen() {
  const [verse, setVerse] = useState<Verse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Verse[]>([]);
  const [showFav, setShowFav] = useState(false);

  useEffect(() => {
    loadVerse();
    loadFavorites();
  }, []);

  async function loadVerse() {
    setLoading(true);
    setError(null);
    try {
      const v = await fetchVerseOfDay();
      setVerse(v);
    } catch (e: any) {
      setError(e.message || 'Ayet alınamadı');
    } finally {
      setLoading(false);
    }
  }

  async function refreshVerse() {
    setLoading(true);
    setError(null);
    try {
      const v = await fetchRandomVerse();
      setVerse(v);
    } catch (e: any) {
      setError(e.message || 'Ayet alınamadı');
    } finally {
      setLoading(false);
    }
  }

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem('fav_verses');
      if (data) setFavorites(JSON.parse(data));
    } catch {}
  }

  async function addToFavorites() {
    if (!verse) return;
    const exists = favorites.find(f => f.number === verse.number);
    if (exists) { Alert.alert('Zaten favori!'); return; }
    const newFavs = [verse, ...favorites];
    setFavorites(newFavs);
    await AsyncStorage.setItem('fav_verses', JSON.stringify(newFavs));
    Alert.alert('Favorilere eklendi!');
  }

  async function removeFromFavorites(num: number) {
    const newFavs = favorites.filter(f => f.number !== num);
    setFavorites(newFavs);
    await AsyncStorage.setItem('fav_verses', JSON.stringify(newFavs));
  }

  const isFavorited = verse ? favorites.some(f => f.number === verse.number) : false;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Günün Ayeti</Text>

        {loading && <ActivityIndicator color="#FFD700" size="large" style={{ marginTop: 40 }} />}

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={loadVerse} style={styles.retryBtn}>
              <Text style={styles.retryText}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        )}

        {verse && !loading && (
          <View style={styles.verseCard}>
            <Text style={styles.surahLabel}>
              Sure: {verse.surah} ({verse.surahNumber}. sure, {verse.number}. ayet)
            </Text>
            <Text style={styles.arabicText}>{verse.text}</Text>
            <View style={styles.divider} />
            <Text style={styles.translation}>{verse.translation}</Text>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.favBtn} onPress={addToFavorites}>
                <Text style={styles.favBtnText}>{isFavorited ? '★ Favoride' : '☆ Favori'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.refreshBtn} onPress={refreshVerse}>
                <Text style={styles.refreshBtnText}>↻ Yenile</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={styles.historyToggle}
          onPress={() => setShowFav(!showFav)}
        >
          <Text style={styles.historyToggleText}>
            {showFav ? 'Favorileri Gizle' : `Favoriler (${favorites.length})`}
          </Text>
        </TouchableOpacity>

        {showFav && (
          <View style={styles.favList}>
            {favorites.length === 0 ? (
              <Text style={styles.emptyText}>Henüz favori yok</Text>
            ) : (
              favorites.map((f) => (
                <View key={f.number} style={styles.favItem}>
                  <Text style={styles.favSurah}>{f.surah} - {f.number}. ayet</Text>
                  <Text style={styles.favTranslation} numberOfLines={3}>{f.translation}</Text>
                  <TouchableOpacity onPress={() => removeFromFavorites(f.number)}>
                    <Text style={styles.removeText}>Kaldır</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  content: { padding: 16, paddingBottom: 40 },
  title: { color: '#FFD700', fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: 20 },
  errorBox: { alignItems: 'center', marginTop: 20 },
  errorText: { color: '#ff6b6b', textAlign: 'center', marginBottom: 10 },
  retryBtn: { backgroundColor: '#FFD70020', borderRadius: 8, padding: 10 },
  retryText: { color: '#FFD700' },
  verseCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  surahLabel: { color: '#888', fontSize: 12, marginBottom: 16, textAlign: 'center' },
  arabicText: {
    color: '#FFD700',
    fontSize: 22,
    textAlign: 'right',
    lineHeight: 38,
    fontWeight: '400',
    marginBottom: 16,
  },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 16 },
  translation: { color: '#ccc', fontSize: 15, lineHeight: 24, marginBottom: 20 },
  btnRow: { flexDirection: 'row', gap: 12 },
  favBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,215,0,0.12)',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  favBtnText: { color: '#FFD700', fontWeight: '600' },
  refreshBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  refreshBtnText: { color: '#fff' },
  historyToggle: { alignItems: 'center', marginBottom: 12 },
  historyToggleText: { color: '#FFD700', fontSize: 14 },
  favList: {},
  emptyText: { color: '#555', textAlign: 'center' },
  favItem: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  favSurah: { color: '#888', fontSize: 12, marginBottom: 6 },
  favTranslation: { color: '#ccc', fontSize: 14, lineHeight: 20, marginBottom: 8 },
  removeText: { color: '#ff6b6b', fontSize: 12 },
});
