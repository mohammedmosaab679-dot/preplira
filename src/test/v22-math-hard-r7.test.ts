import { describe, expect, it } from "vitest";
import type { CheckedDraft } from "@/lib/v11-kit";
import { V22_MATH_R7, V22_MATH_R7_HARD, V22_MATH_R7_MEDIUM } from "@/lib/v22-math-r7";
import { mathTaskTagsV22 } from "@/lib/v22-math";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { V22_R7_HOMES } from "@/lib/v22-math-homes";

function seeded(seed: number) {
  let state = seed;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  return {
    int: (a: number, b: number) => a + (next() % (b - a + 1)),
    pick: <T>(xs: readonly T[]) => xs[next() % xs.length]!,
  };
}
const n = (s: string) => Number(s.replace(/−/g, "-").replace(/,/g, "").replace(/%$/, ""));
const fr = (s: string) => {
  const [a, b = "1"] = s.replace(/−/g, "-").split("/");
  return Number(a) / Number(b);
};
const make = (id: string, seed: number) =>
  V22_MATH_R7.find((f) => f.id === `v22-${id}`)!.make(seeded(seed)) as CheckedDraft;
const SEEDS = 250;

describe("v22 round 7 Math families", () => {
  it("has 10 advanced and 6 standard v22 families with unique ids", () => {
    expect(V22_MATH_R7_HARD).toHaveLength(10);
    expect(V22_MATH_R7_MEDIUM).toHaveLength(6);
    expect(new Set(V22_MATH_R7.map((f) => f.id)).size).toBe(16);
    for (const f of V22_MATH_R7_HARD) expect(f.difficulty).toBe("advanced");
    for (const f of V22_MATH_R7_MEDIUM) expect(f.difficulty).toBe("standard");
  });

  for (const f of V22_MATH_R7)
    it(`${f.id}: clean wording and four distinct choices over ${SEEDS} seeds`, () => {
      const prompts = new Set<string>();
      for (let seed = 1; seed <= SEEDS; seed++) {
        const q = f.make(seeded(seed)) as CheckedDraft;
        expect(q.ok).toBe(true);
        expect(q.wrong).toHaveLength(3);
        const choices = [q.answer, ...q.wrong].map(String);
        expect(new Set(choices).size).toBe(4);
        for (const c of choices) expect(c).not.toMatch(/NaN|undefined|Infinity|\^|\+ −|− −/);
        expect(q.prompt).not.toMatch(/NaN|undefined|Infinity|\^|\+ −|− −|\+ 0\b|\b1x\b|\s[,.;:]/);
        expect(q.prompt).not.toMatch(/\b(\w+) \1\b/i);
        expect(q.explanation).not.toMatch(/NaN|undefined|\^/);
        const words = q.prompt.trim().split(/\s+/).length;
        expect(words).toBeGreaterThanOrEqual(6);
        expect(words).toBeLessThanOrEqual(90);
        // An integer-count or a table-probability tag would block the family when another
        // item in the sitting has it; only the two-way table family carries one.
        const tags = mathTaskTagsV22(q.prompt);
        expect(tags.filter((t) => t !== "table-probability")).toEqual([]);
        prompts.add(q.prompt + JSON.stringify(q.figure ?? null));
      }
      expect(prompts.size).toBeGreaterThanOrEqual(5);
    });

  it("recomputes every key from the prompt and figure", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      // tan B and BD give BC, then DC and AD.
      let q = make("tangent-two-triangles-cosine", seed);
      let m = /AC is (\d+), the length of BD is (\d+), and tan B = ([\d/]+)/.exec(q.prompt)!;
      const ac = Number(m[1]),
        bd = Number(m[2]);
      const bc = ac / fr(m[3]!),
        dc = bc - bd;
      expect(fr(String(q.answer))).toBeCloseTo(dc / Math.hypot(ac, dc), 9);

      q = make("circle-chord-on-horizontal-line", seed);
      m = /\(x ([−+]) (\d+)\)² \+ \(y ([−+]) (\d+)\)² = (\d+)[\s\S]*line y = (−?\d+)/.exec(
        q.prompt,
      )!;
      const k = (m[3] === "−" ? 1 : -1) * Number(m[4]);
      const dist = Math.abs(n(m[6]!) - k);
      expect(Number(q.answer)).toBeCloseTo(2 * Math.sqrt(Number(m[5]) - dist * dist), 9);

      q = make("parabola-line-one-intersection", seed);
      m = /y = x² ([−+]) (\d+)x ([−+]) (\d+) and the graph of y = (−?\d*)x \+ k/.exec(q.prompt)!;
      const B = (m[1] === "−" ? -1 : 1) * Number(m[2]),
        C = (m[3] === "−" ? -1 : 1) * Number(m[4]);
      const slope = m[5] === "" ? 1 : m[5] === "−" ? -1 : n(m[5]!);
      const kk = n(String(q.answer));
      expect((B - slope) ** 2 - 4 * (C - kk)).toBe(0);

      q = make("exponential-table-hourly-percent", seed);
      if (q.figure?.kind !== "table") throw new Error("table expected");
      const vals = q.figure.rows.map((r) => Number(r.values[0]));
      const growth = Math.sqrt(vals[1]! / vals[0]!);
      expect(vals[2]! / vals[1]!).toBeCloseTo(vals[1]! / vals[0]!, 9);
      expect(n(String(q.answer))).toBeCloseTo(100 * (growth - 1), 6);

      q = make("rational-equation-extraneous", seed);
      m = /x\/\(x − (\d+)\) − (\d+)\/x = (\d+)\/\(x² − (\d+)x\)/.exec(q.prompt)!;
      const [a, s, c] = [Number(m[1]), Number(m[2]), Number(m[3])];
      const sols = [];
      for (let x = -20; x <= 20; x++)
        if (x !== 0 && x !== a && Math.abs(x / (x - a) - s / x - c / (x * x - a * x)) < 1e-9)
          sols.push(x);
      expect(sols).toEqual([n(String(q.answer))]);

      q = make("parabola-graph-shifted-value", seed);
      if (q.figure?.kind !== "coordinate") throw new Error("graph expected");
      const [[h, kv], [px, py]] = q.figure.dots! as [[number, number], [number, number]];
      const lead = (py - kv) / (px - h) ** 2;
      m = /g\(x\) = f\(x ([−+]) (\d+)\) ([−+]) (\d+)\. What is the value of g\((−?\d+)\)/.exec(
        q.prompt,
      )!;
      const shift = (m[1] === "−" ? 1 : -1) * Number(m[2]);
      const up = (m[3] === "−" ? -1 : 1) * Number(m[4]);
      const x1 = n(m[5]!);
      expect(n(String(q.answer))).toBe(lead * (x1 - shift - h) ** 2 + kv + up);
      for (const [x, y] of q.figure.plots[0]!.points)
        expect(y).toBeCloseTo(lead * (x - h) ** 2 + kv, 9);

      q = make("margin-of-error-two-farms", seed);
      if (q.figure?.kind !== "table") throw new Error("table expected");
      const [ra, rb] = q.figure.rows.map((r) => r.values.map(Number));
      const apart = ra![0]! - ra![1]! > rb![0]! + rb![1]!;
      expect(String(q.answer)).toMatch(
        apart ? /do not overlap/ : /intervals of plausible values overlap/,
      );

      q = make("frequency-tables-mean-sd", seed);
      if (q.figure?.kind !== "table") throw new Error("table expected");
      const col = (i: number) =>
        q.figure!.kind === "table" && q.figure!.rows.map((r) => Number(r.values[i]));
      const stats = (cs: number[]) => {
        const tot = cs.reduce((x, y) => x + y, 0);
        const mean = cs.reduce((x, y, i) => x + y * (i + 1), 0) / tot;
        const sd = Math.sqrt(cs.reduce((x, y, i) => x + y * (i + 1 - mean) ** 2, 0) / tot);
        return { mean, sd };
      };
      const A = stats(col(0) as number[]),
        Bs = stats(col(1) as number[]);
      const [nameA, nameB] = q.figure.columns.slice(1);
      const key = String(q.answer);
      if (Math.abs(A.mean - Bs.mean) < 1e-9) expect(key).toMatch(/^The means are equal/);
      else expect(key).toContain(`mean for ${A.mean > Bs.mean ? nameA : nameB} is greater`);
      expect(key).toContain(`standard deviation for ${A.sd > Bs.sd ? nameA : nameB} is greater`);

      q = make("two-way-conditional-excluding", seed);
      if (q.figure?.kind !== "table") throw new Error("table expected");
      const cols = q.figure.columns.slice(1, 4).map((x) => x.toLowerCase());
      m =
        /One of the (.+?) (?:students|gym members|commuters) who did not choose (\w+) will be selected at random\. What is the probability that this person chose (\w+)\?/.exec(
          q.prompt,
        )!;
      const row = q.figure.rows.find((r) => r.label.toLowerCase() === m![1])!.values.map(Number);
      const t = cols.indexOf(m[3]!),
        d = cols.indexOf(m[2]!);
      const rowSum = row[0]! + row[1]! + row[2]!;
      expect(fr(String(q.answer))).toBeCloseTo(row[t]! / (rowSum - row[d]!), 9);
      expect(row[3]).toBe(rowSum);

      q = make("system-solution-line-constant", seed);
      m =
        /\n(\d+)x \+ (\d+)y = (\d+)\nkx − (\d+)y = (−?\d+)\nThe solution \(x, y\) to the system satisfies y = x ([−+]) (\d+)/.exec(
          q.prompt,
        )!;
      const [a1, b1, c1, b2] = [1, 2, 3, 4].map((i) => Number(m![i]));
      const c2 = n(m[5]!),
        dd = (m[6] === "−" ? 1 : -1) * Number(m[7]);
      const x0 = (c1! + b1! * dd) / (a1! + b1!),
        y0 = x0 - dd;
      expect(n(String(q.answer))).toBeCloseTo((c2 + b2! * y0) / x0, 9);

      q = make("best-fit-change-interpretation", seed);
      m = /y = ([\d.]+)x \+ (\d+)[\s\S]*predicted increase of ([\d.]+)/.exec(q.prompt)!;
      expect(Number(q.answer)).toBeCloseTo(Number(m[3]) / Number(m[1]), 9);

      q = make("margin-of-error-greatest-count", seed);
      m =
        /of the ([\d,]+) [\s\S]*found that (\d+)%[\s\S]*margin of error for this estimate is (\d+)/.exec(
          q.prompt,
        )!;
      expect(n(String(q.answer))).toBe(((Number(m[2]) + Number(m[3])) * n(m[1]!)) / 100);

      q = make("sine-hypotenuse-adjacent-leg", seed);
      m = /sin A = (\d+)\/(\d+)\./.exec(q.prompt)!;
      if (q.figure?.kind !== "right-triangle") throw new Error("triangle expected");
      expect(q.prompt).not.toMatch(/AB = /);
      const ab = Number(q.figure.hypotenuse),
        opp = (ab * Number(m[1])) / Number(m[2]);
      expect(Number(q.answer)).toBeCloseTo(Math.sqrt(ab * ab - opp * opp), 9);

      q = make("circle-center-through-point", seed);
      m = /center at \((−?\d+), (−?\d+)\) and passes through the point \((−?\d+), (−?\d+)\)/.exec(
        q.prompt,
      )!;
      const [ch, ck, qx, qy] = [1, 2, 3, 4].map((i) => n(m![i]!));
      const r2 = (qx! - ch!) ** 2 + (qy! - ck!) ** 2;
      const ans = String(q.answer);
      expect(ans.endsWith(`= ${r2}`)).toBe(true);
      expect(ans).toContain(ch! > 0 ? `x − ${ch}` : `x + ${-ch!}`);
      expect(ans).toContain(ck! > 0 ? `y − ${ck}` : `y + ${-ck!}`);

      q = make("exponential-table-equation", seed);
      if (q.figure?.kind !== "table") throw new Error("table expected");
      const fv = q.figure.rows.map((r) => Number(r.values[0]));
      expect(String(q.answer)).toBe(`f(x) = ${fv[0]}(${fv[1]! / fv[0]!})ˣ`);
      for (let i = 1; i < 4; i++) expect(fv[i]! / fv[i - 1]!).toBeCloseTo(fv[1]! / fv[0]!, 9);

      q = make("vertex-form-shift-evaluate", seed);
      m =
        /f\(x\) = \(x ([−+]) (\d+)\)² ([−+]) (\d+)\. Translating the graph of y = f\(x\) left (\d+) units and down (\d+) units/.exec(
          q.prompt,
        )!;
      const vh = (m[1] === "−" ? 1 : -1) * Number(m[2]),
        vk = (m[3] === "−" ? -1 : 1) * Number(m[4]);
      const g = (x: number) => (x + Number(m![5]) - vh) ** 2 + vk - Number(m![6]);
      expect(n(String(q.answer))).toBe(g(0));
    }
  });

  it("rotates in once per twelve-test cycle on its own route, at its home only", () => {
    const sitting = (n: number, hard: boolean) => {
      let exam = prepareRealisticExam(
        hard ? createFreshExam(n, 0) : createAdaptiveExam("full", n, 0),
        22,
      );
      for (let g = 0; exam.stage < 5 && g < 10; g++) {
        for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = hard ? q.answer : "x";
        exam = advanceExam(exam, 0);
      }
      return [exam.modules[3] ?? [], exam.modules[4] ?? []] as ExamQuestion[][];
    };
    const familyOf = (q: ExamQuestion) => /satfam~([^~]+)~/.exec(q.id)?.[1] ?? "";
    for (const hard of [true, false]) {
      const seen = new Map<string, number>();
      for (let n = 1; n <= 12; n++) {
        const [m1, m2] = sitting(n, hard);
        for (const q of m1!) expect(V22_R7_HOMES.has(familyOf(q))).toBe(false);
        for (const q of m2!) {
          const home = V22_R7_HOMES.get(familyOf(q));
          if (!home) continue;
          expect(home.hard).toBe(hard);
          seen.set(familyOf(q), (seen.get(familyOf(q)) ?? 0) + 1);
        }
      }
      for (const [key, home] of V22_R7_HOMES)
        if (home.hard === hard && key !== "v22-rational-equation-extraneous")
          expect(seen.get(key), key).toBe(1);
    }
  }, 900000);
});
