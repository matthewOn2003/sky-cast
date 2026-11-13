"use client";

import { Link } from "@/i18n/navigation";
import { useLocale } from "@/i18n";

export default function NotFound() {
  const { t } = useLocale();
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <p className="text-6xl font-bold text-subtle">404</p>
      <p className="text-xl font-semibold">{t("not_found_title")}</p>
      <p className="text-sm text-subtle">{t("not_found_body")}</p>
      <Link href="/" className="btn btn-primary mt-2">
        {t("back_home")}
      </Link>
    </div>
  );
}
