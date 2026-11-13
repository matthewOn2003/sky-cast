"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { useGetOfficialAlertsQuery } from "@/store/weatherApi";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { AdvisoryList } from "@/components/weather/AdvisoryList";
import { OfficialAlertList } from "@/components/weather/OfficialAlertList";
import { DataStatus } from "@/components/weather/DataStatus";
import { computeAdvisories } from "@/utils/alerts";
import type { WeatherBundle } from "@/types/weather";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("alerts_title")} subtitle={t("alerts_subtitle")} />
          <div className="mb-4"><DataStatus bundle={bundle} /></div>
          <div className="flex flex-col gap-6">
            <OfficialSection bundle={bundle} />
            <section aria-labelledby="computed-title" className="flex flex-col gap-3">
              <h2 id="computed-title" className="card-eyebrow">{t("alerts_computed_title")}</h2>
              <p className="text-xs text-subtle">{t("alerts_computed_note")}</p>
              <AdvisoryList advisories={computeAdvisories(bundle)} />
            </section>
          </div>
        </>
      )}
    </WeatherGate>
  );
}

/** Official NWS alerts are requested only for US cities, where the source has coverage. */
function OfficialSection({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  const isUs = bundle.city.country === "United States";
  const { data, isError } = useGetOfficialAlertsQuery(
    { latitude: bundle.city.latitude, longitude: bundle.city.longitude },
    { skip: !isUs },
  );

  return (
    <section aria-labelledby="official-title" className="flex flex-col gap-3">
      <h2 id="official-title" className="card-eyebrow">{t("alerts_official_title")}</h2>
      {!isUs && <p className="card text-sm text-subtle">{t("alerts_official_unavailable")}</p>}
      {isUs && isError && <p role="alert" className="card text-sm text-danger">{t("alerts_official_error")}</p>}
      {isUs && data && <OfficialAlertList alerts={data} />}
    </section>
  );
}
