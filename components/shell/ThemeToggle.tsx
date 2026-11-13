"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme } from "@/store/prefsSlice";
import { Icon } from "@/components/ui";
import { useLocale } from "@/i18n";

export default function ThemeToggle() {
  const { t } = useLocale();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.prefs.theme);
  const isDark = theme === "dark" || (theme === "system" && typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <button
      type="button"
      onClick={() => dispatch(setTheme(isDark ? "light" : "dark"))}
      aria-label={t("theme_toggle")}
      className="btn btn-ghost btn-icon"
    >
      <Icon name={isDark ? "light_mode" : "dark_mode"} className="text-[20px]" />
    </button>
  );
}
