"use client";

import { useLocale } from "@/i18n";
import { Icon } from "@/components/ui";
import type { OfficialAlert } from "@/types/alerts";

const SEVERITY_CLASS: Record<string, string> = {
  Extreme: "text-danger",
  Severe: "text-danger",
  Moderate: "text-warning",
  Minor: "text-subtle",
};

export function OfficialAlertList({ alerts }: { alerts: OfficialAlert[] }) {
  const { t, locale } = useLocale();
  const fmt = (iso: string) => new Date(iso).toLocaleString(locale === "zh" ? "zh-CN" : "en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  if (alerts.length === 0) {
    return (
      <div className="card flex-row items-center gap-3">
        <Icon name="check_circle" className="text-success" />
        <p className="text-sm">{t("alerts_official_none")}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {alerts.map((alert) => (
        <li key={alert.id} className="card gap-2">
          <div className="flex items-start gap-3">
            <Icon name="campaign" className={`mt-0.5 ${SEVERITY_CLASS[alert.severity] ?? "text-warning"}`} />
            <div className="flex flex-col gap-0.5">
              <p className="font-semibold">{alert.event}</p>
              <p className="text-xs text-subtle">{alert.sender}</p>
            </div>
          </div>
          <p className="text-sm">{alert.headline}</p>
          <p className="text-xs text-subtle">
            {t("alerts_severity", { level: alert.severity })}
            {alert.ends ? ` · ${t("alerts_expires", { time: fmt(alert.ends) })}` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}
