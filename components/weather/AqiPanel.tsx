import { cn } from '@/lib/utils'
import type { AqiData } from '@/types/weather'

const mockAqi: AqiData = {
  aqi: 55,
  level: "Moderate",
  pm25: 15,
  pm10: 25,
  co: 0.4,
  hexColor: "#ff9800",
  updatedAt: "2026-06-23T11:00:00Z"
};

interface AqiPanelProps {
  data?: AqiData
  className?: string
}

export const AqiPanel = ({ data = mockAqi, className }: AqiPanelProps) => {
  return (
    <section
      aria-label="Air quality index"
      className={cn(
        'rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm',
        className,
      )}
    >
      <h2 className="text-sm font-semibold">Air Quality</h2>

      <div className="mt-4 flex items-center gap-4">
        {/* AQI color is a runtime value, injected via inline style per spec. */}
        <div
          className="flex size-20 shrink-0 flex-col items-center justify-center rounded-full text-background"
          style={{ backgroundColor: data.hexColor }}
        >
          <span className="text-2xl font-bold leading-none">{data.aqi}</span>
          <span className="text-[10px] font-medium uppercase tracking-wide opacity-90">
            US AQI
          </span>
        </div>

        <div>
          <p
            className="text-lg font-semibold"
            style={{ color: data.hexColor }}
          >
            {data.level}
          </p>
          <p className="text-xs text-muted-foreground">
            Based on US EPA standard
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-muted/50 p-3">
          <dt className="text-xs text-muted-foreground">PM2.5</dt>
          <dd className="text-sm font-semibold">
            {data.pm25}{' '}
            <span className="text-xs font-normal text-muted-foreground">
              µg/m³
            </span>
          </dd>
        </div>
        <div className="rounded-xl bg-muted/50 p-3">
          <dt className="text-xs text-muted-foreground">PM10</dt>
          <dd className="text-sm font-semibold">
            {data.pm10}{' '}
            <span className="text-xs font-normal text-muted-foreground">
              µg/m³
            </span>
          </dd>
        </div>
      </dl>
    </section>
  )
}
