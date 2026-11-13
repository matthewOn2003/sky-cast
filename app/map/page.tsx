"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { SchematicMap } from "@/components/map/SchematicMap";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("map_title")} subtitle={t("map_subtitle")} />
          <SchematicMap bundle={bundle} />
        </>
      )}
    </WeatherGate>
  );
}
