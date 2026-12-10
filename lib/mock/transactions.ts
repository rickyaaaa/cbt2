import type { PaymentMethodId } from "./packages";

export type TransactionStatus = "pending" | "success" | "expired" | "canceled";

export interface Transaction {
  id: string;
  packageId: string;
  method: PaymentMethodId;
  total: number;
  status: TransactionStatus;
  createdAt: string;
  expiresAt: string;
  paidAt?: string;
}

export const seedTransactions: Transaction[] = [
  { id: "LC-261122-0417", packageId: "fokus", method: "bni", total: 189000, status: "expired", createdAt: "2026-11-22T13:10:00+07:00", expiresAt: "2026-11-23T13:10:00+07:00" },
  { id: "LC-261103-0286", packageId: "dasar", method: "gopay", total: 129000, status: "canceled", createdAt: "2026-11-03T20:42:00+07:00", expiresAt: "2026-11-04T20:42:00+07:00" },
];
