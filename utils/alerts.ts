import { isThunderstormCode } from "@/utils/weatherCode";
import type { WeatherBundle } from "@/types/weather";

// Advisories computed from the forecast. They are NOT official government warnings,
// and the UI labels them that way.
export type AdvisoryKey = "alert_thunderstorm" | "alert_heavy_rain" | "alert_heat" | "alert_wind" | "alert_air";

export interface Advisory {
  key: AdvisoryKey;
  time: string | null; // local time of first occurrence, null when it applies now
}

const WINDOW_HOURS = 48;

export function computeAdvisories(bundle: WeatherBundle): Advisory[] {
  const window = bundle.hourly.slice(0, WINDOW_HOURS);
  const found: Advisory[] = [];

  const storm = window.find((hour) => isThunderstormCode(hour.weatherCode));
  if (storm) found.push({ key: "alert_thunderstorm", time: storm.time });

  const rain = window.find((hour) => hour.precipitation >= 4);
  if (rain) found.push({ key: "alert_heavy_rain", time: rain.time });

  const heat = window.find((hour) => hour.feelsLike >= 35);
  if (heat) found.push({ key: "alert_heat", time: heat.time });

  const wind = window.find((hour) => hour.windSpeed >= 50);
  if (wind) found.push({ key: "alert_wind", time: wind.time });

  if (bundle.air && bundle.air.usAqi > 150) found.push({ key: "alert_air", time: null });

  return found;
}
