"use client";

import { useLocale } from "@/i18n";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCompareCities, setDefaultCity, setTempUnit, setTheme, setWindUnit } from "@/store/prefsSlice";
import { PageHeader } from "@/components/ui";
import type { ThemeMode, TempUnit, WindUnit } from "@/types/prefs";
import { locales } from "@/i18n/config";

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            onClick={() => onChange(option.value)}
            className={`chip ${value === option.value ? "chip-active" : ""}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const { t, locale, setLocale } = useLocale();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.prefs.theme);
  const tempUnit = useAppSelector((state) => state.prefs.tempUnit);
  const windUnit = useAppSelector((state) => state.prefs.windUnit);
  const defaultCity = useAppSelector((state) => state.prefs.defaultCity);
  const currentCity = useAppSelector((state) => state.prefs.currentCity);

  return (
    <>
      <PageHeader title={t("settings_title")} subtitle={t("settings_subtitle")} />

      <div className="flex flex-col gap-4">
        <section aria-labelledby="appearance" className="card">
          <h2 id="appearance" className="card-eyebrow">{t("settings_appearance")}</h2>
          <Choice<ThemeMode>
            label={t("settings_theme")}
            value={theme}
            onChange={(value) => dispatch(setTheme(value))}
            options={[
              { value: "light", label: t("theme_light") },
              { value: "dark", label: t("theme_dark") },
              { value: "system", label: t("theme_system") },
            ]}
          />
        </section>

        <section aria-labelledby="units" className="card">
          <h2 id="units" className="card-eyebrow">{t("settings_units")}</h2>
          <Choice<TempUnit>
            label={t("settings_temp_unit")}
            value={tempUnit}
            onChange={(value) => dispatch(setTempUnit(value))}
            options={[
              { value: "C", label: t("unit_celsius") },
              { value: "F", label: t("unit_fahrenheit") },
            ]}
          />
          <Choice<WindUnit>
            label={t("settings_wind_unit")}
            value={windUnit}
            onChange={(value) => dispatch(setWindUnit(value))}
            options={[
              { value: "kmh", label: t("unit_kmh") },
              { value: "mph", label: t("unit_mph") },
            ]}
          />
        </section>

        <section aria-labelledby="default-city" className="card">
          <h2 id="default-city" className="card-eyebrow">{t("settings_default_city")}</h2>
          <p className="text-sm font-medium">
            {defaultCity.name}
            {defaultCity.country ? `, ${defaultCity.country}` : ""}
          </p>
          <p className="text-xs text-subtle">{t("settings_default_city_hint")}</p>
          <button
            type="button"
            onClick={() => dispatch(setDefaultCity(currentCity))}
            disabled={currentCity.latitude === defaultCity.latitude && currentCity.longitude === defaultCity.longitude}
            className="btn btn-outline w-fit"
          >
            {t("settings_set_default")}
          </button>
        </section>

        <section aria-labelledby="language" className="card">
          <h2 id="language" className="card-eyebrow">{t("settings_language")}</h2>
          <div role="radiogroup" aria-label={t("settings_language")} className="flex flex-wrap gap-2">
            {locales.map((item) => (
              <button
                key={item.code}
                type="button"
                role="radio"
                aria-checked={item.code === locale}
                onClick={() => setLocale(item.code)}
                className={`chip ${item.code === locale ? "chip-active" : ""}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="aqi-std" className="card">
          <h2 id="aqi-std" className="card-eyebrow">{t("settings_aqi")}</h2>
          <p className="text-sm text-subtle">{t("settings_aqi_body")}</p>
        </section>

        <section aria-labelledby="data-privacy" className="card">
          <h2 id="data-privacy" className="card-eyebrow">{t("settings_data")}</h2>
          <p className="text-sm text-subtle">{t("settings_data_body")}</p>
          <button type="button" onClick={() => dispatch(clearCompareCities())} className="btn btn-outline w-fit">
            {t("settings_clear_favorites")}
          </button>
        </section>
      </div>
    </>
  );
}
