import { PnlCalculator } from "@/components/tools/pnl-calculator";

export default function PnlToolPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">P&amp;L calculator</h1>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
        Adjust quantity, entry, exit, and a blended charge percent to approximate net outcome before fees get complex.
      </p>
      <div className="mt-10">
        <PnlCalculator />
      </div>
    </div>
  );
}
