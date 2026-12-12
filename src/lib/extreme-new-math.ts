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
  G("three-solution-absolute", (r) => {
    // ||x − a| − b| = c has exactly three solutions only when c = b, namely a and a ± 2b.
    const a = r.int(2, 12),
      b = r.int(3, 9),
      greatest = a + 2 * b;
    const solutions = (c: number) => {
      const found = new Set<number>();
      for (let x = a - 40; x <= a + 40; x++) if (Math.abs(Math.abs(x - a) - b) === c) found.add(x);
      return found.size;
    };
    return Q(
      `The equation ||x − a| − ${b}| = c, where a is a number and c is a positive number, has exactly three distinct real solutions. The greatest of the three solutions is ${greatest}. What is the value of a + c?`,
      a + b,
      [a + 2 * b, greatest + b, a - b],
      `Writing |x − a| = ${b} + c or |x − a| = ${b} − c, there are three solutions only when ${b} − c = 0, so c = ${b}. The solutions are a − ${2 * b}, a, and a + ${2 * b}, so a + ${2 * b} = ${greatest} and a = ${a}. Then a + c = ${a + b}.`,
      solutions(b) === 3 && greatest - 2 * b === a,
    );
  }),
  G("boundary-values-sum", (r) => {
    // px − q < c has exactly N positive integer solutions for some integer values of c; add them up.
    const p = r.int(3, 6),
      q0 = r.int(1, 8),
      N = r.int(3, 8);
    const solutions = (c: number) => {
      let k = 0;
      for (let x = 1; x <= 60; x++) if (p * x - q0 < c) k++;
      return k;
    };
    const values: number[] = [];
    for (let c = -20; c <= 80; c++) if (solutions(c) === N) values.push(c);
    if (values.length !== p) throw new Error("unexpected count");
    const ans = values.reduce((sum, c) => sum + c, 0);
    const low = values[0]!,
      high = values[values.length - 1]!;
    return Q(
      `The inequality ${p}x − ${q0} < c, where c is an integer, has exactly ${N} positive integer solutions. What is the sum of all possible values of c?`,
      ans,
      [ans - p, high, (low + high) * p],
      `Exactly ${N} positive integers satisfy the inequality when x = ${N} works and x = ${N + 1} does not: ${p}(${N}) − ${q0} < c ≤ ${p}(${N + 1}) − ${q0}, so c is an integer from ${low} to ${high}. These ${p} values sum to ${ans}.`,
      values.every((c) => solutions(c) === N) && values.length === p,
    );
  }),
  G("transformed-line-from-points", (r) => {
    const mm = r.pick([2, 3, 4, -2, -3]),
      bb = r.int(-6, 9),
      h = r.int(2, 6),
      k = r.int(3, 12),
      s = r.pick([2, 3]);
    const f = (t: number) => mm * t + bb;
    // f(1) and f(4) are given; g(x) = s·f(x − h) − k; find the x with g(x) = 0.
    const top = k - s * bb,
      bot = s * mm;
    const x = h + top / bot;
    const ans = frac(h * bot + top, bot);
    return Q(
      `The linear function f satisfies f(1) = ${f(1)} and f(4) = ${f(4)}. The function g is defined by g(x) = ${s}f(x − ${h}) − ${k}. For what value of x does g(x) = 0?`,
      ans,
      [frac(h * bot - top, bot), frac(top, bot), frac(h * bot + top - bot, bot)],
      `The slope of f is (${f(4)} − ${f(1)})/3 = ${mm}, so f(x) = ${mm}x ${signed(bb)}. Then g(x) = 0 means ${s}f(x − ${h}) = ${k}, so f(x − ${h}) = ${frac(k, s)}, ${mm}(x − ${h}) ${signed(bb)} = ${frac(k, s)}, and x = ${ans}.`,
      near(s * f(x - h) - k, 0),
    );
  }),
  G("ticket-range-count", (r) => {
    const S = r.int(6, 10),
      A = S + r.int(5, 9),
      T = r.int(120, 220),
      need = r.int(15, 40),
      room = r.int(8, 30);
    // Revenue with x adult tickets is A·x + S·(T − x) ≥ R, and the hall has only x ≤ cap adult seats.
    const R = S * T + (A - S) * need - r.int(1, A - S - 1);
    const minX = Math.ceil((R - S * T) / (A - S));
    const cap = minX + room;
    const count = cap - minX + 1;
    const holds = A * minX + S * (T - minX) >= R && A * (minX - 1) + S * (T - minX + 1) < R;
    return Q(
      `A theater sells adult tickets for $${A} and student tickets for $${S}. For one show it sells exactly ${T} tickets, brings in at least $${R.toLocaleString("en-US")} from tickets, and sells no more than ${cap} adult tickets. How many different numbers of adult tickets could the theater have sold?`,
      count,
      [count - 1, count + 1, cap - Math.round(R / A) + 1],
      `With x adult tickets, revenue is ${A}x + ${S}(${T} − x) = ${A - S}x + ${S * T}, which must be at least ${R}, so x ≥ ${frac(R - S * T, A - S)} and x ≥ ${minX}. With x ≤ ${cap}, the possible values run from ${minX} to ${cap}: ${count} values.`,
      holds && cap >= minX,
    );
  }),
  G("three-lines-meet", (r) => {
    // y = s1·x + b1, y = s2·x + k, and y = σx meet at one point; find k.
    const px = r.pick([2, 3, 4, 5, 6]),
      sigma = r.pick([3, 4, 5, 6, 7]),
      s1 = r.pick([-2, -1, 1, 2]),
      s2 = r.pick([-3, -1, 2, 8]);
    if (s1 === s2 || sigma === s1 || sigma === s2) throw new Error("degenerate");
    const b1 = (sigma - s1) * px,
      k = (sigma - s2) * px,
      qy = sigma * px;
    return Q(
      `In the xy-plane, the graphs of y = ${s1}x + ${b1}, y = ${s2}x + k, and y = ${sigma}x all pass through the same point. What is the value of k?`,
      k,
      [px, b1, qy],
      `The first and third lines meet where ${s1}x + ${b1} = ${sigma}x, so x = ${px} and y = ${qy}. The second line passes through (${px}, ${qy}): ${qy} = ${s2}(${px}) + k, so k = ${k}.`,
      s1 * px + b1 === qy && s2 * px + k === qy,
    );
  }),
];
