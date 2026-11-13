// US EPA AQI bands. Colors are fixed per band; the UI uses them as inline values.
export type AqiBand = {
  key: "aqi_good" | "aqi_moderate" | "aqi_usg" | "aqi_unhealthy" | "aqi_very_unhealthy" | "aqi_hazardous";
  guidanceKey: string;
  color: string;
};

export function getAqiBand(usAqi: number): AqiBand {
  if (usAqi <= 50) return { key: "aqi_good", guidanceKey: "aqi_guidance_good", color: "#16a34a" };
  if (usAqi <= 100) return { key: "aqi_moderate", guidanceKey: "aqi_guidance_moderate", color: "#d97706" };
  if (usAqi <= 150) return { key: "aqi_usg", guidanceKey: "aqi_guidance_usg", color: "#ea580c" };
  if (usAqi <= 200) return { key: "aqi_unhealthy", guidanceKey: "aqi_guidance_unhealthy", color: "#dc2626" };
  if (usAqi <= 300) return { key: "aqi_very_unhealthy", guidanceKey: "aqi_guidance_very_unhealthy", color: "#9333ea" };
  return { key: "aqi_hazardous", guidanceKey: "aqi_guidance_hazardous", color: "#7f1d1d" };
}
