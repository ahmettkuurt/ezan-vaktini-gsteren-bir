import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { PrayerTimes } from '../services/prayerService';
import { Coords, City } from '../services/locationService';

interface AppState {
  coords: Coords | null;
  cityName: string;
  selectedCity: City | null;
  locationMode: 'gps' | 'city';
  prayerTimes: PrayerTimes | null;
  loading: boolean;
  error: string | null;
  notificationsEnabled: boolean;
}

type Action =
  | { type: 'SET_COORDS'; payload: Coords }
  | { type: 'SET_CITY_NAME'; payload: string }
  | { type: 'SET_SELECTED_CITY'; payload: City | null }
  | { type: 'SET_LOCATION_MODE'; payload: 'gps' | 'city' }
  | { type: 'SET_PRAYER_TIMES'; payload: PrayerTimes }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_NOTIFICATIONS'; payload: boolean };

const initialState: AppState = {
  coords: null,
  cityName: 'Konum Belirleniyor...',
  selectedCity: null,
  locationMode: 'gps',
  prayerTimes: null,
  loading: false,
  error: null,
  notificationsEnabled: false,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_COORDS': return { ...state, coords: action.payload };
    case 'SET_CITY_NAME': return { ...state, cityName: action.payload };
    case 'SET_SELECTED_CITY': return { ...state, selectedCity: action.payload };
    case 'SET_LOCATION_MODE': return { ...state, locationMode: action.payload };
    case 'SET_PRAYER_TIMES': return { ...state, prayerTimes: action.payload };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'SET_NOTIFICATIONS': return { ...state, notificationsEnabled: action.payload };
    default: return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be inside AppProvider');
  return ctx;
}
