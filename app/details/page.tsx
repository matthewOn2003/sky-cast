"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { DetailGrid } from "@/components/weather/DetailGrid";
import { SunCard } from "@/components/weather/SunCard";
import { DataStatus } from "@/components/weather/DataStatus";
import { UvCard } from "@/components/weather/UvCard";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("details_title")} subtitle={t("details_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <div className="flex flex-col gap-4">
            <section className="card"><DetailGrid current={bundle.current} /></section>
            <UvCard index={bundle.current.uvIndex} />
            <SunCard today={bundle.daily[0]} />
          </div>
        </>
      )}
    </WeatherGate>
  );
}
