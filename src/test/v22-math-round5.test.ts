import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { fixRound5V22 } from "@/lib/v22-math-round5";
import { mathTaskTagsV22 } from "@/lib/v22-math";

const item = (over: Partial<ExamQuestion>): ExamQuestion =>
  ({
    id: "t",
    section: "math",
    skill: "Algebra",
    input: "choice",
    prompt: "",
    passage: "",
    choices: [],
    answer: "0",
    explanation: "",
    difficulty: "advanced",
    ...over,
  }) as ExamQuestion;
const keyOf = (q: ExamQuestion) => q.choices[Number(q.answer)];

describe("v22 round 5 presentation fixes", () => {
  it("writes the pie revenue answer in dollars and keeps the fraction accepted", () => {
    const q = fixRound5V22(
      item({
        id: "realism-v22-4-7-pick-satfam~v11-half-price-after-noon~1",
        input: "number",
        prompt:
          "A stall sold 55 pies for $465. Each pie cost $10 before noon and half as much afterward. If the stall had sold the same pies but charged 25% less before noon and 25% more afterward, how much less revenue, in dollars, would it have received?",
        answer: "295/4",
      }),
    );
    expect(q.answer).toBe("73.75");
    expect(q.acceptedAnswers).toContain("295/4");
    expect(fixRound5V22(q)).toBe(q);
  });

  it("reduces the paint ratio and replaces the filler with a named mistake", () => {
    const q = fixRound5V22(
      item({
        id: "realism-v22-4-8-pick-satfam~v13-paint-parts~1",
        prompt:
          "A painter has 24 liters of green paint made by mixing blue and yellow paint in the ratio 2 to 4. Some of this paint is poured away. Adding 2 liters of pure blue paint then gives equal amounts of blue and yellow. How many liters were poured away?",
        choices: ["6", "18", "19", "20"],
        answer: "1",
      }),
    );
    expect(q.prompt).toContain("ratio 1 to 2");
    expect(keyOf(q)).toBe("18");
    expect(q.choices).not.toContain("19");
    expect(q.choices).toEqual(["6", "18", "20", "22"]);
  });

  it("introduces k in the College Board identity format", () => {
    const q = fixRound5V22(
      item({
        id: "realism-v22-4-19-pick-satfam~v11-missing-square-term~1",
        prompt:
          "The expression (x + 5)(x² + bx + c), where b, c, and k are constants, is expanded and like terms are combined. The result is x³ + 4x + k, with no x² term. What is the value of k?",
        choices: ["20", "29", "34", "145"],
        answer: "3",
      }),
    );
    expect(q.prompt).toMatch(/^\(x \+ 5\)\(x² \+ bx \+ c\) = x³ \+ 4x \+ k\nIn the given equation/);
    expect(keyOf(q)).toBe("145");
  });

  it("turns the remainder puzzle into a linear system in context", () => {
    const q = fixRound5V22(
      item({
        id: "realism-v22-4-21-pick-satfam~v11-quotient-and-remainder~1",
        input: "number",
        prompt:
          "The sum of two positive integers is 57. When three times the greater integer is divided by the lesser integer, the quotient is 5 and the remainder is 3. What is the lesser integer?",
        answer: "21",
      }),
    );
    expect(q.prompt).not.toMatch(/remainder|quotient/);
    expect(q.prompt).toContain("57 tickets");
    expect(q.answer).toBe("21");
  });

  it("gives the hypotenuse and rectangle items named distractors", () => {
    const h = fixRound5V22(
      item({
        prompt:
          "A right triangle has legs of lengths 21 and 28. What is the length of its hypotenuse?",
        choices: ["32", "35", "37", "40"],
        answer: "1",
      }),
    );
    // Round 6: √(21 + 28) = 7 replaces the radical 7√7; every wrong choice is named.
    expect(h.choices).toEqual(["7", "35", "49", "1225"]);
    expect(keyOf(h)).toBe("35");
    expect(h.explanation).toMatch(/7 takes the square root of 21 \+ 28/);
    expect(h.explanation).toMatch(/49 adds the legs/);
    expect(h.explanation).toMatch(/1225 forgets to take the square root/);
    // Legs whose sum is not a square keep the subtracted-squares radical.
    const h2 = fixRound5V22(
      item({
        prompt:
          "A right triangle has legs of lengths 9 and 12. What is the length of its hypotenuse?",
        choices: ["13", "15", "17", "19"],
        answer: "1",
      }),
    );
    expect(h2.choices).toEqual(["3√7", "15", "21", "225"]);
    const r = fixRound5V22(
      item({
        prompt:
          "A rectangle is 13 meters wide and 16 meters long. What is the area, in square meters?",
        choices: ["195", "208", "221", "416"],
        answer: "1",
      }),
    );
    expect(r.choices).toEqual(["29", "58", "208", "416"]);
    expect(keyOf(r)).toBe("208");
    // Round 6: the side lengths are only in the figure.
    expect(r.prompt).not.toMatch(/\d/);
    expect(r.figure).toEqual({ kind: "rectangle", length: "16", width: "13" });
  });

  it("makes the residual a reading task on a gridded scatterplot", () => {
    const q = fixRound5V22(
      item({
        input: "number",
        prompt:
          "The scatterplot shows the relationship between age and height for young oak trees in a nursery, along with the line of best fit, y = 4x + 12. For the data point that represents an age of 4 years, the actual height is 31. What is the actual height minus the height predicted by the line of best fit?",
        answer: "3",
        figure: {
          kind: "scatter",
          xLabel: "Age",
          yLabel: "Height",
          points: [
            [1, 13],
            [4, 31],
            [6, 33],
          ],
          slope: 4,
          intercept: 12,
        },
      }),
    );
    expect(q.prompt).not.toMatch(/is 31/);
    expect(q.prompt).toMatch(/age of 4 years, what is the actual height minus/);
    expect(q.figure).toMatchObject({
      yStep: 5,
      points: [
        [1, 13],
        [4, 30],
        [6, 33],
      ],
    });
    expect(q.answer).toBe("2");
    expect(fixRound5V22(q)).toBe(q);
  });

  it("tags a table probability once per sitting", () => {
    expect(
      mathTaskTagsV22("The table records how students travel. A randomly selected student walks."),
    ).toContain("table-probability");
    expect(
      mathTaskTagsV22("One member is selected at random. The table classifies members."),
    ).toContain("table-probability");
  });
});
