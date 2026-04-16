import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView,
} from 'react-native';
import {
  toHijri, getHijriMonthName, getDaysInHijriMonth,
  getIslamicEvent, ISLAMIC_EVENTS, HijriDate,
} from '../utils/hijriConverter';

export default function CalendarScreen() {
  const today = new Date();
  const todayHijri = toHijri(today);
  const [viewYear, setViewYear] = useState(todayHijri.year);
  const [viewMonth, setViewMonth] = useState(todayHijri.month);

  const daysInMonth = getDaysInHijriMonth(viewMonth, viewYear);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  function prevMonth() {
    if (viewMonth === 1) { setViewYear(y => y - 1); setViewMonth(12); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 12) { setViewYear(y => y + 1); setViewMonth(1); }
    else setViewMonth(m => m + 1);
  }

  const isToday = viewYear === todayHijri.year && viewMonth === todayHijri.month;
  const eventsThisMonth = days
    .map(d => ({ day: d, event: getIslamicEvent(d, viewMonth) }))
    .filter(e => e.event !== null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Hicri Takvim</Text>

        <View style={styles.todayCard}>
          <Text style={styles.todayLabel}>Bugün</Text>
          <Text style={styles.todayHijri}>
            {todayHijri.day} {todayHijri.monthName} {todayHijri.year}
          </Text>
          <Text style={styles.todayMiladi}>
            {today.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Text>
        </View>

        <View style={styles.navRow}>
          <TouchableOpacity style={styles.navBtn} onPress={prevMonth}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <View style={styles.monthLabel}>
            <Text style={styles.monthName}>{getHijriMonthName(viewMonth)}</Text>
            <Text style={styles.monthYear}>{viewYear} H</Text>
          </View>
          <TouchableOpacity style={styles.navBtn} onPress={nextMonth}>
            <Text style={styles.navBtnText}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {days.map((d) => {
            const event = getIslamicEvent(d, viewMonth);
            const isTodayCell = isToday && d === todayHijri.day;
            return (
              <View
                key={d}
                style={[
                  styles.dayCell,
                  isTodayCell && styles.todayCell,
                  event && styles.eventCell,
                ]}
              >
                <Text style={[
                  styles.dayNum,
                  isTodayCell && styles.todayDayNum,
                  event && styles.eventDayNum,
                ]}>
                  {d}
                </Text>
                {event && <View style={styles.eventDot} />}
              </View>
            );
          })}
        </View>

        {eventsThisMonth.length > 0 && (
          <View style={styles.eventsList}>
            <Text style={styles.eventsTitle}>Bu Ayki Özel Günler</Text>
            {eventsThisMonth.map(({ day, event }) => (
              <View key={day} style={styles.eventRow}>
                <Text style={styles.eventDay}>{day} {getHijriMonthName(viewMonth)}</Text>
                <Text style={styles.eventName}>{event}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.allEvents}>
          <Text style={styles.eventsTitle}>İslami Özel Günler</Text>
          {Object.entries(ISLAMIC_EVENTS).map(([key, name]) => {
            const [day, month] = key.split('-');
            return (
              <View key={key} style={styles.eventRow}>
                <Text style={styles.eventDay}>{day} {getHijriMonthName(parseInt(month))}</Text>
                <Text style={styles.eventName}>{name}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  content: { padding: 16, paddingBottom: 40 },
  title: { color: '#FFD700', fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: 16 },
  todayCard: {
    backgroundColor: 'rgba(255,215,0,0.1)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  todayLabel: { color: '#888', fontSize: 12, marginBottom: 4 },
  todayHijri: { color: '#FFD700', fontSize: 22, fontWeight: '700' },
  todayMiladi: { color: '#aaa', fontSize: 13, marginTop: 4 },
  navRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  navBtn: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  navBtnText: { color: '#FFD700', fontSize: 22 },
  monthLabel: { flex: 1, alignItems: 'center' },
  monthName: { color: '#fff', fontSize: 18, fontWeight: '600' },
  monthYear: { color: '#888', fontSize: 13 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 20,
  },
  dayCell: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayCell: { backgroundColor: '#FFD70030', borderWidth: 1, borderColor: '#FFD700' },
  eventCell: { backgroundColor: 'rgba(100,200,255,0.12)' },
  dayNum: { color: '#ccc', fontSize: 15 },
  todayDayNum: { color: '#FFD700', fontWeight: '700' },
  eventDayNum: { color: '#7dd3fc' },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#7dd3fc',
    marginTop: 2,
  },
  eventsList: {
    backgroundColor: 'rgba(100,200,255,0.07)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  allEvents: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 14,
  },
  eventsTitle: { color: '#FFD700', fontSize: 15, fontWeight: '600', marginBottom: 10 },
  eventRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  eventDay: { color: '#888', fontSize: 13 },
  eventName: { color: '#ccc', fontSize: 13, flex: 1, textAlign: 'right' },
});
