"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { ForecastChart } from "@/components/weather/ForecastChart";
import { WeekList } from "@/components/weather/WeekList";
import { DataStatus } from "@/components/weather/DataStatus";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("forecast_title")} subtitle={t("forecast_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <div className="flex flex-col gap-4">
            <ForecastChart daily={bundle.daily.slice(0, 7)} />
            <WeekList bundle={bundle} />
          </div>
        </>
      )}
    </WeatherGate>
  );
}
