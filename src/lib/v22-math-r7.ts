import type { ExamFigure } from "./exam-bank";
import { F, Q, frac, near, table, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/**
 * Realism v22 round 7 (Claude): original Math structures for the gaps the joint rating named.
 * Ten hard families for hard Module 2 (proposed label "advanced"; three or more linked steps, no
 * single familiar formula) and six medium families for the easier route's Module 2 (proposed
 * "standard"). Codex reviews labels. Each distractor is one named mistake. Figures carry data
 * the prose leaves out. Each family enters only at its home place in the cycle, on its own route
 * (V22_R7_HOMES; see exam-realism-v2.ts).
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v22-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v22-${id}: duplicate distractor`);
    return q;
  }),
  id: `v22-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean): T {
  for (let i = 0; i < 300; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  throw new Error("v22-r7: no parameters found");
}
const distinct = (...xs: (number | string)[]) => new Set(xs.map(String)).size === xs.length;
/** −5 with a true minus sign. */
const sn = (n: number) => (n < 0 ? `−${-n}` : String(n));
/** " + 5x" / " − 5x" / " + x" for a term after the first. */
const term = (n: number, v = "") =>
  `${n < 0 ? " − " : " + "}${Math.abs(n) === 1 && v ? "" : Math.abs(n)}${v}`;
/** "x − 3" / "x + 3" / "x" */
const minus = (v: string, n: number) => (n === 0 ? v : `${v} ${n > 0 ? "−" : "+"} ${Math.abs(n)}`);
/** Numbers with at most four decimals, no float noise. */
const dec = (n: number) => String(Number(n.toFixed(4)));

/** BC recovered from AC and the printed value of tan B = AC/BC. */
const tanBack = (tan: string, ac: number) => {
  const [n, d = 1] = tan.split("/").map(Number);
  return (ac * d!) / n!;
};
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
] as const;

