import { expect, it } from "vitest";
import { cleanNumericAnswer, isCorrect } from "@/lib/exam-bank";
import {
  practiceFamily,
  practiceQuestionsAreSimilar,
  rotatePracticeQuestions,
} from "@/lib/practice-variety";
import { isSourceAdaptation } from "@/lib/reviewed-practice";
import { subjectPracticeBank } from "@/lib/practice-bank";

it("shows 100 traceable new adaptations in each bank", () => {
  for (const section of ["rw", "math"] as const) {
    const questions = subjectPracticeBank(section).questions.filter(isSourceAdaptation);
    expect(questions).toHaveLength(100);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(100);
    expect(new Set(questions.map(({ passage, prompt }) => passage + prompt)).size).toBe(100);
    for (const question of questions) {
      expect(question.sourceReferences?.[0]?.url).toMatch(/^https:\/\/www\.gutenberg\.org\//);
      expect(isCorrect(question, question.answer), question.id).toBe(true);
      if (question.input === "choice") {
        expect(
          question.choices.every((choice) => choice.trim() !== ""),
          question.id,
        ).toBe(true);
        expect(new Set(question.choices).size, question.id).toBe(4);
      } else expect(cleanNumericAnswer(question.answer)).toBeTruthy();
    }
  }
});

it("checks the 20 source-based Math methods at every instance", () => {
  const expected: Record<string, (i: number) => number> = {
    "successive-ages": (i) => 12 + i - 4,
    "consecutive-terms": (i) => 11 + 3 * i + 2 * (2 + i),
    "fixed-fee-switch": (i) => (42 + 9 * i) / 3,
    "integer-limit": (i) => Math.floor(((6 + i) * (15 + i) - 1) / (6 + i)),
    "eliminate-sum": (i) => 22 + 6 * i,
    "quadratic-root-shift": (i) => (5 + 2 * i) * (11 + 3 * i),
    "rational-excluded-root": (i) => -6 - i,
    "quadratic-squared-target": (i) => 2 * (i + 1),
    "coefficients-after-scale": (i) => (3 + i) * (2 + i),
    "repeat-growth-ratio": (i) => (3 + i) ** 2 * (11 + 4 * i),
    "triangle-fringe": (i) => (6 * i + 21) * (4 + i),
    "point-power-chord": (i) => 17 + 3 * i,
    "circle-chord-offset": (i) => Math.hypot(3, 0) * (i + 2),
    "equal-tangents": (i) => (3 + 4 + 5) * (i + 2),
    "parallel-angle-pair": (i) => 34 + 2 * i,
    "pythagorean-altitude": (i) => (10 * (i + 2) * Math.sqrt((i + 2) * (9 * (i + 2)))) / 2,
    "rectangle-diagonal": (i) => 2 * (Math.sqrt(13 ** 2 - 5 ** 2) + 5) * (i + 2),
    "sphere-scale": (i) => 18 + 2 * i,
    "projected-shadow": (i) => 25 + 5 * i,
    "parallelogram-ratio": (i) => (6 + i) * (8 + 2 * i),
  };
  const questions = subjectPracticeBank("math").questions.filter(isSourceAdaptation);
  const families = new Set(questions.map(practiceFamily));
  expect(families.size).toBe(20);
  const ordered = rotatePracticeQuestions(questions);
  expect(new Set(ordered.slice(0, 18).map(practiceFamily)).size).toBe(18);
  for (const question of questions) {
    const match = /^reviewed-math-source-(.+)-(\d)$/.exec(question.id)!;
    const answer = expected[match[1]!]!(Number(match[2]) - 1);
    const actual =
      question.input === "choice" ? question.choices[Number(question.answer)] : question.answer;
    expect(Number(actual), question.id).toBe(answer);
  }
});

it("separates the two English questions derived from the same original passage", () => {
  const questions = subjectPracticeBank("rw").questions.filter(isSourceAdaptation);
  expect(new Set(questions.map((q) => q.id.replace(/-(reading|editing)$/, ""))).size).toBe(50);
  const first = questions.find((q) => q.id === "reviewed-rw-source-crow-and-pitcher-reading")!;
  const second = questions.find((q) => q.id === "reviewed-rw-source-crow-and-pitcher-editing")!;
  expect(practiceQuestionsAreSimilar(first, second)).toBe(true);
});
