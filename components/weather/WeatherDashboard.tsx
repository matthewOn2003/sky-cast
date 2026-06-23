'use client'

import { useState } from 'react'
import { CitySearchBar } from './CitySearchBar'
import { CurrentWeatherCard } from './CurrentWeatherCard'
import { ForecastChart } from './ForecastChart'
import { AqiPanel } from './AqiPanel'
import { useCitySearch } from '@/hooks/useCitySearch'
import { useWeatherData } from '@/hooks/useWeatherData'
import type { CityInfo } from '@/types/geocoding'
import type { CityResult } from '@/types/weather'

export const WeatherDashboard = () => {
  const [query, setQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState<CityInfo | null>(null)

  const { results, isSearching } = useCitySearch(query)
  const { weatherData, aqiData, isLoading, error } = useWeatherData(selectedCity)

  // CitySearchBar 用的是 CityResult 类型，需要转换
  const searchResults: CityResult[] = results.map((c, index) => ({
    id: `${index}-${c.latitude}-${c.longitude}`,
    name: c.name,
    country: c.country,
    latitude: c.latitude,
    longitude: c.longitude,
    timezone: c.timezone,
  }))

  const handleSelect = (city: CityResult) => {
    setSelectedCity({
      name: city.name,
      country: city.country,
      latitude: city.latitude,
      longitude: city.longitude,
      timezone: city.timezone,
    })
    setQuery(city.name)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-balance md:text-3xl">
          Weather &amp; Air Quality
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time conditions, 7-day forecast and air quality at a glance.
        </p>
        <div className="mt-4">
          <CitySearchBar
            value={query}
            onValueChange={setQuery}
            onSelect={handleSelect}
            results={searchResults}
          />
        </div>
      </div>

      {isLoading && (
        <p className="text-sm text-muted-foreground">Loading...</p>
      )}

      {error && (
        <p className="text-sm text-destructive">{error.message}</p>
      )}

      {weatherData && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <CurrentWeatherCard data={weatherData.current} cityName={weatherData.city.name} className="lg:col-span-1" />
          <ForecastChart data={weatherData.forecast} className="md:col-span-2" />
          {aqiData && <AqiPanel data={aqiData} className="lg:col-span-1" />}
        </div>
      )}

      {!selectedCity && !isLoading && (
        <p className="text-sm text-muted-foreground mt-8 text-center">
          Search for a city to see weather data.
        </p>
      )}
    </div>
  )
}