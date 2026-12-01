import { F, Q, co, frac, near, num, sg, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { V13_MATH_CONTEXT, v13Wrong } from "./v13-math-context";

/**
 * Realism v13: original problems that take fresh numbers every time. They replace older problems
 * that had a single set of numbers, so a structure that returns is never word for word.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({ ...F(id, domain, level, make), id: `v13-${id}` });
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
] as const;

const CORE: ShapeFamily[] = [
  // ---------- Algebra ----------
  G("service-visits", 0, "a", (r) => {
    const f = 5 * r.int(7, 16),
      p = 5 * r.int(7, 14),
      a = r.int(1, 2),
      b = r.int(3, 4),
      c = r.int(5, 6),
      H = a + b + c,
      h = r.int(4, 6);
    const T = 3 * f + p * H,
      U = f + p * h;
    if (3 * h === H)
      return Q(
        `A technician charges the same travel fee for every visit and a constant rate for each hour of work. Three visits lasting ${a}, ${b}, and ${c} hours cost $${T} altogether, and one visit lasting ${h + 1} hours costs $${U + p}. What is the travel fee, in dollars?`,
        f,
        [p, f + 5, U - f === f ? f + 10 : U - f],
        `Three times the single visit is ${3 * (U + p)}, which has ${3 * (h + 1) - H} more hours than the three visits. The rate is (${3 * (U + p)} − ${T})/${3 * (h + 1) - H} = ${p}, so the fee is ${f}.`,
        (3 * (U + p) - T) / (3 * (h + 1) - H) === p,
      );
    return Q(
      `A technician charges the same travel fee for every visit and a constant rate for each hour of work. Three visits lasting ${a}, ${b}, and ${c} hours cost $${T} altogether, and one visit lasting ${h} hours costs $${U}. What is the travel fee, in dollars?`,
      f,
      [p, f + 5, U - f === f ? f + 10 : U - f],
      `The equations 3f + ${H}r = ${T} and f + ${h}r = ${U} give r = ${p}, so the fee is ${U} − ${p * h} = ${f}.`,
      (3 * U - T) / (3 * h - H) === p,
    );
  }),
  G("calibration-minimum", 0, "a", (r) => {
    const n = r.int(18, 30),
      a = r.int(2, 4),
      b = a + r.int(3, 6),
      c = r.int(4, 9),
      extra = r.int(1, b - a - 1),
      L = a * n + (b - a) * c - extra;
    return Q(
      `A laboratory will run exactly ${n} tests in a day. Each standard test uses ${a} milliliters of a solution, and each detailed test uses ${b} milliliters. At least ${L} milliliters of the solution must be used before it expires. What is the least number of detailed tests that the laboratory can run?`,
      c,
      [c - 1, c + 1, n - c === c ? c + 3 : n - c],
      `With d detailed tests, ${a}(${n} − d) + ${b}d ≥ ${L}, so ${b - a}d ≥ ${L - a * n} and the least whole number is ${c}.`,
      a * (n - c) + b * c >= L && a * (n - c + 1) + b * (c - 1) < L,
    );
  }),
  G("corrected-readings", 0, "a", (r) => {
    const m = r.int(6, 12),
      b = r.int(60, 120),
      t1 = r.int(4, 6),
      t2 = t1 + r.int(3, 5),
      e1 = r.int(2, 6),
      e2 = r.int(3, 8),
      t3 = t2 + r.int(4, 8),
      f = (t: number) => m * t + b;
    return Q(
      `The volume of water in a tank increases at a constant rate. After ${t1} hours a sensor that always reads ${e1} liters too high shows ${f(t1) + e1} liters. After ${t2} hours another sensor that always reads ${e2} liters too low shows ${f(t2) - e2} liters. How many liters of water are actually in the tank after ${t3} hours?`,
      f(t3),
      [f(t3) + e1, f(t3) - m, f(t3) - e2 - e1],
      `The actual volumes are ${f(t1)} and ${f(t2)}, so the rate is ${f(t2) - f(t1)}/${t2 - t1} = ${m} liters per hour. After ${t3} hours the volume is ${f(t2)} + ${m}(${t3 - t2}) = ${f(t3)}.`,
      (f(t2) - f(t1)) / (t2 - t1) === m,
    );
  }),
  G("small-vehicles", 0, "a", (r) => {
    const n = r.int(10, 18),
      s = r.int(4, 7),
      l = s + r.int(3, 6),
      k = r.int(4, n - 3),
      slack = r.int(0, l - s - 1),
      S = l * (n - k) + s * k - slack;
    return Q(
      `A festival will send out exactly ${n} shuttles. Each small shuttle seats ${s} people, and each large shuttle seats ${l} people. The shuttles together must seat at least ${S} people. What is the greatest number of small shuttles that can be used?`,
      k,
      [k + 1, k - 1, n - k === k ? k + 2 : n - k],
      `With s small shuttles, ${s}s + ${l}(${n} − s) ≥ ${S}, so ${l - s}s ≤ ${l * n - S} and the greatest whole number is ${k}.`,
      s * k + l * (n - k) >= S && s * (k + 1) + l * (n - k - 1) < S,
    );
  }),
  G("pay-after-donation", 0, "a", (r) => {
    const n = 4 * r.int(3, 6),
      p = r.int(14, 20),
      d = 4 * r.int(1, 2),
      x = 2 * r.int(2, n / 2 - 1),
      total = p * n + d * x,
      keep = (total * 3) / 4;
    return Q(
      `A tutor worked ${n} hours, earning $${p} per hour for some of the time and $${p + d} per hour for the rest. The tutor gave one-fourth of the total earnings to a library and kept $${keep}. For how many hours did the tutor earn the higher rate?`,
      x,
      [n - x === x ? x + 2 : n - x, x + 1, x - 1],
      `The total was ${keep}/0.75 = ${total}. Then ${p}(${n}) + ${d}h = ${total} gives h = ${x}.`,
      near((p * (n - x) + (p + d) * x) * 0.75, keep),
    );
  }),
  G("sensor-conversion", 0, "a", (r) => {
    const m = r.int(2, 4),
      b = r.int(15, 45),
      c1 = -r.int(2, 8),
      c2 = r.int(8, 18),
      c3 = c2 + r.int(5, 15),
      f = (c: number) => m * c + b,
      scale = r.int(2, 4),
      offset = r.int(10, 25),
      shown = scale * f(c3) - offset;
    return Q(
      `A sensor's reading varies linearly with temperature. It reads ${num(f(c1))} at ${num(c1)}°C and ${f(c2)} at ${c2}°C. A display multiplies the sensor's reading by ${scale} and then subtracts ${offset}. At what temperature, in degrees Celsius, does the display show ${shown}?`,
      c3,
      v13Wrong(c3, [c3 + m, f(c3) - f(c2), c3 - 2]),
      `The sensor's rate is (${f(c2)} − (${num(f(c1))}))/(${c2} − (${num(c1)})) = ${m} per degree. A display of ${shown} requires a sensor reading of (${shown} + ${offset})/${scale} = ${f(c3)}. This is ${f(c3) - f(c2)} above the reading at ${c2}°C, giving ${c3}°C.`,
      near((f(c2) - f(c1)) / (c2 - c1), m) && scale * (m * c3 + b) - offset === shown,
    );
  }),
  G("least-input-for-output", 0, "a", (r) => {
    const m = r.pick([2.5, 3.5, 4.5]),
      x1 = 2 * r.int(2, 5),
      y1 = r.int(12, 40),
      g = 2 * r.int(2, 5),
      n = x1 + r.int(5, 12),
      k = Math.ceil(m * (n - x1) + y1) - 1;
    const first = Math.floor((k - y1) / m) + 1 + x1;
    return Q(
      `A linear model predicts that a quantity y increases by ${m * g} whenever x increases by ${g}. The model predicts y = ${y1} when x = ${x1}. What is the least integer value of x for which the model predicts that y is greater than ${k}?`,
      first,
      [first - 1, first + 1, first + 2],
      `The slope is ${m * g}/${g} = ${m}. Then ${y1} + ${m}(x − ${x1}) > ${k} gives x > ${Math.round(((k - y1) / m + x1) * 100) / 100}, so the least integer is ${first}.`,
      y1 + m * (first - x1) > k && y1 + m * (first - 1 - x1) <= k,
    );
  }),
  G("monthly-batches", 0, "a", (r) => {
    const f = 10 * r.int(15, 45),
      c = 5 * r.int(4, 8),
      n1 = r.int(20, 40),
      n2 = n1 + r.int(8, 16),
      n3 = n2 + r.int(5, 12),
      rebate = 5 * r.int(2, 8),
      due = f + (6 * c * n3) / 5;
    return Q(
      `A testing center pays a fixed monthly charge plus a fee per sample. It paid $${f + c * n1} for ${n1} samples and $${f + c * n2 - rebate} for ${n2} samples, the latter after a one-time $${rebate} rebate. Next month only the per-sample fee rises 20%. What will ${n3} samples cost, in dollars, without a rebate?`,
      due,
      v13Wrong(due, [f + c * n3, (6 * c * n3) / 5, due + rebate]),
      `Restore the rebate to get a second bill of ${f + c * n2}. The fee is (${f + c * n2} − ${f + c * n1})/${n2 - n1} = ${c}, leaving a fixed charge of ${f}. The new fee is 1.2(${c}) = ${(6 * c) / 5}, so the bill is ${due}.`,
      near((f + c * n2 - (f + c * n1)) / (n2 - n1), c) && near(due - f, c * n3 * 1.2),
    );
  }),
  G("press-or-printer", 0, "a", (r) => {
    const d = r.pick([20, 25, 30, 40]),
      a = r.int(10, 18),
      b = a + d,
      n = r.int(120, 360),
      discount = r.pick([5, 10]),
      R = d + ((d - discount) * (n - 100)) / 100,
      shop = (quantity: number) =>
        (b * Math.min(100, quantity) + (b - discount) * Math.max(0, quantity - 100)) / 100;
    return Q(
      `A club can rent a printer for $${R.toFixed(2)} plus $0.${a} per flyer. A shop charges $0.${b} for each of the first 100 flyers and $0.${b - discount} for each additional flyer. What is the least number of flyers for which renting costs less than ordering from the shop?`,
      n + 1,
      v13Wrong(n + 1, [n, n - 1, n + 2]),
      `For more than 100 flyers, the shop costs ${b} + ${(b - discount) / 100}(f − 100). Comparing with ${R.toFixed(2)} + ${a / 100}f gives f > ${n}. Renting is still more expensive at 100 flyers, so the first whole number is ${n + 1}.`,
      near(R + (a * n) / 100, shop(n)) &&
        R + (a * (n + 1)) / 100 < shop(n + 1) &&
        R + a > shop(100),
    );
  }),
  G("through-midpoint", 0, "a", (r) => {
    const m = r.pick([-3, -2, 2, 3]),
      b = r.int(-6, 9),
      p = -r.int(1, 4),
      u = r.int(2, 6),
      dx = r.int(1, 4),
      dy = r.int(1, 5),
      f = (x: number) => m * x + b;
    return Q(
      `A line passes through (${num(p)}, ${num(f(p))}) and the midpoint of the segment with endpoints (${num(u - dx)}, ${num(f(u) + dy)}) and (${num(u + dx)}, ${num(f(u) - dy)}). What is the y-coordinate of the y-intercept of the line?`,
      b,
      [b + m, f(u), b - 2 * m],
      `The midpoint is (${u}, ${num(f(u))}), so the slope is (${num(f(u))} − ${f(p) < 0 ? `(${num(f(p))})` : f(p)})/(${u} − (${num(p)})) = ${num(m)}. The y-intercept is ${num(f(u))} − (${num(m)})(${u}) = ${num(b)}.`,
      (f(u) - f(p)) / (u - p) === m,
    );
  }),
  G("stretched-line", 0, "a", (r) => {
    const k = r.int(2, 4),
      m = r.int(1, 4),
      x = r.int(2, 8),
      t = r.int(1, 9),
      b = t === m * x ? t + 1 : t,
      up = k * m * x - k * b;
    return Q(
      `In the xy-plane, every point on the line y = −${co(m)}x + ${b} is moved so that its y-coordinate is multiplied by ${k}, and the resulting line is then translated ${Math.abs(up)} units ${up > 0 ? "up" : "down"}. At what x-coordinate does the final line cross the x-axis?`,
      x,
      v13Wrong(x, [x + 1, x + k, b]),
      `The final line is y = −${k * m}x + ${k * b} ${sg(up)}, so ${k * m}x = ${k * b + up} and x = ${x}.`,
      up !== 0 && -k * m * x + k * b + up === 0 && -k * m * (x + 1) + k * b + up !== 0,
    );
  }),
  // ---------- Advanced Math ----------
  G("reciprocal-sum-squares", 1, "a", (r) => {
    const a = r.int(2, 8),
      b = a + r.int(1, 5),
      s = a + b,
      p = a * b;
    return Q(
      `The sum of two positive numbers is ${s}, and the sum of their reciprocals is ${frac(s, p)}. What is the sum of the squares of the two numbers?`,
      s * s - 2 * p,
      [s * s, s * s - p, p],
      `(a + b)/(ab) = ${frac(s, p)} gives ab = ${p}. Then a² + b² = ${s * s} − ${2 * p} = ${s * s - 2 * p}.`,
      a * a + b * b === s * s - 2 * p,
    );
  }),
  G("line-through-hole", 1, "a", (r) => {
    const a = r.int(2, 6),
      m = r.pick([-2, -1, 3, 4, 5]),
      c = a * m,
      k = 2 - m;
    return Q(
      `For x ≠ ${a}, the function f is defined by f(x) = (x² − ${a * a})/(x − ${a}). The line y = kx ${sg(c)}, where k is a constant and k ≠ 1, has no point in common with the graph of f. What is the value of k?`,
      k,
      [m === k ? m + 1 : m, 1 - m === k ? k + 2 : 1 - m, k + 3],
      `The graph of f is the line y = x + ${a} without the point (${a}, ${2 * a}). The two lines must meet at exactly that point, so ${a}k ${sg(c)} = ${2 * a} and k = ${num(k)}.`,
      a * k + c === 2 * a && k !== 1,
    );
  }),
  G("root-difference-value", 1, "a", (r) => {
    const p = r.int(2, 7),
      d = 2 * r.int(2, 5),
      q = p + d;
    return Q(
      `The graph of y = x² − ${p + q}x + c, where c is a constant, crosses the x-axis at two points that are ${d} units apart. If (r, 0) is the point closer to the origin, what is the value of c − r?`,
      p * q - p,
      [p * q, p * q - q, p * q + p],
      `The x-coordinates have sum ${p + q} and difference ${d}, so they are ${p} and ${q}. Then c = ${p * q} and c − r = ${p * q - p}.`,
      p + d === q,
    );
  }),
  G("arch-height", 1, "a", (r) => {
    const a = r.int(1, 2),
      p = r.int(0, 4),
      w = r.int(3, 7),
      q = p + 2 * w,
      t = p + r.int(1, w - 1),
      H = a * (t - p) * (q - t);
    return Q(
      `The height of an arch above level ground is a quadratic function of horizontal position. The arch meets the ground at positions ${p} meters and ${q} meters, and at position ${t} meters its height is ${H} meters. What is the greatest height of the arch, in meters?`,
      a * w * w,
      [H + a, w * w + a, a * w],
      `h(x) = a(x − ${p})(${q} − x) and h(${t}) = ${H} give a = ${a}. At the middle, x = ${p + w}, the height is ${a}(${w})(${w}) = ${a * w * w}.`,
      a * (p + w - p) * (q - p - w) === a * w * w,
    );
  }),
  G("absolute-and-line-product", 1, "a", (r) => {
    const c = r.int(1, 6),
      k = r.int(1, 5),
      b = c + 3 * k;
    return Q(
      `In the xy-plane, the graphs of y = |2x − ${b}| and y = x + ${c} intersect at two points. What is the product of the x-coordinates of the two points?`,
      (b + c) * k,
      [b + c + k, (b - c) * k, b * c],
      `2x − ${b} = x + ${c} gives x = ${b + c}, and ${b} − 2x = x + ${c} gives x = ${k}. The product is ${(b + c) * k}.`,
      Math.abs(2 * k - b) === k + c && Math.abs(2 * (b + c) - b) === b + 2 * c,
    );
  }),
  G("ratio-of-inputs", 1, "a", (r) => {
    const u = r.int(1, 4),
      m = r.int(2, 4),
      h = r.int(2, 12),
      c = h + m * u * u;
    return Q(
      `The graph of f(x) = x² − kx + ${c}, where k is a positive constant, passes through two different points with a y-coordinate of ${h}. The greater of their x-coordinates is ${m} times the lesser. What is the value of k?`,
      u * (1 + m),
      [u * m, m * u * u, u * (1 + m) + 2],
      `x² − kx + ${c - h} = 0 has roots u and ${m}u with product ${m}u² = ${m * u * u}, so u = ${u} and k = ${u} + ${m * u} = ${u * (1 + m)}.`,
      u * m * u === c - h,
    );
  }),
  G("third-zero", 1, "a", (r) => {
    const p = r.int(2, 4),
      q = -r.int(1, 5),
      t = r.pick([-6, -5, -4, 5, 6, 7]),
      c = -p * q * t;
    return Q(
      `The polynomial x³ + ax² + bx ${sg(c)}, where a and b are constants, has zeros at ${p} and ${num(q)}. What is the value of a?`,
      -(p + q + t),
      [t, p + q + t, -(p + q)],
      `The product of the three zeros is ${num(-c)}, so the third zero is ${num(t)}. The sum of the zeros is ${num(p + q + t)} = −a, so a = ${num(-(p + q + t))}.`,
      p * q * t === -c,
    );
  }),
  G("tangent-line-constant", 1, "a", (r) => {
    const h = r.int(2, 6),
      b = -2 * r.int(1, 3),
      m = 2 * h + b,
      c = r.int(3, 15),
      k = c - h * h;
    return Q(
      `In the xy-plane, the line y = ${m === 0 ? "" : `${co(m)}x + `}k, where k is a constant, meets the graph of y = x² − ${-b}x + ${c} at exactly one point. What is the value of k?`,
      k,
      [c, k + h, c - h],
      `x² − ${-b}x + ${c} = ${m === 0 ? "" : `${co(m)}x + `}k has one solution when ${(m - b) ** 2} − 4(${c} − k) = 0, so k = ${num(k)}.`,
      (b - m) ** 2 - 4 * (c - k) === 0,
    );
  }),
  G("equal-ratio-decay", 1, "a", (r) => {
    const [p, q] = r.pick([
        [2, 3],
        [3, 4],
        [3, 5],
        [4, 5],
        [2, 5],
      ] as const),
      k = r.int(2, 6),
      t1 = r.int(1, 4),
      g = r.int(2, 4),
      A = k * q * q * q,
      B = k * p * q * q,
      C = k * p * p * p,
      lost = B - C;
    return Q(
      `A sample decreases in mass by the same percent every hour. It contains ${A} grams after ${t1} ${t1 === 1 ? "hour" : "hours"} and ${B} grams after ${t1 + g} hours. How many grams are lost between hour ${t1 + g} and hour ${t1 + 3 * g}?`,
      lost,
      v13Wrong(lost, [A - B, C, 2 * (A - B)]),
      `Each ${g}-hour interval multiplies the mass by ${B}/${A} = ${frac(p, q)}. Two more such intervals leave ${B}(${frac(p, q)})² = ${C} grams. The mass lost over those intervals is ${B} − ${C} = ${lost} grams.`,
      near(B / A, p / q) && near(B * (B / A) ** 2, C) && lost === B - C && lost > 0,
    );
  }),
  G("two-pumps-hours", 1, "a", (r) => {
    const [x, d, t] = r.pick([
      [6, 6, 4],
      [10, 5, 6],
      [12, 24, 9],
      [15, 15, 10],
      [3, 3, 2],
      [4, 8, 3],
      [20, 10, 12],
      [12, 12, 8],
      [9, 9, 6],
      [10, 30, 8],
    ] as const);
    return Q(
      `Working alone, one pump can empty a pool ${d} hours faster than another pump can. Working at the same time, the two pumps empty the pool in ${t} hours. How many hours does the faster pump take to empty the pool alone?`,
      x,
      [x + d, t + d === x ? x + 1 : t + d, x - 1],
      `1/x + 1/(x + ${d}) = 1/${t} is satisfied by x = ${x}, since 1/${x} + 1/${x + d} = 1/${t}. The other solution is negative.`,
      near(1 / x + 1 / (x + d), 1 / t),
    );
  }),
  G("shift-through-point", 1, "a", (r) => {
    const a = r.int(1, 3),
      h = r.int(1, 4),
      c = r.int(-6, 6),
      m = r.int(1, 3),
      k = r.int(1, 4),
      v = r.int(2, 8),
      p = h + k + m,
      q = a * m * m + c + v;
    return Q(
      `The graph of f(x) = ${co(a)}(x − ${h})² ${c === 0 ? "" : `${sg(c)} `}in the xy-plane is translated k units to the right and ${v} units up, where k is a positive constant. The resulting graph passes through the point (${p}, ${q}). What is the smaller possible value of k?`.replace(
        "²  in",
        "² in",
      ),
      k,
      [k + 2 * m, p - h, k + m],
      `${co(a)}(${p} − ${h} − k)² ${c === 0 ? "" : `${sg(c)} `}+ ${v} = ${q} gives (${p - h} − k)² = ${m * m}, so k = ${k} or k = ${k + 2 * m}.`,
      a * (p - h - k) ** 2 + c + v === q,
    );
  }),
  G("radical-single-solution", 1, "a", (r) => {
    const c = r.int(1, 4),
      a = r.int(2, 5),
      x = c + a + r.int(1, 4),
      b = (x - c) ** 2 - a * x;
    return Q(
      `The equation √(${a}x${b === 0 ? "" : ` ${sg(b)}`}) = x − ${c} has exactly one real solution. What is the square of the difference between the solution and ${c}?`,
      (x - c) ** 2,
      [x, x - c, (x - c) ** 2 + a],
      `Squaring gives x² − ${2 * c + a}x ${sg(c * c - b)} = 0, with roots ${x} and ${num(2 * c + a - x)}. Only ${x} makes x − ${c} nonnegative, and (${x} − ${c})² = ${(x - c) ** 2}.`.replace(
        " + 0 =",
        " =",
      ),
      a * x + b === (x - c) ** 2 && 2 * c + a - x < c,
    );
  }),
  G("other-zeros-squares", 1, "a", (r) => {
    const p = r.int(1, 2),
      u = -r.int(1, 4),
      w = r.int(3, 6),
      A = -(p + u + w),
      B = p * u + p * w + u * w,
      C = -p * u * w;
    const mid = (n: number, x: string) =>
      n === 0 ? "" : ` ${sg(n)}${x}`.replace(/([+−]) 1x/, "$1 x");
    return Q(
      `The polynomial f(x) = x³${mid(A, "x²")}${mid(B, "x")} ${sg(C)} has a zero at x = ${p}. If the other two zeros are r and s, what is the value of r² + s²?`,
      u * u + w * w,
      [(u + w) ** 2 === u * u + w * w ? 99 : (u + w) ** 2, u * u + w * w + p, Math.abs(u * w)],
      `Dividing by x − ${p} leaves a quadratic whose zeros have sum ${num(u + w)} and product ${num(u * w)}. Then r² + s² = ${(u + w) ** 2} − 2(${num(u * w)}) = ${u * u + w * w}.`,
      p ** 3 + A * p * p + B * p + C === 0,
    );
  }),
  G("same-height-quadratic", 1, "a", (r) => {
    const a = r.int(2, 4),
      p = -r.int(1, 4),
      q = r.int(4, 9),
      v = r.int(20, 70),
      t = r.int(0, 3);
    return Q(
      `A quadratic function f has a leading coefficient of ${a} and satisfies f(${num(p)}) = f(${q}) = ${v}. What is the value of f(${t})?`,
      a * (t - p) * (t - q) + v,
      [v, a * (t - p) * (t - q), a * (t - p) * (q - t) + v],
      `f(x) = ${a}(x + ${-p})(x − ${q}) + ${v}, so f(${t}) = ${a}(${t - p})(${num(t - q)}) + ${v} = ${num(a * (t - p) * (t - q) + v)}.`,
      a * (p - p) + v === v,
    );
  }),
  G("order-of-functions", 1, "a", (r) => {
    const a = r.int(2, 9),
      b = r.int(2, 4),
      c = r.int(2, 5),
      d = r.int(1, 7),
      top = a * (c - 1) - d * (b - 1);
    return Q(
      `Let f(x) = (x + ${a})/${b} and g(x) = ${c}x − ${d}. For every real number x, g(f(x)) = f(g(x)) + k, where k is a constant. What is the value of k?`,
      frac(top, b),
      [
        ...new Set([
          frac(top + b, b),
          frac(-top, b),
          frac(a * c - d, b),
          frac(top + 2 * b, b),
          frac(top - b, b),
        ]),
      ].filter((w) => w !== frac(top, b)),
      `g(f(x)) = (${c}x + ${a * c})/${b} − ${d} and f(g(x)) = (${c}x − ${d} + ${a})/${b}. Their difference is ${frac(top, b)}.`,
      near(c * ((1 + a) / b) - d - (c * 1 - d + a) / b, top / b),
    );
  }),
  G("restricted-domain-maximum", 1, "a", (r) => {
    const a = r.int(1, 3),
      h = r.int(7, 10),
      q = h - r.int(1, 3),
      p = r.int(0, 2),
      c = r.int(30, 70),
      v = c - a * (h - q) ** 2;
    return Q(
      `The function f is defined by f(x) = −a(x − ${h})² + ${c}, where a is a positive constant. Given that f(${p}) = ${num(c - a * (h - p) ** 2)}, what is the greatest value of f(x) on the interval ${p} ≤ x ≤ ${q}?`,
      v,
      v13Wrong(v, [c, Math.abs(c - a * (h - p) ** 2), v + a]),
      `Using f(${p}), ${c} − a(${h - p})² = ${num(c - a * (h - p) ** 2)}, so a = ${a}. Since a > 0, the function increases up to x = ${h}, beyond the interval. Its greatest allowed value is f(${q}) = ${c} − ${a}(${(h - q) ** 2}) = ${v}.`,
      q < h &&
        near((c - (c - a * (h - p) ** 2)) / (h - p) ** 2, a) &&
        [p, q - 1].every((x) => -a * (x - h) ** 2 + c <= v),
    );
  }),
  G("brightness-distance", 1, "a", (r) => {
    const k = r.int(2, 4),
      d = r.int(2, 9),
      m = d * (k - 1),
      I = r.int(3, 12);
    return Q(
      `The brightness of a lamp varies inversely with the square of the distance from the lamp. At a certain distance the brightness is ${I * k * k} units. When a sensor is moved ${m} meters farther away, the brightness is ${I} ${I === 1 ? "unit" : "units"}. What was the original distance, in meters?`,
      d,
      [m === d ? d + 1 : m, d * k, d + m + 1],
      `The brightness is divided by ${k * k}, so the distance is multiplied by ${k}. Then d + ${m} = ${k}d gives d = ${d}.`,
      near(((d + m) / d) ** 2, k * k),
    );
  }),
  G("split-fraction", 1, "a", (r) => {
    const p = r.int(2, 6),
      A = r.int(2, 6),
      B = r.int(2, 5);
    return Q(
      `For x ≠ 0 and x ≠ ${p}, the expression ${A}/x + ${B}/(x − ${p}) is equivalent to (ax + b)/(x² − ${p}x), where a and b are constants. What is the value of a − b?`,
      A + B + A * p,
      [A + B - A * p, A + B, A * p],
      `${A}(x − ${p}) + ${B}x = ${A + B}x − ${A * p}, so a = ${A + B}, b = −${A * p}, and a − b = ${A + B + A * p}.`,
      near(A / 1 + B / (1 - p), (A + B - A * p) / (1 - p)),
    );
  }),
  // ---------- Problem-Solving and Data Analysis ----------
  G("second-lab-rate", 2, "a", (r) => {
    const n1 = 40 * r.int(1, 3),
      n2 = 20 * r.int(3, 7),
      a = r.int(2, n1 / 8),
      b = r.int(4, n2 / 5),
      total = a + b;
    return Q(
      `One laboratory tested ${n1} parts and another tested ${n2} parts. A part chosen at random from the first laboratory's tests has a probability of ${frac(a, n1)} of being defective. A part chosen at random from all the tests has a probability of ${frac(total, n1 + n2)} of being defective. What is the probability that a part chosen at random from the second laboratory's tests is defective?`,
      frac(b, n2),
      [
        ...new Set([
          frac(total, n2),
          frac(a, n2),
          frac(b, n1 + n2),
          frac(b + 1, n2),
          frac(b + 2, n2),
        ]),
      ].filter((w) => w !== frac(b, n2) && !w.startsWith("1/1 ")),
      `There are ${total} defective parts in all and ${a} in the first laboratory, so the second has ${b} of ${n2}, a probability of ${frac(b, n2)}.`,
      near((a + b) / (n1 + n2), total / (n1 + n2)),
    );
  }),
  G("group-mean-gap", 2, "a", (r) => {
    const k = r.int(2, 5),
      a = r.int(1, 3),
      b = r.int(1, 3),
      d = (a + b) * r.int(1, 3),
      n1 = a * k * 2,
      n2 = b * k * 2,
      mB = r.int(15, 40),
      M = mB + (a * d) / (a + b);
    return Q(
      `A data set contains ${n1} values in group A and ${n2} values in group B. The mean of all the values is ${M}, and the mean of group A is ${d} greater than the mean of group B. What is the mean of group B?`,
      mB,
      [M - d === mB ? mB + 2 : M - d, mB + d, M],
      `${n1}(m + ${d}) + ${n2}m = ${(n1 + n2) * M} gives ${n1 + n2}m = ${(n1 + n2) * M - n1 * d}, so m = ${mB}.`,
      near((n1 * (mB + d) + n2 * mB) / (n1 + n2), M),
    );
  }),
  G("late-arrivals", 2, "a", (r) => {
    const n1 = 20 * r.int(4, 8),
      n2 = 20 * r.int(3, 7),
      p = 5 * r.int(4, 9),
      q = 5 * r.int(1, 5),
      late = (n1 * p + n2 * q) / 100;
    return Q(
      `In a survey, ${n1} people took the bus to work and ${n2} people took the train. Of those who took the bus, ${p}% arrived late. If ${late} of all the people surveyed arrived late, what percent of those who took the train arrived late?`,
      q,
      [
        p - q === q ? q + 5 : p - q,
        Math.round((100 * late) / (n1 + n2)) === q ? q + 10 : Math.round((100 * late) / (n1 + n2)),
        q + 5,
      ],
      `${(n1 * p) / 100} bus riders were late, so ${late} − ${(n1 * p) / 100} = ${(n2 * q) / 100} of the ${n2} train riders were late, which is ${q}%.`,
      near((n1 * p) / 100 + (n2 * q) / 100, late),
    );
  }),
  G("ride-with-stop", 2, "a", (r) => {
    const v1 = 4 * r.int(4, 7),
      v2 = 4 * r.int(2, 4),
      t1 = r.pick([0.5, 1, 1.5]),
      t2 = r.pick([0.5, 1]),
      stop = 0.5,
      dist = v1 * t1 + v2 * t2,
      T = t1 + t2 + stop;
    return Q(
      `A cyclist rode ${v1 * t1} kilometers at ${v1} kilometers per hour, stopped for 30 minutes, and then rode ${v2 * t2} kilometers at ${v2} kilometers per hour. What was the cyclist's average speed for the entire trip, in kilometers per hour, including the stop?`,
      frac(dist * 2, T * 2),
      [
        ...new Set([
          frac(dist * 2, (t1 + t2) * 2),
          frac(v1 + v2, 2),
          frac(dist, 1),
          frac(dist * 2 + 2, T * 2),
          frac(dist * 2 + 4, T * 2),
        ]),
      ].filter((w) => w !== frac(dist * 2, T * 2)),
      `The riding times were ${t1} and ${t2} hours, so the trip took ${T} hours. The average speed was ${dist}/${T} = ${frac(dist * 2, T * 2)}.`,
      near(dist / T, (dist * 2) / (T * 2)),
    );
  }),
  G("who-lives-where", 2, "a", (r) => {
    const w = 10 * r.int(4, 7),
      p = 10 * r.int(2, 5),
      q = 10 * r.int(3, 8),
      top = w * p,
      bottom = w * p + (100 - w) * q;
    return Q(
      `In a town, ${w}% of households live in apartments and the rest live in houses. Of the apartment households, ${p}% own a bicycle. Of the households in houses, ${q}% own a bicycle. If a household that owns a bicycle is selected at random, what is the probability that it lives in an apartment?`,
      frac(top, bottom),
      [
        ...new Set([
          frac(w, 100),
          frac(p, 100),
          frac((100 - w) * q, bottom),
          frac(p, p + q),
          frac(top, 10000),
        ]),
      ].filter((x) => x !== frac(top, bottom)),
      `For every 100 households, ${(w * p) / 100} in apartments and ${((100 - w) * q) / 100} in houses own a bicycle, so the probability is ${frac(top, bottom)}.`,
      near((w * p) / bottom, 1 - ((100 - w) * q) / bottom),
    );
  }),
  G("follow-up-completion", 2, "a", (r) => {
    const m = 12 * r.int(2, 5),
      e = 12 * r.int(1, 4),
      x = (m * 5) / 6,
      y = r.int(3, e - 2);
    return Q(
      `In a study, ${m} participants attended a morning session, and ${e} others attended an evening session. A total of ${x + y} participants completed a follow-up, including exactly 5/6 of those who attended the morning session. If a participant who attended the evening session is selected at random, what is the probability that the participant did not complete the follow-up?`,
      frac(e - y, e),
      [
        ...new Set([
          frac(y, e),
          frac(e - y, m + e),
          frac(x, m + e),
          frac(e - y + 1, e),
          frac(m - x, m),
        ]),
      ].filter((w) => w !== frac(e - y, e)),
      `The morning session had ${x} completions, so the evening session had ${y} of ${e}, and ${e - y} did not complete the follow-up.`,
      x + y - x === y,
    );
  }),
  G("wholesale-cost", 2, "a", (r) => {
    const [u, d] = r.pick([
        [25, 16],
        [20, 25],
        [50, 20],
        [60, 25],
        [40, 50],
        [25, 20],
        [50, 30],
      ] as const),
      c = 20 * r.int(6, 20),
      final = (c * (100 + u) * (100 - d)) / 10000;
    return Q(
      `A shop sets the price of a lamp by adding ${u}% to what the shop paid for it. During a sale, the shop reduces that price by ${d}% and sells the lamp for $${final}. How much profit did the shop make on the lamp, in dollars? (A loss is negative.)`,
      final - c,
      [(c * (u - d)) / 100 === final - c ? final : (c * (u - d)) / 100, c, (c * u) / 100],
      `The shop paid ${final}/(${(100 + u) / 100} × ${(100 - d) / 100}) = ${c}, so the profit was ${final} − ${c} = ${num(final - c)}.`,
      near(c * (1 + u / 100) * (1 - d / 100), final),
    );
  }),
  // ---------- Geometry and Trigonometry ----------
  G("parallel-segment-base", 3, "a", (r) => {
    const p = r.int(2, 4),
      q = p + r.int(1, 2),
      k = r.int(2, 5),
      m = r.int(2, 6);
    return Q(
      `In triangle ABC, point D is on side AB and point E is on side AC so that segment DE is parallel to side BC. The area of triangle ADE is ${k * p * p}, the area of quadrilateral DBCE is ${k * (q * q - p * p)}, and the length of segment DE is ${p * m}. What is the length of side BC?`,
      q * m,
      [
        p * m + q - p === q * m ? q * m + 2 : p * m + q - p,
        (q * q * m) / 1 === q * m ? q * m + 3 : q * q * m,
        q * m + p,
      ],
      `The areas of triangles ADE and ABC are ${k * p * p} and ${k * q * q}, so lengths are in the ratio ${p} to ${q}. Then BC = ${p * m} × ${q}/${p} = ${q * m}.`,
      near((p * m * q) / p, q * m),
    );
  }),
  G("two-viewpoints", 3, "a", (r) => {
    const a = r.int(2, 4),
      b = a + r.int(1, 3),
      k = r.int(2, 5),
      d = b * k,
      h = a * 0 + r.int(2, 4) * d,
      g = r.int(2, 4),
      second = h / (h / d / g);
    return Q(
      `From a point on level ground ${d} meters from the base of a vertical tower, the tangent of the angle of elevation to the top of the tower is ${h / d}. From a second point farther from the tower, on the same side, the tangent of the angle of elevation is ${frac(h / d, g)}. How far apart are the two points, in meters?`,
      second - d,
      [second, h, h - d === second - d ? h + 1 : h - d],
      `The tower is ${d}(${h / d}) = ${h} meters tall. The second point is ${h}/(${frac(h / d, g)}) = ${second} meters away, so the points are ${second - d} meters apart.`,
      near(h / second, h / d / g),
    );
  }),
  G("touching-circles", 3, "a", (r) => {
    const k = r.int(2, 4),
      x = r.int(2, 8),
      D = x * (k + 1);
    return Q(
      `Two circles touch each other at exactly one point, and neither is inside the other. The distance between their centers is ${D}, and the area of the larger circle is ${k * k} times the area of the smaller circle. The circumference of the larger circle is nπ. What is the value of n?`,
      2 * k * x,
      [k * x, 2 * x, D * 2],
      `The radii are in the ratio ${k} to 1 and have sum ${D}, so they are ${k * x} and ${x}. The larger circumference is ${2 * k * x}π.`,
      x + k * x === D,
    );
  }),
  G("sliced-pyramid", 3, "a", (r) => {
    const [p, q] = r.pick([
        [1, 2],
        [2, 3],
        [3, 4],
        [3, 5],
        [2, 5],
      ] as const),
      m = r.int(2, 5),
      h = 3 * r.int(2, 5);
    return Q(
      `A square pyramid has a height of ${h * q} centimeters. A plane parallel to its base cuts the pyramid at a distance from the top equal to ${p}/${q} of the height, forming a square slice with sides of length ${p * m} centimeters. What is the volume of the entire pyramid, in cubic centimeters?`,
      (q * m * q * m * h * q) / 3,
      [(p * m * p * m * h * p) / 3, q * m * q * m * h * q, (q * m * h * q) / 3],
      `The base has sides of length ${p * m} × ${q}/${p} = ${q * m}, so the volume is (${(q * m) ** 2})(${h * q})/3 = ${(q * m * q * m * h * q) / 3}.`,
      near((p * m * q) / p, q * m),
    );
  }),
  G("angle-on-short-arc", 3, "a", (r) => {
    const [R, L] = r.pick([
        [9, 4],
        [9, 5],
        [9, 2],
        [12, 5],
        [12, 7],
        [18, 5],
        [18, 7],
        [18, 11],
        [36, 7],
        [36, 11],
        [10, 3],
        [10, 7],
        [15, 4],
        [15, 7],
      ] as const),
      arc = (180 * L) / R;
    return Q(
      `Points A, B, and C lie on a circle of radius ${R}. The shorter arc from A to B has a length of ${L}π, and point C lies on that shorter arc. What is the measure, in degrees, of angle ACB?`,
      180 - arc / 2,
      [arc / 2, arc, 180 - arc],
      `The shorter arc measures ${L}π/(${2 * R}π) × 360° = ${arc}°. Angle ACB intercepts the other arc, ${360 - arc}°, so it measures ${180 - arc / 2}°.`,
      near((arc / 360) * 2 * R, L),
    );
  }),
  G("rectangle-in-circle", 3, "a", (r) => {
    const [a, b, c] = r.pick(TRIPLES),
      k = 2 * r.int(1, 3);
    return Q(
      `All four corners of a rectangle lie on a circle of radius ${(c * k) / 2}. The length of the rectangle is ${(b - a) * k} units greater than its width. What is the area of the rectangle?`,
      a * b * k * k,
      [(a * b * k * k) / 2, (a + b) * k * 2, a * b * k * k + c * k],
      `The diagonal is ${c * k}. With width w, w² + (w + ${(b - a) * k})² = ${(c * k) ** 2} gives w = ${a * k}, so the area is ${a * k}(${b * k}) = ${a * b * k * k}.`,
      (a * k) ** 2 + (b * k) ** 2 === (c * k) ** 2,
    );
  }),
  G("altitude-longer-leg", 3, "a", (r) => {
    const [a, b, c] = r.pick(TRIPLES),
      k = r.int(1, 2);
    return Q(
      `In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of lengths ${a * a * k} and ${b * b * k}. What is the length of the longer leg of the triangle?`,
      b * c * k,
      [a * c * k, a * b * k, c * c * k],
      `The longer leg is √((${b * b * k})(${c * c * k})) = ${b * c * k}.`,
      (b * c * k) ** 2 === b * b * k * (c * c * k),
    );
  }),
  G("point-on-median", 3, "a", (r) => {
    const p = r.int(1, 4),
      q = r.int(1, 3),
      k = r.int(3, 9),
      S = 2 * (p + q) * k;
    return Q(
      `Triangle ABC has an area of ${S}. Point M is the midpoint of side BC, and point P lies on segment AM so that AP : PM = ${p} : ${q}. What is the area of triangle BPM?`,
      q * k,
      [p * k === q * k ? q * k + 2 : p * k, 2 * q * k, S / 2],
      `Triangle ABM has area ${S / 2}. Triangles BPM and BAM share the height from B, so the area of BPM is ${q}/${p + q} of ${S / 2}, or ${q * k}.`,
      near((S / 2) * (q / (p + q)), q * k),
    );
  }),
  G("ring-sector", 3, "a", (r) => {
    const x = r.int(2, 8),
      R = x + 2 * r.int(1, 4),
      deg = r.pick([60, 90, 120, 180]),
      top = (R * R - x * x) * deg;
    return Q(
      `Two circles with the same center have radii ${x} and ${R}. Two rays from the center form an angle of ${deg}°. The area of the part of the ring between the two circles that lies inside this angle is kπ. What is the value of k?`,
      frac(top, 360),
      [
        ...new Set([
          frac(R * R * deg, 360),
          frac((R - x) ** 2 * deg, 360),
          frac(R * R - x * x, 1),
          frac(top + 360, 360),
          frac(top + 720, 360),
        ]),
      ].filter((w) => w !== frac(top, 360)),
      `The ring's area is (${R * R} − ${x * x})π = ${R * R - x * x}π, and the part is ${deg}/360 of it, so k = ${frac(top, 360)}.`,
      near(((R * R - x * x) * deg) / 360, top / 360),
    );
  }),
  G("sphere-masses", 3, "a", (r) => {
    const k = r.int(2, 4),
      x = r.int(2, 7);
    return Q(
      `Two solid spheres are made of the same material. The mass of the larger sphere is ${k ** 3} times the mass of the smaller sphere, and the sum of their radii is ${x * (k + 1)} centimeters. The surface area of the larger sphere is nπ square centimeters. What is the value of n? (The surface area of a sphere with radius r is 4πr².)`,
      4 * (k * x) ** 2,
      [4 * x * x, (k * x) ** 2, 4 * k * x],
      `The radii are in the ratio ${k} to 1, so they are ${k * x} and ${x}. The larger surface area is 4π(${k * x})² = ${4 * (k * x) ** 2}π.`,
      x + k * x === x * (k + 1),
    );
  }),
  G("right-angle-vertex", 3, "a", (r) => {
    const p = r.int(2, 7),
      q = p + r.int(1, 8),
      a = p + q;
    return Q(
      `In the xy-plane, triangle ABC has vertices A(0, 0), B(${a}, 0), and C(${p}, h), where h > 0. If angle C is a right angle, what is the value of h²?`,
      p * q,
      [a * p, q * q, p * p + q * q],
      `The sides AC and BC are perpendicular, so (h/${p})(−h/${q}) = −1 and h² = ${p * q}.`,
      near((Math.sqrt(p * q) / p) * (-Math.sqrt(p * q) / q), -1),
    );
  }),
  G("tower-on-platform", 3, "a", (r) => {
    const p = r.int(2, 4),
      s = p + r.int(1, 3),
      tall = r.int(2, 3),
      k = tall + 2 * r.int(2, 4),
      f = p * tall,
      height = p * k - f,
      shadow = frac(3 * height * s, 2 * p);
    return Q(
      `A ${p}-meter post casts a ${s}-meter shadow. A statue on a ${f}-meter platform casts a ${s * k}-meter shadow at the same time. The statue is moved to a platform half as tall as the statue itself. With the sun unchanged, how long is the new shadow, in meters?`,
      shadow,
      v13Wrong(shadow, [s * k, frac(height * s, p), frac((height + f / 2) * s, p)]),
      `Similar triangles give an original total height of ${s * k}(${p}/${s}) = ${p * k}, so the statue is ${height} meters tall. The new total height is 3/2 of this, or ${frac(3 * height, 2)}. Its shadow is ${frac(3 * height, 2)}(${s}/${p}) = ${shadow} meters.`,
      height > 0 &&
        near(((height + f) * s) / p, s * k) &&
        near(((height + height / 2) * s) / p, (3 * height * s) / (2 * p)),
    );
  }),
];

export const V13_MATH: ShapeFamily[] = [...CORE, ...V13_MATH_CONTEXT];
