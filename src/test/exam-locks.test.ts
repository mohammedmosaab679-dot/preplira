import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { mathShapeKey } from "@/lib/math-shapes";
import { DIFFICULTY_LOCK, FROZEN_VERSIONS, VARIETY_LOCK } from "./exam-lock-limits";

/**
 * Guards the split described in AGENTS.md ("Who owns what"): difficulty work must not cost variety
 * and variety work must not cost difficulty. It always measures the version that new sittings use.
 * Limits live in exam-lock-limits.ts and change only with the owner's approval.
 */
type Modules = Record<number, ExamQuestion[]>;
type Version = Parameters<typeof prepareRealisticExam>[1];
function sit(start: ExamState, strong = true, version?: Version): Modules {
  let exam = version ? prepareRealisticExam(start, version) : prepareRealisticExam(start);
  const modules: Modules = {};
  while (exam.stage < 5) {
    modules[exam.stage] = exam.modules[exam.stage] ?? [];
    for (const q of modules[exam.stage]!) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return modules;
}
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const mean = (values: number[]) => values.reduce((s, v) => s + v, 0) / values.length;
const round = (n: number) => Math.round(n * 10) / 10;
const report: Record<string, unknown> = {};
const save = () => {
  if (process.env["LOCK_REPORT"])
    writeFileSync(process.env["LOCK_REPORT"], JSON.stringify(report, null, 1));
};

describe("Difficulty lock", { timeout: 900000 }, () => {
  const sittings = Array.from({ length: 12 }, (_, i) => i + 1).flatMap((n) => [
    sit(createFreeExam("full", n * 47, 0)),
    sit(createAdaptiveExam("full", n * 16, 0)),
    sit(createFreshExam(n * 16, 0)),
  ]);
  const all = (stage: number) => sittings.flatMap((m) => m[stage]!);
  const share = (stage: number, level: string) =>
    (100 * all(stage).filter((q) => q.difficulty === level).length) / all(stage).length;
  const measured: Record<keyof typeof DIFFICULTY_LOCK, number> = {
    englishModule1Advanced: share(0, "advanced"),
    englishModule2Advanced: share(1, "advanced"),
    mathModule1Advanced: share(3, "advanced"),
    mathModule2Advanced: share(4, "advanced"),
    englishModule1PassageWords: mean(all(0).map((q) => words(q.passage))),
    englishModule2PassageWords: mean(all(1).map((q) => words(q.passage))),
    englishModule2ChoiceWords: mean(all(1).flatMap((q) => q.choices.map(words))),
    englishModule2LongPassages: mean(
      sittings.map((m) => m[1]!.filter((q) => words(q.passage) >= 95).length),
    ),
    mathModule2PromptWords: mean(all(4).map((q) => words(q.prompt))),
    mathModule2Steps: mean(
      all(4).map((q) => (q.explanation.match(/[=⇒→]|so |then |gives/g) ?? []).length),
    ),
  };
  report["difficulty"] = Object.fromEntries(
    Object.entries(measured).map(([key, n]) => [key, Math.round(n * 100) / 100]),
  );
  save();
  it.each(Object.entries(DIFFICULTY_LOCK))("%s stays inside its range", (key, [low, high]) => {
    const value = measured[key as keyof typeof DIFFICULTY_LOCK];
    expect(value).toBeGreaterThanOrEqual(low);
    expect(value).toBeLessThanOrEqual(high);
  });
});

describe("Variety lock", { timeout: 900000 }, () => {
  // Several runs of consecutive tests, so tuning one starting point cannot hide repeats elsewhere.
  const runs = [
    (n: number) => createFreeExam("full", n, 0),
    (n: number) => createFreeExam("full", n + 200, 0),
    (n: number) => createFreeExam("full", n + 451, 0),
    (n: number) => createFreshExam(n, 0),
  ].map((make) => Array.from({ length: 12 }, (_, i) => sit(make(i + 1))));

  // What a student reads, with names and numbers masked, so a renamed copy still counts.
  const bag = (q: ExamQuestion) =>
    new Set(
      (q.section === "math" ? q.prompt : `${q.passage} ${q.prompt}`)
        .replace(/\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+/gu, " ")
        .toLowerCase()
        .replace(/[−-]?\d[\d,.]*/g, " # ")
        .replace(/[^\p{Ll}#\s]/gu, " ")
        .split(/\s+/)
        .filter((word) => word.length > 2 || word === "#"),
    );
  const alike = (a: Set<string>, b: Set<string>) => {
    if (Math.min(a.size, b.size) < 0.75 * Math.max(a.size, b.size)) return false;
    let shared = 0;
    for (const word of a) if (b.has(word)) shared++;
    return shared / (a.size + b.size - shared || 1) >= 0.75;
  };
  function seenBy(section: "rw" | "math") {
    const perRun = runs.map((run) => {
      const bags: Set<string>[] = [];
      const keys = new Set<string>();
      const structure: number[] = [];
      const exact: number[] = [];
      let within = 0;
      for (const m of run) {
        const qs = (section === "rw" ? [0, 1] : [3, 4]).flatMap((stage) => m[stage]!);
        const own = qs.map((q) => ({
          words: bag(q),
          key: section === "rw" ? q.passage + q.prompt : mathShapeKey(q),
          text: q.passage + q.prompt,
        }));
        const seen = own.filter(
          (q) => keys.has(q.key) || bags.some((other) => alike(q.words, other)),
        ).length;
        structure.push((100 * seen) / own.length);
        exact.push((100 * own.filter((q) => keys.has(q.text)).length) / own.length);
        own.forEach((q, i) => {
          if (own.slice(0, i).some((other) => alike(q.words, other.words))) within++;
        });
        for (const q of own) {
          keys.add(q.key);
          keys.add(q.text);
          bags.push(q.words);
        }
      }
      return { structure, exact, within };
    });
    const at = (test: number) => round(mean(perRun.map((run) => run.structure[test - 1]!)));
    return {
      test2: at(2),
      test4: at(4),
      test6: at(6),
      test12: at(12),
      exactTest6: round(mean(perRun.map((run) => run.exact[5]!))),
      withinOneTest: perRun.reduce((sum, run) => sum + run.within, 0),
      distinct: round(
        mean(
          runs.map((run) => {
            const texts = run.flatMap((m) =>
              (section === "rw" ? [0, 1] : [3, 4]).flatMap((stage) =>
                m[stage]!.map((q) => (section === "rw" ? q.passage + q.prompt : mathShapeKey(q))),
              ),
            );
            return new Set(texts).size;
          }),
        ),
      ),
    };
  }
  const measured = { english: seenBy("rw"), math: seenBy("math") };
  report["variety"] = measured;
  save();
  for (const section of ["english", "math"] as const) {
    it(`${section} repeats stay under their limits`, () => {
      const limits = VARIETY_LOCK[section];
      const value = measured[section];
      for (const key of ["test2", "test4", "test6", "test12", "exactTest6"] as const)
        expect(value[key], `${section} ${key}`).toBeLessThanOrEqual(limits[key]);
      expect(value.withinOneTest, `${section} repeats inside one test`).toBeLessThanOrEqual(
        limits.withinOneTest,
      );
      expect(value.distinct, `${section} different questions in 12 tests`).toBeGreaterThanOrEqual(
        limits.distinct,
      );
    });
  }
});

describe("Frozen versions", { timeout: 900000 }, () => {
  it.each(Object.entries(FROZEN_VERSIONS))(
    "v%s sittings regenerate exactly as students saw them",
    (version, digest) => {
      const hash = createHash("sha256");
      for (const n of [3, 58, 127])
        for (const make of [
          () => createFreeExam("full", n, 0),
          () => createAdaptiveExam("full", n, 0),
          () => createFreshExam(n, 0),
        ])
          for (const strong of [true, false])
            for (const q of Object.values(sit(make(), strong, Number(version) as Version)).flat())
              hash.update(JSON.stringify([q.id, q.passage, q.prompt, q.choices, q.answer]));
      const found = hash.digest("hex").slice(0, 24);
      report[`v${version}`] = found;
      save();
      expect(found).toBe(digest);
    },
  );
});
