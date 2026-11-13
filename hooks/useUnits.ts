"use client";

import { useAppSelector } from "@/store/hooks";
import { formatTemp, formatWind } from "@/utils/format";

/** Unit-aware formatters bound to the saved preferences. Components call temp()/wind() instead of converting by hand. */
export function useUnits() {
  const tempUnit = useAppSelector((state) => state.prefs.tempUnit);
  const windUnit = useAppSelector((state) => state.prefs.windUnit);
  return {
    tempUnit,
    windUnit,
    temp: (celsius: number) => formatTemp(celsius, tempUnit),
    wind: (kmh: number) => formatWind(kmh, windUnit),
  };
}
