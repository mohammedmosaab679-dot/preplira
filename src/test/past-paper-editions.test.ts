import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  PAST_PAPER_EDITION_SEED,
  createDatedPracticeExam,
  createPastPaperEdition,
  datedExamFromSeed,
} from "@/lib/dated-practice-exam";
import { DATED_PRACTICE_FORMS } from "@/lib/dated-practice-content";
import { PAST_PAPER_ITEMS } from "@/lib/past-paper-items";
import { gradeCreditExam } from "@/lib/exam-credits";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { prepareRealisticExam, type ExamState } from "@/lib/exam-engine";

/**
 * Past-paper practice, second editions (reports/SAT past sitting blueprints.md): one fixed form per
 * sitting, built on the v18 realism pass with original questions aimed at what was reported for
 * that sitting. First editions keep regenerating exactly so earlier attempts still grade.
 */
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const stages = [0, 1, 3, 4] as const;
const questions = (exam: ExamState) => stages.flatMap((stage) => exam.modules[stage]!);
const fingerprint = (exam: ExamState) =>
  createHash("sha256")
    .update(
      questions(exam)
        .map((q) => `${q.id}|${q.answer}|${q.prompt}`)
        .join("\n"),
    )
    .digest("hex")
    .slice(0, 24);
const mix = (qs: ExamQuestion[]) =>
  (["foundation", "standard", "advanced"] as const).map(
    (d) => qs.filter((q) => q.difficulty === d).length,
  );

// Recorded before the second editions were added.
const FIRST_EDITIONS: Record<string, [string, string]> = {
  "august-2025": ["701126cd4f43e138ed8f92a0", "8d9e3e9469eb0e56a612be89"],
  "november-2025": ["2bb4bf5944f9be9ce60d4c35", "50b4753698faf4ad4bf71a85"],
  "december-2025": ["b91031572700b2acf3e944b4", "129c719482077b9b4bc97f77"],
  "june-2026": ["7f9a2975dc3d9889f46720a7", "bf6e2da50556c097f3e412ae"],
  "october-2026": ["62584c915763f3cef612b36d", "1d28629538e4d687ba396449"],
  "november-2026": ["4b9eaddab165b239194df7fd", "7f6592ad357a7166f0635da7"],
};

// Each tuple is [foundation, standard, advanced], in RW1/RW2/Math1/Math2 order.
const EDITION_MIXES: Record<string, number[][]> = {
  "august-2025": [
    [3, 13, 11],
    [0, 6, 21],
    [3, 15, 4],
    [0, 10, 12],
  ],
  "november-2025": [
    [3, 13, 11],
    [0, 10, 17],
    [3, 13, 6],
    [0, 7, 15],
  ],
  "december-2025": [
    [3, 14, 10],
    [0, 12, 15],
    [2, 15, 5],
    [0, 5, 17],
  ],
  "june-2026": [
    [3, 13, 11],
    [0, 4, 23],
    [3, 14, 5],
    [0, 6, 16],
  ],
  "october-2026": [
    [3, 13, 11],
    [0, 5, 22],
    [1, 16, 5],
    [0, 19, 3],
  ],
  "november-2026": [
    [3, 13, 11],
    [0, 4, 23],
    [3, 14, 5],
    [0, 8, 14],
  ],
};

const SECOND_EDITIONS: Record<string, string> = {
  "august-2025": "483c0fcff6f29b56962318cd",
  "november-2025": "2387f9e5d731b66b753e5dc7",
  "december-2025": "a83a0bd7d5beadc85fc3ac64",
  "june-2026": "b59b25cbb75e26c6bd77bf78",
  "october-2026": "323a9863ea9e987b27584b3a",
  "november-2026": "5b44a472635f9ab4dbe85fa2",
};

