import type { RadarData } from "@/types/radar";

// RainViewer publishes radar frames as map tiles. The public index needs no key.
// Check their terms: the free public API is intended for non-commercial use.
const INDEX_URL = "https://api.rainviewer.com/public/weather-maps.json";
const MAX_FRAMES = 12;

export async function fetchRadar(): Promise<RadarData> {
  const response = await fetch(INDEX_URL, { next: { revalidate: 300 } });
  if (!response.ok) throw new Error(`RainViewer responded with HTTP ${response.status}`);
  const raw = (await response.json()) as {
    host: string;
    radar: { past: { time: number; path: string }[] };
  };
  const past = raw.radar.past.slice(-MAX_FRAMES);
  return { host: raw.host, frames: past.map((frame) => ({ time: frame.time, path: frame.path })) };
}
