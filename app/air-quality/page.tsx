"use client";

import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";
import { DataStatus } from "@/components/weather/DataStatus";
import { AqiMeter } from "@/components/weather/AirCard";
import { AqiTrend } from "@/components/weather/AqiTrend";
import { getAqiBand } from "@/utils/aqi";

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => {
        const air = bundle.air;
        if (!air) {
          return (
            <>
              <PageHeader title={t("air_title")} subtitle={t("air_subtitle")} />
              <section className="card"><p className="text-sm text-subtle">{t("air_unavailable")}</p></section>
            </>
          );
        }
        const band = getAqiBand(air.usAqi);
        const pollutants: { label: string; value: string }[] = [
          { label: t("pm25"), value: `${air.pm25} µg/m³` },
          { label: t("pm10"), value: `${air.pm10} µg/m³` },
          { label: t("co"), value: `${air.co} µg/m³` },
          { label: t("ozone"), value: air.ozone === null ? "—" : `${air.ozone} µg/m³` },
          { label: t("no2"), value: air.no2 === null ? "—" : `${air.no2} µg/m³` },
        ];

        return (
          <>
            <PageHeader title={t("air_title")} subtitle={t("air_subtitle")} />
            <div className="mb-4"><DataStatus bundle={bundle} /></div>
            <div className="flex flex-col gap-4">
              <section className="card">
                <p className="card-eyebrow">{t("aqi_us")}</p>
                <div className="flex items-end gap-4">
                  <p className="num text-7xl font-semibold leading-none" style={{ color: band.color }}>{air.usAqi}</p>
                  <p className="pb-2 text-lg font-semibold" style={{ color: band.color }}>{t(band.key)}</p>
                </div>
                <AqiMeter value={air.usAqi} color={band.color} />
                <p className="text-sm text-subtle">{t(band.guidanceKey)}</p>
                <p className="text-xs text-subtle">{t("epa_standard")}</p>
              </section>

              <section aria-labelledby="pollutants-title" className="card">
                <h2 id="pollutants-title" className="card-title">{t("air_quality")}</h2>
                <dl className="grid grid-cols-2 gap-3">
                  {pollutants.map((item) => (
                    <div key={item.label} className="tile">
                      <dt className="text-xs text-subtle">{item.label}</dt>
                      <dd className="num text-base font-semibold">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="trend-title" className="card">
                <h2 id="trend-title" className="card-title">{t("air_trend_title")}</h2>
                <AqiTrend air={air} />
              </section>
            </div>
          </>
        );
      }}
    </WeatherGate>
  );
}