// ───────────────────────── Hard Module 2 (proposed "advanced") ─────────────────────────
export const V22_MATH_R7_HARD: ShapeFamily[] = [
  // Geometry and Trigonometry
  G("tangent-two-triangles-cosine", 3, "a", (r) => {
    // BC = AC / tan B, DC = BC − BD, AD from the Pythagorean theorem, then cos(∠ADC) = DC/AD.
    const v = draw(
      () => {
        const [s, l, h] = r.pick(TRIPLES);
        const [p, q] = r.int(0, 1) === 1 ? [l, s] : [s, l];
        const k = r.int(1, 3);
        const room = (h - q) * k;
        return { p, q, h, k, d: r.int(1, Math.max(1, room - 1)), room };
      },
      (v) =>
        v.room >= 2 &&
        v.d < v.room &&
        distinct(
          frac(v.q, v.h),
          frac(v.p, v.h),
          frac(v.q, v.p),
          frac(v.q * v.k + v.d, v.h * v.k),
          frac(v.p * v.k, v.q * v.k + v.d),
        ),
    );
    const { p, q, h, k, d } = v;
    const ac = p * k,
      bc = q * k + d,
      dc = q * k,
      ad = h * k;
    return Q(
      `In triangle ABC, angle C is a right angle, and point D lies on side BC. The length of AC is ${ac}, the length of BD is ${d}, and tan B = ${frac(ac, bc)}. What is the value of cos(∠ADC)?`,
      frac(q, h),
      [frac(p, h), frac(q, p), frac(bc, ad)],
      `tan B = AC/BC, so BC = ${ac} ÷ ${frac(ac, bc)} = ${bc}. Then DC = BC − BD = ${bc} − ${d} = ${dc}. In right triangle ADC, AD = √(${ac}² + ${dc}²) = ${ad}, so cos(∠ADC) = DC/AD = ${dc}/${ad} = ${frac(q, h)}. ${frac(p, h)} is AC/AD, the sine of angle ADC; ${frac(q, p)} is DC/AC; and ${frac(bc, ad)} uses all of BC instead of DC.`,
      ac * ac + dc * dc === ad * ad && bc - d === dc && tanBack(frac(ac, bc), ac) === bc,
    );
  }),
  G("circle-chord-on-horizontal-line", 3, "a", (r) => {
    // Distance from the center to the line, the Pythagorean theorem, then double the half-chord.
    const v = draw(
      () => {
        const [s, l, hyp] = r.pick(TRIPLES.slice(0, 3));
        const [a, b] = r.int(0, 1) === 1 ? [l, s] : [s, l];
        const m = hyp > 13 ? 1 : r.int(1, 2);
        return {
          a: a * m,
          b: b * m,
          rad: hyp * m,
          h: r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]),
          k: r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]),
          up: r.int(0, 1) === 1,
        };
      },
      (v) =>
        Math.abs(v.h) !== Math.abs(v.k) &&
        distinct(2 * v.b, v.b, 2 * (v.rad - v.a), 2 * v.rad) &&
        (v.up ? v.k + v.a : v.k - v.a) !== 0,
    );
    const { a, b, rad, h, k, up } = v;
    const c = up ? k + a : k - a;
    return Q(
      `In the xy-plane, the graph of (${minus("x", h)})² + (${minus("y", k)})² = ${rad * rad} is a circle, and the line y = ${sn(c)} intersects the circle at points P and Q. What is the length of segment PQ?`,
      2 * b,
      [b, 2 * (rad - a), 2 * rad],
      `The center is (${sn(h)}, ${sn(k)}) and the radius is √${rad * rad} = ${rad}. The line y = ${sn(c)} is |${sn(c)} − (${sn(k)})| = ${a} units from the center, so half of PQ is √(${rad}² − ${a}²) = ${b} and PQ = ${2 * b}. ${b} is only half of the chord, ${2 * (rad - a)} subtracts lengths instead of using the Pythagorean theorem, and ${2 * rad} is the diameter.`,
      Math.abs(c - k) === a && a * a + b * b === rad * rad,
    );
  }),
  // Advanced Math
  G("parabola-line-one-intersection", 1, "a", (r) => {
    // Set equal, collect terms, and require a zero discriminant.
    const v = draw(
      () => ({
        B: r.pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]),
        m: r.pick([-4, -3, -2, -1, 1, 2, 3, 4]),
        C: r.int(-6, 12),
      }),
      (v) => {
        const s = v.B - v.m;
        if (s === 0 || s % 2 !== 0 || v.C === 0) return false;
        const key = v.C - (s * s) / 4;
        return (
          Math.abs(s) <= 10 &&
          key !== 0 &&
          distinct(key, v.C + (s * s) / 4, v.C - ((v.B + v.m) * (v.B + v.m)) / 4, v.C - s * s)
        );
      },
    );
    const { B, m, C } = v;
    const s = B - m;
    const key = C - (s * s) / 4;
    const plus = v.C - ((B + m) * (B + m)) / 4;
    return Q(
      `In the xy-plane, the graph of y = x²${term(B, "x")}${term(C)} and the graph of y = ${m === 1 ? "" : m === -1 ? "−" : sn(m)}x + k, where k is a constant, intersect at exactly one point. What is the value of k?`,
      key,
      [C + (s * s) / 4, plus, C - s * s],
      `Setting the expressions equal gives x²${term(s, "x")}${term(C)} − k = 0. Exactly one intersection means the discriminant is 0: (${sn(s)})² − 4(${sn(C)} − k) = 0, so ${s * s} = ${sn(4 * C)} − 4k and k = ${sn(key)}. ${sn(C + (s * s) / 4)} has the sign of ${(s * s) / 4} reversed, ${sn(plus)} adds the slope to ${B} instead of subtracting it, and ${sn(C - s * s)} leaves out the 4 in b² − 4ac.`,
      s * s - 4 * (C - key) === 0,
    );
  }),
  G("exponential-table-hourly-percent", 1, "a", (r) => {
    // Rows two hours apart give b²; the hourly factor is b, and the percent is b − 1.
    const base = r.pick([
      { n: 11, d: 10 },
      { n: 6, d: 5 },
      { n: 3, d: 2 },
      { n: 2, d: 1 },
    ] as const);
    const ctx = r.pick([
      {
        title: "Bacteria in a sample",
        unit: "hours",
        what: "number of bacteria in a sample",
        col: "Bacteria",
      },
      {
        title: "Visitors to a website",
        unit: "weeks",
        what: "number of weekly visitors to a website",
        col: "Visitors",
      },
      {
        title: "Followers of an account",
        unit: "months",
        what: "number of followers of a social media account",
        col: "Followers",
      },
    ] as const);
    const j = base.n === 11 ? 1 : r.int(1, 3);
    const t1 = r.int(1, 2);
    const A = j * base.d ** (t1 + 4);
    const at = (t: number) => (A * base.n ** t) / base.d ** t;
    const rows = [t1, t1 + 2, t1 + 4].map((t) => [String(t), at(t)] as [string, number]);
    const b = base.n / base.d;
    const key = (100 * (base.n - base.d)) / base.d;
    const two = (100 * (base.n * base.n - base.d * base.d)) / (base.d * base.d);
    const unit = ctx.unit.slice(0, -1);
    return Q(
      `The table shows the ${ctx.what} t ${ctx.unit} after observations began. The number grows exponentially, by the same percent every ${unit}. What is this ${unit}ly percent growth rate?`,
      `${dec(key)}%`,
      [`${dec(two)}%`, `${dec(two / 2)}%`, `${dec(100 * b)}%`],
      `From t = ${t1} to t = ${t1 + 2}, the number is multiplied by ${at(t1 + 2)}/${at(t1)} = ${dec(b * b)} (check: ${at(t1 + 4)}/${at(t1 + 2)} = ${dec(b * b)}). Over two ${ctx.unit} the factor is b² = ${dec(b * b)}, so b = ${dec(b)} each ${unit}, an increase of ${dec(key)}%. ${dec(two)}% is the increase over two ${ctx.unit}, ${dec(two / 2)}% splits that increase evenly instead of using a factor, and ${dec(100 * b)}% is the growth factor itself.`,
      Number.isInteger(at(t1)) &&
        at(t1 + 2) / at(t1) === at(t1 + 4) / at(t1 + 2) &&
        Math.abs(Math.sqrt(at(t1 + 2) / at(t1)) - b) < 1e-9,
      table(ctx.title, [`Time, t (${ctx.unit})`, ctx.col], ...rows),
    );
  }),
  G("rational-equation-extraneous", 1, "a", (r) => {
    // Clearing x(x − a) gives x² − (a + s)x + as = 0, whose root x = a is excluded.
    const v = draw(
      () => ({ a: r.int(2, 7), s: r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 9]) }),
      (v) => v.s !== v.a && v.a + v.s > 0 && distinct(v.s, v.a, v.a + v.s, -v.s),
    );
    const { a, s } = v;
    const sum = a + s;
    const lhs = (x: number) => x / (x - a) - sum / x;
    const rhs = (x: number) => (a * a) / (x * x - a * x);
    return Q(
      `The equation x/(x − ${a}) − ${sum}/x = ${a * a}/(x² − ${a}x) has exactly one real solution. What is that solution?`,
      s,
      [a, sum, -s],
      `Multiply each side by x(x − ${a}) = x² − ${a}x: x² − ${sum}(x − ${a}) = ${a * a}, so x² − ${sum}x + ${a * sum - a * a} = 0, or (x − ${a})(x ${s < 0 ? "+" : "−"} ${Math.abs(s)}) = 0. The value x = ${a} makes x − ${a} = 0, so it is not a solution; the only solution is x = ${sn(s)}. ${a} is the excluded value, ${sum} is the sum of both roots, and ${sn(-s)} has the sign of the factor reversed.`,
      Math.abs(lhs(s) - rhs(s)) < 1e-9 && s !== 0 && s !== a,
    );
  }),
  G("parabola-graph-shifted-value", 1, "a", (r) => {
    // Read the vertex and a second point, find the leading coefficient, shift, evaluate.
    const v = draw(
      () => {
        const c = r.pick([-1, 2, -2] as const);
        return {
          c,
          h: r.int(-3, 3),
          kk: c > 0 ? r.int(-6, -1) : r.int(1, 6),
          dx: Math.abs(c) === 2 ? 1 : r.pick([1, 2]),
          side: r.pick([-1, 1]),
          a: r.pick([-4, -3, -2, 2, 3, 4]),
          b: r.pick([-5, -4, -3, -2, 2, 3, 4, 5]),
          e: r.pick([-3, -2, 2, 3]),
        };
      },
      (v) => {
        const y2 = v.kk + v.c * v.dx * v.dx;
        const key = v.c * v.e * v.e + v.kk + v.b;
        const x1 = v.e + v.a + v.h;
        const flip = v.c * (x1 + v.a - v.h) ** 2 + v.kk + v.b;
        return (
          v.h !== 0 &&
          Math.abs(y2) <= 8 &&
          Math.abs(v.e) !== v.dx &&
          distinct(key, flip, v.e * v.e + v.kk + v.b, v.c * v.e * v.e + v.kk - v.b) &&
          Math.abs(x1) <= 9 &&
          x1 !== 0
        );
      },
    );
    const { c, h, kk, dx, side, a, b, e } = v;
    const px = h + side * dx,
      py = kk + c * dx * dx;
    const x1 = e + a + h;
    const f = (x: number) => c * (x - h) ** 2 + kk;
    const key = f(x1 - a) + b;
    const flip = f(x1 + a) + b;
    const points: [number, number][] = [];
    for (let x = h - 4; x <= h + 4 + 1e-9; x += 0.25) {
      const y = f(x);
      if (y >= -10 && y <= 10 && x >= -10 && x <= 10) points.push([x, y]);
    }
    const figure: ExamFigure = {
      kind: "coordinate",
      xRange: [-10, 10],
      yRange: [-10, 10],
      plots: [{ points }],
      dots: [
        [h, kk],
        [px, py],
      ],
      description: `The graph of a parabola that opens ${c > 0 ? "upward" : "downward"}, with vertex (${sn(h)}, ${sn(kk)}) and passing through the point (${sn(px)}, ${sn(py)}).`,
    };
    return Q(
      `The graph of the quadratic function y = f(x) is shown, with its vertex and one other point marked. The function g is defined by g(x) = f(${minus("x", a)})${term(b)}. What is the value of g(${sn(x1)})?`,
      key,
      [flip, e * e + kk + b, c * e * e + kk - b],
      `The vertex is (${sn(h)}, ${sn(kk)}), so f(x) = a(${minus("x", h)})² ${kk < 0 ? "−" : "+"} ${Math.abs(kk)}. The point (${sn(px)}, ${sn(py)}) gives a(${sn(side * dx)})² = ${sn(py - kk)}, so a = ${sn(c)}. Then g(${sn(x1)}) = f(${sn(x1 - a)})${term(b)} = ${sn(f(x1 - a))}${term(b)} = ${sn(key)}. ${sn(flip)} evaluates f(${sn(x1 + a)}), shifting the input the wrong way; ${sn(e * e + kk + b)} leaves out the leading coefficient ${sn(c)}; and ${sn(c * e * e + kk - b)} ${b > 0 ? "subtracts" : "adds"} ${Math.abs(b)} instead of ${b > 0 ? "adding" : "subtracting"} it.`,
      f(px) === py && key === c * e * e + kk + b && x1 - a - h === e,
      figure,
    );
  }),
  // Problem-Solving and Data Analysis
  G("margin-of-error-two-farms", 2, "a", (r) => {
    // Build both intervals, check for overlap, and conclude about the populations.
    const ctx = r.pick([
      {
        who: "tomato plants",
        from: ["Farm A", "Farm B"],
        what: "height",
        unit: "centimeters",
        each: "tomato plant",
      },
      {
        who: "commuters",
        from: ["City A", "City B"],
        what: "one-way commute time",
        unit: "minutes",
        each: "commuter",
      },
      {
        who: "apples",
        from: ["Orchard A", "Orchard B"],
        what: "mass",
        unit: "grams",
        each: "apple",
      },
    ] as const);
    // Values in tenths.
    const v = draw(
      () => ({
        ma: r.int(400, 900),
        ea: r.int(8, 25),
        eb: r.int(6, 20),
        gap: r.pick([-12, -9, -7, -5, -4, 4, 5, 7, 9, 12]),
      }),
      (v) => v.ea !== v.eb,
    );
    // gap > 0: the intervals are separated by gap tenths; gap < 0: they overlap by −gap tenths.
    const mb = v.ma - v.ea - v.eb - v.gap;
    const t = (n: number) => (n / 10).toFixed(1);
    const separate = v.gap > 0;
    const [A, B] = ctx.from;
    const overlapText =
      "The population means could be equal, because the two intervals of plausible values overlap.";
    const sepText = `It is plausible that the mean ${ctx.what} of all ${ctx.who} at ${A} is greater, because the two intervals of plausible values do not overlap.`;
    const exact = `The mean ${ctx.what} of all ${ctx.who} at ${A} is exactly ${t(v.ma - mb)} ${ctx.unit} greater than at ${B}.`;
    const every = `Every ${ctx.each} at ${A} has a greater ${ctx.what} than every ${ctx.each} at ${B}.`;
    const loA = v.ma - v.ea,
      hiB = mb + v.eb;
    return Q(
      `Researchers selected a random sample of ${ctx.who} from each of two places and estimated the mean ${ctx.what}, in ${ctx.unit}, for all ${ctx.who} at each place. The table shows each sample mean and its associated margin of error. Which statement is best supported by the data?`,
      separate ? sepText : overlapText,
      [separate ? overlapText : sepText, exact, every],
      `Plausible values for ${A}: ${t(v.ma)} ± ${t(v.ea)}, or ${t(loA)} to ${t(v.ma + v.ea)}. For ${B}: ${t(mb)} ± ${t(v.eb)}, or ${t(mb - v.eb)} to ${t(hiB)}. ${separate ? `Since ${t(loA)} > ${t(hiB)}, every plausible mean for ${A} exceeds every plausible mean for ${B}.` : `Since ${t(loA)} < ${t(hiB)}, the intervals overlap, so the means could be equal.`} A sample-based estimate cannot give an exact difference of ${t(v.ma - mb)}, and a statement about means says nothing about every individual ${ctx.each}.`,
      separate === loA > hiB && mb > 0 && loA !== hiB,
      table(
        `Sample results (${ctx.unit})`,
        ["Place", "Sample mean", "Margin of error"],
        [A, t(v.ma), t(v.ea)],
        [B, t(mb), t(v.eb)],
      ),
    );
  }),
  G("frequency-tables-mean-sd", 2, "a", (r) => {
    // One distribution is symmetric about 3 (mean 3); the U-shaped one needs its mean computed.
    const ctx = r.pick([
      {
        who: "customers",
        place: ["Store A", "Store B"],
        what: "ratings, from 1 to 5,",
        col: "Rating",
        plural: "ratings",
      },
      {
        who: "students",
        place: ["Class A", "Class B"],
        what: "scores, from 1 to 5, on a short quiz",
        col: "Score",
        plural: "scores",
      },
      {
        who: "runners",
        place: ["Team A", "Team B"],
        what: "numbers of races entered, from 1 to 5,",
        col: "Races",
        plural: "races entered",
      },
    ] as const);
    const v = draw(
      () => {
        const edge = r.int(1, 2),
          mid = r.int(2, 3);
        const peaked = [edge, mid, 20 - 2 * edge - 2 * mid, mid, edge];
        const inner = r.int(1, 2),
          center = r.int(1, 3),
          ends = 20 - 2 * inner - center,
          lo = r.int(5, ends - 5);
        const u = [lo, inner, center, inner, ends - lo];
        return { peaked, u, spreadFirst: r.int(0, 1) === 1 };
      },
      (v) => v.u[2]! >= 1 && v.peaked[2]! >= 6 && v.u[2]! <= 3,
    );
    const mean = (c: number[]) => c.reduce((s, n, i) => s + n * (i + 1), 0) / 20;
    const sd = (c: number[]) => {
      const m = mean(c);
      return Math.sqrt(c.reduce((s, n, i) => s + n * (i + 1 - m) ** 2, 0) / 20);
    };
    const [cA, cB] = v.spreadFirst ? [v.u, v.peaked] : [v.peaked, v.u];
    const [A, B] = ctx.place;
    const mA = mean(cA),
      mB = mean(cB);
    const meanPart = (rel: number) =>
      rel === 0 ? `The means are equal` : `The mean for ${rel > 0 ? A : B} is greater`;
    const sdPart = (aGreater: boolean) =>
      `the standard deviation for ${aGreater ? A : B} is greater.`;
    const rel = Math.sign(Number((mA - mB).toFixed(6)));
    const aSpread = sd(cA) > sd(cB);
    const key = `${meanPart(rel)}, and ${sdPart(aSpread)}`;
    const wrongMean = rel === 0 ? (aSpread ? 1 : -1) : 0;
    return Q(
      `The table shows the frequencies of the ${ctx.what} for 20 ${ctx.who} at each of ${A} and ${B}. Which statement correctly compares the two data sets?`,
      key,
      [
        `${meanPart(rel)}, and ${sdPart(!aSpread)}`,
        `${meanPart(wrongMean)}, and ${sdPart(aSpread)}`,
        `${meanPart(rel)}, and the standard deviations are equal.`,
      ],
      `${A}: mean = ${dec(mA)}; ${B}: mean = ${dec(mB)} (the ${v.spreadFirst ? B : A} data are symmetric about 3). The ${aSpread ? A : B} data are piled at 1 and 5, far from the mean, while the other data cluster at 3, so the standard deviation for ${aSpread ? A : B} is greater. Both data sets have range 4, but equal ranges do not make standard deviations equal; the other choices reverse the comparison of the means or of the spreads.`,
      cA.reduce((s, n) => s + n, 0) === 20 &&
        cB.reduce((s, n) => s + n, 0) === 20 &&
        Math.abs(sd(cA) - sd(cB)) > 0.4 &&
        (rel === 0 || Math.abs(mA - mB) >= 0.05),
      table(
        `Frequencies of ${ctx.plural}`,
        [ctx.col, A, B],
        ...[1, 2, 3, 4, 5].map((x, i) => [String(x), cA[i]!, cB[i]!] as [string, number, number]),
      ),
    );
  }),
  G("two-way-conditional-excluding", 2, "a", (r) => {
    // Restrict to one row, then drop one column before dividing.
    const ctx = r.pick([
      {
        rows: ["Grade 10", "Grade 11"],
        cols: ["Robotics", "Art", "Music"],
        who: "students",
        pick: "elective",
      },
      {
        rows: ["Morning", "Evening"],
        cols: ["Yoga", "Cycling", "Swimming"],
        who: "gym members",
        pick: "class",
      },
      {
        rows: ["Weekday", "Weekend"],
        cols: ["Bus", "Train", "Car"],
        who: "commuters",
        pick: "mode of travel",
      },
    ] as const);
    const v = draw(
      () => ({
        x: [r.int(8, 30), r.int(8, 30), r.int(8, 30)],
        y: [r.int(8, 30), r.int(8, 30), r.int(8, 30)],
        row: r.int(0, 1),
        target: r.int(0, 2),
        drop: r.int(1, 2),
      }),
      (v) => {
        const cells = v.row === 0 ? v.x : v.y;
        const t = v.target,
          d = (v.target + v.drop) % 3,
          o = 3 - t - d;
        const rowTotal = cells[0]! + cells[1]! + cells[2]!;
        const colTotal = v.x[t]! + v.y[t]!;
        return distinct(
          frac(cells[t]!, cells[t]! + cells[o]!),
          frac(cells[t]!, rowTotal),
          frac(cells[t]!, colTotal),
          frac(cells[t]! + cells[o]!, rowTotal),
        );
      },
    );
    const cells = v.row === 0 ? v.x : v.y;
    const t = v.target,
      d = (v.target + v.drop) % 3,
      o = 3 - t - d;
    const [c0, c1, c2] = ctx.cols;
    const names = [c0, c1, c2];
    const rowName = ctx.rows[v.row]!;
    const rowTotal = cells[0]! + cells[1]! + cells[2]!;
    const colTotal = v.x[t]! + v.y[t]!;
    return Q(
      `The table shows the ${ctx.pick} chosen by each of ${v.x.concat(v.y).reduce((s, n) => s + n, 0)} ${ctx.who}, by group. One of the ${rowName.toLowerCase()} ${ctx.who} who did not choose ${names[d]!.toLowerCase()} will be selected at random. What is the probability that this person chose ${names[t]!.toLowerCase()}?`,
      frac(cells[t]!, cells[t]! + cells[o]!),
      [frac(cells[t]!, rowTotal), frac(cells[t]!, colTotal), frac(cells[t]! + cells[o]!, rowTotal)],
      `Only the ${rowName} row counts, and ${names[d]} is left out: ${cells[t]} chose ${names[t]} and ${cells[o]} chose ${names[o]}, so the probability is ${cells[t]}/${cells[t]! + cells[o]!} = ${frac(cells[t]!, cells[t]! + cells[o]!)}. ${frac(cells[t]!, rowTotal)} keeps the ${names[d]} group in the denominator, ${frac(cells[t]!, colTotal)} divides by everyone who chose ${names[t]} (the reverse condition), and ${frac(cells[t]! + cells[o]!, rowTotal)} is the probability of not choosing ${names[d]}.`,
      cells[t]! + cells[o]! + cells[d]! === rowTotal && t !== d && o !== t && o !== d,
      table(
        `${ctx.who[0]!.toUpperCase()}${ctx.who.slice(1)} by group`,
        ["Group", c0, c1, c2, "Total"],
        [ctx.rows[0], v.x[0]!, v.x[1]!, v.x[2]!, v.x[0]! + v.x[1]! + v.x[2]!],
        [ctx.rows[1], v.y[0]!, v.y[1]!, v.y[2]!, v.y[0]! + v.y[1]! + v.y[2]!],
      ),
    );
  }),
  // Algebra
  G("system-solution-line-constant", 0, "a", (r) => {
    // Substitute the relation into the first equation, solve, then find k from the second.
    const v = draw(
      () => {
        const a1 = r.int(2, 7),
          b1 = r.int(2, 6),
          dd = r.pick([-4, -3, -2, 2, 3, 4, 5]),
          x0 = r.int(2, 9),
          k = r.pick([-3, -2, 2, 3, 4, 5, 6]),
          b2 = r.int(2, 5);
        const y0 = x0 - dd;
        return { a1, b1, dd, x0, y0, k, b2, c1: a1 * x0 + b1 * y0, c2: k * x0 - b2 * y0 };
      },
      (v) => {
        const slip = (v.c2 - v.b2 * v.y0) / v.x0;
        return (
          v.y0 !== 0 &&
          v.c1 > 0 &&
          v.c2 !== 0 &&
          v.a1 !== v.b1 &&
          Number.isInteger(slip) &&
          distinct(v.k, v.x0, v.y0, slip)
        );
      },
    );
    const { a1, b1, dd, x0, y0, k, b2, c1, c2 } = v;
    const slip = (c2 - b2 * y0) / x0;
    return Q(
      `In the system of equations below, k is a constant.\n${a1}x + ${b1}y = ${c1}\nkx − ${b2}y = ${sn(c2)}\nThe solution (x, y) to the system satisfies y = ${minus("x", dd)}. What is the value of k?`,
      k,
      [x0, y0, slip],
      `Substitute y = ${minus("x", dd)} into the first equation: ${a1}x + ${b1}(${minus("x", dd)}) = ${c1}, so ${a1 + b1}x = ${c1 + b1 * dd} and x = ${x0}; then y = ${sn(y0)}. In the second equation, ${x0}k − ${b2}(${sn(y0)}) = ${sn(c2)}, so ${x0}k = ${sn(c2 + b2 * y0)} and k = ${sn(k)}. ${x0} and ${sn(y0)} are the solution's coordinates, not k, and ${sn(slip)} subtracts ${b2}(${sn(y0)}) from ${sn(c2)} instead of adding it.`,
      a1 * x0 + b1 * (x0 - dd) === c1 && k * x0 - b2 * y0 === c2,
    );
  }),
];

