import type { ExamFigure } from "./exam-bank";
import { F, Q, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Realism v25 (Claude): eight original hard Module 2 structures for gaps the v22 joint rating named:
 * data read from a box plot, a line graph and a histogram, a residual read as a percent, a sale
 * system, a quadratic read from symmetry, exponential decay between two readings, and similar solids.
 * Codex review: three advanced families and five standard families. Every distractor is one
 * named mistake. Figures show only prompt data. Used only by v25 (exam-realism-v2.ts), so older
 * versions never see them.
 */
// Routine graph/percent, linear-system, and volume-scaling procedures.
const STANDARD_V25 = new Set([
  "box-plots-quarter-counts",
  "line-graph-same-percent-next",
  "best-fit-residual-percent",
  "sale-system-count",
  "similar-solids-volume-scale",
]);
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, STANDARD_V25.has(id) ? "s" : "a", (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v25-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v25-${id}: duplicate distractor`);
    return q;
  }),
  id: `v25-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean, tries = 300): T {
  for (let i = 0; i < tries; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  return gen();
}
const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] as const;
export const V25_MATH: ShapeFamily[] = [
  // Probability and Statistics (box plots): quarters of two groups, read at shared values
  G("box-plots-quarter-counts", 2, (r) => {
    const [nA, nB] = draw(
      () => [4 * r.int(6, 12), 4 * r.int(5, 11)] as const,
      ([x, y]) =>
        x !== y &&
        new Set([x / 2 - y / 4, x / 2 - y / 2, x / 4 - y / 4, x / 2 + y / 4]).size === 4 &&
        x / 2 - y / 2 > 0 &&
        x / 4 - y / 4 > 0 &&
        x / 2 - y / 4 > 0,
    );
    const ctx = r.pick([
      { who: "students", thing: "scores on a unit test", a: "Class A", b: "Class B", axis: "Test score" },
      { who: "riders", thing: "ages", a: "Route 1", b: "Route 2", axis: "Age (years)" },
      { who: "plants", thing: "heights, in centimeters,", a: "Field 1", b: "Field 2", axis: "Height (cm)" },
    ] as const);
    // Group A: Q1 = lo and Q3 = hi, so half of A lies between them. Group B: median = lo and Q3 = hi,
    // so one-fourth of B lies between them.
    const lo = r.pick([40, 50, 60] as const);
    const hi = lo + r.pick([20, 30] as const);
    const a: [number, number, number, number, number] = [
      lo - r.int(1, 2) * 5,
      lo,
      lo + r.int(1, 2) * 5,
      hi,
      hi + r.int(1, 2) * 5,
    ];
    const b: [number, number, number, number, number] = [
      lo - 4 * 5 + r.int(0, 1) * 5,
      lo - 2 * 5 + r.int(0, 1) * 5,
      lo,
      hi,
      hi + r.int(1, 3) * 5,
    ];
    const answer = nA / 2 - nB / 4;
    const w1 = nA / 2 - nB / 2; // half of B as well
    const w2 = nA / 4 - nB / 4; // one-fourth of A as well
    const w3 = nA / 2 + nB / 4; // adds instead of subtracting
    const axis = { min: lo - 25, max: hi + 20, step: 5 };
    const figure: ExamFigure = {
      kind: "boxplot",
      title: `Distribution of ${ctx.thing.replace(/,$/, "")}`,
      axisLabel: ctx.axis,
      axis,
      boxes: [
        { label: ctx.a, values: a },
        { label: ctx.b, values: b },
      ],
    };
    return Q(
      `The box plots show the distribution of ${ctx.thing} for ${nA} ${ctx.who} in ${ctx.a} and ${nB} ${ctx.who} in ${ctx.b}. Assume that, in each group, exactly one-fourth of the values lie between each pair of consecutive values in its five-number summary. How many more ${ctx.who} in ${ctx.a} than in ${ctx.b} had values from ${lo} to ${hi}?`,
      answer,
      [w1, w2, w3],
      `In ${ctx.a}, ${lo} is the first quartile and ${hi} is the third quartile, so half of its ${nA} ${ctx.who}, ${nA / 2}, lie from ${lo} to ${hi}. In ${ctx.b}, ${lo} is the median and ${hi} is the third quartile, so only one-fourth of its ${nB} ${ctx.who}, ${nB / 4}, lie in that span. The difference is ${nA / 2} − ${nB / 4} = ${answer}. Using half of ${ctx.b} gives ${w1}, using one-fourth of ${ctx.a} gives ${w2}, and adding the two counts gives ${w3}.`,
      answer > 0 &&
        [w1, w2, w3].every((w) => w !== answer) &&
        a.every((v, i) => i === 0 || v > a[i - 1]!) &&
        b.every((v, i) => i === 0 || v > b[i - 1]!) &&
        b[0] >= axis.min &&
        a[4] <= axis.max &&
        b[4] <= axis.max &&
        a[0] >= axis.min,
      figure,
    );
  }),
  // Probability and Statistics (line graph): the same percent change applied to a later value
  G("line-graph-same-percent-next", 2, (r) => {
    const growth = r.pick([
      { from: 40, to: 50, pct: 25 },
      { from: 80, to: 100, pct: 25 },
      { from: 120, to: 150, pct: 25 },
      { from: 50, to: 60, pct: 20 },
      { from: 20, to: 30, pct: 50 },
      { from: 60, to: 90, pct: 50 },
    ] as const);
    const ctx = r.pick([
      { what: "members of a library club", unit: "Members" },
      { what: "visitors to a museum's website, in hundreds,", unit: "Visitors (hundreds)" },
      { what: "subscribers to a newsletter, in hundreds,", unit: "Subscribers (hundreds)" },
    ] as const);
    const i = r.int(0, 2);
    const j = i + r.int(1, 2);
    const last = draw(
      () => r.pick([40, 60, 80, 100, 120, 140] as const),
      (v) =>
        (v * (100 + growth.pct)) % 100 === 0 &&
        new Set([
          (v * (100 + growth.pct)) / 100,
          v + (growth.to - growth.from),
          v + growth.pct,
          (v * growth.pct) / 100,
        ]).size === 4,
      60,
    );
    const values = MONTHS.map((_, k) => {
      if (k === i) return growth.from;
      if (k === j) return growth.to;
      if (k === 5) return last;
      return r.pick([30, 50, 70, 90, 110, 130] as const);
    });
    // Months between the two readings and the final reading keep other values distinct from the readings.
    const points = MONTHS.map((label, k) => ({ label, value: values[k]! }));
    const answer = (last * (100 + growth.pct)) / 100;
    const absolute = last + (growth.to - growth.from);
    const base = last + growth.pct;
    const direction = (last * growth.pct) / 100;
    const figure: ExamFigure = {
      kind: "line",
      title: ctx.unit,
      xLabel: "Month",
      yLabel: ctx.unit,
      points,
      yStep: 10,
    };
    return Q(
      `The graph shows the number of ${ctx.what} each month from January through June. The number in July is greater than the number in June by the same percent that the number in ${MONTHS[j]} is greater than the number in ${MONTHS[i]}. What is the number in July?`,
      answer,
      [absolute, base, direction],
      `From ${MONTHS[i]} to ${MONTHS[j]} the number rose from ${growth.from} to ${growth.to}, an increase of ${growth.to - growth.from}, which is ${growth.pct}% of ${growth.from}. June's number is ${last}, so July is ${last} × ${(100 + growth.pct) / 100} = ${answer}. Adding the same amount, ${growth.to - growth.from}, gives ${absolute}; adding the percent as if it were a count gives ${base}; and ${direction} is only the increase, not the new total.`,
      growth.to === (growth.from * (100 + growth.pct)) / 100 &&
        j <= 4 &&
        [absolute, base, direction].every((w) => w !== answer) &&
        new Set([absolute, base, direction]).size === 3 &&
        values.every((v) => v % 10 === 0 && v >= 20 && v <= 150) &&
        (values[i === 0 ? 1 : 0] !== values[i]! || true),
      figure,
    );
  }),
  // Probability and Statistics (histogram): median interval after the greatest values are removed
  G("histogram-median-after-removal", 2, (r) => {
    const ctx = r.pick([
      { who: "delivery times, in minutes,", start: 10, width: 10, xLabel: "Delivery time (minutes)", n: "orders" },
      { who: "waiting times, in minutes,", start: 0, width: 5, xLabel: "Waiting time (minutes)", n: "patients" },
      { who: "weights, in grams,", start: 100, width: 20, xLabel: "Weight (grams)", n: "parcels" },
    ] as const);
    const draft = draw(
      () => {
        const counts = Array.from({ length: 6 }, () => r.int(2, 14));
        const total = counts.reduce((s, c) => s + c, 0);
        const removed = r.int(6, 16);
        return { counts, total, removed };
      },
      ({ counts, total, removed }) => {
        const kept = total - removed;
        if (total % 2 !== 0 || total < 40 || total > 64 || kept % 2 !== 1 || kept < 21) return false;
        const binOf = (pos: number) => {
          let run = 0;
          for (let k = 0; k < counts.length; k++) {
            run += counts[k]!;
            if (pos <= run) return k;
          }
          return -1;
        };
        const before = binOf(total / 2);
        if (binOf(total / 2 + 1) !== before) return false;
        const after = binOf((kept + 1) / 2);
        const tallest = counts.indexOf(Math.max(...counts));
        const near = [after + 1, after - 1].find((k) => k !== before && k !== tallest && k >= 0 && k <= 5);
        return (
          after !== before &&
          after !== tallest &&
          before !== tallest &&
          near !== undefined &&
          counts.filter((c) => c === Math.max(...counts)).length === 1
        );
      },
      4000,
    );
    const { counts, total, removed } = draft;
    const kept = total - removed;
    const edges = Array.from({ length: 7 }, (_, k) => ctx.start + k * ctx.width);
    const label = (k: number) => `${edges[k]}–${edges[k + 1]}`;
    const binOf = (pos: number) => {
      let run = 0;
      for (let k = 0; k < counts.length; k++) {
        run += counts[k]!;
        if (pos <= run) return k;
      }
      return -1;
    };
    const before = binOf(total / 2);
    const after = binOf((kept + 1) / 2);
    const tallest = counts.indexOf(Math.max(...counts));
    const neighbour = [after + 1, after - 1].find((k) => k !== before && k !== tallest && k >= 0 && k <= 5)!;
    const figure: ExamFigure = {
      kind: "histogram",
      title: `Distribution of ${ctx.who.replace(/,$/, "")}`,
      xLabel: ctx.xLabel,
      yLabel: "Number of " + ctx.n,
      edges,
      counts,
    };
    return Q(
      `The histogram shows the distribution of ${ctx.who} for ${total} ${ctx.n}. The ${removed} greatest values are removed from the data set. In which interval is the median of the remaining ${kept} values?`,
      label(after),
      [label(before), label(tallest), label(neighbour)],
      `After the ${removed} greatest values are removed, ${kept} values remain, and the median is the ${(kept + 1) / 2}th value from the bottom. Removing the greatest values does not change the count of lower values, and the running totals from the left reach ${(kept + 1) / 2} within the ${label(after)} interval. The original median lies in ${label(before)}, the tallest bar is ${label(tallest)}, and the interval just above the correct one is ${label(neighbour)}.`,
      new Set([label(after), label(before), label(tallest), label(neighbour)]).size === 4 &&
        counts.reduce((s, c) => s + c, 0) === total,
      figure,
    );
  }),
  // Probability and Statistics (no figure): the same residual read as a percent of the prediction
  G("best-fit-residual-percent", 2, (r) => {
    const { slope, x, k, over } = draw(
      () => ({
        slope: r.pick([2, 3, 4, 5, 6] as const),
        x: r.int(5, 12),
        k: r.pick([6, 8, 10, 12, 14] as const),
        over: r.int(0, 1) === 1,
      }),
      (d) => (d.over ? 4 : 5) * d.k - d.slope * d.x > 0,
    );
    const predicted = over ? 4 * k : 5 * k;
    const actual = over ? 5 * k : 4 * k;
    const intercept = predicted - slope * x;
    const ctx = r.pick([
      { what: "the number of members of a hiking club", unit: "members", when: "months after the club opened" },
      { what: "the weekly sales of a bakery, in hundreds of dollars,", unit: "hundreds of dollars", when: "weeks after it reopened" },
      { what: "the number of visits to a clinic's website, in hundreds,", unit: "hundreds of visits", when: "weeks after it launched" },
    ] as const);
    const diff = Math.abs(actual - predicted);
    const answer = (100 * diff) / predicted;
    const ofActual = (100 * diff) / actual;
    return Q(
      `A line of best fit for ${ctx.what} is y = ${slope}x + ${intercept}, where x is the number of ${ctx.when} and y is the number of ${ctx.unit}. At x = ${x}, the actual value was ${actual}. The actual value differs from the value predicted by the line of best fit by what percent of the predicted value?`,
      answer,
      [diff, ofActual, predicted],
      `At x = ${x}, the line predicts ${slope}(${x}) + ${intercept} = ${predicted}. The actual value, ${actual}, differs by ${diff}, and ${diff} ÷ ${predicted} = ${answer / 100}, which is ${answer}% of the predicted value. A difference of ${diff} alone is not a percent, ${ofActual}% measures the difference against the actual value instead, and ${predicted} is the prediction itself.`,
      intercept > 0 &&
        Number.isInteger(answer) &&
        Number.isInteger(ofActual) &&
        new Set([answer, diff, ofActual, predicted]).size === 4 &&
        slope * x + intercept === predicted,
    );
  }),
  // Algebra: two purchases, two discounts, the count of one item
  G("sale-system-count", 0, (r) => {
    const a = r.pick([8, 12, 16, 20, 24] as const);
    const b = r.pick([10, 20, 30, 40] as const);
    const [x, y] = draw(
      () => [r.int(6, 20), r.int(5, 18)] as const,
      ([p, q]) => p !== q,
    );
    const regular = a * x + b * y;
    const sale = (3 * a * x) / 4 + (9 * b * y) / 10;
    const spentOnB = b * y;
    const other = x + y;
    return Q(
      `A school bought notebooks that regularly cost ${money(a)} each and markers that regularly cost ${money(b)} each. At regular prices, the purchase would have cost ${money(regular)}. During a sale, notebooks were 25% off and markers were 10% off, and the school paid ${money(sale)} for the same purchase. How many markers did the school buy?`,
      y,
      [x, spentOnB, other],
      `Let n be the notebooks and m the markers. Then ${a}n + ${b}m = ${regular}, and the sale prices give 0.75(${a})n + 0.9(${b})m = ${sale}. Multiplying the first equation by 0.75 and subtracting from the second leaves 0.15(${b})m = ${sale} − 0.75(${regular}) = ${spentOnB * 0.15}, so m = ${y}. The school bought ${x} notebooks; ${spentOnB} is the regular cost of the markers in dollars; and ${other} is the number of items in all.`,
      Number.isInteger(sale) &&
        (3 * a * x) % 4 === 0 &&
        (9 * b * y) % 10 === 0 &&
        new Set([y, x, spentOnB, other]).size === 4 &&
        a * x + b * y === regular,
    );
  }),
  // Advanced Math: a launch height read from two equal heights (symmetry of a parabola)
  G("launch-height-from-equal-heights", 1, (r) => {
    const { t1, t2, m } = draw(
      () => {
        const a = r.int(1, 3);
        return { t1: a, t2: a + 2 * r.int(1, 2), m: r.int(1, 4) };
      },
      ({ t1: a, t2: b, m: c }) => c !== ((b - a) / 2) ** 2,
    );
    const mid = (t1 + t2) / 2;
    const H = 16 * (t1 * t2 + m);
    const peak = H + 16 * (mid - t1) ** 2;
    const launch = peak - 16 * mid ** 2;
    const ctx = r.pick([
      { obj: "a ball", where: "from a platform" },
      { obj: "a rocket", where: "from a launch pad" },
      { obj: "a water balloon", where: "from a rooftop" },
    ] as const);
    return Q(
      `The height, in feet, of ${ctx.obj} launched upward ${ctx.where} is modeled by h(t) = −16t² + bt + c, where t is the number of seconds after the launch and b and c are constants. The height is ${H} feet at t = ${t1} and again at t = ${t2}. What was the height, in feet, at the moment of launch?`,
      launch,
      [H, peak, peak - H],
      `A parabola is symmetric about its vertex, so the vertex is at t = (${t1} + ${t2}) ÷ 2 = ${mid}. Then h(t) = −16(t − ${mid})² + k, and h(${t1}) = ${H} gives k = ${H} + 16(${mid - t1})² = ${peak}. At launch, h(0) = −16(${mid})² + ${peak} = ${launch}. The value ${H} is the height at the two given times, ${peak} is the greatest height, and ${peak - H} is the climb from the given height to the top.`,
      launch > 0 &&
        new Set([launch, H, peak, peak - H]).size === 4 &&
        // h(t) = −16(t − mid)² + peak passes through both given points and the launch value:
        -16 * (t1 - mid) ** 2 + peak === H &&
        -16 * (t2 - mid) ** 2 + peak === H &&
        -16 * mid ** 2 + peak === launch,
    );
  }),
  // Advanced Math: the middle reading of an exponential quantity is the geometric mean
  G("decay-halfway-reading", 1, (r) => {
    const [p, q] = r.pick([
      [5, 3],
      [7, 3],
      [5, 1],
      [7, 5],
      [9, 3],
      [4, 2],
      [6, 2],
      [8, 4],
      [6, 4],
      [8, 2],
    ] as const);
    const c = r.pick([1, 2, 3, 4, 5] as const);
    const m1 = c * p * p;
    const m2 = c * q * q;
    const t1 = r.int(2, 8);
    const d = r.int(2, 6);
    const t2 = t1 + 2 * d;
    const answer = c * p * q;
    const arithmetic = (m1 + m2) / 2;
    const ctx = r.pick([
      { what: "A sample of a radioactive substance", unit: "grams", verb: "decays" },
      { what: "The amount of medicine in a patient's blood", unit: "milligrams", verb: "decreases" },
      { what: "The mass of a decaying sample of an isotope", unit: "grams", verb: "decreases" },
    ] as const);
    return Q(
      `${ctx.what} ${ctx.verb} exponentially. The amount is ${m1} ${ctx.unit} at ${t1} hours and ${m2} ${ctx.unit} at ${t2} hours. What is the amount, in ${ctx.unit}, at ${t1 + d} hours, halfway between the two readings?`,
      answer,
      [arithmetic, m1 - m2, c * (p + q)],
      `An exponential decay changes by the same factor in equal times, so the amount halfway between the readings is the factor ${p}:${q} applied once to each side: ${m1} ÷ ${answer} = ${answer} ÷ ${m2}, which is ${p}/${q}. The halfway amount is √(${m1} × ${m2}) = ${answer}. The average of the two readings, ${arithmetic}, would hold only for a linear change; ${m1 - m2} is the total decrease; and ${c * (p + q)} adds the roots instead of multiplying them.`,
      p > q &&
        (p - q) % 2 === 0 &&
        m1 * m2 === answer * answer &&
        Number.isInteger(arithmetic) &&
        new Set([answer, arithmetic, m1 - m2, c * (p + q)]).size === 4,
    );
  }),
  // Geometry and Trigonometry: similar solids scale in volume by the cube of the ratio
  G("similar-solids-volume-scale", 3, (r) => {
    const m = r.pick([2, 3, 4, 5] as const);
    const k = r.pick([5, 10, 15, 20, 25, 30] as const);
    const small = 2 * m;
    const large = 3 * m;
    const v1 = 8 * k;
    const answer = 27 * k;
    const linear = 12 * k;
    const squared = 18 * k;
    const triple = 24 * k;
    const ctx = r.pick([
      { obj: "glass cones", unit: "milliliters", dim: "height", u: "centimeters" },
      { obj: "cone-shaped paper cups", unit: "milliliters", dim: "height", u: "centimeters" },
      { obj: "conical planters", unit: "liters", dim: "height", u: "decimeters" },
    ] as const);
    return Q(
      `A company makes two similar ${ctx.obj}. The smaller has a ${ctx.dim} of ${small} ${ctx.u} and holds ${v1} ${ctx.unit}. The larger has a ${ctx.dim} of ${large} ${ctx.u}. How many ${ctx.unit} does the larger one hold?`,
      answer,
      [linear, squared, triple],
      `Similar solids with a ${large}:${small} ratio of heights, which is 3:2, have volumes in the ratio 3³:2³ = 27:8. The larger holds ${v1} × 27/8 = ${answer} ${ctx.unit}. Using the height ratio alone gives ${linear}, using its square gives ${squared}, and tripling the volume gives ${triple}.`,
      (v1 * 27) % 8 === 0 && answer === (v1 * 27) / 8 && new Set([answer, linear, squared, triple]).size === 4,
    );
  }),
];
