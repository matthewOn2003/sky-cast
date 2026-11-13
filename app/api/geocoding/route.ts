import { NextResponse } from "next/server";
import { fetchGeocoding, UpstreamError } from "@/services/openMeteo";
import type { ApiErrorCode } from "@/types/api";
import type { CitySearchResult } from "@/types/weather";

const MIN_QUERY_LENGTH = 2;

function fail(status: number, code: ApiErrorCode, message: string) {
  return NextResponse.json({ status: "error", data: null, error: { code, message } }, { status });
}

/** GET /api/geocoding?q=  Returns up to 8 matching cities. */
export async function GET(request: Request) {
  const query = (new URL(request.url).searchParams.get("q") ?? "").trim();
  if (query.length < MIN_QUERY_LENGTH) {
    return NextResponse.json({ status: "success", data: [] as CitySearchResult[], error: null });
  }

  try {
    const raw = await fetchGeocoding(query);
    const list: CitySearchResult[] = (raw.results ?? []).map((item) => ({
      id: String(item.id),
      name: item.name,
      region: item.admin1,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone,
    }));
    return NextResponse.json({ status: "success", data: list, error: null });
  } catch (error) {
    if (error instanceof UpstreamError) return fail(502, "UPSTREAM_ERROR", error.message);
    return fail(500, "UNKNOWN", "Unexpected error while searching cities");
  }
}
