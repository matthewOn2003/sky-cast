"use client";

import { useEffect } from "react";
import { hydratePrefs } from "@/store/prefsSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { readStoredPrefs } from "@/utils/storage";

/**
 * Loads saved preferences after mount, then keeps <html data-theme> in step with the theme setting.
 * The initial data-theme is set by an inline script in the layout to avoid a flash.
 */
export default function PrefsSync() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.prefs.theme);
  const hydrated = useAppSelector((state) => state.prefs.hydrated);

  useEffect(() => {
    dispatch(hydratePrefs(readStoredPrefs()));
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
    };
    apply();
    if (theme !== "system") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme, hydrated]);

  return null;
}

