"use client";

import { useLocale } from "@/i18n";
import { getAqiBand } from "@/utils/aqi";
import { clockFromLocalIso } from "@/utils/format";
import type { AirQuality } from "@/types/weather";

const WIDTH = 320;
const HEIGHT = 120;

/** Hand-drawn SVG line for the last 24 hours of US AQI. Scales to the highest value, minimum 100. */
export function AqiTrend({ air }: { air: AirQuality }) {
  const { t } = useLocale();
  const points = air.trend;
  if (points.length < 2) return null;

  const max = Math.max(100, ...points.map((p) => p.usAqi));
  const xFor = (i: number) => (i / (points.length - 1)) * WIDTH;
  const yFor = (value: number) => HEIGHT - (value / max) * (HEIGHT - 8) - 4;
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(p.usAqi).toFixed(1)}`).join(" ");
  const color = getAqiBand(air.usAqi).color;

  return (
    <figure className="flex flex-col gap-2">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-32 w-full overflow-visible" role="img" aria-label={t("air_trend_title")}>
        <line x1="0" x2={WIDTH} y1={yFor(100)} y2={yFor(100)} stroke="var(--line)" strokeDasharray="4 4" />
        <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <figcaption className="flex justify-between text-xs text-subtle">
        <span>{clockFromLocalIso(points[0].time)}</span>
        <span>{clockFromLocalIso(points[points.length - 1].time)}</span>
      </figcaption>
    </figure>
  );
}
