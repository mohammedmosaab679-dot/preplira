import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { advanceExam, createAdaptiveExam, createFreeExam, createFreshExam, prepareRealisticExam, type ExamState } from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { mathShapeKey } from "@/lib/math-shapes";
import { mathDomain } from "@/lib/realism-audit";
import { mathConceptV21, mathWordingV21, MATH_CONCEPTS_V21 } from "@/lib/v21-math";
import { mathWordingV20 } from "@/lib/v20-wording";
import { FROZEN_VERSIONS } from "./exam-lock-limits";
import { mathCatalogV20, mathCatalogV21 } from "@/lib/exam-realism-v2";

function sit(start: ExamState, version: 20 | 21, strong = true) {
  let exam = prepareRealisticExam(start, version);
  const modules: ExamState["modules"] = {};
  while (exam.stage < 5) {
    modules[exam.stage] = exam.modules[exam.stage] ?? [];
    for (const q of modules[exam.stage]!) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return { exam, modules };
}

describe("v21 Math concept spread", { timeout: 900000 }, () => {
  it("retains every v20 family in its original domain", () => {
    expect(mathCatalogV21().map(domain => domain.map(shape => shape.key)))
      .toEqual(mathCatalogV20().map(domain => domain.map(shape => shape.key)));
  });
  it("keeps English, domain counts and every difficulty budget on both actual routes", () => {
    for (let n = 1; n <= 40; n++) for (const strong of [true, false]) {
      const make = () => strong ? createFreshExam(n, 0) : createAdaptiveExam("full", n, 0);
      const before = sit(make(), 20, strong).modules;
      const after = sit(make(), 21, strong).modules;
      for (const stage of [0, 1]) expect(after[stage]!.map(q => ({ ...q, id: q.id.replace("realism-v21-", "realism-v20-") }))).toEqual(before[stage]);
      for (const stage of [3, 4]) {
        expect(after[stage]).toHaveLength(22);
        for (const level of ["foundation", "standard", "advanced"])
          expect(after[stage]!.filter(q => q.difficulty === level)).toHaveLength(before[stage]!.filter(q => q.difficulty === level).length);
        expect([0, 1, 2, 3].map(d => after[stage]!.filter(q => mathDomain(q) === d).length))
          .toEqual(stage === 3 ? [8, 7, 4, 3] : [7, 8, 3, 4]);
        for (const q of after[stage]!) if (q.input === "choice") expect(new Set(q.choices).size).toBe(4);
      }
      const concepts = [3, 4].flatMap(stage => after[stage]!.map(q => mathConceptV21(mathShapeKey(q))));
      expect(new Set(concepts).size).toBe(44);
    }
  });

  it("keeps short function definitions inline and long equations displayed", () => {
    const q = sit(createFreshExam(1, 0), 20).modules[3]![0]!;
    const word = (prompt: string) => mathWordingV21(mathWordingV20({ ...q, prompt })).prompt;
    expect(word("The function f is defined by f(x) = x + 4. What is f(3)?"))
      .toBe("The function f is defined by f(x) = x + 4. What is f(3)?");
    expect(word("The functions f and g are defined by f(x) = x + 4 and g(x) = 4x². What is g(f(3))?"))
      .not.toContain("\n");
    expect(word("The function f is defined by f(x) = (x² − 25)/(x − 5). What is f(3)?"))
      .toContain("\n");
    expect(Object.keys(MATH_CONCEPTS_V21).length).toBeGreaterThan(60);
  });

  it("regenerates deterministic v21 forms for server credit grading", () => {
    for (const strong of [true, false]) {
      const start = () => createAdaptiveExam("full", 3, 0);
      const { exam, modules } = sit(start(), 21, strong);
      expect(sit(start(), 21, strong).modules).toEqual(modules);
      const qs = Object.values(modules).flat();
      expect(gradeCreditExam({ mode: "full", seed: exam.seed, adaptive: true,
        answers: exam.answers, questionIds: qs.map(q => q.id) }).points).toBe(strong ? 75 : 0);
    }
  });

  it("records the new fingerprint using exactly the released-version lock fixtures", () => {
    const hash = createHash("sha256");
    for (const n of [3, 58, 127]) for (const make of [
      () => createFreeExam("full", n, 0), () => createAdaptiveExam("full", n, 0), () => createFreshExam(n, 0),
    ]) for (const strong of [true, false])
      for (const q of Object.values(sit(make(), 21, strong).modules).flat())
        hash.update(JSON.stringify([q.id, q.passage, q.prompt, q.choices, q.answer]));
    const digest = hash.digest("hex").slice(0, 24);
    expect(digest).toBe(FROZEN_VERSIONS["21"]);
    mkdirSync("reports", { recursive: true });
    writeFileSync("reports/v21-fingerprint.txt", digest);
  });
});
