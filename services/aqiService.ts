// src/services/aqiService.ts

import { RawOpenMeteoAqiResponse, FetchAqiParams } from '@/types/weather';
import { ApiResponse } from '@/types/api';

const BASE_URL = 'https://air-quality-api.open-meteo.com/v1';
const CACHE_REVALIDATE_SECONDS = 60;

/**
 * 获取指定经纬度的原始空气质量响应数据
 */
export const fetchRawAqi = async (
  params: FetchAqiParams
): Promise<ApiResponse<RawOpenMeteoAqiResponse>> => {
  try {
    const url = new URL(`${BASE_URL}/air-quality`);
    url.searchParams.set('latitude', String(params.latitude));
    url.searchParams.set('longitude', String(params.longitude));
    url.searchParams.set('current', 'pm10,pm2_5,carbon_monoxide,us_aqi');
    url.searchParams.set('timezone', params.timezone ?? 'auto');

    const response = await fetch(url.toString(), {
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return {
        data: null,
        error: `AQI API HTTP error: ${response.status}`,
        status: response.status,
      };
    }

    const data = await response.json() as RawOpenMeteoAqiResponse;
    return { data, error: null, status: 200 };
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Unknown network error';
    return { data: null, error, status: 500 };
  }
};