import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Ed-tech for markets</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Learn the stock market like a product, not a pamphlet.
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
          Step-by-step modules, quizzes, interactive calculators, and a dashboard that tracks every lesson you
          finish — built for serious learners.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/courses"
            className="inline-flex rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-dim"
          >
            Browse courses
          </Link>
          <Link
            href="/register"
            className="inline-flex rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-surface-muted dark:border-slate-600 dark:text-slate-100"
          >
            Create free account
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-24 grid max-w-5xl gap-6 sm:grid-cols-3">
        {[
          {
            title: "Structured path",
            body: "Beginner → intermediate → advanced, aligned with how exchanges and risk actually work.",
          },
          {
            title: "Practice tools",
            body: "P&L, risk/reward, charts, and a paper-trading simulator shell — all in one workspace.",
          },
          {
            title: "Progress you can trust",
            body: "JWT auth, MongoDB-backed progress, quiz scores, and bookmarks synced to your profile.",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{c.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
