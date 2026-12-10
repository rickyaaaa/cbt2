export type Category = "TWK" | "TIU" | "TKP";

export const CATEGORIES: readonly Category[] = ["TWK", "TIU", "TKP"];

export const examConfig = {
  durationMinutes: 100,
  demoDurationMinutes: 5,
  correctPoint: 5,
  tkpMinPoint: 1,
  tkpMaxPoint: 5,
  totalQuestions: 110,
  maxScore: 550,
  categories: {
    TWK: { label: "Tes Wawasan Kebangsaan", count: 30, passing: 65, max: 150 },
    TIU: { label: "Tes Intelegensia Umum", count: 35, passing: 80, max: 175 },
    TKP: { label: "Tes Karakteristik Pribadi", count: 45, passing: 166, max: 225 },
  },
} as const satisfies {
  categories: Record<Category, { label: string; count: number; passing: number; max: number }>;
  [key: string]: unknown;
};
