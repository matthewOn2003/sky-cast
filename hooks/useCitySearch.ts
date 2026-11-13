"use client";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useSearchCitiesQuery } from "@/store/weatherApi";

const DEBOUNCE_DELAY_MS = 400;
const MIN_QUERY_LENGTH = 2;

/** Debounced geocoding. Requests are skipped until the debounced query is long enough. */
export function useCitySearch(query: string) {
  const debounced = useDebouncedValue(query.trim(), DEBOUNCE_DELAY_MS);
  const enabled = debounced.length >= MIN_QUERY_LENGTH;
  const { data, isFetching, isError } = useSearchCitiesQuery(debounced, { skip: !enabled });
  return {
    results: enabled ? (data ?? []) : [],
    isSearching: enabled && isFetching,
    isError: enabled && isError,
    isReady: enabled,
  };
}
