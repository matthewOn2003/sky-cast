import type { OpenMeteoAir, OpenMeteoForecast } from "@/types/open-meteo";
import type { AirQuality, CityInfo, CurrentConditions, DailyPoint, HourlyPoint, WeatherBundle } from "@/types/weather";

const HOURLY_WINDOW = 48;
const TREND_HOURS = 24;

/** Open-Meteo returns local times as "YYYY-MM-DDTHH:MM" when timezone=auto; matching them as strings avoids timezone shifts. */
function indexAtOrBefore(times: string[], target: string): number {
  let index = 0;
  for (let i = 0; i < times.length; i += 1) {
    if (times[i] <= target) index = i;
    else break;
  }
  return index;
}

function nearest(values: number[], index: number): number | null {
  return typeof values[index] === "number" ? values[index] : null;
}

export function transformForecast(raw: OpenMeteoForecast, city: CityInfo, airRaw: OpenMeteoAir | null): WeatherBundle {
  const { hourly, daily, current } = raw;
  const startIndex = indexAtOrBefore(hourly.time, current.time);

  const hourlyPoints: HourlyPoint[] = hourly.time
    .slice(startIndex, startIndex + HOURLY_WINDOW)
    .map((time, offset) => {
      const i = startIndex + offset;
      return {
        time,
        temperature: hourly.temperature_2m[i],
        feelsLike: hourly.apparent_temperature[i],
        weatherCode: hourly.weather_code[i],
        precipitationProbability: hourly.precipitation_probability[i] ?? 0,
        precipitation: hourly.precipitation[i] ?? 0,
        windSpeed: hourly.wind_speed_10m[i],
        humidity: hourly.relative_humidity_2m[i],
        uvIndex: nearest(hourly.uv_index, i),
      };
    });

  const dailyPoints: DailyPoint[] = daily.time.map((date, i) => ({
    date,
    high: daily.temperature_2m_max[i],
    low: daily.temperature_2m_min[i],
    weatherCode: daily.weather_code[i],
    sunrise: daily.sunrise[i],
    sunset: daily.sunset[i],
    precipitationProbability: daily.precipitation_probability_max[i] ?? 0,
    precipitationSum: daily.precipitation_sum[i] ?? 0,
    uvIndexMax: nearest(daily.uv_index_max, i),
    windSpeedMax: daily.wind_speed_10m_max[i],
  }));

  const currentConditions: CurrentConditions = {
    time: current.time,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    weatherCode: current.weather_code,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    windDirection: current.wind_direction_10m,
    pressure: current.pressure_msl,
    cloudCover: current.cloud_cover,
    visibility: nearest(hourly.visibility, startIndex),
    precipitation: current.precipitation,
    rainChance: hourly.precipitation_probability[startIndex] ?? 0,
    uvIndex: nearest(hourly.uv_index, startIndex),
    isDay: current.is_day === 1,
  };


  return {
    city,
    updatedAt: current.time,
    current: currentConditions,
    hourly: hourlyPoints,
    daily: dailyPoints,
    air: airRaw ? transformAir(airRaw) : null,
  };
}

export function transformAir(raw: OpenMeteoAir): AirQuality {
  const times = raw.hourly.time;
  const endIndex = indexAtOrBefore(times, raw.current.time);
  const startIndex = Math.max(0, endIndex - (TREND_HOURS - 1));
  const trend = times.slice(startIndex, endIndex + 1).map((time, offset) => ({
    time,
    usAqi: raw.hourly.us_aqi[startIndex + offset],
  }));

  return {
    time: raw.current.time,
    usAqi: raw.current.us_aqi,
    pm25: raw.current.pm2_5,
    pm10: raw.current.pm10,
    co: raw.current.carbon_monoxide,
    ozone: raw.current.ozone ?? null,
    no2: raw.current.nitrogen_dioxide ?? null,
    trend,
  };
}
