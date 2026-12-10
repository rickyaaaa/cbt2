import assert from "node:assert/strict";
import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import { getExamQuestions, questions } from "@/lib/mock/questions";
import { manualQuestions } from "@/lib/mock/questions-manual";
import { tryouts } from "@/lib/mock/tryouts";
import { calculateScore } from "@/lib/scoring";

// Struktur bank soal
assert.equal(questions.length, examConfig.totalQuestions);
assert.ok(manualQuestions.length >= 30);
assert.equal(new Set(questions.map((q) => q.text)).size, questions.length, "teks soal ganda");
for (const c of CATEGORIES) {
  assert.equal(questions.filter((q) => q.category === c).length, examConfig.categories[c].count);
}
for (const q of questions) {
  assert.equal(new Set(q.options.map((o) => o.text)).size, 5, `opsi ganda: ${q.id}`);
  assert.equal(q.options.filter((o) => o.points === 5).length, 1, q.id);
  assert.doesNotMatch(q.options.map((o) => o.text).join(" | "), /NaN|undefined/, q.id);
}
for (const t of tryouts) {
  assert.equal(new Set(getExamQuestions(t.id).map((q) => q.id)).size, examConfig.totalQuestions, t.id);
}

// Skor
const answerFirst = (n: Record<Category, number>) =>
  Object.fromEntries(
    CATEGORIES.flatMap((c) => questions.filter((q) => q.category === c).slice(0, n[c]).map((q) => [q.id, q.answer])),
  );
assert.deepEqual(calculateScore(questions, answerFirst({ TWK: 30, TIU: 35, TKP: 45 })), {
  total: examConfig.maxScore,
  byCategory: { TWK: 150, TIU: 175, TKP: 225 },
  passed: true,
});
assert.equal(calculateScore(questions, {}).total, 0);
assert.equal(calculateScore(questions, answerFirst({ TWK: 13, TIU: 16, TKP: 34 })).passed, true, "65/80/170 lulus");
assert.equal(calculateScore(questions, answerFirst({ TWK: 12, TIU: 35, TKP: 45 })).passed, false, "TWK 60 tidak lulus");

console.log(`OK: ${questions.length} soal, ${manualQuestions.length} ditulis manual`);
if (process.argv.includes("--list")) {
  for (const q of questions) console.log(`${q.id} | ${q.text} => ${q.options[q.answer].text}`);
}
