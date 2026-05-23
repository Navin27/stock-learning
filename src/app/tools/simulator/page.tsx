export default function SimulatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Paper trading simulator</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Auth-gated shell. Next steps: persist virtual positions in MongoDB, stream ticks over WebSocket, and reconcile
        fills against a paper portfolio collection.
      </p>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
        Order blotter UI goes here.
      </div>
    </div>
  );
}
