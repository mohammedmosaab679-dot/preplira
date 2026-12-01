import { V11_MATH_DATA, reviewedWrong } from "./v11-math-data";
import { V11_MATH_MORE } from "./v11-math-more";
import { F, Q, co, frac, gcd, near, num, sg } from "./v11-kit";
import type { ShapeFamily } from "./sat-style-math-families";

/** Original families for realism v11, written for the kinds that still repeated by test 12. */
const ALGEBRA: ShapeFamily[] = [
  // ---------- advanced ----------
  F("lines-and-axis-triangle", 0, "a", (r) => {
    const x = r.int(2, 6),
      m2 = r.int(-3, 1),
      d = r.int(1, 4),
      m1 = m2 + d,
      b1 = r.int(-4, 5),
      b2 = b1 + d * x,
      A = (d * x * x) / 2;
    return Q(
      `In the xy-plane, the line y = ${m1 === 0 ? num(b1) : `${co(m1)}x${b1 ? ` ${sg(b1)}` : ""}`}, the line y = ${m2 === 0 ? num(b2) : `${co(m2)}x${b2 ? ` ${sg(b2)}` : ""}`}, and the y-axis enclose a triangle. What is the area of the triangle?`,
      A % 1 ? frac(d * x * x, 2) : A,
      [d * x * x, d * x * x + x, d * x],
      `The lines meet where x = ${x}. The side along the y-axis has length ${b2 - b1}, so the area is (${b2 - b1})(${x})/2 = ${A}.`,
      m1 * x + b1 === m2 * x + b2,
    );
  }),
  F("double-application", 0, "a", (r) => {
    const m = r.int(2, 5),
      b = r.int(1, 6),
      f = (x: number) => m * x + b;
    return Q(
      `An increasing linear function f is applied twice, so that the output of f becomes its next input. If f(f(0)) = ${f(f(0))} and f(f(1)) = ${f(f(1))}, what is the value of f(3)?`,
      f(3),
      [f(f(3)), f(3) + m, 3 * m],
      `f(f(x)) = m²x + b(m + 1), so m² = ${m * m} and m = ${m}. Then ${m + 1}b = ${b * (m + 1)} gives b = ${b}, and f(3) = ${f(3)}.`,
      f(f(1)) - f(f(0)) === m * m && f(f(0)) === b * (m + 1),
    );
  }),
  F("equal-coordinates", 0, "a", (r) => {
    const s = r.int(2, 6),
      a = r.int(2, 6),
      b = r.int(2, 6),
      d = r.int(1, 5),
      k = r.int(2, 7);
    return Q(
      `Two lines in the xy-plane have equations ${a}x + ${b}y = ${s * (a + b)} and ${co(d)}x + ky = ${s * (d + k)}, where k is a constant. The lines intersect at a point whose x-coordinate and y-coordinate are equal. What is the value of k?`,
      k,
      [s, k + d, s * k],
      `With x = y, ${a + b}x = ${s * (a + b)} gives x = ${s}. Then ${s * d} + ${s}k = ${s * (d + k)}, so k = ${k}.`,
      a * s + b * s === s * (a + b) && d * s + k * s === s * (d + k),
    );
  }),
  F("pairwise-sums", 0, "a", (r) => {
    const x = r.int(2, 6),
      y = r.int(3, 8),
      z = r.int(1, 7);
    return Q(
      `Three boxes are weighed two at a time. The first and second together weigh ${x + y} kilograms, the second and third together weigh ${y + z} kilograms, and the first and third together weigh ${x + z} kilograms. What is the product of the three weights, in kilograms?`,
      x * y * z,
      [x + y + z, x * y, x * y * z + x],
      `Adding all three gives twice the total weight, ${2 * (x + y + z)}, so the total is ${x + y + z}. The weights are ${x}, ${y}, and ${z}, and their product is ${x * y * z}.`,
      x + y + (y + z) + (x + z) === 2 * (x + y + z),
    );
  }),
  F("toward-each-other", 0, "a", (r) => {
    const u = 10 * r.int(4, 7),
      v = 10 * r.int(5, 9),
      h = r.int(1, 2),
      t = r.int(2, 4),
      dist = u * (h + t) + v * t;
    return Q(
      `Two towns are ${dist} kilometers apart on a straight railway. A train leaves the first town for the second at ${u} kilometers per hour. A second train leaves the second town for the first ${h === 1 ? "1 hour" : "2 hours"} later at ${v} kilometers per hour. How many kilometers from the first town do the trains meet?`,
      u * (h + t),
      [u * t, v * t, u * h],
      `The first train has gone ${u * h} kilometers when the second starts. They close the other ${dist - u * h} at ${u + v} per hour in ${t} hours, so the first has gone ${u}(${h + t}) = ${u * (h + t)}.`,
      u * (h + t) + v * t === dist,
    );
  }),
  F("moving-staircase", 0, "a", (r) => {
    const e = r.int(1, 2),
      w = r.int(1, 2),
      g = r.int(1, 2),
      p = w + e,
      q = p + g,
      k = r.int(4, 9),
      N = p * q * k;
    return Q(
      `A person climbing a moving escalator at ${w} ${w === 1 ? "step" : "steps"} per second reaches the top in ${q * k} seconds. Climbing at ${w + g} steps per second, the person reaches the top in ${p * k} seconds. The escalator itself moves at a constant rate in the same direction. How many steps are visible on the escalator at one time?`,
      N,
      [w * q * k, (w + g) * p * k, N + p],
      `With the escalator moving e steps per second, (${w} + e)(${q * k}) = (${w + g} + e)(${p * k}) gives e = ${e}, so there are ${p}(${q * k}) = ${N} steps.`,
      (w + e) * q * k === (w + g + e) * p * k,
    );
  }),
  F("half-price-after-noon", 0, "a", (r) => {
    const p = 2 * r.int(3, 9),
      x = r.int(15, 40),
      y = r.int(10, 30),
      R = p * x + (p / 2) * y;
    return Q(
      `A stall sold ${x + y} pies for $${R}. Each pie cost $${p} before noon and half as much afterward. If the stall had sold the same pies but charged 25% less before noon and 25% more afterward, how much less revenue, in dollars, would it have received?`,
      frac(p * (2 * x - y), 8),
      reviewedWrong(frac(p * (2 * x - y), 8), [
        frac(p * (2 * x + y), 8),
        frac(p * x, 4),
        frac(p * y, 8),
      ]),
      `Let n pies be sold before noon. Then ${p}n + ${p / 2}(${x + y} − n) = ${R}, so n = ${x} and ${y} were sold afterward. The reduction is 0.25(${p * x}) − 0.25(${(p * y) / 2}) = ${frac(p * (2 * x - y), 8)} dollars.`,
      p * x + (p / 2) * y === R,
    );
  }),
  F("pairwise-averages", 0, "a", (r) => {
    const x = 2 * r.int(5, 12),
      y = x + 2 * r.int(1, 5),
      z = y + 2 * r.int(1, 6);
    return Q(
      `The average of two numbers p and q is ${(x + y) / 2}, the average of q and s is ${(y + z) / 2}, and the average of p and s is ${(x + z) / 2}. What is the greatest of the three numbers?`,
      z,
      [y, (y + z) / 2, x + y + z],
      `The pair sums are ${x + y}, ${y + z}, and ${x + z}, so p + q + s = ${x + y + z}. Subtracting each pair sum gives ${z}, ${x}, and ${y}.`,
      x + y + z - (x + y) === z,
    );
  }),
  F("reversed-digits", 0, "a", (r) => {
    const a = r.int(1, 5),
      g = r.int(2, 4),
      b = a + g;
    return Q(
      `The digits of a two-digit number have a sum of ${a + b}. When the digits are reversed, the resulting number is ${9 * g} greater than the original number. What is the original number?`,
      10 * a + b,
      [10 * b + a, 10 * a + b + 9, 11 * a],
      `With digits a and b, 9(b − a) = ${9 * g}, so b − a = ${g}. Since a + b = ${a + b}, a = ${a} and b = ${b}.`,
      10 * b + a - (10 * a + b) === 9 * g,
    );
  }),
  F("overtime-hours", 0, "a", (r) => {
    const p = 2 * r.int(6, 12),
      h = r.int(43, 54),
      E = 40 * p + 1.5 * p * (h - 40),
      d = r.int(2, 6) * 10;
    return Q(
      `An employee earns $${p} per hour for the first 40 hours of work in a week and 1.5 times that rate for each additional hour. After $${d} was deducted for a uniform, the employee was paid $${E - d} for a week. How many hours did the employee work?`,
      h,
      [
        h - 40,
        40 + Math.floor((E - 40 * p) / p) === h ? h + 3 : 40 + Math.floor((E - 40 * p) / p),
        h + 1,
      ],
      `Earnings were ${E}. The overtime pay is ${E} − ${40 * p} = ${E - 40 * p}, or ${h - 40} hours at $${1.5 * p}, for ${h} hours in all.`,
      40 * p + 1.5 * p * (h - 40) === E,
    );
  }),
  F("collinear-coordinate", 0, "a", (r) => {
    const m = r.pick([2, 3, -2, -3]),
      a = r.int(-3, 2),
      b = r.int(-2, 5),
      d = r.int(2, 4),
      t = r.int(5, 8),
      k = a + t,
      c = b + m * t;
    return Q(
      `A line passes through (${num(a)}, ${num(b)}), (${num(a + d)}, ${num(b + m * d)}), and P(k, ${num(c)}). A second line is perpendicular to the first and passes through P. If the second line meets the y-axis at (0, h), what is the value of h?`,
      frac((m * c + k) * Math.sign(m), Math.abs(m)),
      reviewedWrong(frac((m * c + k) * Math.sign(m), Math.abs(m)), [
        c,
        frac((m * c - k) * Math.sign(m), Math.abs(m)),
        c + m * k,
      ]),
      `The first slope is ${num(m)}. Thus k = ${num(a)} + (${num(c)} − (${num(b)}))/(${num(m)}) = ${num(k)}. The second slope is −1/(${num(m)}), so h = ${num(c)} + ${num(k)}/(${num(m)}) = ${frac((m * c + k) * Math.sign(m), Math.abs(m))}.`,
      (c - b) / (k - a) === m,
    );
  }),
  F("point-dividing-segment", 0, "a", (r) => {
    const p = r.int(1, 3),
      q = p + r.int(1, 2),
      x = r.int(-4, 3),
      y = r.int(-3, 4),
      u = r.pick([-2, -1, 1, 2]),
      v = r.int(1, 3),
      n = p + q;
    return Q(
      `Point P lies on the segment from A(${num(x)}, ${num(y)}) to B(${num(x + n * u)}, ${num(y + n * v)}) so that AP : PB = ${p} : ${q}. What is the sum of the coordinates of P?`,
      x + y + p * (u + v),
      [x + y + q * (u + v), x + y + n * (u + v), x + y + p * (u + v) + 5],
      `P is ${p}/${n} of the way from A to B, at (${num(x + p * u)}, ${num(y + p * v)}), so the sum is ${num(x + y + p * (u + v))}.`,
      near(x + (p / n) * (n * u) + y + (p / n) * (n * v), x + y + p * (u + v)),
    );
  }),
  F("mirror-across-diagonal", 0, "a", (r) => {
    const m = r.int(2, 6),
      t = r.int(1, 5),
      k = r.int(6, 12),
      b = m * t;
    return Q(
      `In the xy-plane, the line y = ${m}x + ${b} is reflected across the line y = x, and the resulting line is then translated ${k} units up. What is the y-coordinate of the point where the final line crosses the y-axis?`,
      k - t,
      [k + t, -t, k - b === k - t ? k + b : k - b],
      `The reflection is x = ${m}y + ${b}, or y = x/${m} − ${t}. Moving it up ${k} units gives a y-intercept of ${num(k - t)}.`,
      near(-b / m + k, k - t),
    );
  }),
  F("two-bracket-tax", 0, "a", (r) => {
    const L = 1000 * r.int(10, 20),
      p = r.pick([5, 10]),
      q = p + 10,
      extra = 1000 * r.int(3, 15),
      T = (L * p + extra * q) / 100;
    return Q(
      `A city taxes ${p}% of the first $${L} of a business's profit and ${q}% of any profit above that amount. A business paid $${T} in tax. What was its profit, in dollars?`,
      L + extra,
      [extra, (T * 100) / q, L + extra + 1000],
      `The tax on the first $${L} is ${(L * p) / 100}. The other ${T - (L * p) / 100} is ${q}% of ${extra}, so the profit was ${L + extra}.`,
      (L * p) / 100 + (extra * q) / 100 === T,
    );
  }),
  F("queue-clears", 0, "a", (r) => {
    const n = r.int(3, 6),
      s = r.int(3, 5),
      t = r.int(10, 25),
      a = r.int(2, n * s - 4),
      P = (n * s - a) * t;
    return Q(
      `When a ticket office opens, ${P} people are waiting, and ${a} more people join the line each minute. Each open window serves ${s} people per minute. How many windows must be open for the line to be empty after exactly ${t} minutes?`,
      n,
      [n + 1, n - 1, n + 2],
      `In ${t} minutes, ${P} + ${a * t} = ${P + a * t} people must be served. Each window serves ${s * t}, so ${P + a * t}/${s * t} = ${n} windows are needed.`,
      P + a * t === n * s * t,
    );
  }),
  F("crew-joins", 0, "a", (r) => {
    const n = r.int(4, 8),
      m = r.int(2, 4),
      k = r.int(2, 5),
      x = n * r.int(1, 1),
      days = k + x + m,
      work = n * days;
    void work;
    return Q(
      `A crew of ${n} workers can repave a road in ${days} days. After the crew has worked for ${k} days, ${m} more workers join it. If all workers work at the same rate, how many days does the entire job take?`,
      k + (n * (days - k)) / (n + m),
      [days - m, days - 1 === k + (n * (days - k)) / (n + m) ? days + 1 : days - 1, k + 1],
      `The remaining work is ${n}(${days - k}) = ${n * (days - k)} worker-days. With ${n + m} workers it takes ${(n * (days - k)) / (n + m)} more days, for a total of ${k + (n * (days - k)) / (n + m)}.`,
      n * k + (n + m) * ((n * (days - k)) / (n + m)) === n * days &&
        (n * (days - k)) % (n + m) === 0,
    );
  }),
  F("symmetric-inputs", 0, "a", (r) => {
    const m = r.int(2, 6),
      b = r.int(-5, 8),
      f = (x: number) => m * x + b;
    return Q(
      `A quantity that changes at a constant rate has the value f(t) after t hours. If f(2) + f(6) = ${num(f(2) + f(6))} and f(10) = ${num(f(10))}, what is the value of the quantity after 7 hours?`,
      f(7),
      [f(4), f(8), f(7) + m * 2],
      `f(4) is half of f(2) + f(6), or ${num(f(4))}. Since 7 is midway between 4 and 10, f(7) = (${num(f(4))} + ${num(f(10))})/2 = ${num(f(7))}.`,
      (f(4) + f(10)) / 2 === f(7) && f(2) + f(6) === 2 * f(4),
    );
  }),
  F("diamond-area", 0, "a", (r) => {
    const a = r.int(1, 3),
      b = r.int(1, 3),
      k = a * b * r.int(2, 6);
    return Q(
      `In the xy-plane, the graph of ${a === 1 ? "" : a}|x| + ${b === 1 ? "" : b}|y| = ${k} is a closed figure with four straight sides and corners on the axes. What is the area of the region enclosed by the figure?`,
      (2 * k * k) / (a * b),
      [(k * k) / (a * b), k * k + 2, (4 * k * k) / (a * b)],
      `The graph crosses the axes at x = ±${k / a} and y = ±${k / b}, so the diagonals are ${(2 * k) / a} and ${(2 * k) / b}, and the area is half their product, ${(2 * k * k) / (a * b)}.`,
      near((((2 * k) / a) * ((2 * k) / b)) / 2, (2 * k * k) / (a * b)),
    );
  }),
  F("sale-on-one-item", 0, "a", (r) => {
    const s = 5 * r.int(3, 7),
      h = r.int(8, 20),
      n = r.int(2, 4),
      k = r.int(2, 3),
      before = n * s + k * h,
      after = before - (n * s) / 5;
    return Q(
      `${n === 2 ? "Two" : n === 3 ? "Three" : "Four"} shirts and ${k === 2 ? "two" : "three"} hats cost $${before}. When the price of each shirt is reduced by 20% and the price of a hat stays the same, the same items cost $${after}. What is the price of one hat, in dollars?`,
      h,
      [s, h + 2, (before - after) / n === h ? h + 5 : (before - after) / n],
      `The reduction of $${before - after} is 20% of the cost of the shirts, so the shirts cost $${n * s}. Then ${k} hats cost ${before - n * s}, or $${h} each.`,
      n * s * 0.8 + k * h === after,
    );
  }),
  F("round-trip-distance", 0, "a", (r) => {
    const c = r.int(1, 4),
      b = c + r.int(3, 9),
      k = r.int(1, 2),
      d = (b * b - c * c) * k;
    return Q(
      `A boat whose speed in still water is ${b} kilometers per hour travels down a river to a dock and returns, taking ${2 * b * k} hours for the round trip. The river flows at ${c} kilometers per hour. How far away is the dock, in kilometers?`,
      d,
      [b * b * k, 2 * d, d + c],
      `d/${b + c} + d/${b - c} = ${2 * b * k} gives ${2 * b}d = ${2 * b * k * (b * b - c * c)}, so d = ${d}.`,
      near(d / (b + c) + d / (b - c), 2 * b * k),
    );
  }),
  F("rows-of-seats", 0, "a", (r) => {
    const n = r.int(8, 16),
      d = r.int(2, 4),
      a = r.int(10, 20),
      l = a + (n - 1) * d,
      total = (n * (a + l)) / 2;
    return Q(
      `Each row of a theater after the first has the same number of seats more than the row in front of it. The first row has ${a} seats, the last row has ${l} seats, and there are ${total} seats in all. How many more seats does each row have than the row in front of it?`,
      d,
      [n, d + 1, d + 3],
      `The average row has ${(a + l) / 2} seats, so there are ${total}/${(a + l) / 2} = ${n} rows. The increase is (${l} − ${a})/${n - 1} = ${d}.`,
      (total * 2) / (a + l) === n && (l - a) / (n - 1) === d,
    );
  }),
  F("distance-sum-integers", 0, "a", (r) => {
    const a = r.int(-6, 2),
      g = r.int(5, 12),
      b = a + g;
    return Q(
      `For how many integers x is |x ${sg(-a)}| + |x ${sg(-b)}| = ${g}?`.replaceAll(
        "|x + 0|",
        "|x|",
      ),
      g + 1,
      [g, g - 1, 2],
      `The expression is the sum of the distances from x to ${num(a)} and to ${num(b)}, which equals ${g} exactly when x is between them, inclusive: ${g + 1} integers.`,
      Array.from({ length: 80 }, (_, i) => i - 40).filter(
        (x) => Math.abs(x - a) + Math.abs(x - b) === g,
      ).length ===
        g + 1,
    );
  }),
  F("ratio-after-adding", 0, "a", (r) => {
    const p = r.int(1, 3),
      q = p + r.int(1, 3),
      k = r.int(3, 8),
      n = r.int(4, 12),
      g = gcd(p * k + n, q * k + n),
      P = p / gcd(p, q),
      S = q / gcd(p, q);
    return Q(
      `The ratio of red beads to blue beads in a jar is ${P} to ${S}. After ${n} red beads and ${n} blue beads are added, the ratio is ${(p * k + n) / g} to ${(q * k + n) / g}. How many red beads were in the jar at first?`,
      p * k,
      [q * k, p * k + n, k === p * k ? k + 1 : k],
      `With ${P}t red and ${S}t blue at first, (${P}t + ${n})/(${S}t + ${n}) = ${(p * k + n) / g}/${(q * k + n) / g} gives t = ${(p * k) / P}, so there were ${p * k} red beads.`,
      near((p * k + n) / (q * k + n), (p * k + n) / g / ((q * k + n) / g)),
    );
  }),
  F("perpendicular-bisector", 0, "a", (r) => {
    const p = r.int(1, 4),
      t = r.int(1, 3),
      q = p * t;
    return Q(
      `A segment has endpoints (0, 0) and (${2 * p}, ${2 * q}). The line that is perpendicular to the segment and passes through its midpoint crosses the x-axis at (c, 0). What is the value of c?`,
      p + q * t,
      [p, 2 * p + q, p + q * t + 2],
      `The midpoint is (${p}, ${q}) and the perpendicular slope is −${frac(p, q)}. From (${p}, ${q}), y falls to 0 when x increases by ${q * t}, so c = ${p + q * t}.`,
      near(q + (-p / q) * (q * t), 0),
    );
  }),
  F("quotient-and-remainder", 0, "a", (r) => {
    const s = 3 * r.int(3, 8),
      q = r.int(4, 7),
      m = r.pick([1, 2]) * 3,
      L = (q * s + m) / 3;
    return Q(
      `The sum of two positive integers is ${L + s}. When three times the greater integer is divided by the lesser integer, the quotient is ${q} and the remainder is ${m}. What is the lesser integer?`,
      s,
      [L, s + 3, s - 1],
      `3g = ${q}l + ${m} and g = ${L + s} − l, so ${3 * (L + s)} − 3l = ${q}l + ${m} and l = ${3 * (L + s) - m}/${q + 3} = ${s}.`,
      3 * L === q * s + m && m < s && L > s,
    );
  }),
  F("handoff-work", 0, "a", (r) => {
    const m = r.int(2, 5),
      n = m + r.int(1, 3),
      a = 3 * m,
      b = 3 * n,
      T = m + 2 * n;
    return Q(
      `One painter needs ${a} hours to paint a certain fence alone, and another needs ${b} hours. The first painter begins alone and then leaves, and the second painter finishes the fence alone. The job takes ${T} hours in all. For how many hours does the first painter work?`,
      m,
      [2 * n, T - 1, m + 1],
      `t/${a} + (${T} − t)/${b} = 1. Solving gives t = ${m}.`,
      near(m / a + (T - m) / b, 1),
    );
  }),
  F("unbroken-pieces", 0, "a", (r) => {
    const a = r.int(4, 7),
      b = r.int(1, 3),
      k = r.int(3, 8),
      x = k + r.int(4, 10),
      c = (a - b) * k,
      V = b * x + c;
    return Q(
      `A function is defined by f(x) = ${a}x when x ≤ ${k} and f(x) = ${co(b)}x + c when x > ${k}, where c is a constant. The graph of f has no breaks. For what value of x is f(x) = ${V}?`,
      x,
      [frac(V, a), x + 2, k],
      `At x = ${k}, ${a * k} = ${b * k} + c, so c = ${c}. Since ${V} > ${a * k}, ${co(b)}x + ${c} = ${V} and x = ${x}.`,
      a * k === b * k + c && b * x + c === V && V > a * k,
    );
  }),
  F("swapped-values", 0, "a", (r) => {
    const a = r.int(2, 8),
      b = a + r.int(3, 9),
      k = r.int(1, 4);
    return Q(
      `The graph of a linear function f in the xy-plane contains the points (${a}, ${b}) and (${b}, ${a}). What is the y-coordinate of the point on the graph whose x-coordinate is ${a + b + k}?`,
      -k,
      [k, a + b - k, b - a],
      `The slope is (${a} − ${b})/(${b} − ${a}) = −1, so f(x) = ${a + b} − x and f(${a + b + k}) = ${num(-k)}.`,
      a + b - (a + b + k) === -k,
    );
  }),
  F("steady-list", 0, "a", (r) => {
    const a = r.int(2, 12),
      d = r.int(2, 6),
      t = (n: number) => a + (n - 1) * d;
    return Q(
      `A pattern of numbers begins with a first number and increases by the same amount from each number to the next. The sum of the 5th and 9th numbers is ${t(5) + t(9)}, and the 3rd number is ${t(3)}. What is the 20th number in the pattern?`,
      t(20),
      [t(19), t(21), t(5) + t(9) + t(3)],
      `The 7th number is half of ${t(5) + t(9)}, or ${t(7)}. From the 3rd to the 7th is 4 steps, so each step is ${d}, and the 20th number is ${t(3)} + 17(${d}) = ${t(20)}.`,
      (t(5) + t(9)) / 2 === t(7) && t(3) + 17 * d === t(20),
    );
  }),
  F("outside-window", 0, "a", (r) => {
    const n = r.int(9, 14),
      a = r.int(2, 4),
      c = r.int(1, 5),
      b = a * r.int(2, 4) + c;
    const count = Array.from({ length: 2 * n + 1 }, (_, i) => i - n).filter(
      (x) => Math.abs(a * x - c) > b,
    ).length;
    return Q(
      `A sensor with an integer reading x works only when −${n} ≤ x ≤ ${n}, and it sounds an alarm whenever |${a}x − ${c}| > ${b}. For how many of the sensor's possible readings does the alarm sound?`,
      count,
      [2 * n + 1 - count === count ? count + 4 : 2 * n + 1 - count, count + 1, count - 1],
      `|${a}x − ${c}| ≤ ${b} for ${2 * n + 1 - count} of the ${2 * n + 1} integers, which leaves ${2 * n + 1} − ${2 * n + 1 - count} = ${count}.`,
      count > 0 && b + c <= a * n + a,
    );
  }),
  F("three-item-prices", 0, "a", (r) => {
    const x = r.int(3, 8),
      y = r.int(2, 7),
      z = r.int(4, 9);
    return Q(
      `At a stand, 2 muffins, 1 juice, and 1 salad cost $${2 * x + y + z}; 1 muffin, 2 juices, and 1 salad cost $${x + 2 * y + z}; and 1 muffin, 1 juice, and 2 salads cost $${x + y + 2 * z}. What is the cost, in dollars, of 1 salad?`,
      z,
      [x, y + z, x + y + z],
      `Adding the three costs gives 4 of each item for $${4 * (x + y + z)}, so one of each costs $${x + y + z}. The third order has one more salad than that, so a salad costs ${x + y + 2 * z} − ${x + y + z} = ${z}.`,
      x + y + 2 * z - (x + y + z) === z,
    );
  }),
  F("intercept-ratio", 0, "a", (r) => {
    const k = r.int(2, 4),
      y = r.int(1, 5),
      x = k * r.int(1, 4),
      b = y + x / k;
    return Q(
      `A line in the xy-plane passes through (${x}, ${y}). Its x-intercept and y-intercept are both positive, and the x-coordinate of its x-intercept is ${k} times the y-coordinate of its y-intercept. At what value of x does the line have a y-coordinate of −${b}?`,
      2 * k * b,
      [k * b, 2 * b, -k * b],
      `The slope is −1/${k}, so y = −x/${k} + ${b}. Setting y = −${b} gives x/${k} = ${2 * b} and x = ${2 * k * b}.`,
      near(-x / k + b, y) && near((-2 * k * b) / k + b, -b),
    );
  }),
  F("water-levels-cross", 0, "a", (r) => {
    const d = r.int(2, 4),
      f = r.int(1, 3),
      t = r.int(4, 9),
      h2 = r.int(3, 10),
      gap = (d + f) * t,
      u = r.int(2, 5);
    return Q(
      `The water in one tank is ${h2 + gap} centimeters deep and falls ${d} centimeters per minute. The water in a second tank is ${h2} centimeters deep and rises ${f} ${f === 1 ? "centimeter" : "centimeters"} per minute. How many minutes pass before the second tank's water is ${(d + f) * u} centimeters deeper than the first tank's?`,
      t + u,
      [t, u, t + u + 2],
      `The difference of ${gap} changes by ${d + f} each minute, reaching 0 after ${t} minutes and ${(d + f) * u} the other way after ${u} more, for ${t + u} minutes.`,
      h2 + f * (t + u) - (h2 + gap - d * (t + u)) === (d + f) * u,
    );
  }),
  // ---------- standard ----------
  F("translated-intercept", 0, "s", (r) => {
    const m = r.int(2, 5),
      b = r.int(1, 8),
      h = r.int(1, 4),
      k = r.int(1, 6);
    return Q(
      `The line y = ${m}x + ${b} is translated ${h} ${h === 1 ? "unit" : "units"} to the right and ${k} ${k === 1 ? "unit" : "units"} up. What is the y-coordinate of the y-intercept of the resulting line?`,
      b - m * h + k,
      [b + k, b + m * h + k, b - h + k === b - m * h + k ? b - k : b - h + k],
      `The new line is y = ${m}(x − ${h}) + ${b} + ${k}, so at x = 0, y = ${num(b - m * h + k)}.`,
      m * (0 - h) + b + k === b - m * h + k,
    );
  }),
  F("missing-endpoint", 0, "s", (r) => {
    const a = r.int(-6, 4),
      b = r.int(-5, 6),
      m = r.int(1, 8),
      n = r.int(-4, 5);
    return Q(
      `The midpoint of a segment is (${m}, ${num(n)}), and one endpoint is (${num(a)}, ${num(b)}). What is the sum of the coordinates of the other endpoint?`,
      2 * m - a + 2 * n - b,
      [m + n, a + b + m + n, m - a + n - b === 2 * m - a + 2 * n - b ? m : m - a + n - b],
      `The other endpoint is (${num(2 * m - a)}, ${num(2 * n - b)}), so the sum is ${num(2 * m - a + 2 * n - b)}.`,
      (a + 2 * m - a) / 2 === m && (b + 2 * n - b) / 2 === n,
    );
  }),
  F("both-intercepts", 0, "s", (r) => {
    const a = r.int(2, 6),
      b = r.int(2, 6),
      k = r.int(1, 4),
      c = a * b * k;
    return Q(
      `The graph of ${a}x + ${b}y = ${c} crosses the x-axis at (p, 0) and the y-axis at (0, q). What is the value of p + q?`,
      b * k + a * k,
      [c, a * k, a * b],
      `p = ${c}/${a} = ${b * k} and q = ${c}/${b} = ${a * k}, so p + q = ${(a + b) * k}.`,
      c / a + c / b === (a + b) * k,
    );
  }),
  F("equal-perimeters", 0, "s", (r) => {
    const s = 3 * r.int(2, 6),
      t = (4 * s) / 3,
      d = t - s;
    return Q(
      `A square and an equilateral triangle have equal perimeters. Each side of the triangle is ${d} centimeters longer than each side of the square. What is the perimeter, in centimeters, of the square?`,
      4 * s,
      [s, 3 * s, t],
      `4s = 3(s + ${d}) gives s = ${s}, so the perimeter is ${4 * s}.`,
      4 * s === 3 * (s + d),
    );
  }),
  F("proportion-with-terms", 0, "s", (r) => {
    const a = r.int(2, 5),
      b = a + r.int(1, 3),
      k = r.int(2, 5),
      x = a * k - r.int(1, 3),
      p = a * k - x,
      q = b * k - x;
    return Q(
      `What value of x satisfies (x + ${p})/${a} = (x + ${q})/${b}?`,
      x,
      [x + b, x + a, x - 2],
      `Cross multiplying gives ${b}(x + ${p}) = ${a}(x + ${q}), so ${co(b - a)}x = ${a * q - b * p} and x = ${x}.`,
      (x + p) / a === (x + q) / b,
    );
  }),
  F("positive-integer-solutions", 0, "s", (r) => {
    const a = r.int(2, 5),
      n = r.int(4, 9),
      b = r.int(1, 8),
      c = a * n + b + r.int(0, a - 1);
    return Q(
      `How many positive integers x satisfy ${a}x + ${b} ≤ ${c}?`,
      n,
      [n + 1, n - 1, c - b],
      `${a}x ≤ ${c - b} gives x ≤ ${frac(c - b, a)}, so x can be 1 through ${n}.`,
      a * n + b <= c && a * (n + 1) + b > c,
    );
  }),
  F("difference-of-outputs", 0, "s", (r) => {
    const m = r.int(3, 9),
      b = r.int(1, 20),
      p = r.int(1, 5),
      g = r.int(3, 8);
    return Q(
      `For the function w(x) = ${m}x + ${b}, what is the value of w(${p + g}) − w(${p})?`,
      m * g,
      [m * g + b, g, m * (p + g)],
      `The difference is ${m}(${p + g} − ${p}) = ${m * g}.`,
      m * (p + g) + b - (m * p + b) === m * g,
    );
  }),
  F("elimination-sum", 0, "s", (r) => {
    const x = r.int(2, 8),
      y = r.int(1, 7),
      a = r.int(2, 5),
      b = r.int(2, 5);
    return Q(
      `In the system of equations ${a}x + ${b}y = ${a * x + b * y} and ${a + 1}x + ${b + 1}y = ${(a + 1) * x + (b + 1) * y}, what is the value of x + y?`,
      x + y,
      [x, y, a * x + b * y],
      `Subtracting the first equation from the second gives x + y = ${x + y}.`,
      (a + 1) * x + (b + 1) * y - a * x - b * y === x + y,
    );
  }),
  F("bulk-price", 0, "s", (r) => {
    const n = 10 * r.int(1, 3),
      p = r.int(4, 9),
      d = r.int(1, 2),
      extra = r.int(5, 15),
      total = n * p + extra * (p - d);
    return Q(
      `A supplier charges $${p} for each of the first ${n} mugs in an order and $${p - d} for each additional mug. An order cost $${total}. How many mugs were ordered?`,
      n + extra,
      [
        extra,
        Math.round(total / p) === n + extra ? n + extra + 3 : Math.round(total / p),
        n + extra + 1,
      ],
      `The first ${n} mugs cost $${n * p}. The other $${total - n * p} pays for ${extra} mugs, so ${n + extra} were ordered.`,
      n * p + extra * (p - d) === total,
    );
  }),
  F("fahrenheit-change", 0, "s", (r) => {
    const c = 5 * r.int(2, 9);
    return Q(
      `Temperatures in degrees Fahrenheit and Celsius are related by F = (9/5)C + 32. If the temperature rises by ${c} degrees Celsius, by how many degrees Fahrenheit does it rise?`,
      (9 * c) / 5,
      [(9 * c) / 5 + 32, (5 * c) / 9 === Math.floor((5 * c) / 9) ? (5 * c) / 9 : c + 32, c],
      `A change of ${c} in C changes F by (9/5)(${c}) = ${(9 * c) / 5}.`,
      near((9 / 5) * c, (9 * c) / 5),
    );
  }),
  F("slope-from-intercepts", 0, "s", (r) => {
    const m = r.int(2, 5),
      p = r.int(1, 5);
    return Q(
      `A line has x-intercept (${p}, 0) and y-intercept (0, ${num(-m * p)}). What is the y-coordinate of the point on the line where x = ${p + 3}?`,
      3 * m,
      [m, -m * p + 3, m * (p + 3)],
      `The slope is ${m * p}/${p} = ${m}, so at 3 units past the x-intercept, y = ${3 * m}.`,
      m * (p + 3) - m * p === 3 * m,
    );
  }),
  F("part-of-number", 0, "s", (r) => {
    const k = r.int(2, 6),
      x = 12 * k,
      b = r.int(2, 9),
      v = x / 3 + x / 4 - b;
    return Q(
      `When ${b} is subtracted from the sum of one-third of a number and one-fourth of the same number, the result is ${v}. What is the number?`,
      x,
      [12 * (k + 1), v + b, 7 * k],
      `(7/12)n − ${b} = ${v} gives (7/12)n = ${v + b}, so n = ${x}.`,
      x / 3 + x / 4 - b === v,
    );
  }),
  // ---------- foundation ----------
  F("two-step", 0, "f", (r) => {
    const a = r.int(3, 9),
      x = r.int(3, 9),
      b = r.int(4, 15);
    return Q(
      `What value of x makes the equation ${a}x + ${b} = ${a * x + b} true?`,
      x,
      [x + 2, x - 1, a * x],
      `${a}x = ${a * x}, so x = ${x}.`,
      a * x + b - b === a * x,
    );
  }),
  F("linear-value", 0, "f", (r) => {
    const m = r.int(3, 9),
      b = r.int(2, 15),
      x = r.int(4, 9);
    return Q(
      `A plant that is ${b} centimeters tall grows ${m} centimeters each week. How tall, in centimeters, is the plant after ${x} weeks?`,
      m * x + b,
      [m * x, m + b + x, (m + b) * x],
      `${b} + ${m}(${x}) = ${m * x + b}.`,
      b + m * x === m * x + b,
    );
  }),
  F("given-one-variable", 0, "f", (r) => {
    const a = r.int(2, 5),
      b = r.int(2, 5),
      x = r.int(2, 6),
      y = r.int(2, 7);
    return Q(
      `If ${a}x + ${b}y = ${a * x + b * y} and x = ${x}, what is the value of y?`,
      y,
      [y + 1, b * y, y + x],
      `${a * x} + ${b}y = ${a * x + b * y}, so ${b}y = ${b * y} and y = ${y}.`,
      (a * x + b * y - a * x) / b === y,
    );
  }),
  F("inequality-check", 0, "f", (r) => {
    const a = r.int(2, 5),
      n = r.int(4, 9),
      b = a * n;
    return Q(
      `What is the greatest integer x for which ${a}x < ${b + 1}?`,
      n,
      [n + 1, n - 1, b],
      `x < ${frac(b + 1, a)}, so the greatest integer is ${n}.`,
      a * n < b + 1 && a * (n + 1) >= b + 1,
    );
  }),
];

