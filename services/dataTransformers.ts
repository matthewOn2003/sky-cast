// src/services/dataTransformers.ts

import {
  RawOpenMeteoResponse,
  WeatherData,
  ForecastDay,
  RawOpenMeteoAqiResponse,
  AqiData,
  AqiLevel,
  CityResult,
} from '@/types/weather';
import { CityInfo } from '@/types/geocoding';
import { getWeatherDescription } from '@/lib/weatherCodeMap';

const cityInfoToCityResult = (city: CityInfo): CityResult => ({
  id: `${city.latitude},${city.longitude}`,
  name: city.name,
  country: city.country,
  latitude: city.latitude,
  longitude: city.longitude,
  timezone: city.timezone,
});

const getAqiMetadata = (
  usAqi: number,
): { level: AqiLevel; hexColor: string } => {
  if (usAqi <= 50) return { level: 'Good', hexColor: '#00e400' };
  if (usAqi <= 100) return { level: 'Moderate', hexColor: '#ff9800' };
  if (usAqi <= 150) {
    return { level: 'Unhealthy for Sensitive Groups', hexColor: '#ff7e00' };
  }
  if (usAqi <= 200) return { level: 'Unhealthy', hexColor: '#ff0000' };
  if (usAqi <= 300) return { level: 'Very Unhealthy', hexColor: '#8f3f97' };
  return { level: 'Hazardous', hexColor: '#7e0023' };
};

/**
 * 将天气接口返回的原始数据结构转换为应用端统一的标准天气数据结构
 */
export const transformWeatherResponse = (
  raw: RawOpenMeteoResponse,
  city: CityInfo,
): WeatherData => {
  const forecast: ForecastDay[] = raw.daily.time.map((date, index) => ({
    date,
    high: raw.daily.temperature_2m_max[index],
    low: raw.daily.temperature_2m_min[index],
    weatherCode: raw.daily.weather_code[index],
    description: getWeatherDescription(raw.daily.weather_code[index]),
    precipitation: raw.daily.precipitation_sum[index],
  }));

  return {
    city: cityInfoToCityResult(city),
    current: {
      temperature: raw.current.temperature_2m,
      feelsLike: raw.current.temperature_2m,
      weatherCode: raw.current.weather_code,
      description: getWeatherDescription(raw.current.weather_code),
      windSpeed: raw.current.wind_speed_10m,
      humidity: raw.current.relative_humidity_2m,
      updatedAt: raw.current.time,
    },
    forecast,
  };
};

/**
 * 将空气质量接口返回的原始数据结构转换为应用端统一的空气质量数据结构
 */
export const transformAqiResponse = (raw: RawOpenMeteoAqiResponse): AqiData => {
  const { level, hexColor } = getAqiMetadata(raw.current.us_aqi);

  return {
    aqi: raw.current.us_aqi,
    level,
    hexColor,
    pm25: raw.current.pm2_5,
    pm10: raw.current.pm10,
    co: raw.current.carbon_monoxide,
    updatedAt: raw.current.time,
  };
};