describe("past-paper second editions", { timeout: 240000 }, () => {
  DATED_PRACTICE_FORMS.forEach((form, index) => {
    describe(form.date, () => {
      const built = createDatedPracticeExam(form.id, 0);
      const exam = prepareRealisticExam(built);
      const items = PAST_PAPER_ITEMS[form.id]!;

      it("keeps the first edition regenerating exactly", () => {
        const [varied, plain] = FIRST_EDITIONS[form.id]!;
        expect(fingerprint(datedExamFromSeed("full", 1_501_000_000 + index, true)!)).toBe(varied);
        expect(fingerprint(datedExamFromSeed("full", 1_501_000_000 + index, false)!)).toBe(plain);
      });

      it("is a fixed form that delivery leaves unchanged and its seed regenerates", () => {
        expect(exam.seed).toBe(PAST_PAPER_EDITION_SEED + index);
        expect(exam.datedForm).toBe(form.id);
        expect(fingerprint(exam)).toBe(fingerprint(built));
        expect(fingerprint(datedExamFromSeed("full", exam.seed)!)).toBe(fingerprint(exam));
        expect(fingerprint(createDatedPracticeExam(form.id, 987_654))).toBe(fingerprint(exam));
      });

      it("pins the complete second-edition content, choices, keys, explanations and labels", () => {
        const digest = createHash("sha256")
          .update(JSON.stringify(stages.map((stage) => exam.modules[stage])))
          .digest("hex")
          .slice(0, 24);
        expect(digest).toBe(SECOND_EDITIONS[form.id]);
      });

      it("includes every question written for the sitting", () => {
        const ids = new Set(questions(exam).map((q) => q.id));
        expect(items).toHaveLength(10);
        for (const item of items) expect(ids.has(item.id), item.id).toBe(true);
      });

      it("pins the reviewed difficulty mix and sitting's harder section", () => {
        expect(stages.map((stage) => mix(exam.modules[stage]!))).toEqual(EDITION_MIXES[form.id]);
        const hardShare = (stage: number) =>
          exam.modules[stage]!.filter((q) => q.difficulty === "advanced").length /
          exam.modules[stage]!.length;
        if (["november-2025", "december-2025"].includes(form.id))
          expect(hardShare(4)).toBeGreaterThan(hardShare(1));
        else expect(hardShare(1)).toBeGreaterThan(hardShare(4));
        expect(hardShare(1)).toBeGreaterThan(hardShare(0));
        if (form.id !== "october-2026") expect(hardShare(4)).toBeGreaterThan(hardShare(3));
      });

      it("puts the special sitting demands in their intended positions", () => {
        if (form.id === "october-2026") {
          expect(exam.modules[4]!.slice(0, 19).every((q) => q.difficulty === "standard")).toBe(
            true,
          );
          expect(exam.modules[4]!.slice(19).map((q) => q.difficulty)).toEqual([
            "advanced",
            "advanced",
            "advanced",
          ]);
        }
        if (form.id === "august-2025") {
          const closing = exam.modules[1]!.slice(21);
          expect(closing.filter((q) => q.difficulty === "advanced")).toHaveLength(4);
          expect(
            closing.filter((q) => q.id.endsWith("-pp2-demand") && q.difficulty === "advanced"),
          ).toHaveLength(4);
        }
        if (form.id === "june-2026") {
          expect(exam.modules[1]!.filter((q) => q.difficulty === "advanced")).toHaveLength(23);
          expect(exam.modules[4]!.filter((q) => q.difficulty === "advanced")).toHaveLength(16);
        }
      });

      it("has 98 distinct, explained questions with official passage lengths", () => {
        expect(stages.map((stage) => exam.modules[stage]!.length)).toEqual([27, 27, 22, 22]);
        expect(new Set(questions(exam).map((q) => q.id)).size).toBe(98);
        expect(
          new Set(questions(exam).map((q) => q.passage.trim() + "\0" + q.prompt.trim())).size,
        ).toBe(98);
        expect(questions(exam).every((q) => q.explanation.trim())).toBe(true);
        for (const q of [...exam.modules[0]!, ...exam.modules[1]!]) {
          expect(words(q.passage), q.id).toBeGreaterThanOrEqual(25);
          expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
        }
      });

      it("grades a perfect delivered attempt as fully correct", () => {
        const all = questions(exam);
        const grade = gradeCreditExam({
          mode: exam.mode!,
          seed: exam.seed,
          adaptive: exam.adaptive !== false,
          answers: Object.fromEntries(all.map((q) => [q.id, q.answer])),
          questionIds: all.map((q) => q.id),
        });
        expect(grade.correct).toBe(all.length);
      });
    });
  });

  it("writes every new question with four distinct choices or a typed answer", () => {
    for (const item of Object.values(PAST_PAPER_ITEMS).flat()) {
      if (item.input === "number") {
        expect(item.choices).toEqual([]);
        expect(isCorrect(item, item.answer), item.id).toBe(true);
      } else {
        expect(new Set(item.choices).size, item.id).toBe(4);
        expect(Number(item.answer)).toBeGreaterThanOrEqual(0);
        expect(Number(item.answer)).toBeLessThan(4);
      }
      if (item.underlinedText) expect(item.passage).toContain(item.underlinedText);
    }
  });

  it("builds every edition on its own", () => {
    for (const form of DATED_PRACTICE_FORMS)
      expect(() => createPastPaperEdition(form.id, 0)).not.toThrow();
  });
});
