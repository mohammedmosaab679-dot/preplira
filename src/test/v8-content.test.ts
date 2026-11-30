import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { testedConcept } from "@/lib/exam-realism-v8";
import { familyShape } from "@/lib/math-shapes";
import { rwType } from "@/lib/realism-audit";
import { V8_DATA } from "@/lib/v8-data";
import { V8_GRAMMAR } from "@/lib/v8-grammar";
import { V8_LANGUAGE } from "@/lib/v8-language";
import { V8_LONG_READING } from "@/lib/v8-long-reading";
import { V8_MATH } from "@/lib/v8-math";
import { V8_READING } from "@/lib/v8-reading";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const NEW = [...V8_READING, ...V8_LONG_READING, ...V8_LANGUAGE, ...V8_GRAMMAR, ...V8_DATA];

describe("v8 English content", () => {
  it("is well formed and mixes lengths", () => {
    expect(new Set(NEW.map((q) => q.id)).size).toBe(NEW.length);
    expect(new Set(NEW.map((q) => q.passage)).size).toBe(NEW.length);
    for (const q of NEW) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(25);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      for (const c of q.choices) expect(words(c), q.id).toBeLessThanOrEqual(50);
      expect(q.explanation.length, q.id).toBeGreaterThan(20);
      // Choices are reordered, so nothing may refer to a position or letter.
      expect(q.explanation, q.id).not.toMatch(
        /\b(first|second|third|fourth|last) (choice|option)|[Cc]hoice [A-D]\b/,
      );
    }
    const reading = [...V8_READING, ...V8_LONG_READING];
    expect(reading.filter((q) => words(q.passage) >= 95).length).toBeGreaterThanOrEqual(45);
    expect(reading.filter((q) => words(q.passage) < 80).length).toBeGreaterThanOrEqual(8);
  });
  it("quotes data that the display contains", () => {
    for (const q of V8_DATA) {
      const figure = q.figure!;
      const values =
        figure.kind === "table"
          ? figure.rows.flatMap((row) => [Number(row.label), ...row.values.map(Number)])
          : figure.kind === "bars"
            ? figure.bars.map((bar) => bar.value)
            : [];
      const known = new Set(values);
      // Percent values stated in the correct choice must be read from the display.
      const correct = q.choices[Number(q.answer)]!;
      for (const [, n] of correct.matchAll(/(?<![\d.,])(\d+(?:\.\d+)?) percent(?!age)/g))
        expect(known.has(Number(n)), `${q.id} ${n}`).toBe(true);
    }
  });
});

// Re-solves each family from the numbers a student reads.
const nums = (text: string) =>
  (
    text
      .replace(/−\s?(?=\d)/g, "-")
      .replace(/(\d),(?=\d{3})/g, "$1")
      .match(/-?\d+(?:\.\d+)?/g) ?? []
  ).map(Number);
