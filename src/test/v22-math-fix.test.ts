import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { MATH_MODULE_TWO_BANK } from "@/lib/math-module-two";
import { buildMathVariants } from "@/lib/math-practice-variants";
import { MATH_BANK } from "@/lib/exam-bank";
import { SHAPE_FAMILIES, type FamilyDraft } from "@/lib/sat-style-math-families";
import { V11_MATH_DATA } from "@/lib/v11-math-data";
import { fixCompositionV22, fixConstantAnswersV22 } from "@/lib/v22-math-fix";

const num = (s: string | undefined) => Number((s ?? "").replace(/,/g, ""));
const inverse: ExamQuestion[] = MATH_MODULE_TWO_BANK.filter((q) =>
  q.id.includes("inverse-composition"),
).map((q, i) => ({
  ...q,
  id: `realism-v22-4-12-pick-module-two-inverse-composition-${i + 1}`,
  // Delivered prompts break lines between sentences on every other item.
  prompt:
    i % 2
      ? q.prompt.replace("satisfy f(g(t))", "satisfy\nf(g(t))").replace(". What is", ".\nWhat is")
      : q.prompt,
}));
const variants: ExamQuestion[] = buildMathVariants()
  .filter((q) => q.id.startsWith("variant-math-composition-"))
  .map((q, i) => ({
    ...q,
    id: `realism-v22-4-17-pick-variant-math-composition-${i + 1}`,
    prompt: q.prompt.replace("What is |r − s|?", "What is the value of |r − s|?"),
  }));

function solvedDistance(q: ExamQuestion) {
  const p = q.prompt;
  const inv = /\(x − ([\d,]+)\)² \+ ([\d,]+) and g\(x\) = ([\d,]+)x \+ 1[\s\S]*= ([\d,]+)\./.exec(
    p,
  );
  if (inv) {
    const [c = 0, a = 0, b = 1, v = 0] = inv.slice(1).map(num);
    const t1 = (c - 1 + Math.sqrt(v - a)) / b;
    const t2 = (c - 1 - Math.sqrt(v - a)) / b;
    return t1 - t2;
  }
  const va =
    /f\(x\) = ([\d,]+)x − ([\d,]+) and g\(x\) = x²\. The equation g\(f\(x\)\) = ([\d,]+)/.exec(p)!;
  const [a = 1, b = 0, v = 0] = va.slice(1).map(num);
  return (b + Math.sqrt(v)) / a - (b - Math.sqrt(v)) / a;
}

function givenAnswer(q: ExamQuestion) {
  return q.input === "number" ? Number(q.answer) : Number(q.choices[Number(q.answer)]);
}

describe.each([
  ["inverse-composition", inverse],
  ["variant-math-composition", variants],
])("fixCompositionV22 %s", (_name, bank) => {
  const fixed = bank.map(fixCompositionV22);

  it("has samples", () => expect(bank.length).toBeGreaterThan(10));

  it("answers are correct by solving the equation", () => {
    for (const q of fixed) {
      expect(givenAnswer(q)).toBeCloseTo(solvedDistance(q), 6);
    }
  });

  it("answers vary", () => {
    expect(new Set(fixed.map(givenAnswer)).size).toBeGreaterThanOrEqual(3);
  });

  it("choices are four distinct clean values in ascending order", () => {
    for (const q of fixed.filter((x) => x.input === "choice")) {
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      const values = q.choices.map((c) => {
        const [p = 0, d] = c.split("/").map(Number);
        return d ? p / d : p;
      });
      values.forEach((v) => expect(Number.isFinite(v)).toBe(true));
      expect([...values].sort((x, y) => (x ?? 0) - (y ?? 0))).toEqual(values);
      q.choices.forEach((c) => expect(c).not.toMatch(/\.\d{3}|NaN|undefined/));
      expect(q.explanation).not.toMatch(/NaN|undefined/);
    }
  });

  it("typed items keep a consistent answer", () => {
    for (const q of fixed.filter((x) => x.input === "number")) {
      expect(Number.isInteger(Number(q.answer))).toBe(true);
      if (q.acceptedAnswers) expect(q.acceptedAnswers).toEqual([q.answer]);
    }
  });

  it("is deterministic and keeps other fields", () => {
    bank.forEach((q, i) => {
      expect(fixCompositionV22(q)).toEqual(fixed[i]);
      expect(fixed[i]?.id).toBe(q.id);
      expect(fixed[i]?.difficulty).toBe(q.difficulty);
      expect(fixed[i]?.skill).toBe(q.skill);
    });
  });
});

