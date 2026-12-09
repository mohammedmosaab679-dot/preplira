import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { advanceExam, createFreshExam, prepareRealisticExam } from "@/lib/exam-engine";
import { mathCatalogV22 } from "@/lib/exam-realism-v2";
import { V22_MATH_HARD_R5 } from "@/lib/v22-math-hard-r5";
import { V22_MATH_FEATURED, V22_MATH_HOMES } from "@/lib/v22-math-homes";

function hardSitting(n: number) {
  let exam = prepareRealisticExam(createFreshExam(n, 0), 22);
  const math: ExamQuestion[][] = [];
  for (let g = 0; exam.stage < 5 && g < 10; g++) {
    const m = exam.modules[exam.stage] ?? [];
    if (exam.stage >= 3) math.push(m);
    for (const q of m) exam.answers[q.id] = q.answer;
    exam = advanceExam(exam, 0);
  }
  return math;
}
const HOMED = V22_MATH_HARD_R5.filter((f) => f.id !== "v22-circle-general-form-area");
const familyOf = (q: ExamQuestion) =>
  /satfam~([^~]+)~/.exec(q.id)?.[1] ?? q.id.split("-pick-").at(-1)!;

describe("v22 round 6 Math cycle homes", () => {
  it("names catalog families at places 1-12, one round-5 family per domain and place", () => {
    const catalog = new Map(
      mathCatalogV22()
        .flat()
        .map((s) => [s.key, s]),
    );
    for (const [key, home] of V22_MATH_HOMES) {
      expect(catalog.has(key), key).toBe(true);
      expect(home >= 1 && home <= 12, key).toBe(true);
    }
    // circle-general is delivered as standard on Module 2, so it is not ranked first.
    expect([...V22_MATH_FEATURED].sort()).toEqual(HOMED.map((f) => f.id).sort());
    const places = HOMED.map((f) => `${f.domain}@${V22_MATH_HOMES.get(f.id)}`);
    expect(new Set(places).size).toBe(places.length);
  });

  it("puts seven round-5 families into hard Module 2 and keeps homed families out of the repeat window", () => {
    // Two twelve-test cycles of the hard route (measured over 60: 5 each, circle-tangent 4).
    const sittings = Array.from({ length: 24 }, (_, i) => hardSitting(i + 1));
    for (const s of sittings) for (const m of s) expect(m).toHaveLength(22);
    const seen = new Map<string, number[]>();
    sittings.forEach((s, i) => {
      for (const q of s.flat()) {
        const key = familyOf(q);
        if (V22_MATH_HOMES.has(key)) seen.set(key, [...(seen.get(key) ?? []), i]);
      }
    });
    for (const f of HOMED) {
      const at = seen.get(f.id) ?? [];
      expect(at.length, f.id).toBeGreaterThanOrEqual(1);
      // Round-5 families stay on hard Module 2.
      for (const i of at) expect(sittings[i]![1]!.some((q) => familyOf(q) === f.id)).toBe(true);
    }
    for (const [key, at] of seen)
      for (let j = 1; j < at.length; j++)
        expect(at[j]! - at[j - 1]!, key).toBeGreaterThanOrEqual(12);
  }, 900000);
});
