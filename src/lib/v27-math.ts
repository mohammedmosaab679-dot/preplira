import { F, Q, co, frac, num, sg, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Realism v27 (Claude): pilot Module 2 structures that Codex rates before the rest of v27 is written.
 * Each chains three linked ideas, the pattern Codex kept as advanced in v25 and v26: set two
 * expressions equal and read the discriminant as an inequality, combine two constraints and round
 * the right way, or infer an hourly rate from two readings and express it per day. Proposed
 * label "advanced"; Codex reviews labels. Every distractor is one named mistake. Used only by v27.
 */
const STANDARD_V27 = new Set<string>(["percentage-points-count-change"]);
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, STANDARD_V27.has(id) ? "s" : "a", (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v27-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v27-${id}: duplicate distractor`);
    return q;
  }),
  id: `v27-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean, tries = 400): T {
  for (let i = 0; i < tries; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  return gen();
}
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));

export const V27_MATH: ShapeFamily[] = [
  // Advanced Math: a parabola and a horizontal line meet twice; the greatest integer constant
  G("parabola-line-two-points-greatest-constant", 1, (r) => {
    const { a, h, d } = draw(
      () => ({ a: r.pick([1, 2, 3] as const), h: r.int(2, 6), d: r.int(-6, 9) }),
      (v) => {
        const t = v.a * v.h * v.h; // b²/(4a) with b = 2ah
        return d0(v.d, t, v.h, v.a) && t > 1;
      },
    );
    const b = 2 * a * h;
    const t = a * h * h;
    // a x² − b x + k = d has two real solutions when b² − 4a(k − d) > 0, that is k < d + b²/(4a).
    const answer = d + t - 1;
    const wrong = [d + t, t - 1, d + (b * b) / 4 - 1];
    const lead = a === 1 ? "" : String(a);
    return Q(
      `In the xy-plane, the graph of y = ${lead}x² − ${b}x + k, where k is a constant, intersects the line y = ${signed(d)} at exactly two points. What is the greatest possible integer value of k?`,
      signed(answer),
      wrong.map(signed),
      `Setting ${lead}x² − ${b}x + k equal to ${signed(d)} gives ${lead}x² − ${b}x + (k ${d < 0 ? "+" : "−"} ${Math.abs(d)}) = 0. Two intersection points mean two real solutions, so the discriminant is positive: ${b}² − 4(${a})(k ${d < 0 ? "+" : "−"} ${Math.abs(d)}) > 0, which gives k < ${signed(d + t)}. The greatest integer below ${signed(d + t)} is ${signed(answer)}. ${signed(d + t)} itself makes the line touch the vertex at one point, ${signed(t - 1)} forgets to move the line's ${signed(d)} to the left side, and ${signed(wrong[2]!)} drops the leading coefficient from 4ac.`,
      b * b - 4 * a * (answer - d) > 0 && b * b - 4 * a * (answer + 1 - d) <= 0,
    );
  }),
  // Algebra: two constraints on two kinds of boxes; the fewest large boxes, rounding up
  G("box-mix-fewest-large", 0, (r) => {
    const { small, large, n, w } = draw(
      () => ({
        small: r.pick([3, 4, 5, 6] as const),
        large: r.pick([8, 9, 10, 12, 15] as const),
        n: r.int(14, 30),
        w: r.int(10, 40) * 5,
      }),
      (v) => {
        const need = (v.w - v.small * v.n) / (v.large - v.small);
        const ans = Math.ceil(need);
        return (
          v.large > v.small &&
          need > 1 &&
          ans < v.n &&
          !Number.isInteger(need) &&
          new Set([ans, Math.floor(need), Math.ceil(v.w / v.large), v.n - ans]).size === 4
        );
      },
      2000,
    );
    const need = (w - small * n) / (large - small);
    const answer = Math.ceil(need);
    const wrong = [Math.floor(need), Math.ceil(w / large), n - answer];
    return Q(
      `A shipment uses small boxes that each hold ${small} kilograms and large boxes that each hold ${large} kilograms. The shipment can use at most ${n} boxes in all, and the boxes must hold at least ${w} kilograms in total. What is the least number of large boxes the shipment can use?`,
      answer,
      wrong,
      `Let L be the number of large boxes. Using as many small boxes as allowed, ${n} − L, gives the most weight for a given L, so ${small}(${n} − L) + ${large}L ≥ ${w}, which simplifies to ${large - small}L ≥ ${w - small * n}, or L ≥ ${frac(w - small * n, large - small)}. The least whole number that works is ${answer}. ${Math.floor(need)} rounds down and leaves the shipment short, ${Math.ceil(w / large)} ignores the small boxes, and ${n - answer} is the number of small boxes, not large ones.`,
      small * (n - answer) + large * answer >= w &&
        small * (n - answer + 1) + large * (answer - 1) < w,
    );
  }),
  // Advanced Math: two readings with an unknown starting amount give the rate; express it per day
  G("two-readings-daily-factor", 1, (r) => {
    const { f, g, k, c, t1, grow } = draw(
      () => ({
        f: r.pick([2, 3] as const),
        g: r.pick([4, 6, 8, 12] as const),
        k: r.pick([1, 2, 3] as const),
        c: r.int(2, 9) * 5,
        t1: r.int(2, 5),
        grow: r.pick([true, false] as const),
      }),
      (v) => {
        const e = (24 * v.k) / v.g;
        return (
          Number.isInteger(e) &&
          e >= 2 &&
          v.f ** e <= 729 &&
          new Set([v.f ** e, v.f ** v.k, v.f * e]).size === 3
        );
      },
      2000,
    );
    const e = (24 * k) / g; // factors of f per day
    const big = c * f ** k;
    const [m1, m2] = grow ? [c, big] : [big, c];
    const show = (n: number) => (grow ? String(n) : `1/${n}`);
    const answer = show(f ** e);
    const wrong = [show(f ** k), grow ? `1/${f ** e}` : String(f ** e), show(f * e)];
    const what = grow ? "number of bacteria in a culture" : "mass, in grams, of a sample";
    const unit = grow ? "" : " grams";
    return Q(
      `The ${what} is multiplied by the same factor every hour. It was ${m1}${unit} ${t1} hours after a study began and ${m2}${unit} ${t1 + g} hours after the study began. The ${grow ? "number of bacteria" : "mass"} t days after the study began can be modeled by f(t) = a·b^t, where a and b are positive constants. What is the value of b?`,
      answer,
      wrong,
      `From ${t1} to ${t1 + g} hours the amount went from ${m1} to ${m2}, a factor of ${m2}/${m1} = ${show(f ** k)} over ${g} hours, whatever the starting amount a was. A day is 24 hours, or 24/${g} of those ${g}-hour stretches, so the daily factor is (${show(f ** k)})^(24/${g}) = ${answer}. ${wrong[0]} is the factor for ${g} hours, not for a day; ${wrong[1]} ${grow ? "treats the growth as decay" : "treats the decay as growth"}; and ${wrong[2]} multiplies ${f} by ${e} instead of raising it to that power.`,
      Math.abs((m2 / m1) ** (24 / g) - (grow ? f ** e : 1 / f ** e)) < 1e-9,
    );
  }),
  // Problem solving: a rise in percentage points on a grown base, as a percent change in the count
  G("percentage-points-count-change", 2, (r) => {
    const { n, p, pts, g } = draw(
      () => ({
        n: r.int(2, 9) * 1000,
        p: r.pick([20, 25, 30, 40, 50] as const),
        pts: r.pick([5, 6, 8, 10, 12, 15] as const),
        g: r.pick([10, 20, 25, 50] as const),
      }),
      (v) => {
        const before = (v.n * v.p) / 100;
        const after = (v.n * (100 + v.g) * (v.p + v.pts)) / 10000;
        const pct = ((after - before) / before) * 100;
        const rel = (v.pts / v.p) * 100;
        return (
          Number.isInteger(after) &&
          Number.isInteger(pct) &&
          Number.isInteger(rel) &&
          new Set([pct, v.pts, v.pts + v.g, rel]).size === 4
        );
      },
      4000,
    );
    const before = (n * p) / 100;
    const total = (n * (100 + g)) / 100;
    const after = (total * (p + pts)) / 100;
    const answer = ((after - before) / before) * 100;
    const rel = (pts / p) * 100;
    return Q(
      `In 2020, ${p}% of the ${n.toLocaleString("en-US")} residents of a town used public transit. By 2024, the town's population had grown by ${g}%, and the percentage of residents who used public transit had risen by ${pts} percentage points. By what percent did the number of residents who used public transit increase from 2020 to 2024?`,
      answer,
      [pts, pts + g, rel],
      `In 2020, ${p}% of ${n.toLocaleString("en-US")} is ${before.toLocaleString("en-US")} riders. In 2024 the town had ${total.toLocaleString("en-US")} residents, and ${p + pts}% of them, ${after.toLocaleString("en-US")}, used transit. The count rose by ${(after - before).toLocaleString("en-US")}, which is ${answer}% of ${before.toLocaleString("en-US")}. ${pts} confuses percentage points with percent, ${pts + g} adds the two changes instead of applying both to the count, and ${rel} measures the rise in the share but ignores the larger population.`,
      Math.abs(after / before - 1 - answer / 100) < 1e-9,
    );
  }),
  // Geometry and trigonometry: sine and cosine from a point on the terminal side, minding signs
  G("terminal-point-sine-minus-cosine", 3, (r) => {
    const [a0, b0, c] = r.pick(TRIPLES);
    const second = r.pick([true, false] as const);
    const X = second ? -a0 : a0;
    const Y = second ? b0 : -b0;
    const f = (n: number, d: number) => (n < 0 ? `−${frac(-n, d)}` : frac(n, d));
    const answer = f(Y - X, c);
    return Q(
      `In the xy-plane, angle θ is in standard position, and its terminal side passes through the point (${num(X)}, ${num(Y)}). What is the value of sin θ − cos θ?`,
      answer,
      [f(Y + X, c), f(Y * Math.sign(X), Math.abs(X)), f(X - Y, c)],
      `The point is √(${a0}² + ${b0}²) = ${c} units from the origin, so sin θ = ${f(Y, c)} and cos θ = ${f(X, c)}; the signs come from the point's quadrant. Then sin θ − cos θ = ${f(Y, c)} − (${f(X, c)}) = ${answer}. ${f(Y + X, c)} adds the sine and cosine instead of subtracting, ${f(Y * Math.sign(X), Math.abs(X))} is tan θ, and ${f(X - Y, c)} swaps the sine and the cosine.`,
      a0 * a0 + b0 * b0 === c * c,
    );
  }),
  // Problem solving: a conditional probability from percents of two groups of different sizes
  G("conditional-from-group-percents", 2, (r) => {
    const { p, q, s } = draw(
      () => ({
        p: r.pick([20, 25, 40, 50, 60] as const),
        q: r.pick([30, 40, 50, 60, 70, 80] as const),
        s: r.pick([10, 20, 30, 40] as const),
      }),
      (v) =>
        v.q !== v.s &&
        new Set([
          frac(v.p * v.q, v.p * v.q + (100 - v.p) * v.s),
          frac(v.q, 100),
          frac(v.p * v.q, 10000),
          frac(v.q, v.q + v.s),
        ]).size === 4,
      2000,
    );
    const both = p * q;
    const other = (100 - p) * s;
    const answer = frac(both, both + other);
    return Q(
      `In a city's chess club, ${p}% of the members are high school students. Of the high school students, ${q}% played in the spring tournament, and of the other members, ${s}% played in it. If a member who played in the spring tournament is chosen at random, what is the probability that the member is a high school student?`,
      answer,
      [frac(q, 100), frac(both, 10000), frac(q, q + s)],
      `Picture 100 members: ${p} are high school students, and ${q}% of them, ${both / 100}, played; the other ${100 - p} members include ${other / 100} players. So ${both / 100 + other / 100} members played, and ${both / 100} of them are high school students, a probability of ${answer}. ${frac(q, 100)} is the chance that a high school student played, ${frac(both, 10000)} is the chance that a member is both, and ${frac(q, q + s)} ignores that the two groups differ in size.`,
      Math.abs(both / (both + other) - (p * q) / (p * q + (100 - p) * s)) < 1e-12 &&
        both + other > 0,
    );
  }),
  // Geometry: complete the square for the radius, then a regular hexagon is six equilateral triangles
  G("circle-inscribed-hexagon-area", 3, (r) => {
    const rad = r.pick([4, 6, 8, 10] as const);
    const { h, k } = draw(
      () => ({ h: r.int(-6, 6), k: r.int(-6, 6) }),
      (v) => v.h !== 0 && v.k !== 0,
    );
    const root3 = (n: number) => (n === 1 ? "√3" : `${n}√3`);
    const answer = root3((3 * rad * rad) / 2);
    return Q(
      `In the xy-plane, the graph of ${circleEq(h, k, rad)} is a circle. A regular hexagon is inscribed in the circle. What is the area of the hexagon?`,
      answer,
      [root3(3 * rad * rad), root3(6 * rad * rad), root3((rad * rad) / 4)],
      `Completing the square gives ${square("x", h)} + ${square("y", k)} = ${rad * rad}, so the radius is ${rad}. The radii to the vertices split a regular hexagon into six equilateral triangles with side ${rad}, each with area (√3/4)(${rad})² = ${root3((rad * rad) / 4)}. The hexagon's area is 6 × ${root3((rad * rad) / 4)} = ${answer}. ${root3(3 * rad * rad)} leaves out the ½ in each triangle's area, ${root3(6 * rad * rad)} uses the diameter as the side, and ${root3((rad * rad) / 4)} is one triangle, not six.`,
      rad % 2 === 0,
    );
  }),
  // Advanced Math: symmetry about the vertex places the zeros, which fixes the leading coefficient
  G("intercept-gap-leading-coefficient", 1, (r) => {
    const { m, size, h } = draw(
      () => ({ m: r.int(2, 6), size: r.int(1, 4), h: r.int(-6, 8) }),
      (v) => v.h !== 0 && new Set([-v.size, -v.size / 4, -v.size * v.m, v.size]).size === 4,
    );
    const a = -size;
    const k = size * m * m;
    const d = 2 * m;
    const f = (n: number, dd: number) => (n < 0 ? `−${frac(-n, dd)}` : frac(n, dd));
    return Q(
      `The function f is defined by f(x) = a(x ${sg(-h)})² + ${k}, where a is a constant. The graph of y = f(x) in the xy-plane crosses the x-axis at two points that are ${d} units apart. What is the value of a?`,
      num(a),
      [f(-k, d * d), num(-k / m), num(size)],
      `The graph is symmetric about its axis, x = ${num(h)}, so the two x-intercepts are ${d} ÷ 2 = ${m} units on either side of it, at x = ${num(h - m)} and x = ${num(h + m)}. Then f(${num(h + m)}) = 0 gives a(${m})² + ${k} = 0, so ${m * m}a = −${k} and a = ${num(a)}. ${f(-k, d * d)} uses the full distance of ${d} instead of half of it, ${num(-k / m)} forgets to square ${m}, and ${size} has the wrong sign: a graph with a positive maximum height crosses the x-axis only if it opens downward.`,
      a * m * m + k === 0,
    );
  }),
  // Advanced Math: substitute the line into the circle; the sum of the roots gives the y-coordinates
  G("circle-line-sum-of-y", 1, (r) => {
    const { m, c, rad } = draw(
      () => ({
        m: r.pick([1, 2, 3, -1, -2, -3] as const),
        c: r.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 7, 9] as const),
        rad: r.int(4, 12),
      }),
      (v) => {
        const den = 1 + v.m * v.m;
        return (
          v.c * v.c < v.rad * v.rad * den &&
          new Set([
            frac2(2 * v.c, den),
            frac2(-2 * v.m * v.c, den),
            String(2 * v.c),
            frac2(v.c, den),
          ]).size === 4
        );
      },
      2000,
    );
    const den = 1 + m * m;
    const answer = frac2(2 * c, den);
    return Q(
      `In the xy-plane, the line y = ${co(m)}x ${sg(c)} intersects the circle x² + y² = ${rad * rad} at two points. What is the sum of the y-coordinates of the two points?`,
      answer,
      [frac2(-2 * m * c, den), num(2 * c), frac2(c, den)],
      `Substituting y = ${co(m)}x ${sg(c)} into the circle's equation gives x² + (${co(m)}x ${sg(c)})² = ${rad * rad}, or ${den}x² ${sg(2 * m * c)}x${c * c === rad * rad ? "" : ` ${sg(c * c - rad * rad)}`} = 0. The sum of the two solutions is −(${num(2 * m * c)}) ÷ ${den} = ${frac2(-2 * m * c, den)}. Each y-coordinate is ${co(m)}x ${sg(c)}, so the y-coordinates add to ${num(m)}(${frac2(-2 * m * c, den)}) + 2(${num(c)}) = ${answer}. ${frac2(-2 * m * c, den)} is the sum of the x-coordinates, ${num(2 * c)} drops the x-terms, and ${frac2(c, den)} adds ${num(c)} only once.`,
      Math.abs((-2 * m * m * c) / den + 2 * c - (2 * c) / den) < 1e-12,
    );
  }),
  // Advanced Math: a shared solution can be either root, so both values of k must be found
  G("shared-root-greatest-constant", 1, (r) => {
    const { p, q, L } = draw(
      () => ({ p: r.int(-6, 8), q: r.int(-6, 8), L: r.int(2, 60) }),
      (v) => {
        if (v.p === 0 || v.q === 0 || v.p === v.q || v.p === -v.q) return false;
        if (v.L % v.p !== 0 || v.L % v.q !== 0) return false;
        const kp = v.L / v.p - v.p;
        const kq = v.L / v.q - v.q;
        const hi = Math.max(kp, kq);
        const lo = Math.min(kp, kq);
        return kp !== kq && new Set([hi, lo, -hi, -lo]).size === 4;
      },
      4000,
    );
    const kp = L / p - p;
    const kq = L / q - q;
    const hi = Math.max(kp, kq);
    const lo = Math.min(kp, kq);
    const lin = -(p + q);
    const first = `x² ${lin === 1 ? "+ x" : lin === -1 ? "− x" : `${sg(lin)}x`} ${sg(p * q)} = 0`;
    return Q(
      `The equations ${first} and x² + kx − ${L} = 0, where k is a constant, have at least one real solution in common. What is the greatest possible value of k?`,
      num(hi),
      [num(lo), num(-hi), num(-lo)],
      `The first equation factors as (x ${sg(-p)})(x ${sg(-q)}) = 0, so its solutions are ${num(p)} and ${num(q)}. If ${num(p)} also solves the second equation, then (${num(p)})² + (${num(p)})k − ${L} = 0, so k = ${num(kp)}. If ${num(q)} solves it, then (${num(q)})² + (${num(q)})k − ${L} = 0, so k = ${num(kq)}. The greatest possible value is ${num(hi)}. ${num(lo)} comes from the other shared solution, and ${num(-hi)} and ${num(-lo)} come from a sign slip when solving for k.`,
      p * p + kp * p - L === 0 && q * q + kq * q - L === 0,
    );
  }),
];

