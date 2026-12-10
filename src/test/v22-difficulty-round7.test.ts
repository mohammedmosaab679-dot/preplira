import { expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { V22_LONG2_ENGLISH } from "@/lib/v22-english-long2";
import { V22_MATH_R7 } from "@/lib/v22-math-r7";
import { deliveredDifficultyV22, difficultyV22, easierOrderV22 } from "@/lib/v22-difficulty";

it("checks all 26 English keys against the independent reading", () => {
  const supported = [
    "qualified",
    "economical",
    "provisional",
    "guarded",
    "bolster",
    "nominal",
    "constrained",
    "Where otters had returned, urchins hid",
    "Unlike earlier charts drawn from offshore",
    "In Tidewater, Varis had the players lower",
    "Fenn and Rask concluded that free weekend buses",
    "It describes an accepted method, reports a test showing that the method fails under one set",
    "To show a character finding that an unexpected sign of care unsettles her",
    "It introduces a circumstance that offers a narrower explanation",
    "Diop finds that the usual correction for dust can itself overstate",
    "Meer argues that the Van Dael workshop's blues came from how it prepared",
    "Ibarra accepts that output per hour rose but argues that the measure misses",
    "produce fewer young corals than the dark reefs do",
    "understate the number of people in the period who were able to read.",
    "responding to how many syllables they hear",
    "She would say that at some lakes the fall in spores may reflect a change in the lake",
    "He would argue that the critics mistook a change in how Ilves treated politics",
    "“Keep the gown, then,” Nell said",
    "Island moths' ears have fewer working sensory cells",
    "Sales on the converted streets rose 6 percent, about as much as the 5 percent rise",
    "Aphids were 40 percent fewer within 10 meters of wildflower borders, but 50 meters",
  ];
  expect(V22_LONG2_ENGLISH).toHaveLength(supported.length);
  V22_LONG2_ENGLISH.forEach((q, i) =>
    expect(q.choices[Number(q.answer)]).toMatch(
      new RegExp(`^${supported[i]!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`),
    ),
  );
});

it("checks three separately solved seeds for every Math family", () => {
  // Recorded from prompts/figures with the answers hidden, before inspecting keys.
  const solutions: (number | string)[][] = [
    ["8/17", "8/17", "3/5"],
    [6, 16, 6],
    [3, -14, -4],
    ["50%", "50%", "10%"],
    [6, 6, -1],
    [-9, -11, 9],
    ["overlap", "overlap", "do not overlap"],
    ["Store A|Store B", "Store B|Store B", "Class A|Class B"],
    ["8/25", "3/8", "22/31"],
    [2, 5, 4],
    [8, 6, 9],
    ["7,800", "7,400", "6,400"],
    [24, 48, 12],
    ["(x + 3)² + (y + 4)² = 25", "(x + 3)² + (y + 4)² = 25", "(x − 4)² + (y − 3)² = 25"],
    ["f(x) = 32(1.5)ˣ", "f(x) = 48(1.5)ˣ", "f(x) = 4(2)ˣ"],
    [5, 14, 39],
  ];
  V22_MATH_R7.forEach((family, i) =>
    [7, 31, 104729].forEach((seed, j) => {
      let state = seed;
      const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
      const q = family.make({
        int: (a, b) => a + (next() % (b - a + 1)),
        pick: (xs) => xs[next() % xs.length]!,
      });
      const solution = solutions[i]![j]!;
      if (i === 6) {
        expect(String(q.answer)).toContain(solution);
        if (j < 2) expect(String(q.answer)).toContain("could be equal");
      } else if (i === 7) {
        const [mean, spread] = String(solution).split("|");
        expect(String(q.answer)).toContain(`mean for ${mean} is greater`);
        expect(String(q.answer)).toContain(`standard deviation for ${spread} is greater`);
      } else expect(String(q.answer), `${family.id}, seed ${seed}`).toBe(String(solution));
    }),
  );
});

it("reviews round-7 delivery without changing source tiers, selection checks or old versions", () => {
  const advanced = new Set([7, 11, 12, 13, 14, 17, 20, 24]);
  V22_LONG2_ENGLISH.forEach((source, i) => {
    expect(difficultyV22(source)).toBe(source);
    for (const stage of [0, 1]) {
      const q = { ...source, id: `realism-v22-${stage}-1-pick-${source.id}` };
      const delivered = deliveredDifficultyV22(q, stage, true);
      expect(delivered.difficulty).toBe(advanced.has(i) ? "advanced" : "standard");
      expect({ ...delivered, difficulty: q.difficulty }).toEqual(q);
      expect(deliveredDifficultyV22(delivered, stage, true)).toBe(delivered);
      expect(deliveredDifficultyV22(q, stage, true, false)).toBe(q);
      const old = { ...q, id: q.id.replace("v22", "v21") };
      expect(deliveredDifficultyV22(old, stage, true)).toBe(old);
    }
  });
  for (const family of V22_MATH_R7) {
    const q = {
      id: `realism-v22-4-1-pick-satfam~${family.id}~7`,
      section: "math",
      difficulty: family.difficulty,
    } as ExamQuestion;
    const expected =
      family.id === "v22-margin-of-error-two-farms"
        ? "standard"
        : family.id === "v22-vertex-form-shift-evaluate"
          ? "advanced"
          : family.difficulty;
    expect(deliveredDifficultyV22(q, 4, false).difficulty).toBe(expected);
    expect(deliveredDifficultyV22(q, 3, false)).toBe(q);
    expect(deliveredDifficultyV22(q, 4, false, false)).toBe(q);
  }
});

it("interleaves easier delivery while preserving identities, inputs and order within tiers", () => {
  const qs = Array.from(
    { length: 22 },
    (_, i) =>
      ({
        id: String(i),
        difficulty: i < 11 ? "foundation" : "standard",
        input: i % 4 ? "choice" : "number",
      }) as ExamQuestion,
  );
  const before = JSON.stringify(qs),
    ordered = easierOrderV22(qs);
  expect(ordered.slice(0, 4).map((q) => q.difficulty)).toEqual([
    "foundation",
    "foundation",
    "foundation",
    "standard",
  ]);
  expect(new Set(ordered)).toEqual(new Set(qs));
  for (const tier of ["foundation", "standard"])
    expect(ordered.filter((q) => q.difficulty === tier)).toEqual(
      qs.filter((q) => q.difficulty === tier),
    );
  expect(JSON.stringify(qs)).toBe(before);
});
