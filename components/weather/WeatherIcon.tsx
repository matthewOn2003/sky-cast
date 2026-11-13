import { Icon } from "@/components/ui";
import { getWeatherAsset, getWeatherInfo } from "@/utils/weatherCode";

/** Renders the design illustration when one exists, otherwise the matching Material Symbol. Sized by font-size. */
export function WeatherIcon({ code, className = "", large = false }: { code: number; className?: string; large?: boolean }) {
  const asset = getWeatherAsset(code);
  if (asset) {
    const src = large && asset === "partly-cloudy" ? "/icons/weather/partly-cloudy-large.png" : `/icons/weather/${asset}.png`;
    return <img src={src} alt="" aria-hidden="true" className={`h-[1em] w-auto select-none ${className}`} draggable={false} />;
  }
  return <Icon name={getWeatherInfo(code).icon} className={className} />;
}
