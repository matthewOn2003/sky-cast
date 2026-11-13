import type { TempUnit, WindUnit } from "@/types/prefs";

export const toFahrenheit = (celsius: number) => (celsius * 9) / 5 + 32;

export function formatTemp(celsius: number, unit: TempUnit): string {
  const value = unit === "F" ? toFahrenheit(celsius) : celsius;
  return `${Math.round(value)}°`;
}

export function formatWind(kmh: number, unit: WindUnit): string {
  return unit === "mph" ? `${Math.round(kmh * 0.621371)} mph` : `${Math.round(kmh)} km/h`;
}

/** "2026-06-23T11:00" -> "11:00". Local times from Open-Meteo are read as text on purpose. */
export function clockFromLocalIso(value: string): string {
  return value.slice(11, 16);
}

/** Weekday label for a "YYYY-MM-DD" date, computed in UTC so the browser timezone cannot shift it. */
export function weekdayFromDate(date: string, locale: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", { weekday: "short", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, day)),
  );
}

export function dateKey(value: string): string {
  return value.slice(0, 10);
}

export function formatDuration(startIso: string, endIso: string): { hours: number; minutes: number } {
  const start = new Date(`${startIso}:00Z`).getTime();
  const end = new Date(`${endIso}:00Z`).getTime();
  const total = Math.max(0, Math.round((end - start) / 60000));
  return { hours: Math.floor(total / 60), minutes: total % 60 };
}

const COMPASS_KEYS = ["compass_n", "compass_ne", "compass_e", "compass_se", "compass_s", "compass_sw", "compass_w", "compass_nw"] as const;

export function compassKey(degrees: number): (typeof COMPASS_KEYS)[number] {
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return COMPASS_KEYS[index];
}

export function formatDateLong(date: string, locale: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

/** Chart values follow the same unit preference as the text, so axes and labels always agree. */
export const convertTemp = (celsius: number, unit: TempUnit) => (unit === "F" ? toFahrenheit(celsius) : celsius);
