// src/services/weatherService.ts

import { RawOpenMeteoResponse, FetchWeatherParams } from '@/types/weather';
import { ApiResponse } from '@/types/api';

const BASE_URL = 'https://api.open-meteo.com/v1';
const CACHE_REVALIDATE_SECONDS = 60;

/**
 * 获取指定经纬度的原始天气预报响应数据
 */
export const fetchRawWeather = async (
  params: FetchWeatherParams
): Promise<ApiResponse<RawOpenMeteoResponse>> => {
  try {
    const url = new URL(`${BASE_URL}/forecast`);
    url.searchParams.set('latitude', String(params.latitude));
    url.searchParams.set('longitude', String(params.longitude));
    url.searchParams.set('current', 'temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m');
    url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum');
    url.searchParams.set('timezone', params.timezone ?? 'auto');
    url.searchParams.set('forecast_days', '7');

    const response = await fetch(url.toString(), {
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return {
        data: null,
        error: `Weather API HTTP error: ${response.status}`,
        status: response.status,
      };
    }

    const data = await response.json() as RawOpenMeteoResponse;
    return { data, error: null, status: 200 };
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Unknown network error';
    return { data: null, error, status: 500 };
  }
};