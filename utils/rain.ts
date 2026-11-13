import type { HourlyPoint } from "@/types/weather";

/** First hour in the next 12 with a meaningful rain chance, or null. */
export function firstRainHour(hourly: HourlyPoint[]): HourlyPoint | null {
  return hourly.slice(0, 12).find((hour) => hour.precipitationProbability >= 40) ?? null;
}
