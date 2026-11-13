"use client";

import { Link } from "@/i18n/navigation";
import { useLocale } from "@/i18n";

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="mx-auto mt-8 max-w-[40rem] border-t border-line px-4 py-8 text-sm text-subtle">
      <p className="font-medium text-scene-content">
        SkyCast / {t("footer_tagline")}
      </p>
      <p className="mt-1 text-xs">{t("footer_disclaimer")}</p>
      <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-primary">
        <Link href="/compare" className="hover:underline">{t("footer_links_compare")}</Link>
        <Link href="/alerts" className="hover:underline">{t("footer_links_alerts")}</Link>
        <Link href="/details" className="hover:underline">{t("footer_links_details")}</Link>
        <Link href="/settings" className="hover:underline">{t("footer_links_settings")}</Link>
      </nav>
    </footer>
  );
}
