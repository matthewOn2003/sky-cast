"use client";

import { useLocale } from "@/i18n";
import { Icon } from "@/components/ui";
import { clockFromLocalIso } from "@/utils/format";
import type { Advisory } from "@/utils/alerts";

export function AdvisoryList({ advisories }: { advisories: Advisory[] }) {
  const { t } = useLocale();

  if (advisories.length === 0) {
    return (
      <div className="card flex-row items-center gap-3">
        <Icon name="check_circle" className="text-success" />
        <p className="text-sm">{t("alerts_none")}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {advisories.map((item) => (
        <li key={item.key} className="card flex-row items-start gap-3">
          <Icon name="warning" className="mt-0.5 text-warning" />
          <div className="flex flex-col gap-0.5">
            <p className="font-semibold">{t(item.key)}</p>
            <p className="text-xs text-subtle">
              {item.time ? t("alert_window", { time: clockFromLocalIso(item.time) }) : null}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
