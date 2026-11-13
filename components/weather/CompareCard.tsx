"use client";

import { useLocale } from "@/i18n";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui";
import { useUnits } from "@/hooks/useUnits";
import { useCityWeather } from "@/hooks/useCompareWeather";
import { getAqiBand } from "@/utils/aqi";
import type { CityInfo } from "@/types/weather";
import { WeatherIcon } from "./WeatherIcon";
import { getWeatherInfo } from "@/utils/weatherCode";

export function CompareCard({ city, onRemove }: { city: CityInfo; onRemove: () => void }) {
  const { t } = useLocale();
  const { temp } = useUnits();
  const { bundle, isLoading, isError } = useCityWeather(city);

  return (
    <article className="card relative gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold">{city.name}</h2>
          <Link href="/search" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
            {t("compare_add_city")} <Icon name="north_east" className="text-[14px]" />
          </Link>
        </div>
        <button type="button" onClick={onRemove} className="btn btn-ghost h-8 px-2 text-xs" aria-label={`${t("compare_remove")} ${city.name}`}>
          <Icon name="close" className="text-[18px]" />
        </button>
      </div>

      {!bundle && (
        <p className="text-sm text-subtle">{isError ? t("error_weather") : isLoading ? t("loading") : ""}</p>
      )}

      {bundle && (
        <>
          <div className="flex items-center justify-between">
            <WeatherIcon code={bundle.current.weatherCode} className="text-[48px] leading-none text-primary" />
            <p className="num text-6xl font-semibold leading-none">{temp(bundle.current.temperature)}</p>
          </div>
          <p className="text-sm text-subtle">{t(getWeatherInfo(bundle.current.weatherCode).key)}</p>
          <div className="flex flex-col gap-1 text-sm">
            <p className="num">{bundle.daily[0] ? t("compare_high_low", { high: temp(bundle.daily[0].high), low: temp(bundle.daily[0].low) }) : null}</p>
            {bundle.air && (
              <p className="num font-medium" style={{ color: getAqiBand(bundle.air.usAqi).color }}>
                {t("compare_aqi", { value: bundle.air.usAqi })}
              </p>
            )}
            <p className="num">{t("compare_rain", { value: bundle.current.rainChance })}</p>
          </div>
        </>
      )}
    </article>
  );
}
