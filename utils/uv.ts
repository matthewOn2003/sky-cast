export type UvBand = { key: "uv_low" | "uv_moderate" | "uv_high" | "uv_very_high" | "uv_extreme"; adviceKey: string };

export function getUvBand(index: number): UvBand {
  if (index < 3) return { key: "uv_low", adviceKey: "uv_advice_low" };
  if (index < 6) return { key: "uv_moderate", adviceKey: "uv_advice_moderate" };
  if (index < 8) return { key: "uv_high", adviceKey: "uv_advice_high" };
  if (index < 11) return { key: "uv_very_high", adviceKey: "uv_advice_very_high" };
  return { key: "uv_extreme", adviceKey: "uv_advice_extreme" };
}
