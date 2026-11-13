"use client";

import { useGetWeatherQuery } from "@/store/weatherApi";
import type { CityInfo } from "@/types/weather";

/** Fetches one city's bundle. Compare uses this once per card, so each city has its own cache entry. */
export function useCityWeather(city: CityInfo) {
  const { data, isLoading, isError } = useGetWeatherQuery(city);
  return { bundle: data ?? null, isLoading, isError };
}
