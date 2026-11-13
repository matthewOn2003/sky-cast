"use client";

import { useLocale } from "@/i18n";
import { evaluateActivities, type ActivityKey, type ActivityResult } from "@/utils/activities";
import type { WeatherBundle } from "@/types/weather";

const HOURS_WINDOW = 6;

const RATING_CLASS: Record<ActivityResult["rating"], string> = {
  great: "text-success",
  good: "text-success",
  fair: "text-warning",
  poor: "text-danger",
};

const RATING_KEY: Record<ActivityResult["rating"], string> = {
  great: "rating_great",
  good: "rating_good",
  fair: "rating_fair",
  poor: "rating_poor",
};

/** Builds the rule-engine inputs from the next six hours of real forecast data. */
export function activityInputsFrom(bundle: WeatherBundle) {
  const window = bundle.hourly.slice(0, HOURS_WINDOW);
  return {
    feelsLikeMax: Math.max(...window.map((hour) => hour.feelsLike)),
    feelsLikeMin: Math.min(...window.map((hour) => hour.feelsLike)),
    rainChanceMax: Math.max(...window.map((hour) => hour.precipitationProbability)),
    windSpeedMax: Math.max(...window.map((hour) => hour.windSpeed)),
    uvMax: Math.max(0, ...window.map((hour) => hour.uvIndex ?? 0)),
    usAqi: bundle.air ? bundle.air.usAqi : null,
  };
}

export const ACTIVITY_ICON: Record<ActivityKey, string> = {
  running: "directions_run",
  cycling: "directions_bike",
  walking: "directions_walk",
  hiking: "hiking",
  camping: "cabin",
};

export function ActivityList({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  const results = evaluateActivities(activityInputsFrom(bundle));

  return (
    <section aria-labelledby="activities-title" className="card">
      <h2 id="activities-title" className="text-xl font-semibold tracking-tight text-balance">{t("activities_title")}</h2>
      <p className="text-sm text-subtle">{t("activities_subtitle")}</p>
      <ul className="flex flex-col gap-2">
        {results.map((item) => (
          <li key={item.key} className="tile flex-row items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">{ACTIVITY_ICON[item.key]}</span>
              <div>
                <p className="font-semibold">{t(`activity_${item.key}`)}</p>
                <p className="text-xs text-subtle">{t(item.reasonKey)}</p>
              </div>
            </div>
            <p className={`num text-sm font-semibold ${RATING_CLASS[item.rating]}`}>
              {t(RATING_KEY[item.rating])} · {item.score}/10
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
