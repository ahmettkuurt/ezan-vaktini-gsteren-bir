import * as Location from 'expo-location';

export interface Coords {
  latitude: number;
  longitude: number;
}

export interface City {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export const TURKISH_CITIES: City[] = [
  { name: 'Adana', country: 'TR', lat: 37.0, lon: 35.32 },
  { name: 'Ankara', country: 'TR', lat: 39.92, lon: 32.85 },
  { name: 'Antalya', country: 'TR', lat: 36.9, lon: 30.7 },
  { name: 'Bursa', country: 'TR', lat: 40.19, lon: 29.06 },
  { name: 'Diyarbakır', country: 'TR', lat: 37.91, lon: 40.23 },
  { name: 'Erzurum', country: 'TR', lat: 39.9, lon: 41.27 },
  { name: 'Eskişehir', country: 'TR', lat: 39.78, lon: 30.52 },
  { name: 'Gaziantep', country: 'TR', lat: 37.06, lon: 37.38 },
  { name: 'İstanbul', country: 'TR', lat: 41.01, lon: 28.97 },
  { name: 'İzmir', country: 'TR', lat: 38.42, lon: 27.14 },
  { name: 'Kayseri', country: 'TR', lat: 38.73, lon: 35.49 },
  { name: 'Konya', country: 'TR', lat: 37.87, lon: 32.49 },
  { name: 'Malatya', country: 'TR', lat: 38.35, lon: 38.32 },
  { name: 'Mersin', country: 'TR', lat: 36.8, lon: 34.63 },
  { name: 'Samsun', country: 'TR', lat: 41.28, lon: 36.33 },
  { name: 'Trabzon', country: 'TR', lat: 41.0, lon: 39.73 },
];

export async function requestLocationPermission(): Promise<boolean> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
}

export async function getCurrentLocation(): Promise<Coords> {
  const { status } = await Location.getForegroundPermissionsAsync();
  if (status !== 'granted') {
    const granted = await requestLocationPermission();
    if (!granted) throw new Error('Konum izni reddedildi');
  }
  const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
}

export async function getCityNameFromCoords(lat: number, lon: number): Promise<string> {
  try {
    const results = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
    if (results && results.length > 0) {
      return results[0].city || results[0].region || 'Bilinmeyen Konum';
    }
  } catch {}
  return 'Mevcut Konum';
}
