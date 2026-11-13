"use client";

import { useLocale } from "@/i18n";
import { getAqiBand } from "@/utils/aqi";
import type { AirQuality } from "@/types/weather";

export function AirCard({ air }: { air: AirQuality | null }) {
  const { t } = useLocale();

  if (!air) {
    return (
      <section aria-labelledby="air-card-title" className="card">
        <h2 id="air-card-title" className="card-title">{t("air_quality")}</h2>
        <p className="text-sm text-subtle">{t("air_unavailable")}</p>
      </section>
    );
  }

  const band = getAqiBand(air.usAqi);

  return (
    <section aria-labelledby="air-card-title" className="card">
      <h2 id="air-card-title" className="card-title">{t("air_quality")}</h2>
      <div className="flex items-baseline gap-3">
        <p className="num text-5xl font-semibold leading-none">{air.usAqi}</p>
        <p className="text-sm font-semibold" style={{ color: band.color }}>
          {t(band.key)} · {t("aqi_us")}
        </p>
      </div>
      <AqiMeter value={air.usAqi} color={band.color} />
      <p className="text-xs text-subtle">
        {t("pm25")} {air.pm25} µg/m³ · {t("pm10")} {air.pm10} µg/m³
      </p>
    </section>
  );
}

/** 0–300 scale. The bar fills to the value, which keeps the number and the band easy to compare. */
export function AqiMeter({ value, color }: { value: number; color: string }) {
  const percent = Math.min(100, (value / 300) * 100);
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-line" role="presentation">
      <div className="h-2 rounded-full" style={{ width: `${percent}%`, backgroundColor: color }} />
    </div>
  );
}
