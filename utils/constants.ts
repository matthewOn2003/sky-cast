import type { CityInfo } from "@/types/weather";

export const STORAGE_KEY = "skycast:prefs";
export const MAX_COMPARE_CITIES = 4;
export const MAX_RECENT_SEARCHES = 5;

/** Opening city before the user chooses one. Matches the design examples. */
export const DEFAULT_CITY: CityInfo = {
  id: "san-francisco",
  name: "San Francisco",
  region: "California",
  country: "United States",
  latitude: 37.7749,
  longitude: -122.4194,
  timezone: "America/Los_Angeles",
};
