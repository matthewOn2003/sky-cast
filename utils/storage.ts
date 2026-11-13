import { STORAGE_KEY } from "@/utils/constants";
import type { PrefsState } from "@/types/prefs";

type StoredPrefs = Partial<Omit<PrefsState, "hydrated">>;

/** localStorage can be blocked or full (private mode, quota). Every access is guarded. */
export function readStoredPrefs(): StoredPrefs | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredPrefs) : null;
  } catch {
    return null;
  }
}

export function writeStoredPrefs(prefs: PrefsState) {
  // `hydrated` is runtime-only and never written.
  const persisted: StoredPrefs = {
    theme: prefs.theme,
    tempUnit: prefs.tempUnit,
    windUnit: prefs.windUnit,
    defaultCity: prefs.defaultCity,
    currentCity: prefs.currentCity,
    compareCities: prefs.compareCities,
    recentSearches: prefs.recentSearches,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Ignore: preferences simply won't persist in this browser.
  }
}
