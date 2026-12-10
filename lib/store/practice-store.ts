"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Category } from "@/config/exam";

export interface PracticeResult {
  id: string;
  category: Category;
  subtopic: string;
  score: number;
  maxScore: number;
  finishedAt: number;
}

interface PracticeState {
  results: PracticeResult[];
  /** id soal drilling yang sudah dikerjakan. */
  drilled: string[];
  readModules: string[];
  joinedClasses: { id: string; title: string; joinedAt: number }[];
  toeflRegistered: boolean;
  addResult: (result: Omit<PracticeResult, "id" | "finishedAt">) => void;
  markDrilled: (questionId: string) => void;
  toggleModule: (id: string) => void;
  joinClass: (id: string, title: string) => void;
  registerToefl: () => void;
  reset: () => void;
}

const initial = { results: [], drilled: [], readModules: [], joinedClasses: [], toeflRegistered: false };

export const usePracticeStore = create<PracticeState>()(
  persist(
    (set) => ({
      ...initial,
      addResult: (result) =>
        set((s) => {
          const finishedAt = Date.now();
          return { results: [{ ...result, id: String(finishedAt), finishedAt }, ...s.results].slice(0, 50) };
        }),
      markDrilled: (id) => set((s) => (s.drilled.includes(id) ? s : { drilled: [...s.drilled, id] })),
      toggleModule: (id) =>
        set((s) => ({
          readModules: s.readModules.includes(id) ? s.readModules.filter((m) => m !== id) : [...s.readModules, id],
        })),
      joinClass: (id, title) =>
        set((s) => ({
          joinedClasses: [{ id, title, joinedAt: Date.now() }, ...s.joinedClasses.filter((c) => c.id !== id)],
        })),
      registerToefl: () => set({ toeflRegistered: true }),
      reset: () => set(initial),
    }),
    { name: "loloscat-practice", version: 1 },
  ),
);
