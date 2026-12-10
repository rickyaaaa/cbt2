import assert from "node:assert/strict";
import { createSeedAttempts } from "@/lib/mock/attempts";
import { getExamQuestions } from "@/lib/mock/questions";
import { participants } from "@/lib/mock/users";
import { getRanking } from "@/lib/ranking";
import { calculateScore } from "@/lib/scoring";

assert.equal(new Set(participants.map(([n]) => n)).size, 50);
for (const a of createSeedAttempts()) {
  const score = calculateScore(getExamQuestions(a.tryoutId), a.answers);
  const rows = getRanking(a.tryoutId, { name: "User", city: "", score });
  assert.equal(rows.length, 51);
  console.log(a.id, a.tryoutId, score, `#${rows.findIndex((r) => r.isUser) + 1}`, `puncak ${rows[0].total}, lulus ${rows.filter((r) => r.passed).length}`);
}
