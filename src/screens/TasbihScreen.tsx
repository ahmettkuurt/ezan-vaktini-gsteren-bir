import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  TextInput, Alert, ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface HistoryEntry {
  label: string;
  count: number;
  date: string;
}

const PRESETS = [33, 99, 100];

export default function TasbihScreen() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [customInput, setCustomInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const data = await AsyncStorage.getItem('tasbih_history');
      if (data) setHistory(JSON.parse(data));
    } catch {}
  }

  async function saveToHistory(c: number) {
    const entry: HistoryEntry = {
      label: `${target} hedefli sayım`,
      count: c,
      date: new Date().toLocaleDateString('tr-TR'),
    };
    const newHistory = [entry, ...history].slice(0, 20);
    setHistory(newHistory);
    await AsyncStorage.setItem('tasbih_history', JSON.stringify(newHistory));
  }

  async function handleCount() {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newCount = count + 1;
    setCount(newCount);
    if (newCount === target) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await saveToHistory(newCount);
      Alert.alert('Tebrikler!', `${target} sayısına ulaştınız!`, [
        { text: 'Sıfırla', onPress: handleReset },
        { text: 'Devam', style: 'cancel' },
      ]);
    }
  }

  async function handleReset() {
    if (count > 0 && count < target) await saveToHistory(count);
    setCount(0);
  }

  function setCustomTarget() {
    const n = parseInt(customInput, 10);
    if (!isNaN(n) && n > 0) { setTarget(n); setCustomInput(''); }
  }

  const progress = Math.min(count / target, 1);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Tesbih</Text>

        <View style={styles.presetRow}>
          {PRESETS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.preset, target === p && styles.presetActive]}
              onPress={() => setTarget(p)}
            >
              <Text style={[styles.presetText, target === p && styles.presetActiveText]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.customRow}>
          <TextInput
            style={styles.customInput}
            placeholder="Özel hedef"
            placeholderTextColor="#555"
            keyboardType="number-pad"
            value={customInput}
            onChangeText={setCustomInput}
          />
          <TouchableOpacity style={styles.setBtn} onPress={setCustomTarget}>
            <Text style={styles.setBtnText}>Ayarla</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.progressRing}>
          <Text style={styles.countDisplay}>{count}</Text>
          <Text style={styles.targetDisplay}>/ {target}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
          </View>
        </View>

        <TouchableOpacity style={styles.countBtn} onPress={handleCount} activeOpacity={0.7}>
          <Text style={styles.countBtnText}>☝️</Text>
          <Text style={styles.countBtnLabel}>Sayım Yap</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>Sıfırla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.historyToggle}
          onPress={() => setShowHistory(!showHistory)}
        >
          <Text style={styles.historyToggleText}>
            {showHistory ? 'Geçmişi Gizle' : `Geçmiş (${history.length})`}
          </Text>
        </TouchableOpacity>

        {showHistory && (
          <View style={styles.historyList}>
            {history.length === 0 ? (
              <Text style={styles.emptyHistory}>Henüz geçmiş yok</Text>
            ) : (
              history.map((h, i) => (
                <View key={i} style={styles.historyItem}>
                  <Text style={styles.historyDate}>{h.date}</Text>
                  <Text style={styles.historyCount}>{h.count} sayım</Text>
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
  content: { padding: 20, alignItems: 'center', paddingBottom: 40 },
  title: { color: '#FFD700', fontSize: 24, fontWeight: '700', marginBottom: 20 },
  presetRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  preset: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  presetActive: { backgroundColor: '#FFD70030', borderWidth: 1, borderColor: '#FFD700' },
  presetText: { color: '#aaa', fontSize: 16 },
  presetActiveText: { color: '#FFD700', fontWeight: '600' },
  customRow: { flexDirection: 'row', gap: 10, marginBottom: 30, alignItems: 'center' },
  customInput: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    color: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    width: 130,
    fontSize: 15,
  },
  setBtn: {
    backgroundColor: '#FFD70020',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  setBtnText: { color: '#FFD700', fontWeight: '600' },
  progressRing: { alignItems: 'center', marginBottom: 30, width: '100%' },
  countDisplay: { color: '#FFD700', fontSize: 80, fontWeight: '200' },
  targetDisplay: { color: '#555', fontSize: 20 },
  progressBar: {
    height: 6,
    width: '80%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#FFD700', borderRadius: 3 },
  countBtn: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,215,0,0.12)',
    borderWidth: 2,
    borderColor: '#FFD70050',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  countBtnText: { fontSize: 40 },
  countBtnLabel: { color: '#FFD700', fontSize: 13, marginTop: 4 },
  resetBtn: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 10,
    paddingHorizontal: 30,
    paddingVertical: 12,
    marginBottom: 20,
  },
  resetText: { color: '#888', fontSize: 15 },
  historyToggle: { marginBottom: 12 },
  historyToggleText: { color: '#FFD700', fontSize: 14 },
  historyList: { width: '100%' },
  emptyHistory: { color: '#555', textAlign: 'center', marginTop: 8 },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  historyDate: { color: '#888', fontSize: 13 },
  historyCount: { color: '#FFD700', fontSize: 13 },
});
