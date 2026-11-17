import { ALL_EXAM_QUESTIONS, selectModule, type ExamQuestion } from "./exam-bank";
import type { ArenaMode } from "./competitive";
export function createArenaPaper(mode: ArenaMode, seed: number): ExamQuestion[] {
  if (mode === "rain") {
    // Stable Fisher-Yates shuffle: both players receive exactly the same ordered pool.
    const items = [...ALL_EXAM_QUESTIONS];
    let state = seed >>> 0;
    for (let i = items.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const j = state % (i + 1);
      [items[i], items[j]] = [items[j]!, items[i]!];
    }
    return items;
  }
  const r1 = selectModule("rw", 1, seed, []),
    r2 = selectModule(
      "rw",
      2,
      seed + 21,
      r1.map((question) => question.id),
      "hard",
    );
  const m1 = selectModule("math", 1, seed + 321, []),
    m2 = selectModule(
      "math",
      2,
      seed + 543,
      m1.map((question) => question.id),
      "hard",
    );
  return [...r1, ...r2, ...m1, ...m2];
}
