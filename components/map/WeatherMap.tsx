"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useLocale } from "@/i18n";
import { Icon } from "@/components/ui";
import { useUnits } from "@/hooks/useUnits";
import { useGetRadarQuery } from "@/store/weatherApi";
import { getWeatherInfo } from "@/utils/weatherCode";
import type { WeatherBundle } from "@/types/weather";

type Layer = "precipitation" | "temperature" | "wind" | "air";
const LAYERS: Layer[] = ["precipitation", "temperature", "wind", "air"];
const OSM_TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const MAP_ZOOM = 7;

/** Real base map (OpenStreetMap) with the RainViewer radar as the precipitation layer. */
export default function WeatherMap({ bundle }: { bundle: WeatherBundle }) {
  const { t, locale } = useLocale();
  const { temp, wind } = useUnits();
  const [layer, setLayer] = useState<Layer>("precipitation");
  const [frameIndex, setFrameIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const radarLayerRef = useRef<L.TileLayer | null>(null);
  const { city, current, air } = bundle;

  const radar = useGetRadarQuery(undefined, { skip: layer !== "precipitation" });
  const frames = useMemo(() => radar.data?.frames ?? [], [radar.data]);
  const activeFrame = frames.length ? frames[frameIndex ?? frames.length - 1] : null;

  // Create the map once per city. Recreated when the city changes so the view re-centers.
  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, { zoomControl: true, attributionControl: true }).setView(
      [city.latitude, city.longitude],
      MAP_ZOOM,
    );
    L.tileLayer(OSM_TILES, {
      maxZoom: 18,
      attribution: t("map_attribution"),
    }).addTo(map);
    L.circleMarker([city.latitude, city.longitude], {
      radius: 8,
      color: "#ffffff",
      weight: 3,
      fillColor: "#2563eb",
      fillOpacity: 1,
    })
      .bindTooltip(city.name)
      .addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      radarLayerRef.current = null;
    };
    // The map is intentionally recreated only when the city changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city.latitude, city.longitude, city.name]);

  // Swap the radar overlay when the layer or the selected frame changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    radarLayerRef.current?.remove();
    radarLayerRef.current = null;
    if (layer === "precipitation" && radar.data && activeFrame) {
      const url = `${radar.data.host}${activeFrame.path}/256/{z}/{x}/{y}/2/1_1.png`;
      radarLayerRef.current = L.tileLayer(url, { opacity: 0.7, maxZoom: 10 }).addTo(map);
    }
  }, [layer, radar.data, activeFrame]);

  const layerValue = (() => {
    switch (layer) {
      case "temperature": return temp(current.temperature);
      case "wind": return wind(current.windSpeed);
      case "air": return air ? `${t("aqi_us")} ${air.usAqi}` : "—";
      default: return `${current.rainChance}%`;
    }
  })();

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

      <div className="relative h-96 overflow-hidden rounded-[1.25rem] border border-line">
        <div ref={containerRef} className="h-full w-full" />
        <div className="pointer-events-none absolute left-3 top-3 z-[400] flex max-w-[70%] items-center gap-3 rounded-2xl border border-line bg-accent/95 p-3 shadow-md">
          <Icon name={getWeatherInfo(current.weatherCode).icon} className="text-[28px] text-primary" />
          <div>
            <p className="text-xs font-semibold">{city.name}</p>
            <p className="num text-lg font-semibold leading-tight">{layerValue}</p>
          </div>
        </div>
      </div>

      {layer === "precipitation" && (
        <div className="card gap-3">
          {radar.isError && <p role="alert" className="text-sm text-danger">{t("map_radar_unavailable")}</p>}
          {frames.length > 1 && (
            <label className="flex flex-col gap-2 text-xs text-subtle">
              <span className="num">
                {activeFrame ? t("map_radar_time", { time: new Date(activeFrame.time * 1000).toLocaleTimeString(locale === "zh" ? "zh-CN" : "en-US", { hour: "2-digit", minute: "2-digit" }) }) : ""}
              </span>
              <input
                type="range"
                min={0}
                max={frames.length - 1}
                value={frameIndex ?? frames.length - 1}
                onChange={(e) => setFrameIndex(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>
          )}
          <div className="flex justify-between text-xs text-subtle">
            <span>{t("map_legend_light")}</span>
            <span>{t("map_legend_heavy")}</span>
          </div>
        </div>
      )}

      {layer !== "precipitation" && <p className="text-xs text-subtle">{t("map_no_grid")}</p>}
      <p className="text-xs text-subtle">{t("map_attribution")}</p>
    </section>
  );
}
