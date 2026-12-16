import { F, Q, frac, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Realism v27 (Claude): pilot Module 2 structures that Codex rates before the rest of v27 is written.
 * Each chains three linked ideas, the pattern Codex kept as advanced in v25 and v26: set two
 * expressions equal and read the discriminant as an inequality, combine two constraints and round
 * the right way, or infer an hourly rate from two readings and express it per day. Proposed
 * label "advanced"; Codex reviews labels. Every distractor is one named mistake. Used only by v27.
 */
const STANDARD_V27 = new Set<string>([]);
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
      `The ${what} is multiplied by the same factor every hour. It was ${m1}${unit} ${t1} hours after a study began and ${m2}${unit} ${t1 + g} hours after the study began. The ${grow ? "number of bacteria" : "mass"} t days after the study began can be modeled by f(t) = ab^t, where a and b are positive constants. What is the value of b?`,
      answer,
      wrong,
      `From ${t1} to ${t1 + g} hours the amount went from ${m1} to ${m2}, a factor of ${m2}/${m1} = ${show(f ** k)} over ${g} hours, whatever the starting amount a was. A day is 24 hours, or 24/${g} of those ${g}-hour stretches, so the daily factor is (${show(f ** k)})^(24/${g}) = ${answer}. ${wrong[0]} is the factor for ${g} hours, not for a day; ${wrong[1]} ${grow ? "treats the growth as decay" : "treats the decay as growth"}; and ${wrong[2]} multiplies ${f} by ${e} instead of raising it to that power.`,
      Math.abs((m2 / m1) ** (24 / g) - (grow ? f ** e : 1 / f ** e)) < 1e-9,
    );
  }),
];

/** Keeps the parabola family's four values distinct. */
function d0(d: number, t: number, h: number, a: number) {
  const b = 2 * a * h;
  return new Set([d + t - 1, d + t, t - 1, d + (b * b) / 4 - 1]).size === 4 && d !== 0;
}
