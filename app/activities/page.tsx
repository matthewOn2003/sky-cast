"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { ActivityList } from "@/components/weather/ActivityList";
import { DataStatus } from "@/components/weather/DataStatus";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("activities_title")} subtitle={t("activities_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <ActivityList bundle={bundle} />
        </>
      )}
    </WeatherGate>
  );
}
