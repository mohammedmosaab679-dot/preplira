import type { ShapeFamily } from "./sat-style-math-families";
import { F, Q, bars, frac, near, table } from "./v11-kit";

/** Distinct numerical distractors for reviewed parameterized questions, including fractions. */
export const reviewedWrong = (answer: number | string, candidates: (number | string)[]) => {
  const parts = (value: number | string) => String(value).split("/").map(Number);
  const value = (v: number | string) => {
    const [n, d = 1] = parts(v);
    return n! / d;
  };
  const [n, d = 1] = parts(answer);
  const seen = new Set([value(answer).toFixed(9)]);
  return [...candidates, frac(n! + d, d), frac(n! - d, d), frac(n! + 2 * d, d)]
    .filter((candidate) => {
      const key = value(candidate).toFixed(9);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3);
};

/** Whole-number candidates only, so a whole-number answer does not stand out. */
export const wholeNumbers = (candidates: (number | string)[]) =>
  candidates.filter((candidate) => Number.isInteger(Number(candidate)));
/** Sales figures whose restoring change is a whole, nonzero percent. */
const SALES_CASES = [200, 300, 400, 500].flatMap((a) =>
  [200, 300, 400, 500, 600].flatMap((b) =>
    [10, 20, 30, 40].flatMap((p) =>
      [10, 20, 30]
        .filter((q) => {
          const change = b * q - a * p;
          return change !== 0 && (100 * change) % (b * (100 - q)) === 0;
        })
        .map((q) => [a, b, p, q] as const),
    ),
  ),
);
/** Price and sales changes whose restoring price change is a whole, nonzero percent. */
const REVENUE_CASES = [
  [25, 36],
  [60, 50],
  [25, 60],
  [25, 50],
  [25, 68],
  [100, 60],
  [150, 50],
  [100, 75],
] as const;

/** Original table and graph families: v10 reused a small set of charts in this domain. */
export const V11_MATH_DATA: ShapeFamily[] = [
  // ---------- advanced ----------
  F("independent-cell", 2, "a", (r) => {
    const a = r.int(2, 5),
      b = r.int(2, 5),
      k = r.int(3, 8),
      m = r.int(2, 4);
    const x = a * k,
      y = b * k,
      p = x * m,
      q = y * m;
    return Q(
      `The table shows how students in two grades travel to school, where n is a constant. The fraction who walk is the same in both grades. If a student who rides is selected at random from the two grades combined, what is the probability that the student is in grade 11?`,
      frac(q, y + q),
      reviewedWrong(frac(q, y + q), [
        frac(p, x + y + p + q),
        frac(q, p + q),
        frac(y, y + q),
        frac(x, x + y),
        frac(p, p + q + y),
      ]),
      `Equal walking fractions give n = ${p}(${y})/${x} = ${q}. There are ${y} + ${q} = ${y + q} riders in all, of whom ${q} are in grade 11, so the probability is ${frac(q, y + q)}.`,
      near(x / (x + y), p / (p + q)) && near(q / (y + q), m / (1 + m)),
      table("Travel to school", ["", "Walk", "Ride"], ["Grade 10", x, y], ["Grade 11", p, "n"]),
    );
  }),
  F("combined-class-mean", 2, "a", (r) => {
    // Class sizes are multiples of the third, so the points added are a whole number.
    const n3 = r.int(6, 10),
      n1 = n3 * r.int(1, 2),
      n2 = n3 * r.int(1, 2),
      m1 = r.int(70, 78),
      m2 = m1 + r.int(2, 5),
      m3 = r.int(64, 69),
      k = r.int(1, 3);
    const total = n1 * m1 + n2 * m2 + n3 * m3 + k * (n1 + n2 + n3);
    return Q(
      `The table gives the number of students and the mean score in each of three classes. The third class's scores were each increased by the same amount so that the mean for all three classes combined became ${m2 + k}. How many points were added to each third-class score?`,
      frac((m2 + k) * (n1 + n2 + n3) - (total - k * (n1 + n2 + n3)), n3),
      reviewedWrong(frac((m2 + k) * (n1 + n2 + n3) - (total - k * (n1 + n2 + n3)), n3), [
        m2 + k - m3,
        m2 + k - m3 + k,
        (n1 / n3) * (m2 + k - m1),
        k,
        frac((m2 + k) * (n1 + n2 + n3) - (total - k * (n1 + n2 + n3)), n1 + n2 + n3),
      ]),
      `The original total is ${n1 * m1} + ${n2 * m2} + ${n3 * m3} = ${total - k * (n1 + n2 + n3)}. The target total is ${m2 + k}(${n1 + n2 + n3}). Only ${n3} scores change, so the increase per score is ${frac((m2 + k) * (n1 + n2 + n3) - (total - k * (n1 + n2 + n3)), n3)}.`,
      near(
        (n1 * m1 + n2 * m2 + n3 * m3 + ((m2 + k) * (n1 + n2 + n3) - (total - k * (n1 + n2 + n3)))) /
          (n1 + n2 + n3),
        m2 + k,
      ),
      table(
        "Scores by class",
        ["Class", "Students", "Mean score"],
        ["First", n1, m1],
        ["Second", n2, m2],
        ["Third", n3, m3],
      ),
    );
  }),
  F("transfer-between-bars", 2, "a", (r) => {
    const k = r.int(7, 12),
      t = r.int(3, 8),
      a = 3 * k + t,
      b = 2 * k - t,
      c = r.int(10, 30);
    return Q(
      `The bar graph shows the number of books on three shelves. Some books are moved from shelf P to shelf Q so that the ratio of books on shelf P to books on shelf Q becomes 3 to 2. How many books are moved?`,
      t,
      [t + 2, a - b === t ? t + 5 : a - b, 2 * k],
      `Shelves P and Q hold ${a + b} books, which must split as ${3 * k} and ${2 * k}. So ${a} − ${3 * k} = ${t} books are moved.`,
      (a - t) * 2 === (b + t) * 3 && b > 0,
      bars("Books on each shelf", ["P", a], ["Q", b], ["R", c]),
    );
  }),
  F("regional-change", 2, "a", (r) => {
    const [a, b, p, q] = r.pick(SALES_CASES),
      na = (a * (100 + p)) / 100,
      nb = (b * (100 - q)) / 100;
    return Q(
      `The table shows a company's sales in two regions and the percent by which each changed the next year. To restore the original combined sales total, by what percent would second-year South sales need to change if second-year North sales stayed fixed? (A decrease is negative.)`,
      frac(100 * (a + b - na - nb), nb),
      reviewedWrong(
        frac(100 * (a + b - na - nb), nb),
        wholeNumbers([
          frac(100 * (na + nb - a - b), nb),
          frac(100 * (a + b - na - nb), a + b),
          frac(100 * (a + b - na - nb), b),
          q - p,
          q,
        ]),
      ),
      `Second-year sales are ${na} in North and ${nb} in South. To reach ${a + b} in total with North fixed, South must change by ${a + b - na - nb}. Relative to its current sales of ${nb}, this is ${frac(100 * (a + b - na - nb), nb)}%.`
        .replace(/= -/g, "= −")
        .replace(/is -/g, "is −"),
      near(na + nb * (1 + (a + b - na - nb) / nb), a + b),
      table(
        "Sales by region",
        ["Region", "First-year sales ($1,000s)", "Change"],
        ["North", a, `+${p}%`],
        ["South", b, `−${q}%`],
      ),
    );
  }),
  F("union-from-table", 2, "a", (r) => {
    const a = r.int(3, 8),
      b = r.int(2, 8),
      c = r.int(4, 12),
      d = r.int(3, 9),
      n = a + b + c + d;
    return Q(
      `The table classifies the members of an orchestra. One member is selected at random from those who play a string instrument, have played for more than 5 years, or both. What is the probability that the selected member satisfies exactly one of these two conditions?`,
      frac(a + d, a + b + d),
      reviewedWrong(frac(a + d, a + b + d), [
        frac(a + d, n),
        frac(b, a + b + d),
        frac(a + b + d, n),
        frac(d, a + b + d),
        frac(a, a + b + d),
        frac(a + b, a + b + d),
        frac(b, n),
        frac(a, n),
      ]),
      `The eligible group contains ${a} + ${b} + ${d} = ${a + b + d} members. Exactly one condition holds for ${a} + ${d} = ${a + d} of them; the ${b} experienced string players satisfy both and are excluded from the numerator. The probability is ${frac(a + d, a + b + d)}.`,
      near((a + d) / (a + b + d), 1 - b / (a + b + d)),
      table(
        "Orchestra members",
        ["", "5 years or fewer", "More than 5 years"],
        ["Strings", a, b],
        ["Other", c, d],
      ),
    );
  }),
  F("merged-density", 2, "a", (r) => {
    const a = 10 * r.int(2, 6),
      b = 10 * r.int(3, 9),
      p = r.int(40, 90),
      q = r.int(100, 200),
      total = a * p + b * q;
    return Q(
      `The table gives the area and population density of two districts. They merge and add an uninhabited parcel whose area is half the area of East. How many new residents must then move in to give the enlarged district a population density of ${q} people per square kilometer?`,
      q * (a + b + a / 2) - total,
      reviewedWrong(q * (a + b + a / 2) - total, [q * (a + b) - total, q * (a + b + a / 2), total]),
      `The existing population is ${a}(${p}) + ${b}(${q}) = ${total}. The enlarged area is ${a} + ${b} + ${a / 2} = ${a + b + a / 2}. At density ${q}, it needs ${q * (a + b + a / 2)} residents, so ${q * (a + b + a / 2) - total} must move in.`,
      near((total + q * (a + b + a / 2) - total) / (a + b + a / 2), q),
      table(
        "Districts",
        ["District", "Area (km²)", "People per km²"],
        ["East", a, p],
        ["West", b, q],
      ),
    );
  }),
  F("median-after-adding", 2, "a", (r) => {
    const v = r.int(2, 5),
      f = [r.int(3, 5), r.int(2, 4), r.int(2, 4), r.int(3, 5)],
      n = f.reduce((s, x) => s + x, 0);
    const list = f.flatMap((c, i) => Array<number>(c).fill(v + i * 2));
    const need = 2 * (f[2]! + f[3]!) - n + 0;
    const k = need > 0 ? need : 2;
    const after = [...list, ...Array<number>(k).fill(v)].sort((a, b) => a - b),
      m = after.length;
    const med = m % 2 ? after[(m - 1) / 2]! : (after[m / 2 - 1]! + after[m / 2]!) / 2;
    return Q(
      `The table shows the number of goals a team scored in each of ${n} games. In the next ${k} games, the team scored ${v} goals each time. What is the median number of goals for all ${n + k} games?`,
      med,
      [v + 6, med + 2, med + 1],
      `In order, the ${n + k} values begin with ${f[0]! + k} values of ${v}. The middle of the list gives a median of ${med}.`,
      m === n + k,
      table(
        "Goals per game",
        ["Goals", "Games"],
        [`${v}`, f[0]!],
        [`${v + 2}`, f[1]!],
        [`${v + 4}`, f[2]!],
        [`${v + 6}`, f[3]!],
      ),
    );
  }),
  F("same-kind-pair", 2, "a", (r) => {
    const a = r.int(3, 6),
      b = r.int(3, 6),
      c = r.int(2, 4),
      n = a + b + c,
      top = a * (a - 1) + b * (b - 1) + c * (c - 1);
    return Q(
      `The bar graph shows the number of marbles of each color in a bag. Two marbles are drawn at random without replacement. What is the probability that the two marbles are the same color?`,
      frac(top, n * (n - 1)),
      [
        frac(a * a + b * b + c * c, n * n),
        frac(n * (n - 1) - top, n * (n - 1)) === frac(top, n * (n - 1))
          ? "1/9"
          : frac(n * (n - 1) - top, n * (n - 1)),
        frac(a * (a - 1), n * (n - 1)),
      ],
      `There are ${n * (n - 1)} ordered pairs, and ${top} of them have matching colors, so the probability is ${frac(top, n * (n - 1))}.`,
      near(
        (a / n) * ((a - 1) / (n - 1)) +
          (b / n) * ((b - 1) / (n - 1)) +
          (c / n) * ((c - 1) / (n - 1)),
        top / (n * (n - 1)),
      ),
      bars("Marbles in the bag", ["Red", a], ["Blue", b], ["Green", c]),
    );
  }),
  F("scaled-strata", 2, "a", (r) => {
    const s1 = 10 * r.int(2, 4),
      s2 = 10 * r.int(2, 5),
      p1 = r.int(2, 7),
      p2 = r.int(2, 8),
      y1 = (s1 * p1) / 10,
      y2 = (s2 * p2) / 10,
      N1 = 100 * r.int(3, 9),
      N2 = 100 * r.int(4, 12),
      est = (N1 * p1 + N2 * p2) / 10;
    return Q(
      `Random samples of members were taken separately from two clubs, as shown in the table. Based on the samples, what is the best estimate of the total number of members of the two clubs who favor a merger?`,
      est,
      [
        Math.round(((N1 + N2) * (y1 + y2)) / (s1 + s2)) === est
          ? est + 30
          : Math.round(((N1 + N2) * (y1 + y2)) / (s1 + s2)),
        y1 + y2,
        (N1 * p1) / 10,
      ],
      `The estimates are ${y1}/${s1} of ${N1}, or ${(N1 * p1) / 10}, and ${y2}/${s2} of ${N2}, or ${(N2 * p2) / 10}, for a total of ${est}.`,
      near((y1 / s1) * N1 + (y2 / s2) * N2, est),
      table(
        "Club samples",
        ["Club", "Members", "Sampled", "Favor merger"],
        ["Lakeside", N1, s1, y1],
        ["Hilltop", N2, s2, y2],
      ),
    );
  }),
  F("trip-graph-average", 2, "a", (r) => {
    const t1 = r.int(1, 2),
      t2 = r.int(1, 3),
      ride = t1 + t2,
      T = ride + 1,
      v = 4 * r.int(4, 8),
      total = v * ride,
      d1 = v * t1 - 2 * r.int(1, 4);
    return Q(
      `The table shows the distance a cyclist had traveled at several times during a trip that included a rest. What was the cyclist's average speed, in kilometers per hour, for the time the cyclist was not resting?`,
      v,
      [Math.round(total / T), v + 3, total],
      `The distance did not change between hours ${t1} and ${t1 + 1}, so the cyclist rode for ${ride} hours. The average speed was ${total}/${ride} = ${v}.`,
      near(total / ride, v) && d1 > 0,
      table(
        "Cyclist's progress",
        ["Time (hours)", "Distance (km)"],
        ["0", 0],
        [`${t1}`, d1],
        [`${t1 + 1}`, d1],
        [`${T}`, total],
      ),
    );
  }),
  F("revenue-change-table", 2, "a", (r) => {
    const p = 4 * r.int(5, 15),
      n = 100 * r.int(1, 4),
      [up, down] = r.pick(REVENUE_CASES);
    const before = p * n,
      after = (before * (100 + up) * (100 - down)) / 10000;
    return Q(
      `The table shows last year's price and sales of a backpack. This year the price is ${up}% higher and the number sold is ${down}% lower. By what percent must this year's price change to restore last year's revenue if this year's number sold stays fixed? (A decrease is negative.)`,
      frac(100 * (before - after), after),
      reviewedWrong(
        frac(100 * (before - after), after),
        wholeNumbers([
          down - up,
          frac(100 * (before - after), before),
          frac(100 * (after - before), after),
          down,
        ]),
      ),
      `Last year's revenue was ${p}(${n}) = ${before}. This year's is ${before}(${(100 + up) / 100})(${(100 - down) / 100}) = ${after}. With quantity fixed, price must be multiplied by ${before}/${after}, so its percent change is 100(${before}/${after} − 1) = ${frac(100 * (before - after), after)}.`,
      near(after * (1 + (before - after) / after), before),
      table("Backpack sales last year", ["", "Last year"], ["Price ($)", p], ["Number sold", n]),
    );
  }),
  F("unknown-bar-mean", 2, "a", (r) => {
    const m = r.int(20, 40),
      a = m - r.int(2, 8),
      b = m + r.int(1, 6),
      c = m - r.int(0, 4),
      x = 4 * m - a - b - c,
      k = r.int(2, 5),
      y = 5 * (m + k) - 4 * m - x;
    return Q(
      `The table shows a player's scores in four games, with a mean of ${m}. The entry x was later found to be half the actual third-game score and was corrected. What fifth-game score would make the mean of the five corrected scores ${m + k}?`,
      y,
      reviewedWrong(y, [x === y ? y + 3 : x, m + k, y - m]),
      `The listed total is 4(${m}) = ${4 * m}, giving x = ${4 * m} − ${a + b + c} = ${x}. Correcting x to 2x raises the total to ${4 * m + x}. Five games must total ${5 * (m + k)}, so the fifth score is ${y}.`,
      near((a + b + c + 2 * x + y) / 5, m + k),
      table("Points by game", ["Game", "Points"], ["1", a], ["2", b], ["3", "x"], ["4", c]),
    );
  }),
  // ---------- standard ----------
  F("top-two-bars", 2, "s", (r) => {
    const v = [r.int(40, 50), r.int(28, 38), r.int(15, 25), r.int(5, 14)];
    return Q(
      `The bar graph shows the number of votes for each of four mascots. How many more votes did the two most popular mascots receive together than the two least popular mascots?`,
      v[0]! + v[1]! - v[2]! - v[3]!,
      [v[0]! - v[3]!, v[0]! + v[1]!, v[0]! - v[1]!],
      `(${v[0]} + ${v[1]}) − (${v[2]} + ${v[3]}) = ${v[0]! + v[1]! - v[2]! - v[3]!}.`,
      v[1]! > v[2]!,
      bars(
        "Votes for a mascot",
        ["Hawk", v[1]!],
        ["Otter", v[3]!],
        ["Lynx", v[0]!],
        ["Ram", v[2]!],
      ),
    );
  }),
  F("five-bar-mean", 2, "s", (r) => {
    const m = r.int(12, 30),
      a = r.int(1, 6),
      b = r.int(1, 5),
      v = [m - a, m + b, m + a + 1, m - b, m - 1];
    return Q(
      `The bar graph shows the number of hours a machine ran on five days. What is the mean number of hours per day?`,
      m,
      [m + 2, v[2]!, m - 1],
      `The total is ${5 * m} hours, so the mean is ${5 * m}/5 = ${m}.`,
      v.reduce((s, x) => s + x, 0) === 5 * m,
      bars(
        "Hours the machine ran",
        ["Mon", v[0]!],
        ["Tue", v[1]!],
        ["Wed", v[2]!],
        ["Thu", v[3]!],
        ["Fri", v[4]!],
      ),
    );
  }),
  F("row-percent", 2, "s", (r) => {
    const p = 5 * r.int(5, 15),
      n = 20 * r.int(4, 9),
      y = (n * p) / 100,
      m = r.int(30, 90),
      k = r.int(10, 60);
    return Q(
      `The table shows responses to a survey about a new trail. What percent of the hikers who responded support the trail?`,
      p,
      [100 - p === p ? p + 5 : 100 - p, Math.round((100 * y) / (n + m + k)), y === p ? p + 1 : y],
      `${y}/${n} = ${p}%.`,
      near((100 * y) / n, p),
      table("Trail survey", ["", "Support", "Oppose"], ["Hikers", y, n - y], ["Cyclists", m, k]),
    );
  }),
  F("given-column", 2, "s", (r) => {
    const a = r.int(10, 30),
      b = r.int(12, 35),
      c = r.int(8, 25),
      d = r.int(10, 28),
      right = frac(b, b + d);
    const wrong = [
      ...new Set([
        frac(b, a + b),
        frac(b, a + b + c + d),
        frac(d, b + d),
        frac(a, a + c),
        frac(b + 1, b + d + 2),
      ]),
    ].filter((w) => w !== right);
    return Q(
      `The table classifies the dogs at a shelter by age and size. If one of the large dogs is chosen at random, what is the probability that it is a puppy?`,
      right,
      wrong,
      `There are ${b + d} large dogs, and ${b} of them are puppies.`,
      near(b / (b + d), 1 - d / (b + d)),
      table("Dogs at the shelter", ["", "Small", "Large"], ["Puppies", a, b], ["Adults", c, d]),
    );
  }),
  F("lowest-unit-price", 2, "s", (r) => {
    const u = [r.int(5, 7), r.int(8, 9), r.int(10, 12)],
      n = [r.int(4, 9), r.int(10, 14), r.int(15, 20)];
    return Q(
      `The table shows the price of three packages of batteries. What is the lowest price per battery among the packages, in cents?`,
      10 * u[0]!,
      [10 * u[1]!, 10 * u[2]!, 10 * u[0]! + 5],
      `The prices per battery are ${u.map((x) => 10 * x).join(", ")} cents in some order, and the lowest is ${10 * u[0]!}.`,
      u[0]! < u[1]!,
      table(
        "Battery packages",
        ["Package", "Batteries", "Price (cents)"],
        ["Small", n[0]!, n[0]! * 10 * u[2]!],
        ["Medium", n[1]!, n[1]! * 10 * u[0]!],
        ["Large", n[2]!, n[2]! * 10 * u[1]!],
      ),
    );
  }),
  F("frequency-median", 2, "s", (r) => {
    const a = r.int(2, 4),
      b = r.int(3, 5),
      c = r.int(6, 9),
      d = r.int(2, 4),
      n0 = a + b + c + d,
      extra = n0 % 2 ? 0 : 1,
      f = [a, b, c + extra, d],
      n = n0 + extra;
    const list = f.flatMap((k, i) => Array<number>(k).fill(i + 1)),
      med = list[(n - 1) / 2]!;
    return Q(
      `The table shows the number of pets owned by each of ${n} families. What is the median number of pets?`,
      med,
      [med + 1, med - 1 < 1 ? 5 : med - 1, n],
      `The middle of ${n} values is the ${(n + 1) / 2}th value, which is ${med}.`,
      n % 2 === 1,
      table(
        "Pets owned",
        ["Pets", "Families"],
        ["1", f[0]!],
        ["2", f[1]!],
        ["3", f[2]!],
        ["4", f[3]!],
      ),
    );
  }),
  F("frequency-mean-simple", 2, "s", (r) => {
    const k = r.int(2, 5),
      f = [k, 2 * k, k],
      v = r.int(2, 6),
      d = r.int(1, 3);
    return Q(
      `The table shows the lengths, in kilometers, of the runs that a runner took in one month. What was the mean length of the runs, in kilometers?`,
      v + d,
      [v, v + 2 * d, v + d + 1],
      `The total length is ${f[0]! * v + f[1]! * (v + d) + f[2]! * (v + 2 * d)} kilometers for ${4 * k} runs, so the mean is ${v + d}.`,
      near((f[0]! * v + f[1]! * (v + d) + f[2]! * (v + 2 * d)) / (4 * k), v + d),
      table(
        "Runs in one month",
        ["Length (km)", "Number of runs"],
        [`${v}`, f[0]!],
        [`${v + d}`, f[1]!],
        [`${v + 2 * d}`, f[2]!],
      ),
    );
  }),
  F("first-to-last-percent", 2, "s", (r) => {
    const a = 20 * r.int(1, 4),
      p = 25 * r.int(1, 5),
      b = (a * (100 + p)) / 100,
      m = a + r.int(1, 4);
    return Q(
      `The bar graph shows the number of members of a club in three years. By what percent did the number of members increase from 2019 to 2021?`,
      p,
      [b - a === p ? p + 10 : b - a, 100 + p, p + 5],
      `(${b} − ${a})/${a} = ${p / 100}, or ${p}%.`,
      near((100 * (b - a)) / a, p),
      bars("Club members", ["2019", a], ["2020", m], ["2021", b]),
    );
  }),
  F("order-total", 2, "s", (r) => {
    const a = r.int(2, 6),
      b = r.int(3, 8),
      c = r.int(1, 5),
      x = r.int(4, 9),
      y = r.int(2, 6),
      z = r.int(8, 15),
      t = a * x + b * y + c * z;
    return Q(
      `The table shows the items in an order and the price of each. If a $${5} coupon is used, what is the total cost of the order, in dollars?`,
      t - 5,
      [t, x + y + z - 5, t - 10],
      `${a}(${x}) + ${b}(${y}) + ${c}(${z}) − 5 = ${t - 5}.`,
      t - 5 > 0,
      table(
        "Items ordered",
        ["Item", "Quantity", "Price each ($)"],
        ["Brushes", a, x],
        ["Pencils", b, y],
        ["Canvases", c, z],
      ),
    );
  }),
  F("missing-day", 2, "s", (r) => {
    const m = r.int(15, 35),
      a = m + r.int(1, 6),
      b = m - r.int(1, 6),
      c = m + r.int(0, 4),
      x = 4 * m - a - b - c;
    return Q(
      `The table shows the number of customers a shop had on four days, where x is a constant. The mean number of customers per day was ${m}. What is the value of x?`,
      x,
      [m, x + 4, 4 * m - a],
      `The total is 4(${m}) = ${4 * m}, so x = ${4 * m} − ${a + b + c} = ${x}.`,
      near((a + b + c + x) / 4, m) && x > 0,
      table("Customers each day", ["Day", "Customers"], ["1", a], ["2", b], ["3", c], ["4", "x"]),
    );
  }),
  F("missing-cell-total", 2, "s", (r) => {
    const a = r.int(12, 40),
      b = r.int(10, 35),
      c = r.int(14, 38),
      d = r.int(9, 30);
    return Q(
      `The table summarizes the ${a + b + c + d} plants in a greenhouse. Some of the values are not shown. How many of the plants are indoor plants that are flowering?`,
      d,
      [a, a + b - c === d ? d + 4 : Math.abs(a + b - c), b + d],
      `The outdoor total is ${a} + ${c} = ${a + c}, leaving ${a + b + c + d} − ${a + c} = ${b + d} indoor plants. Of these, ${b} are not flowering, so ${d} are flowering.`,
      b + d - b === d,
      table(
        "Greenhouse plants",
        ["", "Flowering", "Not flowering", "Total"],
        ["Outdoor", a, c, a + c],
        ["Indoor", "", b, ""],
      ),
    );
  }),
  F("rate-table-predict", 2, "s", (r) => {
    const k = r.int(3, 9),
      b = r.int(5, 20),
      x = r.int(2, 4);
    return Q(
      `The table shows the total number of pages a copier has printed at several times. The copier prints at a constant rate. How many pages in all will it have printed at 10 minutes?`,
      10 * k + b,
      [10 * k, k * 10 + 2 * b, k * x * 4 + b],
      `The copier prints ${k * x}/${x} = ${k} pages per minute, so at 10 minutes it has printed ${b} + ${10 * k} = ${10 * k + b}.`,
      near(b + k * 10, 10 * k + b),
      table(
        "Pages printed",
        ["Minutes", "Pages"],
        ["0", b],
        [`${x}`, b + k * x],
        [`${2 * x}`, b + 2 * k * x],
      ),
    );
  }),
  F("relative-share", 2, "s", (r) => {
    const a = r.int(3, 9),
      b = r.int(4, 10),
      c = r.int(5, 11),
      k = r.int(3, 8);
    return Q(
      `The bar graph shows the number of tickets sold at three booths in one hour. At this rate, how many tickets would booth C sell while all three booths together sell ${k * (a + b + c)} tickets?`,
      k * c,
      [c, k * (a + b), k * c + k],
      `Booth C sells ${c} of every ${a + b + c} tickets, so it would sell ${k}(${c}) = ${k * c}.`,
      near((c / (a + b + c)) * k * (a + b + c), k * c),
      bars("Tickets sold in one hour", ["A", a], ["B", b], ["C", c]),
    );
  }),
  F("scatter-change", 2, "s", (r) => {
    const m = r.int(2, 5),
      b = r.int(5, 15),
      g = r.int(3, 8);
    const pts = Array.from(
      { length: 8 },
      (_, i) => [i + 1, m * (i + 1) + b + [1, -2, 2, 0, -1, 2, -2, 1][i]!] as [number, number],
    );
    return Q(
      `The scatterplot shows the number of weeks since planting and the height of eight seedlings, along with a line of best fit, y = ${m}x + ${b}. According to the line, by how many centimeters does the predicted height increase over ${g} weeks?`,
      m * g,
      [m * g + b, m, g + b],
      `The slope is ${m} centimeters per week, so over ${g} weeks the predicted height increases by ${m * g}.`,
      m * g === m * (1 + g) + b - (m + b),
      {
        kind: "scatter",
        xLabel: "Weeks since planting",
        yLabel: "Seedling height (cm)",
        points: pts,
        slope: m,
        intercept: b,
      },
    );
  }),
  F("scatter-above-line", 2, "s", (r) => {
    const m = r.int(3, 6),
      b = r.int(10, 20),
      off = r.pick([
        [3, -2, 2, -1, 4, -3, -2, 1],
        [-2, 3, -3, 2, -1, 2, -4, -2],
        [2, 1, -3, 3, 2, -2, -1, 4],
      ]),
      n = off.filter((x) => x > 0).length;
    return Q(
      `The scatterplot shows practice time and score for eight contestants, along with a line of best fit. For how many of the contestants was the actual score greater than the score predicted by the line?`,
      n,
      [8 - n === n ? n + 2 : 8 - n, n + 1, n - 1],
      `${n} of the eight points lie above the line of best fit.`,
      off.length === 8,
      {
        kind: "scatter",
        xLabel: "Practice time (hours)",
        yLabel: "Contest score",
        points: off.map((o, i) => [i + 1, m * (i + 1) + b + o] as [number, number]),
        slope: m,
        intercept: b,
      },
    );
  }),
  F("two-trips-table", 2, "s", (r) => {
    const v = 10 * r.int(4, 8),
      w = v + 10 * r.int(1, 3),
      t = r.int(2, 4),
      u = r.int(2, 4);
    return Q(
      `The table shows the distance and time for two parts of a drive. How much greater was the average speed for the second part than for the first, in kilometers per hour?`,
      w - v,
      [w, w * u - v * t === w - v ? w + v : Math.abs(w * u - v * t), v],
      `The speeds were ${v * t}/${t} = ${v} and ${w * u}/${u} = ${w}, a difference of ${w - v}.`,
      near((w * u) / u - (v * t) / t, w - v),
      table(
        "Parts of a drive",
        ["Part", "Distance (km)", "Time (hours)"],
        ["First", v * t, t],
        ["Second", w * u, u],
      ),
    );
  }),
  F("density-compare", 2, "s", (r) => {
    const d = r.int(2, 9),
      v = r.int(5, 12),
      e = d + r.int(1, 4),
      w = r.int(4, 10);
    return Q(
      `The table shows the mass and volume of two metal samples. What is the density, in grams per cubic centimeter, of the sample with the greater density?`,
      e,
      [d, e + 1, e * w],
      `The densities are ${d * v}/${v} = ${d} and ${e * w}/${w} = ${e}, so the greater is ${e}.`,
      near((e * w) / w, e) && e > d,
      table(
        "Metal samples",
        ["Sample", "Mass (g)", "Volume (cm³)"],
        ["X", d * v, v],
        ["Y", e * w, w],
      ),
    );
  }),
];
