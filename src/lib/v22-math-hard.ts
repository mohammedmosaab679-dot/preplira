import { F, Q, frac, near, table, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
/**
 * Original v22 hard Math structures (proposed label "advanced"; Codex reviews labels).
 * Each item links two or more steps; every distractor is one named mistake.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v22-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v22-${id}: duplicate distractor`);
    return q;
  }),
  id: `v22-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean): T {
  for (let i = 0; i < 60; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  return gen();
}
const distinct = (...xs: (number | string)[]) => new Set(xs.map(String)).size === xs.length;
const usd = (n: number) => n.toLocaleString("en-US");

export const V22_MATH_HARD: ShapeFamily[] = [
  // Geometry and Trigonometry (figures)
  G("altitude-similar-leg", 3, "a", (r) => {
    const t = r.int(1, 4),
      a = 15 * t,
      p = 9 * t,
      c = (a * a) / p,
      q = c - p,
      h = Math.sqrt(p * q);
    return Q(
      `In the right triangle shown, the altitude drawn from the right angle to the hypotenuse divides the triangle into two smaller triangles, each similar to the original triangle. The leg of length ${a} meets the hypotenuse at an endpoint of the segment of length ${p}. What is the length of the altitude?`,
      h,
      [20 * t, q, c],
      `The small triangle containing the leg ${a} is similar to the whole triangle, so ${p}/${a} = ${a}/c, which gives a hypotenuse of ${c}. The other segment is ${c} − ${p} = ${q}, and the two small triangles give h² = ${p} · ${q}, so h = ${h}. ${20 * t} is the other leg, ${q} is the other segment, and ${c} is the hypotenuse.`,
      a * a === p * c && h * h === p * q && Number.isInteger(h),
      {
        kind: "right-triangle",
        vertical: String(a),
        base: "",
        hypotenuse: "",
        altitudeSegments: [String(p), ""],
      },
    );
  }),
  G("right-central-arc", 3, "a", (r) => {
    const m = r.pick([3, 5, 6, 7]),
      radius = 2 * m,
      area = (radius * radius) / 2;
    return Q(
      `In the figure, C is the center of the circle, and points P and Q lie on the circle. Angle PCQ is a right angle, and the area of triangle CPQ is ${area} square units. What is the length of minor arc PQ?`,
      `${m}π`,
      [`${2 * m}π`, `${m * m}π`, `${4 * m}π`],
      `Triangle CPQ has two legs equal to the radius, so r²/2 = ${area} and r = ${radius}. A 90° arc is 1/4 of the circumference 2π(${radius}), so the arc is ${m}π. ${2 * m}π is half the circumference, ${m * m}π is the sector's area, and ${4 * m}π is the full circumference.`,
      area === (radius * radius) / 2 && near((2 * Math.PI * radius) / 4, m * Math.PI),
      {
        kind: "chord-triangle",
        centerBelowChord: true,
        radius: "r",
        offsetRatio: Math.SQRT1_2,
      },
    );
  }),
  G("trig-ratio-area-hypotenuse", 3, "a", (r) => {
    const [pa, pb, pc] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const),
      k = pc > 20 ? r.int(1, 2) : r.int(1, 4),
      mode = r.pick(["sin", "cos", "tan"] as const),
      ratio = mode === "sin" ? `${pa}/${pc}` : mode === "cos" ? `${pb}/${pc}` : `${pa}/${pb}`,
      area = (pa * k * pb * k) / 2;
    return Q(
      `In the right triangle shown, θ is the measure of the angle opposite the side of length a, and ${mode} θ = ${ratio}. The area of the triangle is ${area} square units. What is the value of c?`,
      pc * k,
      [k, pb * k, (pa + pb) * k],
      `Since ${mode} θ = ${ratio}, the sides are in the ratio a : b : c = ${pa} : ${pb} : ${pc}, so write them as ${pa}x, ${pb}x, and ${pc}x. Then (1/2)(${pa}x)(${pb}x) = ${area}, so x² = ${k * k} and x = ${k}. Thus c = ${pc * k}. ${k} is only the scale factor, ${pb * k} is the longer leg, and ${(pa + pb) * k} is the sum of the legs.`,
      (pa * k) ** 2 + (pb * k) ** 2 === (pc * k) ** 2 && (pa * k * pb * k) / 2 === area,
      { kind: "right-triangle", vertical: "a", base: "b", hypotenuse: "c" },
    );
  }),
  G("inscribed-square-leftover", 3, "a", (r) => {
    const [v0, b0] = r.pick([
        [3, 6],
        [4, 12],
        [5, 20],
        [6, 12],
        [6, 30],
      ] as const),
      t = r.int(1, 3),
      v = v0 * t,
      b = b0 * t,
      s = (v * b) / (v + b),
      ans = (v * b) / 2 - s * s;
    return Q(
      `The figure shows a right triangle with legs of lengths ${v} and ${b}. A square is drawn inside the triangle so that two of its sides lie along the legs and the vertex opposite the right angle lies on the hypotenuse. What is the total area of the region inside the triangle but outside the square?`,
      ans,
      [(v * b) / 2, v * b - s * s, s * s],
      `The square's side s satisfies s/${v} + s/${b} = 1 (similar triangles), so s = ${s}. The triangle's area is (1/2)(${v})(${b}) = ${(v * b) / 2}, and the square's is ${s * s}, leaving ${ans}. ${(v * b) / 2} stops before subtracting the square, ${v * b - s * s} forgets the 1/2, and ${s * s} is the square itself.`,
      near(s / v + s / b, 1) && Number.isInteger(s) && ans === (v * b) / 2 - s * s,
      { kind: "inscribed-square", vertical: v, base: b },
    );
  }),
  G("cone-lateral-volume", 3, "a", (r) => {
    const k = r.int(1, 3),
      [rad, h, l] = r.pick([
        [3 * k, 4 * k, 5 * k],
        [3 * k, 4 * k, 5 * k],
        [12, 5, 13],
        [15, 8, 17],
      ] as const),
      lateral = rad * l,
      vol = (rad * rad * h) / 3;
    return Q(
      `The lateral (curved) surface area of a right circular cone is πrℓ, where r is the radius of the base and ℓ is the slant height. The cone shown has a base radius of ${rad} centimeters and a lateral surface area of ${lateral}π square centimeters. What is the volume, in cubic centimeters, of the cone?`,
      `${vol}π`,
      [`${(rad * rad * l) / 3}π`, `${rad * rad * h}π`, `${(h * h * rad) / 3}π`],
      `From πrℓ = ${lateral}π, ℓ = ${l}. Then h = √(${l}² − ${rad}²) = ${h}, and V = (1/3)π(${rad})²(${h}) = ${vol}π. ${(rad * rad * l) / 3}π uses the slant height as the height, ${rad * rad * h}π omits the 1/3, and ${(h * h * rad) / 3}π swaps the radius and height.`,
      rad * rad + h * h === l * l && 3 * vol === rad * rad * h && lateral === rad * l,
      { kind: "cone", radius: String(rad), height: "h", slant: "ℓ" },
    );
  }),
  // Problem-Solving and Data Analysis (tables)
  G("two-way-likelihood-ratio", 2, "a", (r) => {
    const { TA, TB, yA, yB } = draw(
      () => {
        const TA = 20 * r.int(2, 4),
          TB = 20 * r.int(2, 5),
          yA = (TA / 20) * r.int(6, 16),
          yB = (TB / 20) * r.int(6, 16);
        return { TA, TB, yA, yB };
      },
      ({ TA, TB, yA, yB }) =>
        TA !== TB &&
        yA * TB !== yB * TA &&
        distinct(
          frac(yB * TA, yA * TB),
          frac(yB, yA),
          frac(yA * TB, yB * TA),
          frac((TB - yB) * TA, (TA - yA) * TB),
        ),
    );
    const k = frac(yB * TA, yA * TB);
    return Q(
      `The table summarizes the results of ${TA + TB} students in an introductory statistics course who took the course either online or in person. The probability that a randomly selected in-person student passed is k times the probability that a randomly selected online student passed. What is the value of k?`,
      k,
      [frac(yB, yA), frac(yA * TB, yB * TA), frac((TB - yB) * TA, (TA - yA) * TB)],
      `For in-person students the probability is ${yB}/${TB}; for online students it is ${yA}/${TA}. Dividing gives k = (${yB}/${TB}) ÷ (${yA}/${TA}) = ${k}. ${frac(yB, yA)} compares the counts without the group totals, ${frac(yA * TB, yB * TA)} is the ratio inverted, and ${frac((TB - yB) * TA, (TA - yA) * TB)} uses the "Did not pass" column.`,
      near(yB / TB / (yA / TA), (yB * TA) / (yA * TB)),
      table(
        "Course results",
        ["Format", "Passed", "Did not pass", "Total"],
        ["Online", yA, TA - yA, TA],
        ["In person", yB, TB - yB, TB],
        ["Total", yA + yB, TA + TB - yA - yB, TA + TB],
      ),
    );
  }),
  G("linear-table-rate-change", 2, "a", (r) => {
    const m = r.int(14, 30),
      f = 25 * r.int(6, 16),
      x1 = r.int(10, 20),
      g1 = r.pick([15, 20, 25]),
      g2 = r.pick([10, 30, 35]),
      x2 = x1 + g1,
      x3 = x2 + g2,
      d = r.int(2, 6),
      n = 10 * r.int(8, 15),
      ans = f + (m + d) * n;
    const C = (x: number) => f + m * x;
    return Q(
      `The table shows the total cost C, in dollars, that a caterer charges for an event with g guests. The relationship between C and g is linear. Next year, the caterer will raise the charge per guest by $${d} but keep the same fixed fee. Under the new pricing, what will be the total cost, in dollars, of an event with ${n} guests?`,
      ans,
      [f + m * n, f + m * n + d, (m + d) * n],
      `From the table, the charge per guest is (${C(x2)} − ${C(x1)})/(${x2} − ${x1}) = ${m}, and the fixed fee is ${C(x1)} − ${m}(${x1}) = ${f}. The new cost is ${f} + ${m + d}(${n}) = ${ans}. ${f + m * n} ignores the increase, ${f + m * n + d} adds the $${d} once instead of per guest, and ${(m + d) * n} leaves out the fixed fee.`,
      (C(x3) - C(x2)) / (x3 - x2) === m && C(x1) - m * x1 === f && ans === f + (m + d) * n,
      table(
        "Catering costs",
        ["Number of guests, g", "Total cost, C (dollars)"],
        [String(x1), C(x1)],
        [String(x2), C(x2)],
        [String(x3), C(x3)],
      ),
    );
  }),
  G("compound-percent-region", 2, "a", (r) => {
    const pairs: [number, number][] = [];
    for (const p of [10, 20, 25, 40, 50])
      for (const q of [10, 20, 25, 40, 50])
        if (((100 + p) * (100 - q)) % 100 === 0 && p !== q) pairs.push([p, q]);
    const comp = (up: number, down: number) => ((100 + up) * (100 - down)) / 100;
    const { p, q, pa, qa } = draw(
      () => {
        const [p, q] = r.pick(pairs),
          [pa, qa] = r.pick(pairs);
        return { p, q, pa, qa };
      },
      ({ p, q, pa, qa }) =>
        distinct(comp(p, q), 100 + p - q, 100 + p, comp(pa, qa)) && comp(p, q) !== 100,
    );
    const ans = comp(p, q);
    return Q(
      `The table shows the percent change in the population of two regions during each of two consecutive years. The population of Region B at the end of Year 2 was what percent of its population at the start of Year 1?`,
      `${ans}%`,
      [`${100 + p - q}%`, `${100 + p}%`, `${comp(pa, qa)}%`],
      `Region B's population was multiplied by ${(100 + p) / 100} in Year 1 and then by ${(100 - q) / 100} in Year 2, so the end value is ${(100 + p) / 100} × ${(100 - q) / 100} = ${ans / 100} of the start, or ${ans}%. ${100 + p - q}% adds the two percents, ${100 + p}% stops after Year 1, and ${comp(pa, qa)}% uses Region A's row.`,
      near(1000 * (1 + p / 100) * (1 - q / 100), 10 * ans),
      table(
        "Population change",
        ["Region", "Change in Year 1", "Change in Year 2"],
        ["Region A", `−${qa}%`, `+${pa}%`],
        ["Region B", `+${p}%`, `−${q}%`],
      ),
    );
  }),
  G("mean-median-two-added", 2, "a", (r) => {
    const m0 = r.int(20, 40),
      e = r.int(2, 3),
      d = r.pick([4, 6]),
      half = (9 * d) / 2,
      g = r.int(1, d === 4 ? 1 + 2 * e : 8),
      sorted = [-10, -6, -3, 0, e, e + 3, 16 - 2 * e].map((o) => m0 + o),
      shown = [3, 0, 5, 1, 6, 2, 4].map((i) => sorted[i]!),
      a = m0 + half - g,
      b = m0 + half + g;
    const sum7 = sorted.reduce((s, x) => s + x, 0),
      nine = [...sorted, a, b].sort((x, y) => x - y);
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return Q(
      `The table shows the number of customers a bakery served on each of 7 days. On the next 2 days, the bakery served ${a} and ${b} customers. Which statement correctly compares the mean and median of all 9 days with the mean and median of the original 7 days?`,
      `The mean increases by ${d}, and the median increases by ${e}.`,
      [
        `The mean increases by ${d}, and the median does not change.`,
        `The mean increases by ${e}, and the median increases by ${d}.`,
        `The mean increases by ${half}, and the median increases by ${e}.`,
      ],
      `The 7 values sum to ${sum7}, so the mean is ${m0}; in order, the median is the 4th value, ${sorted[3]}. With ${a} and ${b}, the sum is ${sum7 + a + b} and the mean is ${m0 + d}. Both new values exceed every old value, so the new median is the 5th of 9 values, ${sorted[4]}, an increase of ${e}. Keeping the median unchanged ignores that the middle position moves, swapping the two amounts mixes up the statistics, and an increase of ${half} compares the mean of the 2 new days with the old mean.`,
      sum7 === 7 * m0 &&
        (sum7 + a + b) / 9 - m0 === d &&
        nine[4]! - sorted[3]! === e &&
        a > sorted[6]! &&
        b > a,
      table(
        "Customers served",
        ["Day", "Customers"],
        ...days.map((day, i): [string, number] => [day, shown[i]!]),
      ),
    );
  }),
  // Advanced Math
  G("projectile-two-points-symmetric", 1, "a", (r) => {
    const tv = r.pick([3, 4]),
      c = r.int(2, 15),
      t2 = tv === 3 ? r.pick([2, 4]) : r.pick([2, 3, 5, 6]),
      h = (t: number) => -5 * t * t + 10 * tv * t + c,
      y1 = h(1),
      y2 = h(t2),
      b = (y2 - y1 + 5 * (t2 * t2 - 1)) / (t2 - 1),
      c2 = y1 + 5 - b,
      ans = 2 * tv - 1;
    return Q(
      `A ball is thrown upward from a platform. Its height h(t), in meters, t seconds after it is thrown is modeled by h(t) = −5t² + bt + c, where b and c are constants. The ball is ${y1} meters high at t = 1 and ${y2} meters high at t = ${t2}. At what other time t, in seconds, is the ball ${y1} meters high?`,
      ans,
      [tv, 2 * tv, t2],
      `Substituting both points gives b + c = ${y1 + 5} and ${t2}b + c = ${y2 + 5 * t2 * t2}, so b = ${b} and c = ${c2}. The vertex is at t = ${b}/10 = ${tv}, and heights are symmetric about it, so the other time is 2(${tv}) − 1 = ${ans}. ${tv} is the time of the maximum, ${2 * tv} solves −5t² + bt = 0 while ignoring c, and ${t2} is the other given time.`,
      b === 10 * tv && c2 === c && -5 * ans * ans + b * ans + c2 === y1 && ans !== 1,
    );
  }),
  G("exponential-two-readings-time", 1, "a", (r) => {
    const { a, b, k, t1, j } = draw(
      () => {
        const b = r.pick([2, 2, 3]),
          k = b === 3 ? 2 : r.pick([2, 3]),
          t1 = r.int(1, 2),
          j = b === 3 ? 1 : r.int(1, 2),
          a = r.pick([100, 200, 250, 400, 500]);
        return { a, b, k, t1, j };
      },
      ({ k, t1, j }) => {
        const t2 = t1 + k,
          T = t2 + k * j;
        return distinct(T, T - t1, T - t2, t2 + j);
      },
    );
    const t2 = t1 + k,
      T = t2 + k * j,
      n1 = a * b ** t1,
      n2 = a * b ** t2,
      z = a * b ** T;
    return Q(
      `A biologist models the number of bacteria in a culture t hours after the start of an experiment with the function N(t) = a(b)ᵗ, where a and b are positive constants. There were ${usd(n1)} bacteria at t = ${t1} and ${usd(n2)} bacteria at t = ${t2}. According to the model, how many hours after the start of the experiment will there be ${usd(z)} bacteria?`,
      T,
      [T - t1, T - t2, t2 + j],
      `Dividing the readings gives b${k === 2 ? "²" : "³"} = ${n2 / n1}, so b = ${b} and a = ${a}. Then ${a}(${b})ᵗ = ${usd(z)} gives ${b}ᵗ = ${b ** T}, so t = ${T}. ${T - t1} and ${T - t2} count hours from a reading instead of from the start, and ${t2 + j} treats the ${k}-hour factor ${n2 / n1} as an hourly factor.`,
      n2 / n1 === b ** k && z / n2 === b ** (T - t2) && a * b ** T === z,
    );
  }),
  G("linear-demand-max-revenue", 1, "a", (r) => {
    const m = r.pick([10, 20, 25, 40]),
      K = r.pick([40, 48, 50, 60, 64, 70, 80]),
      p1 = r.int(8, K / 2 - 4),
      p2 = p1 + r.pick([4, 5, 6, 8]),
      A1 = m * (K - p1),
      A2 = m * (K - p2),
      slope = (A2 - A1) / (p2 - p1),
      zero = p1 + A1 / -slope,
      ans = zero / 2;
    const R = (p: number) => p * (A1 + slope * (p - p1));
    // Each wrong price is one named mistake; take the first three that differ from the answer.
    const better = R(p2) >= R(p1) ? p2 : p1;
    const mistakes = (
      [
        [K, `${K} is the price at which no tickets sell`],
        [better, `${better} is only the better of the two given prices`],
        [(p1 + p2) / 2, `${(p1 + p2) / 2} averages the two given prices`],
        [ans + m / 2, `${ans + m / 2} adds half the drop of ${m} tickets to the best price`],
        [K / 4, `${K / 4} halves the best price`],
        [K - p2, `${K - p2} counts the $1 increases left after $${p2} before sales reach zero`],
        [K - p1, `${K - p1} counts the $1 increases left after ${p1} before sales reach zero`],
        [
          better === p2 ? p1 : p2,
          `${better === p2 ? p1 : p2} is the given price with the lower revenue`,
        ],
        [
          ans - (p2 - p1),
          `${ans - (p2 - p1)} subtracts the gap between the two given prices from the best price`,
        ],
        [
          ans + (p2 - p1),
          `${ans + (p2 - p1)} adds the gap between the two given prices to the best price`,
        ],
      ] as [number, string][]
    )
      .filter(
        ([v], i, all) => Number.isInteger(v) && v !== ans && all.findIndex(([w]) => w === v) === i,
      )
      .slice(0, 3);
    return Q(
      `A theater finds that the number of tickets it sells for a show is a linear function of the ticket price. At a price of $${p1}, it sells ${A1} tickets, and at a price of $${p2}, it sells ${A2} tickets. Based on this model, what ticket price, in dollars, gives the theater the greatest revenue from ticket sales?`,
      ans,
      mistakes.map(([v]) => v),
      `Tickets fall by ${m} for each $1 increase, so the number sold is ${m}(${K} − p). Revenue is R = ${m}p(${K} − p), a downward parabola with zeros at 0 and ${K}, so its maximum is at p = ${ans}. ${mistakes.map(([, why]) => why).join("; ")}.`,
      slope === -m && zero === K && R(ans) > R(ans - 1) && R(ans) > R(ans + 1),
    );
  }),
  // Algebra
  G("mixture-acid-source", 0, "a", (r) => {
    const options: [number, number, number, number][] = [];
    for (const p1 of [10, 20])
      for (const p2 of [40, 50, 60])
        for (let u = 1; u <= 4; u++)
          for (let v = 1; v <= 4; v++)
            if (
              u !== v &&
              (p1 * u + p2 * v) % (u + v) === 0 &&
              distinct(10 * v, 10 * u, (p2 * v) / 10, (p1 * u) / 10)
            )
              options.push([p1, p2, u, v]);
    const [p1, p2, u, v] = r.pick(options),
      s = r.int(1, 3),
      x = 10 * s * u,
      y = 10 * s * v,
      n = x + y,
      target = (p1 * u + p2 * v) / (u + v),
      ans = (p2 * y) / 100;
    return Q(
      `A chemist mixes a ${p1}% acid solution with a ${p2}% acid solution to make ${n} liters of a ${target}% acid solution. How many liters of pure acid in the mixture come from the ${p2}% solution?`,
      ans,
      [y, x, (p1 * x) / 100],
      `Let x and y be the liters of the ${p1}% and ${p2}% solutions. Then x + y = ${n} and ${p1 / 100}x + ${p2 / 100}y = ${(target * n) / 100}. Solving gives x = ${x} and y = ${y}, so the ${p2}% solution supplies ${p2 / 100}(${y}) = ${ans} liters of acid. ${y} is the volume of that solution, ${x} is the other volume, and ${(p1 * x) / 100} is the acid from the ${p1}% solution.`,
      x + y === n && near((p1 * x + p2 * y) / 100, (target * n) / 100) && ans === (p2 * y) / 100,
    );
  }),
  G("tables-seats-rental-cost", 0, "a", (r) => {
    const { x, y, R, C } = draw(
      () => ({
        x: r.int(5, 14),
        y: r.int(5, 14),
        R: r.pick([18, 20, 22, 24, 25, 30]),
        C: r.pick([8, 10, 12, 14, 15]),
      }),
      ({ x, y, R, C }) => x !== y && distinct(R * x + C * y, R * y + C * x, R * x, R * (x + y)),
    );
    const n = x + y,
      seats = 10 * x + 6 * y,
      ans = R * x + C * y;
    return Q(
      `An event planner rents ${n} tables for a banquet. Each round table seats 10 people, and each rectangular table seats 6 people. All ${seats} seats at the tables are filled. Round tables rent for $${R} each, and rectangular tables rent for $${C} each. What is the total rental cost, in dollars, for the tables?`,
      ans,
      [R * y + C * x, R * x, R * n],
      `With r round and t rectangular tables, r + t = ${n} and 10r + 6t = ${seats}. Subtracting 6 times the first equation gives 4r = ${seats - 6 * n}, so r = ${x} and t = ${y}. The cost is ${R}(${x}) + ${C}(${y}) = ${ans}. ${R * y + C * x} swaps the two counts, ${R * x} counts only the round tables, and ${R * n} prices every table as round.`,
      x + y === n && 10 * x + 6 * y === seats && (seats - 6 * n) / 4 === x,
    );
  }),
];
