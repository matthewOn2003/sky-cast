"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { AdvisoryList } from "@/components/weather/AdvisoryList";
import { DataStatus } from "@/components/weather/DataStatus";
import { computeAdvisories } from "@/utils/alerts";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("alerts_title")} subtitle={t("alerts_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <AdvisoryList advisories={computeAdvisories(bundle)} />
        </>
      )}
    </WeatherGate>
  );
}
