import { create } from "zustand";

/**
 * Zustand slice for the P&amp;L lab — keeps UI state out of the component tree.
 */
type PnlState = {
  qty: number;
  buyPrice: number;
  sellPrice: number;
  chargesPct: number;
  setQty: (n: number) => void;
  setBuy: (n: number) => void;
  setSell: (n: number) => void;
  setChargesPct: (n: number) => void;
};

export const usePnlStore = create<PnlState>((set) => ({
  qty: 10,
  buyPrice: 100,
  sellPrice: 105,
  chargesPct: 0.2,
  setQty: (qty) => set({ qty: Math.max(0, qty) }),
  setBuy: (buyPrice) => set({ buyPrice: Math.max(0, buyPrice) }),
  setSell: (sellPrice) => set({ sellPrice: Math.max(0, sellPrice) }),
  setChargesPct: (chargesPct) => set({ chargesPct: Math.max(0, chargesPct) }),
}));

export function selectPnlMetrics(s: Pick<PnlState, "qty" | "buyPrice" | "sellPrice" | "chargesPct">) {
  const gross = (s.sellPrice - s.buyPrice) * s.qty;
  const charges = ((s.buyPrice + s.sellPrice) * s.qty * s.chargesPct) / 100;
  const net = gross - charges;
  return { gross, charges, net };
}
