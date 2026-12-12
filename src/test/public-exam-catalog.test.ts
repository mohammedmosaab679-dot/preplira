import { expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  createAdaptiveExam,
  createAdaptiveSectionExam,
  prepareRealisticExam,
  examQuestions,
  FREE_FULL_TESTS,
  FREE_ENGLISH_TESTS,
  FREE_MATH_TESTS,
} from "@/lib/exam-engine";
import { practicePromptKey } from "@/lib/practice-variety";
it("checks every public free and adaptive form, including both adaptive routes", () => {
  let sessions = 0,
    questions = 0,
    maxId = 0;
  const failures: string[] = [];
  function check(initial: ReturnType<typeof createFreeExam>, strong: boolean, label: string) {
    let e = prepareRealisticExam(initial);
    while (e.stage < 5) {
      if (strong) for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
      e = advanceExam(e, 0);
    }
    const qs = examQuestions(e);
    const expected = e.mode === "full" ? 98 : e.mode === "math" ? 44 : 54;
    if (qs.length !== expected || new Set(qs.map(practicePromptKey)).size !== expected)
      failures.push(label + " count/duplicate");
    if (
      e.mode !== "rw" &&
      qs.filter((q) => q.section === "math" && q.input === "number").length !== 11
    )
      failures.push(label + " typed-answer count");
    for (const q of qs) {
      maxId = Math.max(maxId, q.id.length);
      if (
        q.input === "choice" &&
        (q.choices.length !== 4 ||
          new Set(q.choices.map((c) => c.trim())).size !== 4 ||
          !q.choices[Number(q.answer)])
      )
        failures.push(label + " choices " + q.id);
    }
    sessions++;
    questions += qs.length;
  }
  for (const [mode, count] of [
    ["full", FREE_FULL_TESTS],
    ["rw", FREE_ENGLISH_TESTS],
    ["math", FREE_MATH_TESTS],
  ] as const)
    for (let i = 1; i <= count; i++)
      check(createFreeExam(mode, i, 0), true, "free " + mode + " " + i);
  for (let i = 1; i <= 200; i++) check(createFreshExam(i, 0), true, "new " + i);
  for (const mode of ["full", "rw", "math"] as const)
    for (let i = 1; i <= (mode === "full" ? 200 : 100); i++)
      for (const strong of [false, true])
        check(
          mode === "full" ? createAdaptiveExam(mode, i, 0) : createAdaptiveSectionExam(mode, i, 0),
          strong,
          "adaptive " + mode + " " + i + " " + strong,
        );
  writeFileSync(
    process.env["TEMP"] + "/preplira-public-catalog.json",
    JSON.stringify({ sessions, questions, maxId, failures: failures.slice(0, 30) }, null, 2),
  );
  expect(failures).toEqual([]);
  expect(maxId).toBeLessThanOrEqual(256);
}, 1_200_000);