/** Keeps the parabola family's four values distinct. */
function d0(d: number, t: number, h: number, a: number) {
  const b = 2 * a * h;
  return new Set([d + t - 1, d + t, t - 1, d + (b * b) / 4 - 1]).size === 4 && d !== 0;
}

const TRIPLES = [
  [3, 4, 5],
  [4, 3, 5],
  [5, 12, 13],
  [12, 5, 13],
  [8, 15, 17],
  [15, 8, 17],
  [7, 24, 25],
] as const;
/** A signed fraction with a true minus sign. */
function frac2(n: number, d: number) {
  return n < 0 ? `−${frac(-n, d)}` : frac(n, d);
}
/** (x − h)² written with signs, or x² when h is 0. */
function square(v: string, h: number) {
  return h === 0 ? `${v}²` : `(${v} ${sg(-h)})²`;
}
/** x² + y² + Dx + Ey + F = 0 for the circle with center (h, k) and radius r. */
function circleEq(h: number, k: number, r: number) {
  const term = (n: number, v: string) => (n === 0 ? "" : ` ${sg(n)}${v}`);
  const f = h * h + k * k - r * r;
  return `x² + y²${term(-2 * h, "x")}${term(-2 * k, "y")}${f === 0 ? "" : ` ${sg(f)}`} = 0`;
}
