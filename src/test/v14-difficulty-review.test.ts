import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { advanceExam, createFreeExam, prepareRealisticExam } from "@/lib/exam-engine";
import { V14_DATA } from "@/lib/v14-data";
import { V14_LANGUAGE } from "@/lib/v14-language";
import { V14_READING } from "@/lib/v14-reading";
import { mathDemandV14 } from "@/lib/v14-difficulty";

const items = [...V14_DATA, ...V14_LANGUAGE, ...V14_READING];
const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
it("preserves all 100 passages, topics, stems, kinds, figures and correct answers from b03e6dd", () => {
  expect(items).toHaveLength(100);
  expect(
    digest(
      items.map((q) => [
        q.id,
        q.passage,
        q.prompt,
        q.choices[Number(q.answer)],
        q.answer,
        q.figure ?? null,
        q.skill,
      ]),
    ),
  ).toBe("1f496c7b730cbf1db0a0e68342963d645837bc6e84bc454e2c087f39c172de72");
});
it.each([
  ["v14-data-evidence-data-1", [21, 23, 23, 21]],
  ["v14-data-evidence-data-9", [17, 18, 17, 18]],
  ["v14-reading-structure-0", [17, 19, 18, 17]],
  ["v14-reading-structure-3", [20, 20, 19, 19]],
  ["v14-reading-structure-4", [15, 19, 19, 15]],
  ["v14-reading-structure-5", [13, 14, 16, 13]],
  ["v14-reading-central-11", [20, 21, 21, 18]],
  ["v14-reading-evidence-text-13", [22, 22, 23, 19]],
] as const)("%s keeps every revised option at least as long as before", (id, lengths) => {
  const q = items.find((q) => q.id === id)!;
  q.choices.forEach((c, i) =>
    expect(c.trim().split(/\s+/).length).toBeGreaterThanOrEqual(lengths[i]!),
  );
  expect(new Set(q.choices).size).toBe(4);
});

const make = (prompt: string, input: "choice" | "number"): ExamQuestion => ({
  id: "difficulty-review",
  section: "math",
  skill: "Algebra",
  passage: "",
  prompt,
  choices: input === "choice" ? ["1", "2", "3", "4"] : [],
  answer: input === "choice" ? "2" : "1",
  difficulty: "advanced",
  input,
  explanation: "",
});
const numeric = (s: string) => Number(s.replaceAll("−", "-"));
it.each(["choice", "number"] as const)(
  "v14 system and remainder reasoning has exact, clean %s answers",
  (input) => {
    for (let a = 2; a <= 9; a++)
      for (let b = 1; b <= 7; b++) {
        const q = mathDemandV14(
          make(
            `The system x + y = ${a + b} and x − y = ${a - b} has solution (x, y). What is the value of x?`,
            input,
          ),
        );
        const answer = numeric(input === "choice" ? q.choices[Number(q.answer)]! : q.answer);
        const target = Number(/ka \+ 2b = (\d+)/.exec(q.prompt)![1]);
        expect(answer * a + 2 * b).toBe(target);
        expect(Number.isInteger(answer)).toBe(true);
        if (input === "choice") {
          expect(q.choices.every((c) => Number.isInteger(numeric(c)))).toBe(true);
          expect(new Set(q.choices).size).toBe(4);
        }
      }
    for (let at = 2; at <= 4; at++)
      for (let k = -6; k <= 6; k++) {
        const c = 6,
          remainder = at ** 3 + k * at + c;
        const q = mathDemandV14(
          make(
            `When x³ + kx + ${c}, where k is a constant, is divided by x − ${at}, the remainder is ${String(remainder).replace("-", "−")}. What is the value of k?`,
            input,
          ),
        );
        const answer = numeric(input === "choice" ? q.choices[Number(q.answer)]! : q.answer);
        expect(answer).toBe((at + 1) ** 3 + k * (at + 1) + c);
        expect(q.prompt).toContain(`What is the value of P(${at + 1})?`);
        if (input === "choice")
          expect(q.choices.every((c) => Number.isInteger(numeric(c)))).toBe(true);
      }
  },
);
it("keeps the selected Math IDs and order from before the v14 difficulty review", () => {
  const ids: string[] = [];
  for (const n of [17, 57, 112]) {
    let exam = prepareRealisticExam(createFreeExam("full", n, 0), 14);
    while (exam.stage < 5) {
      if (exam.stage === 4) ids.push(...exam.modules[4]!.map((q) => q.id));
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
      exam = advanceExam(exam, 0);
    }
  }
  expect(digest(ids)).toBe("828e2ad2452566b02ba7d8adc334034ec6f8f488964f8e22f2699505d1259210");
});