const ADVANCED: ShapeFamily[] = [
  F("shared-cost", 1, "a", (r) => {
    const n = r.int(6, 12),
      k = r.int(1, 3),
      p = k * r.int(2, 5),
      C = (p * n * (n - k)) / k;
    return Q(
      `A group agreed to share equally the $${C} cost of a cabin. When ${k === 1 ? "one member" : `${k} members`} could not go, the cost for each of the others rose by $${p}. How many people were in the group originally?`,
      n,
      [n - k, n + k, n + 1 === n + k ? n + 2 : n + 1],
      `${C}/(n − ${k}) − ${C}/n = ${p} gives n² − ${co(k)}n − ${(C * k) / p} = 0, so n = ${n}.`,
      near(C / (n - k) - C / n, p),
    );
  }),
  F("intersection-heights", 1, "a", (r) => {
    const p = r.int(1, 3),
      q = p + r.int(2, 5),
      s = p + q,
      m = r.int(2, 4),
      d = r.int(1, 6),
      B = m - s,
      c = p * q + d;
    const middle = B === 0 ? "" : B < 0 ? ` − ${co(-B)}x` : ` + ${co(B)}x`;
    return Q(
      `The graphs of y = x²${middle} + ${c} and y = ${m}x + ${d} intersect at two points. What is the sum of the y-coordinates of the two points?`,
      m * s + 2 * d,
      [s, m * s + d, m * s + 2 * d + m],
      `Setting the expressions equal gives x² − ${s}x + ${p * q} = 0, whose roots have sum ${s}. The y-sum is ${m}(${s}) + 2(${d}) = ${m * s + 2 * d}.`,
      p * p + B * p + c === m * p + d && q * q + B * q + c === m * q + d,
    );
  }),
  F("shifted-zeros-product", 1, "a", (r) => {
    const a = r.int(3, 9),
      b = a + r.int(1, 5),
      c = r.int(1, 2);
    return Q(
      `The graph of f(x) = x² − ${a + b}x + ${a * b} in the xy-plane is translated ${c} ${c === 1 ? "unit" : "units"} to the left to form the graph of the function g. What is the product of the zeros of g?`,
      (a - c) * (b - c),
      reviewedWrong((a - c) * (b - c), [a * b, (a + c) * (b + c), a * b - c]),
      `A left shift gives g(x) = f(x + ${c}). Its constant term is ${c * c} − ${a + b}(${c}) + ${a * b} = ${(a - c) * (b - c)}. Since the leading coefficient is 1, this constant is the product of the zeros.`,
      a - c + c === a,
    );
  }),
  F("four-solutions-squares", 1, "a", (r) => {
    const b = r.int(2, 7),
      a = b + r.int(2, 8);
    return Q(
      `The graph of y = |x² − ${a}| in the xy-plane intersects the horizontal line y = ${b} at four points. What is the sum of the squares of the x-coordinates of the four points?`,
      4 * a,
      [2 * a, 4 * b, 4 * a + 4 * b],
      `x² = ${a + b} or x² = ${a - b}. Each value of x² comes from two solutions, so the sum is 2(${a + b}) + 2(${a - b}) = ${4 * a}.`,
      2 * (a + b) + 2 * (a - b) === 4 * a && a > b,
    );
  }),
  F("combined-powers", 1, "a", (r) => {
    const x = r.int(2, 4),
      g = r.int(2, 3),
      b = r.int(2, 3),
      N = b ** (x + g) - b ** x;
    return Q(
      `The values of two exponential expressions differ as shown: ${b}^(x + ${g}) − ${b}^x = ${N}. For the value of x that satisfies this equation, what is the value of ${b}^(2x)?`,
      b ** (2 * x),
      [2 * b ** x, b ** x, N * N],
      `${b}^x(${b ** g} − 1) = ${N}, so ${b}^x = ${N / (b ** g - 1)} and ${b}^(2x) = ${b ** (2 * x)}.`,
      N / (b ** g - 1) === b ** x,
    );
  }),
  F("quotient-form", 1, "a", (r) => {
    const d = r.int(2, 5),
      e = r.int(1, 6),
      R = r.int(3, 15),
      b = d + e,
      c = d * e + R;
    return Q(
      `When the polynomial x² + ${b}x + ${c} is divided by x + ${d}, the result can be written in the form x + p + q/(x + ${d}), where p and q are constants and x ≠ −${d}. What is the value of p + q?`,
      e + R,
      [R, b + c, e + c],
      `(x + ${d})(x + ${e}) = x² + ${b}x + ${d * e}, so p = ${e} and q = ${c} − ${d * e} = ${R}. The sum is ${e + R}.`,
      d * e + R === c && d + e === b,
    );
  }),
  F("fixed-points", 1, "a", (r) => {
    const p = -r.int(1, 3),
      q = r.int(6, 10),
      c = r.int(1, 2),
      s = p + q,
      e = s - c,
      b = -p * q;
    return Q(
      `The function f is defined by f(x) = (${co(c)}x + ${b})/(x − ${e}) for x ≠ ${e}. There are two values of x for which the output of f is equal to its input. What is the sum of these two values?`,
      s,
      [e, b, s + e],
      `${co(c)}x + ${b} = x² − ${co(e)}x gives x² − ${s}x − ${b} = 0, so the sum of the solutions is ${s}.`,
      [p, q].every((x) => near((c * x + b) / (x - e), x)),
    );
  }),
  F("fence-along-wall", 1, "a", (r) => {
    const k = r.int(5, 14),
      L = 4 * k;
    return Q(
      `A rectangular pen is built against a long wall, so that fencing is needed for only three sides. If ${L} meters of fencing are used, what is the greatest possible area of the pen, in square meters?`,
      2 * k * k,
      [k * k, 4 * k * k, 3 * k * k],
      `With the two equal sides of length x, the area is x(${L} − 2x), which is greatest when x = ${k}. The area is ${k}(${2 * k}) = ${2 * k * k}.`,
      [k - 1, k + 1].every((x) => x * (L - 2 * x) < 2 * k * k),
    );
  }),
  F("catching-up-doubling", 1, "a", (r) => {
    const [p, q] = r.pick([
        [2, 3],
        [3, 4],
        [2, 4],
        [3, 6],
        [4, 6],
      ] as const),
      k = r.int(1, 3),
      t = (k * p * q) / (q - p),
      A = 10 * r.int(3, 9);
    return Q(
      `One colony of bacteria begins with ${A} cells and doubles every ${p} hours. Another begins with ${A * 2 ** k} cells and doubles every ${q} hours. After how many hours do the colonies have equal numbers of cells?`,
      t,
      [k * p, k * (q - p) === t ? t + 1 : k * (q - p), t + p],
      `${A}(2^(t/${p})) = ${A * 2 ** k}(2^(t/${q})) gives t/${p} = ${k} + t/${q}, so t = ${t}.`,
      near(t / p, k + t / q),
    );
  }),
  F("values-at-opposites", 1, "a", (r) => {
    const p = r.int(-5, 5) || 2,
      q = r.int(-4, 6),
      x = r.int(2, 5),
      P = (t: number) => t * t + p * t + q;
    return Q(
      `The graph of the polynomial function P(x) = x² + bx + c, where b and c are constants, passes through the points (1, ${num(P(1))}) and (−1, ${num(P(-1))}) in the xy-plane. What is the value of P(${x})?`,
      P(x),
      [P(-x), P(x) + p, P(1) + P(-1) === P(x) ? P(x) + 3 : P(1) + P(-1)],
      `Subtracting gives 2b = ${num(P(1) - P(-1))}, so b = ${num(p)}. Adding gives 2 + 2c = ${num(P(1) + P(-1))}, so c = ${num(q)}. Then P(${x}) = ${num(P(x))}.`,
      (P(1) - P(-1)) / 2 === p && (P(1) + P(-1) - 2) / 2 === q,
    );
  }),
  F("reciprocal-roots", 1, "a", (r) => {
    const a = r.int(2, 4),
      p = r.int(1, 4),
      q = r.int(2, 6),
      b = a * (p + q),
      c = a * p * q;
    return Q(
      `The graph of y = ${a}x² − ${b}x + ${c} in the xy-plane crosses the x-axis at two points, (r, 0) and (s, 0). What is the sum of the reciprocals of r and s?`,
      frac(p + q, p * q),
      [
        frac(p * q, p + q) === frac(p + q, p * q) ? "7/2" : frac(p * q, p + q),
        `${p + q}`,
        frac(p + q, a * p * q),
      ],
      `1/r + 1/s = (r + s)/(rs) = (${b}/${a})/(${c}/${a}) = ${frac(p + q, p * q)}.`,
      near(1 / p + 1 / q, (p + q) / (p * q)),
    );
  }),
  F("facing-parabolas", 1, "a", (r) => {
    const t = r.int(2, 7),
      a = r.int(1, 2 * t * t - 1),
      b = 2 * t * t - a;
    return Q(
      `The graphs of y = x² − ${a} and y = ${b} − x² intersect at two points in the xy-plane. What is the distance between the two points?`,
      2 * t,
      [t, 2 * t * t, t * t],
      `x² − ${a} = ${b} − x² gives x² = ${t * t}, so x = ±${t}. Both points have the same y-coordinate, so the distance is ${2 * t}.`,
      2 * t * t === a + b,
    );
  }),
  F("factorable-count", 1, "a", (r) => {
    const c = r.pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 48]);
    const n = Array.from({ length: c }, (_, i) => i + 1).filter(
      (d) => c % d === 0 && d * d <= c,
    ).length;
    return Q(
      `For how many positive integers k can x² + kx + ${c} be written as (x + m)(x + n), where m and n are positive integers?`,
      n,
      [n + 1, 2 * n, n + 2],
      `mn = ${c} with m ≤ n has ${n} pairs, and each pair gives a different value of k = m + n.`,
      new Set(
        Array.from({ length: c }, (_, i) => i + 1)
          .filter((d) => c % d === 0)
          .map((d) => d + c / d),
      ).size === n,
    );
  }),
  F("missing-square-term", 1, "a", (r) => {
    const a = r.int(2, 5),
      m = r.int(2, 9),
      c = m + a * a;
    return Q(
      `The expression (x + ${a})(x² + bx + c), where b and c are constants, is expanded and like terms are combined. The result is x³ + ${m}x + k, with no x² term. What is the value of k?`,
      a * c,
      [c, a * m, c + a],
      `The x² terms cancel, so b = −${a}. The x terms give c − ${a * a} = ${m}, so c = ${c} and k = ${a}(${c}) = ${a * c}.`,
      c + a * -a === m,
    );
  }),
  F("backward-growth", 1, "a", (r) => {
    const [n, d] = r.pick([
        [11, 10],
        [12, 10],
        [15, 10],
      ] as const),
      k = r.int(3, 12),
      P0 = 100 * k * 2,
      P1 = (P0 * n) / d,
      P2 = (P1 * n) / d;
    return Q(
      `An account earns the same percent interest each year, and then a $${20} fee is deducted. Its balance after the first fee was $${P1 - 20}, and after the second fee it was $${P2 - (20 * n) / d - 20}. No deposits or withdrawals were made. What was the original balance, in dollars?`,
      P0,
      reviewedWrong(P0, [P1 - (P2 - P1) === P0 ? P0 + 50 : P1 - (P2 - P1), P2 - P1, P0 - 100]),
      `Let the annual multiplier be r. Then r(${P1 - 20}) − 20 = ${P2 - (20 * n) / d - 20}, so r = ${n / d}. Before the first fee the balance was ${P1}, so the initial balance was ${P1}/${n / d} = ${P0}.`,
      near((P1 - 20) * (n / d) - 20, P2 - (20 * n) / d - 20) && near(P1 / (n / d), P0),
    );
  }),
  F("equal-heights-peak", 1, "a", (r) => {
    const a = r.int(1, 3),
      b = a + 2 * r.int(1, 3),
      s = a + b;
    return Q(
      `An object is launched from the ground, and its height in meters t seconds later is modeled by h(t) = −5t² + vt, where v is a constant. The object is at the same height at t = ${a} and t = ${b}. What is the object's maximum height, in meters?`,
      (5 * s * s) / 4,
      [5 * a * b, (5 * s) / 2, 5 * s * s],
      `The maximum is midway between, at t = ${s / 2}, and −5t² + vt = −5t(t − ${s}), so the maximum height is 5(${s / 2})(${s / 2}) = ${(5 * s * s) / 4}.`,
      -5 * a * a + 5 * s * a === -5 * b * b + 5 * s * b,
    );
  }),
  F("square-gap-product", 1, "a", (r) => {
    const y = r.int(2, 8),
      d = r.int(2, 5),
      x = y + d;
    return Q(
      `The areas of two squares differ by ${x * x - y * y} square centimeters, and a side of the larger square is ${d} centimeters longer than a side of the smaller. What is the area, in square centimeters, of a rectangle whose sides are equal to one side of each square?`,
      x * y,
      [x + y, x * x - y * y - d, x * y + d],
      `With sides x and y, x + y = ${x * x - y * y}/${d} = ${x + y}, so x = ${x}, y = ${y}, and the area is ${x * y}.`,
      (x * x - y * y) / d === x + y,
    );
  }),
  F("always-positive-count", 1, "a", (r) => {
    const m = r.int(2, 7);
    return Q(
      `For some values of the constant k, the graph of y = x² + kx + ${m * m} in the xy-plane lies entirely above the x-axis. For how many integer values of k is this true?`,
      4 * m - 1,
      [4 * m, 4 * m + 1, 2 * m - 1],
      `The discriminant k² − ${4 * m * m} must be negative, so −${2 * m} < k < ${2 * m}, which gives ${4 * m - 1} integers.`,
      Array.from({ length: 80 }, (_, i) => i - 40).filter((k) => k * k < 4 * m * m).length ===
        4 * m - 1,
    );
  }),
  F("symmetric-quadratic", 1, "a", (r) => {
    const a = r.int(1, 3),
      w = r.int(1, 3),
      h = r.int(2, 6),
      n = r.int(-5, 4),
      p = h - w,
      q = h + w,
      t = h + w + r.int(1, 3),
      f = (x: number) => a * (x - h) ** 2 + n;
    return Q(
      `The quadratic function f has a minimum value of ${num(n)}, and f(${p}) = f(${q}) = ${num(f(p))}. What is the value of f(${t})?`,
      f(t),
      [f(t) - n === f(t) ? f(t) + 1 : f(t) - n, f(q) + a, f(t) + a * 2],
      `The minimum occurs at x = ${h}. From f(${q}), a(${w * w}) = ${f(p) - n}, so a = ${a}. Then f(${t}) = ${a}(${(t - h) ** 2}) ${sg(n)} = ${num(f(t))}.`.replace(
        " + 0 =",
        " =",
      ),
      f(p) === f(q) && f(h) === n,
    );
  }),
  F("solution-pair-substitution", 1, "a", (r) => {
    const p = r.int(2, 4),
      q = p + r.int(1, 3),
      P = p * p,
      K = q * q;
    return Q(
      `The equation x − ${p + q}√x + ${p * q} = 0 has exactly two real solutions, each of which is a perfect square. What is the sum of the two real solutions to the equation?`,
      P + K,
      [p + q, p * q, (p + q) ** 2],
      `With u = √x, u² − ${p + q}u + ${p * q} = 0, so u = ${p} or u = ${q}. Then x = ${P} or x = ${K}, and the sum is ${P + K}.`,
      near(P - (p + q) * p + p * q, 0) && near(K - (p + q) * q + p * q, 0),
    );
  }),
  F("profit-line-parabola", 1, "a", (r) => {
    const a = r.int(2, 4),
      x = r.int(6, 12),
      c = r.int(10, 30),
      p = c + 2 * a * x,
      F0 = a * r.int(10, 20),
      best = a * x * x - F0;
    return Q(
      `A shop that sells n lamps in a day charges ${p} − ${a}n dollars for each lamp. Each lamp costs the shop $${c}, and daily expenses are $${F0}. What is the shop's greatest possible daily profit, in dollars?`,
      best,
      [a * x * x, best - c, x * (p - a * x)],
      `Profit is n(${p} − ${a}n) − ${c}n − ${F0} = −${a}n² + ${p - c}n − ${F0}, greatest at n = ${x}, where it is ${best}.`,
      [x - 1, x + 1].every((n) => n * (p - a * n) - c * n - F0 < best) &&
        x * (p - a * x) - c * x - F0 === best,
    );
  }),
  // ---------- standard ----------
  F("product-from-squares", 1, "s", (r) => {
    const y = r.int(2, 6),
      d = r.int(1, 5),
      x = y + d,
      s = x * x + y * y;
    return Q(
      `If x − y = ${d} and x² + y² = ${s}, what is the value of xy?`,
      x * y,
      [s - d * d, s, x + y],
      `(x − y)² = x² + y² − 2xy, so ${d * d} = ${s} − 2xy and xy = ${x * y}.`,
      s - 2 * x * y === d * d,
    );
  }),
  F("cube-root-equation", 1, "s", (r) => {
    const c = r.int(2, 4),
      a = r.int(2, 5),
      x = r.pick([1, 3, 5, 7]),
      b = c ** 3 - a * x;
    return Q(
      `What is the solution to the equation ∛(${a}x ${sg(b)}) = ${c}?`,
      x,
      [c ** 3, x + 3, x + c],
      `${a}x ${sg(b)} = ${c ** 3}, so x = ${x}.`,
      a * x + b === c ** 3 && b !== 0,
    );
  }),
  F("radical-conjugates", 1, "s", (r) => {
    const b = r.pick([2, 3, 5, 6, 7]),
      a = b + r.pick([4, 6, 8, 10]);
    return Q(
      `What is the value of (√${a} + √${b})(√${a} − √${b})?`,
      a - b,
      [a + b, a * b, a - b + 2],
      `The product is (√${a})² − (√${b})² = ${a} − ${b} = ${a - b}.`,
      near((Math.sqrt(a) + Math.sqrt(b)) * (Math.sqrt(a) - Math.sqrt(b)), a - b),
    );
  }),
  F("perfect-square-constant", 1, "s", (r) => {
    const h = r.int(3, 10),
      c = r.int(1, 15);
    return Q(
      `The expression x² − ${2 * h}x + ${h * h + c} can be written as (x − h)² + k, where h and k are constants. What is the value of h + k?`,
      h + c,
      [c, h * h + c, 2 * h + c],
      `x² − ${2 * h}x + ${h * h} = (x − ${h})², so k = ${c} and h + k = ${h + c}.`,
      (0 - h) ** 2 + c === h * h + c,
    );
  }),
  F("sum-of-solutions", 1, "s", (r) => {
    const a = r.int(2, 4),
      s = r.int(3, 9),
      p = r.int(1, s - 1),
      c = a * p * (s - p);
    return Q(
      `What is the sum of the solutions to the equation ${a}x² − ${a * s}x + ${c} = 0?`,
      s,
      [a * s, p * (s - p) === s ? s + 1 : p * (s - p), -s],
      `Dividing by ${a} gives x² − ${s}x + ${c / a} = 0, so the sum of the solutions is ${s}.`,
      a * p * p - a * s * p + c === 0,
    );
  }),
  F("substitute-negative", 1, "s", (r) => {
    const a = r.int(2, 5),
      b = r.int(2, 7),
      c = r.int(1, 9);
    return Q(
      `If p(x) = ${a}x³ − ${b}x² + ${c}, what is the value of p(−1)?`,
      -a - b + c,
      [a - b + c, -a + b + c, a + b + c],
      `${a}(−1) − ${b}(1) + ${c} = ${num(-a - b + c)}.`,
      a * (-1) ** 3 - b * (-1) ** 2 + c === -a - b + c,
    );
  }),
  F("greatest-common-factor", 1, "s", (r) => {
    const a = r.int(2, 6),
      k = r.int(3, 9),
      b = r.int(2, 7);
    return Q(
      `The expression ${a}x³ + ${a * k}x² − ${a * b}x is equivalent to ${a}x(x² + mx − n), where m and n are constants. What is the value of m + n?`,
      k + b,
      [a * (k + b), k - b === k + b ? 1 : k - b, k * b],
      `Dividing each term by ${a}x gives x² + ${k}x − ${b}, so m + n = ${k + b}.`,
      a * k - a * b === a * (k - b),
    );
  }),
  F("fraction-power", 1, "s", (r) => {
    const b = r.int(2, 5),
      n = r.pick([2, 3]),
      m = n === 2 ? 3 : 2;
    return Q(
      `What is the value of ${b ** n}^(${m}/${n})?`,
      b ** m,
      [b * m, (b ** n * m) / n === b ** m ? b ** m + 1 : Math.round((b ** n * m) / n), b],
      `${b ** n}^(1/${n}) = ${b}, and ${b}^${m} = ${b ** m}.`,
      near((b ** n) ** (m / n), b ** m),
    );
  }),
  F("exponential-plus-constant", 1, "s", (r) => {
    const a = r.int(2, 9),
      b = r.int(2, 4),
      c = r.int(3, 12);
    return Q(
      `The graph of y = ${a}(${b}^x) + ${c} in the xy-plane crosses the y-axis at (0, k). What is the value of k?`,
      a + c,
      [a * b + c, c, a],
      `At x = 0, y = ${a}(1) + ${c} = ${a + c}.`,
      a * b ** 0 + c === a + c,
    );
  }),
  F("divide-monomials", 1, "s", (r) => {
    const k = r.int(2, 6),
      d = r.int(2, 5),
      p = r.int(5, 9),
      q = r.int(2, 4);
    return Q(
      `For x ≠ 0, the expression ${k * d}x^${p}/(${d}x^${q}) is equivalent to kx^n, where k and n are constants. What is the value of k + n?`,
      k + p - q,
      [k * d + p - q, k + p + q, k * (p - q)],
      `${k * d}/${d} = ${k} and ${p} − ${q} = ${p - q}, so k + n = ${k + p - q}.`,
      p - q > 0,
    );
  }),
  F("isolate-radical", 1, "s", (r) => {
    const c = r.int(3, 8),
      a = r.int(2, 7),
      m = r.int(2, 4);
    return Q(
      `What value of x satisfies ${m}√x − ${a} = ${m * c - a}?`,
      c * c,
      [c, m * c, c * c + a],
      `${m}√x = ${m * c}, so √x = ${c} and x = ${c * c}.`,
      m * c - a === m * Math.sqrt(c * c) - a,
    );
  }),
  F("reciprocal-sum", 1, "s", (r) => {
    const x = 6 * r.int(1, 5);
    return Q(
      `What is the solution to the equation 1/x + 1/(2x) = ${frac(3, 2 * x)}?`,
      x,
      [2 * x, x / 2, x + 3],
      `The left side equals 3/(2x), so 2x = ${2 * x} and x = ${x}.`,
      near(1 / x + 1 / (2 * x), 3 / (2 * x)),
    );
  }),
  F("growth-factor", 1, "s", (r) => {
    const p = r.int(2, 18),
      t = r.int(3, 9),
      a = 100 * r.int(2, 9);
    return Q(
      `A function of the form f(t) = ${a}(b^t) models a quantity that increases by ${p}% each year, where t is the number of years. What is the value of 100b?`,
      100 + p,
      [p, 100 - p, 100 + p + t],
      `An increase of ${p}% multiplies the quantity by ${(100 + p) / 100}, so 100b = ${100 + p}.`,
      near(100 * (1 + p / 100), 100 + p),
    );
  }),
  F("vertex-y", 1, "s", (r) => {
    const h = r.int(1, 6),
      c = r.int(-5, 12);
    return Q(
      `What is the minimum value of the function f(x) = x² − ${2 * h}x${c ? ` ${sg(c)}` : ""}?`,
      c - h * h,
      [c, h, c + h * h],
      `f(x) = (x − ${h})² ${sg(c - h * h)}, so the minimum value is ${num(c - h * h)}.`.replace(
        " + 0,",
        ",",
      ),
      h * h - 2 * h * h + c === c - h * h,
    );
  }),
  F("two-more-area", 1, "s", (r) => {
    const w = r.int(4, 11),
      d = r.int(2, 7);
    return Q(
      `The length of a rectangular card is ${d} centimeters more than its width, and its area is ${w * (w + d)} square centimeters. What is the perimeter of the card, in centimeters?`,
      4 * w + 2 * d,
      [2 * w + d, w * 4, w + d],
      `w(w + ${d}) = ${w * (w + d)} gives w = ${w}, so the perimeter is 2(${w} + ${w + d}) = ${4 * w + 2 * d}.`,
      w * w + d * w === w * (w + d),
    );
  }),
  F("same-output", 1, "s", (r) => {
    const a = r.int(2, 8),
      c = r.int(1, 9);
    return Q(
      `The function f is defined by f(x) = x² − ${2 * a}x + ${c}. If f(k) = f(0) and k is not 0, what is the value of k?`,
      2 * a,
      [a, -2 * a, c],
      `k² − ${2 * a}k = 0 gives k = 0 or k = ${2 * a}.`,
      (2 * a) ** 2 - 2 * a * (2 * a) === 0,
    );
  }),
  F("compose-in-order", 1, "s", (r) => {
    const a = r.int(2, 4),
      b = r.int(1, 6),
      x = r.int(1, 4),
      f = a * x - b;
    return Q(
      `If f(x) = ${a}x − ${b} and g(x) = x² + x, what is the value of g(f(${x}))?`,
      f * f + f,
      [f, a * (x * x + x) - b, f * f + f + 2],
      `f(${x}) = ${num(f)}, so g(${num(f)}) = ${f * f} ${sg(f)} = ${f * f + f}.`.replace(
        "+ 0 =",
        "=",
      ),
      f * (f + 1) === f * f + f,
    );
  }),
  F("zero-of-rational", 1, "s", (r) => {
    const a = r.int(2, 8),
      b = a + r.int(1, 6);
    return Q(
      `For which positive value of x is the expression (x² − ${a * a})/(x + ${b}) equal to 0?`,
      a,
      [b, a * a, a + 1],
      `A fraction is 0 when its numerator is 0, so x² = ${a * a}, and the positive value is ${a}.`,
      a * a - a * a === 0,
    );
  }),
  // ---------- foundation ----------
  F("square-of-sum-value", 1, "f", (r) => {
    const a = r.int(2, 6),
      x = r.int(1, 5);
    return Q(
      `What is the value of (x + ${a})² when x = ${x}?`,
      (x + a) ** 2,
      [x * x + a * a, 2 * (x + a), x + a],
      `(${x + a})² = ${(x + a) ** 2}.`,
      (x + a) ** 2 > x * x + a * a,
    );
  }),
  F("positive-root-simple", 1, "f", (r) => {
    const a = r.int(4, 12),
      b = r.int(1, 9);
    return Q(
      `What positive number x satisfies x² + ${b} = ${a * a + b}?`,
      a,
      [a * a, a + b, a + 1],
      `x² = ${a * a}, so x = ${a}.`,
      a * a + b - b === a * a,
    );
  }),
  F("power-product", 1, "f", (r) => {
    const a = r.int(2, 6),
      b = r.int(2, 6);
    return Q(
      `If x^${a} · x^${b} = x^n for all x > 1, what is the value of n?`,
      a + b,
      [a * b === a + b ? a * b + 2 : a * b, a + b + 1, Math.abs(a - b)],
      `The exponents are added: ${a} + ${b} = ${a + b}.`,
      2 ** a * 2 ** b === 2 ** (a + b),
    );
  }),
  F("exponential-value", 1, "f", (r) => {
    const a = r.int(2, 9),
      b = r.int(2, 3),
      x = r.int(2, 4);
    return Q(
      `If g(x) = ${a}(${b}^x), what is the value of g(${x})?`,
      a * b ** x,
      [a * b * x === a * b ** x ? a * b * x + 2 : a * b * x, (a * b) ** 2, a + b ** x],
      `${a}(${b ** x}) = ${a * b ** x}.`,
      a * b ** x > 0,
    );
  }),
];

