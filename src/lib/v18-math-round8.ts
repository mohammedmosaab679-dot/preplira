import { F, Q, frac, num, sg, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Round 8 of realism v18: hard Math whose requested value is reached only by another route — an
 * input that must be found first, a reversed conditional, a vertex that is never mentioned, or a
 * product of roots. Reviewed labels retain three advanced structures; shifting an input before
 * substitution is standard. A version that fails its own check is thrown out.
 */
const H = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const draft = make(r);
    if (!draft.ok) throw new Error(`v18-${id} failed its check`);
    return draft;
  }),
  id: `v18-${id}`,
});
const W = v13Wrong;
const term = (n: number) => (n === 1 ? "+ x" : n === -1 ? "− x" : `${sg(n)}x`);

export const V18_MATH_ROUND8: ShapeFamily[] = [
  // f is given only through f(x + c), so f(k) needs the input x = k − c.
  H("shifted-input-value", 1, "s", (r) => {
    const c = r.pick([2, 3, 4, 5] as const),
      a = r.pick([1, 2, 3] as const),
      b = r.int(-6, 6),
      d = r.int(-5, 9),
      k = r.int(-2, 6);
    const x = k - c;
    const at = (t: number) => a * t * t + b * t + d;
    const value = at(x);
    return Q(
      `The function f satisfies f(x + ${c}) = ${a === 1 ? "" : a}x² ${term(b)} ${sg(d)} for all values of x. What is the value of f(${num(k)})?`,
      value,
      W(value, [at(k), at(k + c), at(c - k), value + a]),
      `f(${num(k)}) = f(x + ${c}) when x + ${c} = ${num(k)}, that is, when x = ${num(x)}. So f(${num(k)}) = ${a}(${num(x)})² ${sg(b)}(${num(x)}) ${sg(d)} = ${value}.`,
      b !== 0 && d !== 0 && x !== 0 && value > 0 && new Set([value, at(k), at(k + c)]).size === 3,
    );
  }),
  // P(Spanish | French) from P(French | Spanish) and P(French | not Spanish).
  H("reversed-conditional", 2, "a", (r) => {
    const p = r.pick([20, 25, 40, 50, 60] as const),
      q = r.pick([20, 30, 40, 50] as const),
      s = r.pick([5, 10, 15, 20] as const);
    const both = p * q,
      onlyFrench = (100 - p) * s;
    const answer = frac(both, both + onlyFrench);
    return Q(
      `At a high school, ${p}% of the students take Spanish. Of the students who take Spanish, ${q}% also take French. Of the students who do not take Spanish, ${s}% take French. If a student who takes French is selected at random, what is the probability that the student also takes Spanish?`,
      answer,
      W(answer, [frac(q, 100), frac(both, 10000), frac(p, 100), frac(q, q + s)]),
      `Per 100 students, ${p} take Spanish and ${q}% of them, or ${both / 100}, also take French. Of the ${100 - p} who do not, ${s}%, or ${onlyFrench / 100}, take French. So ${both / 100 + onlyFrench / 100} students take French, and the probability is ${both / 100}/${both / 100 + onlyFrench / 100} = ${answer}.`,
      q !== s && answer !== frac(q, 100) && answer !== frac(p, 100) && answer !== frac(q, q + s),
    );
  }),
  // Substituting the constraint makes xy a downward parabola; its vertex gives the maximum.
  H("constrained-product-maximum", 1, "a", (r) => {
    const a = r.pick([1, 2, 3] as const),
      b = r.pick([2, 3, 4, 5] as const),
      t = r.int(2, 6);
    const c = 2 * a * b * t,
      best = a * b * t * t;
    return Q(
      `The positive numbers x and y satisfy ${a === 1 ? "" : a}x + ${b}y = ${c}. What is the greatest possible value of the product xy?`,
      best,
      W(best, [4 * best, 2 * best, (c / (a + b)) ** 2, best + a * b]),
      `From the equation, y = (${c} − ${a}x)/${b}, so xy = (${c}x − ${a}x²)/${b}. This parabola opens downward, and its vertex is at x = ${c}/(2 × ${a}) = ${b * t}. Then y = ${a * t}, and xy = ${b * t} × ${a * t} = ${best}.`,
      a !== b,
    );
  }),
  // The two intersection x-values multiply to −k, so the second follows from the first.
  H("other-intersection-height", 1, "a", (r) => {
    const p = r.pick([1, 2, 3, 4] as const),
      q = -r.int(2, 8);
    const k = -p * q,
      m = p + q,
      y = m * q;
    return Q(
      `In the xy-plane, the graphs of y = x² − ${k} and y = mx, where m is a constant, intersect at two points. One of the points has an x-coordinate of ${p}. What is the y-coordinate of the other point?`,
      y,
      W(y, [-q, -m, k, q * q, p * p + k]),
      `At the intersections, x² − mx − ${k} = 0, so the product of the two x-coordinates is −${k}. The other x-coordinate is −${k}/${p} = ${num(q)}. Then m equals the sum of the x-coordinates, ${p} ${sg(q)} = ${num(m)}, so the other point's y-coordinate is (${num(m)})(${num(q)}) = ${y}.`,
      m < 0 && y > 0 && y !== -q && y !== k,
    );
  }),
];
