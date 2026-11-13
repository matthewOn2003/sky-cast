"use client";

import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLocale } from "@/i18n";
import { useAppSelector } from "@/store/hooks";
import { clockFromLocalIso, convertTemp } from "@/utils/format";
import type { HourlyPoint } from "@/types/weather";

export function HourlyChart({ hourly }: { hourly: HourlyPoint[] }) {
  const { t } = useLocale();
  const unit = useAppSelector((state) => state.prefs.tempUnit);
  const data = hourly.map((hour) => ({
    time: clockFromLocalIso(hour.time),
    temperature: Math.round(convertTemp(hour.temperature, unit)),
    rain: hour.precipitationProbability,
  }));

  return (
    <section aria-label={t("chart_temperature")} className="card">
      <div className="flex items-center justify-between text-xs text-subtle">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />{t("chart_temperature")}</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary/30" aria-hidden="true" />{t("chart_probability")}</span>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
            <XAxis dataKey="time" interval={5} tickLine={false} axisLine={false} tick={{ fill: "var(--subtle)", fontSize: 11 }} />
            <YAxis yAxisId="temp" tickLine={false} axisLine={false} width={40} tick={{ fill: "var(--subtle)", fontSize: 12 }} tickFormatter={(v: number) => `${v}°`} />
            <YAxis yAxisId="rain" hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--accent)", border: "1px solid var(--line)", borderRadius: 12, color: "var(--accent-content)", fontSize: 12 }}
              formatter={(value, name) => [name === "rain" ? `${value}%` : `${value}°`, name === "rain" ? t("chart_probability") : t("chart_temperature")]}
            />
            <Bar yAxisId="rain" dataKey="rain" fill="var(--primary)" fillOpacity={0.2} radius={[4, 4, 0, 0]} />
            <Line yAxisId="temp" type="monotone" dataKey="temperature" stroke="var(--primary)" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
