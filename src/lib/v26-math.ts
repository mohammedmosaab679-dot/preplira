import type { ExamFigure } from "./exam-bank";
import { F, Q, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Realism v26 (Claude): eight original Module 2 structures that each need three or more linked steps.
 * Codex's v25 review kept the structures that combine a read value with a second idea (a figure plus a
 * calculation, symmetry plus evaluation) as advanced and demoted one-formula items, so every family here
 * chains ideas: a quadratic from its roots, an exponential from two readings, an estimated mean from a
 * histogram, a transformed median from a box plot, the greatest rise in a line graph as a percent, a
 * symmetric system, a mean with one value removed, and a sector from its arc. Proposed label "advanced";
 * Codex reviews labels. Every distractor is one named mistake. Figures show only prompt data. Used only
 * by v26 (exam-realism-v2.ts), so older versions never see them.
 */
// Routine weighted means, graph/percent procedures, system addition, and sector formulas.
const STANDARD_V26 = new Set([
  "histogram-estimated-mean",
  "box-plot-median-after-two-changes",
  "line-graph-greatest-rise-percent",
  "symmetric-system-sum",
  "sector-area-from-arc-length",
]);
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, STANDARD_V26.has(id) ? "s" : "a", (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v26-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v26-${id}: duplicate distractor`);
    return q;
  }),
  id: `v26-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean, tries = 400): T {
  for (let i = 0; i < tries; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  return gen();
}
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] as const;
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));

