"use client";

import { useLocale } from "@/i18n";
import { useUnits } from "@/hooks/useUnits";
import { compassKey } from "@/utils/format";
import type { CurrentConditions } from "@/types/weather";

export function DetailGrid({ current }: { current: CurrentConditions }) {
  const { t } = useLocale();
  const { temp, wind } = useUnits();

  const items: { label: string; value: string }[] = [
    { label: t("feels_like_label"), value: temp(current.feelsLike) },
    { label: t("humidity"), value: `${current.humidity}%` },
    { label: t("wind"), value: wind(current.windSpeed) },
    { label: t("wind_direction"), value: t(compassKey(current.windDirection)) },
    { label: t("pressure"), value: `${Math.round(current.pressure)} ${t("unit_hpa")}` },
    { label: t("visibility"), value: current.visibility === null ? "—" : `${(current.visibility / 1000).toFixed(1)} ${t("unit_km")}` },
    { label: t("cloud_cover"), value: `${current.cloudCover}%` },
    { label: t("precipitation_amount"), value: `${current.precipitation.toFixed(1)} ${t("unit_mm")}` },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <div key={item.label} className="tile">
          <dt className="text-xs text-subtle">{item.label}</dt>
          <dd className="num text-lg font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