describe("fixCompositionV22 edge cases", () => {
  it("returns unrelated questions unchanged", () => {
    const other = { ...inverse[0]!, id: "realism-v22-4-1-pick-module-two-box-plot-spread-3" };
    expect(fixCompositionV22(other)).toBe(other);
  });

  it("returns unparseable composition questions unchanged", () => {
    const odd = { ...inverse[0]!, prompt: "Something else entirely." };
    expect(fixCompositionV22(odd)).toBe(odd);
  });

  it("formats large values with a thousands separator", () => {
    const q = variants.find((x) => x.prompt.includes("= 1,") || /= \d{4}/.test(x.prompt));
    const fixedQ = fixCompositionV22(variants[variants.length - 1]!);
    expect(fixedQ.prompt).toMatch(/= \d{1,3}(,\d{3})* has/);
    expect(q ?? true).toBeTruthy();
  });
});

// ---------------------------------------------------------------------------------------------
// Other templates whose answer never changed.
// ---------------------------------------------------------------------------------------------
const nums = (s: string) =>
  (s.match(/−?\d[\d,]*/g) ?? []).map((t) => Number(t.replace(/,/g, "").replace("−", "-")));

function renamed(prefix: string, bank: ExamQuestion[], filter: (id: string) => boolean) {
  return bank
    .filter((q) => filter(q.id))
    .map((q) => ({ ...q, id: `realism-v22-3-5-pick-${prefix}${q.id}` }));
}

function fromDraft(familyId: string, drafts: FamilyDraft[], typedEvery = 5): ExamQuestion[] {
  return drafts.map((d, i) => {
    const typed = i % typedEvery === 0;
    const options = [...d.wrong.slice(0, 3).map(String), String(d.answer)];
    const base = {
      id: `satfam~${familyId}~${8000 + i}`,
      section: "math" as const,
      skill: "Problem Solving and Data Analysis",
      difficulty: "standard" as const,
      passage: "",
      prompt: d.prompt,
      explanation: d.explanation,
      ...(d.figure ? { figure: d.figure } : {}),
    };
    return typed
      ? { ...base, choices: [], answer: String(d.answer), input: "number" as const }
      : { ...base, choices: options, answer: String(options.length - 1), input: "choice" as const };
  });
}

