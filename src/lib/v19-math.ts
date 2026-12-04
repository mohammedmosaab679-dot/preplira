import { F, Q, frac, near, sg, table, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/** Original v19 structures. Distractors are intermediate quantities or single-operation errors. */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v19-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v19-${id}: duplicate distractor`);
    return q;
  }),
  id: `v19-${id}`,
});
// Every call supplies three specific errors; no fallback distractors are invented.
export const V19_MATH: ShapeFamily[] = [
  G("circle-tangent-constant", 3, "a", (r) => {
    const h = r.int(2, 6),
      k = r.int(2, 5),
      d = r.int(3, 8),
      c = h * h + k * k - d * d;
    return Q(
      `In the xy-plane, a circle has equation\nx² + y² − ${2 * h}x − ${2 * k}y + c = 0,\nwhere c is a constant. The vertical line x = ${h + d} is tangent to the circle. What is the value of c?`,
      c,
      [h * h + k * k + d * d, d * d, h * h + k * k],
      `Completing the square gives (x − ${h})² + (y − ${k})² = ${h * h + k * k} − c. The tangent is ${d} units from the center, so r² = ${d * d}. Thus c = ${c}.`,
      h * h + k * k - c === d * d,
    );
  }),
  G("circle-diameter-endpoints", 3, "a", (r) => {
    const h = r.int(2, 6),
      k = r.int(2, 6),
      s = r.int(2, 5),
      ans = 25 * s * s;
    return Q(
      `The endpoints of a diameter of a circle are (${h - 3 * s}, ${k - 4 * s}) and (${h + 3 * s}, ${k + 4 * s}). Its equation in the xy-plane is (x − h)² + (y − k)² = c, where h, k, and c are constants. What is c?`,
      ans,
      [100 * s * s, 5 * s, 10 * s],
      `The midpoint is (${h}, ${k}). Half the diameter has horizontal and vertical components ${3 * s} and ${4 * s}, so c = (${3 * s})² + (${4 * s})² = ${ans}.`,
      ans === (3 * s) ** 2 + (4 * s) ** 2,
    );
  }),
  G("annular-sector-area", 3, "a", (r) => {
    const a = r.int(2, 5),
      b = a + 3,
      den = r.pick([3, 4, 6]),
      ans = frac(b * b - a * a, den);
    return Q(
      `Two concentric circles have radii ${a} and ${b}. A region between the circles subtends an angle of ${360 / den}° at their common center. The area of this region is kπ, where k is a constant. What is k?`,
      ans,
      [frac(b * b, den), frac((b - a) ** 2, den), b * b - a * a],
      `Subtracting disk areas gives (${b * b} − ${a * a})π. The sector occupies 1/${den} of a full turn, so k = ${ans}.`,
      near(Number(b * b - a * a) / den, ((b * b - a * a) * (360 / den)) / 360),
    );
  }),
  G("radian-sector-radius", 3, "a", (r) => {
    const rad = r.int(3, 8),
      theta = r.pick([2, 3, 4]),
      area = (theta * rad * rad) / 2;
    return Q(
      `A sector of a circle has area ${area} square centimeters and central angle ${theta} radians. A second circle has a radius that is twice the radius of the first circle. What is the radius, in centimeters, of the second circle?`,
      2 * rad,
      [rad, 4 * rad * rad, 4 * rad],
      `Using A = θr²/2 gives r² = ${rad * rad}, so r = ${rad}. Doubling gives ${2 * rad}.`,
      near(area, (theta * rad * rad) / 2),
    );
  }),
  G("inscribed-angle-expression", 3, "a", (r) => {
    const x = r.int(8, 20),
      a = 2 * x + 7,
      central = 2 * a;
    return Q(
      `Points A, B, and C lie on a circle with center O. The central angle AOC measures ${central}°, and B lies on the major arc AC. The measure of angle ABC is (2x + 7)°. What is x?`,
      x,
      [a, central - 7, a - 7],
      `An inscribed angle is half the central angle on the same arc, so 2x + 7 = ${a}. Subtracting 7 then dividing by 2 gives x = ${x}.`,
      2 * (2 * x + 7) === central,
    );
  }),
  G("tangent-segment-difference", 3, "a", (r) => {
    const s = r.int(2, 7),
      ans = 4 * s;
    return Q(
      `From a point P outside a circle with center O, segment PT is tangent at T. The distance OP is ${5 * s}, and the circle's radius is ${3 * s}. What is the difference between the length of PT and the radius?`,
      s,
      [4 * s, 2 * s, 8 * s],
      `The radius is perpendicular to PT, so PT² = (${5 * s})² − (${3 * s})² = ${ans * ans}. Then PT = ${ans}, giving a difference of ${s}.`,
      ans * ans + (3 * s) ** 2 === (5 * s) ** 2,
    );
  }),
  G("parallel-triangle-split", 3, "a", (r) => {
    const a = r.int(2, 6),
      b = r.int(2, 5),
      s = r.int(2, 4),
      ans = b * s;
    return Q(
      `In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. The lengths AD, DB, and AE are ${a}, ${b}, and ${a * s}, respectively. What is the length of EC?`,
      ans,
      [s * (a + b), a * s, b / s],
      `Similarity gives AD/AB = AE/AC, so ${a}/${a + b} = ${a * s}/AC. Then AC = ${(a + b) * s}, and EC = AC − AE = ${ans}.`,
      a * ((a + b) * s) === (a + b) * (a * s),
    );
  }),
  G("crossed-triangle-area", 3, "a", (r) => {
    const a = r.int(2, 4),
      b = a + 1,
      area = 6 * a * a,
      ans = 6 * b * b;
    return Q(
      `Segments AB and CD intersect at P, and AC is parallel to BD. The lengths AP and PB are ${a} and ${b}. Triangle APC has area ${area}. What is the area of triangle BPD?`,
      ans,
      [6 * a * b, area * b, area],
      `Vertical and corresponding angles give similar triangles. The side ratio is ${b}/${a}, so the area ratio is ${b * b}/${a * a}. Multiplying ${area} by that ratio gives ${ans}.`,
      near(ans / area, (b / a) ** 2),
    );
  }),
  G("thirty-sixty-altitude", 3, "a", (r) => {
    const s = r.int(2, 8),
      ans = 3 * s;
    return Q(
      `An equilateral triangle has side length ${2 * s}√3. Its altitude is also the shorter leg of a second right triangle whose acute angles measure 30° and 60°. What is the hypotenuse length of the second triangle?`,
      2 * ans,
      [ans, 6 * s * s, 4 * s],
      `The equilateral altitude equals (${2 * s}√3)(√3/2) = ${ans}. The second hypotenuse is twice its shorter leg, so its length is ${2 * ans}.`,
      2 * ans === 6 * s,
    );
  }),
  G("square-diagonal-area-change", 3, "a", (r) => {
    const d = 2 * r.int(3, 8),
      s = r.int(2, 4),
      ans = ((s * s - 1) * d * d) / 2;
    return Q(
      `The diagonal of square A has length ${d}. Square B has a diagonal ${s} times as long as the diagonal of square A. By how much does the area of square B exceed the area of square A?`,
      ans,
      [(d * d) / 2, (s * s * d * d) / 2, ((s - 1) * d * d) / 2],
      `A square with diagonal d has area d²/2 = ${(d * d) / 2}. The area scale factor is ${s * s}, so the increase is (${s * s} − 1)(${(d * d) / 2}) = ${ans}.`,
      ans === (s * d) ** 2 / 2 - (d * d) / 2,
    );
  }),
  G("complementary-angle-parameter", 3, "a", (r) => {
    const x = r.int(8, 15),
      b = 90 - 5 * x;
    return Q(
      `Angles A and B are acute, sin A = cos B, and their measures, in degrees, are 2x and (3x + ${b}). What is the measure, in degrees, of angle B?`,
      3 * x + b,
      [x, 2 * x, 90 - x],
      `For acute angles, sin A = cos B means A + B = 90°. Thus 5x + ${b} = 90, so x = ${x}. Substitution gives B = ${3 * x + b}°.`,
      2 * x + 3 * x + b === 90,
    );
  }),
  G("cylinder-cone-composite", 3, "a", (r) => {
    const rad = r.int(2, 5),
      h = 3 * r.int(2, 5),
      ans = (rad * rad * h * 4) / 3;
    return Q(
      `A solid consists of a cylinder joined to a cone with the same radius ${rad}. Each part has height ${h}, and their interiors do not overlap. The total volume is kπ, where k is a constant. What is k?`,
      ans,
      [rad * rad * h, 2 * rad * rad * h, (rad * rad * h) / 3],
      `The cylinder contributes ${rad * rad * h}π. The cone contributes ${(rad * rad * h) / 3}π, so their sum is ${ans}π and k = ${ans}.`,
      ans === rad * rad * h + (rad * rad * h) / 3,
    );
  }),
  G("scaled-volume-height", 3, "a", (r) => {
    const s = r.int(2, 4),
      h = r.int(3, 8),
      v = r.int(10, 30),
      ans = s * h;
    return Q(
      `Two similar pyramids have volumes ${v} and ${v * s ** 3} cubic centimeters. The smaller pyramid has height ${h} centimeters. What is the difference, in centimeters, between the heights of the pyramids?`,
      ans - h,
      [ans, s ** 3 * h, (s * s - 1) * h],
      `The volume ratio is ${s ** 3}, so the length ratio is ${s}. The larger height is ${ans}, giving a difference of ${ans - h}.`,
      (ans / h) ** 3 === s ** 3,
    );
  }),
  G("polygon-diagonal-angle", 3, "a", (r) => {
    const n = r.pick([8, 10, 12, 15]),
      ex = 360 / n;
    return Q(
      `A regular polygon has ${n} sides. At each vertex, one exterior angle is formed by extending a side. How many degrees greater is an interior angle than this exterior angle?`,
      180 - 2 * ex,
      [180 - ex, ex, 360 - 2 * ex],
      `The exterior angle is 360/${n} = ${ex}°. The interior angle is ${180 - ex}°, so the difference is ${180 - 2 * ex}°.`,
      near(n * ex, 360),
    );
  }),
  G("integer-triangle-range", 3, "a", (r) => {
    const a = r.int(4, 8),
      b = a + r.int(2, 5),
      ans = 2 * a - 1;
    return Q(
      `A triangle has two side lengths ${a} and ${b}. The third side has a positive integer length. How many different values are possible for the third side length?`,
      ans,
      [2 * a, b + a - 1, b - a],
      `The triangle inequality gives ${b - a} < x < ${b + a}. The integers run from ${b - a + 1} through ${b + a - 1}, so there are ${ans} values.`,
      ans === b + a - 1 - (b - a + 1) + 1,
    );
  }),
  G("parallel-supplement-product", 3, "a", (r) => {
    const x = r.int(10, 20),
      b = 180 - 5 * x;
    return Q(
      `Two parallel lines are cut by a transversal. Two interior angles on the same side of the transversal have measures (2x)° and (3x + ${b})°. What is the positive difference between these angle measures?`,
      180 - 4 * x,
      [x, 2 * x, 180 - 2 * x],
      `Same-side interior angles sum to 180°, so 5x + ${b} = 180 and x = ${x}. Their measures are ${2 * x}° and ${180 - 2 * x}°, giving a difference of ${180 - 4 * x}°.`,
      5 * x + b === 180,
    );
  }),
  G("dependent-system-offset", 0, "a", (r) => {
    const a = r.int(2, 6),
      b = r.int(2, 5),
      c = r.int(3, 9),
      s = r.int(2, 4),
      ans = s * c - b;
    return Q(
      `${a}x + ${b}y = ${c}\n${s * a}x + ${s * b}y = k + ${b}\nIn the given system, k is a constant. If every solution of the first equation also satisfies the second equation, what is k?`,
      ans,
      [s * c, c, s * c + b],
      `The left side of the second equation is ${s} times the first. Its right side must equal ${s * c}, so k + ${b} = ${s * c}. Thus k = ${ans}.`,
      ans + b === s * c,
    );
  }),
  G("parallel-system-reciprocal", 0, "a", (r) => {
    const a = r.int(2, 7),
      b = r.int(2, 6),
      ans = a * b;
    return Q(
      `y = ${a}x + ${b}\nky = ${a * b}x + ${b * b + 1}\nIn the given system of equations, k is a nonzero constant. If the system has no solution, what is the value of ${a}k?`,
      ans,
      [b, a, b * b],
      `Equal slopes require ${a * b}/k = ${a}, so k = ${b}. The intercepts differ by 1/${b}, so there is no intersection. Therefore ${a}k = ${ans}.`,
      (a * b) / b === a && (b * b + 1) / b !== b,
    );
  }),
  G("absolute-root-spacing", 0, "a", (r) => {
    const h = r.int(3, 8),
      d = r.int(2, 5),
      s = r.int(2, 4);
    return Q(
      `|${s}x − ${s * h}| = ${s * d}\nThe given equation has two distinct solutions. What is the positive difference between these solutions?`,
      2 * d,
      [d, 2 * s * d, 2 * h],
      `Dividing by ${s} gives |x − ${h}| = ${d}. The roots are ${h - d} and ${h + d}, so their distance is ${2 * d}.`,
      2 * d === h + d - (h - d) && d !== h,
    );
  }),
  G("budget-two-restrictions", 0, "a", (r) => {
    const p = r.int(3, 7),
      n = r.int(8, 14),
      ans = n - 2;
    return Q(
      `A club buys ${n} tickets. Adult tickets cost $${p + 2} each and student tickets cost $${p} each. The club can spend at most $${p * n + 2 * (n - 2)}. What is the greatest number of adult tickets it can buy?`,
      ans,
      [n, n - 1, n - 3],
      `Let a be the adult count. Total cost is ${p}(${n} − a) + ${p + 2}a = ${p * n} + 2a. The budget gives a ≤ ${ans}, so the greatest count is ${ans}.`,
      p * (n - ans) + (p + 2) * ans === p * n + 2 * (n - 2),
    );
  }),
  G("slope-from-combined-values", 0, "a", (r) => {
    const m = r.int(2, 7),
      b = r.int(3, 8),
      ans = m + b;
    return Q(
      `For a linear function f, the sum of the outputs at inputs 2 and 5 is ${7 * m + 2 * b}. The output increases by ${3 * m} between these inputs. What is the output at input 1?`,
      ans,
      [m, b, 7 * m + 2 * b],
      `The input difference is 3, so the slope is ${3 * m}/3 = ${m}. Subtracting the slope contributions from the sum gives 2b = ${2 * b}, so b = ${b}. Therefore f(1) = ${ans}.`,
      7 * m + 2 * b - 7 * m === 2 * b,
    );
  }),
  G("system-table-intersection", 0, "a", (r) => {
    const a = r.int(2, 5),
      b = r.int(3, 8),
      x = r.int(2, 6),
      c = (a + 1) * x + b;
    return Q(
      `The table gives two points on line ℓ. A second line has equation y = −x + ${c}. If (p, q) is the intersection of these lines, what is 2p + q?`,
      c + x,
      [x, a * x + b, c],
      `The table's slope is ${a} and intercept is ${b}, so ${a}p + ${b} = −p + ${c}. This gives p = ${x} and q = ${a * x + b}, so 2p + q = ${c + x}.`,
      2 * x + (a * x + b) === c + x,
      table("Points on line ℓ", ["x", "y"], ["0", b], ["2", 2 * a + b]),
    );
  }),
  G("linear-parameter-intercept", 0, "a", (r) => {
    const m = r.int(2, 6),
      h = r.int(2, 5),
      k = r.int(3, 8),
      ans = k - m * h;
    return Q(
      `In the xy-plane, a line passes through (${h}, ${k}) and is parallel to the graph of ${m}x − y = 7. The line's y-intercept is (0, b). What is b?`,
      ans,
      [k + m * h, k, m * h],
      `Parallel lines have slope ${m}, so y = ${m}x + b. Substituting (${h}, ${k}) gives b = ${k} − ${m * h} = ${ans}.`,
      m * h + ans === k,
    );
  }),
  G("absolute-parameter-tangency", 0, "a", (r) => {
    const h = r.int(2, 7),
      s = r.int(2, 5),
      k = s * h;
    return Q(
      `|${s}x − k| = 0\nIn the given equation, k is a constant. The only solution is x = ${h}. What is the value of k + ${s}?`,
      k + s,
      [k, h + s, k - s],
      `An absolute value equals zero only when its interior is zero, so ${s}(${h}) − k = 0. Then k = ${k}, giving k + ${s} = ${k + s}.`,
      s * h - k === 0,
    );
  }),
  G("mixture-replacement", 0, "a", (r) => {
    const n = 10 * r.int(3, 7),
      x = n / 5;
    return Q(
      `A container holds ${n} liters of a solution that is 20% salt by volume. Some solution is removed and replaced with the same volume of pure water. The resulting mixture is 16% salt. How many liters of solution were removed?`,
      x,
      [n * 0.04, n * 0.8, n / 4],
      `Removing x liters removes 0.20x liters of salt. Thus 0.20(${n} − x) = 0.16(${n}), so 0.20x = ${n * 0.04}. Then x = ${x}.`,
      near(0.2 * (n - x), 0.16 * n),
    );
  }),
  G("quadratic-root-gap", 1, "a", (r) => {
    const h = r.int(3, 7),
      d = r.int(2, 5),
      c = h * h - d * d;
    return Q(
      `x² − ${2 * h}x ${sg(c)} = 0\nThe solutions to the given equation are a and b, where a > b. What is (a − b)²?`,
      4 * d * d,
      [d * d, 2 * h, h * h],
      `Completing the square gives (x − ${h})² = ${d * d}. The roots differ by ${2 * d}, so (a − b)² = ${4 * d * d}.`,
      (2 * h) ** 2 - 4 * c === 4 * d * d,
    );
  }),
  G("quadratic-tangent-height", 1, "a", (r) => {
    const h = r.int(2, 6),
      k = r.int(3, 9),
      a = r.int(2, 4);
    return Q(
      `The function f is defined by f(x) = ${a}x² − ${2 * a * h}x + ${a * h * h + k}. The horizontal line y = c intersects the graph of f at exactly one point. What is c?`,
      k,
      [a * h * h + k, -k, h],
      `Completing the square gives f(x) = ${a}(x − ${h})² + ${k}. A horizontal line meets this upward parabola once only at the vertex, so c = ${k}.`,
      a * h * h - 2 * a * h * h + a * h * h + k === k,
    );
  }),
  G("exponential-period-percent", 1, "a", (r) => {
    const a = 100 * r.int(2, 8),
      p = r.pick([10, 20, 30]),
      base = 1 + p / 100;
    return Q(
      `The function P is defined by P(t) = ${a}(${base})^(t/3), where t is measured in months. If P(t + 6) = kP(t) for every t, where k is a constant, what is k?`,
      Number((base * base).toFixed(2)),
      [base, 2 * base, p / 100],
      `Six months comprises two three-month periods, so k = (${base})^(6/3). Therefore k = ${Number((base * base).toFixed(2))}.`,
      near(base ** 2, Number((base * base).toFixed(2))),
    );
  }),
  G("exponential-equivalent-base", 1, "a", (r) => {
    const b = r.int(2, 4),
      a = r.int(2, 7),
      ans = b * b;
    return Q(
      `The functions f and g are defined by f(x) = ${a}(${b ** 6})^(x/3) and g(x) = ${a}k^x, where k is a positive constant. If f(x) = g(x) for all real x, what is k?`,
      ans,
      [b, b ** 3, b ** 6],
      `The exponent rule gives (${b ** 6})^(x/3) = (${b ** 2})^x, so k = ${ans}. Checking x = 3 gives k³ = ${b ** 6}.`,
      ans ** 3 === b ** 6,
    );
  }),
  G("radical-extraneous-count", 1, "a", (r) => {
    const a = r.int(2, 7);
    return Q(
      `√(x + ${a * a + a}) = x\nSquaring both sides of the given equation produces two candidate values of x. What is the sum of all solutions that satisfy the original equation?`,
      a + 1,
      [-a, 1, a * a + a],
      `Squaring gives x² − x − ${a * a + a} = 0 = (x − ${a + 1})(x + ${a}). Since √(x + ${a * a + a}) ≥ 0, the negative candidate fails. Thus the only solution is ${a + 1}.`,
      (a + 1) ** 2 === a + 1 + a * a + a,
    );
  }),
  G("rational-hole-root", 1, "a", (r) => {
    const a = r.int(2, 5),
      b = a + r.int(2, 5);
    return Q(
      `(x² − ${a + b}x + ${a * b})/(x − ${a}) = 0\nWhat is the sum of all real solutions to the given equation?`,
      b,
      [a, a + b, a * b],
      `The numerator factors as (x − ${a})(x − ${b}), so its candidates are ${a} and ${b}. The denominator excludes ${a}, leaving x = ${b}.`,
      b * b - (a + b) * b + a * b === 0 && b !== a,
    );
  }),
  G("remainder-shift-factor", 1, "a", (r) => {
    const a = r.int(2, 5),
      k = r.int(3, 8),
      c = k - a * a;
    return Q(
      `The polynomial\nx³ + cx ${sg(k - k * (a + 1))},\nwhere c is a constant, has x − ${a} as a factor. What is c?`,
      c,
      [k, a * a, k + a * a],
      `The factor theorem gives ${a ** 3} + ${a}c + ${k - k * (a + 1)} = 0. Rearranging gives ${a}c = ${a * c}, so c = ${c}.`,
      a ** 3 + c * a + k === k * (a + 1),
    );
  }),
  G("translated-root-product", 1, "a", (r) => {
    const a = r.int(2, 5),
      b = a + 2,
      h = r.int(2, 4),
      ans = (a + h) * (b + h);
    return Q(
      `The function f is defined by f(x) = (x − ${a})(x − ${b}). The graph of g is obtained by shifting the graph of f right by ${h} units. What is the product of the x-intercepts of the graph of g?`,
      ans,
      [a * b, (a - h) * (b - h), a + b + 2 * h],
      `A right shift adds ${h} to each root, so the new roots are ${a + h} and ${b + h}. Their product is ${ans}.`,
      ans === (a + h) * (b + h),
    );
  }),
  G("conditional-missing-cell", 2, "a", (r) => {
    const a = r.int(3, 8),
      b = r.int(4, 9),
      c = r.int(3, 8),
      ans = 2 * b;
    return Q(
      `A survey classifies people by membership and attendance. Of the members, ${a} attended and ${b} did not. Of the nonmembers, ${c} attended and n did not. A randomly selected nonattendee has probability 1/3 of being a member. What is n?`,
      ans,
      [b, b + c, a + b + c],
      `Conditioning on nonattendance gives ${b}/(${b} + n) = 1/3. Thus ${3 * b} = ${b} + n, so n = ${ans}.`,
      near(b / (b + ans), 1 / 3),
    );
  }),
  G("combined-mean-ratio", 2, "a", (r) => {
    const a = r.int(5, 12),
      d = r.int(2, 6),
      ans = 3 * a;
    return Q(
      `Group A contains ${a} measurements with mean ${20 + d}. Group B has mean 20. The combined mean of both groups is ${20 + d / 4}. How many measurements are in group B?`,
      ans,
      [a, 4 * a, 2 * a],
      `Let n be the second count. Then (${a * (20 + d)} + 20n)/(${a} + n) = ${20 + d / 4}. Subtracting 20 gives ${a * d}/(${a} + n) = ${d / 4}, so n = ${ans}.`,
      near((a * (20 + d) + 20 * ans) / (a + ans), 20 + d / 4),
    );
  }),
  G("residual-recovered-input", 2, "a", (r) => {
    const m = r.int(2, 5),
      b = r.int(3, 8),
      x = r.int(4, 9),
      e = r.int(2, 6),
      obs = m * x + b + e;
    return Q(
      `A line of best fit predicts y = ${m}x + ${b}. One observation has measured y-value ${obs} and residual ${e}, defined as observed minus predicted. What is the x-value of this observation?`,
      x,
      [obs, obs - e, (obs + e - b) / m],
      `The predicted value is ${obs} − ${e} = ${obs - e}. Thus ${m}x + ${b} = ${obs - e}, so x = ${x}.`,
      obs - (m * x + b) === e,
    );
  }),
  // Standard structures: one or two linked operations, without hidden parameter constraints.
  G("circle-completed-radius", 3, "s", (r) => {
    const h = r.int(2, 6),
      k = r.int(2, 5),
      rad = r.int(3, 8),
      c = h * h + k * k - rad * rad;
    return Q(
      `A circle in the xy-plane has equation\nx² + y² − ${2 * h}x − ${2 * k}y ${sg(c)} = 0.\nWhat is the radius of this circle?`,
      rad,
      [rad * rad, h * h + k * k, h + k],
      `Completing squares gives (x − ${h})² + (y − ${k})² = ${rad * rad}. Thus r² = ${rad * rad}, so r = ${rad}.`,
      h * h + k * k - c === rad * rad,
    );
  }),
  G("radian-arc-length", 3, "s", (r) => {
    const rad = r.int(3, 9),
      t = r.int(2, 4);
    return Q(
      `A circle has radius ${rad} centimeters. An arc subtends a central angle of ${t} radians. What is the length, in centimeters, of this arc?`,
      rad * t,
      [rad, (rad * t) / 2, rad * t * t],
      `For radians, arc length equals rθ = ${rad}(${t}) = ${rad * t}.`,
      (rad * t) / rad === t,
    );
  }),
  G("degree-sector-coefficient", 3, "s", (r) => {
    const rad = 6 * r.int(1, 3),
      d = r.pick([60, 120, 180]);
    return Q(
      `A sector has radius ${rad} and central angle ${d}°. Its area is aπ, where a is a constant. What is a?`,
      (rad * rad * d) / 360,
      [rad * rad, (rad * d) / 360, (rad * rad * d) / 180],
      `The sector is ${d}/360 of the disk, so a = (${d}/360)(${rad}²) = ${(rad * rad * d) / 360}.`,
      near((rad * rad * d) / 360, rad * rad * (d / 360)),
    );
  }),
  G("special-triangle-perimeter", 3, "s", (r) => {
    const s = r.int(2, 8);
    return Q(
      `A right triangle has two acute angles measuring 45°. Each leg has length ${s}√2. What is the length of the hypotenuse?`,
      2 * s,
      [s, 4 * s, 2 * s * s],
      `A 45-45-90 triangle has hypotenuse √2 times a leg, so c = (${s}√2)√2 = ${2 * s}.`,
      (2 * s) ** 2 === 2 * (s * s * 2),
    );
  }),
  G("similar-perimeter-recovery", 3, "s", (r) => {
    const a = r.int(2, 6),
      s = r.int(2, 5);
    return Q(
      `Two triangles are similar. Their perimeters are ${12 * a} and ${12 * a * s}. A side of the larger triangle has length ${5 * a * s}. What is the length of the corresponding side of the smaller triangle?`,
      5 * a,
      [5 * a * s, (5 * a) / s, 12 * a],
      `Perimeters scale by ${s}, so corresponding sides do too. Dividing ${5 * a * s} by ${s} gives ${5 * a}.`,
      (5 * a * s) / (5 * a) === s,
    );
  }),
  G("complement-ratio", 3, "s", (r) => {
    const a = r.int(2, 7);
    return Q(
      `In a right triangle, the acute angles are A and B. If sin A = ${frac(3 * a, 5 * a)}, what is cos B?`,
      frac(3 * a, 5 * a),
      [frac(4, 5), frac(3, 4), frac(5, 3)],
      `The acute angles are complementary, so cos B = sin A = 3/5.`,
      near((3 * a) / (5 * a), 3 / 5),
    );
  }),
  G("sphere-volume-ratio", 3, "s", (r) => {
    const s = r.int(2, 5);
    return Q(
      `The radius of sphere A is ${s} times the radius of sphere B. What is the ratio of the volume of sphere A to the volume of sphere B?`,
      s ** 3,
      [s, s * s, 3 * s],
      `Sphere volume is proportional to r³, so the ratio is ${s}³ = ${s ** 3}.`,
      s ** 3 > 0 && s !== 3,
    );
  }),
  G("triangle-exterior-angle", 3, "s", (r) => {
    const x = r.int(10, 20),
      a = 2 * x,
      b = 3 * x;
    return Q(
      `One exterior angle of a triangle measures ${a + b}°. Its two remote interior angles measure (2x)° and (3x)°. What is the measure, in degrees, of the larger remote interior angle?`,
      b,
      [x, a, a + b],
      `An exterior angle equals the sum of the remote angles, so 5x = ${a + b}. Then x = ${x}, giving 3x = ${b}°.`,
      a + b === 5 * x,
    );
  }),
  G("absolute-minimum", 0, "s", (r) => {
    const h = r.int(2, 9),
      k = r.int(3, 8);
    return Q(
      `The expression |x − ${h}| + ${k} represents the distance from x to ${h} on a number line, increased by ${k}. As x ranges over all real numbers, what is the smallest possible result?`,
      k,
      [h, h + k, 0],
      `Absolute value is at least zero. Setting x = ${h} makes it zero, so the minimum is ${k}.`,
      Math.abs(h - h) + k === k && h !== k,
    );
  }),
  G("inequality-integer-limit", 0, "s", (r) => {
    const a = r.int(3, 7),
      n = r.int(5, 12),
      b = r.int(2, 8);
    return Q(
      `${a}x + ${b} < ${a * n + b}\nWhat is the greatest integer x that satisfies the given inequality?`,
      n - 1,
      [n, n + 1, a * n],
      `Subtracting ${b} and dividing by ${a} gives x < ${n}. Therefore the greatest integer is ${n - 1}.`,
      a * (n - 1) + b < a * n + b,
    );
  }),
  G("slope-interpretation", 0, "s", (r) => {
    const m = r.int(3, 8),
      b = r.int(20, 40);
    return Q(
      `A tank contains ${b} liters of water when a pump starts. The model V = ${b} + ${m}t gives volume V, in liters, after t minutes. What is the best interpretation of ${m} in this context?`,
      `The volume increases by ${m} liters each minute.`,
      [
        `The initial volume is ${m} liters.`,
        `The volume increases by ${b} liters each minute.`,
        `The pump runs for ${m} minutes.`,
      ],
      `The coefficient of t is the change in volume per minute, so the volume increases by ${m} liters each minute.`,
      m > 0,
    );
  }),
  G("intercept-interpretation", 0, "s", (r) => {
    const m = r.int(2, 5),
      b = 10 * r.int(3, 8);
    return Q(
      `A rental charge C, in dollars, is modeled by C = ${m}h + ${b}, where h is the number of hours. What is the best interpretation of ${b} in this context?`,
      `The charge includes a fixed fee of ${b} dollars.`,
      [
        `The hourly charge is ${b} dollars.`,
        `The rental lasts ${b} hours.`,
        `The charge increases by ${b} dollars each hour.`,
      ],
      `When h = 0, C = ${b}, so ${b} is the fixed fee.`,
      b > m,
    );
  }),
  G("system-rate-table", 0, "s", (r) => {
    const a = r.int(2, 7),
      b = r.int(10, 20);
    return Q(
      `A linear function f has the values shown in the table. What is the value of f(0)?`,
      b,
      [b + 2 * a, b - 2 * a, b + 4 * a],
      `The output rises ${2 * a} over two input units, so the slope is ${a}. Working back from x = 2 gives f(0) = ${b + 2 * a} − ${2 * a} = ${b}.`,
      b + 4 * a - (b + 2 * a) === 2 * a,
      table("Function values", ["x", "f(x)"], ["2", b + 2 * a], ["4", b + 4 * a]),
    );
  }),
  G("absolute-two-root-sum", 0, "s", (r) => {
    const h = r.int(4, 9),
      d = r.int(1, 3);
    return Q(
      `Two distinct numbers each lie ${d} units from ${h} on a number line. What is the sum of these numbers?`,
      2 * h,
      [h, 2 * d, h + d],
      `The solutions are ${h - d} and ${h + d}, so their sum is ${2 * h}.`,
      h - d + (h + d) === 2 * h,
    );
  }),
  G("decay-percent-period", 1, "s", (r) => {
    const p = r.pick([12, 18, 24, 35]);
    return Q(
      `The function M is defined by M(t) = 400(${1 - p / 100})^t, where t counts years. By what percent does M(t) decrease for each increase of 1 in t?`,
      p,
      [100 - p, p / 100, 100 + p],
      `The multiplier is ${1 - p / 100} = 1 − ${p / 100}, so each year the decrease is ${p}%.`,
      near(1 - (1 - p / 100), p / 100),
    );
  }),
  G("vertex-vertical-shift", 1, "s", (r) => {
    const h = r.int(2, 6),
      k = r.int(3, 8),
      d = r.int(2, 5);
    return Q(
      `In the xy-plane, the graph of the function f defined by\nf(x) = (x − ${h})² + ${k}\nis translated down ${d} units. What is the y-coordinate of the vertex of the translated graph?`,
      k - d,
      [k + d, h, k],
      `Subtracting ${d} shifts the vertex down, so g(x) = (x − ${h})² + ${k - d}. Its minimum is ${k - d}.`,
      (h - h) ** 2 + k - d === k - d && h !== k - d,
    );
  }),
  G("factor-recover-constant", 1, "s", (r) => {
    const a = r.int(2, 6),
      b = a + 3;
    return Q(
      `A rectangle has side lengths (x + ${a}) and (x + ${b}). Its area is written as x² + kx + ${a * b}, where k is a constant. What is the coefficient k?`,
      a + b,
      [a * b, b - a, -a - b],
      `Expanding gives x² + (${a} + ${b})x + ${a * b}, so k = ${a + b}.`,
      (a + 1) * (b + 1) === 1 + (a + b) + a * b,
    );
  }),
  G("rational-isolate-input", 1, "s", (r) => {
    const h = r.int(2, 5),
      a = r.int(2, 6),
      d = r.int(2, 5);
    return Q(
      `The expression\n${a * d}/(x − ${h})\nis defined for x ≠ ${h}. Which input x makes the value of this expression equal to ${a}?`,
      h + d,
      [d, h - d, a * d + h],
      `Multiplying by x − ${h} gives ${a * d} = ${a}(x − ${h}). Thus x − ${h} = ${d}, so x = ${h + d}.`,
      (a * d) / (h + d - h) === a,
    );
  }),
  G("function-composed-input", 1, "s", (r) => {
    const a = r.int(2, 5),
      b = r.int(2, 6),
      x = r.int(2, 5);
    return Q(
      `A calculation applies two rules in sequence. The first squares the input. The second multiplies that result by ${a} and then adds ${b}. Starting with an input of ${x}, what is the final output?`,
      a * x * x + b,
      [(a * x + b) ** 2, x * x, a * x + b],
      `First squaring gives ${x}² = ${x * x}. Then multiplying and adding gives ${a}(${x * x}) + ${b} = ${a * x * x + b}.`,
      a * x * x + b > x * x,
    );
  }),
  G("percent-base-recovery", 2, "s", (r) => {
    const b = 20 * r.int(4, 9),
      p = r.pick([10, 20, 25]);
    return Q(
      `After a price is reduced by ${p}%, the sale price is $${b * (1 - p / 100)}. What was the original price, in dollars?`,
      b,
      [b * (1 - p / 100), b * (1 - p / 100) ** 2, b * (1 + p / 100)],
      `The sale price is ${1 - p / 100} of the original, so dividing ${b * (1 - p / 100)} by ${1 - p / 100} gives ${b}.`,
      near((b * (1 - p / 100)) / (1 - p / 100), b),
    );
  }),
  G("two-way-conditional", 2, "s", (r) => {
    const a = r.int(3, 9),
      b = a + 2,
      c = r.int(4, 10);
    return Q(
      `The table records how students travel to school. A randomly selected student walks. What is the probability that this student is in grade 10?`,
      frac(b, a + b),
      [frac(b, 2 * a + b + c + 10), frac(b, b + a + 10), frac(a, a + b)],
      `Among the ${a + b} walkers, ${b} are in grade 10, so the conditional probability is ${frac(b, a + b)}.`,
      a + b > b,
      table("Travel survey", ["Grade", "Walk", "Bus"], ["9", a, c], ["10", b, a + 10]),
    );
  }),
  G("median-insertion", 2, "s", (r) => {
    const a = r.int(10, 20);
    return Q(
      `A data set consists of ${a - 5}, ${a - 2}, ${a}, ${a + 4}, and ${a + 9}. A sixth value, ${a + 12}, is added. What is the median of the new data set?`,
      a + 2,
      [a, a + 4, a + 3],
      `The third and fourth ordered values are ${a} and ${a + 4}, so the new median is (${a} + ${a + 4})/2 = ${a + 2}.`,
      (a + (a + 4)) / 2 === a + 2,
    );
  }),
  G("mean-common-shift", 2, "s", (r) => {
    const m = r.int(20, 40),
      d = r.int(3, 8);
    return Q(
      `A data set has 12 values and mean ${m}. Each value is increased by ${d}. What is the mean of the resulting data set?`,
      m + d,
      [m, 12 * d, m + 12 * d],
      `The total increases by 12(${d}), so the mean increases by ${d}. The resulting mean is ${m + d}.`,
      (12 * m + 12 * d) / 12 === m + d && 12 * d !== m,
    );
  }),
  G("margin-interval-width", 2, "s", (r) => {
    const m = r.int(40, 60),
      e = r.int(2, 6);
    return Q(
      `A poll estimates that ${m}% of a population supports a proposal, with a margin of error of ${e} percentage points. What is the width, in percentage points, of the resulting interval estimate?`,
      2 * e,
      [e, m - e, m + e],
      `The endpoints are ${m - e} and ${m + e}, so their difference is ${2 * e} percentage points.`,
      m + e - (m - e) === 2 * e,
    );
  }),
  G("inference-sampling-frame", 2, "s", (r) =>
    Q(
      `A researcher randomly selects 200 students from all students enrolled at one high school and asks about their commute. To which population can the survey results most reasonably be generalized?`,
      `All students enrolled at that high school.`,
      [
        `All students enrolled in the country.`,
        `Only the 200 students selected for the survey.`,
        `All residents living near that high school.`,
      ],
      `Random selection from the school's enrollment supports inference to all enrolled students at that school.`,
      true,
    ),
  ),
  // Foundation structures: direct use of a definition or a single operation.
  G("circle-center-read", 3, "f", (r) => {
    const h = r.int(2, 7),
      k = h + 2;
    return Q(
      `A circle in the xy-plane has equation (x − ${h})² + (y + ${k})² = 49. What is the y-coordinate of its center?`,
      -k,
      [k, h, 7],
      `The standard form is (x − h)² + (y − k)² = r², so the center's y-coordinate is ${-k}.`,
      (-k + k) ** 2 === 0 && h !== 7 && k !== 7,
    );
  }),
  G("polygon-angle-sum", 3, "f", (r) => {
    const n = r.int(5, 9);
    return Q(
      `A convex polygon has ${n} sides. What is the sum, in degrees, of its interior angle measures?`,
      180 * (n - 2),
      [180 * n, 360, 180 * (n - 1)],
      `The sum is (n − 2)180° = (${n} − 2)180° = ${180 * (n - 2)}°.`,
      n > 4,
    );
  }),
  G("unit-rate-division", 0, "f", (r) => {
    const n = r.int(3, 8),
      p = r.int(4, 9);
    return Q(
      `A pack of ${n} identical notebooks costs $${n * p}. What is the cost, in dollars, of one notebook?`,
      p,
      [n * p, n * p + p, n * p * n],
      `Dividing the total cost by the number of notebooks gives ${n * p}/${n} = ${p}.`,
      (n * p) / n === p,
    );
  }),
  G("linear-table-output", 0, "f", (r) => {
    const a = r.int(2, 6),
      b = r.int(3, 9);
    return Q(
      `A machine's production cost C, in dollars, is modeled by\nC(n) = ${a}n + ${b},\nwhere n is the number of parts produced. What is the fixed production cost, in dollars?`,
      b,
      [a, a + b, 0],
      `Substituting zero gives C(0) = ${a}(0) + ${b} = ${b}.`,
      a * 0 + b === b && a !== b,
    );
  }),
  G("equation-quotient", 0, "f", (r) => {
    const a = r.int(2, 7),
      x = r.int(3, 9);
    return Q(
      `A sample is divided into ${a} equal portions. Each portion has a mass of ${x} grams. What is the mass, in grams, of the original sample?`,
      a * x,
      [x, x / a, a + x],
      `Multiplying both sides by ${a} gives x = ${a * x}.`,
      (a * x) / a === x && a * x !== a + x,
    );
  }),
  G("squared-function-value", 1, "f", (r) => {
    const h = r.int(2, 6),
      d = r.int(2, 5);
    return Q(
      `A square has side length (x − ${h}) centimeters, where x > ${h}. When x = ${h + d}, what is the area, in square centimeters, of this square?`,
      d * d,
      [d, (h + d) ** 2, h + d],
      `The side length is ${h + d} − ${h} = ${d}, so the area is ${d}² = ${d * d}.`,
      (h + d - h) ** 2 === d * d && d * d !== h + d,
    );
  }),
  G("zero-product-positive", 1, "f", (r) => {
    const a = r.int(2, 6),
      b = a + 3;
    return Q(
      `The expression\n(x − ${a})(x + ${b})\nhas two zeros, one positive and one negative. What is the larger zero?`,
      a,
      [-b, b, -a],
      `A product is zero when a factor is zero. The solutions are ${a} and ${-b}, so the positive solution is ${a}.`,
      (a - a) * (a + b) === 0,
    );
  }),
  G("percent-of-count", 2, "f", (r) => {
    const n = 20 * r.int(3, 8),
      p = r.pick([10, 20, 25]);
    return Q(
      `A school has ${n} lockers, and ${p}% are empty. How many lockers are empty?`,
      (n * p) / 100,
      [(n * (100 - p)) / 100, p, n * p],
      `Multiplying the total by ${p}/100 gives ${n}(${p / 100}) = ${(n * p) / 100}.`,
      near((n * p) / 100 / n, p / 100) && (n * p) / 100 !== p,
    );
  }),
  G("range-from-extremes", 2, "f", (r) => {
    const a = r.int(10, 20),
      d = r.int(8, 15);
    return Q(
      `The smallest observation in a data set is ${a}, and the largest is ${a + d}. What is the range of this data set?`,
      d,
      [a, a + d, 2 * a + d],
      `Range equals largest minus smallest, so ${a + d} − ${a} = ${d}.`,
      a + d - a === d && a !== d,
    );
  }),
  G("probability-complement", 2, "f", (r) => {
    const a = r.int(2, 5),
      n = 2 * a + 3;
    return Q(
      `A bag contains ${a} blue counters and ${n - a} white counters. One counter is selected at random. What is the probability that it is white?`,
      frac(n - a, n),
      [frac(a, n), frac(a, n - a), frac(n - a, a)],
      `There are ${n} counters in total and ${n - a} white counters, so the probability is ${frac(n - a, n)}.`,
      n - a > a,
    );
  }),
];
/** Reviewed advanced structures expand the three hard-path model slots across all domains. */
export const V19_MODEL_MATH = new Set(
  V19_MATH.filter((f) => f.difficulty === "advanced").map((f) => f.id),
);
