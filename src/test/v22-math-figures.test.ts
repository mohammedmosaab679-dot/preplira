import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { addFigureV22 } from "@/lib/v22-math-figures";
import { ExamFigureView } from "@/components/ExamFigureView";

const item = (prompt: string, over: Partial<ExamQuestion> = {}): ExamQuestion =>
  ({
    id: "t",
    section: "math",
    skill: "Geometry and Trigonometry",
    input: "number",
    prompt,
    passage: "",
    choices: [],
    answer: "1",
    explanation: "",
    difficulty: "standard",
    ...over,
  }) as ExamQuestion;

const markup = (q: ExamQuestion) =>
  renderToStaticMarkup(createElement(ExamFigureView, { figure: q.figure! }));

describe("v22 math figures", () => {
  it("labels legs from the prompt and hides the hypotenuse", () => {
    const q = addFigureV22(
      item(
        "A right triangle has legs of lengths 28 and 21. What is the length of its\nhypotenuse?",
      ),
    );
    expect(q.figure).toEqual({
      kind: "right-triangle",
      vertical: "21",
      base: "28",
      hypotenuse: "",
    });
    expect(markup(q)).toContain("Figure not drawn to scale.");
  });

  it("draws the ladder without the wall height", () => {
    const q = addFigureV22(
      item(
        "A 25-foot ladder leans against a vertical wall with its base 7 feet from the wall on level ground. How many feet above the ground does the ladder touch the wall?",
        { input: "choice", choices: ["18", "24", "25", "26"] },
      ),
    );
    expect(q.figure).toEqual({ kind: "right-triangle", vertical: "", base: "7", hypotenuse: "25" });
    expect(q.choices).toEqual(["18", "24", "25", "26"]);
  });

  it("puts the shorter altitude segment on top", () => {
    const q = addFigureV22(
      item(
        "In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of lengths 576 and 49. What is the length of the longer leg of the triangle?",
      ),
    );
    expect(q.figure).toMatchObject({ altitudeSegments: ["49", "576"], hypotenuse: "" });
    const html = markup(q);
    expect(html).toContain(">49<");
    expect(html).toContain(">576<");
  });

  it("draws sectors, rectangles and the incircle", () => {
    expect(
      addFigureV22(
        item(
          "A sector has radius 18 and central angle 120°. Its area is aπ, where a is a constant. What is the value of a?",
        ),
      ).figure,
    ).toEqual({ kind: "sector", radius: "18", angle: 120 });
    expect(
      addFigureV22(
        item(
          "A rectangle is 13 meters wide and 16 meters long. What is the area, in square meters?",
        ),
      ).figure,
    ).toEqual({ kind: "rectangle", length: "16", width: "13" });
    expect(
      addFigureV22(
        item(
          "A rectangular garden has a perimeter of 1,080 feet. Its length is 227 feet. What is the area of the garden, in square feet?",
        ),
      ).figure,
    ).toEqual({ kind: "rectangle", length: "227", width: "" });
    expect(
      addFigureV22(
        item(
          "A right triangle has area 11,970 square units. A circle of radius 45 is tangent to all three sides inside the triangle. What is the length of the triangle’s hypotenuse?",
        ),
      ).figure,
    ).toMatchObject({ incircle: true, vertical: "", base: "", hypotenuse: "" });
  });

  it("leaves other items alone", () => {
    const named = item(
      "In right triangle ABC, the right angle is at C, and D is the point on the hypotenuse AB such that segment CD is perpendicular to AB. If AD = 144 and DB = 25, what is the length of AC?",
    );
    expect(addFigureV22(named)).toBe(named);
    const other = item("A right triangle has legs of lengths 21 and 28. What is its area?");
    expect(addFigureV22(other)).toBe(other);
    const drawn = item(
      "A right triangle has legs of lengths 21 and 28. What is the length of its hypotenuse?",
      {
        figure: { kind: "circle", radius: "3" },
      },
    );
    expect(addFigureV22(drawn)).toBe(drawn);
    const rw = item(
      "A rectangle is 13 meters wide and 16 meters long. What is the area, in square meters?",
      {
        section: "rw",
      },
    );
    expect(addFigureV22(rw)).toBe(rw);
  });

  it("adds figures to delivered v22 Math items", () => {
    const kinds = new Set<string>();
    let added = 0;
    for (let n = 1; n <= 20; n++)
      for (const strong of [true, false]) {
        const make = strong ? createFreshExam : (k: number) => createAdaptiveExam("full", k, 0);
        let exam = prepareRealisticExam(
          (make as (k: number, t?: number) => ReturnType<typeof createFreshExam>)(n, 0),
          22,
        );
        let g = 0;
        while (exam.stage < 5 && g++ < 10) {
          const m = exam.modules[exam.stage] ?? [];
          if (exam.stage >= 3)
            for (const q of m) {
              // Delivery already applies the overlay, so strip the figure and re-apply it.
              const { figure: delivered, ...rest } = q;
              const bare = rest as typeof q;
              const out = addFigureV22(bare);
              // Round 6: the rectangle-area item gives its sides only in the figure it carries.
              if (
                out === bare &&
                delivered?.kind === "rectangle" &&
                /^The figure shows a rectangle with its side lengths/.test(q.prompt)
              ) {
                added++;
                kinds.add("rectangle");
                expect(q.prompt).not.toMatch(/\d/);
                continue;
              }
              if (out === bare) continue;
              added++;
              if (delivered) expect(delivered).toEqual(out.figure);
              expect([out.id, out.prompt, out.answer, out.difficulty, out.skill]).toEqual([
                bare.id,
                bare.prompt,
                bare.answer,
                bare.difficulty,
                bare.skill,
              ]);
              expect(out.choices).toEqual(q.choices);
              const f = out.figure!;
              kinds.add(f.kind + ("altitudeSegments" in f && f.altitudeSegments ? "-alt" : ""));
              // Every non-blank label is a number printed in the prompt.
              const labels = Object.values(f)
                .flat()
                .filter((v) => typeof v === "string" && /\d/.test(v));
              for (const label of labels)
                expect(q.prompt).toMatch(new RegExp(`(^|\\D)${label}(\\D|$)`));
              if (f.kind === "sector") expect(q.prompt).toContain(`${f.angle}°`);
              // The answer never appears as a label.
              const key = q.input === "choice" ? q.choices[Number(q.answer)] : q.answer;
              expect(labels).not.toContain(key);
              expect(markup(out)).toContain("<svg");
            }
          for (const q of m) exam.answers[q.id] = !strong && exam.stage === 3 ? "x" : q.answer;
          exam = advanceExam(exam, 0);
        }
      }
    expect(added).toBeGreaterThan(20);
    expect(kinds.has("rectangle")).toBe(true);
    expect(kinds.has("right-triangle")).toBe(true);
  }, 600000);
});
