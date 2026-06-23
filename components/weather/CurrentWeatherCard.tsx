import { Droplets, Wind } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { CurrentWeather } from '@/types/weather'

const mockCurrentWeather: CurrentWeather = {
  temperature: 25,
  feelsLike: 26,
  weatherCode: 1,
  description: "Partly cloudy",
  windSpeed: 12,
  humidity: 65,
  updatedAt: "2026-06-23T11:00:00Z"
};

interface CurrentWeatherCardProps {
  cityName?: string
  data?: CurrentWeather
  className?: string
}

export const CurrentWeatherCard = ({
  cityName = 'Shanghai',
  data = mockCurrentWeather,
  className,
}: CurrentWeatherCardProps) => {
  return (
    <section
      aria-label={`Current weather in ${cityName}`}
      className={cn(
        'rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm',
        className,
      )}
    >
      <header className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-muted-foreground">{cityName}</p>
        <p className="text-sm text-muted-foreground capitalize">
          {data.description}
        </p>
      </header>

      <div className="mt-4 flex items-end gap-1">
        <span className="text-6xl font-bold leading-none tracking-tight">
          {Math.round(data.temperature)}
        </span>
        <span className="mb-1 text-2xl font-medium text-muted-foreground">
          °C
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
          <Wind className="size-5 text-muted-foreground" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Wind</dt>
            <dd className="text-sm font-semibold">{data.windSpeed} km/h</dd>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
          <Droplets
            className="size-5 text-muted-foreground"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs text-muted-foreground">Humidity</dt>
            <dd className="text-sm font-semibold">{data.humidity}%</dd>
          </div>
        </div>
      </dl>
    </section>
  )
}
