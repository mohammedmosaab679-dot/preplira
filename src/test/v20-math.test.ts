import { describe, expect, it } from "vitest";
import { advanceExam, createExam, prepareRealisticExam, type ExamState } from "@/lib/exam-engine";
import { mathCatalogV19, mathCatalogV20 } from "@/lib/exam-realism-v2";
import { mathNumbersV20, exactChoiceV20, numericChoiceV20, displayEquationsV20, mathWordingV20 } from "@/lib/v20-wording";
import { mathDomain } from "@/lib/realism-audit";
import type { ExamQuestion } from "@/lib/exam-bank";

function sit(seed: number, version: 18 | 19 | 20, strong: boolean, adaptive = false) {
  let exam = prepareRealisticExam(createExam("full", 0, adaptive, seed), version);
  const modules: ExamState["modules"] = {};
  while (exam.stage < 5) {
    modules[exam.stage] = exam.modules[exam.stage] ?? [];
    for (const q of modules[exam.stage]!) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return modules;
}
const fixture = (id: string, prompt: string, answer: string, choices: string[]): ExamQuestion => ({
  id: `realism-v20-4-1-pick-satfam~${id}~1`, section: "math", skill: "Algebra", passage: "",
  input: "choice", difficulty: "advanced", prompt, answer, choices, explanation: "Original explanation.",
});

describe("v20 original-content and presentation repairs", () => {
  it("formats amounts, coefficients and sentence-ending numbers without changing decimals", () => {
    expect(mathNumbersV20("$1250, 2160 | 2268. 1,200 + 12345.67; 0.000125"))
      .toBe("$1,250, 2,160 | 2,268. 1,200 + 12,345.67; 0.000125");
    expect(exactChoiceV20("1.6666666666666667")).toBe("5/3");
    expect(exactChoiceV20("0.6666666666666666")).toBe("2/3");
  });
  it("does not include prose or decimal punctuation in displayed equations", () => {
    const result = displayEquationsV20("The function f is defined by f(x) = 2.5x + 1500. What is the value of f(2)?");
    expect(result).toContain("by\nf(x) = 2.5x + 1500.\n");
    expect(result).toContain("What is the value of f(2)?");
    expect(displayEquationsV20("What value of x makes the equation 3x + 4 = 19 true?"))
      .toContain("3x + 4 = 19");
  });
  it("sorts rational and pi choices while preserving the key, and leaves typed answers ungrouped", () => {
    const q = fixture("arc", "What is the arc length?", "0", ["33/2π", "33/4π", "33π", "1/4π"]);
    const next = mathWordingV20(q);
    expect(next.choices).toEqual(["1/4π", "33/4π", "33/2π", "33π"]);
    expect(next.answer).toBe("2");
    expect(mathWordingV20({ ...q, input: "number", answer: "1250", choices: [] }).answer).toBe("1250");
    expect(q.answer).toBe("0");
  });
  it("replaces the dependent system with an independent, consistent system", () => {
    const q = mathWordingV20(fixture("v11-elimination-sum",
      "In the system of equations 3x + 3y = 30 and 4x + 4y = 40, what is the value of x + y?", "2", ["3", "7", "10", "30"]));
    expect(q.prompt).toContain("4x − 3y = 5");
    expect(q.choices[Number(q.answer)]).toBe("10");
    expect(q.prompt).toContain("the given system");
  });
  it("fixes all three model variable names", () => {
    for (const [context, variable] of [["renting a kayak for h hours", "h"], ["a plant w weeks", "w"], ["a tank t minutes", "t"]]) {
      const q = mathWordingV20(fixture("intercept-meaning", `The equation y = 6x + 11 gives ${context}. What is the best interpretation of 11?`, "0", ["Initial", "Rate", "Time", "Later"]));
      expect(q.prompt).toContain(`y = 6${variable} + 11`);
    }
  });
  it("keeps the advanced absolute-value repair algebraically consistent across all source parameters", () => {
    for (let s = 2; s <= 5; s++) for (let h = 2; h <= 7; h++) {
      const k = s * h;
      const q = mathWordingV20(fixture("v19-absolute-parameter-tangency",
        `|${s}x − k| = 0\nIn the given equation, k is a constant. The only solution is x = ${h}. What is the value of k + ${s}?`,
        "0", [String(k + s), String(k), String(h + s), String(k - s)]));
      expect(q.choices[Number(q.answer)]).toBe(String(k + s));
      const roots = [(k + s * (h - 1)) / s, (k - s * (h - 1)) / s];
      expect(roots[0]! * roots[1]!).toBe(2 * h - 1);
      expect(q.prompt).toContain(`product of the two solutions is ${2 * h - 1}`);
    }
  });
  it("accounts for both the repeated-root and excluded-root parameter cases", () => {
    for (let a = 2; a <= 5; a++) for (let gap = 2; gap <= 5; gap++) {
      const b = a + gap, sum = a + b, product = a * b, tangent = -(gap ** 2) / 4;
      const q = mathWordingV20(fixture("v19-rational-hole-root",
        `(x² − ${sum}x + ${product})/(x − ${a}) = 0\nWhat is the sum of all real solutions to the given equation?`, "0", [String(b), String(a), String(sum), String(product)]));
      expect(q.choices[Number(q.answer)]).toBe(String(tangent).replace("-", "−"));
      expect(sum * sum - 4 * (product - tangent)).toBe(0);
      expect(sum / 2).not.toBe(a);
      expect(a * a - sum * a + product).toBe(0);
      expect(q.prompt).toContain("sum of all possible values of k");
    }
  });
  it("recovers the coefficient product as well as the exponential base", () => {
    for (let a = 2; a <= 7; a++) for (const b of [2, 3, 4]) {
      const k = b * b, c = a / k;
      const q = mathWordingV20(fixture("v19-exponential-equivalent-base",
        `The functions f and g are defined by f(x) = ${a}(${b ** 6})^(x/3) and g(x) = ${a}k^x, where k is a positive constant. If f(x) = g(x) for all real x, what is k?`, "0", [String(k), String(b), String(b ** 3), String(b ** 6)]));
      expect(q.choices[Number(q.answer)]).toBe(String(a * k));
      for (const x of [0, 1, 3]) expect(c * k ** (x + 1)).toBeCloseTo(a * (b ** 6) ** (x / 3));
    }
  });
});

describe("v20 form compatibility", { timeout: 900000 }, () => {
  it("keeps exactly v18 English on both actual adaptive paths", () => {
    for (const seed of [104729, 314187]) for (const strong of [true, false]) {
      const before = sit(seed, 18, strong, true), after = sit(seed, 20, strong, true);
      for (const stage of [0, 1]) expect(after[stage]!.map(q => ({ ...q, id: q.id.replace("realism-v20-", "realism-v18-") }))).toEqual(before[stage]);
      if (!strong) expect(after[4]!.filter(q => q.difficulty === "advanced").length).toBeLessThan(10);
    }
  });
  it("retains the complete v19 catalog, labels, figures and model home inputs", () => {
    expect(mathCatalogV20()).toBe(mathCatalogV19());
  });
  it("replays all ten audited forms on both versions without changing selected structure ids", () => {
    const seeds = [104729, 525844309, 523645, 526263225, 942561, 526682141, 314187, 526053767, 733103, 526472683];
    for (const [index, seed] of seeds.entries()) {
      const strong = index < 6;
      const before = sit(seed, 19, strong), after = sit(seed, 20, strong);
      for (const stage of [0, 1]) expect(after[stage]!.map(q => ({ ...q, id: q.id.replace("realism-v20-", "realism-v19-") }))).toEqual(before[stage]);
      for (const stage of [3, 4]) {
        const qs = after[stage]!;
        expect(qs).toHaveLength(22);
        expect(qs.map(q => q.id.replace("realism-v20-", "realism-v19-"))).toEqual(before[stage]!.map(q => q.id));
        expect([0, 1, 2, 3].map(d => qs.filter(q => mathDomain(q) === d).length)).toEqual(stage === 3 ? [8, 7, 4, 3] : [7, 8, 3, 4]);
        expect(qs.filter(q => q.input === "number").length).toBeGreaterThanOrEqual(5);
        expect(qs.filter(q => q.input === "number").length).toBeLessThanOrEqual(6);
        for (const q of qs) {
          expect(q.prompt).not.toMatch(/relates several quantities|\d\.\d{10}/);
          if (q.input !== "choice") continue;
          expect(new Set(q.choices).size).toBe(4);
          const numbers = q.choices.map(numericChoiceV20);
          if (numbers.every(n => n && n.kind === numbers[0]?.kind))
            expect(numbers.map(n => n!.value)).toEqual(numbers.map(n => n!.value).sort((a, b) => a - b));
        }
      }
    }
  });
  it("gives the root-gap and residual families a real reasoning step", () => {
    for (let h = 3; h <= 7; h++) for (let d = 2; d <= 5; d++) {
      const c = h * h - d * d;
      const q = mathWordingV20(fixture("v19-quadratic-root-gap",
        `x² − ${2 * h}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0\nThe solutions to the given equation are a and b, where a > b. What is (a − b)²?`,
        "0", [String(4 * d * d), String(d * d), String(2 * h), String(h * h)]));
      expect(q.prompt).toContain(`${2 * d} greater than the other`);
      const key = Number(q.choices[Number(q.answer)]!.replace("−", "-").replace(",", ""));
      const [r1, r2] = [h - d, h + d];
      expect(r1 * r2).toBe(key);
      expect(r2 - r1).toBe(2 * d);
    }
    const r = mathWordingV20(fixture("v19-residual-recovered-input",
      "A line of best fit predicts y = 3x + 5. One observation has measured y-value 30 and residual 4, defined as observed minus predicted. What is the x-value of this observation?",
      "0", ["7", "30", "26", "9.67"]));
    // First point: x = 7. Second: x = 9 (shift 2), observed 30 − 4 = 26, predicted 32, residual −6.
    expect(r.prompt).toContain("2 greater");
    expect(r.prompt).toContain("4 less");
    expect(r.choices[Number(r.answer)]).toBe("−6");
    expect(new Set(r.choices).size).toBe(4);
  });
  it("replaces impossible distractors but keeps error-based ones", () => {
    const p = mathWordingV20(fixture("v19-probability-complement",
      "A bag contains 3 blue counters and 6 white counters. One counter is selected at random. What is the probability that it is white?",
      "2", ["1/3", "1/2", "2/3", "2"]));
    expect(p.choices.every(c => !/^\d+$/.test(c))).toBe(true);
    expect(p.choices[Number(p.answer)]).toBe("2/3");
    const s = mathWordingV20(fixture("v17-removed-value",
      "The mean score of 11 students is 73. The two lowest-scoring students move to another seminar, and the mean of the remaining 9 scores is 81. The two students' scores differ by 8 points. What was the lower of those two scores?",
      "1", ["−7", "33", "41", "77"]));
    expect(s.choices.some(c => c.startsWith("−"))).toBe(false);
    expect(s.choices[Number(s.answer)]).toBe("33");
    const f = mathWordingV20(fixture("v10-input-for-output",
      "The function p is defined by p(t) = 9t − 8. For what value of t is p(t) = 91?", "1", ["9", "11", "12", "811"]));
    expect(f.choices).toContain("811");
  });
});
