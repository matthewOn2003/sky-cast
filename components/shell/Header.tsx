"use client";

import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { useLocale } from "@/i18n";
import LangSelect from "./LangSelect";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { t } = useLocale();
  return (
    <header className="sticky top-0 z-30 w-full border-b border-line bg-scene/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[40rem] items-center justify-between gap-2 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label={t("brand_name")}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-content">
            <Icon name="partly_cloudy_day" className="text-[20px]" />
          </span>
          <span className="text-lg font-bold tracking-tight">{t("brand_name")}</span>
        </Link>

        <div className="flex items-center gap-1">
          <Link href="/search" className="btn btn-ghost h-9 gap-1.5 px-2 text-sm">
            <Icon name="search" className="text-[20px]" />
            <span className="hidden sm:inline">{t("search")}</span>
          </Link>
          <ThemeToggle />
          <LangSelect />
        </div>
      </div>
    </header>
  );
}
