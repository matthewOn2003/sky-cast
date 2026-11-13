"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { CityHero } from "@/components/weather/CityHero";
import { DataStatus } from "@/components/weather/DataStatus";
import { OutlookCard } from "@/components/weather/OutlookCard";
import { HourlyStrip } from "@/components/weather/HourlyStrip";
import { WeekList } from "@/components/weather/WeekList";
import { AirCard } from "@/components/weather/AirCard";
import { UvCard } from "@/components/weather/UvCard";
import { SunCard } from "@/components/weather/SunCard";
import { ActivityList } from "@/components/weather/ActivityList";
import { formatDateLong } from "@/utils/format";
import { isThunderstormCode } from "@/utils/weatherCode";
import type { WeatherBundle } from "@/types/weather";

export default function Page() {
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => <Dashboard bundle={bundle} />}
    </WeatherGate>
  );
}

/** Headline follows the same thresholds as the rule engine: storms, rain, heat, then air quality. */
function headlineKeyFor(bundle: WeatherBundle): string {
  const nextHours = bundle.hourly.slice(0, 12);
  if (nextHours.some((hour) => isThunderstormCode(hour.weatherCode))) return "headline_storm";
  if (bundle.current.rainChance >= 40) return "headline_rain";
  if (bundle.current.feelsLike >= 35) return "headline_heat";
  if (bundle.air && bundle.air.usAqi > 100) return "headline_air";
  return "headline_good";
}

function Dashboard({ bundle }: { bundle: WeatherBundle }) {
  const { t, locale } = useLocale();
  const today = bundle.daily[0];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-2">
        <p className="card-eyebrow">{t("eyebrow_daily_outlook")}</p>
        <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{t(headlineKeyFor(bundle))}</h1>
        {today && <p className="text-sm text-subtle">{formatDateLong(today.date, locale)}</p>}
        <DataStatus bundle={bundle} />
      </header>

      <CityHero bundle={bundle} />
      <OutlookCard bundle={bundle} />
      <HourlyStrip bundle={bundle} />
      <WeekList bundle={bundle} />
      <AirCard air={bundle.air} />
      <UvCard index={bundle.current.uvIndex} />
      <SunCard today={today} />
      <ActivityList bundle={bundle} />
    </div>
  );
}
