import { expect, it } from "vitest";
import { isPackGeometryQuestion } from "@/lib/geometry-practice-questions";
import { isSolidGeometryQuestion } from "@/lib/solid-geometry-questions";
import { isCorrect } from "@/lib/exam-bank";
import { getPracticeQuestion, practicePromptKey, subjectPracticeBank } from "@/lib/practice-bank";
import { isReviewedPractice, isSourceAdaptation, REVIEWED_PRACTICE } from "@/lib/reviewed-practice";

it("makes the new authored questions visible in both banks and resolvable by ID", () => {
  expect(REVIEWED_PRACTICE).toHaveLength(394);
  expect(new Set(REVIEWED_PRACTICE.map(practicePromptKey)).size).toBe(394);
  for (const section of ["rw", "math"] as const) {
    const items = subjectPracticeBank(section).questions.filter(isReviewedPractice);
    expect(items.length).toBe(section === "rw" ? 184 : 210);
    for (const question of items) {
      expect(getPracticeQuestion(question.id)).toBe(question);
      expect(question.explanation).toBeTruthy();
      if (question.input === "choice") expect(new Set(question.choices).size).toBe(4);
    }
  }
});

it("checks the hard Math keys using the problem constraints", () => {
  const data = [12, 12, 12, 12, 12, 15, 15, 15, 15, 19, 19, 19, 19, 19, 24, 24, 24, 24];
  const median = (values: number[]) => (values[8]! + values[9]!) / 2;
  const candidates = Array.from({ length: 25 }, (_, c) => c).filter(
    (c) => 2 * c <= 24 - c && 8 * c + 3 * (24 - c) >= 100,
  );
  const independentAnswers: Record<string, number | string> = {
    "reciprocal-squares": 5 ** 2 + 8 ** 2,
    "cancelled-intersection": (4 + 4 - 20) / 4,
    "root-distance": ((18 - 8) / 2) * ((18 + 8) / 2) - (18 - 8) / 2,
    "quadratic-height": 27 + (8 - 5) ** 2,
    "incircle-complement": ((15 + 20 - Math.hypot(15, 20)) / 2) ** 2,
    "similarity-strip": 30 * Math.sqrt(45 / (45 + 80)),
    "trig-product": 10 * Math.sqrt(26 ** 2 - 10 ** 2),
    "center-shift": 6 ** 2 + 4 ** 2 - 3 - (12 / 2) ** 2,
    "fee-and-seat": (4 * 695 - 10 * 265) / (4 * 3 - 10),
    "integer-feasibility": candidates[0]!,
    "median-transfer": median(data) - median([12, 12, ...data.slice(0, -2)]),
    "pooled-probability": (24 - 10) / 24,
    "two-sensors": 144 - (192 - 144) * (6 / 4),
    "capacity-two-routes": Array.from({ length: 15 }, (_, n) => n)
      .filter((n) => n >= 3 && 6 * n + 10 * (14 - n) >= 104)
      .at(-1)!,
    "blank-in-system": (4 + 10) * (9 / -6),
    "line-via-midpoint": 11 - ((4 - 11) / (5 - -4)) * -4,
    "tickets-capacity": (160 * 14 - (1790 + 125)) / (14 - 9),
    "tape-overlap": (59.25 + 17 * 0.75) / 18,
    "line-inequality": Math.floor(8 + (50 - 33) / (21 / 6)) + 1,
    "lab-budget": 72 + (3120 - 2608) / ((2608 - 2160) / (72 - 58)),
    "absolute-branches": ((7 + 2) / (2 - 1)) * ((7 - 2) / (2 + 1)),
    "equal-area-parabola": Math.sqrt(4 / 4) * (1 + 4),
    "polynomial-divisibility": -30 / (2 * -3),
    "exponent-offset": Math.log2(9) / Math.log2(3),
    "parabola-tangent": (4 - -2) ** 2 / -4 + 7,
    "extrapolated-decay": 75 ** 2 / 125,
    "rational-rate": Array.from({ length: 12 }, (_, i) => i + 1).find(
      (x) => Math.abs(1 / x + 1 / (x + 6) - 1 / 4) < 1e-9,
    )!,
    "translated-vertex": 8 - 3 - Math.sqrt(8 / 2),
    "complementary-elevation": 12 * (5 / 3) ** 2,
    "two-circles": 2 * (21 / 3) * 2,
    "parallel-slice": Math.sqrt(81) * (5 / 3),
    "arc-clock": 180 - (5 / (2 * 18)) * 180,
    "point-to-line": ((6 - -2) * 3) / 2,
    "circumscribed-rectangle": (26 ** 2 - 14 ** 2) / 2,
    "altitude-foot": ((4 + 16) * Math.sqrt(4 * 16)) / 2,
    "cylinder-deployment": 16 * (9 / 6) ** 2,
    "missing-measurement": (12 * 17 - 9 + 15 - 23) / 11,
    "frequency-doubling": [...Array(7).fill(2), ...Array(4).fill(5), ...Array(10).fill(9)][10],
    "relative-error-poll": 56 - 4 - (47 + 3),
    "balanced-groups": 24 - 5 * (18 / 30),
    "sample-difference": (100 * ((120 + 80) * 0.25 - 120 * 0.3)) / 80,
    "regression-residual": 60 - (31 + ((12 - 4) * (49 - 31)) / (10 - 4)),
    "two-step-discount": 252 / (1.25 * 0.84),
    "concentration-swap": (100 * (0.3 * 50 - 0.24 * (50 - 10))) / 10,
    "printer-break-even": 301,
    "weighted-hours": (252 * (8 / 7) - 14 * 18) / (24 - 18),
    "sensor-reversal": 15 + (110 - 71) / ((71 - 19) / 20),
    "parameter-signed": -4 * (9 / 3),
    "score-average-threshold": 3 * 85 - 76 - 88,
    "bus-two-depots": (60 * (147 - 42 / 2)) / (42 + 48),
    "batch-constraints": Math.floor((82 - 26 * 2) / (5 - 2)),
    "rescale-line": (30 - 12) / (2 * (15 / 10)),
    "radical-domain": (8 / 2) ** 2 - 3,
    "cubic-shift-factor": 3 ** 2 + (-2) ** 2,
    "equal-output-markers": 59 + 3 * ((5 - 3) ** 2 - (8 - 3) ** 2),
    "nested-inverse": 2 * (7 / 3) - 5 - (-5 + 7) / 3,
    "exponential-gap": 1800 ** 2 / 450 - (550 + 4 * 300),
    "quadratic-domain-maximum": Math.max(
      ...Array.from({ length: 5 }, (_, i) => 52 - 2 * (i + 1 - 7) ** 2),
    ),
    "inverse-square-model": 3 / (Math.sqrt(64 / 16) - 1),
    "fraction-equivalence": 4 + 1 + 4 * 3,
    "pole-and-shadow": 14 * (1.8 / 2.4) - 1.5,
    "radius-from-two-points": 5 + 36 / 20,
    "triangle-median-area": 72 / (2 * 3),
    "annular-sector": (14 ** 2 - 8 ** 2) * (90 / 360),
    "similar-solids": 24 * (3 / 4),
    "coordinates-trapezoid": ((10 + 4) / 2) * 6,
    "right-angle-slope": (2 - 0) * (6 - 2),
    "grid-scaled-perimeter": 4 * Math.sqrt(9 * 16) * (65 / 50),
    "frequency-quartile": (12 + 14 - (12 + 13)) / 2,
    "mixture-consecutive-loss": 234 / (0.9 * 0.65),
    "rate-weighting": (18 + 12) / (18 / 24 + 15 / 60 + 12 / 16),
    "stratified-estimate": 60 * 0.35 + 40 * 0.5,
    "frequency-outlier": 21 * 35 - 20 * 32,
    "sampling-difference": (66 - (90 - 54) * 0.75) / 54,
  };
  const actual = REVIEWED_PRACTICE.filter(
    (q) =>
      q.section === "math" &&
      !isSourceAdaptation(q) &&
      !isSolidGeometryQuestion(q.id) &&
      !isPackGeometryQuestion(q.id),
  );
  expect(actual).toHaveLength(Object.keys(independentAnswers).length);
  for (const question of actual) {
    const expected = independentAnswers[question.id.replace("reviewed-math-", "")];
    if (question.input === "choice") {
      const keyed = question.choices[Number(question.answer)]!;
      const [numerator, denominator = "1"] = keyed.split("/");
      expect(Number(numerator) / Number(denominator), question.id).toBeCloseTo(Number(expected), 6);
    } else {
      expect(
        isCorrect(
          question,
          typeof expected === "number" && !Number.isInteger(expected)
            ? expected.toFixed(5)
            : String(expected),
        ),
        question.id,
      ).toBe(true);
    }
  }
});
