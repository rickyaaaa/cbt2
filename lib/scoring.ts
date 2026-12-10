import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import type { Question } from "@/lib/mock/questions";

/** id soal ke indeks opsi yang dipilih. */
export type Answers = Record<string, number>;

export interface Score {
  total: number;
  byCategory: Record<Category, number>;
  passed: boolean;
}

export function calculateScore(questions: Question[], answers: Answers): Score {
  const byCategory: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
  for (const q of questions) byCategory[q.category] += q.options[answers[q.id]]?.points ?? 0;
  return {
    byCategory,
    total: CATEGORIES.reduce((sum, c) => sum + byCategory[c], 0),
    passed: CATEGORIES.every((c) => byCategory[c] >= examConfig.categories[c].passing),
  };
}
