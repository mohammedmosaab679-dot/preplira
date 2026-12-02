import { F, Q, co, num, sg, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Round 7 of realism v18: five Math structures, each needing a relationship the prompt does not
 * name (a sum of roots, a cofunction identity, a vertex form, a radian measure, a difference
 * quotient) before any arithmetic. Wrong choices are the results of named slips. Labels reflect
 * the round-seven difficulty review. A version that fails its own check is thrown out.
 */
const H = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(
    id,
    domain,
    ["cofunction-angles", "radian-sector-area", "rate-of-change-coefficient"].includes(id)
      ? "s"
      : "a",
    (r) => {
      const draft = make(r);
      if (!draft.ok) throw new Error(`v18-${id} failed its check`);
      return draft;
    },
  ),
  id: `v18-${id}`,
});
const W = v13Wrong;
/** "+ 3x", "− x", "+ x": a signed linear term. */
const term = (n: number) => (n === 1 ? "+ x" : n === -1 ? "− x" : `${sg(n)}x`);

export const V18_MATH_HARD: ShapeFamily[] = [
  // Sum of the x-coordinates comes from the combined quadratic; the y-values then follow the line.
  H("line-parabola-y-sum", 1, (r) => {
    const b = r.pick([-6, -4, -2, 2, 4, 6] as const),
      c = r.int(-9, -2),
      m = r.pick([1, 2, 3] as const),
      d = r.int(1, 7);
    const xs = m - b,
      ys = m * xs + 2 * d;
    return Q(
      `In the xy-plane, the graph of y = x² ${term(b)} ${sg(c)} and the graph of y = ${co(m)}x ${sg(d)} intersect at two points, (x₁, y₁) and (x₂, y₂). What is the value of y₁ + y₂?`,
      ys,
      W(ys, [xs, m * xs + d, xs + 2 * d, ys + 2 * m]),
      `Setting x² ${term(b)} ${sg(c)} = ${co(m)}x ${sg(d)} gives x² ${term(b - m)} ${sg(c - d)} = 0, so x₁ + x₂ = ${xs}. Both points lie on the line, so y₁ + y₂ = ${m}(x₁ + x₂) + 2(${d}) = ${m}(${xs}) + ${2 * d} = ${ys}.`,
      b !== m && ys > 0 && xs !== ys && (b - m) ** 2 - 4 * (c - d) > 0,
    );
  }),
  // sin A = cos B for acute angles exactly when A + B = 90.
  H("cofunction-angles", 3, (r) => {
    const p = r.pick([2, 3, 4] as const),
      s = r.pick([2, 3, 5] as const),
      x = r.int(6, 14),
      q = r.int(4, 20);
    const t = (p + s) * x + q - 90;
    const first = p * x + q,
      second = s * x - t;
    const sameAngle = (-t - q) / (p - s);
    return Q(
      `In the equation sin((${p}x ${sg(q)})°) = cos((${s}x ${sg(-t)})°), x is a constant, and both ${p}x ${sg(q)} and ${s}x ${sg(-t)} are between 0 and 90. What is the value of x?`,
      x,
      W(x, [sameAngle, (180 - q + t) / (p + s), (90 + q - t) / (p + s), x + 2]),
      `For acute angles, the sine of one angle equals the cosine of the other only when the angles are complementary. So (${p}x ${sg(q)}) + (${s}x ${sg(-t)}) = 90, which gives ${p + s}x ${sg(q - t)} = 90, so x = ${x}. The angles are ${first}° and ${second}°.`,
      p !== s && t !== 0 && first > 0 && first < 90 && second > 0 && second < 90,
    );
  }),
  // a + b + c is the value of the quadratic at x = 1, found from vertex form.
  H("vertex-coefficient-sum", 1, (r) => {
    const a = r.pick([1, 2, 3, -1, -2] as const),
      h = r.pick([-3, -2, 2, 3, 4] as const),
      k = r.int(-6, 12);
    const c = a * h * h + k,
      b = -2 * a * h,
      sum = a + b + c;
    return Q(
      `The graph of y = ax² + bx + c, where a, b, and c are constants, has its vertex at (${num(h)}, ${num(k)}) and crosses the y-axis at (0, ${num(c)}). What is the value of a + b + c?`,
      sum,
      W(sum, [a - b + c, a + c, a + 2 * a * h + c, k + c]),
      `In vertex form, y = a(x ${sg(-h)})² ${sg(k)}. At x = 0, ${c} = a(${h * h}) ${sg(k)}, so a = ${a}. The sum a + b + c is the value of y at x = 1, which is ${a}(${(1 - h) ** 2}) ${sg(k)} = ${sum}.`,
      sum > 0 && c !== k && new Set([sum, a - b + c, a + c]).size === 3,
    );
  }),
  // Arc length = rθ gives the radius; the sector's area is r²θ/2.
  H("radian-sector-area", 3, (r) => {
    const k = r.pick([3, 4, 6] as const),
      L = r.pick([2, 4, 6] as const);
    const radius = L * k,
      n = (radius * radius) / (2 * k);
    return Q(
      `In a circle, a sector has a central angle of π/${k} radians and an arc length of ${L}π centimeters. The area of the sector is nπ square centimeters. What is the value of n?`,
      n,
      W(n, [radius * radius, (radius * radius) / k, L * L * k, n * 2]),
      `Arc length = rθ, so ${L}π = r(π/${k}) and r = ${radius}. The sector's area is (1/2)r²θ = (1/2)(${radius})²(π/${k}) = ${n}π, so n = ${n}.`,
      Number.isInteger(n),
    );
  }),
  // For f(x) = x² + bx + c, the average rate of change from p to q is p + q + b.
  H("rate-of-change-coefficient", 1, (r) => {
    const b = r.int(2, 12),
      c = r.int(-8, 9),
      p = r.int(1, 4),
      q = p + r.int(2, 5);
    const rate = p + q + b;
    return Q(
      `The function f is defined by f(x) = x² + bx ${sg(c)}, where b is a constant. The average rate of change of f from x = ${p} to x = ${q} is ${rate}. What is the value of b?`,
      b,
      W(b, [rate - (q - p), rate - p * q, rate - q, b + 2]),
      `The average rate of change is [f(${q}) − f(${p})]/(${q} − ${p}) = [(${q * q} − ${p * p}) + b(${q - p})]/${q - p} = ${p + q} + b. Then ${p + q} + b = ${rate}, so b = ${b}.`,
      c !== 0,
    );
  }),
];