const GEOMETRY: ShapeFamily[] = [
  F("trapezoid-area", 3, "s", (r) => {
    const a = r.int(4, 9),
      b = a + 2 * r.int(1, 5),
      h = r.int(4, 9);
    return Q(
      `A trapezoid has parallel sides of length ${a} and ${b}, and its area is ${((a + b) * h) / 2}. What is the distance between the parallel sides?`,
      h,
      [h + 2, a + b, (a + b) / 2 === h ? h + 1 : (a + b) / 2],
      `(${a} + ${b})h/2 = ${((a + b) * h) / 2}, so h = ${h}.`,
      ((a + b) / 2) * h === ((a + b) * h) / 2,
    );
  }),
  F("shadow-height", 3, "s", (r) => {
    const s = r.int(2, 4),
      k = r.int(3, 8),
      p = r.int(2, 5);
    return Q(
      `A vertical stick ${p} meters tall casts a shadow ${s} meters long. At the same time, a tree on level ground casts a shadow ${s * k} meters long. How tall is the tree, in meters?`,
      p * k,
      [s * k, p + s * k - s === p * k ? p * k + 2 : p + s * k - s, p * k + p],
      `The triangles are similar, so the height is ${p} × ${s * k}/${s} = ${p * k}.`,
      near((p / s) * s * k, p * k),
    );
  }),
  F("diameter-endpoints", 3, "s", (r) => {
    const [a, b, c] = r.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
      ] as const),
      x = r.int(-4, 4),
      y = r.int(-4, 4);
    return Q(
      `In the xy-plane, (${num(x - a)}, ${num(y - b)}) and (${num(x + a)}, ${num(y + b)}) are the endpoints of a diameter of a circle. What is the radius of the circle?`,
      c,
      [2 * c, c * c, a + b],
      `The diameter is √(${(2 * a) ** 2} + ${(2 * b) ** 2}) = ${2 * c}, so the radius is ${c}.`,
      a * a + b * b === c * c,
    );
  }),
  F("angle-sum-missing", 3, "s", (r) => {
    const x = r.int(80, 115),
      y = r.int(70, 110),
      z = r.int(60, 100);
    return Q(
      `Three interior angles of a quadrilateral measure ${x}°, ${y}°, and ${z}°. What is the measure, in degrees, of the fourth interior angle?`,
      360 - x - y - z,
      [x + y + z - 180, 540 - x - y - z, 360 - x - y],
      `The angles have a sum of 360°, so the fourth is ${360 - x - y - z}°.`,
      x + y + z < 360,
    );
  }),
  F("cylinder-scale", 3, "s", (r) => {
    const V = 10 * r.int(3, 12),
      k = r.int(2, 4);
    return Q(
      `A cylinder has a volume of ${V} cubic centimeters. A second cylinder has the same height, and its radius is ${k} times as long. What is the volume, in cubic centimeters, of the second cylinder?`,
      V * k * k,
      [V * k, V * k ** 3, V + k],
      `The volume is multiplied by ${k}² = ${k * k}, so it is ${V * k * k}.`,
      V * k ** 2 === V * k * k,
    );
  }),
];

export const V11_MATH: ShapeFamily[] = [
  ...ALGEBRA,
  ...ADVANCED,
  ...GEOMETRY,
  ...V11_MATH_DATA,
  ...V11_MATH_MORE,
];
