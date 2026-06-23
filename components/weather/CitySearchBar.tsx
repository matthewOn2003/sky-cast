'use client'

import { MapPin, Search } from 'lucide-react'
import { useId, useState } from 'react'

import { cn } from '@/lib/utils'
import type { CityResult } from '@/types/weather'

const mockCities: CityResult[] = [
  { id: '1', name: 'Shanghai', country: 'China', latitude: 31.2304, longitude: 121.4737, timezone: 'Asia/Shanghai' },
  { id: '2', name: 'San Francisco', country: 'United States', region: 'California', latitude: 37.7749, longitude: -122.4194, timezone: 'America/Los_Angeles' },
  { id: '3', name: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198, timezone: 'Asia/Singapore' },
  { id: '4', name: 'Sydney', country: 'Australia', region: 'New South Wales', latitude: -33.8688, longitude: 151.2093, timezone: 'Australia/Sydney' }
];

interface CitySearchBarProps {
  results?: CityResult[]
  value?: string
  onValueChange?: (value: string) => void
  onSelect?: (city: CityResult) => void
  placeholder?: string
  className?: string
}

export const CitySearchBar = ({
  results = mockCities,
  value,
  onValueChange,
  onSelect,
  placeholder = 'Search for a city...',
  className,
}: CitySearchBarProps) => {
  const listId = useId()
  const [internalValue, setInternalValue] = useState('')
  const [open, setOpen] = useState(false)

  const query = value ?? internalValue

  const handleChange = (next: string) => {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
    setOpen(next.length > 0)
  }

  const handleSelect = (city: CityResult) => {
    onSelect?.(city)
    if (value === undefined) setInternalValue(city.name)
    setOpen(false)
  }

  const filtered = query
    ? results.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()),
      )
    : results

  return (
    <div className={cn('relative w-full max-w-md', className)}>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => query.length > 0 && setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          className={cn(
            'h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm text-foreground shadow-sm',
            'placeholder:text-muted-foreground',
            'outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50',
          )}
        />
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-border bg-popover py-1 text-popover-foreground shadow-lg"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted-foreground">
              No cities found
            </li>
          ) : (
            filtered.map((city) => (
              <li key={city.id} role="option" aria-selected={false}>
                <button
                  type="button"
                  // onMouseDown fires before input blur so the selection registers.
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleSelect(city)
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                >
                  <MapPin
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{city.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {city.region ? `${city.region}, ` : ''}
                    {city.country}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