const SOLVE: Record<string, (n: number[], prompt: string) => number> = {
  "v8-tanks-ratio": ([a, p, q]) => a! - p! * (a! / (p! + 2 * q!)),
  "v8-ticket-relation": ([s, a, e, cost]) => {
    for (let x = 0; x < 500; x++) if (a! * x + s! * (2 * x + e!) === cost) return 2 * x + e!;
    return NaN;
  },
  "v8-intercept-triangle": ([x, y]) => (y! + x! / 2) ** 2,
  "v8-tolerance-product": ([lo, hi]) => ((lo! + hi!) / 2) * ((hi! - lo!) / 2),
  "v8-compound-count": ([lo, p, q, hi]) => {
    let count = 0;
    for (let x = -200; x <= 200; x++) if (lo! < p! * x + q! && p! * x + q! <= hi!) count++;
    return count;
  },
  "v8-swapped-coefficients": ([a, b, m, , , k]) => {
    const det = a! * a! - b! * b!;
    const x = (m! * a! - k! * b!) / det;
    const y = (k! * a! - m! * b!) / det;
    return Math.round(x * x - y * y);
  },
  "v8-commission-line": (n) => {
    const [, s1, p1, s2, p2, p3] = n;
    return s2! + ((p3! - p2!) * (s2! - s1!)) / (p2! - p1!);
  },
  "v8-difference-function": ([gap, rise, p, q, m]) => q! + (rise! / gap!) * (m! - p!),
  "v8-catch-up": ([u, h, v]) => (v! * u! * h!) / (v! - u!),
  "v8-both-sides": (n, prompt) => {
    const m = /(\d+)x − (\d+) = (\d+)x ([+−]) (\d+)/.exec(prompt)!;
    const d = Number(m[5]) * (m[4] === "−" ? -1 : 1);
    return (d + Number(m[2])) / (Number(m[1]) - Number(m[3]));
  },
  "v8-monthly-charge": ([j, total, n]) => (total! - j!) / n!,
  "v8-intercepts-minimum": ([s, , t, , , y]) => {
    const k = y! / (s! * t!);
    const mid = (s! + t!) / 2;
    return k * (mid - s!) * (mid - t!);
  },
  "v8-exponent-system": (_n, prompt) => {
    const sum = Number(/= 2\^(\d+) and/.exec(prompt)![1]);
    const m = /4\^x\/2\^y = (1\/)?2\^(\d+)/.exec(prompt)!;
    const diff = Number(m[2]) * (m[1] ? -1 : 1);
    const x = (sum + diff) / 3;
    return x * (sum - x);
  },
  "v8-no-real-least": (_n, prompt) => {
    const m = /(\d+)x² − (\d+)x/.exec(prompt)!;
    for (let c = -50; c < 2000; c++) if (Number(m[2]) ** 2 - 4 * Number(m[1]) * c < 0) return c;
    return NaN;
  },
  "v8-percent-chain": ([up, down, final]) =>
    Math.round((final! / ((1 + up! / 100) * (1 - down! / 100))) * 1e6) / 1e6,
  "v8-plausible-greatest": ([population, p, m]) => (population! * (p! + m!)) / 100,
  "v8-missing-group-mean": ([all, some, mean, total, rest]) =>
    (all! * total! - some! * mean!) / rest!,
  "v8-fill-time": ([w, l, d, rate]) => (w! * l! * d! * 1000) / (rate! * 60),
  "v8-overlap-probability": ([a, b, c]) => c! / (a! + b! - c!),
  "v8-area-to-perimeter": ([a, b, p]) => Math.round(p! * Math.sqrt(b! / a!) * 1e6) / 1e6,
  "v8-recast-cones": ([r, h, s, k]) => Math.round((r! * r! * h!) / ((s! * s! * k!) / 3)),
};
const value = (text: string) => {
  const [a, b] = text.replace(/−/g, "-").split("/").map(Number);
  return b === undefined ? a! : a! / b;
};

describe("v8 Math families", () => {
  it.each(V8_MATH.map((f) => [f.id, f] as const))("%s has a correct key", (id, f) => {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    let built = 0;
    for (let variant = 1; variant <= 300; variant++) {
      const q = shape.make(variant, f.difficulty, variant % 2 === 0);
      if (!q) continue;
      built++;
      const key = q.input === "number" ? q.answer : q.choices[Number(q.answer)]!;
      const solved = SOLVE[id]!(nums(q.prompt), q.prompt);
      expect(Math.abs(value(key) - solved), `${q.prompt} key ${key} solved ${solved}`).toBeLessThan(
        1e-6,
      );
      if (q.input === "choice") {
        expect(new Set(q.choices.map((c) => c.trim())).size).toBe(4);
        expect(q.choices.filter((c) => Math.abs(value(c) - solved) < 1e-9)).toHaveLength(1);
      }
    }
    expect(built).toBeGreaterThan(250);
  });
});

