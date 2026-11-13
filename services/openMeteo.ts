import type { OpenMeteoAir, OpenMeteoForecast, OpenMeteoGeocoding } from "@/types/open-meteo";

// Open-Meteo is free and needs no API key. Requests run on the server (route handlers),
// so the browser never talks to Open-Meteo directly.
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

const FORECAST_REVALIDATE_SECONDS = 600;
const AIR_REVALIDATE_SECONDS = 1800;

export class UpstreamError extends Error {}

async function getJson<T>(url: URL, revalidate: number): Promise<T> {
  const response = await fetch(url, { next: { revalidate } });
  if (!response.ok) {
    throw new UpstreamError(`Open-Meteo responded with HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export function fetchForecast(params: { latitude: number; longitude: number; timezone: string; days: number }) {
  const url = new URL(FORECAST_URL);
  url.search = new URLSearchParams({
    latitude: String(params.latitude),
    longitude: String(params.longitude),
    timezone: params.timezone,
    forecast_days: String(params.days),
    wind_speed_unit: "kmh",
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover,precipitation,is_day",
    hourly:
      "temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,relative_humidity_2m,uv_index,visibility",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,precipitation_sum,uv_index_max,wind_speed_10m_max",
  }).toString();
  return getJson<OpenMeteoForecast>(url, FORECAST_REVALIDATE_SECONDS);
}

export function fetchAir(params: { latitude: number; longitude: number; timezone: string }) {
  const url = new URL(AIR_URL);
  url.search = new URLSearchParams({
    latitude: String(params.latitude),
    longitude: String(params.longitude),
    timezone: params.timezone,
    current: "us_aqi,pm2_5,pm10,carbon_monoxide,ozone,nitrogen_dioxide",
    hourly: "us_aqi",
    // One past day keeps the 24-hour AQI trend complete even before noon.
    past_days: "1",
  }).toString();
  return getJson<OpenMeteoAir>(url, AIR_REVALIDATE_SECONDS);
}

export function fetchGeocoding(query: string, count = 8) {
  const url = new URL(GEOCODING_URL);
  url.search = new URLSearchParams({ name: query, count: String(count), language: "en", format: "json" }).toString();
  return getJson<OpenMeteoGeocoding>(url, FORECAST_REVALIDATE_SECONDS);
}