export const V26_MATH: ShapeFamily[] = [
  // Advanced Math: x-intercepts and one more point fix the parabola; the question asks for its vertex height
  G("parabola-roots-point-vertex-height", 1, (r) => {
    const { r1, r2, a } = draw(
      () => ({
        r1: r.int(-5, 1),
        r2: r.int(2, 7),
        a: r.pick([-3, -2, -1, 1, 2, 3] as const),
      }),
      (d) => {
        const m = (d.r1 + d.r2) / 2;
        const h = (d.r2 - d.r1) / 2;
        const ans = -d.a * h * h;
        const c = d.a * d.r1 * d.r2;
        return (
          (d.r1 + d.r2) % 2 === 0 &&
          d.r1 !== 0 &&
          d.r2 !== 0 &&
          c !== 0 &&
          new Set([ans, c, m, d.a, -d.a * (d.r2 - d.r1) ** 2]).size === 5
        );
      },
      2000,
    );
    const m = (r1 + r2) / 2;
    const h = (r2 - r1) / 2;
    const answer = -a * h * h;
    const c = a * r1 * r2;
    const wrong = [c, m, -a * (r2 - r1) ** 2];
    return Q(
      `A parabola in the xy-plane has x-intercepts at (${signed(r1)}, 0) and (${signed(r2)}, 0) and passes through the point (0, ${signed(c)}). What is the y-coordinate of the vertex of the parabola?`,
      signed(answer),
      wrong.map(signed),
      `A parabola with x-intercepts ${signed(r1)} and ${signed(r2)} can be written y = a(x ${r1 < 0 ? "+" : "−"} ${Math.abs(r1)})(x ${r2 < 0 ? "+" : "−"} ${Math.abs(r2)}). At x = 0 this gives ${signed(c)} = a(${signed(-r1)})(${signed(-r2)}), so a = ${signed(a)}. The vertex lies halfway between the intercepts, at x = ${signed(m)}, where y = ${signed(a)}(${signed(m - r1)})(${signed(m - r2)}) = ${signed(answer)}. The point's y-value ${signed(c)} is the y-intercept, ${signed(m)} is the vertex's x-coordinate, and ${signed(wrong[2]!)} uses the full distance between the intercepts instead of half of it.`,
      a * (0 - r1) * (0 - r2) === c &&
        a * (m - r1) * (m - r2) === answer &&
        new Set([answer, ...wrong]).size === 4,
    );
  }),
  // Advanced Math: an exponential function from two readings three steps apart
  G("exponential-two-readings-initial", 1, (r) => {
    const { a, b } = draw(
      () => ({ a: r.pick([2, 3, 4, 5, 6, 7] as const), b: r.pick([2, 3] as const) }),
      (d) => new Set([d.a, d.b, d.b ** 3, d.a * d.b]).size === 4,
    );
    const f2 = a * b ** 2;
    const f5 = a * b ** 5;
    const ctx = r.pick([
      { what: "The number of bacteria in a culture", unit: "thousand", when: "hours" },
      { what: "The number of subscribers to a channel", unit: "hundred", when: "weeks" },
      { what: "The value of an investment", unit: "hundred dollars", when: "years" },
    ] as const);
    return Q(
      `${ctx.what}, in ${ctx.unit === "thousand" ? "thousands" : ctx.unit === "hundred" ? "hundreds" : "hundreds of dollars"}, is modeled by f(t) = a·b^t, where t is the number of ${ctx.when} after the start and a and b are positive constants. The model gives f(2) = ${f2} and f(5) = ${f5}. What is the value of f(0)?`,
      a,
      [a * b, b, b ** 3],
      `Dividing f(5) by f(2) removes a: b³ = ${f5}/${f2} = ${b ** 3}, so b = ${b}. Then f(2) = a·${b}² = ${f2} gives a = ${a}, and f(0) = a·b⁰ = ${a}. The value ${a * b} is f(1), which stops one step short; ${b} is only the growth factor; and ${b ** 3} is the ratio of the two readings before the cube root is taken.`,
      f2 === a * b * b && f5 === a * b ** 5 && f5 / f2 === b ** 3 && new Set([a, a * b, b, b ** 3]).size === 4,
    );
  }),
  // Probability and Statistics (histogram): an estimated mean from bar midpoints
  G("histogram-estimated-mean", 2, (r) => {
    const ctx = r.pick([
      { who: "heights, in centimeters,", start: 140, width: 10, xLabel: "Height (centimeters)", n: "students" },
      { who: "commute times, in minutes,", start: 0, width: 10, xLabel: "Commute time (minutes)", n: "employees" },
      { who: "masses, in grams,", start: 200, width: 20, xLabel: "Mass (grams)", n: "parcels" },
    ] as const);
    const { counts } = draw(
      () => ({ counts: Array.from({ length: 5 }, () => r.int(2, 12)) }),
      ({ counts: c }) => {
        const total = c.reduce((s, v) => s + v, 0);
        const mids = c.map((_, k) => ctx.start + k * ctx.width + ctx.width / 2);
        const sum = c.reduce((s, v, k) => s + v * mids[k]!, 0);
        const lows = c.reduce((s, v, k) => s + v * (ctx.start + k * ctx.width), 0);
        const plain = mids.reduce((s, v) => s + v, 0) / 5;
        const tall = c.indexOf(Math.max(...c));
        const ans = sum / total;
        return (
          [20, 25, 30, 40, 50].includes(total) &&
          Number.isInteger(ans) &&
          Number.isInteger(lows / total) &&
          Number.isInteger(plain) &&
          c.filter((v) => v === Math.max(...c)).length === 1 &&
          new Set([ans, lows / total, plain, mids[tall]!]).size === 4
        );
      },
      6000,
    );
    const total = counts.reduce((s, v) => s + v, 0);
    const edges = Array.from({ length: 6 }, (_, k) => ctx.start + k * ctx.width);
    const mids = counts.map((_, k) => ctx.start + k * ctx.width + ctx.width / 2);
    const answer = counts.reduce((s, v, k) => s + v * mids[k]!, 0) / total;
    const lows = counts.reduce((s, v, k) => s + v * edges[k]!, 0) / total;
    const plain = mids.reduce((s, v) => s + v, 0) / 5;
    const tall = mids[counts.indexOf(Math.max(...counts))]!;
    const figure: ExamFigure = {
      kind: "histogram",
      title: `Distribution of ${ctx.who.replace(/,$/, "")}`,
      xLabel: ctx.xLabel,
      yLabel: `Number of ${ctx.n}`,
      edges,
      counts,
    };
    return Q(
      `The histogram shows the distribution of ${ctx.who} for ${total} ${ctx.n}. Using the midpoint of each interval to represent every value in it, what is the estimated mean of the data?`,
      answer,
      [lows, plain, tall],
      `Each interval is represented by its midpoint, ${mids.join(", ")}, and each midpoint is weighted by its count, ${counts.join(", ")}. The weighted sum is ${counts.reduce((s, v, k) => s + v * mids[k]!, 0)}, and dividing by the ${total} values gives ${answer}. Using the lower edge of each interval gives ${lows}, averaging the midpoints without weighting gives ${plain}, and ${tall} is only the midpoint of the tallest bar.`,
      Number.isInteger(answer) &&
        counts.reduce((s, v) => s + v, 0) === total &&
        new Set([answer, lows, plain, tall]).size === 4,
      figure,
    );
  }),
  // Probability and Statistics (box plot): a median after two successive changes to every value
  G("box-plot-median-after-two-changes", 2, (r) => {
    const { med, q1, q3, lo, hi, add } = draw(
      () => {
        const m = r.pick([60, 65, 70, 75, 80] as const);
        return {
          med: m,
          q1: m - r.pick([10, 15, 20] as const),
          q3: m + r.pick([10, 15] as const),
          lo: m - r.pick([25, 30, 35] as const),
          hi: m + r.pick([20, 25] as const),
          add: r.pick([5, 10, 15] as const),
        };
      },
      (d) =>
        d.lo >= 20 && d.hi <= 100 && d.lo < d.q1 && d.q3 < d.hi && new Set([
          d.med * 1.2 + d.add,
          d.med * 1.2,
          (d.med + d.add) * 1.2,
          d.med + d.add + 20,
        ]).size === 4,
    );
    const ctx = r.pick([
      { who: "students", what: "scores on a placement test" },
      { who: "applicants", what: "scores on a screening exam" },
    ] as const);
    const answer = med * 1.2 + add;
    const figure: ExamFigure = {
      kind: "boxplot",
      title: `Distribution of ${ctx.what}`,
      axisLabel: "Score",
      axis: { min: 10, max: 110, step: 10 },
      boxes: [{ label: "Scores", values: [lo, q1, med, q3, hi] }],
    };
    return Q(
      `The box plot shows the distribution of ${ctx.what} for a group of ${ctx.who}. Each score is increased by 20 percent, and then ${add} points are added to the result. What is the median of the new scores?`,
      answer,
      [med * 1.2, (med + add) * 1.2, med + add + 20],
      `The median of the original scores is ${med}, read from the line inside the box. Increasing by 20 percent multiplies every score by 1.2, giving ${med * 1.2}, and adding ${add} points to each result gives ${answer}; the median moves the same way as every score. Leaving out the added points gives ${med * 1.2}, adding the points before the percent increase gives ${(med + add) * 1.2}, and treating 20 percent as 20 points gives ${med + add + 20}.`,
      Number.isInteger(answer) && Math.abs(answer - (med * 1.2 + add)) < 1e-9,
      figure,
    );
  }),
  // Probability and Statistics (line graph): the greatest month-to-month rise, as a percent of the earlier month
  G("line-graph-greatest-rise-percent", 2, (r) => {
    const values = draw(
      () => MONTHS.map(() => r.int(2, 15) * 10),
      (v) => {
        const rises = v.slice(1).map((x, k) => x - v[k]!);
        const best = Math.max(...rises);
        const at = rises.indexOf(best);
        if (best <= 0 || rises.filter((x) => x === best).length !== 1) return false;
        const from = v[at]!;
        const to = v[at + 1]!;
        const pct = (100 * best) / from;
        const ofNew = (100 * best) / to;
        const whole = (100 * (v[5]! - v[0]!)) / v[0]!;
        return (
          Number.isInteger(pct) &&
          Number.isInteger(ofNew) &&
          Number.isInteger(whole) &&
          whole > 0 &&
          new Set([pct, ofNew, best, whole]).size === 4
        );
      },
      8000,
    );
    const rises = values.slice(1).map((x, k) => x - values[k]!);
    const best = Math.max(...rises);
    const at = rises.indexOf(best);
    const pct = (100 * best) / values[at]!;
    const ofNew = (100 * best) / values[at + 1]!;
    const whole = (100 * (values[5]! - values[0]!)) / values[0]!;
    const ctx = r.pick([
      { what: "monthly sales of a bookstore, in hundreds of dollars,", unit: "Sales (hundreds of dollars)" },
      { what: "the number of visitors to a park each month, in hundreds,", unit: "Visitors (hundreds)" },
    ] as const);
    const figure: ExamFigure = {
      kind: "line",
      title: ctx.unit,
      xLabel: "Month",
      yLabel: ctx.unit,
      points: MONTHS.map((label, k) => ({ label, value: values[k]! })),
      yStep: 20,
    };
    return Q(
      `The graph shows ${ctx.what} from January through June. Considering each pair of consecutive months, by what percent of the earlier month's value did the value increase over the interval with the greatest increase?`,
      `${pct}%`,
      [`${ofNew}%`, `${best}%`, `${whole}%`],
      `The month-to-month changes are ${rises.map(signed).join(", ")}, so the greatest increase, ${best}, came from ${MONTHS[at]} (${values[at]}) to ${MONTHS[at + 1]} (${values[at + 1]}). As a percent of the earlier month, ${best}/${values[at]} = ${pct / 100}, or ${pct}%. Measuring against the later month gives ${ofNew}%, reporting the raw increase as a percent gives ${best}%, and the change from January to June as a percent of January is ${whole}%.`,
      Number.isInteger(pct) && best > 0 && new Set([pct, ofNew, best, whole]).size === 4,
      figure,
    );
  }),
  // Algebra: a symmetric system, asked for the sum without solving for either unknown
  G("symmetric-system-sum", 0, (r) => {
    const { p, q, x, y } = draw(
      () => ({ p: r.int(2, 8), q: r.int(2, 9), x: r.int(2, 14), y: r.int(2, 14) }),
      (d) =>
        d.p !== d.q &&
        d.x !== d.y &&
        new Set([d.x + d.y, d.x - d.y, d.p * d.x + d.q * d.y + d.q * d.x + d.p * d.y, d.x * d.y]).size === 4,
    );
    const A = p * x + q * y;
    const B = q * x + p * y;
    const ctx = r.pick([
      { a: "adult tickets", b: "student tickets", ctx1: "At a theater, two groups bought tickets." },
      { a: "small boxes", b: "large boxes", ctx1: "A shipping company weighed two shipments." },
    ] as const);
    return Q(
      `For real numbers x and y, ${p}x + ${q}y = ${A} and ${q}x + ${p}y = ${B}. What is the value of x + y?`,
      x + y,
      [x - y, A + B, x * y],
      `Adding the two equations gives ${p + q}x + ${p + q}y = ${A + B}, so x + y = ${A + B}/${p + q} = ${x + y}, with no need to find x and y separately. Subtracting the equations gives ${p - q}(x − y) = ${A - B}, which yields x − y = ${x - y}, not the sum; ${A + B} is the result of adding the equations and forgetting to divide by ${p + q}; and ${x * y} is the product of the two values.`,
      p * x + q * y === A && q * x + p * y === B && (A + B) % (p + q) === 0 && (A + B) / (p + q) === x + y,
    );
  }),
  // Probability and Statistics: how many values a mean was taken over, from the effect of removing the greatest
  G("mean-after-removal-count", 2, (r) => {
    const { n, m2, d } = draw(
      () => ({ n: r.int(6, 15), m2: r.int(20, 60), d: r.int(2, 4) }),
      (v) => new Set([v.n, v.n - 1, v.n + 1, v.n * v.d]).size === 4,
    );
    const m = m2 + d;
    const greatest = m2 + n * d;
    const ctx = r.pick([
      { what: "A teacher records the scores of a quiz", unit: "points" },
      { what: "A farmer weighs the pumpkins in a field", unit: "kilograms" },
    ] as const);
    return Q(
      `${ctx.what}. The mean of all the values is ${m}. When the greatest value, ${greatest}, is removed, the mean of the remaining values is ${m2}. How many values were there before the greatest value was removed?`,
      n,
      [n - 1, n + 1, n * d],
      `With n values, the total is ${m}n, and after removing ${greatest} the remaining n − 1 values total ${m2}(n − 1). So ${m}n − ${greatest} = ${m2}(n − 1), which simplifies to ${d}n = ${greatest - m2}, and n = ${n}. The count after the removal is ${n - 1}, one more than the answer is ${n + 1}, and ${n * d} is the gap ${greatest} − ${m2} left unsimplified.`,
      m * n - greatest === m2 * (n - 1) && d * n === greatest - m2,
    );
  }),
  // Geometry and Trigonometry (sector): radius from the arc length, then the sector's area
  G("sector-area-from-arc-length", 3, (r) => {
    const { theta, rad } = draw(
      () => ({ theta: r.pick([60, 90, 120, 150, 180, 240, 270, 300] as const), rad: r.int(4, 24) }),
      (d) => {
        if (d.rad % 2 !== 0 && d.theta % 180 !== 0 && d.theta % 120 !== 0) return false;
        const c = (d.theta * d.rad) / 180;
        const area = (d.theta * d.rad * d.rad) / 360;
        return (
          Number.isInteger(c) &&
          Number.isInteger(area) &&
          new Set([area, c * c * (d.theta / 360), c * d.rad, d.rad * d.rad === area ? 2 * area : d.rad * d.rad]).size === 4 &&
          Number.isInteger(c * c * (d.theta / 360)) &&
          Math.PI * d.rad * d.rad !== area * Math.PI
        );
      },
      2000,
    );
    const c = (theta * rad) / 180;
    const area = (theta * rad * rad) / 360;
    const full = rad * rad;
    const wrong = [`${c * c * (theta / 360)}π`, `${c * rad}π`];
    const third = full === area ? 2 * area : full;
    return Q(
      `A sector of a circle has a central angle of ${theta}° and an arc length of ${c}π centimeters. What is the area, in square centimeters, of the sector?`,
      `${area}π`,
      [...wrong, `${third}π`],
      `The arc length is ${theta}/360 of the circumference, so ${c}π = (${theta}/360)(2πr), which gives r = ${rad}. The sector's area is (${theta}/360)(π)(${rad})² = ${area}π. Using the arc length ${c} as the radius gives ${wrong[0]}, multiplying ${c} by the radius gives ${wrong[1]}, and the area of the whole circle is ${full}π.`,
      Math.abs(((theta / 360) * 2 * rad - c) ) < 1e-9 && Math.abs((theta / 360) * rad * rad - area) < 1e-9 && new Set([`${area}π`, ...wrong, `${third}π`]).size === 4,
      { kind: "sector", radius: "", angle: theta },
    );
  }),
];
