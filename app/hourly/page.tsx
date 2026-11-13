"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { useUnits } from "@/hooks/useUnits";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { HourlyChart } from "@/components/weather/HourlyChart";
import { DataStatus } from "@/components/weather/DataStatus";
import { clockFromLocalIso, dateKey, weekdayFromDate } from "@/utils/format";

export default function Page() {
  const { t, locale } = useLocale();
  const { temp, wind } = useUnits();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("hourly_title")} subtitle={t("hourly_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <div className="flex flex-col gap-4">
            <HourlyChart hourly={bundle.hourly} />
            <ol className="card gap-0 p-2">
              {bundle.hourly.map((hour, index) => {
                const newDay = index === 0 || dateKey(hour.time) !== dateKey(bundle.hourly[index - 1].time);
                return (
                  <li key={hour.time}>
                    {newDay && (
                      <p className="card-eyebrow px-3 pb-1 pt-3">
                        {index === 0 ? t("today") : weekdayFromDate(dateKey(hour.time), locale)}
                      </p>
                    )}
                    <div className="grid grid-cols-[3.25rem_2rem_1fr_3rem_4.5rem] items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-tile">
                      <span className="num text-subtle">{index === 0 ? t("now") : clockFromLocalIso(hour.time)}</span>
                      <WeatherIcon code={hour.weatherCode} className="text-[22px] text-primary" />
                      <span className="num font-semibold">{temp(hour.temperature)}</span>
                      <span className="num text-xs text-subtle">{hour.precipitationProbability}%</span>
                      <span className="num text-right text-xs text-subtle">{wind(hour.windSpeed)}</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </>
      )}
    </WeatherGate>
  );
}