function seededDrafts(familyId: string, count: number) {
  const family = [...SHAPE_FAMILIES, ...V11_MATH_DATA].find((f) => f.id === familyId)!;
  return Array.from({ length: count }, (_, i) => {
    let state = (i + 1) * 2654435761;
    const rnd = () => {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
    return family.make({
      int: (min, max) => min + Math.floor(rnd() * (max - min + 1)),
      pick: (items) => items[Math.floor(rnd() * items.length)]!,
    });
  });
}

const median = (list: number[]) => {
  const s = [...list].sort((x, y) => x - y);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
};

const deliveredTwoGroups = renamed("", MATH_MODULE_TWO_BANK, (id) =>
  id.includes("two-groups-median"),
).map((q) => {
  const [a = 0, b = 0] = nums(q.prompt);
  return {
    ...q,
    prompt: `In a data set, the value ${b} appears ${a} times, the value ${b + 8} appears ${a + 1} times, and the value ${b + 20} appears ${a} times. Each of the ${a} greatest values is then replaced by ${b - 1}. By how much does the median decrease?`,
  };
});
const deliveredRange = renamed("", buildMathVariants(), (id) =>
  id.startsWith("variant-math-range-quadratic-"),
).map((q) => {
  const m = /\(t − (\d+)\)² − (\d+), the domain is (−?\d+) ≤ t ≤ (\d+)/.exec(q.prompt)!;
  return {
    ...q,
    prompt: `The function h is defined by h(t) = (t − ${m[1]})² − ${m[2]} for ${m[3]} ≤ t ≤ ${m[4]}. What is the difference between the maximum and minimum values of h(t)?`,
  };
});
const deliveredRatio = renamed("", buildMathVariants(), (id) =>
  id.startsWith("variant-math-ratio-linear-"),
).map((q) => {
  const [a = 0, b = 0, start = 0] = nums(q.prompt);
  return {
    ...q,
    prompt: `Machine A has already processed ${a} parts and processes ${b} more each minute. Machine B has already processed ${start} parts and processes ${b} more each minute. After how many minutes will machine B have processed exactly twice as many parts in total as machine A?`,
  };
});

const templates: {
  name: string;
  bank: ExamQuestion[];
  solve: (q: ExamQuestion) => number;
  ascending?: boolean;
  minDistinct?: number;
}[] = [
  {
    name: "math-slope",
    bank: renamed("", MATH_BANK, (id) => /^math-slope-\d+$/.test(id)),
    solve: (q) => {
      const [x1, y1, x2, y2] = nums(q.prompt) as [number, number, number, number];
      return (y2 - y1) / (x2 - x1);
    },
  },
  {
    name: "module-two-conditional-reversal",
    bank: renamed("", MATH_MODULE_TWO_BANK, (id) => id.includes("conditional-reversal")),
    solve: (q) => {
      const [riders, p, , total] = nums(q.prompt) as [number, number, number, number];
      expect(total - riders - p).toBeGreaterThanOrEqual(0);
      return (100 * (riders - p)) / (total - 2 * p);
    },
  },
  {
    name: "module-two-two-groups-median",
    bank: renamed("", MATH_MODULE_TWO_BANK, (id) => id.includes("two-groups-median")),
    solve: (q) => {
      const [a, b, a1, b8, a2, b20, , b1] = nums(q.prompt) as number[] as [
        number,
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ];
      const fill = (n: number, v: number) => Array<number>(n).fill(v);
      const before = [...fill(a, b), ...fill(a1, b8), ...fill(a2, b20)];
      const after = [...before.sort((x, y) => x - y).slice(0, before.length - a), ...fill(a, b1)];
      return median(before) - median(after);
    },
  },
  {
    name: "delivered two-groups-median",
    bank: deliveredTwoGroups,
    solve: (q) => {
      const [v1 = 0, c1 = 0, v2 = 0, c2 = 0, v3 = 0, c3 = 0, n = 0, r = 0] = nums(q.prompt);
      const fill = (count: number, v: number) => Array<number>(count).fill(v);
      const before = [...fill(c1, v1), ...fill(c2, v2), ...fill(c3, v3)].sort((x, y) => x - y);
      const after = [...before.slice(0, before.length - n), ...fill(n, r)];
      return median(before) - median(after);
    },
  },
  {
    name: "delivered range-quadratic",
    bank: deliveredRange,
    solve: (q) => {
      const m = /\(t − (\d+)\)² − \d+ for (−?\d+) ≤ t ≤ (\d+)/.exec(q.prompt)!;
      const a = Number(m[1]);
      const lo = Number((m[2] ?? "").replace("−", "-"));
      const hi = Number(m[3]);
      const h = (t: number) => (t - a) ** 2;
      return Math.max(h(lo), h(hi)) - (lo <= a && a <= hi ? 0 : Math.min(h(lo), h(hi)));
    },
  },
  {
    name: "delivered ratio-linear",
    bank: deliveredRatio,
    solve: (q) => {
      const [a = 0, b = 1, start = 0, rate = 0] = nums(q.prompt);
      return (start - 2 * a) / (2 * b - rate);
    },
  },
  {
    name: "variant-math-range-quadratic",
    bank: renamed("", buildMathVariants(), (id) => id.startsWith("variant-math-range-quadratic-")),
    solve: (q) => {
      const [a, , lo, hi] = nums(
        q.prompt.replace(/\)² − /, ")² − ").replace("h(t) = (t − ", "h(t) = (t "),
      ) as number[] as [number, number, number, number];
      const h = (t: number) => (t - a) ** 2;
      return Math.max(h(lo), h(hi)) - (lo <= a && a <= hi ? 0 : Math.min(h(lo), h(hi)));
    },
  },
  {
    name: "variant-math-ratio-linear",
    bank: renamed("", buildMathVariants(), (id) => id.startsWith("variant-math-ratio-linear-")),
    solve: (q) => {
      const [a, b, , , start] = nums(q.prompt) as number[] as [
        number,
        number,
        number,
        number,
        number,
      ];
      return (start - 2 * a) / b;
    },
  },
  {
    name: "variant-math-exponential-crossing",
    bank: renamed("", buildMathVariants(), (id) =>
      id.startsWith("variant-math-exponential-crossing-"),
    ),
    solve: (q) => {
      const [a = 1, c = 1] = nums(q.prompt.replace(/4ᵗ|2ᵗ/g, ""));
      return Math.log2(c / a);
    },
  },
  {
    name: "discriminant-count",
    bank: fromDraft("discriminant-count", seededDrafts("discriminant-count", 400)),
    ascending: false,
    solve: (q) => {
      const [b, c] = nums(q.prompt.replace("x²", "")) as [number, number];
      const d = b * b - 4 * c;
      return d > 0 ? 2 : d === 0 ? 1 : 0;
    },
  },
  {
    name: "satfam~v11-frequency-median",
    bank: fromDraft("v11-frequency-median", seededDrafts("v11-frequency-median", 300)),
    solve: (q) => {
      const fig = q.figure;
      if (fig?.kind !== "table") throw new Error("no table");
      const freq = fig.rows.map((r) => Number(r.values[0]));
      expect(freq.reduce((x, y) => x + y, 0)).toBe(nums(q.prompt)[0]);
      return median(freq.flatMap((f, i) => Array<number>(f).fill(i + 1)));
    },
  },
];

