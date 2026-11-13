"use client";

import { useLocale } from "@/i18n";
import { useUnits } from "@/hooks/useUnits";
import { clockFromLocalIso, compassKey } from "@/utils/format";
import { firstRainHour } from "@/utils/rain";
import type { WeatherBundle } from "@/types/weather";

export function OutlookCard({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  const { wind } = useUnits();
  const { current, hourly } = bundle;

  const bodyKey =
    current.temperature >= 30 ? "outlook_body_warm" : current.temperature <= 12 ? "outlook_body_cool" : "outlook_body_mild";
  const rainHour = firstRainHour(hourly);
  const rainNote = rainHour
    ? t("rain_likely_soon", { time: clockFromLocalIso(rainHour.time) })
    : current.rainChance >= 40
      ? t("rain_possible_later")
      : t("rain_none_soon");

  return (
    <section aria-labelledby="outlook-title" className="card">
      <h2 id="outlook-title" className="card-title text-xl">{t("outlook_title")}</h2>
      <p className="text-sm text-subtle">{t(bodyKey)}</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="tile">
          <p className="card-eyebrow">{t("wind")}</p>
          <p className="num text-2xl font-semibold">{wind(current.windSpeed)}</p>
          <p className="text-xs text-subtle">{t(compassKey(current.windDirection))}</p>
        </div>
        <div className="tile">
          <p className="card-eyebrow">{t("rain_chance")}</p>
          <p className="num text-2xl font-semibold">{current.rainChance}%</p>
          <p className="text-xs text-subtle">{rainNote}</p>
        </div>
      </div>
    </section>
  );
}
