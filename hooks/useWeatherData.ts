// src/hooks/useWeatherData.ts

import { useState, useEffect, useCallback } from 'react';
import { fetchRawWeather } from '@/services/weatherService';
import { fetchRawAqi } from '@/services/aqiService';
import { transformWeatherResponse, transformAqiResponse } from '@/services/dataTransformers';
import { WeatherData, AqiData } from '@/types/weather';
import { CityInfo } from '@/types/geocoding';
import { AppError } from '@/types/api';

interface UseWeatherDataReturn {
  weatherData: WeatherData | null;
  aqiData: AqiData | null;
  isLoading: boolean;
  error: AppError | null;
  refetch: () => void;
}

/**
 * 驱动指定城市天气数据和空气质量数据并发请求与状态聚合的自定义 Hook
 */
export const useWeatherData = (city: CityInfo | null): UseWeatherDataReturn => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [aqiData, setAqiData] = useState<AqiData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<AppError | null>(null);

  const loadWeatherAndAqi = useCallback(async () => {
    if (!city) return;

    setIsLoading(true);
    setError(null);

    const params = {
      latitude: city.latitude,
      longitude: city.longitude,
    };

    const [weatherResult, aqiResult] = await Promise.all([
      fetchRawWeather(params),
      fetchRawAqi(params),
    ]);

    if (weatherResult.error || !weatherResult.data) {
      setError({
        message: weatherResult.error ?? 'Failed to fetch weather data',
        code: 'WEATHER_FETCH_ERROR',
      });
      setIsLoading(false);
      return;
    }

    if (aqiResult.error || !aqiResult.data) {
      setError({
        message: aqiResult.error ?? 'Failed to fetch AQI data',
        code: 'AQI_FETCH_ERROR',
      });
      setIsLoading(false);
      return;
    }

    setWeatherData(transformWeatherResponse(weatherResult.data, city));
    setAqiData(transformAqiResponse(aqiResult.data));
    setIsLoading(false);
  }, [city]);

  useEffect(() => {
    loadWeatherAndAqi();
  }, [loadWeatherAndAqi]);

  return {
    weatherData,
    aqiData,
    isLoading,
    error,
    refetch: loadWeatherAndAqi,
  };
};