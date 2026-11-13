import type { OfficialAlert } from "@/types/alerts";

// The National Weather Service API is free and needs no key, but it requires a User-Agent
// identifying the application, and it covers the United States only.
const USER_AGENT = "SkyCast/0.1 (https://github.com/matthewOn2003/sky-cast)";

interface NwsFeature {
  id: string;
  properties: {
    event: string;
    severity: string;
    headline: string | null;
    onset: string | null;
    ends: string | null;
    senderName: string;
  };
}

export async function fetchOfficialAlerts(latitude: number, longitude: number): Promise<OfficialAlert[]> {
  const url = `https://api.weather.gov/alerts/active?point=${latitude},${longitude}`;
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/geo+json" },
    next: { revalidate: 300 },
  });
  // Points outside US coverage can return an error. Callers treat that as "no official source".
  if (!response.ok) throw new Error(`NWS responded with HTTP ${response.status}`);
  const body = (await response.json()) as { features?: NwsFeature[] };
  return (body.features ?? []).map((feature) => ({
    id: feature.id,
    event: feature.properties.event,
    severity: feature.properties.severity,
    headline: feature.properties.headline ?? feature.properties.event,
    onset: feature.properties.onset,
    ends: feature.properties.ends,
    sender: feature.properties.senderName,
  }));
}
