"use client";

import { useLocale } from "@/i18n";
import { clockFromLocalIso } from "@/utils/format";
import type { WeatherBundle } from "@/types/weather";

/** Every page shows where the numbers come from and when they were last updated. */
export function DataStatus({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-xs text-subtle">
      <span className="inline-flex items-center gap-1.5 font-medium text-success">
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        {t("data_live")}
      </span>
      <span aria-hidden="true">·</span>
      <span>{t("data_updated_at", { time: clockFromLocalIso(bundle.current.time) })}</span>
      <span aria-hidden="true">·</span>
      <span>{t("data_source")}</span>
    </p>
  );
}
