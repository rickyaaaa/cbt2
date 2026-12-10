"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { APP_STORAGE_KEY } from "./storage-key";

export type ThemeName = "classic" | "modern";
export type TargetProgram = "CPNS" | "PPPK" | "BUMN" | "Kedinasan";

export interface DemoUser {
  name: string;
  email: string;
  city: string;
  target: TargetProgram;
  agency: string;
  examDate: string;
}



export const defaultUser: DemoUser = {
  name: "Nadia Prameswari",
  email: "nadia@contoh.id",
  city: "Yogyakarta",
  target: "CPNS",
  agency: "Kementerian Keuangan",
  examDate: "2027-03-15",
};

interface AppState {
  user: DemoUser | null;
  theme: ThemeName;
  login: (data?: Partial<DemoUser>) => void;
  updateUser: (data: Partial<DemoUser>) => void;
  logout: () => void;
  setTheme: (theme: ThemeName) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      theme: "classic",
      login: (data) => set({ user: { ...defaultUser, ...data } }),
      updateUser: (data) => set((s) => (s.user ? { user: { ...s.user, ...data } } : s)),
      logout: () => set({ user: null }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: APP_STORAGE_KEY, version: 1 },
  ),
);

/** False saat render pertama, supaya HTML statis dan localStorage tidak bentrok. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
