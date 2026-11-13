import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiEnvelope } from "@/types/api";
import type { CitySearchResult, CityInfo, WeatherBundle } from "@/types/weather";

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
    searchCities: builder.query<CitySearchResult[], string>({
      query: (q) => ({ url: "/geocoding", params: { q } }),
      transformResponse: (response: ApiEnvelope<CitySearchResult[]>) => unwrap(response),
    }),
  }),
});

export const { useGetWeatherQuery, useSearchCitiesQuery } = weatherApi;
