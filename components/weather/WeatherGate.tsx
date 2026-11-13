"use client";

import { ErrorState } from "@/components/ui";
import { useLocale } from "@/i18n";
import type { WeatherBundle } from "@/types/weather";

type WeatherGateProps = {
  bundle: WeatherBundle | null;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  children: (bundle: WeatherBundle) => React.ReactNode;
};

/** One place for loading, error and empty states, so every page behaves the same way. */
export function WeatherGate({ bundle, isLoading, isError, onRetry, children }: WeatherGateProps) {
  const { t } = useLocale();

  if (bundle) return <>{children(bundle)}</>;

  if (isError) return <ErrorState message={t("error_weather")} onRetry={onRetry} />;

  if (isLoading) {
    return (
      <div role="status" aria-label={t("loading")} className="flex flex-col gap-4">
        <div className="skeleton h-72" />
        <div className="skeleton h-40" />
        <div className="skeleton h-32" />
      </div>
    );
  }

  return null;
}
