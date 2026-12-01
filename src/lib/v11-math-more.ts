import type { ShapeFamily } from "./sat-style-math-families";
import { F, Q, bars, frac, near, num, table } from "./v11-kit";
import { reviewedWrong, wholeNumbers } from "./v11-math-data";

/** Families for the places in the v11 cycle that still ran short. */
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
] as const;
export const V11_MATH_MORE: ShapeFamily[] = [
  // ---------- Advanced Math ----------
  F("handshake-style", 1, "s", (r) => {
    const n = r.int(7, 16);
    return Q(
      `In a chess league, every player plays every other player exactly once, for a total of n(n − 1)/2 games among n players. If ${(n * (n - 1)) / 2} games are played, how many players are in the league?`,
      n,
      [n - 1, n + 2, (n * (n - 1)) / 2 === n ? n + 5 : n + 1],
      `n(n − 1) = ${n * (n - 1)} gives (n − ${n})(n + ${n - 1}) = 0, so n = ${n}.`,
      n * n - n === n * (n - 1),
    );
  }),
  F("stopping-distance", 1, "s", (r) => {
    const k = r.int(2, 5),
      v = 10 * r.int(3, 7),
      m = r.int(2, 3);
    return Q(
      `The distance a sled slides is proportional to the square of its speed. A sled moving at ${v} units per second slides ${k * 10} meters. How many meters does a sled moving at ${m * v} units per second slide?`,
      k * 10 * m * m,
      [k * 10 * m, k * 10 * m + v, k * 10 * m ** 3],
      `Multiplying the speed by ${m} multiplies the distance by ${m * m}, so the distance is ${k * 10 * m * m}.`,
      near(k * 10 * ((m * v) / v) ** 2, k * 10 * m * m),
    );
  }),
  F("inverse-variation", 1, "s", (r) => {
    const x = r.int(2, 6),
      y = r.int(6, 12),
      z = r.pick([2, 3]);
    return Q(
      `For a gas kept at a constant temperature, the product of pressure and volume is constant. The volume is ${x * z * y} liters when the pressure is ${x} units. What is the volume, in liters, when the pressure is ${x * z} units?`,
      x * y,
      [x * z * y * z, x * z * y - x, x * y + z],
      `The product is ${x * x * z * y}, so the volume is ${x * x * z * y}/${x * z} = ${x * y}.`,
      x * (x * z * y) === x * z * (x * y),
    );
  }),
  F("tile-border", 1, "s", (r) => {
    const n = r.int(5, 12);
    return Q(
      `A square floor is covered by n rows of n identical square tiles. The tiles along the four edges are gray, and the ${(n - 2) ** 2} other tiles are white. How many gray tiles are there?`,
      4 * n - 4,
      [4 * n, 4 * n - 2, n * n],
      `(n − 2)² = ${(n - 2) ** 2} gives n = ${n}, and ${n * n} − ${(n - 2) ** 2} = ${4 * n - 4}.`,
      n * n - (n - 2) ** 2 === 4 * n - 4,
    );
  }),
  F("bouncing-height", 1, "s", (r) => {
    const h = 16 * r.int(3, 9),
      k = r.int(2, 3);
    return Q(
      `Each time a ball bounces, it rises to half the height from which it fell. The ball is dropped from a height of ${h} inches. How high, in inches, does it rise after its bounce number ${k + 1}?`,
      h / 2 ** (k + 1),
      [h / 2 ** k, h / 2 ** (k + 2), h / 2 ** (k + 1) + 2],
      `After ${k + 1} bounces the height is ${h}/${2 ** (k + 1)} = ${h / 2 ** (k + 1)}.`,
      near(h * 0.5 ** (k + 1), h / 2 ** (k + 1)),
    );
  }),
  F("gravity-drop", 1, "s", (r) => {
    const t = r.int(2, 6),
      h = r.int(5, 30);
    return Q(
      `A stone falls from a cliff ${5 * t * t + h} meters above the sea. Its height above the sea after t seconds is ${5 * t * t + h} − 5t² meters. After how many seconds is it ${h} meters above the sea?`,
      t,
      [t + 1, 5 * t, t * t === t ? t + 3 : t * t],
      `5t² = ${5 * t * t} gives t² = ${t * t}, so t = ${t}.`,
      5 * t * t + h - 5 * t * t === h,
    );
  }),
  F("poster-scale-area", 1, "s", (r) => {
    const w = r.int(3, 6),
      l = w + r.int(1, 4),
      k = r.int(2, 4);
    return Q(
      `A photograph ${w} inches wide and ${l} inches long is enlarged so that each dimension is multiplied by k. The enlarged photograph has an area of ${w * l * k * k} square inches. What is the length, in inches, of the enlarged photograph?`,
      l * k,
      [l * k * k, w * k, l + k],
      `k² = ${w * l * k * k}/${w * l} = ${k * k}, so k = ${k} and the length is ${l}(${k}) = ${l * k}.`,
      w * k * (l * k) === w * l * k * k,
    );
  }),
  F("savings-tripled-terms", 1, "s", (r) => {
    const a = r.int(2, 7),
      n = r.int(3, 4);
    return Q(
      `On the first day of a challenge a runner does ${a} laps, and on each day after that the runner does twice as many laps as the day before. How many laps does the runner do in the first ${n} days altogether?`,
      a * (2 ** n - 1),
      [a * 2 ** (n - 1), a * 2 ** n, 2 * a * n],
      `${a}(${Array.from({ length: n }, (_, i) => 2 ** i).join(" + ")}) = ${a * (2 ** n - 1)}.`,
      Array.from({ length: n }, (_, i) => a * 2 ** i).reduce((x, y) => x + y, 0) ===
        a * (2 ** n - 1),
    );
  }),
  F("walkway-width", 1, "a", (r) => {
    const x = r.int(1, 4),
      l = r.int(8, 15),
      w = r.int(5, l - 1),
      A = (l + 2 * x) * (w + 2 * x) - l * w;
    return Q(
      `A brick walkway of uniform width surrounds a pond that is ${l} meters long and ${w} meters wide. The walkway alone covers ${A} square meters. What is the perimeter, in meters, of the outer edge of the walkway?`,
      2 * (l + w) + 8 * x,
      [2 * (l + w) + 4 * x, 2 * (l + w), x * 8 + l + w],
      `4x² + ${2 * (l + w)}x = ${A} gives x = ${x}, so the outer edge measures 2(${l + 2 * x} + ${w + 2 * x}) = ${2 * (l + w) + 8 * x}.`,
      4 * x * x + 2 * (l + w) * x === A,
    );
  }),
  F("ticket-price-rises", 1, "a", (r) => {
    const p = 2 * r.int(4, 8),
      d = r.pick([2, 4]),
      k = r.int(1, 3),
      other = k + r.int(1, 5),
      n = d * (p + k + other),
      R = (p + k) * (n - d * k);
    return Q(
      `A museum sells ${n} tickets a day at $${p} each. For every $1 increase in price, it sells ${d} fewer tickets. Two different whole-dollar increases would each bring in $${R} a day. What is the sum of the two increases, in dollars?`,
      k + other,
      [other, k + other + p, k + other + 2],
      `(${p} + x)(${n} − ${d}x) = ${R} has solutions whose sum is ${n}/${d} − ${p} = ${k + other}.`,
      (p + other) * (n - d * other) === R,
    );
  }),
  F("speeds-differ", 1, "a", (r) => {
    const v = 10 * r.int(3, 5),
      d = 10,
      t = r.int(1, 2),
      dist = (v * (v + d) * t) / 10;
    const gap = dist / v - dist / (v + d);
    return Q(
      `Two drivers each travel ${dist} kilometers. One drives ${d} kilometers per hour faster than the other and arrives ${gap} ${gap === 1 ? "hour" : "hours"} earlier. What is the speed of the slower driver, in kilometers per hour?`,
      v,
      [v + d, v - d, dist / 10],
      `${dist}/v − ${dist}/(v + ${d}) = ${gap} gives v² + ${d}v − ${(dist * d) / gap} = 0, so v = ${v}.`,
      near(gap, t) && v * (v + d) === (dist * d) / gap,
    );
  }),
  F("nested-squares", 1, "a", (r) => {
    const u = r.int(2, 4),
      w = u + r.int(1, 3),
      s = u + w,
      p = u * w,
      h = r.int(1, 4);
    return Q(
      `In the xy-plane, the graph of y = (x − ${h})⁴ − ${u * u + w * w}(x − ${h})² + ${p * p} crosses the x-axis at four points. What is the distance between the two intersection points with the greatest x-coordinates?`,
      w - u,
      reviewedWrong(w - u, [s, 2 * w, 2 * u]),
      `Set m = (x − ${h})². Factoring m² − ${u * u + w * w}m + ${p * p} gives m = ${u * u} or ${w * w}. Thus x = ${h} ± ${u} or ${h} ± ${w}. The two greatest are ${h + w} and ${h + u}, a distance of ${w - u}.`,
      u ** 4 - (u * u + w * w) * u * u + p * p === 0,
    );
  }),
  F("difference-of-reciprocals", 1, "a", (r) => {
    const n = r.int(3, 9);
    return Q(
      `The sum of the reciprocals of two consecutive positive integers is ${frac(2 * n + 1, n * (n + 1))}. What is the sum of the squares of the two integers?`,
      n * n + (n + 1) ** 2,
      [2 * n + 1, n * (n + 1), (2 * n + 1) ** 2],
      `1/n + 1/(n + 1) = (2n + 1)/(n(n + 1)), which equals ${frac(2 * n + 1, n * (n + 1))} when n = ${n}. Then ${n * n} + ${(n + 1) ** 2} = ${n * n + (n + 1) ** 2}.`,
      near(1 / n + 1 / (n + 1), (2 * n + 1) / (n * (n + 1))),
    );
  }),
  // ---------- Algebra ----------
  F("map-legend", 0, "f", (r) => {
    const k = r.int(4, 12),
      d = r.int(3, 9);
    return Q(
      `A theater has the same number of seats in each of its ${d} sections, and it has ${k * d} seats altogether. How many seats are in one section?`,
      k,
      [k + 2, d, k * 2],
      `${k * d}/${d} = ${k}.`,
      (k * d) / d === k,
    );
  }),
  F("rent-and-deposit", 0, "f", (r) => {
    const d = 10 * r.int(2, 6),
      p = r.int(8, 15),
      n = r.int(3, 7);
    return Q(
      `Renting a canoe requires a $${d} deposit that is returned when the canoe is brought back. The charge is $${p} per hour. How much does a customer pay, in dollars, for ${n} hours after the deposit has been returned?`,
      p * n,
      [p * n + d, p * n - d, p + n],
      `${p}(${n}) = ${p * n}.`,
      p * n + d - d === p * n,
    );
  }),
  F("balance-after-days", 0, "f", (r) => {
    const s = 10 * r.int(8, 15),
      p = r.int(3, 8),
      n = r.int(4, 9);
    return Q(
      `A transit card holds $${s}. Each day a rider uses $${p} of it. How much money, in dollars, is left on the card after ${n} days?`,
      s - p * n,
      [p * n, s - p, s - p * n + p],
      `${s} − ${p}(${n}) = ${s - p * n}.`,
      s - p * n > 0,
    );
  }),
  F("string-lengths", 0, "s", (r) => {
    const x = r.int(5, 14),
      k = r.int(2, 4),
      d = r.int(3, 9),
      L = x + k * x + (k * x - d);
    return Q(
      `A ${L}-centimeter wire is cut into three pieces. The second piece is ${k} times as long as the first, and the third piece is ${d} centimeters shorter than the second. How long, in centimeters, is the third piece?`,
      k * x - d,
      [k * x, x, L - x],
      `x + ${k}x + (${k}x − ${d}) = ${L} gives x = ${x}, so the third piece is ${k * x - d} centimeters.`,
      x + k * x + k * x - d === L && k * x - d > 0,
    );
  }),
  F("ticket-mix", 0, "s", (r) => {
    const b = r.int(15, 45),
      a = b + r.int(6, 14),
      p = r.int(8, 12),
      q = r.int(3, 6);
    return Q(
      `A ferry carried ${a + b} passengers. Each adult paid $${p}, each child paid $${q}, and the fares came to $${a * p + b * q}. How many of the passengers were children?`,
      b,
      [a, b + 5, a + b],
      `If all had paid $${p}, the fares would be $${(a + b) * p}. Each child lowers the total by $${p - q}, so there were ${(a + b) * p - a * p - b * q}/${p - q} = ${b} children.`,
      ((a + b) * p - (a * p + b * q)) / (p - q) === b,
    );
  }),
  F("elevation-drop", 0, "s", (r) => {
    const m = r.int(4, 9),
      b = 100 * r.int(5, 12),
      x1 = 10,
      x2 = 10 + 5 * r.int(1, 4),
      x = x2 + 10;
    return Q(
      `A hiker's elevation decreases at a constant rate. After ${x1} minutes of descent the elevation is ${b - m * x1} meters, and after ${x2} minutes it is ${b - m * x2} meters. What is the elevation, in meters, after ${x} minutes?`,
      b - m * x,
      [b, b - m * x2 - m, b - m * x - 10],
      `The elevation falls ${m * (x2 - x1)} meters in ${x2 - x1} minutes, or ${m} per minute, so after 10 more minutes it is ${b - m * x2} − ${10 * m} = ${b - m * x}.`,
      near((b - m * x1 - (b - m * x2)) / (x2 - x1), m),
    );
  }),
  // ---------- Problem-Solving and Data Analysis with displays ----------
  F("stem-of-scores", 2, "s", (r) => {
    const k = r.int(3, 7),
      v = [4 * k, 3 * k, 2 * k, k];
    return Q(
      `The bar graph shows how many students chose each of four electives. What fraction of the students chose either drama or pottery?`,
      frac(v[1]! + v[3]!, 10 * k),
      ["3/10", "1/2", "7/10"],
      `(${v[1]} + ${v[3]})/${10 * k} = 2/5.`,
      v[1]! + v[3]! === 4 * k,
      bars(
        "Electives chosen",
        ["Music", v[0]!],
        ["Drama", v[1]!],
        ["Film", v[2]!],
        ["Pottery", v[3]!],
      ),
    );
  }),
  F("price-per-kilogram", 2, "s", (r) => {
    const p = r.int(3, 8),
      q = p + r.int(1, 3),
      a = r.int(3, 6),
      b = r.int(2, 5);
    return Q(
      `The table shows the total cost of two bags of grain. How much more, in dollars, does 10 kilograms of rye cost than 10 kilograms of oats, at the same prices per kilogram?`,
      10 * (q - p),
      [q - p, 10 * q, Math.abs(q * b - p * a) === 10 * (q - p) ? 5 : Math.abs(q * b - p * a)],
      `Oats cost ${p * a}/${a} = ${p} and rye ${q * b}/${b} = ${q} dollars per kilogram, so the difference for 10 kilograms is ${10 * (q - p)}.`,
      near((q * b) / b - (p * a) / a, q - p),
      table(
        "Bags of grain",
        ["Grain", "Mass (kg)", "Total cost ($)"],
        ["Oats", a, p * a],
        ["Rye", b, q * b],
      ),
    );
  }),
  F("rainfall-above-mean", 2, "s", (r) => {
    const m = r.int(6, 14),
      v = [m - 4, m + 5, m - 2, m + 1, m],
      s = [v[2]!, v[0]!, v[1]!, v[4]!, v[3]!];
    return Q(
      `The bar graph shows the rainfall, in centimeters, for five months. By how many centimeters did the wettest month exceed the mean rainfall for all five months?`,
      5,
      [9, 1, 4],
      `The five values total ${5 * m}, so their mean is ${m}. The greatest value is ${m + 5}, which exceeds the mean by 5 centimeters.`,
      v.reduce((x, y) => x + y, 0) === 5 * m,
      bars(
        "Monthly rainfall",
        ["May", s[0]!],
        ["June", s[1]!],
        ["July", s[2]!],
        ["Aug", s[3]!],
        ["Sept", s[4]!],
      ),
    );
  }),
  F("work-shift-output", 2, "s", (r) => {
    const h = [r.int(4, 6), r.int(7, 9)],
      u = [r.int(12, 18), r.int(20, 28)];
    return Q(
      `The table shows the hours and the output for two shifts at a factory. If the two shifts are combined, how many units in all were made in ${h[0]! + h[1]!} hours?`,
      h[0]! * u[0]! + h[1]! * u[1]!,
      [(h[0]! + h[1]!) * (u[0]! + u[1]!), u[0]! + u[1]!, h[0]! * u[0]! + h[1]! * u[1]! + u[0]!],
      `${h[0]}(${u[0]}) + ${h[1]}(${u[1]}) = ${h[0]! * u[0]! + h[1]! * u[1]!}.`,
      h[0]! > 0,
      table(
        "Factory shifts",
        ["Shift", "Hours", "Units per hour"],
        ["Day", h[0]!, u[0]!],
        ["Night", h[1]!, u[1]!],
      ),
    );
  }),
  F("library-checkouts-change", 2, "s", (r) => {
    const a = r.int(20, 50),
      b = a + r.int(5, 20),
      c = b - r.int(1, 10),
      d = c + r.int(5, 25);
    const steps = [b - a, c - b, d - c],
      top = Math.max(...steps);
    return Q(
      `The bar graph shows the number of laptops loaned in each of four weeks. What was the greatest increase in the number of laptops loaned from one week to the next?`,
      top,
      [
        d - a === top ? top + 6 : d - a,
        Math.min(b - a, d - c) === top ? top + 3 : Math.min(b - a, d - c),
        b - c === top ? top + 2 : b - c,
      ],
      `The changes were ${steps.map(num).join(", ")}, and the greatest increase was ${top}.`,
      top > 0,
      bars("Laptops loaned", ["Week 1", a], ["Week 2", b], ["Week 3", c], ["Week 4", d]),
    );
  }),
  F("foundation-bar-read", 2, "f", (r) => {
    const v = [r.int(12, 18), r.int(20, 27), r.int(5, 10)];
    return Q(
      `The bar graph shows how many trees of each kind grow in a park. How many trees are shown altogether?`,
      v[0]! + v[1]! + v[2]!,
      [v[0]! + v[1]!, v[1]!, v[0]! + v[1]! + v[2]! + 2],
      `${v[0]} + ${v[1]} + ${v[2]} = ${v[0]! + v[1]! + v[2]!}.`,
      v[1]! > v[0]!,
      bars("Trees in the park", ["Oak", v[0]!], ["Pine", v[1]!], ["Birch", v[2]!]),
    );
  }),
  F("two-stage-production", 2, "a", (r) => {
    const a = 100 * r.int(3, 8),
      b = 100 * r.int(2, 6),
      p = r.int(2, 6),
      q = r.int(2, 8),
      right = frac(a * p, a * p + b * q);
    const wrong = [
      ...new Set([
        frac(a, a + b),
        frac(b * q, a * p + b * q),
        frac(p, 100),
        frac(p, p + q),
        "3/17",
        "5/23",
      ]),
    ].filter((w) => w !== right);
    return Q(
      `The table shows the number of bulbs two machines make in a day and the percent of each machine's bulbs that are defective. If one of the day's bulbs is found to be defective, what is the probability that machine M made it?`,
      right,
      wrong,
      `M makes ${(a * p) / 100} defective bulbs and N makes ${(b * q) / 100}, so the probability is ${(a * p) / 100}/${(a * p + b * q) / 100} = ${right}.`,
      near(1 - (b * q) / (a * p + b * q), (a * p) / (a * p + b * q)),
      table(
        "Bulb machines",
        ["Machine", "Bulbs per day", "Defective"],
        ["M", a, `${p}%`],
        ["N", b, `${q}%`],
      ),
    );
  }),
  F("budget-share-shift", 2, "a", (r) => {
    // Shares and increases for which the relative change is a whole percent.
    const [f, x] = r.pick([
        [20, 25],
        [25, 25],
        [40, 25],
        [50, 25],
        [25, 20],
        [40, 20],
        [25, 50],
        [40, 50],
      ] as const),
      g = 5 * r.int(2, 4),
      T = 200 * r.int(3, 8),
      newF = (T * f) / 100 + (T * x) / 100;
    return Q(
      `The table shows the original allocation of a club's $${T} budget. The club increases its total budget by ${x}% and spends all the added money on food. By what percent has food's share of the total budget increased relative to its original share?`,
      frac(100 * x * (100 - f), f * (100 + x)),
      reviewedWrong(
        frac(100 * x * (100 - f), f * (100 + x)),
        wholeNumbers([x, frac(100 * x, f), frac(x * (100 - f), 100 + x), f + x]),
      ),
      `The new food share is ${newF}/${(T * (100 + x)) / 100} = ${f + x}/${100 + x}. Subtract the original share ${f}/100, divide by ${f}/100, and multiply by 100. This gives ${frac(100 * x * (100 - f), f * (100 + x))}%, rather than the change in percentage points.`,
      near(
        (newF / ((T * (100 + x)) / 100) / (f / 100) - 1) * 100,
        (100 * x * (100 - f)) / (f * (100 + x)),
      ),
      table(
        "Club budget",
        ["Use", "Percent of budget"],
        ["Food", `${f}%`],
        ["Travel", `${g}%`],
        ["Other", `${100 - f - g}%`],
      ),
    );
  }),
  F("grouped-mean-shift", 2, "a", (r) => {
    const a = r.int(3, 6),
      b = r.int(4, 8),
      c = r.int(2, 5),
      x = r.int(5, 9),
      y = x + r.int(2, 4),
      z = y + r.int(2, 5),
      k = r.int(2, 4),
      add = k * (a + b + c);
    const total = a * x + b * y + c * z;
    return Q(
      `The table shows the number of books read by each club member. One member's count is corrected upward, and the mean for all members becomes ${frac(total + add, a + b + c)} books. By how many books was that member's count increased?`,
      add,
      reviewedWrong(add, [k, total === add ? total + 5 : total, add - k]),
      `There are ${a} + ${b} + ${c} = ${a + b + c} members. Their listed total is ${a}(${x}) + ${b}(${y}) + ${c}(${z}) = ${total}. The corrected mean implies a total of ${total + add}, so the one count increased by ${total + add} − ${total} = ${add}.`,
      near((total + add) / (a + b + c) - total / (a + b + c), k),
      table("Books read", ["Books", "Members"], [`${x}`, a], [`${y}`, b], [`${z}`, c]),
    );
  }),
  F("residual-pair", 2, "a", (r) => {
    const m = r.int(2, 4),
      b = r.int(8, 14),
      e1 = r.int(2, 4),
      e2 = r.int(1, 3),
      off = [1, -1, e1, 0, -1, -e2, 1, 0];
    return Q(
      `The scatterplot shows calf masses and the fitted line y = ${m}x + ${b}. At ages 3 and 6 weeks the actual masses are ${m * 3 + b + e1} and ${m * 6 + b - e2} kilograms. The line is shifted vertically, keeping its slope, until the two signed prediction errors have sum zero. What is its new y-intercept?`,
      frac(2 * b + e1 - e2, 2),
      reviewedWrong(frac(2 * b + e1 - e2, 2), [
        b + e1 - e2,
        frac(2 * b - e1 + e2, 2),
        frac(e1 + e2, 2),
      ]),
      `The original signed errors are ${e1} and −${e2}. Raising the line by d changes their sum to ${e1 - e2} − 2d. Thus d = ${frac(e1 - e2, 2)}. Adding this shift to the original intercept of ${b} gives ${frac(2 * b + e1 - e2, 2)}.`,
      near(
        m * 3 +
          b +
          e1 -
          (m * 3 + (2 * b + e1 - e2) / 2) +
          (m * 6 + b - e2 - (m * 6 + (2 * b + e1 - e2) / 2)),
        0,
      ),
      {
        kind: "scatter",
        xLabel: "Age of calf (weeks)",
        yLabel: "Mass of calf (kg)",
        points: off.map((o, i) => [i + 1, m * (i + 1) + b + o] as [number, number]),
        slope: m,
        intercept: b,
      },
    );
  }),
  // ---------- Geometry ----------
  F("rectangle-diagonal-figure", 3, "s", (r) => {
    const [a, b, c] = r.pick(TRIPLES),
      k = r.int(1, 2);
    return Q(
      `The rectangle shown has the side lengths marked. What is the distance between two opposite corners of the rectangle?`,
      c * k,
      [(a + b) * k, 2 * c * k, a * b],
      `√(${(a * k) ** 2} + ${(b * k) ** 2}) = ${c * k}.`,
      (a * k) ** 2 + (b * k) ** 2 === (c * k) ** 2,
      { kind: "rectangle", length: `${b * k}`, width: `${a * k}` },
    );
  }),
  F("circle-area-ratio-figure", 3, "s", (r) => {
    const x = r.int(2, 6),
      k = r.int(2, 4);
    return Q(
      `The circle shown has a radius of ${x}. A larger circle has a circumference that is ${k} times the circumference of the circle shown. The area of the larger circle is nπ. What is the value of n?`,
      x * x * k * k,
      [x * x * k, 2 * x * k, x * x],
      `The larger radius is ${k}(${x}) = ${x * k}, so the area is ${x * x * k * k}π.`,
      (x * k) ** 2 === x * x * k * k,
      { kind: "circle", radius: `${x}` },
    );
  }),
  F("triangle-expression-figure", 3, "s", (r) => {
    const x = r.int(15, 30),
      a = r.int(5, 20),
      third = 180 - 2 * x - (x + a);
    return Q(
      `In the triangle shown, the angle measures are marked in degrees. What is the measure, in degrees, of the greatest angle of the triangle?`,
      Math.max(2 * x, x + a, third),
      [Math.min(2 * x, x + a, third), x, 180 - Math.max(2 * x, x + a, third)],
      `2x + (x + ${a}) + ${third} = 180 gives x = ${x}, so the angles are ${2 * x}°, ${x + a}°, and ${third}°.`,
      3 * x + a + third === 180 && third > 0 && new Set([2 * x, x + a, third]).size === 3
        ? true
        : third > 0,
      { kind: "triangle", angles: ["2x°", `(x + ${a})°`, `${third}°`] },
    );
  }),
  F("rectangle-split", 3, "s", (r) => {
    const a = r.int(3, 8),
      b = r.int(5, 12),
      c = r.int(2, 4);
    return Q(
      `The rectangle shown is cut along a line parallel to its shorter sides so that the areas of the two parts are in the ratio 1 to ${c}. If the longer side is ${b * (c + 1)} and the shorter side is ${a}, what is the area of the smaller part?`,
      a * b,
      [a * b * c, a * b * (c + 1), a + b],
      `The total area is ${a * b * (c + 1)}, and the smaller part is 1/${c + 1} of it, or ${a * b}.`,
      (a * b * (c + 1)) / (c + 1) === a * b,
      { kind: "rectangle", length: `${b * (c + 1)}`, width: `${a}` },
    );
  }),
  F("ladder-distance", 3, "s", (r) => {
    const [a, b, c] = r.pick(TRIPLES),
      k = r.int(1, 2);
    return Q(
      `A ${c * k}-foot ladder leans against a vertical wall with its base ${a * k} feet from the wall on level ground. How many feet above the ground does the ladder touch the wall?`,
      b * k,
      [c * k - a * k, c * k, b * k + 2],
      `√(${(c * k) ** 2} − ${(a * k) ** 2}) = ${b * k}.`,
      (c * k) ** 2 - (a * k) ** 2 === (b * k) ** 2,
    );
  }),
  F("hexagon-like-sum", 3, "s", (r) => {
    const n = r.int(5, 10);
    return Q(
      `The sum of the measures of the interior angles of a polygon is ${180 * (n - 2)}°. How many sides does the polygon have?`,
      n,
      [n - 2, n + 2, n + 1],
      `180(n − 2) = ${180 * (n - 2)} gives n = ${n}.`,
      (180 * (n - 2)) / 180 + 2 === n,
    );
  }),
  F("cube-surface-volume", 3, "s", (r) => {
    const s = r.int(3, 9);
    return Q(
      `The total surface area of a cube is ${6 * s * s} square inches. What is the volume of the cube, in cubic inches?`,
      s ** 3,
      [s * s, 6 * s, 2 * s ** 3],
      `6s² = ${6 * s * s} gives s = ${s}, so the volume is ${s ** 3}.`,
      (6 * s * s) / 6 === s * s,
    );
  }),
  F("cone-in-cylinder-figure", 3, "a", (r) => {
    const x = 3 * r.int(1, 3),
      h = 4 * (x / 3),
      l = 5 * (x / 3);
    return Q(
      `The right circular cone shown has radius ${x} and slant height ${l}. A cylinder has the same base and the same height as the cone. The volume of the part of the cylinder not occupied by the cone is kπ. What is the value of k?`,
      (2 * x * x * h) / 3,
      [(x * x * h) / 3, x * x * h, (2 * x * x * l) / 3],
      `The height is √(${l * l} − ${x * x}) = ${h}. The cylinder's volume is ${x * x * h}π and the cone's is one-third of it, so k = ${(2 * x * x * h) / 3}.`,
      x * x + h * h === l * l,
      { kind: "cone", radius: `${x}`, height: "h", slant: `${l}` },
    );
  }),
  F("rectangle-fold-figure", 3, "a", (r) => {
    const w = r.int(4, 9),
      k = r.int(2, 4),
      l = k * w,
      P = 2 * (l + w);
    return Q(
      `The rectangle shown has a length of kx and a width of x, where k is a constant. Its perimeter is ${P} and its area is ${l * w}. If k > 1, what is the length of the rectangle?`,
      l,
      [w, l + w, l - w],
      `The sides have sum ${l + w} and product ${l * w}, so they are ${l} and ${w}, and the length is the greater, ${l}.`,
      l + w === P / 2,
      { kind: "rectangle", length: "kx", width: "x" },
    );
  }),
  F("circle-square-figure", 3, "a", (r) => {
    const x = r.int(3, 9);
    return Q(
      `A square is inscribed in the circle shown, which has radius ${x}. A second circle is inscribed in the square. The area of the region inside the larger circle and outside the smaller circle is cπ. What is the value of c?`,
      frac(x * x, 2),
      [`${x * x}`, frac(x * x, 4), `${2 * x * x}`],
      `The square's diagonal is ${2 * x}, so its area is ${2 * x * x}. The smaller circle's radius squared is ${frac(x * x, 2)}, so c = ${x * x} − ${frac(x * x, 2)} = ${frac(x * x, 2)}.`,
      near(x * x - (2 * x * x) / 4, (x * x) / 2),
      { kind: "circle", radius: `${x}` },
    );
  }),
];
