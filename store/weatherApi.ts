import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiEnvelope } from "@/types/api";
import type { CitySearchResult, CityInfo, WeatherBundle } from "@/types/weather";
import type { RadarData } from "@/types/radar";
import type { OfficialAlert } from "@/types/alerts";

export type WeatherQueryArgs = CityInfo & { days?: number };

/** Route handlers always answer with the { status, data, error } envelope; unwrap to data here. */
function unwrap<T>(response: ApiEnvelope<T>): T {
  // Error envelopes come back with a non-2xx status, so RTK Query never passes them here.
  return response.data as T;
}

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  // Responses stay cached for five minutes so switching tabs does not refetch.
  keepUnusedDataFor: 300,
  endpoints: (builder) => ({
    getWeather: builder.query<WeatherBundle, WeatherQueryArgs>({
      query: (city) => ({
        url: "/weather",
        params: {
          latitude: city.latitude,
          longitude: city.longitude,
          timezone: city.timezone,
          name: city.name,
          country: city.country,
          region: city.region,
          days: city.days,
        },
      }),
      transformResponse: (response: ApiEnvelope<WeatherBundle>) => unwrap(response),
    }),
    getRadar: builder.query<RadarData, void>({
      query: () => ({ url: "/radar" }),
      transformResponse: (response: ApiEnvelope<RadarData>) => unwrap(response),
    }),
    getOfficialAlerts: builder.query<OfficialAlert[], { latitude: number; longitude: number }>({
      query: (args) => ({ url: "/alerts", params: args }),
      transformResponse: (response: ApiEnvelope<OfficialAlert[]>) => unwrap(response),
    }),
    searchCities: builder.query<CitySearchResult[], string>({
      query: (q) => ({ url: "/geocoding", params: { q } }),
      transformResponse: (response: ApiEnvelope<CitySearchResult[]>) => unwrap(response),
    }),
  }),
});

export const { useGetWeatherQuery, useSearchCitiesQuery, useGetRadarQuery, useGetOfficialAlertsQuery } = weatherApi;
