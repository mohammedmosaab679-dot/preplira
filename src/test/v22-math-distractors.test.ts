import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { fixDistractorsV22 } from "@/lib/v22-math-distractors";

// Copied from rendered v22 sittings.
const items = [
  {
    id: "realism-v22-3-2-pick-satfam~v18-table-linear-model~8177",
    section: "math",
    input: "choice",
    skill: "Advanced Math",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "The table shows three values of a linear function g, where g(x) is the temperature, in degrees Fahrenheit, of a liquid x minutes after heating begins. What is the temperature, in degrees Fahrenheit, after 13 minutes?",
    figure: {
      kind: "table",
      title: "Temperature of the liquid",
      columns: ["x (minutes)", "g(x) (°F)"],
      rows: [
        { label: "0", values: [26] },
        { label: "2", values: [34] },
        { label: "4", values: [42] },
      ],
    },
    choices: ["52", "78", "82", "221"],
    answer: "1",
  },
  {
    id: "realism-v22-3-5-pick-satfam~v9-signed-linear-table~74712",
    section: "math",
    input: "choice",
    skill: "Algebra",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt: "The table gives values of a linear function f. What is the value of f(−8)?",
    figure: {
      kind: "table",
      title: "Linear readings",
      columns: ["x", "f(x)"],
      rows: [
        { label: "2", values: [21] },
        { label: "5", values: [15] },
      ],
    },
    choices: ["3", "9", "41", "47"],
    answer: "2",
  },
  {
    id: "realism-v22-3-10-pick-satfam~v11-rate-table-predict~87729",
    section: "math",
    input: "choice",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "The table shows the total number of pages a copier has printed at several times. The copier prints at a constant rate. How many pages in all will it have printed at 10 minutes?",
    figure: {
      kind: "table",
      title: "Pages printed",
      columns: ["Minutes", "Pages"],
      rows: [
        { label: "0", values: [9] },
        { label: "2", values: [27] },
        { label: "4", values: [45] },
      ],
    },
    choices: ["81", "90", "99", "108"],
    answer: "2",
  },
  {
    id: "realism-v22-3-11-pick-satfam~v11-frequency-median~12109",
    section: "math",
    input: "choice",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "The table shows the number of pets owned by each of 17 families. What is the median number of pets?",
    figure: {
      kind: "table",
      title: "Pets owned",
      columns: ["Pets", "Families"],
      rows: [
        { label: "1", values: [10] },
        { label: "2", values: [3] },
        { label: "3", values: [2] },
        { label: "4", values: [2] },
      ],
    },
    choices: ["1", "2", "5/2", "17"],
    answer: "0",
  },
  {
    id: "realism-v22-4-2-pick-variant-math-percent-88",
    section: "math",
    input: "choice",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "foundation",
    passage: "",
    explanation: "",
    prompt:
      "Of the 1,200 cards in a collection, 8% have a blue border. How many cards have a blue border?",
    choices: ["96", "104", "108", "1,200"],
    answer: "0",
  },
  {
    id: "realism-v22-3-3-pick-satfam~sample-estimate~77710",
    section: "math",
    input: "choice",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "In a random sample of 40 students at a school, 8 said they bike to school. The school has 640 students. Based on the sample, about how many students at the school bike to school?",
    choices: ["8", "64", "128", "512"],
    answer: "2",
  },
  {
    id: "realism-v22-3-14-pick-satfam~v10-subtract-polynomials~55972",
    section: "math",
    input: "choice",
    skill: "Advanced Math",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "The expression (5x² + 4x − 1) − (2x² − 9x + 2) is equivalent to 3x² + kx − 3, where k is a constant. What is the value of k?",
    choices: ["−5", "5", "13", "36"],
    answer: "2",
  },
  {
    id: "realism-v22-3-1-pick-satfam~percent-increase~30635",
    section: "math",
    input: "choice",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "foundation",
    passage: "",
    explanation: "",
    prompt:
      "The price of a textbook increased from $60 to $75. By what percent did the price increase?",
    choices: ["12.5", "15", "25", "125"],
    answer: "2",
  },
  {
    id: "realism-v22-3-11-pick-satfam~v6-parallel-parameter~23551",
    section: "math",
    input: "choice",
    skill: "Algebra",
    difficulty: "standard",
    passage: "",
    explanation: "",
    prompt:
      "One line passes through (5, 2) and (10, 27). A second line has equation kx + 3y = −68, where k is a constant. The two lines do not intersect. What is the value of k?",
    choices: ["−15", "-5/3", "0.6", "15"],
    answer: "0",
  },
] as unknown as ExamQuestion[];
const expected = [
  ["52", "78", "82", "130"],
  ["9", "41", "47", "81"],
  ["81", "90", "99", "189"],
  ["1", "2", "5/2", "3"],
  ["96", "104", "108", "960"],
  ["64", "128", "160", "512"],
  ["−13", "−5", "5", "13"],
  ["15", "20", "25", "125"],
  ["−15", "−5/3", "0.6", "15"],
];

const value = (s: string) => {
  const [a, b] = s.replace(/,/g, "").replace(/−/g, "-").split("/");
  return b === undefined ? Number(a) : Number(a) / Number(b);
};

function check(before: ExamQuestion) {
  const after = fixDistractorsV22(before);
  expect(after.id).toBe(before.id);
  expect(after.skill).toBe(before.skill);
  expect(after.difficulty).toBe(before.difficulty);
  if (after === before) return after;
  expect(value(after.choices[Number(after.answer)]!)).toBe(
    value(before.choices[Number(before.answer)]!),
  );
  expect(new Set(after.choices.map(value)).size).toBe(4);
  expect(after.choices.map(value)).toEqual(after.choices.map(value).sort((a, b) => a - b));
  expect(after.choices.some((c) => c.startsWith("-"))).toBe(false);
  expect(fixDistractorsV22(after)).toBe(after);
  return after;
}

describe("v22 math distractors", () => {
  it("replaces the weak choice and keeps the key", () => {
    expect(items.map((q) => check(q).choices)).toEqual(expected);
  });

  it("writes minus signs with U+2212", () => {
    const q = { ...items[8]!, choices: ["-15", "-5/3", "0.6", "15"] };
    expect(fixDistractorsV22(q).choices).toEqual(["−15", "−5/3", "0.6", "15"]);
  });

  it("leaves unknown or mismatched items alone", () => {
    const q = items[0]!;
    const other = { ...q, prompt: "What is 2 + 2?" };
    expect(fixDistractorsV22(other)).toBe(other);
    const wrongKey = { ...q, answer: "0" };
    expect(fixDistractorsV22(wrongKey)).toBe(wrongKey);
  });

  it("is safe on rendered v22 sittings", () => {
    for (let n = 1; n <= 6; n++)
      for (const strong of [true, false]) {
        let exam = prepareRealisticExam(
          strong ? createFreshExam(n, 0) : createAdaptiveExam("full", n, 0),
          22,
        );
        let guard = 0;
        while (exam.stage < 5 && guard++ < 10) {
          for (const q of exam.modules[exam.stage] ?? []) {
            if (q.section === "math" && q.input === "choice") check(q);
            exam.answers[q.id] = !strong && exam.stage === 3 ? "x" : q.answer;
          }
          exam = advanceExam(exam, 0);
        }
      }
  }, 120000);
});
