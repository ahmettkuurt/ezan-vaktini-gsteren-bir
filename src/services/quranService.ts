export interface Verse {
  number: number;
  text: string;
  translation: string;
  surah: string;
  surahNumber: number;
}

const TOTAL_VERSES = 6236;

export async function fetchRandomVerse(): Promise<Verse> {
  const verseNum = Math.floor(Math.random() * TOTAL_VERSES) + 1;
  const [arabicRes, turkishRes] = await Promise.all([
    fetch(`https://api.alquran.cloud/v1/ayah/${verseNum}`),
    fetch(`https://api.alquran.cloud/v1/ayah/${verseNum}/tr.diyanet`),
  ]);
  if (!arabicRes.ok || !turkishRes.ok) throw new Error('Ayet alınamadı');
  const arabicData = await arabicRes.json();
  const turkishData = await turkishRes.json();
  return {
    number: verseNum,
    text: arabicData.data?.text || '',
    translation: turkishData.data?.text || '',
    surah: arabicData.data?.surah?.englishName || '',
    surahNumber: arabicData.data?.surah?.number || 0,
  };
}

export async function fetchVerseOfDay(): Promise<Verse> {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const verseNum = (dayOfYear % TOTAL_VERSES) + 1;
  const [arabicRes, turkishRes] = await Promise.all([
    fetch(`https://api.alquran.cloud/v1/ayah/${verseNum}`),
    fetch(`https://api.alquran.cloud/v1/ayah/${verseNum}/tr.diyanet`),
  ]);
  if (!arabicRes.ok || !turkishRes.ok) throw new Error('Ayet alınamadı');
  const arabicData = await arabicRes.json();
  const turkishData = await turkishRes.json();
  return {
    number: verseNum,
    text: arabicData.data?.text || '',
    translation: turkishData.data?.text || '',
    surah: arabicData.data?.surah?.englishName || '',
    surahNumber: arabicData.data?.surah?.number || 0,
  };
}
