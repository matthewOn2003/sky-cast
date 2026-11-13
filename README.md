# SkyCast

Weather, air quality and outdoor lifestyle guidance. Built as a single Next.js (App Router) application: pages, UI, state, and the data layer (route handlers) all live in this repository. There is no separate backend.

> **Status:** Early development. Not production-ready.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 3, CSS variables (`styles/variables.css`), component classes via `tailwind/*.js` plugins |
| State | Redux Toolkit + RTK Query (`store/`), preferences persisted to `localStorage` |
| Charts | Recharts |
| Icons | Material Symbols (`components/ui/Icon.tsx`), Iconify available by id |
| i18n | Custom path-prefix locale (`en` default, `zh` under `/zh/...`), flat JSON catalogues in `i18n/messages/` |
| Data | Open-Meteo forecast, air quality and geocoding APIs (no key), called from Next.js route handlers |

## Getting Started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Repository Structure

```text
sky-cast/
├── app/                      Routes (flat, like neighbor-link). page.tsx = weather dashboard
│   ├── api/weather/          GET combined weather bundle for one city (route handler)
│   ├── api/geocoding/        GET city search (route handler)
│   ├── forecast/  hourly/  details/  air-quality/  map/
│   ├── search/  compare/  activities/  travel/  alerts/  settings/
│   ├── layout.tsx            Fonts, theme bootstrap script, Redux provider, app shell
│   └── not-found.tsx
├── components/
│   ├── shell/                AppShell, Header, TopNav, Footer, LangSelect, ThemeToggle
│   ├── ui/                   Icon, Spinner, EmptyState, ErrorState, PageHeader
│   ├── weather/              Dashboard and feature components
│   └── map/                  Schematic map (illustrative)
├── config/menu.js            Top-level tabs and the routes each one owns
├── hooks/                    useWeather, useCitySearch, useUnits, useDebouncedValue, ...
├── i18n/                     config, routing, navigation, useLocale, messages/en.json + zh.json
├── proxy.js                  Locale prefix rewrite (/zh/...)
├── services/                 Server-only Open-Meteo client and raw → app transformers
├── store/                    Redux store, prefs slice, RTK Query API
├── styles/                   variables.css (light + dark tokens), globals.css
├── tailwind/                 Component plugins (.btn, .card, .chip, .input, ...)
├── types/                    API envelope, weather models, Open-Meteo payloads, prefs
├── utils/                    Pure helpers: formatting, WMO codes, AQI/UV bands, rule engine, advisories
└── docs/                     PRD and design references
```

## API Contract

Route handlers return one envelope, the same shape as neighbor-link's backend proxy:

```json
{ "status": "success", "data": {}, "error": null }
{ "status": "error", "data": null, "error": { "code": "UPSTREAM_ERROR", "message": "..." } }
```

| Endpoint | Purpose |
| --- | --- |
| `GET /api/weather?latitude&longitude&timezone&name&country&region&days` | Current conditions, next 48 hours, daily forecast (up to 16 days), air quality. Air quality is optional and returns `null` if its source fails. |
| `GET /api/geocoding?q=` | Up to 8 matching cities. Queries shorter than 2 characters return an empty list. |

Reads use GET because nothing is mutated. Responses are cached on the server (10 min forecast, 30 min air) and in the client (RTK Query, 5 min).

## Data: What Is Real and What Is Mock

| Area | Source | Status |
| --- | --- | --- |
| Current weather, feels-like, wind, humidity, pressure, cloud cover, visibility | Open-Meteo forecast | Real |
| Hourly forecast (48 h), rain probability, UV index | Open-Meteo forecast | Real |
| 7-day forecast, highs/lows, sunrise/sunset | Open-Meteo forecast | Real |
| Air quality: US AQI, PM2.5, PM10, CO, ozone, NO₂, 24 h trend | Open-Meteo air quality | Real |
| City search and coordinates | Open-Meteo geocoding | Real |
| "Use my location" | Browser geolocation (coordinates only, not stored) | Real |
| Compare cities (up to 4), recent searches, default city, units, theme, language | `localStorage` | Real (this browser only) |
| Travel planner | Open-Meteo forecast, up to 16 days ahead | Real within 16 days. Past dates and dates further out show "unavailable", not guessed values. |
| Outdoor activity ratings | Rule engine in `utils/activities.ts` over real data | Real-derived. Deterministic thresholds, no AI. |
| Weather alerts | Advisories computed from the forecast in `utils/alerts.ts` | **Computed, not official.** The UI labels them as such. Open-Meteo provides no official alerts. |
| Weather map layers | `components/map/SchematicMap.tsx` | **Mock.** No tile or radar provider is connected. The city card shows real values, but the layers are illustrative. |
| Weather icons | Material Symbols mapped from WMO codes | Design illustrations were not provided as assets, so icons are used. Data is unaffected. |

## Notes

- Dark mode uses `data-theme` on `<html>`. An inline script in the layout sets it before first paint, so there is no flash. Preferences are read after mount to keep server and client markup identical.
- Forecast timestamps arrive as local strings (`timezone=auto`). They are read as text on purpose, which avoids timezone shifts in the browser.

## License

MIT
