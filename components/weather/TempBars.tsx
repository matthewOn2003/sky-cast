"use client";

import { useLocale } from "@/i18n";
import { useUnits } from "@/hooks/useUnits";
import { useCityWeather } from "@/hooks/useCompareWeather";
import type { CityInfo } from "@/types/weather";

const SCALE_MAX_CELSIUS = 30;

/** Shared 0–30°C scale for quick visual comparison. Each row reads its own city's current temperature. */
export function TempBars({ cities }: { cities: CityInfo[] }) {
  const { t } = useLocale();
  return (
    <section aria-labelledby="temp-bars-title" className="card">
      <h2 id="temp-bars-title" className="card-title text-xl text-balance">{t("compare_bars_title")}</h2>
      <ul className="flex flex-col gap-3">
        {cities.map((city) => (
          <TempBarRow key={city.id} city={city} />
        ))}
      </ul>
      <p className="text-xs text-subtle">{t("compare_bars_note")}</p>
    </section>
  );
}

function TempBarRow({ city }: { city: CityInfo }) {
  const { temp } = useUnits();
  const { bundle } = useCityWeather(city);
  if (!bundle) return null;
  const celsius = bundle.current.temperature;
  const percent = Math.min(100, Math.max(0, (celsius / SCALE_MAX_CELSIUS) * 100));
  return (
    <li className="flex flex-col gap-1">
      <span className="text-sm font-medium">{city.name}</span>
      <span className="h-2 w-full rounded-full bg-line" role="presentation">
        <span className="block h-2 rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </span>
      <span className="num text-xs text-subtle">{temp(celsius)}</span>
    </li>
  );
}
