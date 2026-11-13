"use client";

import { useAppSelector } from "@/store/hooks";
import { useGetWeatherQuery } from "@/store/weatherApi";
import type { CityInfo } from "@/types/weather";

/** Weather for the currently selected city, or for a given city when one is passed in. */
export function useWeather(city?: CityInfo, days?: number, skip = false) {
  const current = useAppSelector((state) => state.prefs.currentCity);
  const target = city ?? current;
  const query = useGetWeatherQuery({ ...target, days }, { skip });
  return {
    city: target,
    bundle: skip ? null : (query.data ?? null),
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
