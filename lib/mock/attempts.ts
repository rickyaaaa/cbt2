import { examConfig, type Category } from "@/config/exam";
import { createRandom } from "@/lib/random";
import type { Answers } from "@/lib/scoring";
import { getExamQuestions } from "./questions";

export interface Attempt {
  id: string;
  tryoutId: string;
  startedAt: number;
  durationMs: number;
  submittedAt: number | null;
  current: number;
  answers: Answers;
  flagged: string[];
}

/**
 * Static export perlu tahu semua URL hasil saat build, jadi id percobaan diambil
 * dari daftar tetap: h1-h5 riwayat contoh, s1-s30 percobaan user.
 */
export const SEED_ATTEMPT_IDS = ["h1", "h2", "h3", "h4", "h5"] as const;
export const USER_ATTEMPT_IDS = Array.from({ length: 30 }, (_, i) => `s${i + 1}`);
export const allAttemptIds = [...SEED_ATTEMPT_IDS, ...USER_ATTEMPT_IDS];

interface Plan {
  id: (typeof SEED_ATTEMPT_IDS)[number];
  tryoutId: string;
  date: string;
  minutes: number;
  /** Peluang memilih jawaban terbaik per kategori. */
  accuracy: Record<Category, number>;
}

const plans: Plan[] = [
  { id: "h1", tryoutId: "skd-2025-1", date: "2026-10-18T19:05:00+07:00", minutes: 98, accuracy: { TWK: 0.36, TIU: 0.32, TKP: 0.35 } },
  { id: "h2", tryoutId: "pppk-teknis", date: "2026-11-01T09:12:00+07:00", minutes: 96, accuracy: { TWK: 0.44, TIU: 0.4, TKP: 0.45 } },
  { id: "h3", tryoutId: "skd-2026-1", date: "2026-11-15T19:30:00+07:00", minutes: 93, accuracy: { TWK: 0.55, TIU: 0.5, TKP: 0.55 } },
  { id: "h4", tryoutId: "skd-2025-1", date: "2026-11-29T08:40:00+07:00", minutes: 91, accuracy: { TWK: 0.66, TIU: 0.62, TKP: 0.65 } },
  { id: "h5", tryoutId: "skd-2026-1", date: "2026-12-06T19:15:00+07:00", minutes: 88, accuracy: { TWK: 0.76, TIU: 0.74, TKP: 0.75 } },
];

export function createSeedAttempts(): Attempt[] {
  return plans
    .map((plan): Attempt => {
      const random = createRandom(`attempt-${plan.id}`);
      const answers: Answers = {};
      const flagged: string[] = [];
      for (const q of getExamQuestions(plan.tryoutId)) {
        const roll = random();
        const alternative = Math.floor(random() * 4);
        const extra = random();
        if (extra > 0.97) continue; // sengaja dikosongkan
        answers[q.id] = roll < plan.accuracy[q.category] ? q.answer : (q.answer + 1 + alternative) % 5;
        if (extra < 0.08) flagged.push(q.id);
      }
      const startedAt = Date.parse(plan.date);
      return {
        id: plan.id,
        tryoutId: plan.tryoutId,
        startedAt,
        durationMs: examConfig.durationMinutes * 60_000,
        submittedAt: startedAt + plan.minutes * 60_000,
        current: 0,
        answers,
        flagged,
      };
    })
    .reverse();
}

