export interface RawOpenMeteoCurrentWeather {
  time: string;
  temperature_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  relative_humidity_2m: number;
}

export interface RawOpenMeteoForecastDay {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
  precipitation_sum: number[];
}

export interface RawOpenMeteoResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: RawOpenMeteoCurrentWeather;
  daily: RawOpenMeteoForecastDay;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  weatherCode: number;
  description: string;
  windSpeed: number;
  humidity: number;
  updatedAt: string;
}

export interface ForecastDay {
  date: string;
  high: number;
  low: number;
  weatherCode: number;
  description: string;
  precipitation: number;
}

export interface FetchWeatherParams {
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface FetchAqiParams {
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface WeatherData {
  city: CityResult;
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface RawOpenMeteoAqiCurrent {
  time: string;
  pm10: number;
  pm2_5: number;
  carbon_monoxide: number;
  us_aqi: number;
}

export interface RawOpenMeteoAqiResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: RawOpenMeteoAqiCurrent;
}

export type AqiLevel =
  | 'Good'
  | 'Moderate'
  | 'Unhealthy for Sensitive Groups'
  | 'Unhealthy'
  | 'Very Unhealthy'
  | 'Hazardous';

export interface AqiData {
  aqi: number;
  level: AqiLevel;
  pm25: number;
  pm10: number;
  co: number;
  hexColor: string;
  updatedAt: string;
}

export interface RawGeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id?: number;
  admin2_id?: number;
  timezone: string;
  population?: number;
  country_id: number;
  country: string;
  admin1?: string;
  admin2?: string;
}

export interface RawGeocodingResponse {
  results?: RawGeocodingResult[];
  generationtime_ms: number;
}

export interface CityResult {
  id: string;
  name: string;
  country: string;
  region?: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

export type AppErrorCode = 'NETWORK_ERROR' | 'NOT_FOUND' | 'RATE_LIMIT' | 'PARSE_ERROR' | 'UNKNOWN';

export interface AppError {
  message: string;
  code: AppErrorCode;
}