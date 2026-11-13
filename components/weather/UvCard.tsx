"use client";

import { useLocale } from "@/i18n";
import { getUvBand } from "@/utils/uv";

export function UvCard({ index }: { index: number | null }) {
  const { t } = useLocale();
  if (index === null) return null;
  const band = getUvBand(index);
  const percent = Math.min(100, (index / 11) * 100);

  return (
    <section aria-labelledby="uv-title" className="card">
      <h2 id="uv-title" className="card-title">{t("uv_index")}</h2>
      <p className="num text-4xl font-semibold leading-none">{Math.round(index)}</p>
      <p className="text-sm font-medium text-primary">{t(band.key)}</p>
      <div className="h-2 w-full rounded-full bg-line" role="presentation">
        <div className="h-2 rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-xs text-subtle">{t(band.adviceKey)}</p>
    </section>
  );
}
