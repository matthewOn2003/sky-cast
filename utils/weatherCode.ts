// WMO weather interpretation codes used by Open-Meteo.
type WeatherInfo = { key: string; icon: string };

const CODE_MAP: Record<number, WeatherInfo> = {
  0: { key: "wx_clear", icon: "wb_sunny" },
  1: { key: "wx_mainly_clear", icon: "wb_sunny" },
  2: { key: "wx_partly_cloudy", icon: "partly_cloudy_day" },
  3: { key: "wx_overcast", icon: "cloud" },
  45: { key: "wx_fog", icon: "foggy" },
  48: { key: "wx_fog", icon: "foggy" },
  51: { key: "wx_drizzle", icon: "rainy" },
  53: { key: "wx_drizzle", icon: "rainy" },
  55: { key: "wx_drizzle", icon: "rainy" },
  56: { key: "wx_freezing_drizzle", icon: "weather_mix" },
  57: { key: "wx_freezing_drizzle", icon: "weather_mix" },
  61: { key: "wx_rain", icon: "rainy" },
  63: { key: "wx_rain", icon: "rainy" },
  65: { key: "wx_rain", icon: "rainy" },
  66: { key: "wx_freezing_rain", icon: "weather_mix" },
  67: { key: "wx_freezing_rain", icon: "weather_mix" },
  71: { key: "wx_snow", icon: "ac_unit" },
  73: { key: "wx_snow", icon: "ac_unit" },
  75: { key: "wx_snow", icon: "ac_unit" },
  77: { key: "wx_snow_grains", icon: "ac_unit" },
  80: { key: "wx_showers", icon: "rainy" },
  81: { key: "wx_showers", icon: "rainy" },
  82: { key: "wx_showers", icon: "rainy" },
  85: { key: "wx_snow_showers", icon: "ac_unit" },
  86: { key: "wx_snow_showers", icon: "ac_unit" },
  95: { key: "wx_thunderstorm", icon: "thunderstorm" },
  96: { key: "wx_thunderstorm_hail", icon: "thunderstorm" },
  99: { key: "wx_thunderstorm_hail", icon: "thunderstorm" },
};

export function getWeatherInfo(code: number): WeatherInfo {
  return CODE_MAP[code] ?? { key: "wx_unknown", icon: "help" };
}

export const isThunderstormCode = (code: number) => code === 95 || code === 96 || code === 99;

/**
 * Colour illustrations cut from the design. Only some conditions have one; the rest fall back to
 * Material Symbols. Clear sky has no cut-out in the design, so it uses the symbol.
 */
export function getWeatherAsset(code: number): "partly-cloudy" | "rain" | null {
  if (code === 1 || code === 2) return "partly-cloudy";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  return null;
}
