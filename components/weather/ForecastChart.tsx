'use client'

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { cn } from '@/lib/utils'
import type { ForecastDay } from '@/types/weather'

const mockForecast: ForecastDay[] = [
  { date: '2026-06-23', high: 28, low: 19, weatherCode: 1, description: 'Partly cloudy', precipitation: 0 },
  { date: '2026-06-24', high: 30, low: 21, weatherCode: 0, description: 'Clear sky', precipitation: 0 },
  { date: '2026-06-25', high: 27, low: 20, weatherCode: 3, description: 'Overcast', precipitation: 1.5 },
  { date: '2026-06-26', high: 25, low: 18, weatherCode: 51, description: 'Drizzle', precipitation: 2.3 },
  { date: '2026-06-27', high: 26, low: 18, weatherCode: 2, description: 'Changeable', precipitation: 0.2 },
  { date: '2026-06-28', high: 29, low: 22, weatherCode: 1, description: 'Partly cloudy', precipitation: 0 },
  { date: '2026-06-29', high: 31, low: 23, weatherCode: 0, description: 'Clear sky', precipitation: 0 }
];
interface ForecastChartProps {
  data?: ForecastDay[]
  className?: string
}

const formatDay = (date: string): string =>
  new Date(date).toLocaleDateString('en-US', { weekday: 'short' })

export const ForecastChart = ({
  data = mockForecast,
  className,
}: ForecastChartProps) => {
  const chartData = data.map((day) => ({
    day: formatDay(day.date),
    high: day.high,
    low: day.low,
  }))

  return (
    <section
      aria-label="7 day temperature forecast"
      className={cn(
        'rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm',
        className,
      )}
    >
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold">7-Day Forecast</h2>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: 'var(--chart-1)' }}
              aria-hidden="true"
            />
            High
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: 'var(--chart-3)' }}
              aria-hidden="true"
            />
            Low
          </span>
        </div>
      </header>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={40}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              tickFormatter={(value: number) => `${value}°`}
            />
            <Tooltip
              cursor={{ stroke: 'var(--border)' }}
              contentStyle={{
                backgroundColor: 'var(--popover)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--popover-foreground)',
                fontSize: 12,
              }}
              labelStyle={{ color: 'var(--foreground)' }}
              formatter={(value: any, name: any) => [
                `${value}°C`,
                name === 'high' ? 'High' : 'Low',
              ]}
            />
            <Line
              type="monotone"
              dataKey="high"
              stroke="var(--chart-1)"
              strokeWidth={2}
              dot={{ r: 3, fill: 'var(--chart-1)' }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="low"
              stroke="var(--chart-3)"
              strokeWidth={2}
              dot={{ r: 3, fill: 'var(--chart-3)' }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
