import { F, Q, frac, near, num, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/**
 * New original Algebra structures for the Extreme Module 2 drill (2026-12-12): multi-step reasoning
 * about systems, absolute value, inequalities and transformed lines, with no mixture or
 * "constant" wording. Advanced by proposal; the drill uses a family only after Codex approves it.
 * Not part of any exam pool. Every answer is checked forward against the prompt.
 */
const G = (id: string, make: (r: FamilyRandom) => CheckedDraft): ShapeFamily => ({
  ...F(id, 0, "a", (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`x1-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`x1-${id}: duplicate distractor`);
    return q;
  }),
  id: `x1-${id}`,
});

const signed = (n: number) => `${n < 0 ? "−" : "+"} ${Math.abs(n)}`;

export const EXTREME_NEW_MATH: ShapeFamily[] = [
  G("no-solution-sum", (r) => {
    // kx + by = c1 and dx + (k + m)y = c2 have no solution when k(k + m) = bd and the constants differ.
    const r1 = r.int(2, 6),
      r2 = -r.int(2, 6),
      sum = r1 + r2,
      m = -sum,
      prod = -r1 * r2,
      b = r.pick([1, 2, 3, 4, 5, 6]),
      d = prod / b;
    if (!Number.isInteger(d) || sum === 0) throw new Error("no integer system");
    const c1 = r.int(5, 15),
      c2 = r.int(16, 30);
    const none = (k: number) => {
      const a2 = d,
        b2 = k + m;
      return k * b2 - a2 * b === 0 && !(k * c2 === a2 * c1 && b * c2 === b2 * c1);
    };
    return Q(
      `The system of equations shown has no solution for exactly two values of k.\nkx + ${b}y = ${c1}\n${d}x + (k ${signed(m)})y = ${c2}\nWhat is the sum of these two values of k?`,
      sum,
      [-sum, prod, r1],
      `The system has no solution when the left sides are proportional but the right sides are not: k(k ${signed(m)}) = ${b}·${d} = ${prod}, so k² ${signed(m)}k − ${prod} = 0. The roots are ${r1} and ${r2}, and for both the right sides are not in the same ratio. The sum is ${sum}.`,
      none(r1) && none(r2),
    );
  }),
  G("nested-absolute-product", (r) => {
    const a = r.int(8, 14),
      b = r.int(6, 9),
      c = r.int(2, 4),
      hi = b + c,
      lo = b - c;
    const sols = [a + hi, a - hi, a + lo, a - lo];
    const ans = sols.reduce((p, s) => p * s, 1);
    const holds = sols.every((s) => Math.abs(Math.abs(s - a) - b) === c);
    return Q(
      `What is the product of all real solutions of the equation ||x − ${a}| − ${b}| = ${c}?`,
      ans,
      [(a + hi) * (a - hi), (a + lo) * (a - lo), sols[0]! * sols[2]!],
      `Either |x − ${a}| − ${b} = ${c} or |x − ${a}| − ${b} = −${c}, so |x − ${a}| = ${hi} or |x − ${a}| = ${lo}. Both are positive, giving four solutions: ${sols.map(num).join(", ")}. Their product is ${ans}.`,
      holds && new Set(sols).size === 4 && lo > 0,
    );
  }),
  G("integers-both-conditions", (r) => {
    const p = r.int(2, 5),
      q0 = r.int(1, 9),
      lowCut = r.int(2, 12),
      m = r.int(1, 6),
      n = r.int(8, 14);
    const left = Math.floor((lowCut + q0) / p) + 1;
    let count = 0;
    for (let x = m - n; x <= m + n; x++) if (p * x - q0 > lowCut) count++;
    if (count < 4 || m - n >= left) throw new Error("range");
    return Q(
      `How many integers x satisfy both ${p}x − ${q0} > ${lowCut} and |x − ${m}| ≤ ${n}?`,
      count,
      [count - 1, 2 * n + 1, count + 1],
      `The first inequality gives x > ${frac(lowCut + q0, p)}, so x ≥ ${left}. The second gives ${m - n} ≤ x ≤ ${m + n}. The integers from ${left} to ${m + n} number ${m + n - left + 1}.`,
      count === m + n - left + 1,
    );
  }),
  G("transformed-line-root", (r) => {
    const mm = r.pick([2, 3, 4, -2, -3]),
      bb = r.int(-6, 9),
      h = r.int(2, 6),
      k = r.int(3, 12),
      s = r.pick([1, 2, 3]);
    // g(x) = s·f(x − h) − k with f(x) = mm·x + bb; g(x) = 0 at x = h + (k − s·bb) / (s·mm).
    const top = k - s * bb,
      bot = s * mm;
    const x = h + top / bot;
    const ans = frac(h * bot + top, bot);
    const f = (t: number) => mm * t + bb;
    return Q(
      `The function f is defined by f(x) = ${mm}x ${signed(bb)}. The function g is defined by g(x) = ${s === 1 ? "" : s}f(x − ${h}) − ${k}. For what value of x does g(x) = 0?`,
      ans,
      [frac(h * bot - top, bot), frac(top, bot), frac(-h * bot + top, bot)],
      `g(x) = 0 means ${s === 1 ? "" : `${s}·`}f(x − ${h}) = ${k}, so ${mm}(x − ${h}) ${signed(bb)} = ${frac(k, s)}. Then x − ${h} = ${frac(top, bot)} and x = ${ans}.`,
      near(s * f(x - h) - k, 0),
    );
  }),
  G("minimum-adult-tickets", (r) => {
    const S = r.int(6, 10),
      A = S + r.int(5, 9),
      T = r.int(120, 220),
      need = r.int(15, 40);
    // Revenue with x adult tickets is A·x + S·(T − x); it must reach R.
    const R = S * T + (A - S) * need - r.int(1, A - S - 1);
    const minX = Math.ceil((R - S * T) / (A - S));
    const holds = A * minX + S * (T - minX) >= R && A * (minX - 1) + S * (T - minX + 1) < R;
    return Q(
      `A theater sells adult tickets for $${A} and student tickets for $${S}. For one show it sells exactly ${T} tickets and needs at least $${R.toLocaleString("en-US")} in ticket revenue. What is the least number of adult tickets the theater must sell?`,
      minX,
      [minX - 1, minX + 1, Math.round(R / A)],
      `If x adult tickets are sold, revenue is ${A}x + ${S}(${T} − x) = ${A - S}x + ${S * T}. Requiring ${A - S}x + ${S * T} ≥ ${R} gives x ≥ ${frac(R - S * T, A - S)}, so the least whole number is ${minX}.`,
      holds,
    );
  }),
  G("intersection-through-origin-slope", (r) => {
    const px = r.pick([2, 3, 4, 5, 6, 7]),
      qy = r.pick([3, 5, 7, 9, 11]),
      s1 = r.pick([2, 3, -1, -2]),
      s2 = r.pick([1, 4, 5, -3]);
    if (s1 === s2 || px === qy) throw new Error("degenerate");
    const b1 = qy - s1 * px,
      b2 = qy - s2 * px;
    const ans = frac(qy, px);
    return Q(
      `In the xy-plane, line m passes through the origin and through the point where the graphs of y = ${s1}x ${signed(b1)} and y = ${s2}x ${signed(b2)} intersect. What is the slope of line m?`,
      ans,
      [frac(px, qy), String(qy), frac(s1 + s2, 2)],
      `Setting ${s1}x ${signed(b1)} = ${s2}x ${signed(b2)} gives x = ${px}, and then y = ${qy}. The slope from the origin to (${px}, ${qy}) is ${ans}.`,
      s1 * px + b1 === qy && s2 * px + b2 === qy,
    );
  }),
];
