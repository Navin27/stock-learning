"use client";

import { useMemo } from "react";
import { usePnlStore, selectPnlMetrics } from "@/stores/pnl-store";

export function PnlCalculator() {
  const qty = usePnlStore((s) => s.qty);
  const buyPrice = usePnlStore((s) => s.buyPrice);
  const sellPrice = usePnlStore((s) => s.sellPrice);
  const chargesPct = usePnlStore((s) => s.chargesPct);
  const setQty = usePnlStore((s) => s.setQty);
  const setBuy = usePnlStore((s) => s.setBuy);
  const setSell = usePnlStore((s) => s.setSell);
  const setChargesPct = usePnlStore((s) => s.setChargesPct);

  const { gross, charges, net } = useMemo(
    () => selectPnlMetrics({ qty, buyPrice, sellPrice, chargesPct }),
    [qty, buyPrice, sellPrice, chargesPct]
  );

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Position inputs</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Quantity
          <input
            type="number"
            min={0}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
        </label>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Charges (% of turnover)
          <input
            type="number"
            min={0}
            step={0.01}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={chargesPct}
            onChange={(e) => setChargesPct(Number(e.target.value))}
          />
        </label>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Buy price
          <input
            type="number"
            min={0}
            step={0.01}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={buyPrice}
            onChange={(e) => setBuy(Number(e.target.value))}
          />
        </label>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Sell price
          <input
            type="number"
            min={0}
            step={0.01}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={sellPrice}
            onChange={(e) => setSell(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="mt-8 rounded-xl bg-surface-muted/80 p-4 dark:bg-slate-800/50">
        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
          <span>Gross P&amp;L</span>
          <span className={gross >= 0 ? "text-profit" : "text-loss"}>{gross.toFixed(2)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-slate-600 dark:text-slate-400">
          <span>Est. charges</span>
          <span>{charges.toFixed(2)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-base font-semibold dark:border-slate-700">
          <span className="text-slate-900 dark:text-white">Net P&amp;L</span>
          <span className={net >= 0 ? "text-profit" : "text-loss"}>{net.toFixed(2)}</span>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Charges model a single blended percentage on buy+sell turnover — replace with your brokerage slab in
          production.
        </p>
      </div>
    </div>
  );
}
