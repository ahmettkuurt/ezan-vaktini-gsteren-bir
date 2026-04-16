export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  date?: string;
}

export interface PrayerTimesResponse {
  data: {
    timings: PrayerTimes;
    date: {
      readable: string;
      hijri: {
        date: string;
        day: string;
        month: { number: number; en: string; ar: string };
        year: string;
      };
      gregorian: { date: string };
    };
  };
}

const BASE_URL = 'https://api.aladhan.com/v1';

export async function fetchPrayerTimes(
  lat: number,
  lon: number,
  date?: Date
): Promise<PrayerTimesResponse> {
  const d = date || new Date();
  const dateStr = `${d.getDate().toString().padStart(2, '0')}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()}`;
  const url = `${BASE_URL}/timings/${dateStr}?latitude=${lat}&longitude=${lon}&method=13`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Ezan vakitleri alınamadı');
  return res.json();
}

export async function fetchPrayerTimesByCity(
  city: string,
  country: string = 'TR',
  date?: Date
): Promise<PrayerTimesResponse> {
  const d = date || new Date();
  const dateStr = `${d.getDate().toString().padStart(2, '0')}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()}`;
  const url = `${BASE_URL}/timingsByCity/${dateStr}?city=${encodeURIComponent(city)}&country=${country}&method=13`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Ezan vakitleri alınamadı');
  return res.json();
}

export const PRAYER_NAMES: Record<keyof PrayerTimes, string> = {
  Fajr: 'İmsak',
  Sunrise: 'Güneş',
  Dhuhr: 'Öğle',
  Asr: 'İkindi',
  Maghrib: 'Akşam',
  Isha: 'Yatsı',
  date: '',
};

export const PRAYER_ICONS: Record<keyof PrayerTimes, string> = {
  Fajr: '🌙',
  Sunrise: '🌅',
  Dhuhr: '☀️',
  Asr: '⛅',
  Maghrib: '🌇',
  Isha: '🌃',
  date: '',
};

export function getNextPrayer(timings: PrayerTimes): { name: string; time: string } | null {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const prayers: Array<{ key: keyof PrayerTimes; label: string }> = [
    { key: 'Fajr', label: 'İmsak' },
    { key: 'Sunrise', label: 'Güneş' },
    { key: 'Dhuhr', label: 'Öğle' },
    { key: 'Asr', label: 'İkindi' },
    { key: 'Maghrib', label: 'Akşam' },
    { key: 'Isha', label: 'Yatsı' },
  ];
  for (const p of prayers) {
    const t = timings[p.key] as string;
    if (!t) continue;
    const [h, m] = t.split(':').map(Number);
    const pMin = h * 60 + m;
    if (pMin > nowMinutes) return { name: p.label, time: t };
  }
  return { name: 'İmsak', time: timings.Fajr };
}
