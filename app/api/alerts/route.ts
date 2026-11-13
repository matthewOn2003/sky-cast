import { NextResponse } from "next/server";
import { fetchOfficialAlerts } from "@/services/nws";

/** GET /api/alerts?latitude=&longitude= — official alerts for a US point. Other regions return an error. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latitude = Number(searchParams.get("latitude"));
  const longitude = Number(searchParams.get("longitude"));
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return NextResponse.json({ status: "error", data: null, error: { code: "INVALID_PARAMS", message: "latitude and longitude are required" } }, { status: 400 });
  }
  try {
    const data = await fetchOfficialAlerts(latitude, longitude);
    return NextResponse.json({ status: "success", data, error: null });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Alerts unavailable";
    return NextResponse.json({ status: "error", data: null, error: { code: "UPSTREAM_ERROR", message } }, { status: 502 });
  }
}
