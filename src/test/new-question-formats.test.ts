import { expect, it } from "vitest";
import {
  createAdaptiveSectionExam,
  createFreeExam,
  advanceExam,
  examQuestions,
  markForSolidGeometry,
} from "@/lib/exam-engine";
import { PACK_GEOMETRY_QUESTIONS, isPackGeometryQuestion } from "@/lib/geometry-practice-questions";
import { gradeCreditExam } from "@/lib/exam-credits";
import { FOCUSED_ENGLISH_QUESTIONS, isLongBankPassage } from "@/lib/focused-english-questions";
import { SOLID_GEOMETRY_QUESTIONS, isSolidGeometryQuestion } from "@/lib/solid-geometry-questions";
import { subjectPracticeBank } from "@/lib/practice-bank";

it("adds original English questions covering all three requested formats", () => {
  expect(FOCUSED_ENGLISH_QUESTIONS.filter(isLongBankPassage)).toHaveLength(6);
  expect(FOCUSED_ENGLISH_QUESTIONS.filter((q) => q.skill === "Modifiers")).toHaveLength(7);
  const underlined = FOCUSED_ENGLISH_QUESTIONS.filter((q) => q.underlinedText);
  expect(underlined).toHaveLength(5);
  expect(underlined.filter((q) => q.skill === "Inferences")).toHaveLength(3);
  for (const q of underlined) expect(q.passage).toContain(q.underlinedText!);
  expect(subjectPracticeBank("rw").questions).toEqual(
    expect.arrayContaining(FOCUSED_ENGLISH_QUESTIONS),
  );
});

it("checks the illustrated solid geometry answers independently", () => {
  const expected = [
    Math.round((90 * 12 * 15) / 6 / 28.875) / 10,
    (120 * 90 * 80) / 6000,
    (4 * 57.75 * 6) / (6 * 11),
    (8 * 15 * 12 * 2.5) / 6000,
    (Math.sqrt(13 ** 2 - 12 ** 2) * 12 * 18) / 6,
    (5 + Math.sqrt(25 + 4 * 84)) / 2,
    6 * 288,
    450 * (1 - (6 / 15) ** 3),
    (7 * 24 * Math.sqrt(25 ** 2 - 24 ** 2)) / 6,
    (5 * 7 * 9 * 6) / (9 * 14),
    (3 * 4 + 3 * 12 + 4 * 12) / 2,
    96 * 2 ** 2 * 1.25,
  ];
  expect(subjectPracticeBank("math").questions).toEqual(
    expect.arrayContaining(SOLID_GEOMETRY_QUESTIONS),
  );
  expect(
    SOLID_GEOMETRY_QUESTIONS.map((q) =>
      Number(q.input === "choice" ? q.choices[Number(q.answer)] : q.answer),
    ),
  ).toEqual(expected);
});

it("rotates solids into standard and hard adaptive Module 2 and verifies credit grading", () => {
  for (const make of [
    (paper: number) => createFreeExam("math", paper, 0),
    (paper: number) => createFreeExam("math", 150 + paper, 0),
    (paper: number) => createFreeExam("full", paper, 0),
    (paper: number) => createAdaptiveSectionExam("math", paper, 0),
  ]) {
    let replaced = 0;
    let newQuestions = 0;
    for (let paper = 1; paper <= 20; paper++) {
      let original = make(paper);
      let updated = markForSolidGeometry(make(paper));
      while (updated.stage < 5) {
        for (const q of updated.modules[updated.stage] ?? []) updated.answers[q.id] = q.answer;
        for (const q of original.modules[original.stage] ?? []) original.answers[q.id] = q.answer;
        updated = advanceExam(updated, 0);
        original = advanceExam(original, 0);
      }
      const qs = examQuestions(updated);
      const found = qs.filter((q) => isSolidGeometryQuestion(q.id) || isPackGeometryQuestion(q.id));
      expect(found.length).toBeLessThanOrEqual(1);
      expect(examQuestions(original).some((q) => isSolidGeometryQuestion(q.id))).toBe(false);
      expect(qs).toHaveLength(examQuestions(original).length);
      if (!found.length) continue;
      expect(updated.modules[4]).toContain(found[0]);
      replaced++;
      if (isPackGeometryQuestion(found[0]!.id)) newQuestions++;
      const scored = gradeCreditExam({
        mode: updated.mode!,
        seed: updated.seed,
        adaptive: Boolean(updated.adaptive),
        answers: updated.answers,
        questionIds: qs.map((q) => q.id),
      });
      expect(scored.correct).toBe(qs.length);

      if (updated.adaptive) {
        const easier = advanceExam(markForSolidGeometry(make(paper)), 0);
        expect(examQuestions(easier).some((q) => isSolidGeometryQuestion(q.id))).toBe(false);
      }
    }
    expect(replaced).toBeGreaterThan(0);
    expect(newQuestions).toBeGreaterThan(0);
  }
});

it("checks the 24 PDF-inspired questions and serves them through the Math bank", () => {
  const answers = [
    (84 * (240 - 120)) / 360,
    (5 * 180) / 12 - 20,
    4 + (8 * 6) / 8,
    2 * (17 - Math.sqrt(17 ** 2 - 8 ** 2)),
    Math.hypot(20, 20) / Math.SQRT2,
    3 * 18 + 18 / 2,
    2 * (5 * (154 / 7) + 10) - 180,
    2 * (90 / 3) + 10 - (180 - 120) / 2,
    108 * (1 - 4 / 9),
    (18 * 7) / 3,
    18 ** 2 / 30,
    ((16 + 8) * 15 * (24 / 16)) / 2,
    360 / (180 - (((5 - 2) * 180) / 5 + 54)),
    66 * Math.cbrt(250 / 54) ** 2,
    (9 ** 2 * Math.sqrt(15 ** 2 - 9 ** 2)) / 3,
    400 * 0.6 ** 3,
    (14 ** 2 * Math.sqrt(25 ** 2 - (14 / 2) ** 2)) / 3,
    (4 * 18 * Math.hypot(9, 12)) / 2,
    6 * ((2 * 25) / 100) ** 2,
    4 * Math.sqrt(1152 / 18) * 18,
    ((10 ** 3 - 4 ** 2 * 10) * 2.5) / 1000,
    216 * ((4 / 3) ** 2 - 1),
    1 - (5 - 1) / (9 - 1),
    (26 * 5) / Math.hypot(5, 12),
  ];
  expect(PACK_GEOMETRY_QUESTIONS).toHaveLength(answers.length);
  expect(subjectPracticeBank("math").questions).toEqual(
    expect.arrayContaining(PACK_GEOMETRY_QUESTIONS),
  );
  PACK_GEOMETRY_QUESTIONS.forEach((q, index) => {
    const [n, d = "1"] = (q.input === "choice" ? q.choices[Number(q.answer)]! : q.answer).split(
      "/",
    );
    expect(Number(n) / Number(d), q.id).toBeCloseTo(answers[index]!, 7);
  });
});
