"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { examConfig } from "@/config/exam";
import { createSeedAttempts, USER_ATTEMPT_IDS, type Attempt } from "@/lib/mock/attempts";

interface AttemptState {
  /** Terbaru di depan. */
  attempts: Attempt[];
  /** Melanjutkan percobaan yang belum selesai, atau membuat yang baru. */
  start: (tryoutId: string, demo: boolean) => string;
  answer: (id: string, questionId: string, option: number) => void;
  toggleFlag: (id: string, questionId: string) => void;
  goTo: (id: string, index: number) => void;
  submit: (id: string) => void;
  reset: (seeded: boolean) => void;
}

export const attemptEnd = (a: Attempt) => a.startedAt + a.durationMs;

export const useAttemptStore = create<AttemptState>()(
  persist(
    (set, get) => {
      const update = (id: string, change: (a: Attempt) => Partial<Attempt>) =>
        set((s) => ({
          attempts: s.attempts.map((a) => (a.id === id && a.submittedAt === null ? { ...a, ...change(a) } : a)),
        }));

      return {
        attempts: createSeedAttempts(),
        start: (tryoutId, demo) => {
          const { attempts } = get();
          const open = attempts.find((a) => a.tryoutId === tryoutId && a.submittedAt === null);
          if (open) return open.id;

          const used = new Set(attempts.map((a) => a.id));
          // Semua slot terpakai: pakai ulang slot milik percobaan user yang paling lama.
          const id =
            USER_ATTEMPT_IDS.find((slot) => !used.has(slot)) ??
            attempts.findLast((a) => USER_ATTEMPT_IDS.includes(a.id))!.id;
          const minutes = demo ? examConfig.demoDurationMinutes : examConfig.durationMinutes;
          const attempt: Attempt = {
            id,
            tryoutId,
            startedAt: Date.now(),
            durationMs: minutes * 60_000,
            submittedAt: null,
            current: 0,
            answers: {},
            flagged: [],
          };
          set({ attempts: [attempt, ...attempts.filter((a) => a.id !== id)] });
          return id;
        },
        answer: (id, questionId, option) =>
          update(id, (a) => ({ answers: { ...a.answers, [questionId]: option } })),
        toggleFlag: (id, questionId) =>
          update(id, (a) => ({
            flagged: a.flagged.includes(questionId)
              ? a.flagged.filter((q) => q !== questionId)
              : [...a.flagged, questionId],
          })),
        goTo: (id, current) => update(id, () => ({ current })),
        submit: (id) => update(id, (a) => ({ submittedAt: Math.min(Date.now(), attemptEnd(a)) })),
        reset: (seeded) => set({ attempts: seeded ? createSeedAttempts() : [] }),
      };
    },
    { name: "loloscat-attempts", version: 1 },
  ),
);
