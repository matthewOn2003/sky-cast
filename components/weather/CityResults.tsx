"use client";

import { useLocale } from "@/i18n";
import { Icon } from "@/components/ui";
import type { CityInfo } from "@/types/weather";

type CityResultsProps = {
  cities: CityInfo[];
  onSelect: (city: CityInfo) => void;
  onAddCompare?: (city: CityInfo) => void;
  isInCompare?: (city: CityInfo) => boolean;
};

/** Shared list for search and destination picking. Keyboard users can tab through each button. */
export function CityResults({ cities, onSelect, onAddCompare, isInCompare }: CityResultsProps) {
  const { t } = useLocale();
  return (
    <ul className="card gap-0 p-1">
      {cities.map((city) => {
        const inCompare = isInCompare?.(city) ?? false;
        return (
          <li key={city.id} className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-tile">
            <button type="button" onClick={() => onSelect(city)} className="flex flex-1 items-center gap-3 py-2 text-left">
              <Icon name="location_on" className="text-primary" />
              <span className="flex flex-col">
                <span className="font-medium">{city.name}</span>
                <span className="text-xs text-subtle">{[city.region, city.country].filter(Boolean).join(", ")}</span>
              </span>
            </button>
            {onAddCompare && (
              <button
                type="button"
                onClick={() => onAddCompare(city)}
                disabled={inCompare}
                className="btn btn-outline h-8 px-2.5 text-xs"
              >
                {inCompare ? t("search_in_compare") : t("search_add_compare")}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
