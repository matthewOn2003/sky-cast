"use client";

import { useState } from "react";
import { useLocale } from "@/i18n";
import { useCitySearch } from "@/hooks/useCitySearch";
import { useWeather } from "@/hooks/useWeather";
import { useUnits } from "@/hooks/useUnits";
import { Icon, PageHeader } from "@/components/ui";
import { CityResults } from "@/components/weather/CityResults";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { getWeatherInfo } from "@/utils/weatherCode";
import { formatDateLong } from "@/utils/format";
import type { CityInfo } from "@/types/weather";

const RANGE_DAYS = 16;

/** Local "YYYY-MM-DD" for today, used as the earliest date a traveler can pick. */
function todayKey(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function addDays(key: string, days: number): string {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

export default function Page() {
  const { t, locale } = useLocale();
  const { temp } = useUnits();
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState<CityInfo | null>(null);
  const [start, setStart] = useState(todayKey());
  const [end, setEnd] = useState(addDays(todayKey(), 3));
  const [submitted, setSubmitted] = useState<{ start: string; end: string } | null>(null);
  const [formError, setFormError] = useState("");

  const { results, isSearching, isReady } = useCitySearch(query);
  const { bundle, isLoading, isError } = useWeather(destination ?? undefined, RANGE_DAYS, !destination || !submitted);

  const today = todayKey();
  const maxDate = addDays(today, RANGE_DAYS - 1);

  const check = () => {
    if (!destination) return;
    if (end < start) {
      setFormError(t("travel_range_invalid"));
      setSubmitted(null);
      return;
    }
    setFormError("");
    setSubmitted({ start, end });
  };

  const inRange = submitted !== null && submitted.start >= today && submitted.end <= maxDate;
  const rows = bundle && submitted && inRange
    ? bundle.daily.filter((day) => day.date >= submitted.start && day.date <= submitted.end)
    : [];

  return (
    <>
      <PageHeader title={t("travel_title")} subtitle={t("travel_subtitle")} />

      <form
        className="card"
        onSubmit={(event) => {
          event.preventDefault();
          check();
        }}
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium">{t("travel_destination")}</span>
          <span className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("search_placeholder")}
              className="input pl-10"
            />
          </span>
        </label>

        {destination && (
          <p className="flex items-center gap-2 text-sm">
            <Icon name="location_on" className="text-primary text-[18px]" />
            <span className="font-medium">{destination.name}</span>
            <span className="text-subtle">{[destination.region, destination.country].filter(Boolean).join(", ")}</span>
          </p>
        )}

        {isReady && !isSearching && results.length > 0 && !destination && (
          <CityResults
            cities={results}
            onSelect={(city) => {
              setDestination(city);
              setQuery("");
              setSubmitted(null);
            }}
          />
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">{t("travel_start")}</span>
            <input type="date" className="input" value={start} min={today} max={maxDate} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">{t("travel_end")}</span>
            <input type="date" className="input" value={end} min={today} max={maxDate} onChange={(e) => setEnd(e.target.value)} />
          </label>
        </div>

        {formError && <p role="alert" className="field-error">{formError}</p>}

        <button type="submit" disabled={!destination} className="btn btn-primary w-full">
          {t("travel_check")}
        </button>
      </form>

      <div className="mt-4 flex flex-col gap-4">
        {submitted && !inRange && <p role="alert" className="card text-sm text-warning">{t("travel_out_of_range")}</p>}
        {submitted && inRange && isLoading && <p className="text-sm text-subtle">{t("loading")}</p>}
        {submitted && isError && <p role="alert" className="field-error">{t("error_weather")}</p>}

        {rows.length > 0 && (
          <section aria-labelledby="travel-results" className="card">
            <h2 id="travel-results" className="card-title">{t("travel_results")}</h2>
            <ul className="flex flex-col gap-2">
              {rows.map((day) => (
                <li key={day.date} className="tile flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <WeatherIcon code={day.weatherCode} className="text-[24px] text-primary" />
                    <div>
                      <p className="text-sm font-semibold">{formatDateLong(day.date, locale)}</p>
                      <p className="text-xs text-subtle">{t(getWeatherInfo(day.weatherCode).key)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="num text-sm font-semibold">{t("travel_temp_range", { low: temp(day.low).replace("°", ""), high: temp(day.high).replace("°", "") })}</p>
                    <p className="num text-xs text-subtle">{t("travel_rain_risk", { value: day.precipitationProbability })}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
