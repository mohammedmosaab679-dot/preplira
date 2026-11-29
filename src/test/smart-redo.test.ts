import { expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { createFreeExam } from "@/lib/exam-engine";
import {
  makeRedoPlan,
  readRedoPlans,
  redoPriorities,
  redoQuestions,
  saveRedoPlan,
} from "@/lib/smart-redo";
import { practicePromptKey } from "@/lib/practice-bank";

const algebra = {
  id: "example-algebra",
  skill: "Algebra",
  section: "math",
  answer: "9",
  input: "number",
  prompt: "What is x if 2x = 18?",
  passage: "",
  choices: [],
  difficulty: "standard",
  explanation: "Divide by 2.",
} satisfies ExamQuestion;
const geometry = {
  ...algebra,
  id: "example-geometry",
  skill: "Geometry & Trigonometry",
  prompt: "Find the perimeter of a square with sides of length 4.",
  answer: "16",
};

it("targets misses and marked correct guesses with two disjoint drills", () => {
  const exam = {
    ...createFreeExam("math", 1, 1750000000000),
    stage: 5,
    modules: { 3: [algebra, geometry] },
    answers: { [geometry.id]: "16" },
    unsure: [geometry.id],
  };
  expect(redoPriorities(exam).map(({ name }) => name)).toEqual([
    "Algebra",
    "Geometry and Trigonometry",
  ]);
  const plan = makeRedoPlan(exam, "student-a")!;
  const rounds = [redoQuestions(plan, false), redoQuestions(plan, true)];
  expect(rounds.map((questions) => questions.length)).toEqual([5, 5]);
  for (const questions of rounds) {
    expect(questions.some((question) => question.skill === "Algebra")).toBe(true);
    expect(questions.some((question) => /^Geometry/.test(question.skill))).toBe(true);
  }
  expect(new Set([...rounds.flat(), algebra, geometry].map(practicePromptKey)).size).toBe(12);
  expect(saveRedoPlan(plan, "student-a")).toBe(true);
  expect(readRedoPlans("student-a")).toEqual([plan]);
  expect(readRedoPlans("student-b")).toEqual([]);
  expect(
    makeRedoPlan({ ...exam, answers: { [algebra.id]: "9", [geometry.id]: "16" }, unsure: [] }),
  ).toBeUndefined();
});
