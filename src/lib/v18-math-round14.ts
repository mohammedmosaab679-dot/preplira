import { F, Q, num, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Round 14 of realism v18: more hard Math supply in the spirit of the families the round 13
 * review accepted. Each builds a model or recovers a hidden quantity before the asked value
 * follows: a linear model from two readings, an exponential base from two values, a parabola's
 * scale from its intercepts, a group size from a combined mean, the extreme member of a
 * constrained data set, and a leg from the segments an altitude makes. Round 14 review retains
 * three advanced families and three standard families. A version that fails its own check is
 * thrown out.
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

export const V18_MATH_ROUND14: ShapeFamily[] = [
  // Two readings give the rate and, by working back, the starting volume.
  H("draining-tank-fraction", 0, "a", (r) => {
    const rate = r.pick([10, 15, 20, 25, 30] as const),
      k = r.pick([6, 9, 12] as const),
      t1 = r.pick([1, 2, 3] as const),
      t2 = t1 + r.pick([2, 3] as const);
    const start = (4 * rate * k) / 3,
      v1 = start - rate * t1,
      v2 = start - rate * t2;
    return Q(
      `Water is drained from a tank at a constant rate. ${t1} ${t1 === 1 ? "hour" : "hours"} after the draining began, the tank held ${v1} liters of water, and ${t2} hours after the draining began, it held ${v2} liters. How many hours after the draining began will the tank hold one-fourth of the water it held when the draining began?`,
      k,
      W(k, [start / (4 * rate), start / rate, (3 * v1) / (4 * rate), k - t1, (3 * v2) / (4 * rate)]),
      `The tank loses (${v1} − ${v2})/(${t2} − ${t1}) = ${rate} liters per hour, so it began with ${v1} + ${rate}(${t1}) = ${start} liters. It holds one-fourth of that, ${start / 4} liters, after losing ${(3 * start) / 4} liters, which takes ${(3 * start) / 4}/${rate} = ${k} hours.`,
      Number.isInteger(start) && t2 < k && v2 > start / 4,
    );
  }),
  // f(3)/f(1) = b², so b and then a = f(0) follow.
  H("exponential-from-two-values", 1, "s", (r) => {
    const a = r.pick([2, 3, 4, 5, 6, 8] as const),
      b = r.pick([2, 3, 4] as const),
      far = r.pick([3, 4] as const);
    const f1 = a * b,
      fFar = a * b ** far;
    return Q(
      `For the function f, f(x) = a(b)ˣ, where a and b are positive constants. If f(1) = ${f1} and f(${far}) = ${fFar}, what is the value of f(0)?`,
      a,
      W(a, [f1 - (fFar - f1) / (far - 1), a * b * b, f1 / 2, b, f1 / (b * b)]),
      `Dividing, f(${far})/f(1) = b${far === 3 ? "²" : "³"} = ${fFar / f1}, so b = ${b}. Then f(1) = ab = ${f1} gives a = ${a}, and f(0) = a(${b})⁰ = ${a}.`,
      a !== b && a !== f1 / 2,
    );
  }),
  // The y-intercept fixes the leading coefficient; the vertex lies midway between the zeros.
  H("parabola-intercepts-vertex", 1, "a", (r) => {
    const a = -r.pick([2, 3] as const),
      p = -r.int(1, 5),
      q = p + 2 * r.int(2, 4);
    const c = a * p * q,
      h = (p + q) / 2,
      y = a * (h - p) * (h - q);
    return Q(
      `In the xy-plane, a parabola crosses the x-axis at the points (${num(p)}, 0) and (${q}, 0) and crosses the y-axis at the point (0, ${c}). What is the y-coordinate of the parabola’s vertex?`,
      y,
      W(y, [c, ((q - p) / 2) ** 2, y / -a + c, Math.abs(h), c + Math.abs(a) * h * h]),
      `The parabola is y = a(x ${p < 0 ? "+" : "−"} ${Math.abs(p)})(x − ${q}). At x = 0, a(${num(-p)})(${num(-q)}) = ${c}, so a = ${a}. The vertex is midway between the zeros, at x = ${h}, so its y-coordinate is ${a}(${h - p})(${num(h - q)}) = ${y}.`,
      q > 0 && h !== 0 && y > 0 && c > 0 && y !== c,
    );
  }),
  // a(x − z) = b(z − y): the two sections balance around the combined mean.
  H("combined-mean-missing-count", 2, "s", (r) => {
    const a = r.pick([12, 15, 16, 18, 20, 24, 30] as const),
      z = r.int(70, 84),
      d1 = r.int(2, 8),
      d2 = r.int(2, 8);
    const b = (a * d1) / d2,
      x = z + d1,
      y = z - d2;
    return Q(
      `The ${a} students in the morning section of a course had a mean score of ${x} on an exam, and the students in the afternoon section had a mean score of ${y} on the same exam. The mean score of all the students in both sections combined was ${z}. How many students were in the afternoon section?`,
      b,
      W(b, [(a * d2) / d1, a, a + b, (a * x) / z, b + d2]),
      `The morning students’ total is ${d1} points per student above the combined mean, ${a} × ${d1} = ${a * d1} points in all, which must balance the afternoon students’ ${d2} points per student below it. So ${d2}n = ${a * d1}, and n = ${b}.`,
      Number.isInteger(b) && d1 !== d2 && b >= 6 && b <= 40 && b !== a,
    );
  }),
  // To make the largest as big as possible, make the other four as small as the rules allow.
  H("five-integers-greatest", 2, "a", (r) => {
    const m = r.int(10, 30),
      d = r.int(4, Math.min(m, 14));
    const largest = 5 * m - 2 * d - 4;
    return Q(
      `A list of five different positive integers has a mean of ${m} and a median of ${d}. What is the greatest possible value of the largest integer in the list?`,
      largest,
      W(largest, [5 * m - d - 3, 5 * m - 2 * d - 2, 5 * m - 3 * d, 5 * m - 2 * d]),
      `The five integers add to 5 × ${m} = ${5 * m}. The largest is greatest when the others are as small as possible: 1 and 2 below the median, the median ${d}, and ${d + 1} just above it. That leaves ${5 * m} − (1 + 2 + ${d} + ${d + 1}) = ${largest}.`,
      largest > d + 1,
    );
  }),
  // Triangles ACD and ABC are similar, so AC² = AD × AB.
  H("altitude-segments-leg", 3, "s", (r) => {
    const [p0, q0] = r.pick([
      [9, 16],
      [16, 9],
      [25, 144],
      [144, 25],
    ] as const);
    const k = p0 > 100 ? 1 : r.pick([1, 2] as const);
    const p = p0 * k,
      q = q0 * k,
      ac = Math.sqrt(p * (p + q)),
      bc = Math.sqrt(q * (p + q)),
      cd = Math.sqrt(p * q);
    return Q(
      `In right triangle ABC, the right angle is at C, and D is the point on the hypotenuse AB such that segment CD is perpendicular to AB. If AD = ${p} and DB = ${q}, what is the length of AC?`,
      ac,
      W(ac, [cd, bc, p + q, (p + q) / 2, ac + cd]),
      `Triangles ACD and ABC are similar, so AD/AC = AC/AB, which gives AC² = AD × AB = ${p} × ${p + q} = ${p * (p + q)}. So AC = ${ac}.`,
      Number.isInteger(ac) && Number.isInteger(cd) && Number.isInteger(bc),
    );
  }),
];
