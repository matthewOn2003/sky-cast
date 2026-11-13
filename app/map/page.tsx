"use client";

import dynamic from "next/dynamic";
import { useLocale } from "@/i18n";
import { useWeather } from "@/hooks/useWeather";
import { PageHeader } from "@/components/ui";
import { WeatherGate } from "@/components/weather/WeatherGate";

// Leaflet touches `window`, so the map is rendered only in the browser.
const WeatherMap = dynamic(() => import("@/components/map/WeatherMap"), {
  ssr: false,
  loading: () => <div className="skeleton h-96" />,
});

export default function Page() {
  const { t } = useLocale();
  const weather = useWeather();
  return (
    <WeatherGate bundle={weather.bundle} isLoading={weather.isLoading} isError={weather.isError} onRetry={weather.refetch}>
      {(bundle) => (
        <>
          <PageHeader title={t("map_title")} subtitle={t("map_subtitle")} />
          <WeatherMap key={`${bundle.city.latitude},${bundle.city.longitude}`} bundle={bundle} />
        </>
      )}
    </WeatherGate>
  );
}
