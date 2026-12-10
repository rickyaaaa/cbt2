"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getPackage, type PaymentMethodId } from "@/lib/mock/packages";
import { seedTransactions, type Transaction, type TransactionStatus } from "@/lib/mock/transactions";

const PAYMENT_WINDOW_MS = 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

interface PurchaseState {
  transactions: Transaction[];
  createTransaction: (packageId: string, method: PaymentMethodId, total: number) => Transaction;
  pay: (id: string) => void;
  cancel: (id: string) => void;
  reset: (seeded: boolean) => void;
}

export const usePurchaseStore = create<PurchaseState>()(
  persist(
    (set, get) => {
      const patch = (id: string, data: Partial<Transaction>) =>
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id && t.status === "pending" ? { ...t, ...data } : t)),
        }));
      return {
        transactions: seedTransactions,
        createTransaction: (packageId, method, total) => {
          const now = new Date();
          const stamp = now.toISOString().slice(2, 10).replaceAll("-", "");
          const trx: Transaction = {
            id: `LC-${stamp}-${String(now.getTime() % 10000).padStart(4, "0")}`,
            packageId,
            method,
            total,
            status: "pending",
            createdAt: now.toISOString(),
            expiresAt: new Date(now.getTime() + PAYMENT_WINDOW_MS).toISOString(),
          };
          set({ transactions: [trx, ...get().transactions] });
          return trx;
        },
        pay: (id) => patch(id, { status: "success", paidAt: new Date().toISOString() }),
        cancel: (id) => patch(id, { status: "canceled" }),
        reset: (seeded) => set({ transactions: seeded ? seedTransactions : [] }),
      };
    },
    { name: "loloscat-purchase", version: 1 },
  ),
);

export function effectiveStatus(t: Transaction, now = Date.now()): TransactionStatus {
  return t.status === "pending" && Date.parse(t.expiresAt) <= now ? "expired" : t.status;
}

export function activeSubscriptions(transactions: Transaction[], now = Date.now()) {
  return transactions.flatMap((t) => {
    const pkg = getPackage(t.packageId);
    if (!pkg || t.status !== "success" || !t.paidAt) return [];
    const start = Date.parse(t.paidAt);
    const end = start + pkg.durationDays * DAY_MS;
    return end > now ? [{ transaction: t, pkg, start, end, daysLeft: Math.ceil((end - now) / DAY_MS) }] : [];
  });
}

/** Paket hanya berlaku saat user login. */
export const hasPremium = (transactions: Transaction[], loggedIn: boolean) =>
  loggedIn && activeSubscriptions(transactions).length > 0;