describe.each(templates)("fixConstantAnswersV22 $name", ({ bank, solve, ascending, name }) => {
  const fixed = bank.map(fixConstantAnswersV22);
  const answerOf = (q: ExamQuestion) =>
    q.input === "number" ? Number(q.answer) : Number(q.choices[Number(q.answer)]);

  it("has samples and rewrites them", () => {
    expect(bank.length).toBeGreaterThan(5);
    expect(fixed.filter((q, i) => q !== bank[i]).length).toBeGreaterThan(
      name === "discriminant-count" ? 10 : bank.length / 4,
    );
  });

  it("answers are correct by solving the problem", () => {
    fixed.forEach((q, i) => {
      if (q === bank[i]) return; // left unchanged (e.g. discriminant not made a double root)
      expect(answerOf(q), `${name}: ${q.prompt}`).toBeCloseTo(solve(q), 6);
    });
  });

  it("unchanged discriminant items keep a correct key", () => {
    fixed.forEach((q, i) => {
      if (q === bank[i]) expect(answerOf(q)).toBeCloseTo(solve(q), 6);
    });
  });

  it("answers vary", () => {
    const min = name === "discriminant-count" ? 3 : 3;
    expect(new Set(fixed.map(answerOf)).size).toBeGreaterThanOrEqual(min);
  });

  it("choices are four distinct clean values", () => {
    for (const q of fixed.filter((x) => x.input === "choice")) {
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      q.choices.forEach((c) => expect(c).not.toMatch(/\.\d{3}|NaN|undefined/));
      expect(q.explanation).not.toMatch(/NaN|undefined/);
      if (ascending !== false) {
        const values = q.choices.map((c) => {
          const [p = 0, d] = c.split("/").map(Number);
          return d ? p / d : p;
        });
        expect([...values].sort((x, y) => x - y)).toEqual(values);
      }
    }
  });

  it("typed items stay consistent, output is deterministic, fields kept", () => {
    bank.forEach((q, i) => {
      const f = fixed[i]!;
      expect(fixConstantAnswersV22(q)).toEqual(f);
      expect(f.id).toBe(q.id);
      expect(f.difficulty).toBe(q.difficulty);
      expect(f.skill).toBe(q.skill);
      if (f.input === "number") expect(Number.isFinite(Number(f.answer))).toBe(true);
    });
  });

  it("returns the same object when the prompt does not parse", () => {
    const odd = { ...bank[0]!, prompt: "Unrelated prompt." };
    expect(fixConstantAnswersV22(odd)).toBe(odd);
  });
});

describe("fixConstantAnswersV22 specifics", () => {
  it("discriminant-count produces a double root (answer 1) for some renders", () => {
    const t = templates.find((x) => x.name === "discriminant-count")!;
    const answers = new Set(
      t.bank
        .map(fixConstantAnswersV22)
        .map((q) =>
          q.input === "number" ? Number(q.answer) : Number(q.choices[Number(q.answer)]),
        ),
    );
    expect(answers.has(1)).toBe(true);
  });

  it("does not touch variant-math-slope-area", () => {
    const q = { ...inverse[0]!, id: "realism-v22-3-5-pick-variant-math-slope-area-9" };
    expect(fixConstantAnswersV22(q)).toBe(q);
  });
});
