"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLocale } from "@/i18n";
import { useAppSelector } from "@/store/hooks";
import { convertTemp, weekdayFromDate } from "@/utils/format";
import type { DailyPoint } from "@/types/weather";

export function ForecastChart({ daily }: { daily: DailyPoint[] }) {
  const { t, locale } = useLocale();
  const unit = useAppSelector((state) => state.prefs.tempUnit);
  const data = daily.map((day) => ({
    day: weekdayFromDate(day.date, locale),
    high: Math.round(convertTemp(day.high, unit)),
    low: Math.round(convertTemp(day.low, unit)),
  }));

  return (
    <section aria-label={t("chart_temperature")} className="card">
      <div className="flex items-center justify-between text-xs text-subtle">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />{t("chart_high")}</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-subtle" aria-hidden="true" />{t("chart_low")}</span>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "var(--subtle)", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} width={40} tick={{ fill: "var(--subtle)", fontSize: 12 }} tickFormatter={(v: number) => `${v}°`} />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--accent)", border: "1px solid var(--line)", borderRadius: 12, color: "var(--accent-content)", fontSize: 12 }}
              formatter={(value, name) => [`${value}°`, name === "high" ? t("chart_high") : t("chart_low")]}
            />
            <Line type="monotone" dataKey="high" stroke="var(--primary)" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey="low" stroke="var(--subtle)" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
