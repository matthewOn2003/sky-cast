"use client";

import { useState } from "react";
import { useLocale } from "@/i18n";
import { useRouter } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addCompareCity, clearRecentSearches, setCurrentCity } from "@/store/prefsSlice";
import { useCitySearch } from "@/hooks/useCitySearch";
import { Icon, PageHeader } from "@/components/ui";
import { CityResults } from "@/components/weather/CityResults";
import type { CityInfo } from "@/types/weather";
import { MAX_COMPARE_CITIES } from "@/utils/constants";

export default function Page() {
  const { t } = useLocale();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const { results, isSearching, isError, isReady } = useCitySearch(query);
  const recent = useAppSelector((state) => state.prefs.recentSearches);
  const compare = useAppSelector((state) => state.prefs.compareCities);

  const isInCompare = (city: CityInfo) => compare.some((item) => item.latitude === city.latitude && item.longitude === city.longitude);

  const select = (city: CityInfo) => {
    dispatch(setCurrentCity(city));
    router.push("/");
  };

  const addToCompare = (city: CityInfo) => {
    if (compare.length >= MAX_COMPARE_CITIES) return;
    dispatch(addCompareCity(city));
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(t("search_location_failed"));
      return;
    }
    setLocating(true);
    setLocationError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        // Coordinates only: no name or reverse lookup is stored, which keeps this path private.
        select({
          id: `geo-${position.coords.latitude.toFixed(3)},${position.coords.longitude.toFixed(3)}`,
          name: t("search_use_location"),
          country: "",
          latitude: Number(position.coords.latitude.toFixed(4)),
          longitude: Number(position.coords.longitude.toFixed(4)),
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "auto",
        });
      },
      () => {
        setLocating(false);
        setLocationError(t("search_location_failed"));
      },
      { timeout: 10000, maximumAge: 300000 },
    );
  };

  return (
    <>
      <PageHeader title={t("search_title")} />

      <div className="flex flex-col gap-4">
        <label className="relative block">
          <span className="sr-only">{t("search_placeholder")}</span>
          <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search_placeholder")}
            autoFocus
            className="input pl-10"
          />
        </label>

        {!isReady && <p className="text-xs text-subtle">{t("search_hint")}</p>}
        {isError && <p role="alert" className="field-error">{t("error_network")}</p>}
        {isSearching && <p className="text-sm text-subtle">{t("loading")}</p>}
        {isReady && !isSearching && results.length === 0 && !isError && (
          <p className="text-sm text-subtle">{t("search_no_results")}</p>
        )}
        {results.length > 0 && (
          <CityResults
            cities={results}
            onSelect={select}
            onAddCompare={addToCompare}
            isInCompare={isInCompare}
          />
        )}

        <button type="button" onClick={useMyLocation} disabled={locating} className="btn btn-outline w-full">
          <Icon name="my_location" className="text-[18px]" />
          {locating ? t("search_locating") : t("search_use_location")}
        </button>
        {locationError && <p role="alert" className="field-error">{locationError}</p>}

        {recent.length > 0 && (
          <section aria-labelledby="recent-title" className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 id="recent-title" className="card-eyebrow">{t("search_recent")}</h2>
              <button type="button" onClick={() => dispatch(clearRecentSearches())} className="text-xs text-primary hover:underline">
                {t("search_clear_recent")}
              </button>
            </div>
            <CityResults cities={recent} onSelect={select} />
          </section>
        )}
      </div>
    </>
  );
}
