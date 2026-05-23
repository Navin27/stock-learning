"use client";

const DEFAULT_STROKES = ["#0ea5e9", "#f97316", "#22c55e", "#a855f7", "#64748b", "#e11d48"];

type Point = { label: string; value: number };
type Series = { name: string; points: Point[]; color?: string };

/**
 * Lightweight SVG line chart — no Chart.js bundle on initial lesson load.
 * Multiple series get distinct colors (MA vs price vs peers).
 */
export function LessonChart({ series }: { series: Series[] }) {
  if (!series.length) return null;

  const pad = 36;
  const w = 560;
  const h = 220;
  const all = series.flatMap((s) => s.points.map((p) => p.value));
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;

  function x(i: number, len: number) {
    return pad + (i / Math.max(len - 1, 1)) * (w - pad * 2);
  }
  function y(v: number) {
    return h - pad - ((v - min) / span) * (h - pad * 2);
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-full">
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth={1} />
        {series.map((s, si) => {
          const d = s.points
            .map((p, i) => `${i === 0 ? "M" : "L"}${x(i, s.points.length)},${y(p.value)}`)
            .join(" ");
          const stroke = s.color || DEFAULT_STROKES[si % DEFAULT_STROKES.length];
          return (
            <path
              key={s.name + si}
              d={d}
              fill="none"
              stroke={stroke}
              strokeWidth={2.25}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
        {series[0]?.points.map((p, i) => (
          <text
            key={p.label + i}
            x={x(i, series[0].points.length)}
            y={h - 8}
            textAnchor="middle"
            className="fill-slate-500 text-[10px] dark:fill-slate-400"
          >
            {p.label}
          </text>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
        {series.map((s, si) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: s.color || DEFAULT_STROKES[si % DEFAULT_STROKES.length] }}
              aria-hidden
            />
            <span className="font-medium text-slate-800 dark:text-slate-200">{s.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
