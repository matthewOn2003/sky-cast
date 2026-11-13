import { Icon } from "@/components/ui";
import { getWeatherInfo } from "@/utils/weatherCode";

export function WeatherIcon({ code, className = "" }: { code: number; className?: string }) {
  return <Icon name={getWeatherInfo(code).icon} className={className} />;
}
