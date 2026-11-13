"use client";

import { useState } from "react";
import { useLocale } from "@/i18n";
import { Icon } from "@/components/ui";
import { useUnits } from "@/hooks/useUnits";
import { getWeatherInfo } from "@/utils/weatherCode";
import type { WeatherBundle } from "@/types/weather";

type Layer = "precipitation" | "temperature" | "wind" | "air";
const LAYERS: Layer[] = ["precipitation", "temperature", "wind", "air"];

const LAYER_TINT: Record<Layer, string> = {
  precipitation: "from-sky-200/70 to-primary/20",
  temperature: "from-amber-200/70 to-rose-200/50",
  wind: "from-emerald-100 to-teal-200/60",
  air: "from-lime-100 to-amber-100/70",
};

/**
 * Schematic only. There is no tile or radar provider connected, so the layers are illustrative
 * and the card shows the selected city's real current values.
 */
export function SchematicMap({ bundle }: { bundle: WeatherBundle }) {
  const { t } = useLocale();
  const { temp, wind } = useUnits();
  const [layer, setLayer] = useState<Layer>("precipitation");
  const [zoom, setZoom] = useState(1);
  const { current, city, air } = bundle;

  return (
    <section aria-label={t("map_title")} className="flex flex-col gap-4">
      <div role="tablist" aria-label={t("map_title")} className="flex flex-wrap gap-2">
        {LAYERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={layer === item}
            onClick={() => setLayer(item)}
            className={`chip ${layer === item ? "chip-active" : ""}`}
          >
            {t(`map_layer_${item}`)}
          </button>
        ))}
      </div>

      <div className={`relative h-80 overflow-hidden rounded-[1.25rem] border border-line bg-gradient-to-br ${LAYER_TINT[layer]}`}>
        <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--subtle)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="absolute left-4 top-4 max-w-[70%] rounded-2xl border border-line bg-accent/95 p-4 shadow-md">
          <p className="font-semibold">{city.name}</p>
          <p className="num text-2xl font-semibold">{temp(current.temperature)}</p>
          <p className="text-xs text-subtle">
            {t(getWeatherInfo(current.weatherCode).key)} · {t("rain_chance")} {current.rainChance}% · {wind(current.windSpeed)}
          </p>
          {air && <p className="text-xs text-subtle">{t("aqi_us")} {air.usAqi}</p>}
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col overflow-hidden rounded-xl border border-line bg-accent shadow-md">
          <button type="button" aria-label={t("map_zoom_in")} onClick={() => setZoom((z) => Math.min(3, z + 0.5))} className="btn btn-ghost h-9 w-10 rounded-none">
            <Icon name="add" />
          </button>
          <span className="num border-y border-line py-1 text-center text-xs text-subtle">{zoom.toFixed(1)}×</span>
          <button type="button" aria-label={t("map_zoom_out")} onClick={() => setZoom((z) => Math.max(0.5, z - 0.5))} className="btn btn-ghost h-9 w-10 rounded-none">
            <Icon name="remove" />
          </button>
        </div>
      </div>

      <p className="flex justify-between text-xs text-subtle">
        <span>{t("map_legend_light")}</span>
        <span>{t("map_legend_heavy")}</span>
      </p>
      <p className="text-xs text-subtle">{t("map_disclaimer")}</p>
      <p className="text-xs text-subtle">{t("map_note")}</p>
    </section>
  );
}
