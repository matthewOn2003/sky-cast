// Rule-based outdoor suggestions. Each factor deducts points from a base score of 10.
// No generative model is involved, so every rating can be traced back to a threshold.
export type ActivityKey = "running" | "cycling" | "walking" | "hiking" | "camping";

export interface ActivityInputs {
  feelsLikeMax: number; // °C, next 6 hours
  feelsLikeMin: number; // °C, next 6 hours
  rainChanceMax: number; // %, next 6 hours
  windSpeedMax: number; // km/h, next 6 hours
  uvMax: number; // next 6 hours
  usAqi: number | null; // current
}

export interface ActivityResult {
  key: ActivityKey;
  score: number;
  rating: "great" | "good" | "fair" | "poor";
  reasonKey: string;
}

type Factor = { points: number; reasonKey: string };

// Wind is more limiting for cycling; air quality matters more for running and cycling.
const SENSITIVITY: Record<ActivityKey, { wind: number; air: number; heat: boolean; cold: boolean }> = {
  running: { wind: 1, air: 1.5, heat: true, cold: false },
  cycling: { wind: 1.5, air: 1.5, heat: false, cold: false },
  walking: { wind: 1, air: 1, heat: false, cold: false },
  hiking: { wind: 1, air: 1, heat: true, cold: true },
  camping: { wind: 1, air: 0.5, heat: false, cold: true },
};

function factorsFor(key: ActivityKey, inputs: ActivityInputs): Factor[] {
  const s = SENSITIVITY[key];
  const factors: Factor[] = [];

  if (inputs.rainChanceMax >= 70) factors.push({ points: 6, reasonKey: "reason_rain" });
  else if (inputs.rainChanceMax >= 40) factors.push({ points: 3, reasonKey: "reason_rain" });
  else if (inputs.rainChanceMax >= 20) factors.push({ points: 1, reasonKey: "reason_rain" });

  const windPoints = inputs.windSpeedMax >= 30 ? 3 : inputs.windSpeedMax >= 20 ? 1 : 0;
  if (windPoints) factors.push({ points: windPoints * s.wind, reasonKey: "reason_wind" });

  const uvPoints = inputs.uvMax >= 8 ? 2 : inputs.uvMax >= 6 ? 1 : 0;
  if (uvPoints) factors.push({ points: uvPoints, reasonKey: "reason_uv" });

  if (inputs.usAqi !== null) {
    const aqiPoints = inputs.usAqi > 150 ? 5 : inputs.usAqi > 100 ? 3 : inputs.usAqi > 50 ? 1 : 0;
    if (aqiPoints) factors.push({ points: aqiPoints * s.air, reasonKey: "reason_air" });
  }

  if (s.heat && inputs.feelsLikeMax >= 35) factors.push({ points: 3, reasonKey: "reason_heat" });
  if (s.cold && inputs.feelsLikeMin <= 0) factors.push({ points: 2, reasonKey: "reason_cold" });

  return factors;
}

export function evaluateActivities(inputs: ActivityInputs): ActivityResult[] {
  const keys: ActivityKey[] = ["running", "cycling", "walking", "hiking", "camping"];
  return keys.map((key) => {
    const factors = factorsFor(key, inputs);
    const deducted = factors.reduce((sum, factor) => sum + factor.points, 0);
    const score = Math.max(0, Math.min(10, Math.round(10 - deducted)));
    const rating = score >= 8 ? "great" : score >= 6 ? "good" : score >= 4 ? "fair" : "poor";
    const worst = [...factors].sort((a, b) => b.points - a.points)[0];
    return { key, score, rating, reasonKey: worst ? worst.reasonKey : "reason_clear" };
  });
}
