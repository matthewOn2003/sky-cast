'use client'

import { AlertCircle } from 'lucide-react'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import { CurrentWeatherCard } from '@/components/weather/CurrentWeatherCard'
import { Header } from '@/components/weather/Header'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { useWeatherData } from '@/hooks/useWeatherData'
import { cn } from '@/lib/utils'
import { searchCities } from '@/services/geocodingService'
import type { CityInfo } from '@/types/geocoding'

function CurrentWeatherCardSkeleton({ className }: { className?: string }) {
  return (
    <section
      aria-busy="true"
      aria-label="Loading current weather"
      className={cn(
        'rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm',
        className,
      )}
    >
      <header className="flex items-baseline justify-between gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-32" />
      </header>

      <Skeleton className="mt-4 h-16 w-28" />

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Skeleton className="h-[68px] rounded-xl" />
        <Skeleton className="h-[68px] rounded-xl" />
      </div>
    </section>
  )
}

export default function CityDashboardPage() {
  const params = useParams<{ city: string }>()
  const citySlug = decodeURIComponent(params.city)

  const [cityInfo, setCityInfo] = useState<CityInfo | null>(null)
  const [cityError, setCityError] = useState<string | null>(null)
  const [isResolvingCity, setIsResolvingCity] = useState(true)

  const { weatherData, isLoading, error } = useWeatherData(cityInfo)

  useEffect(() => {
    let cancelled = false

    async function resolveCity() {
      setIsResolvingCity(true)
      setCityError(null)

      const results = await searchCities(citySlug)

      if (cancelled) return

      if (results.length === 0) {
        setCityError(`City "${citySlug}" not found`)
        setCityInfo(null)
      } else {
        setCityInfo(results[0])
      }

      setIsResolvingCity(false)
    }

    resolveCity()

    return () => {
      cancelled = true
    }
  }, [citySlug])

  const displayError = cityError ?? error?.message
  const isFetching = isResolvingCity || isLoading

  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-balance md:text-3xl">
            {citySlug}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Current weather conditions
          </p>
        </div>

        {displayError && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle />
            <AlertTitle>Unable to load weather</AlertTitle>
            <AlertDescription>{displayError}</AlertDescription>
          </Alert>
        )}

        {isFetching ? (
          <CurrentWeatherCardSkeleton />
        ) : (
          weatherData && (
            <CurrentWeatherCard
              cityName={weatherData.city.name}
              data={weatherData.current}
            />
          )
        )}
      </div>
    </main>
  )
}
