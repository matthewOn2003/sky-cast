"use client";

import { useLocale } from "@/i18n";
import { useUnits } from "@/hooks/useUnits";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui";
import { getWeatherInfo } from "@/utils/weatherCode";
import type { WeatherBundle } from "@/types/weather";
import { WeatherIcon } from "./WeatherIcon";

export function CityHero({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  const { temp } = useUnits();
  const { city, current, daily } = bundle;
  const today = daily[0];
  const description = t(getWeatherInfo(current.weatherCode).key);

  return (
    <section aria-label={`${t("nav_weather")} — ${city.name}`} className="card overflow-hidden bg-gradient-to-br from-primary/10 via-accent to-accent">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href="/search" className="inline-flex items-center gap-1 text-base font-semibold hover:text-primary">
            {city.name}
            <Icon name="north_east" className="text-[16px]" />
          </Link>
          <p className="text-sm text-subtle">
            {[city.region, city.country].filter(Boolean).join(", ")}
          </p>
        </div>
        <p className="text-sm font-medium text-subtle">{description}</p>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="num text-7xl font-semibold leading-none tracking-tight sm:text-8xl">{temp(current.temperature)}</p>
          <p className="mt-3 text-sm text-subtle">
            {t("feels_like", { temp: temp(current.feelsLike) })}
          </p>
          {today && (
            <p className="num text-sm text-subtle">
              {t("high_low", { high: temp(today.high), low: temp(today.low) })}
            </p>
          )}
        </div>
        <WeatherIcon code={current.weatherCode} className="text-[88px] leading-none text-primary sm:text-[110px]" />
      </div>
    </section>
  );
}
