import { F, Q, frac, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Realism v27 (Claude): pilot Module 2 structures that Codex rates before the rest of v27 is written.
 * Each chains three linked ideas, the pattern Codex kept as advanced in v25 and v26: set two
 * expressions equal and read the discriminant as an inequality, combine two constraints and round
 * the right way, or convert a half-life into a growth factor for another unit of time. Proposed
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
  // Advanced Math: a half-life in hours becomes the decay factor per day
  G("half-life-hours-to-daily-factor", 1, (r) => {
    const { hours, start } = draw(
      () => ({ hours: r.pick([3, 4, 6, 8] as const), start: r.int(3, 18) * 40 }),
      () => true,
    );
    const per = 24 / hours; // half-lives in one day
    const answer = `1/${2 ** per}`;
    const wrong = [`1/${2 * per}`, `1/${2 ** hours}`, "1/2"];
    return Q(
      `The mass of a radioactive sample is ${start} grams and decreases by half every ${hours} hours. The mass, in grams, of the sample t days from now can be modeled by m(t) = ${start}b^t, where b is a constant. What is the value of b?`,
      answer,
      wrong,
      `One day is 24 hours, which is 24 ÷ ${hours} = ${per} half-lives, so each day the mass is multiplied by (1/2)^${per} = ${answer}. That makes b = ${answer}. ${wrong[0]} multiplies 2 by the ${per} half-lives instead of raising it to that power, ${wrong[1]} uses the ${hours} hours as the exponent, and 1/2 is the factor for ${hours} hours, not for a whole day.`,
      Math.abs((1 / 2) ** per - 1 / 2 ** per) < 1e-12 && per === Math.round(per),
    );
  }),
];

/** Keeps the parabola family's four values distinct. */
function d0(d: number, t: number, h: number, a: number) {
  const b = 2 * a * h;
  return new Set([d + t - 1, d + t, t - 1, d + (b * b) / 4 - 1]).size === 4 && d !== 0;
}
