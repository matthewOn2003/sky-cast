"use client";

import { useLocale } from "@/i18n";
import { clockFromLocalIso, formatDuration } from "@/utils/format";
import type { DailyPoint } from "@/types/weather";

export function SunCard({ today }: { today: DailyPoint | undefined }) {
  const { t } = useLocale();
  if (!today) return null;
  const { hours, minutes } = formatDuration(today.sunrise, today.sunset);

  return (
    <section aria-labelledby="sun-title" className="card">
      <h2 id="sun-title" className="card-title">{t("sun_title")}</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="tile">
          <p className="text-xs text-subtle">{t("sunrise")}</p>
          <p className="num text-xl font-semibold">{clockFromLocalIso(today.sunrise)}</p>
        </div>
        <div className="tile">
          <p className="text-xs text-subtle">{t("sunset")}</p>
          <p className="num text-xl font-semibold">{clockFromLocalIso(today.sunset)}</p>
        </div>
      </div>
      <p className="text-xs text-subtle">{t("daylight", { hours, minutes })}</p>
    </section>
  );
}
