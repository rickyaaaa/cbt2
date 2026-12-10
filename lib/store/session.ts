"use client";

import { useAppStore, type DemoUser } from "./app-store";
import { useAttemptStore } from "./attempt-store";
import { usePracticeStore } from "./practice-store";
import { usePurchaseStore } from "./purchase-store";

/** Akun baru dari onboarding: mulai tanpa riwayat, jadi empty state ikut terlihat. */
export function startNewAccount(data: Partial<DemoUser>) {
  useAttemptStore.getState().reset(false);
  usePurchaseStore.getState().reset(false);
  usePracticeStore.getState().reset();
  useAppStore.getState().login(data);
}

/** Masuk sebagai user demo. Riwayat contoh diisi kalau datanya masih kosong. */
export function signInDemo(data?: Partial<DemoUser>) {
  if (useAttemptStore.getState().attempts.length === 0 && usePurchaseStore.getState().transactions.length === 0) {
    resetDemoData();
  }
  useAppStore.getState().login(data);
}

/** Kembalikan riwayat ujian dan transaksi ke kondisi awal demo. */
export function resetDemoData() {
  useAttemptStore.getState().reset(true);
  usePurchaseStore.getState().reset(true);
  usePracticeStore.getState().reset();
}
