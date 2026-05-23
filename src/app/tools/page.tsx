import Link from "next/link";

const tools = [
  {
    href: "/tools/pnl",
    title: "Profit & loss calculator",
    desc: "Live net P&L with a configurable charge model — powered by Zustand state.",
    status: "Live",
  },
  {
    href: "/tools/risk-reward",
    title: "Risk / reward calculator",
    desc: "Targets, stops, and payoff ratios for discretionary setups.",
    status: "Coming soon",
  },
  {
    href: "/tools/charts",
    title: "Chart viewer",
    desc: "Drop-in for Chart.js or TradingView Lightweight Charts with your data provider.",
    status: "Shell",
  },
  {
    href: "/tools/simulator",
    title: "Paper trading simulator",
    desc: "JWT-gated practice ledger — extend with WebSocket quotes.",
    status: "Auth required",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Interactive desk</h1>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
        Tools mirror a trading terminal workspace — calculators today, live charts and simulators as you wire data
        feeds.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {tools.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-accent/40 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">{t.status}</span>
              <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{t.title}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
