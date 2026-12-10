import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import { createRandom } from "@/lib/random";
import { participants } from "@/lib/mock/users";
import type { Score } from "@/lib/scoring";

export interface RankingRow {
  name: string;
  city: string;
  total: number;
  byCategory: Record<Category, number>;
  passed: boolean;
  isUser: boolean;
}

/** Nilai seri diurutkan dari TKP, lalu TIU, lalu TWK. */
function compare(a: RankingRow, b: RankingRow) {
  return (
    b.total - a.total ||
    b.byCategory.TKP - a.byCategory.TKP ||
    b.byCategory.TIU - a.byCategory.TIU ||
    b.byCategory.TWK - a.byCategory.TWK ||
    Number(b.isUser) - Number(a.isUser)
  );
}

export function getRanking(tryoutId: string, user?: { name: string; city: string; score: Score }): RankingRow[] {
  const random = createRandom(`ranking-${tryoutId}`);
  const rows = participants.map(([name, city]): RankingRow => {
    const ability = 0.38 + random() * 0.5;
    const near = (max: number, step: number) =>
      Math.round((max * Math.min(0.97, ability + (random() - 0.5) * 0.16)) / step) * step;
    const byCategory = {
      TWK: near(examConfig.categories.TWK.max, examConfig.correctPoint),
      TIU: near(examConfig.categories.TIU.max, examConfig.correctPoint),
      // Skor TKP hampir tidak pernah rendah karena tiap pilihan tetap bernilai.
      TKP: Math.round(examConfig.categories.TKP.max * (0.5 + ability * 0.48)),
    };
    return {
      name,
      city,
      byCategory,
      total: byCategory.TWK + byCategory.TIU + byCategory.TKP,
      passed: CATEGORIES.every((c) => byCategory[c] >= examConfig.categories[c].passing),
      isUser: false,
    };
  });
  if (user) rows.push({ name: user.name, city: user.city, ...user.score, isUser: true });
  return rows.sort(compare);
}