// ───────────────────── Easier Module 2 (proposed "standard") ─────────────────────
export const V22_MATH_R7_MEDIUM: ShapeFamily[] = [
  G("best-fit-change-interpretation", 2, "s", (r) => {
    // The slope is the change per unit; a change in y divided by the slope gives the change in x.
    const ctx = r.pick([
      {
        y: "height, in centimeters, of a plant",
        x: "weeks after planting",
        xu: "weeks",
        yu: "centimeters",
      },
      { y: "fare, in dollars, for a taxi ride", x: "miles traveled", xu: "miles", yu: "dollars" },
      {
        y: "temperature, in degrees Fahrenheit, of an oven",
        x: "minutes after it was turned on",
        xu: "minutes",
        yu: "degrees",
      },
    ] as const);
    const v = draw(
      () => {
        const m = r.pick([1.5, 2.5, 0.8, 1.2, 3.5, 0.6]);
        const n = r.int(4, 12);
        return { m, n, b: r.int(3, 40), D: Number((m * n).toFixed(4)) };
      },
      (v) =>
        Math.abs(v.D * 10 - Math.round(v.D * 10)) < 1e-9 &&
        distinct(v.n, dec(v.D * v.m), dec(v.m), dec((v.b + v.D) / v.m)) &&
        v.n !== v.b,
    );
    const { m, n, b, D } = v;
    return Q(
      `For a set of data, the line of best fit is y = ${m}x + ${b}, where y is the predicted ${ctx.y} and x is the number of ${ctx.x}. According to this model, an increase of how many ${ctx.xu} corresponds to a predicted increase of ${dec(D)} ${ctx.yu}?`,
      n,
      [dec(D * m), dec(m), dec((b + D) / m)],
      `The slope ${m} is the predicted increase in y for each 1-unit increase in x, so an increase of ${dec(D)} needs ${dec(D)} ÷ ${m} = ${n} ${ctx.xu}. ${dec(D * m)} multiplies instead of dividing, ${m} is the increase for one unit of x, and ${dec((b + D) / m)} incorrectly adds the intercept ${b} to the change ${dec(D)} before dividing by the slope; the intercept cancels when comparing two predicted values.`,
      near(m * n, D),
    );
  }),
  G("margin-of-error-greatest-count", 2, "s", (r) => {
    // The interval is p ± m percent; its upper end applies to the whole population.
    const v = draw(
      () => ({
        N: r.pick([8000, 12000, 15000, 20000, 25000]),
        n: r.pick([300, 400, 500, 600]),
        p: r.int(24, 62),
        e: r.int(2, 5),
      }),
      (v) => distinct(v.p + v.e, v.p, v.p - v.e),
    );
    const ctx = r.pick([
      { who: "residents of a town", short: "residents", act: "support building a new library" },
      {
        who: "students at a university",
        short: "students",
        act: "use the campus shuttle each week",
      },
      { who: "households in a county", short: "households", act: "own at least one bicycle" },
    ] as const);
    const { N, n, p, e } = v;
    const count = (pct: number, of: number) => (pct * of) / 100;
    const fmt = (x: number) => x.toLocaleString("en-US");
    return Q(
      `A survey of a random sample of ${n} of the ${fmt(N)} ${ctx.who} found that ${p}% of those surveyed ${ctx.act}. The margin of error for this estimate is ${e} percentage points. Based on the survey, which of the following is the greatest plausible number of the ${fmt(N)} ${ctx.short} who ${ctx.act}?`,
      fmt(count(p + e, N)),
      [fmt(count(p, N)), fmt(count(p - e, N)), fmt(count(p + e, n))],
      `Plausible percents run from ${p} − ${e} = ${p - e}% to ${p} + ${e} = ${p + e}%. The greatest plausible number is ${p + e}% of ${fmt(N)}, or ${fmt(count(p + e, N))}. ${fmt(count(p, N))} uses the sample percent itself, ${fmt(count(p - e, N))} is the least plausible number, and ${fmt(count(p + e, n))} applies ${p + e}% to the ${n} people surveyed instead of the whole population.`,
      Number.isInteger(count(p + e, N)) && Number.isInteger(count(p + e, n)),
    );
  }),
  G("sine-hypotenuse-adjacent-leg", 3, "s", (r) => {
    // sin A = BC/AB fixes the scale; the Pythagorean theorem gives the remaining leg.
    const v = draw(
      () => {
        const [s, l, h] = r.pick(TRIPLES);
        const [a, b] = r.int(0, 1) === 1 ? [l, s] : [s, l];
        return { a, b, h, k: h > 17 ? 2 : r.int(2, 4) };
      },
      (v) => distinct(v.b * v.k, v.a * v.k, v.b, (v.h - v.a) * v.k),
    );
    const { a, b, h, k } = v;
    return Q(
      `A ramp, a vertical support post, and level ground form right triangle ABC shown, with the right angle at C. For the angle A between the ramp and the ground, sin A = ${a}/${h}. In feet, how long is the ground segment AC?`,
      b * k,
      [a * k, b, (h - a) * k],
      `sin A = BC/AB, so BC = ${a}/${h} × ${h * k} = ${a * k}. Then AC = √(${h * k}² − ${a * k}²) = ${b * k}. ${a * k} is BC, the side opposite angle A; ${b} does not scale by AB/${h} = ${k}; and ${(h - a) * k} subtracts the side lengths instead of their squares.`,
      (a * k) ** 2 + (b * k) ** 2 === (h * k) ** 2,
      // The figure supplies AB, which the prose leaves out.
      {
        kind: "right-triangle",
        vertical: "",
        base: "",
        hypotenuse: String(h * k),
        vertices: ["B", "C", "A"],
      },
    );
  }),
  G("circle-center-through-point", 3, "s", (r) => {
    // The radius is the distance from the center to the point; the equation uses r².
    const v = draw(
      () => {
        const [s, l] = r.pick(TRIPLES.slice(0, 2));
        const [dx, dy] = r.int(0, 1) === 1 ? [l, s] : [s, l];
        return {
          h: r.pick([-5, -4, -3, -2, 2, 3, 4, 5]),
          k: r.pick([-5, -4, -3, -2, 2, 3, 4, 5]),
          dx: dx * r.pick([1, -1]),
          dy: dy * r.pick([1, -1]),
        };
      },
      (v) => Math.abs(v.h) !== Math.abs(v.k),
    );
    const { h, k, dx, dy } = v;
    const r2 = dx * dx + dy * dy;
    const rad = Math.sqrt(r2);
    const sum = (Math.abs(dx) + Math.abs(dy)) ** 2;
    const eq = (hh: number, kk: number, rhs: number) =>
      `(${minus("x", hh)})² + (${minus("y", kk)})² = ${rhs}`;
    return Q(
      `A circle in the xy-plane has its center at (${sn(h)}, ${sn(k)}) and passes through the point (${sn(h + dx)}, ${sn(k + dy)}). Which equation represents this circle?`,
      eq(h, k, r2),
      [eq(h, k, rad), eq(-h, -k, r2), eq(h, k, sum)],
      `The radius is the distance from (${sn(h)}, ${sn(k)}) to (${sn(h + dx)}, ${sn(k + dy)}): √(${Math.abs(dx)}² + ${Math.abs(dy)}²) = ${rad}. The equation is (x − h)² + (y − k)² = r², so the right side is ${r2}. "= ${rad}" uses r instead of r², the equation with (${minus("x", -h)}) and (${minus("y", -k)}) has the signs of the center reversed, and "= ${sum}" squares the sum ${Math.abs(dx)} + ${Math.abs(dy)} instead of adding the squares.`,
      r2 === rad * rad && Number.isInteger(rad),
    );
  }),
  G("exponential-table-equation", 1, "s", (r) => {
    // A constant ratio between rows gives the base; the value at x = 0 gives the coefficient.
    const base = r.pick([
      { b: "2", n: 2, d: 1 },
      { b: "3", n: 3, d: 1 },
      { b: "1.5", n: 3, d: 2 },
      { b: "0.8", n: 4, d: 5 },
    ] as const);
    const A =
      base.d === 2
        ? 8 * r.int(2, 6)
        : base.d === 5
          ? 125 * r.int(1, 2)
          : draw(
              () => r.int(4, 12),
              (a) => a !== base.n,
            );
    const at = (x: number) => (A * base.n ** x) / base.d ** x;
    const rate = dec(Math.abs(base.n / base.d - 1));
    const diff = at(1) - at(0);
    const model = (a: string, b: string) => `f(x) = ${a}(${b})ˣ`;
    const linear = `f(x) = ${A}${diff < 0 ? " − " : " + "}${Math.abs(diff)}x`;
    return Q(
      `The table shows four values of x and their corresponding values of f(x), where f is an exponential function. Which equation defines f?`,
      model(String(A), base.b),
      [model(base.b, String(A)), model(String(A), rate), linear],
      `Each value of f(x) is ${base.b} times the one before (${at(0)} to ${at(1)} to ${at(2)}), so the base is ${base.b}; f(0) = ${A}, so f(x) = ${A}(${base.b})ˣ. ${model(base.b, String(A))} swaps the coefficient and the base, ${model(String(A), rate)} uses the percent change ${rate} as the base instead of the factor, and ${linear} fits only the first two rows with a constant difference.`,
      [0, 1, 2, 3].every((x) => Number.isInteger(at(x))) && at(1) / at(0) === base.n / base.d,
      table(
        "Values of f",
        ["x", "f(x)"],
        ...[0, 1, 2, 3].map((x) => [String(x), at(x)] as [string, number]),
      ),
    );
  }),
  G("vertex-form-shift-evaluate", 1, "s", (r) => {
    // Translate the function (left = x + a inside, down = subtract outside), then substitute 0.
    const v = draw(
      () => ({
        h: r.pick([-4, -3, -2, 2, 3, 4, 5]),
        k: r.int(-6, 8),
        a: r.int(2, 5),
        b: r.int(2, 7),
      }),
      (v) => {
        const key = (v.a - v.h) ** 2 + v.k - v.b;
        return (
          v.k !== 0 &&
          v.a !== v.h &&
          distinct(
            key,
            (-v.a - v.h) ** 2 + v.k - v.b,
            (v.a - v.h) ** 2 + v.k,
            (v.a - v.h) ** 2 + v.k + v.b,
          )
        );
      },
    );
    const { h, k, a, b } = v;
    const g0 = (a - h) ** 2 + k - b;
    return Q(
      `Let f(x) = (${minus("x", h)})²${term(k)}. Translating the graph of y = f(x) left ${a} units and down ${b} units produces the graph of y = g(x). Find g(0).`,
      g0,
      [(-a - h) ** 2 + k - b, (a - h) ** 2 + k, (a - h) ** 2 + k + b],
      `Shifting left ${a} replaces x with x + ${a}, and shifting down ${b} subtracts ${b}: g(x) = (${minus(`x + ${a}`, h)})²${term(k)} − ${b}. Then g(0) = (${sn(a - h)})²${term(k)} − ${b} = ${sn(g0)}. ${sn((-a - h) ** 2 + k - b)} shifts right instead of left, ${sn((a - h) ** 2 + k)} leaves out the downward shift, and ${sn((a - h) ** 2 + k + b)} shifts up instead of down.`,
      g0 === (0 + a - h) ** 2 + k - b,
    );
  }),
];

export const V22_MATH_R7: ShapeFamily[] = [...V22_MATH_R7_HARD, ...V22_MATH_R7_MEDIUM];
