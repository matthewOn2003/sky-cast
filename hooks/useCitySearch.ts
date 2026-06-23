// src/hooks/useCitySearch.ts

import { useState, useEffect } from 'react';
import { searchCities } from '@/services/geocodingService';
import { CityInfo } from '@/types/geocoding';

const DEBOUNCE_DELAY_MS = 400;
const MIN_QUERY_LENGTH = 2;

/**
 * 处理城市搜索输入防抖逻辑并管理搜索结果状态的自定义 Hook
 */
export const useCitySearch = (query: string) => {
  const [results, setResults] = useState<CityInfo[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  useEffect(() => {
    if (query.trim().length < MIN_QUERY_LENGTH) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const cities = await searchCities(query);
      setResults(cities);
      setIsSearching(false);
    }, DEBOUNCE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [query]);

  return { results, isSearching };
};