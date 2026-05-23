/**
 * Mongoose embeds _id on nested chart points/series, which RSC cannot pass to Client Components.
 * Build plain JSON-like shapes for props and API JSON.
 */
export type ChartSeriesPlain = {
  name: string;
  points: { label: string; value: number }[];
  color?: string;
};

export function toPlainChartSeries(raw: unknown): ChartSeriesPlain[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    const s = item as Record<string, unknown>;
    const pointsRaw = s.points;
    const points = Array.isArray(pointsRaw)
      ? pointsRaw.map((p) => {
          const pt = p as Record<string, unknown>;
          return {
            label: String(pt.label ?? ""),
            value: Number(pt.value ?? 0),
          };
        })
      : [];
    const out: ChartSeriesPlain = { name: String(s.name ?? ""), points };
    if (typeof s.color === "string" && s.color.length > 0) out.color = s.color;
    return out;
  });
}
