import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { fixLayoutV22 } from "@/lib/v22-math-layout";

const item = (id: string, prompt: string, over: Partial<ExamQuestion> = {}): ExamQuestion =>
  ({
    id: `realism-v22-4-3-pick-${id}`,
    section: "math",
    skill: "Algebra",
    difficulty: "hard",
    input: "choice",
    passage: "",
    prompt,
    choices: ["0", "1", "2", "3"],
    answer: "2",
    explanation: "",
    ...over,
  }) as ExamQuestion;

const frustum =
  "The top of a right circular cone is cut off by a plane parallel to its base. The solid that remains has a height of 5 inches, and the radii of its top and its base are 11 inches and 12 inches. If the volume of this solid is V cubic inches, what is the value of 3V/π?";

describe("fixLayoutV22", () => {
  it("shortens long frustum distractors and keeps an integer key", () => {
    const q = item("module-two-frustum-24", frustum, {
      choices: ["115", "661.66667", "720", "1,985"],
      answer: "3",
    });
    const out = fixLayoutV22(q);
    expect(out.choices).toEqual(["115", "661.7", "720", "1,985"]);
    expect([out.prompt, out.answer, out.id]).toEqual([frustum, "3", q.id]);
    expect(fixLayoutV22(out)).toBe(out);
  });
  it("asks for the nearest tenth when the frustum key is long", () => {
    const out = fixLayoutV22(
      item("module-two-frustum-9", frustum, {
        choices: ["36", "81.33333", "100", "244"],
        answer: "1",
      }),
    );
    expect(out.choices).toEqual(["36.0", "81.3", "100.0", "244.0"]);
    expect(out.prompt).toMatch(/3V\/π, to the nearest tenth\?$/);
  });
  it("leaves a frustum item alone if rounded choices collide", () => {
    const q = item("module-two-frustum-9", frustum, {
      choices: ["81.3", "81.33333", "100", "244"],
      answer: "3",
    });
    expect(fixLayoutV22(q)).toBe(q);
  });
  it("joins the split rational-expression sentence", () => {
    const q = item(
      "satfam~v19-rational-isolate-input~59847",
      "The expression\n12/(x − 4)\nis defined for x ≠ 4. Which input x makes the value of this expression equal to 3?",
    );
    expect(fixLayoutV22(q).prompt).toBe(
      "The expression 12/(x − 4) is defined for x ≠ 4. Which input x makes the value of this expression equal to 3?",
    );
  });
  it("collapses the discriminant blank line", () => {
    const q = item(
      "satfam~discriminant-count~50381",
      "x² + 5x + 27 = 0\n\nHow many distinct real solutions does the given equation have?",
    );
    expect(fixLayoutV22(q).prompt).toBe(
      "x² + 5x + 27 = 0\nHow many distinct real solutions does the given equation have?",
    );
  });
  it("removes the space before the comma after an ellipsis", () => {
    const q = item(
      "satfam~v10-positive-pairs~8387",
      "How many ordered pairs (x, y) of positive integers satisfy the equation 2x + 5y = 60?",
      {
        explanation: "Checking y = 1, 2, 3, … , the value (60 − 5y)/2 must be a positive integer.",
      },
    );
    const out = fixLayoutV22(q);
    expect(out.explanation).toContain("3, …, the value");
    expect(out.prompt).toBe(q.prompt);
  });
  it("returns unaffected items unchanged", () => {
    const q = item(
      "satfam~one-substitution~12816",
      "y = 5x + 7\n5x + y = 57\n\nIn the given system of equations, what is the value of x?",
      { input: "number", choices: [], answer: "5" },
    );
    expect(fixLayoutV22(q)).toBe(q);
  });
});
