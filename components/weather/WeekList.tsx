"use client";

import { useLocale } from "@/i18n";
import { useUnits } from "@/hooks/useUnits";
import { weekdayFromDate } from "@/utils/format";
import type { WeatherBundle } from "@/types/weather";
import { WeatherIcon } from "./WeatherIcon";

/** Rows show each day's low and high against the week's overall range. */
export function WeekList({ bundle, days = 7 }: { bundle: WeatherBundle; days?: number }) {
  const { t, locale } = useLocale();
  const { temp } = useUnits();
  const rows = bundle.daily.slice(0, days);
  const min = Math.min(...rows.map((day) => day.low));
  const max = Math.max(...rows.map((day) => day.high));
  const span = Math.max(1, max - min);

  return (
    <section aria-labelledby="week-title" className="card">
      <h2 id="week-title" className="card-title">{t("week_title")}</h2>
      <ul className="flex flex-col gap-3">
        {rows.map((day, index) => {
          const left = ((day.low - min) / span) * 100;
          const width = ((day.high - day.low) / span) * 100;
          return (
            <li key={day.date} className="grid grid-cols-[3.5rem_1.75rem_2.75rem_1fr_2.75rem] items-center gap-2 text-sm">
              <span className="font-medium">{index === 0 ? t("today") : weekdayFromDate(day.date, locale)}</span>
              <WeatherIcon code={day.weatherCode} className="text-[20px] text-primary" />
              <span className="num text-right text-subtle">{temp(day.low)}</span>
              <span className="relative h-1.5 rounded-full bg-line" aria-hidden="true">
                <span
                  className="absolute top-0 h-1.5 rounded-full bg-primary"
                  style={{ left: `${left}%`, width: `${Math.max(width, 4)}%` }}
                />
              </span>
              <span className="num text-right font-medium">{temp(day.high)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
