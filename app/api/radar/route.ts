import { NextResponse } from "next/server";
import { fetchRadar } from "@/services/rainviewer";

/** GET /api/radar — latest radar frames as tile templates for the map. */
export async function GET() {
  try {
    const data = await fetchRadar();
    return NextResponse.json({ status: "success", data, error: null });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Radar unavailable";
    return NextResponse.json({ status: "error", data: null, error: { code: "UPSTREAM_ERROR", message } }, { status: 502 });
  }
}
