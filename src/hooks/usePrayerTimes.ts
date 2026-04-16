import { useEffect, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import { fetchPrayerTimes, fetchPrayerTimesByCity } from '../services/prayerService';

export function usePrayerTimes() {
  const { state, dispatch } = useAppContext();

  const load = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    try {
      let resp;
      if (state.locationMode === 'city' && state.selectedCity) {
        resp = await fetchPrayerTimesByCity(state.selectedCity.name, state.selectedCity.country);
      } else if (state.coords) {
        resp = await fetchPrayerTimes(state.coords.latitude, state.coords.longitude);
      } else {
        return;
      }
      dispatch({ type: 'SET_PRAYER_TIMES', payload: resp.data.timings });
    } catch (e: any) {
      dispatch({ type: 'SET_ERROR', payload: e.message || 'Vakitler alınamadı' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.coords, state.selectedCity, state.locationMode, dispatch]);

  useEffect(() => {
    if (state.coords || state.selectedCity) load();
  }, [state.coords, state.selectedCity]);

  return { load };
}
