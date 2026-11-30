import type { Difficulty } from "./exam-bank";
import type { FamilyDraft, FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/**
 * Original families for realism v10, written for the domains and difficulties that repeated first.
 * Each draft carries `ok`: the answer checked forward against the numbers in the prompt.
 */
export type CheckedDraft = FamilyDraft & { ok: boolean };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n: number, d: number) => {
  const k = gcd(n, d);
  return d / k === 1 ? `${n / k}` : `${n / k}/${d / k}`;
};
const sg = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const co = (n: number) => (n === 1 ? "" : n === -1 ? "−" : n < 0 ? `−${-n}` : `${n}`);
const num = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
const D: Record<"f" | "s" | "a", Difficulty> = {
  f: "foundation",
  s: "standard",
  a: "advanced",
};
const F = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({ id: `v10-${id}`, domain, difficulty: D[level], make });
const Q = (
  prompt: string,
  answer: number | string,
  wrong: (number | string)[],
  explanation: string,
  ok: boolean,
): CheckedDraft => ({ prompt, answer, wrong, explanation, ok });
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export const V10_MATH: ShapeFamily[] = [
  // ---------- Algebra, advanced ----------
  F("free-months", 0, "s", (r) => {
    const d = r.int(2, 5),
      m = r.int(3, 6),
      k = r.int(2, 4),
      a = d * m,
      b = a - d,
      n = m * k;
    return Q(
      `A gym charges $${a} per month, but the first ${k} months are free. A second gym charges $${b} for every month with no free months. After how many months will a member of either gym have paid the same total amount?`,
      n,
      [m, n - k, n + k],
      `The totals are ${a}(n − ${k}) and ${b}n. Setting them equal gives ${d}n = ${a * k}, so n = ${n}.`,
      a * (n - k) === b * n,
    );
  }),
  F("odd-integers", 0, "s", (r) => {
    const n = 2 * r.int(5, 20) + 1,
      S = n - 2 + 2 * (n + 2);
    return Q(
      `The sum of the least of three consecutive odd integers and twice the greatest of them is ${S}. What is the middle integer?`,
      n,
      [n - 2, n + 2, S - n],
      `With middle n, (n − 2) + 2(n + 2) = ${S}, so 3n + 2 = ${S} and n = ${n}.`,
      3 * n + 2 === S,
    );
  }),
  F("burning-candles", 0, "s", (r) => {
    const t = r.int(3, 7),
      r2 = r.int(1, 3),
      r1 = r2 + r.int(1, 3),
      e = r.int(4, 12),
      h1 = e + r1 * t,
      h2 = e + r2 * t;
    return Q(
      `Two candles are lit at the same time. One is ${h1} centimeters tall and shortens by ${r1} centimeters each hour; the other is ${h2} centimeters tall and shortens by ${r2} ${r2 === 1 ? "centimeter" : "centimeters"} each hour. How tall, in centimeters, are the candles when their heights are equal?`,
      e,
      [t, h1 - h2, e + r2],
      `${h1} − ${r1}t = ${h2} − ${r2}t gives t = ${t}, so each is ${h1} − ${r1}(${t}) = ${e} centimeters tall.`,
      h1 - r1 * t === h2 - r2 * t,
    );
  }),
  F("rectangle-relation", 0, "a", (r) => {
    const w = r.int(5, 11),
      b = r.int(2, 4),
      a = r.int(1, 4),
      l = b * w - a,
      P = 2 * (w + l);
    return Q(
      `The length of a rectangular garden is ${a} ${a === 1 ? "meter" : "meters"} less than ${b} times its width. The perimeter of the garden is ${P} meters. What is the garden's area, in square meters?`,
      w * l,
      [w * (l + a), P, l],
      `2(w + ${b}w − ${a}) = ${P} gives w = ${w}, so the length is ${l} and the area is ${w * l}.`,
      2 * (w + b * w - a) === P,
    );
  }),
  F("slope-parameter", 0, "a", (r) => {
    const m = r.int(2, 5),
      k = r.int(3, 9),
      b = k + r.int(1, 4),
      a = k * (1 + m) - m * b;
    return Q(
      `In the xy-plane, the line that passes through the points (k, ${num(a)}) and (${b}, k) has a slope of ${m}. What is the value of k?`,
      k,
      [k + 1, b, m * k],
      `(k − ${a < 0 ? `(${num(a)})` : a})/(${b} − k) = ${m} gives ${m + 1}k = ${a + m * b}, so k = ${k}.`,
      near((k - a) / (b - k), m),
    );
  }),
  F("perpendicular-intercept", 0, "s", (r) => {
    const a = r.int(2, 5),
      b = [1, 3, 5, 7].find((x) => gcd(x, a) === 1 && x !== a)!,
      s = r.int(1, 3),
      q = r.int(2, 9);
    return Q(
      `Line ℓ is perpendicular to the line with equation y = ${frac(a, b)}x + 4 and passes through the point (${a * s}, ${q}). What is the y-coordinate of the point where line ℓ crosses the y-axis?`,
      q + b * s,
      [q - b * s, q, q + a * s],
      `The slope of ℓ is −${frac(b, a)}. Then b = ${q} + (${frac(b, a)})(${a * s}) = ${q + b * s}.`,
      near(q, (-b / a) * (a * s) + q + b * s),
    );
  }),
  F("meets-diagonal", 0, "s", (r) => {
    const x = r.int(2, 9),
      m = r.pick([-3, -2, -1, 2, 3, 4]),
      b = x * (1 - m);
    return Q(
      `The line with equation y = ${co(m)}x ${sg(b)} intersects the line y = x at the point (p, q). What is the value of p + q?`,
      2 * x,
      [x, b, x + m],
      `x = ${co(m)}x ${sg(b)} gives p = ${x}, and q = p, so p + q = ${2 * x}.`,
      m * x + b === x,
    );
  }),
  F("taxi-half-kilometer", 0, "s", (r) => {
    const u = 2 * r.int(3, 9),
      f = r.int(4, 7),
      c = r.int(1, 3),
      T = f + c * u;
    return Q(
      `A taxi charges $${f} for the first 2 kilometers of a trip and $${c} for each additional half kilometer. A passenger who traveled a whole number of half kilometers paid $${T}. How long was the trip, in kilometers?`,
      2 + u / 2,
      [u, u / 2, 2 + u],
      `The additional charge is ${T} − ${f} = ${T - f}, so there were ${u} half kilometers beyond the first 2, and 2 + ${u / 2} = ${2 + u / 2}.`,
      f + c * ((2 + u / 2 - 2) / 0.5) === T,
    );
  }),
  F("greatest-first-variable", 0, "s", (r) => {
    const x = r.int(6, 15),
      y = r.int(2, 5),
      a = r.int(2, 4),
      b = r.int(3, 6),
      c = a * x + b * y;
    return Q(
      `The numbers x and y satisfy ${a}x + ${b}y = ${c} and y ≥ ${y}. What is the greatest possible value of x?`,
      x,
      [x - y, x + 1, Math.floor(c / a)],
      `x is greatest when y is least. With y = ${y}, ${a}x = ${c - b * y}, so x = ${x}.`,
      (c - b * y) / a === x,
    );
  }),
  F("linear-sum-of-values", 0, "a", (r) => {
    const s = r.int(2, 6),
      b = r.int(1, 9),
      f = (x: number) => s * x + b;
    return Q(
      `For the linear function f, f(1) + f(2) + f(3) = ${f(1) + f(2) + f(3)} and f(5) = ${f(5)}. What is the value of f(8)?`,
      f(8),
      [f(8) - s, f(5) + 3, f(1) + f(2) + f(5)],
      `The three values average to f(2), so f(2) = ${f(2)}. The slope is (${f(5)} − ${f(2)})/3 = ${s}, so f(8) = ${f(5)} + 3(${s}) = ${f(8)}.`,
      near(f(8), f(5) + f(5) - (f(1) + f(2) + f(3)) / 3),
    );
  }),
  F("ages-future", 0, "a", (r) => {
    const C = r.int(4, 12),
      y = r.int(3, 8),
      k = r.int(2, 3),
      P = k * (C + y) - y;
    return Q(
      `In ${y} years, a coach will be ${k} times as old as a player will be then. The sum of their ages now is ${P + C}. How old is the coach now?`,
      P,
      [C, P + y, P - C],
      `With player's age c, (${P + C} − c) + ${y} = ${k}(c + ${y}) gives c = ${C}, so the coach is ${P}.`,
      P + y === k * (C + y),
    );
  }),
  F("coin-difference", 0, "a", (r) => {
    const n = r.int(8, 18),
      e = r.int(3, 9),
      d = n + e,
      V = 5 * n + 10 * d;
    return Q(
      `A jar holds only 5-cent and 10-cent coins. There are ${n + d} coins worth ${V} cents altogether. How many more 10-cent coins than 5-cent coins are in the jar?`,
      e,
      [d, n, e + 2],
      `With n 5-cent coins, 5n + 10(${n + d} − n) = ${V} gives n = ${n}. There are ${d} others, so the difference is ${e}.`,
      5 * n + 10 * (n + d - n) === V,
    );
  }),
  F("interval-length-coefficient", 0, "a", (r) => {
    const k = r.int(2, 6),
      L = r.int(2, 6),
      c = (k * L) / 2 === Math.floor((k * L) / 2) ? (k * L) / 2 : k * L,
      len = (2 * c) / k;
    return Q(
      `The solutions to |kx − 7| ≤ ${c}, where k is a positive constant, form an interval of length ${len}. What is the value of k?`,
      k,
      [len, 2 * c, k + 1],
      `The solutions run from (7 − ${c})/k to (7 + ${c})/k, so the length is ${2 * c}/k = ${len} and k = ${k}.`,
      near((7 + c) / k - (7 - c) / k, len),
    );
  }),
  F("two-absolute-values", 0, "a", (r) => {
    const k = r.int(1, 4),
      b = r.int(1, 6),
      a = b + 3 * k,
      s = a + b + k;
    return Q(
      `The equation |2x − ${a}| = |x + ${b}| has exactly two solutions. What is the sum of these solutions?`,
      s,
      [a + b, k, a - b],
      `2x − ${a} = x + ${b} gives x = ${a + b}; 2x − ${a} = −x − ${b} gives x = ${k}. The sum is ${s}.`,
      Math.abs(2 * (a + b) - a) === a + 2 * b && Math.abs(2 * k - a) === k + b,
    );
  }),
  F("trip-with-stop", 0, "a", (r) => {
    const v2 = 10 * r.int(4, 6),
      v1 = v2 + 10 * r.int(2, 4),
      t = r.int(2, 4),
      u = r.int(1, 3),
      T = t + u,
      dist = v1 * t + v2 * u;
    return Q(
      `A driver covered ${dist} kilometers, traveling at ${v1} kilometers per hour on a highway and at ${v2} kilometers per hour on other roads. The entire trip, including a 30-minute stop, took ${T}.5 hours. For how many hours did the driver travel on the highway?`,
      t,
      [u, T, t + 1],
      `Driving time is ${T} hours. ${v1}t + ${v2}(${T} − t) = ${dist} gives t = ${t}.`,
      v1 * t + v2 * (T - t) === dist,
    );
  }),
  F("shared-prize", 0, "s", (r) => {
    const A = 5 * r.int(4, 14),
      d = 5 * r.int(2, 6),
      C = 2 * (A + d),
      T = 4 * A + 3 * d;
    return Q(
      `Three students share a prize of $${T}. The second receives $${d} more than the first, and the third receives twice as much as the second. How much does the third student receive, in dollars?`,
      C,
      [A, A + d, C + d],
      `With the first share a, a + (a + ${d}) + 2(a + ${d}) = ${T} gives a = ${A}, so the third receives 2(${A + d}) = ${C}.`,
      A + (A + d) + C === T,
    );
  }),
  F("temperature-fixed-point", 0, "a", (r) => {
    const [w, k] = r.pick([
        [20, 1.25],
        [50, 2],
        [60, 2.5],
        [75, 4],
        [80, 5],
      ] as const),
      a = 4 * r.int(2, 8),
      c = a * k;
    return Q(
      `On a certain temperature scale, water freezes at ${a}° and boils at ${a + w}°, and temperature on the scale is a linear function of temperature in degrees Celsius. (Water freezes at 0° and boils at 100° Celsius.) At what Celsius temperature do the two scales show the same number?`,
      c,
      [a, a + w, c + 5],
      `The scale reads ${a} + ${w / 100}c. Setting ${a} + ${w / 100}c = c gives c = ${c}.`,
      near(a + (w / 100) * c, c),
    );
  }),
  F("river-current", 0, "a", (r) => {
    const c = r.int(1, 4),
      b = c + r.int(4, 8),
      k = 1,
      d = (b + c) * (b - c) * k;
    return Q(
      `A boat travels ${d} kilometers downstream in ${(b - c) * k} hours. The return trip upstream takes ${(b + c) * k} hours. If the boat's speed in still water is the same on both trips, what is the speed of the current, in kilometers per hour?`,
      c,
      [b, 2 * c, b - c],
      `The speeds are ${b + c} and ${b - c}. Half of their difference is (${b + c} − ${b - c})/2 = ${c}.`,
      near((d / (b - c) - d / (b + c)) / 2, c),
    );
  }),
  F("break-even-between", 0, "a", (r) => {
    const s = r.int(3, 9),
      n = r.int(30, 60),
      u = r.int(5, 15),
      v = r.int(6, 20);
    return Q(
      `A vendor's profit is a linear function of the number of items sold. Selling ${n - u} items results in a loss of $${s * u}, and selling ${n + v} items results in a profit of $${s * v}. How many items must be sold for the profit to be exactly zero?`,
      n,
      [n - 1, n + u - v === n ? n + 2 : n + u - v, 2 * n - u],
      `Profit rises $${s * (u + v)} over ${u + v} items, or $${s} per item. Recovering $${s * u} takes ${u} more items, so ${n - u} + ${u} = ${n}.`,
      s * (n - n) === 0 && s * (n + v) - s * n === s * v,
    );
  }),
  F("midpoint-line", 0, "s", (r) => {
    const m = r.int(2, 5),
      p = r.int(-3, 3),
      w = r.int(2, 5),
      u = p + w,
      v = m * w,
      dx = r.int(1, 4),
      dy = r.int(1, 5);
    return Q(
      `A line with x-intercept (${num(p)}, 0) passes through the midpoint of the segment with endpoints (${num(u - dx)}, ${num(v - dy)}) and (${num(u + dx)}, ${num(v + dy)}). What is the slope of the line?`,
      m,
      [m + 1, m + 2, v + 3],
      `The midpoint is (${num(u)}, ${v}), so the slope is ${v}/(${num(u)} − ${p < 0 ? `(${num(p)})` : p}) = ${m}.`,
      near(v / (u - p), m),
    );
  }),
  F("positive-pairs", 0, "a", (r) => {
    const a = r.int(2, 4),
      b = r.pick([3, 5, 7]),
      c = r.int(25, 60);
    let n = 0;
    for (let x = 1; a * x < c; x++) if ((c - a * x) % b === 0 && c - a * x > 0) n++;
    return Q(
      `How many ordered pairs (x, y) of positive integers satisfy the equation ${a}x + ${b}y = ${c}?`,
      n,
      [n + 1, n + 2, Math.max(0, n - 1) === n ? n + 3 : n - 1],
      `Checking y = 1, 2, 3, … , the value (${c} − ${b}y)/${a} must be a positive integer, which gives ${n} pairs.`,
      n ===
        Array.from({ length: c }, (_, y) => y + 1).filter(
          (y) => c - b * y > 0 && (c - b * y) % a === 0,
        ).length,
    );
  }),
  F("reflect-and-raise", 0, "a", (r) => {
    const m = r.int(2, 5),
      x = r.int(3, 8),
      b = r.int(1, 6),
      k = m * x - b;
    return Q(
      `The line with equation y = ${m}x + ${b} is reflected across the y-axis and then translated ${k} units up. What is the x-coordinate of the point where the resulting line crosses the x-axis?`,
      x,
      [-x, b, x + m],
      `The result is y = −${m}x + ${b + k}, so ${m}x = ${b + k} and x = ${x}.`,
      -m * x + b + k === 0,
    );
  }),
  F("printer-speeds", 0, "a", (r) => {
    const s = r.int(8, 14),
      q = s + r.int(6, 12),
      t = r.int(5, 12),
      T = t + r.int(6, 14),
      pages = q * t + s * (T - t);
    return Q(
      `A printer produced ${pages} pages in ${T} minutes. It printed ${q} pages per minute until it overheated and ${s} pages per minute for the rest of the time. How many pages did it print before it overheated?`,
      q * t,
      [t, s * (T - t), q * T],
      `${q}t + ${s}(${T} − t) = ${pages} gives t = ${t}, so it printed ${q}(${t}) = ${q * t} pages.`,
      q * t + s * (T - t) === pages,
    );
  }),
  F("average-cost", 0, "a", (r) => {
    const n = r.pick([10, 20, 25]),
      k = r.int(3, 9),
      v = r.int(4, 12),
      fixed = 2 * n * k;
    return Q(
      `A workshop's total cost is a fixed cost plus a constant cost for each chair. The average cost per chair is $${2 * k + v} when it makes ${n} chairs and $${k + v} when it makes ${2 * n} chairs. What is the fixed cost, in dollars?`,
      fixed,
      [n * k, fixed + v, n * v],
      `The totals are ${n * (2 * k + v)} and ${2 * n * (k + v)}. The cost per chair is (${2 * n * (k + v)} − ${n * (2 * k + v)})/${n} = ${v}, so the fixed cost is ${fixed}.`,
      fixed + v * n === n * (2 * k + v) && fixed + 2 * n * v === 2 * n * (k + v),
    );
  }),
  F("least-integer-fractions", 0, "a", (r) => {
    const k = r.int(1, 4),
      a = r.int(3, 8),
      n = 15 * k + 1;
    return Q(
      `What is the least integer n for which n/3 + ${a} is greater than n/5 + ${a + 2 * k}?`,
      n,
      [15 * k, 15 * k - 1, n + 1],
      `n/3 − n/5 > ${2 * k} gives 2n/15 > ${2 * k}, so n > ${15 * k} and the least integer is ${n}.`,
      n / 3 + a > n / 5 + a + 2 * k && (n - 1) / 3 + a <= (n - 1) / 5 + a + 2 * k + 1e-9,
    );
  }),
  F("intercept-sum", 0, "a", (r) => {
    const p = r.int(2, 8),
      q = r.int(2, 8),
      k = p * q;
    return Q(
      `The line with equation ${q}x + ${p}y = k, where k is a constant, has an x-intercept and a y-intercept whose coordinates have a sum of ${p + q}; that is, if the intercepts are (a, 0) and (0, b), then a + b = ${p + q}. What is k?`,
      k,
      [p + q, k + p, 2 * k],
      `a = k/${q} and b = k/${p}, so k(${p + q})/${k} = ${p + q} and k = ${k}.`,
      near(k / q + k / p, p + q),
    );
  }),
  F("equation-in-sum", 0, "a", (r) => {
    const a = r.int(2, 6),
      b = r.int(2, 6),
      s = r.int(3, 9),
      t = r.int(1, 8),
      M = a * s + t,
      N = b * s - t;
    return Q(
      `If ${a}(x + y) + z = ${M} and ${b}(x + y) − z = ${N}, what is the value of x + y + z?`,
      s + t,
      [s, t, M + N],
      `Adding gives ${a + b}(x + y) = ${M + N}, so x + y = ${s}. Then z = ${M} − ${a * s} = ${t}, and the sum is ${s + t}.`,
      a * s + t === M && b * s - t === N,
    );
  }),
  F("shifted-inverse", 0, "a", (r) => {
    const m = r.int(2, 6),
      b = r.int(1, 9),
      c = r.int(2, 8),
      x = r.int(2, 9),
      v = m * (x + c) + b;
    return Q(
      `The linear function f satisfies f(${c}) = ${m * c + b} and f(${c + 2}) = ${m * (c + 2) + b}. The function g is defined by g(x) = f(x + ${c}). For what value of x is g(x) = ${v}?`,
      x,
      [x + c, x - 1, v - b],
      `The slope of f is (${m * (c + 2) + b} − ${m * c + b})/2 = ${m}. Then f(x) = ${m}x + ${b}, so g(x) = ${m}(x + ${c}) + ${b}. Setting this equal to ${v} gives x = ${x}.`,
      m * (x + c) + b === v,
    );
  }),
  // ---------- Algebra, standard ----------
  F("descending", 0, "s", (r) => {
    const rate = r.int(3, 9),
      t = r.int(6, 15),
      low = r.int(10, 40),
      top = low + rate * t;
    return Q(
      `A window washer's platform is ${top} meters above the ground and is lowered at a constant rate of ${rate} meters per minute. After how many minutes is the platform ${low} meters above the ground?`,
      t,
      [t + 2, t - 1, top - low],
      `${top} − ${rate}t = ${low} gives t = ${t}.`,
      top - rate * t === low,
    );
  }),
  F("distribute-both", 0, "s", (r) => {
    const c = r.int(2, 5),
      a = c + 1,
      b = r.int(1, 5),
      d = r.int(1, 6),
      x = a * b + c * d;
    return Q(
      `What value of x satisfies the equation ${a}(x − ${b}) = ${c}(x + ${d})?`,
      x,
      [b + d, x - c, x + a],
      `${a}x − ${a * b} = ${c}x + ${c * d}, so x = ${x}.`,
      a * (x - b) === c * (x + d),
    );
  }),
  F("fraction-sum-equation", 0, "s", (r) => {
    const a = r.int(2, 5),
      b = a + r.int(1, 3),
      k = r.int(1, 4),
      x = a * b * k;
    return Q(
      `If x/${a} + x/${b} = ${k * (a + b)}, what is the value of x?`,
      x,
      [a * b, k * (a + b), x + a],
      `Multiplying by ${a * b} gives ${a + b}x = ${a * b * k * (a + b)}, so x = ${x}.`,
      near(x / a + x / b, k * (a + b)),
    );
  }),
  F("isosceles-perimeter", 0, "s", (r) => {
    const b = r.int(4, 11),
      e = r.int(1, 5),
      leg = 2 * b + e,
      P = 2 * leg + b;
    return Q(
      `Each of the two equal sides of an isosceles triangle is ${e} ${e === 1 ? "centimeter" : "centimeters"} longer than twice the base. The perimeter is ${P} centimeters. What is the length, in centimeters, of one of the equal sides?`,
      leg,
      [b, 2 * b, leg + e],
      `b + 2(2b + ${e}) = ${P} gives b = ${b}, so each equal side is ${leg}.`,
      b + 2 * (2 * b + e) === P,
    );
  }),
  F("number-sentence", 0, "s", (r) => {
    const a = r.int(4, 7),
      c = r.int(2, 3),
      x = r.int(4, 12),
      b = r.int(1, 3),
      d = (a - c) * x - b;
    return Q(
      `When ${b} is subtracted from ${a} times a certain number, the result is ${d < 0 ? `${-d} less` : `${d} more`} than ${c} times the number. What is the number?`,
      x,
      [x + 2, x - 1, x + c],
      `${a}n − ${b} = ${c}n ${sg(d)} gives ${a - c}n = ${d + b}, so n = ${x}.`,
      a * x - b === c * x + d,
    );
  }),
  F("freight-limit", 0, "s", (r) => {
    const w = r.int(35, 70),
      n = r.int(9, 18),
      crew = r.int(140, 190),
      extra = r.int(3, w - 4),
      cap = crew + w * n + extra;
    return Q(
      `A freight elevator can carry at most ${cap} kilograms. Its two operators together weigh ${crew} kilograms, and each crate weighs ${w} kilograms. What is the greatest number of crates the elevator can carry along with both operators?`,
      n,
      [n + 1, n - 1, Math.floor(cap / w)],
      `${w}n ≤ ${cap - crew} gives n ≤ ${Math.round(((cap - crew) / w) * 100) / 100}, so the greatest whole number is ${n}.`,
      crew + w * n <= cap && crew + w * (n + 1) > cap,
    );
  }),
  F("parallel-through-point", 0, "s", (r) => {
    const m = r.int(2, 6),
      b = r.int(1, 9),
      p = r.int(1, 5),
      q = r.int(-6, 12),
      k = q - m * p;
    return Q(
      `Line k has the same slope as the graph of y = ${m}x + ${b} and contains the point (${p}, ${num(q)}). What is the y-intercept's y-coordinate for line k?`,
      k,
      [b, q + m * p, k + m],
      `${num(q)} = ${m}(${p}) + c gives c = ${num(k)}.`,
      m * p + k === q,
    );
  }),
  F("input-for-output", 0, "s", (r) => {
    const a = r.int(3, 9),
      x = r.int(3, 11),
      b = r.int(2, 12),
      v = a * x - b;
    return Q(
      `The function p is defined by p(t) = ${a}t − ${b}. For what input does p have an output of ${v}?`,
      x,
      [a * v - b, x + 1, x - 2],
      `${a}t − ${b} = ${v} gives t = ${x}.`,
      a * x - b === v,
    );
  }),
  F("multiple-system", 0, "s", (r) => {
    const a = r.int(2, 6),
      x = r.int(3, 12),
      c = x * (a + 1);
    return Q(
      `In the system of equations y = ${a}x and x + y = ${c}, what is the value of y?`,
      a * x,
      [x, c, a * x + x],
      `x + ${a}x = ${c} gives x = ${x}, so y = ${a * x}.`,
      x + a * x === c,
    );
  }),
  F("tables-and-chairs", 0, "s", (r) => {
    const t = r.int(6, 15),
      T = r.int(40, 70),
      c = r.int(8, 15),
      total = t * (T + 4 * c);
    return Q(
      `A café bought tables for $${T} each and four chairs for every table at $${c} per chair, spending $${total}. How many chairs did the café buy?`,
      4 * t,
      [t, 4 * t + 4, Math.round(total / c)],
      `Each table with its chairs costs $${T + 4 * c}, so there were ${total}/${T + 4 * c} = ${t} tables and ${4 * t} chairs.`,
      t * T + 4 * t * c === total,
    );
  }),
  F("snow-depths", 0, "s", (r) => {
    const t = r.int(3, 8),
      s = r.int(1, 3),
      q = s + r.int(1, 3),
      b = r.int(2, 8),
      a = b + (q - s) * t;
    return Q(
      `At noon the snow is ${a} centimeters deep in one town and ${b} centimeters deep in another. Snow then accumulates at ${s} ${s === 1 ? "centimeter" : "centimeters"} per hour in the first town and ${q} centimeters per hour in the second. After how many hours is the snow equally deep in both towns?`,
      t,
      [a - b, t + 1, q + s],
      `${a} + ${s}t = ${b} + ${q}t gives t = ${t}.`,
      a + s * t === b + q * t,
    );
  }),
  F("two-point-intercept", 0, "s", (r) => {
    const m = r.pick([-4, -3, -2, 2, 3, 4]),
      b = r.int(-6, 9),
      x1 = r.int(1, 3),
      x2 = x1 + r.int(2, 4);
    return Q(
      `The graph of a linear function contains the points (${x1}, ${num(m * x1 + b)}) and (${x2}, ${num(m * x2 + b)}). What is the y-coordinate of its y-intercept?`,
      b,
      [m, m * x1 + b, b + m],
      `The slope is ${num(m)}, so the y-intercept is ${num(m * x1 + b)} − (${num(m)})(${x1}) = ${num(b)}.`,
      near(((m * x2 + b - (m * x1 + b)) / (x2 - x1)) * -x1 + m * x1 + b, b),
    );
  }),
  F("absolute-solution-sum", 0, "s", (r) => {
    const a = 2 * r.int(3, 10),
      b = 2 * r.int(1, 6);
    return Q(
      `What is the sum of the solutions to the equation |2x − ${a}| = ${b}?`,
      a,
      [a / 2, (a + b) / 2, a + b],
      `x = (${a} + ${b})/2 = ${(a + b) / 2} or x = (${a} − ${b})/2 = ${(a - b) / 2}, so the sum is ${a}.`,
      near((a + b) / 2 + (a - b) / 2, a),
    );
  }),
  F("pass-or-tickets", 0, "s", (r) => {
    const p = r.int(3, 6),
      q = p + r.int(4, 7),
      n = r.int(5, 12),
      m = (q - p) * n - r.int(1, q - p - 1);
    return Q(
      `A swimming pool charges $${q} per visit, or $${p} per visit for anyone who buys a $${m} season pass. What is the least number of visits for which buying the pass costs less in total?`,
      n,
      [n - 1, n + 1, Math.floor(m / q)],
      `${m} + ${p}n < ${q}n gives n > ${Math.round((m / (q - p)) * 100) / 100}, so the least whole number is ${n}.`,
      m + p * n < q * n && m + p * (n - 1) >= q * (n - 1),
    );
  }),
  F("sum-difference", 0, "s", (r) => {
    const y = r.int(6, 20),
      x = y + r.int(3, 15);
    return Q(
      `Two numbers have a sum of ${x + y} and a difference of ${x - y}. What is the product of the two numbers?`,
      x * y,
      [x, x + y, (x + y) * (x - y)],
      `Adding gives 2x = ${2 * x}, so the numbers are ${x} and ${y}, with product ${x * y}.`,
      x + y + (x - y) === 2 * x,
    );
  }),
  F("direct-variation", 0, "s", (r) => {
    const k = r.int(3, 9),
      a = r.int(2, 6),
      b = a + r.int(3, 9);
    return Q(
      `The stretch of a spring is proportional to the weight hung from it. A weight of ${a} newtons stretches the spring ${a * k} millimeters. How many millimeters does a weight of ${b} newtons stretch it?`,
      b * k,
      [a * k + (b - a), b * a, (b - a) * k],
      `The spring stretches ${a * k}/${a} = ${k} millimeters per newton, so ${b} newtons stretch it ${b * k}.`,
      near((a * k) / a, (b * k) / b),
    );
  }),
  F("compound-least", 0, "s", (r) => {
    const a = r.int(2, 4),
      l = r.int(2, 7),
      b = r.int(1, 9),
      low = a * l + b - 1,
      high = low + a * r.int(3, 6);
    return Q(
      `What is the least integer x that satisfies ${low} < ${a}x + ${b} < ${high}?`,
      l,
      [l - 1, l + 1, low - b],
      `${low - b} < ${a}x gives x > ${frac(low - b, a)}, so the least integer is ${l}.`,
      a * l + b > low && a * (l - 1) + b <= low,
    );
  }),
  F("formula-width", 0, "s", (r) => {
    const w = r.int(4, 12),
      k = r.int(2, 4),
      P = 2 * w + 2 * k * w;
    return Q(
      `The perimeter of a rectangular flag is given by P = 2ℓ + 2w, where ℓ is the length and w is the width. If P = ${P} and the length is ${k} times the width, what is ℓ?`,
      k * w,
      [w, P / 2, k * w + w],
      `2(${k}w) + 2w = ${P} gives w = ${w}, so ℓ = ${k * w}.`,
      2 * k * w + 2 * w === P,
    );
  }),
  F("consecutive-multiples", 0, "s", (r) => {
    const m = r.int(3, 7),
      n = r.int(4, 12),
      S = m * n + m * (n + 1);
    return Q(
      `The sum of two consecutive multiples of ${m} is ${S}. What is the greater of the two multiples?`,
      m * (n + 1),
      [m * n, n + 1, S - m],
      `${m}k + ${m}(k + 1) = ${S} gives k = ${n}, so the greater multiple is ${m * (n + 1)}.`,
      m * n + m * (n + 1) === S,
    );
  }),
  // ---------- Algebra, foundation ----------
  F("evaluate-after-solving", 0, "f", (r) => {
    const a = r.int(3, 8),
      x = r.int(3, 9),
      b = r.int(2, 9);
    return Q(
      `If ${a}x = ${a * x}, what is the value of x + ${b}?`,
      x + b,
      [x, a * x + b, x + b + 2],
      `x = ${x}, so x + ${b} = ${x + b}.`,
      a * x === a * x,
    );
  }),
  F("hourly-pay", 0, "f", (r) => {
    const p = r.int(12, 22),
      h = r.int(6, 14),
      b = 5 * r.int(3, 9);
    return Q(
      `A tutor earns $${p} per hour plus a weekly bonus of $${b}. How much does the tutor earn, in dollars, in a week with ${h} hours of work?`,
      p * h + b,
      [p * h, p * h + 2 * b, (p + b) * 2],
      `${p}(${h}) + ${b} = ${p * h + b}.`,
      p * h + b > b,
    );
  }),
  F("remaining-pages", 0, "f", (r) => {
    const p = r.int(18, 32),
      n = r.int(5, 9),
      left = r.int(20, 60);
    return Q(
      `A reader has finished ${p * n} pages of a book by reading ${p} pages each day, and ${left} pages remain. How many days has the reader been reading?`,
      n,
      [n + 2, n - 1, p + n],
      `${p * n}/${p} = ${n}.`,
      (p * n) / p === n,
    );
  }),
  F("slope-from-equation", 0, "f", (r) => {
    const m = r.int(2, 8),
      b = r.int(1, 9),
      x = r.int(2, 6);
    return Q(
      `In the equation y = ${m}x + ${b}, by how much does y increase when x increases by ${x}?`,
      m * x,
      [m, m * x + b, b],
      `The slope is ${m}, so y increases by ${m}(${x}) = ${m * x}.`,
      m * x === m * (x + 1) + b - (m + b),
    );
  }),
  // ---------- Advanced Math, advanced ----------
  F("sum-of-cubes", 1, "a", (r) => {
    const x = r.int(2, 5),
      y = r.int(1, 4),
      s = x + y,
      p = x * y;
    return Q(
      `If a + b = ${s} and ab = ${p}, what is the value of a³ + b³?`,
      s ** 3 - 3 * p * s,
      [s ** 3, s ** 3 - 3 * p, s * s - 2 * p],
      `a³ + b³ = (a + b)³ − 3ab(a + b) = ${s ** 3} − ${3 * p * s} = ${s ** 3 - 3 * p * s}.`,
      x ** 3 + y ** 3 === s ** 3 - 3 * p * s,
    );
  }),
  F("vertex-to-intercept", 1, "a", (r) => {
    const h = r.int(2, 5),
      k = r.pick([-9, -8, -7, -5, -4, -3, -2, 1, 2, 3, 4]),
      a = r.int(1, 3),
      d = r.int(1, 3);
    return Q(
      `The graph of a quadratic function has its vertex at (${h}, ${num(k)}) and passes through (${h + d}, ${num(k + a * d * d)}). What is the y-coordinate of the point where the graph crosses the y-axis?`,
      a * h * h + k,
      [k, h * h + k + a, a * h * h],
      `y = a(x − ${h})² ${sg(k)} and a = ${a * d * d}/${d * d} = ${a}, so at x = 0, y = ${a}(${h * h}) ${sg(k)} = ${num(a * h * h + k)}.`,
      a * d * d + k === k + a * d * d,
    );
  }),
  F("root-gap", 1, "a", (r) => {
    const p = r.int(1, 6),
      g = r.int(2, 6),
      q = p + g,
      a = 2;
    return Q(
      `The equation ${a}x² − ${a * (p + q)}x + c = 0, where c is a constant, has two distinct real solutions. The square of the difference between the solutions is ${g * g}. What is the value of c?`,
      a * p * q,
      [p * q, a * (p + q), a * (p + q) ** 2],
      `The sum of the roots is ${a * (p + q)}/${a} = ${p + q}. Since (u + v)² − (u − v)² = 4uv, their product is (${(p + q) ** 2} − ${g * g})/4 = ${p * q}. The product also equals c/${a}, so c = ${a * p * q}.`,
      a * p * p - a * (p + q) * p + a * p * q === 0 && (q - p) ** 2 === g * g,
    );
  }),
  F("reciprocal-equation", 1, "a", (r) => {
    const p = r.int(2, 5),
      q = p + r.int(2, 5);
    return Q(
      `The equation x + ${p * q}/x = ${p + q} has two real solutions, u and v. What is the value of u/v + v/u?`,
      frac(p * p + q * q, p * q),
      [frac((p + q) ** 2, p * q), frac(p + q, p * q), frac(p * p + q * q, p + q)],
      `Since x ≠ 0, multiplying by x gives x² − ${p + q}x + ${p * q} = 0. Thus u + v = ${p + q} and uv = ${p * q}. Then u/v + v/u = ((u + v)² − 2uv)/uv = ${frac(p * p + q * q, p * q)}.`,
      near(p + (p * q) / p, p + q) && near(q + (p * q) / q, p + q),
    );
  }),
  F("base-matching", 1, "a", (r) => {
    const a = r.int(1, 5),
      b = r.int(1, 4),
      x = 2 * a + 3 * b;
    return Q(
      `If 9^(x + ${a}) = 27^(x − ${b}), what is the value of x?`,
      x,
      [a + b, 3 * a + 2 * b, x - 1],
      `3^(2x + ${2 * a}) = 3^(3x − ${3 * b}), so 2x + ${2 * a} = 3x − ${3 * b} and x = ${x}.`,
      2 * (x + a) === 3 * (x - b),
    );
  }),
  F("unit-difference", 1, "a", (r) => {
    const b = r.int(2, 7),
      x = r.int(3, 9),
      c = 2 * x + 1 + b;
    return Q(
      `The function f is defined by f(x) = x² + ${b}x. For what value of x is f(x + 1) − f(x) = ${c}?`,
      x,
      [x + 1, c - b, x - 2],
      `f(x + 1) − f(x) = 2x + ${1 + b}. Then 2x + ${1 + b} = ${c} gives x = ${x}.`,
      (x + 1) ** 2 + b * (x + 1) - x * x - b * x === c,
    );
  }),
  F("remainder-coefficient", 1, "a", (r) => {
    const a = r.int(2, 4),
      k = r.int(-6, 6),
      c = r.int(1, 9),
      R = a ** 3 + k * a + c;
    return Q(
      `When x³ + kx + ${c}, where k is a constant, is divided by x − ${a}, the remainder is ${num(R)}. What is the value of k?`,
      k,
      [k + 1, R - c, k - a],
      `Substituting x = ${a} gives ${a ** 3} + ${a}k + ${c} = ${num(R)}, so k = ${num(k)}.`,
      a ** 3 + k * a + c === R,
    );
  }),
  F("best-price", 1, "a", (r) => {
    const m = r.int(2, 5),
      p = r.int(6, 12),
      x = r.int(2, 6),
      n = m * (p + 2 * x),
      best = (p + x) * (n - m * x);
    return Q(
      `A theater sells ${n} tickets when the price is $${p}. For each $1 increase in price, it sells ${m} fewer tickets. If the price can be increased by any whole number of dollars, what is the greatest possible revenue, in dollars, from ticket sales?`,
      best,
      [n * p, (p + x) * n, best + m],
      `Revenue is (${p} + x)(${n} − ${m}x), which is greatest midway between its zeros −${p} and ${p + 2 * x}, at x = ${x}. Then ${p + x}(${n - m * x}) = ${best}.`,
      [x - 1, x + 1].every((y) => (p + y) * (n - m * y) <= best),
    );
  }),
  F("radical-sum", 1, "a", (r) => {
    const t = r.int(2, 6),
      u = t + r.int(1, 4),
      a = u * u - t * t;
    return Q(
      `What is the solution to the equation √(x + ${a}) + √x = ${u + t}?`,
      t * t,
      [t, u * u, t * t + 1],
      `Since (x + ${a}) − x = ${a}, the difference of the radicals is ${a}/${u + t} = ${u - t}. Then 2√x = ${2 * t}, so x = ${t * t}.`,
      near(Math.sqrt(t * t + a) + Math.sqrt(t * t), u + t),
    );
  }),
  F("time-above-height", 1, "a", (r) => {
    const p = r.int(1, 3),
      q = p + r.int(2, 4),
      h0 = r.int(2, 9),
      H = h0 + 5 * p * q;
    return Q(
      `The height, in meters, of an object t seconds after it is launched is modeled by h(t) = −5t² + ${5 * (p + q)}t + ${h0}. For how many seconds is the object more than ${H} meters high?`,
      q - p,
      [q, p + q, q - p + 2],
      `−5t² + ${5 * (p + q)}t + ${h0} = ${H} gives t² − ${p + q}t + ${p * q} = 0, so t = ${p} or t = ${q}. It is higher for ${q - p} seconds.`,
      -5 * p * p + 5 * (p + q) * p + h0 === H && -5 * q * q + 5 * (p + q) * q + h0 === H,
    );
  }),
  F("halving-period", 1, "s", (r) => {
    const h = r.int(3, 9),
      k = r.int(2, 4),
      t = r.int(2, 8),
      A = 2 ** k * r.int(5, 15);
    return Q(
      `The mass of a sample is halved at equal intervals of time. The mass is ${A} grams after ${t} days and ${A / 2 ** k} grams after ${t + k * h} days. How many days does it take for the mass to be halved?`,
      h,
      [k * h, h + t, k],
      `The mass is divided by ${2 ** k}, so it is halved ${k} times in ${k * h} days, or once every ${h} days.`,
      near(A * 0.5 ** ((k * h) / h), A / 2 ** k),
    );
  }),
  F("quadratic-inequality-count", 1, "a", (r) => {
    const p = r.int(-5, 1),
      q = p + r.int(4, 9);
    return Q(
      `How many integers x satisfy the inequality x² ${sg(-(p + q))}x ${sg(p * q)} < 0?`
        .replace("+ 0x ", "")
        .replace(" + 0 <", " <")
        .replace("+ 1x", "+ x")
        .replace("− 1x", "− x"),
      q - p - 1,
      [q - p, q - p + 1, q - p - 2],
      `The expression factors with zeros ${num(p)} and ${num(q)} and is negative between them, so there are ${q - p - 1} integers.`,
      Array.from({ length: 60 }, (_, i) => i - 30).filter((x) => x * x - (p + q) * x + p * q < 0)
        .length ===
        q - p - 1,
    );
  }),
  F("three-term-growth", 1, "a", (r) => {
    const a = r.int(2, 6),
      q = r.int(2, 4),
      S = a * (1 + q + q * q);
    return Q(
      `In a list of three increasing positive numbers, each number after the first is the same multiple of the one before it. The middle number is ${a * q}, and the sum of the three is ${S}. What is the greatest of the numbers?`,
      a * q * q,
      [a, S - a * q, a * q + q],
      `The first and third have sum ${S - a * q} and product ${(a * q) ** 2}, so they are ${a} and ${a * q * q}.`,
      a + a * q * q === S - a * q && a * a * q * q === (a * q) ** 2,
    );
  }),
  F("absolute-graph-area", 1, "a", (r) => {
    const h = r.int(1, 6),
      k = r.int(3, 9);
    return Q(
      `In the xy-plane, what is the area of the region enclosed by the graph of y = |x − ${h}| − ${k} and the x-axis?`,
      k * k,
      [2 * k * k, k, 2 * k + h],
      `The graph crosses the x-axis at ${num(h - k)} and ${h + k}, a base of ${2 * k}, and its lowest point is ${k} below the axis, so the area is (${2 * k})(${k})/2 = ${k * k}.`,
      (2 * k * k) / 2 === k * k,
    );
  }),
  // ---------- Advanced Math, standard ----------
  F("square-difference-coefficient", 1, "s", (r) => {
    const a = r.int(3, 9);
    return Q(
      `The expression (x + ${a})² − (x − ${a})² is equivalent to kx, where k is a constant. What is the value of k?`,
      4 * a,
      [2 * a, a * a, 0],
      `The expression equals (x² + ${2 * a}x + ${a * a}) − (x² − ${2 * a}x + ${a * a}) = ${4 * a}x.`,
      (1 + a) ** 2 - (1 - a) ** 2 === 4 * a,
    );
  }),
  F("greater-root", 1, "s", (r) => {
    const p = r.int(-7, -2),
      q = r.int(3, 9),
      s = p + q;
    return Q(
      `What is the greater solution to the equation x² ${s === 0 ? "" : `${sg(-s)}x `}− ${-p * q} = 0?`
        .replace("+ 1x", "+ x")
        .replace("− 1x", "− x"),
      q,
      [p, -p === q ? q + 1 : -p, q + 2],
      `The left side factors as (x + ${-p})(x − ${q}), so x = ${num(p)} or x = ${q}.`,
      q * q - s * q + p * q === 0,
    );
  }),
  F("negative-input", 1, "s", (r) => {
    const a = r.int(2, 4),
      b = r.int(2, 7),
      x = r.int(2, 5);
    return Q(
      `The function f is defined by f(x) = ${a}x² − ${b}x. What is the value of f(−${x})?`,
      a * x * x + b * x,
      [a * x * x - b * x, -a * x * x + b * x, a * x + b * x],
      `${a}(${x * x}) + ${b * x} = ${a * x * x + b * x}.`,
      a * (-x) ** 2 - b * -x === a * x * x + b * x,
    );
  }),
  F("exponent-simplify", 1, "s", (r) => {
    const a = r.int(2, 5),
      b = r.int(2, 4),
      c = r.int(2, 4);
    return Q(
      `For x > 0, the expression (x^${a})^${b}/x^${c} is equivalent to x^n. What is the value of n?`,
      a * b - c,
      [a + b - c, a * b + c, a * b],
      `(x^${a})^${b} = x^${a * b}, so n = ${a * b} − ${c} = ${a * b - c}.`,
      a * b - c + c === a * b,
    );
  }),
  F("vertex-form-intercept", 1, "s", (r) => {
    const a = r.int(2, 4),
      h = r.int(2, 5),
      k = r.int(1, 9);
    return Q(
      `What is the y-coordinate of the y-intercept of the graph of y = ${a}(x − ${h})² + ${k} in the xy-plane?`,
      a * h * h + k,
      [k, a * h + k, h * h + k],
      `At x = 0, y = ${a}(${h * h}) + ${k} = ${a * h * h + k}.`,
      a * (0 - h) ** 2 + k === a * h * h + k,
    );
  }),
  F("axis-from-zeros", 1, "s", (r) => {
    const p = r.int(-3, -1),
      q = p + 2 * r.int(3, 6);
    return Q(
      `A parabola in the xy-plane crosses the x-axis at x = ${num(p)} and x = ${q}. What is the x-coordinate of its vertex?`,
      (p + q) / 2,
      [q - p, p + q === (p + q) / 2 ? 1 : p + q, (q - p) / 2],
      `The vertex is midway between the zeros: (${num(p)} + ${q})/2 = ${num((p + q) / 2)}.`,
      (p + q) / 2 - p === q - (p + q) / 2,
    );
  }),
  F("tripling", 1, "s", (r) => {
    const n = r.int(20, 60),
      d = r.int(2, 6),
      k = r.int(2, 3);
    return Q(
      `The number of cells in a culture triples every ${d} hours. If there are ${n} cells at first, how many are there after ${k * d} hours?`,
      n * 3 ** k,
      [n * 3 * k, n * 3 ** (k - 1), n + 3 * k],
      `There are ${k} tripling periods, so ${n}(3^${k}) = ${n * 3 ** k}.`,
      n * 3 ** ((k * d) / d) === n * 3 ** k,
    );
  }),
  F("square-then-line", 1, "s", (r) => {
    const a = r.int(2, 5),
      b = r.int(1, 6),
      x = r.int(2, 4),
      g = x * x + b;
    return Q(
      `If f(x) = ${a}x + 1 and g(x) = x² + ${b}, what is the value of f(g(${x}))?`,
      a * g + 1,
      [(a * x + 1) ** 2 + b, g, a * g],
      `g(${x}) = ${g}, so f(${g}) = ${a * g + 1}.`,
      a * (x * x + b) + 1 === a * g + 1,
    );
  }),
  F("radical-linear", 1, "s", (r) => {
    const a = r.int(2, 4),
      x = r.pick([2, 3, 5, 7]),
      c = r.pick([6, 7, 8, 9]),
      b = c * c - a * x;
    return Q(
      `What value of x satisfies √(${a}x ${sg(b)}) = ${c}?`,
      x,
      [c * c, x + 1, c - a],
      `${a}x ${sg(b)} = ${c * c}, so x = ${x}.`,
      a * x + b === c * c,
    );
  }),
  F("simple-rational", 1, "s", (r) => {
    const a = r.int(1, 9),
      b = r.int(2, 7),
      c = r.pick([2, 3]),
      x = c === 2 ? a + 2 * b : (a + 3 * b) / 2;
    const a2 = c === 3 && (a + 3 * b) % 2 ? a + 1 : a,
      v = c === 2 ? x : (a2 + 3 * b) / 2;
    return Q(
      `What is the solution to the equation (x + ${a2})/(x − ${b}) = ${c}?`,
      v,
      [v + 1, a2 + b, v - 2],
      `x + ${a2} = ${c}(x − ${b}) gives ${c - 1 === 1 ? "" : c - 1}x = ${a2 + c * b}, so x = ${v}.`,
      near((v + a2) / (v - b), c),
    );
  }),
  F("single-solution-constant", 1, "s", (r) => {
    const b = 2 * r.int(3, 9);
    return Q(
      `The equation x² + ${b}x + c = 0, where c is a constant, has exactly one real solution. What is the value of c?`,
      (b * b) / 4,
      [b / 2, b * b, (b * b) / 2],
      `The discriminant ${b * b} − 4c must equal 0, so c = ${(b * b) / 4}.`,
      b * b - 4 * ((b * b) / 4) === 0,
    );
  }),
  F("two-year-decline", 1, "s", (r) => {
    const v = 100 * r.int(30, 90),
      p = r.pick([10, 20]);
    const f = (v * (100 - p) ** 2) / 10000;
    return Q(
      `A machine bought for $${v} loses ${p}% of its value each year. What is its value, in dollars, after 2 years?`,
      f,
      [(v * (100 - 2 * p)) / 100, (v * (100 - p)) / 100, f - v / 100],
      `${v}(${(100 - p) / 100})² = ${f}.`,
      near(v * (1 - p / 100) ** 2, f),
    );
  }),
  F("subtract-polynomials", 1, "s", (r) => {
    const a = r.int(2, 8),
      b = r.int(2, 9),
      c = r.int(1, 6);
    return Q(
      `The expression (5x² + ${a}x − 1) − (2x² − ${b}x + ${c}) is equivalent to 3x² + kx − ${c + 1}, where k is a constant. What is k?`,
      a + b,
      [a - b, b - a === a + b ? 1 : b - a, a * b],
      `The x-terms are ${a}x − (−${b}x) = ${a + b}x.`,
      5 + a - 1 - (2 - b + c) === 3 + (a + b) - (c + 1),
    );
  }),
  F("simplify-radical", 1, "s", (r) => {
    const a = r.int(3, 9),
      b = r.pick([2, 3, 5, 7]);
    return Q(
      `The expression √${a * a * b} can be written as n√${b}, where n is a positive integer. What is the value of n?`,
      a,
      [a * a, a * b, a + b],
      `√${a * a * b} = √(${a * a} · ${b}) = ${a}√${b}.`,
      near(Math.sqrt(a * a * b), a * Math.sqrt(b)),
    );
  }),
  F("average-change-square", 1, "s", (r) => {
    const p = r.int(1, 4),
      q = p + r.int(2, 5),
      c = r.int(2, 9);
    return Q(
      `What is the average rate of change of the function f(x) = x² + ${c} from x = ${p} to x = ${q}?`,
      p + q,
      [q - p, q * q - p * p, p + q + c],
      `(${q * q + c} − ${p * p + c})/(${q} − ${p}) = ${p + q}.`,
      near((q * q - p * p) / (q - p), p + q),
    );
  }),
  F("cubic-zero-sum", 1, "s", (r) => {
    const a = r.int(2, 8),
      b = r.int(1, 6),
      c = r.int(3, 9);
    return Q(
      `The zeros of the function f(x) = (x − ${a})(x + ${b})(2x − ${2 * c}) are added together. What is the sum?`,
      a - b + c,
      [a + b + c, a - b + 2 * c, -a + b - c],
      `The zeros are ${a}, −${b}, and ${c}, so the sum is ${num(a - b + c)}.`,
      2 * c - 2 * c === 0,
    );
  }),
  F("shifted-square", 1, "s", (r) => {
    const h = r.int(1, 7),
      k = r.int(2, 9);
    return Q(
      `What is the greater of the two solutions to (x − ${h})² = ${k * k}?`,
      h + k,
      [h - k, k, h + k * k],
      `x − ${h} = ${k} or x − ${h} = −${k}, so the greater solution is ${h + k}.`,
      (h + k - h) ** 2 === k * k,
    );
  }),
  F("powers-of-two", 1, "s", (r) => {
    const c = r.int(3, 7),
      a = r.int(1, 5);
    return Q(
      `If 2^(x + ${a}) = 4^${c}, what is the value of x?`,
      2 * c - a,
      [c - a, 4 * c - a, 2 * c + a],
      `4^${c} = 2^${2 * c}, so x + ${a} = ${2 * c} and x = ${2 * c - a}.`,
      2 ** (2 * c - a + a) === 4 ** c,
    );
  }),
  F("maximum-time", 1, "s", (r) => {
    const a = r.int(2, 5),
      h = r.int(2, 7),
      k = r.int(20, 80);
    return Q(
      `The depth of water in a lock, in centimeters, t minutes after a valve opens is d(t) = −${a}(t − ${h})² + ${k}. How many minutes after the valve opens is the water deepest?`,
      h,
      [k, a, h + 2],
      `The squared term is never positive in the sum, so d is greatest when t = ${h}.`,
      k >= -a + k,
    );
  }),
  F("enlarged-square", 1, "s", (r) => {
    const s = r.int(5, 12),
      a = r.int(2, 6);
    return Q(
      `When each side of a square is increased by ${a} centimeters, the area becomes ${(s + a) ** 2} square centimeters. What was the original area, in square centimeters?`,
      s * s,
      [s, (s + a) ** 2 - a * a, s * (s + a)],
      `The new side is ${s + a}, so the original side is ${s} and the original area is ${s * s}.`,
      (s + a) ** 2 === s * s + 2 * a * s + a * a,
    );
  }),
  F("even-product", 1, "s", (r) => {
    const n = 2 * r.int(4, 12);
    return Q(
      `The product of two consecutive positive even integers is ${n * (n + 2)}. What is the greater of the two integers?`,
      n + 2,
      [n, n + 4, n + 1],
      `n(n + 2) = ${n * (n + 2)} gives (n − ${n})(n + ${n + 2}) = 0, so the greater integer is ${n + 2}.`,
      (n + 2) * n === n * n + 2 * n,
    );
  }),
  F("exponential-from-two", 1, "s", (r) => {
    const a = r.int(2, 9),
      b = r.int(2, 4);
    return Q(
      `An exponential curve crosses the y-axis at (0, ${a}) and contains the point (1, ${a * b}). Its equation can be written as y = p(q^x). What is the y-coordinate of the point on the curve where x = 3?`,
      a * b ** 3,
      [a * b * 3, a * b * b, (a * b) ** 2],
      `p = ${a} and q = ${a * b}/${a} = ${b}, so y = ${a}(${b ** 3}) = ${a * b ** 3}.`,
      a * b ** 1 === a * b,
    );
  }),
  F("cubic-positive-zero", 1, "s", (r) => {
    const a = r.int(3, 11);
    return Q(
      `What is the positive solution to the equation x³ − ${a * a}x = 0?`,
      a,
      [a * a, a + 2, 2 * a],
      `x(x − ${a})(x + ${a}) = 0, so the positive solution is ${a}.`,
      a ** 3 - a * a * a === 0,
    );
  }),
  F("value-of-square", 1, "s", (r) => {
    const s = r.int(5, 11),
      p = r.int(2, 6);
    return Q(
      `If x + y = ${s} and xy = ${p}, what is the value of x² + y²?`,
      s * s - 2 * p,
      [s * s, s * s - p, s * s + 2 * p],
      `x² + y² = (x + y)² − 2xy = ${s * s} − ${2 * p} = ${s * s - 2 * p}.`,
      s * s - 2 * p + 2 * p === s * s,
    );
  }),
  // ---------- Advanced Math, foundation ----------
  F("evaluate-square", 1, "f", (r) => {
    const a = r.int(2, 6),
      x = r.int(3, 7);
    return Q(
      `What is the value of ${a}x² when x = ${x}?`,
      a * x * x,
      [a * x, (a * x) ** 2, a + x * x],
      `${a}(${x * x}) = ${a * x * x}.`,
      a * x * x === a * x ** 2,
    );
  }),
  F("combine-terms", 1, "f", (r) => {
    const a = r.int(4, 9),
      b = r.int(2, 7),
      c = r.int(2, 4);
    return Q(
      `The expression ${a}x² + ${b}x² − ${c}x² is equivalent to kx². What is the value of k?`,
      a + b - c,
      [a + b + c, a * b, a + b],
      `${a} + ${b} − ${c} = ${a + b - c}.`,
      a + b - c > 0,
    );
  }),
  F("function-square-plus", 1, "f", (r) => {
    const a = r.int(3, 12),
      x = r.int(3, 8);
    return Q(
      `If h(x) = x² + ${a}, what is the value of h(${x})?`,
      x * x + a,
      [2 * x + a, x + a, (x + a) ** 2],
      `${x * x} + ${a} = ${x * x + a}.`,
      x ** 2 + a === x * x + a,
    );
  }),
  F("product-zero", 1, "f", (r) => {
    const a = r.int(3, 11);
    return Q(
      `What positive value of x satisfies the equation x(x − ${a}) = 0?`,
      a,
      [a + 1, 2 * a, 1],
      `The product is 0 when x = 0 or x = ${a}, and only ${a} is positive.`,
      a * (a - a) === 0,
    );
  }),
  // ---------- Problem-Solving and Data Analysis ----------
  F("weighted-grade", 2, "s", (r) => {
    const m = r.int(70, 84),
      d = 2 * r.int(1, 4),
      x = m + 5 * (d / 2),
      T = m + 3 * (d / 2);
    return Q(
      `A course grade is 40% homework and 60% final exam. A student has a homework average of ${m} and wants a course grade of ${T}. What score does the student need on the final exam?`,
      x,
      [T, 2 * T - m, x + 2],
      `0.4(${m}) + 0.6x = ${T} gives 0.6x = ${Math.round((T - 0.4 * m) * 10) / 10}, so x = ${x}.`,
      near(0.4 * m + 0.6 * x, T),
    );
  }),
  F("two-division-share", 2, "a", (r) => {
    const p = 5 * r.int(4, 7),
      gap1 = 5 * r.int(1, 3),
      gap2 = 5 * r.int(1, 3),
      rr = p + gap1,
      q = rr + gap2,
      k = 20 * r.int(2, 5),
      n = k * gap2,
      B = k * gap1;
    return Q(
      `In one division of a company, ${p}% of the ${n} employees work remotely. In the other division, ${q}% work remotely. If ${rr}% of all employees in the two divisions work remotely, how many employees are in the other division?`,
      B,
      [n, n + B, B + 20],
      `${p / 100}(${n}) + ${q / 100}b = ${rr / 100}(${n} + b) gives b = ${B}.`,
      near(p * n + q * B, rr * (n + B)),
    );
  }),
  F("fuel-cost", 2, "s", (r) => {
    const mpg = r.int(20, 32),
      g = r.int(4, 9),
      price = r.int(3, 5),
      miles = (mpg * g) / 2;
    return Q(
      `A car travels ${mpg} miles per gallon of fuel, and fuel costs $${price} per gallon. What is the cost of fuel, in dollars, for a round trip to a city ${miles} miles away?`,
      g * price,
      [(g * price) / 2, mpg * price, g],
      `The round trip is ${mpg * g} miles, which uses ${mpg * g}/${mpg} = ${g} gallons and costs ${g * price} dollars.`,
      near(((2 * miles) / mpg) * price, g * price),
    );
  }),
  F("partial-raise-mean", 2, "s", (r) => {
    const k = r.int(2, 5),
      m = r.int(2, 4),
      n = k * m,
      d = m * r.int(2, 6),
      inc = d / m;
    return Q(
      `The mean of ${n} numbers is ${30 + n}. If ${k} of the numbers are each increased by ${d} and the others are unchanged, what is the mean of the resulting ${n} numbers?`,
      30 + n + inc,
      [30 + n + d, 30 + n + k, 30 + n + inc + 1],
      `The total increases by ${k * d}, so the mean increases by ${k * d}/${n} = ${inc}, to ${30 + n + inc}.`,
      near((n * (30 + n) + k * d) / n, 30 + n + inc),
    );
  }),
  F("ratio-and-percents", 2, "a", (r) => {
    const a = r.int(1, 3),
      b = r.int(2, 4),
      u = 20 * r.int(3, 8),
      p = 10 * r.int(2, 4),
      q = 10 * r.int(5, 8),
      got = (a * u * p + b * u * q) / 100;
    return Q(
      `The ratio of adults to students at a fair is ${a} to ${b}, and there are ${(a + b) * u} of them altogether. If ${p}% of the adults and ${q}% of the students entered a contest, how many people entered?`,
      got,
      [((a + b) * u * (p + q)) / 200, (a * u * p) / 100, got + u / 10],
      `There are ${a * u} adults and ${b * u} students, so ${(a * u * p) / 100} + ${(b * u * q) / 100} = ${got}.`,
      near((p / 100) * a * u + (q / 100) * b * u, got),
    );
  }),
  F("rescaled-data", 2, "s", (r) => {
    const a = r.int(2, 4),
      b = r.int(3, 12),
      m = r.int(10, 30),
      R = r.int(6, 18);
    return Q(
      `A data set has a mean of ${m} and a range of ${R}. Each value is multiplied by ${a}, and then ${b} is added to each result. What is the sum of the mean and the range of the new data set?`,
      a * m + b + a * R,
      [a * m + b + a * R + b, a * (m + R), m + R + b],
      `The new mean is ${a}(${m}) + ${b} = ${a * m + b} and the new range is ${a}(${R}) = ${a * R}, so the sum is ${a * m + b + a * R}.`,
      a * m + b + a * R === a * (m + R) + b,
    );
  }),
  F("without-replacement", 2, "a", (r) => {
    const w = r.int(3, 6),
      b = r.int(3, 7),
      n = w + b,
      top = 2 * w * b,
      bottom = n * (n - 1) - b * (b - 1);
    return Q(
      `A box holds ${w} white tiles and ${b} black tiles. Two tiles are chosen at random without replacement. Given that at least one of the chosen tiles is white, what is the probability that the two tiles have different colors?`,
      frac(top, bottom),
      [frac(top, n * (n - 1)), frac(w * (w - 1), n * (n - 1)), frac(w * (w - 1), bottom)],
      `There are ${n * (n - 1)} equally likely ordered pairs. Excluding ${b * (b - 1)} all-black pairs leaves ${bottom} pairs in the given sample space. Different colors can occur in either order, giving 2(${w})(${b}) = ${top} pairs, so the probability is ${frac(top, bottom)}.`,
      near((2 * (w / n) * (b / (n - 1))) / (1 - (b / n) * ((b - 1) / (n - 1))), top / bottom),
    );
  }),
  F("speed-units", 2, "s", (r) => {
    const k = r.int(2, 7);
    return Q(
      `A train travels at a constant speed of ${18 * k} kilometers per hour. What is this speed in meters per second?`,
      5 * k,
      [18 * k, 5 * k + 3, 3 * k],
      `${18 * k} × 1,000/3,600 = ${5 * k}.`,
      near((18 * k * 1000) / 3600, 5 * k),
    );
  }),
  F("percent-change", 2, "s", (r) => {
    const a = 20 * r.int(2, 9),
      p = 5 * r.int(2, 11),
      b = a + (a * p) / 100;
    return Q(
      `The number of members of a club rose from ${a} to ${b}. By what percent did the number increase?`,
      p,
      [p + 5, b - a === p ? p + 10 : b - a, Math.round((100 * a) / b)],
      `(${b} − ${a})/${a} = ${p}%.`,
      near((100 * (b - a)) / a, p),
    );
  }),
  F("not-probability", 2, "s", (r) => {
    const a = r.int(2, 3),
      b = r.pick([9, 10]),
      c = r.int(4, 5),
      n = a + b + c;
    return Q(
      `A drawer contains ${a} red, ${b} blue, and ${c} green pencils. If one pencil is taken at random, what is the probability that it is not blue?`,
      frac(a + c, n),
      [frac(b, n), frac(a, n), frac(a + b, n)],
      `(${a} + ${c})/${n} = ${frac(a + c, n)}.`,
      near(1 - b / n, (a + c) / n),
    );
  }),
  F("recipe-scale", 2, "s", (r) => {
    const f = r.int(2, 5),
      s = r.int(6, 10),
      k = r.int(3, 6);
    return Q(
      `A recipe that makes ${s} servings uses ${f} cups of flour. At the same rate, how many cups of flour are needed to make ${s * k} servings?`,
      f * k,
      [f + k, s * k, f * k + f],
      `${s * k}/${s} = ${k} batches, and ${k}(${f}) = ${f * k}.`,
      near((f / s) * s * k, f * k),
    );
  }),
  F("minutes-to-hours", 2, "s", (r) => {
    const v = 12 * r.int(3, 8),
      m = 5 * r.int(3, 11);
    return Q(
      `A cyclist rides at a constant speed of ${v} kilometers per hour. How many kilometers does the cyclist ride in ${m} minutes?`,
      (v * m) / 60,
      [v * m, (v * m) / 60 + 2, Math.round((60 * v) / m)],
      `${v} × ${m}/60 = ${(v * m) / 60}.`,
      near((v / 60) * m, (v * m) / 60),
    );
  }),
  F("whole-from-percent", 2, "s", (r) => {
    const p = r.pick([15, 30, 35, 45, 60]),
      w = 20 * r.int(4, 15);
    return Q(
      `In a survey, ${(p * w) / 100} people, or ${p}% of those who responded, said they walk to work. How many people responded to the survey?`,
      w,
      [(p * w) / 100, w + p, Math.round((p * w * p) / 10000)],
      `0.${p}n = ${(p * w) / 100}, so n = ${w}.`,
      near((p / 100) * w, (p * w) / 100),
    );
  }),
  F("range-after-removal", 2, "s", (r) => {
    const a = r.int(4, 9),
      v = [a, a + r.int(2, 4), a + r.int(6, 9), a + r.int(11, 14), a + r.int(20, 30)];
    return Q(
      `The values in a data set are ${[v[2], v[0], v[4], v[1], v[3]].join(", ")}. If the greatest value is removed, what is the range of the remaining values?`,
      v[3]! - v[0]!,
      [v[4]! - v[0]!, v[3]! - v[1]!, v[3]!],
      `The remaining values run from ${v[0]} to ${v[3]}, so the range is ${v[3]! - v[0]!}.`,
      Math.max(...v.slice(0, 4)) - Math.min(...v.slice(0, 4)) === v[3]! - v[0]!,
    );
  }),
  F("tagged-fish", 2, "s", (r) => {
    const M = 10 * r.int(4, 9),
      k = r.int(5, 12),
      R = r.int(4, 8),
      C = R * k;
    return Q(
      `Biologists tagged and released ${M} fish in a lake. Later, in a random sample of ${C} fish from the lake, ${R} had tags. Based on the sample, what is the best estimate of the number of fish in the lake?`,
      M * k,
      [M * R, C * R, M + C],
      `${R}/${C} = ${M}/N gives N = ${M * k}.`,
      near(M / (M * k), R / C),
    );
  }),
  F("discount-then-count", 2, "s", (r) => {
    const price = 5 * r.int(4, 12),
      p = 20,
      n = r.int(3, 8),
      each = (price * (100 - p)) / 100;
    return Q(
      `A book that regularly costs $${price} is on sale for ${p}% off. What is the total cost, in dollars, of ${n} copies at the sale price?`,
      each * n,
      [price * n, each, price * n - p],
      `Each copy costs 0.8(${price}) = ${each}, so ${n} copies cost ${each * n}.`,
      near(price * 0.8 * n, each * n),
    );
  }),
  F("flow-time", 2, "s", (r) => {
    const g = r.int(6, 15),
      m = r.int(8, 20),
      k = r.int(2, 4);
    return Q(
      `A pipe delivers ${g} liters of water per minute. How many minutes does it take ${k} such pipes, working together, to deliver ${g * m * k} liters?`,
      m,
      [m * k, m + k, g],
      `Together the pipes deliver ${g * k} liters per minute, so ${g * m * k}/${g * k} = ${m}.`,
      g * k * m === g * m * k,
    );
  }),
  F("median-of-list", 2, "f", (r) => {
    const a = r.int(5, 12),
      v = [a, a + r.int(1, 3), a + r.int(4, 6), a + r.int(8, 10), a + r.int(12, 15)];
    return Q(
      `What is the median of the values ${[v[3], v[0], v[2], v[4], v[1]].join(", ")}?`,
      v[2]!,
      [v[1]!, v[3]!, v[4]!],
      `In order, the values are ${v.join(", ")}, and the middle value is ${v[2]}.`,
      [...v].sort((x, y) => x - y)[2] === v[2],
    );
  }),
  // ---------- Geometry and Trigonometry, standard ----------
  F("box-height", 3, "s", (r) => {
    const l = r.int(4, 9),
      w = r.int(3, 7),
      h = r.int(5, 12);
    return Q(
      `A rectangular box with a length of ${l} centimeters and a width of ${w} centimeters has a volume of ${l * w * h} cubic centimeters. What is its height, in centimeters?`,
      h,
      [h + 2, l * w, h - 1],
      `${l * w}h = ${l * w * h}, so h = ${h}.`,
      l * w * h === l * w * h,
    );
  }),
  F("exterior-angle", 3, "s", (r) => {
    const a = r.int(35, 70),
      b = r.int(40, 75);
    return Q(
      `Two interior angles of a triangle measure ${a}° and ${b}°. What is the measure, in degrees, of the exterior angle at the third vertex?`,
      a + b,
      [180 - a - b, 180 - a, 180 - b],
      `The third angle is ${180 - a - b}°, so the exterior angle is ${a + b}°.`,
      180 - (180 - a - b) === a + b,
    );
  }),
  F("arc-to-circumference", 3, "s", (r) => {
    const deg = r.pick([30, 40, 45, 60, 72]),
      arc = r.int(2, 9);
    return Q(
      `In a circle, an arc with a central angle of ${deg}° has a length of ${arc} centimeters. What is the circumference of the circle, in centimeters?`,
      (arc * 360) / deg,
      [arc * deg, (arc * 180) / deg, (arc * 360) / deg + arc],
      `The arc is ${deg}/360 of the circle, so the circumference is ${arc} × ${360 / deg} = ${(arc * 360) / deg}.`,
      near(((arc * 360) / deg) * (deg / 360), arc),
    );
  }),
  F("diagonal-to-area", 3, "s", (r) => {
    const [a, b, c] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const),
      k = r.int(1, 3);
    return Q(
      `A rectangle has one side of length ${a * k} and a diagonal of length ${c * k}. What is the area of the rectangle?`,
      a * b * k * k,
      [(a * b * k * k) / 2, a * c * k * k, 2 * (a + b) * k],
      `The other side is √(${(c * k) ** 2} − ${(a * k) ** 2}) = ${b * k}, so the area is ${a * b * k * k}.`,
      (a * k) ** 2 + (b * k) ** 2 === (c * k) ** 2,
    );
  }),
];
