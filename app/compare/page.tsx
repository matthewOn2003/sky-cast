"use client";

import { useLocale } from "@/i18n";
import { Link } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { removeCompareCity } from "@/store/prefsSlice";
import { EmptyState, Icon, PageHeader } from "@/components/ui";
import { CompareCard } from "@/components/weather/CompareCard";
import { TempBars } from "@/components/weather/TempBars";
import { MAX_COMPARE_CITIES } from "@/utils/constants";

export default function Page() {
  const { t } = useLocale();
  const dispatch = useAppDispatch();
  const cities = useAppSelector((state) => state.prefs.compareCities);
  const canAdd = cities.length < MAX_COMPARE_CITIES;

  return (
    <>
      <PageHeader title={t("compare_title")} subtitle={t("compare_subtitle")} />

      {cities.length === 0 ? (
        <section className="card">
          <EmptyState
            title={t("compare_empty")}
            action={<Link href="/search" className="btn btn-primary">{t("compare_add_city")}</Link>}
          />
        </section>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {cities.map((city) => (
              <CompareCard key={city.id} city={city} onRemove={() => dispatch(removeCompareCity(city))} />
            ))}
          </div>

          <TempBars cities={cities} />

          {canAdd ? (
            <Link href="/search" className="btn btn-outline w-full">
              <Icon name="add" className="text-[18px]" />
              {t("compare_add_city")}
            </Link>
          ) : (
            <p className="text-center text-xs text-subtle">{t("compare_limit")}</p>
          )}
        </div>
      )}
    </>
  );
}
