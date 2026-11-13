export interface CityInfo {
  id: string;
  name: string;
  region?: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface CurrentConditions {
  time: string; // local ISO time, e.g. "2026-06-23T11:00"
  temperature: number;
  feelsLike: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  cloudCover: number;
  visibility: number | null;
  precipitation: number;
  rainChance: number;
  uvIndex: number | null;
  isDay: boolean;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  feelsLike: number;
  weatherCode: number;
  precipitationProbability: number;
  precipitation: number;
  windSpeed: number;
  humidity: number;
  uvIndex: number | null;
}

export interface DailyPoint {
  date: string; // "YYYY-MM-DD" in the city's timezone
  high: number;
  low: number;
  weatherCode: number;
  sunrise: string;
  sunset: string;
  precipitationProbability: number;
  precipitationSum: number;
  uvIndexMax: number | null;
  windSpeedMax: number;
}

export interface AirQuality {
  time: string;
  usAqi: number;
  pm25: number;
  pm10: number;
  co: number;
  ozone: number | null;
  no2: number | null;
  trend: { time: string; usAqi: number }[];
}

export interface WeatherBundle {
  city: CityInfo;
  updatedAt: string;
  current: CurrentConditions;
  hourly: HourlyPoint[]; // the next 48 hours from the current hour
  daily: DailyPoint[];
  air: AirQuality | null; // null when the air-quality source is unavailable
}

export type CitySearchResult = CityInfo;
