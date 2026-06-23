# Real-time Weather & Air Quality Dashboard

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-38B2AC?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-4.8-000000)
![Recharts](https://img.shields.io/badge/Recharts-3.8.1-22B5BF)
![License](https://img.shields.io/badge/License-MIT-green)

A responsive weather dashboard that combines real-time conditions, 7-day forecasts, and air quality data in a single view. Search any city worldwide and inspect current metrics — all powered by free Open-Meteo APIs with no API key required.

![Weather Dashboard Dark](./docs/weather-dashboard-dark.png)
![Weather Dashboard Light](./docs/weather-dashboard-light.png)

🔗 **Live Demo:** [https://your-vercel-url.vercel.app](https://weather-dashboard-kappa-six.vercel.app)
---

## Description

**Real-time Weather & Air Quality Dashboard** is a frontend application built with Next.js 16 and TypeScript. It aggregates data from three Open-Meteo endpoints:

| Source | Endpoint | Purpose |
|--------|----------|---------|
| Open-Meteo Forecast | `api.open-meteo.com/v1/forecast` | Current weather + 7-day forecast |
| Open-Meteo Air Quality | `air-quality-api.open-meteo.com/v1/air-quality` | US AQI, PM2.5, PM10, CO |
| Open-Meteo Geocoding | `geocoding-api.open-meteo.com/v1/search` | City name search & coordinates |

### Features

- **City search** — type-ahead search with debounced geocoding API calls
- **Current weather card** — temperature, weather description, wind speed, humidity
- **7-day forecast chart** — interactive high/low temperature line chart (Recharts)
- **AQI panel** — US EPA AQI index with color-coded level and pollutant breakdown (PM2.5, PM10, CO)
- **Dark mode** — system-aware theme toggle via `next-themes`

---

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | [Next.js](https://nextjs.org/) (App Router) | 16.2.6 |
| Language | [TypeScript](https://www.typescriptlang.org/) | 5.7.3 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | 4.2 |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) | 4.8 |
| Charts | [Recharts](https://recharts.org/) | 3.8.1 |
| State | React `useState` + custom hooks | — |
| Icons | [Lucide React](https://lucide.dev/) | 1.16 |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 |
| Data | Open-Meteo Weather, Air Quality & Geocoding APIs | — |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **pnpm** ≥ 9 (`npm install -g pnpm`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/weather-dashboard.git
cd weather-dashboard

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env.local

# 4. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

```bash
# .env.example
# Open-Meteo APIs are completely free and require no API key.
# This file is kept as a placeholder for future configuration.

# NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

---

## Key Challenges

### City Search Debouncing & Race Condition Prevention

#### Problem

The city search input fires a geocoding API request on every keystroke. Without throttling, a user typing **"Shanghai"** would trigger **6 separate HTTP requests** (once the query reaches the 2-character minimum), causing:

1. **Wasted bandwidth** — intermediate queries like `"Sh"`, `"Sha"` are immediately obsolete
2. **UI flicker** — dropdown results update rapidly with partial matches
3. **Race conditions** — slower responses from earlier keystrokes can arrive *after* later ones, briefly displaying stale results

#### Solution

A custom `useCitySearch` hook implements **400 ms debounce** using `useEffect` + `setTimeout` + a cleanup function:

```typescript
// hooks/useCitySearch.ts
const DEBOUNCE_DELAY_MS = 400;
const MIN_QUERY_LENGTH = 2;

useEffect(() => {
  if (query.trim().length < MIN_QUERY_LENGTH) {
    setResults([]);
    return;
  }

  const timer = setTimeout(async () => {
    setIsSearching(true);
    const cities = await searchCities(query);
    setResults(cities);
    setIsSearching(false);
  }, DEBOUNCE_DELAY_MS);

  return () => clearTimeout(timer); // cancels pending timer on every query change
}, [query]);
```

| Mechanism | Role |
|-----------|------|
| `setTimeout(…, 400)` | Waits 400 ms after the last keystroke before calling the API |
| `return () => clearTimeout(timer)` | Cancels the previously scheduled request on every query change |
| `MIN_QUERY_LENGTH = 2` | Skips API calls for single-character input entirely |

#### Quantified Impact

| Scenario | Without debounce | With debounce |
|----------|-----------------|---------------|
| Typing `"Shanghai"` (8 chars) | **6 API requests** | **1 API request** |
| API call reduction | — | **~83% fewer requests** |
| Race condition risk | Present | Eliminated via cleanup |

---

## Project Structure

```
weather-dashboard/
├── app/
│   ├── globals.css               # Tailwind & CSS variables
│   ├── layout.tsx                # Root layout, ThemeProvider
│   └── page.tsx                  # Home page → WeatherDashboard
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── weather/
│   │   ├── AqiPanel.tsx          # Air quality index panel
│   │   ├── CitySearchBar.tsx     # Debounced city search combobox
│   │   ├── CurrentWeatherCard.tsx
│   │   ├── ForecastChart.tsx     # 7-day Recharts line chart
│   │   ├── Header.tsx
│   │   ├── ThemeToggle.tsx       # Dark / light mode switch
│   │   └── WeatherDashboard.tsx  # Main dashboard composition
│   └── theme-provider.tsx
├── context/
│   ├── AppContext.tsx
│   └── appReducer.ts
├── hooks/
│   ├── useCitySearch.ts          # Debounced geocoding hook
│   └── useWeatherData.ts         # Parallel weather + AQI fetch hook
├── lib/
│   ├── utils.ts                  # cn() helper
│   └── weatherCodeMap.ts         # WMO weather code → description
├── services/
│   ├── aqiService.ts
│   ├── dataTransformers.ts       # Raw API → app data models
│   ├── geocodingService.ts
│   └── weatherService.ts
├── types/
│   ├── api.ts                    # ApiResponse, AppError
│   ├── geocoding.ts              # CityInfo, RawGeocodingResult
│   └── weather.ts                # WeatherData, AqiData, ForecastDay
├── .env.example
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## License

MIT