describe("v8 tests", { timeout: 900000 }, () => {
  function sit(start: ExamState, strong: boolean) {
    let exam = prepareRealisticExam(start, 8);
    const modules: Record<number, ExamQuestion[]> = {};
    while (exam.stage < 5) {
      modules[exam.stage] = exam.modules[exam.stage] ?? [];
      for (const q of modules[exam.stage]!) exam.answers[q.id] = strong ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return modules;
  }
  const sittings = Array.from({ length: 10 }, (_, i) => i + 1).flatMap((n) => [
    { strong: true, m: sit(createFreeExam("full", n, 0), true) },
    { strong: true, m: sit(createFreeExam("full", n * 61, 0), true) },
    { strong: false, m: sit(createAdaptiveExam("full", n * 17, 0), false) },
    { strong: true, m: sit(createFreshExam(n * 15, 0), true) },
  ]);
  const english = (m: Record<number, ExamQuestion[]>) => [...m[0]!, ...m[1]!];

  it("keeps every English domain inside the published ranges", () => {
    for (const { m } of sittings) {
      const counts = [0, 0, 0, 0];
      for (const q of english(m)) {
        const t = rwType(q);
        counts[
          ["words", "structure", "cross-text"].includes(t)
            ? 0
            : ["boundaries", "form"].includes(t)
              ? 2
              : ["transition", "synthesis"].includes(t)
                ? 3
                : 1
        ]!++;
      }
      const ranges = [
        [13, 15],
        [12, 14],
        [11, 15],
        [8, 12],
      ];
      counts.forEach((c, i) => {
        expect(c).toBeGreaterThanOrEqual(ranges[i]![0]!);
        expect(c).toBeLessThanOrEqual(ranges[i]![1]!);
      });
    }
  });
  it("mixes long and short reading passages", () => {
    for (const { strong, m } of sittings.filter((s) => s.strong)) {
      void strong;
      const long = (stage: number) => m[stage]!.filter((q) => words(q.passage) >= 95).length;
      expect(long(1)).toBeGreaterThanOrEqual(5);
      expect(long(1)).toBeLessThanOrEqual(10);
      expect(long(0)).toBeGreaterThanOrEqual(2);
      expect(long(0)).toBeLessThan(long(1));
    }
  });
  it("varies grammar rules and transitions", () => {
    for (const { m } of sittings)
      for (const stage of [0, 1]) {
        const counts = new Map<string, number>();
        for (const q of m[stage]!) {
          const c = testedConcept(q);
          if (c) counts.set(c, (counts.get(c) ?? 0) + 1);
        }
        for (const [concept, count] of counts) expect(count, concept).toBeLessThanOrEqual(2);
        const transitions = m[stage]!.filter((q) => rwType(q) === "transition").map((q) =>
          q.choices[Number(q.answer)]!.toLowerCase().replace(/,/g, ""),
        );
        expect(new Set(transitions).size).toBe(transitions.length);
      }
  });
  it("has no throwaway choices and a balanced answer key", () => {
    const all = sittings.flatMap(({ m }) => english(m));
    for (const q of all)
      expect(q.choices.join(" ")).not.toMatch(
        /superior in every possible respect|Neither project recorded|obtained identical results/,
      );
    for (const p of ["0", "1", "2", "3"]) {
      const share = all.filter((q) => q.answer === p).length / all.length;
      expect(share).toBeGreaterThan(0.23);
      expect(share).toBeLessThan(0.27);
    }
    // A noticeably longest choice should be right no more often than chance.
    const noticeable = all.filter((q) => {
      const lengths = q.choices.map((c) => c.length).sort((a, b) => b - a);
      return lengths[0]! > 30 && lengths[0]! >= lengths[1]! * 1.15;
    });
    const right = noticeable.filter(
      (q) => q.choices[Number(q.answer)]!.length === Math.max(...q.choices.map((c) => c.length)),
    ).length;
    if (process.env["V8_REPORT"]) console.log("longest cue", right, noticeable.length, all.length);
    expect(right / all.length).toBeLessThan(0.15);
  });
  it("shows few English repeats across consecutive tests", () => {
    const seen = new Set<string>();
    let repeats = 0;
    for (let n = 1; n <= 6; n++)
      for (const q of english(sit(createFreeExam("full", n, 0), true))) {
        if (seen.has(q.passage + q.prompt)) repeats++;
        seen.add(q.passage + q.prompt);
      }
    expect(repeats / (6 * 54)).toBeLessThan(0.2);
  });
  it("uses typographic minus signs in Math", () => {
    for (const { m } of sittings)
      for (const q of [...m[3]!, ...m[4]!])
        expect([q.prompt, ...q.choices].join(" "), q.id).not.toMatch(/(^|[\s(=])-\d|[^\w.)]1x/);
  });
});
