import { NextResponse } from "next/server";
import { fetchAir, fetchForecast, UpstreamError } from "@/services/openMeteo";
import { transformForecast } from "@/services/transformers";
import type { ApiErrorCode } from "@/types/api";
import type { CityInfo } from "@/types/weather";

const DEFAULT_DAYS = 7;
const MAX_DAYS = 16;

function fail(status: number, code: ApiErrorCode, message: string) {
  return NextResponse.json({ status: "error", data: null, error: { code, message } }, { status });
}

/**
 * GET /api/weather?latitude=&longitude=&timezone=&name=&country=&region=&days=
 * Returns the combined weather bundle for one city: current, 48 hourly points, daily forecast and air quality.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const latitude = Number(searchParams.get("latitude"));
  const longitude = Number(searchParams.get("longitude"));
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
    return fail(400, "INVALID_PARAMS", "latitude and longitude are required");
  }

  const days = Math.min(Math.max(Number(searchParams.get("days") ?? DEFAULT_DAYS), 1), MAX_DAYS);
  const timezone = searchParams.get("timezone") || "auto";
  const city: CityInfo = {
    id: `${latitude},${longitude}`,
    name: searchParams.get("name") ?? "",
    country: searchParams.get("country") ?? "",
    region: searchParams.get("region") ?? undefined,
    latitude,
    longitude,
    timezone,
  };

  try {
    // Forecast is required; air quality is optional so the page still renders when it fails.
    const [forecastRaw, airRaw] = await Promise.all([
      fetchForecast({ latitude, longitude, timezone, days }),
      fetchAir({ latitude, longitude, timezone }).catch(() => null),
    ]);
    const bundle = transformForecast(forecastRaw, { ...city, timezone: forecastRaw.timezone }, airRaw);
    return NextResponse.json({ status: "success", data: bundle, error: null });
  } catch (error) {
    if (error instanceof UpstreamError) return fail(502, "UPSTREAM_ERROR", error.message);
    return fail(500, "UNKNOWN", "Unexpected error while building the weather bundle");
  }
}
