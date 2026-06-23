// src/services/geocodingService.ts

import { CityInfo, RawGeocodingResponse } from '@/types/geocoding';

const BASE_URL = 'https://geocoding-api.open-meteo.com/v1';
const SEARCH_COUNT = 5;
const SEARCH_LANGUAGE = 'en';

/**
 * 根据城市名称模糊查询匹配的地理位置信息列表
 */
export const searchCities = async (query: string): Promise<CityInfo[]> => {
  try {
    if (!query.trim()) {
      return [];
    }

    const url = new URL(`${BASE_URL}/search`);
    url.searchParams.set('name', query);
    url.searchParams.set('count', String(SEARCH_COUNT));
    url.searchParams.set('language', SEARCH_LANGUAGE);

    const response = await fetch(url.toString());
    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as RawGeocodingResponse;

    return (data.results ?? []).map((result) => ({
      name: result.name,
      country: result.country,
      latitude: result.latitude,
      longitude: result.longitude,
      timezone: result.timezone,
    }));
  } catch {
    return [];
  }
};
