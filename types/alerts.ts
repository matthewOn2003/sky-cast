// Official alert from the US National Weather Service. Only returned for US coordinates.
export interface OfficialAlert {
  id: string;
  event: string;
  severity: string; // "Extreme" | "Severe" | "Moderate" | "Minor" | "Unknown"
  headline: string;
  onset: string | null;
  ends: string | null;
  sender: string;
}
