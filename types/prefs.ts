import type { CityInfo } from "@/types/weather";

export type ThemeMode = "light" | "dark" | "system";
export type TempUnit = "C" | "F";
export type WindUnit = "kmh" | "mph";

export interface PrefsState {
  theme: ThemeMode;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  defaultCity: CityInfo;
  currentCity: CityInfo;
  compareCities: CityInfo[];
  recentSearches: CityInfo[];
  hydrated: boolean;
}
