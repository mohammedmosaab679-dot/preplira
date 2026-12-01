import { expect, it } from "vitest";
import { V13_MATH } from "@/lib/v13-math";
import type { FamilyDraft } from "@/lib/sat-style-math-families";

const changed = [
  "quiz-scoring",
  "paint-parts",
  "repeated-dose",
  "doubling-ahead",
  "sensor-conversion",
  "monthly-batches",
  "press-or-printer",
  "stretched-line",
  "equal-ratio-decay",
  "restricted-domain-maximum",
  "tower-on-platform",
];
const value = (v: number | string) => {
  const [n, d = 1] = String(v).split("/").map(Number);
  return n! / d;
};
const capture = (q: FamilyDraft, regex: RegExp) => q.prompt.match(regex)!.slice(1).map(Number);
const random = (seed: number) => {
  let state = seed;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  return {
    int: (lo: number, hi: number) => lo + (next() % (hi - lo + 1)),
    pick: <T>(items: readonly T[]) => items[next() % items.length]!,
  };
};

it.each(changed)("reviewed v13 %s keeps varied numbers and plausible numerical choices", (id) => {
  const family = V13_MATH.find((f) => f.id === `v13-${id}`)!;
  expect(family.difficulty).toBe("advanced");
  const prompts = new Set<string>(),
    answers = new Set<number>();
  for (let seed = 1; seed <= 256; seed++) {
    const q = family.make(random(seed * 7919));
    const answer = value(q.answer);
    prompts.add(q.prompt);
    answers.add(answer);
    expect(Number.isFinite(answer), q.prompt).toBe(true);
    expect(answer, q.prompt).toBeGreaterThanOrEqual(0);
    expect(String(q.answer), q.prompt).toMatch(/^\d+(?:\/[1-9]\d*)?$/);
    if (String(q.answer).includes("/"))
      expect(Number(String(q.answer).split("/")[1])).toBeLessThanOrEqual(16);
    const choices = [q.answer, ...q.wrong].map(value);
    expect(choices).toHaveLength(4);
    expect(new Set(choices.map((n) => n.toFixed(9))).size, q.prompt).toBe(4);
    for (const choice of choices) {
      expect(Number.isFinite(choice), q.prompt).toBe(true);
      expect(choice, q.prompt).toBeGreaterThanOrEqual(0);
      if (Number.isInteger(answer)) expect(Number.isInteger(choice), q.prompt).toBe(true);
    }
  }
  expect(prompts.size).toBeGreaterThan(3);
  expect(answers.size).toBeGreaterThan(3);
});

// Solve from the actual displayed givens, independently of the generator's `ok` calculation.
const solvers: Record<string, (q: FamilyDraft) => number> = {
  "quiz-scoring": (q) => {
    const [count, points, blanks, initial, revised] = capture(
      q,
      /has (\d+) questions.*earns (\d+) points.*left (\d+) questions blank and scored (\d+).*became (\d+)/,
    );
    const attempted = count! - blanks!;
    const right = (initial! + attempted) / (points! + 1);
    return attempted - right - (revised! - initial!) / (points! + 1);
  },
  "paint-parts": (q) => {
    const [total, blue, yellow, added] = capture(
      q,
      /has (\d+) liters.*ratio (\d+) to (\d+).*Adding (\d+) liters/,
    );
    return Array.from({ length: total! + 1 }, (_, removed) => removed).find(
      (removed) =>
        Math.abs(
          ((total! - removed) * blue!) / (blue! + yellow!) +
            added! -
            ((total! - removed) * yellow!) / (blue! + yellow!),
        ) < 1e-8,
    )!;
  },
  "press-or-printer": (q) => {
    const [rent, unit, first, later] = capture(
      q,
      /printer for \$([\d.]+) plus \$([\d.]+).*shop charges \$([\d.]+).*flyers and \$([\d.]+)/,
    );
    return Array.from({ length: 2000 }, (_, i) => i + 1).find(
      (n) => rent! + unit! * n < first! * Math.min(n, 100) + later! * Math.max(n - 100, 0) - 1e-8,
    )!;
  },
  "repeated-dose": (q) => {
    const [third] = capture(q, /third dose there are (\d+) milligrams/);
    const dose = third! / 1.75;
    let amount = 0;
    for (let day = 1; day <= 5; day++) amount = amount / 2 + (day === 4 ? 0 : dose);
    return amount;
  },
  "tower-on-platform": (q) => {
    const [post, postShadow, platform, oldShadow] = capture(
      q,
      /A (\d+)-meter post casts a (\d+)-meter shadow.*a (\d+)-meter platform casts a (\d+)-meter shadow/,
    );
    const statue = (oldShadow! * post!) / postShadow! - platform!;
    return ((statue + statue / 2) * postShadow!) / post!;
  },
};
it.each(Object.entries(solvers))("v13 %s agrees with an independent solution", (id, solve) => {
  const family = V13_MATH.find((f) => f.id === `v13-${id}`)!;
  for (let seed = 1; seed <= 128; seed++) {
    const q = family.make(random(seed * 3571));
    expect(value(q.answer), q.prompt).toBeCloseTo(solve(q), 8);
  }
});
