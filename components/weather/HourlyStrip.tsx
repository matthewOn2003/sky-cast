"use client";

import { useLocale } from "@/i18n";
import { Link } from "@/i18n/navigation";
import { useUnits } from "@/hooks/useUnits";
import { clockFromLocalIso } from "@/utils/format";
import type { WeatherBundle } from "@/types/weather";
import { WeatherIcon } from "./WeatherIcon";

export function HourlyStrip({ bundle, hours = 8 }: { bundle: WeatherBundle; hours?: number }) {
  const { t } = useLocale();
  const { temp } = useUnits();
  const items = bundle.hourly.slice(0, hours);

  return (
    <section aria-labelledby="hourly-strip-title" className="card">
      <div className="flex items-center justify-between">
        <h2 id="hourly-strip-title" className="card-title">{t("next_hours")}</h2>
        <Link href="/hourly" className="text-sm font-medium text-primary hover:underline">{t("full_forecast")} →</Link>
      </div>
      <ol className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {items.map((hour, index) => (
          <li
            key={hour.time}
            className={`flex min-w-[4.5rem] flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center ${
              index === 0 ? "bg-primary/10 text-primary" : "text-scene-content"
            }`}
          >
            <span className="text-xs font-medium text-subtle">{index === 0 ? t("now") : clockFromLocalIso(hour.time)}</span>
            <WeatherIcon code={hour.weatherCode} className="text-[26px]" />
            <span className="num text-base font-semibold">{temp(hour.temperature)}</span>
            <span className="num text-xs text-subtle">{hour.precipitationProbability}%</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
