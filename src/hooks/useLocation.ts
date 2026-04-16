import { useEffect, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import { getCurrentLocation, getCityNameFromCoords } from '../services/locationService';
import { fetchPrayerTimes, fetchPrayerTimesByCity } from '../services/prayerService';

export function useLocation() {
  const { state, dispatch } = useAppContext();

  const fetchGPS = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    try {
      const coords = await getCurrentLocation();
      const cityName = await getCityNameFromCoords(coords.latitude, coords.longitude);
      dispatch({ type: 'SET_COORDS', payload: coords });
      dispatch({ type: 'SET_CITY_NAME', payload: cityName });
      dispatch({ type: 'SET_LOCATION_MODE', payload: 'gps' });
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message || 'Konum alınamadı' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [dispatch]);

  useEffect(() => {
    if (!state.coords && state.locationMode === 'gps') fetchGPS();
  }, []);

  return { fetchGPS };
}
