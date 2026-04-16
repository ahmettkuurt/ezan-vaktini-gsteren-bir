export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthName: string;
}

const HIJRI_MONTHS = [
  'Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir',
  'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban',
  'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce',
];

export const ISLAMIC_EVENTS: Record<string, string> = {
  '1-1': 'Hicri Yılbaşı',
  '10-1': 'Aşure Günü',
  '12-3': 'Mevlid Kandili',
  '27-7': 'Regaib Kandili',
  '1-8': 'Berat Kandili',
  '15-8': 'Berat Kandili (Şaban 15)',
  '27-9': 'Kadir Gecesi',
  '1-10': 'Ramazan Bayramı',
  '10-12': 'Kurban Bayramı',
};

export function toHijri(date: Date): HijriDate {
  const jd = gregorianToJD(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return jdToHijri(jd);
}

function gregorianToJD(year: number, month: number, day: number): number {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function jdToHijri(jd: number): HijriDate {
  const z = Math.floor(jd + 0.5);
  const a = z + 32082;
  const b = Math.floor((4 * a + 3) / 1461);
  const c = a - Math.floor(1461 * b / 4);
  const d = Math.floor((5 * c + 2) / 153);
  const day = c - Math.floor((153 * d + 2) / 5) + 1;
  const month = d + 3 - 12 * Math.floor(d / 10);
  const year = b - 4800 + Math.floor(d / 10);

  const hJD = Math.floor(jd) - Math.floor(gregorianToJD(year, month, day)) + z;
  const epochJD = 1948439.5;
  const daysSinceEpoch = Math.floor(jd) - Math.floor(epochJD);

  const hYear = Math.floor((30 * daysSinceEpoch + 10646) / 10631);
  const hYearStart = Math.floor((11 * hYear + 3) / 30) + 354 * (hYear - 1) + Math.floor(hYear / 30) * 11 - Math.floor((hYear - 1) / 30) * 11;
  const dayOfYear = daysSinceEpoch - hYearStart + 1;

  let hMonth = 1;
  let remaining = dayOfYear;
  for (let m = 1; m <= 12; m++) {
    const daysInMonth = m % 2 === 1 ? 30 : 29;
    if (remaining <= daysInMonth) {
      hMonth = m;
      break;
    }
    remaining -= daysInMonth;
    hMonth = m + 1;
  }
  const hDay = remaining > 0 ? remaining : 1;

  return {
    day: hDay,
    month: hMonth,
    year: hYear,
    monthName: HIJRI_MONTHS[hMonth - 1] || '',
  };
}

export function getIslamicEvent(hDay: number, hMonth: number): string | null {
  const key = `${hDay}-${hMonth}`;
  return ISLAMIC_EVENTS[key] || null;
}

export function getDaysInHijriMonth(hMonth: number, _hYear: number): number {
  return hMonth % 2 === 1 ? 30 : 29;
}

export function getHijriMonthName(month: number): string {
  return HIJRI_MONTHS[month - 1] || '';
}
