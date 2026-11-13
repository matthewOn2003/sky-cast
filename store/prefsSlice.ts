import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PrefsState, ThemeMode, TempUnit, WindUnit } from "@/types/prefs";
import type { CityInfo } from "@/types/weather";
import { DEFAULT_CITY, MAX_COMPARE_CITIES, MAX_RECENT_SEARCHES } from "@/utils/constants";

export const initialPrefsState: PrefsState = {
  theme: "system",
  tempUnit: "C",
  windUnit: "kmh",
  defaultCity: DEFAULT_CITY,
  currentCity: DEFAULT_CITY,
  compareCities: [],
  recentSearches: [],
  hydrated: false,
};

const sameCity = (a: CityInfo, b: CityInfo) => a.latitude === b.latitude && a.longitude === b.longitude;

const prefsSlice = createSlice({
  name: "prefs",
  initialState: initialPrefsState,
  reducers: {
    /** Loads saved preferences once on the client, after the first render. */
    hydratePrefs(state, action: PayloadAction<Partial<PrefsState> | null>) {
      const saved = action.payload;
      if (saved) {
        if (saved.theme) state.theme = saved.theme;
        if (saved.tempUnit) state.tempUnit = saved.tempUnit;
        if (saved.windUnit) state.windUnit = saved.windUnit;
        if (saved.defaultCity) state.defaultCity = saved.defaultCity;
        // First visit (nothing saved yet) opens the default city.
        if (saved.currentCity) state.currentCity = saved.currentCity;
        else if (saved.defaultCity) state.currentCity = saved.defaultCity;
        if (saved.compareCities) state.compareCities = saved.compareCities.slice(0, MAX_COMPARE_CITIES);
        if (saved.recentSearches) state.recentSearches = saved.recentSearches.slice(0, MAX_RECENT_SEARCHES);
      }
      state.hydrated = true;
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    setTempUnit(state, action: PayloadAction<TempUnit>) {
      state.tempUnit = action.payload;
    },
    setWindUnit(state, action: PayloadAction<WindUnit>) {
      state.windUnit = action.payload;
    },
    setDefaultCity(state, action: PayloadAction<CityInfo>) {
      state.defaultCity = action.payload;
    },
    /** Selecting a city also records it as a recent search. */
    setCurrentCity(state, action: PayloadAction<CityInfo>) {
      const city = action.payload;
      state.currentCity = city;
      state.recentSearches = [city, ...state.recentSearches.filter((item) => !sameCity(item, city))].slice(0, MAX_RECENT_SEARCHES);
    },
    addCompareCity(state, action: PayloadAction<CityInfo>) {
      const city = action.payload;
      if (state.compareCities.length >= MAX_COMPARE_CITIES) return;
      if (state.compareCities.some((item) => sameCity(item, city))) return;
      state.compareCities.push(city);
    },
    removeCompareCity(state, action: PayloadAction<CityInfo>) {
      state.compareCities = state.compareCities.filter((item) => !sameCity(item, action.payload));
    },
    clearCompareCities(state) {
      state.compareCities = [];
    },
    clearRecentSearches(state) {
      state.recentSearches = [];
    },
  },
});

export const {
  hydratePrefs,
  setTheme,
  setTempUnit,
  setWindUnit,
  setDefaultCity,
  setCurrentCity,
  addCompareCity,
  removeCompareCity,
  clearCompareCities,
  clearRecentSearches,
} = prefsSlice.actions;

export default prefsSlice.reducer;
