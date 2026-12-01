import { F, Q, frac, near, num, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/** Keep reviewed numerical choices distinct, nonnegative, and integral when the answer is integral. */
export const v13Wrong = (answer: number | string, candidates: (number | string)[]) => {
  const read = (v: number | string) => {
    const [n, d = 1] = String(v).split("/").map(Number);
    return n! / d;
  };
  const target = read(answer);
  const [n, d = 1] = String(answer).split("/").map(Number);
  const seen = new Set([target.toFixed(9)]);
  const fallback = [1, -1, 2, -2, 3, 4].map((offset) => frac(n! + offset * d, d));
  return [...candidates, ...fallback]
    .filter((candidate) => {
      const value = read(candidate),
        key = value.toFixed(9);
      if (
        !Number.isFinite(value) ||
        value < 0 ||
        (Number.isInteger(target) && !Number.isInteger(value)) ||
        seen.has(key)
      )
        return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3);
};

/** Realism v13: problems set in real situations, so fewer questions read like bare templates. */
const G = (
  id: string,
  domain: 0 | 1,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({ ...F(id, domain, level, make), id: `v13-${id}` });

export const V13_MATH_CONTEXT: ShapeFamily[] = [
  // ---------- Algebra, advanced ----------
  G("rental-car-miles", 0, "a", (r) => {
    const d = r.int(24, 45),
      c = r.int(10, 30),
      n1 = r.int(2, 3),
      m1 = 100 * r.int(1, 2),
      n2 = n1 + r.int(2, 3),
      step = 100 * r.int(1, 2),
      m2 = n1 * (m1 + step) === n2 * m1 ? m1 + step + 100 : m1 + step;
    const C = (n: number, m: number) => d * n + (c * m) / 100;
    return Q(
      `A company rents cars for a fixed charge per day plus a fixed charge per mile. Renting a car for ${n1} days and driving ${m1} miles costs $${C(n1, m1)}. Renting a car for ${n2} days and driving ${m2} miles costs $${C(n2, m2)}. What does it cost, in dollars, to rent a car for 1 day and drive it 100 miles?`,
      d + c,
      [d, c, d + c + 5],
      `With d dollars per day and c dollars per 100 miles, ${n1}d + ${m1 / 100}c = ${C(n1, m1)} and ${n2}d + ${m2 / 100}c = ${C(n2, m2)}. Solving gives d = ${d} and c = ${c}, for a total of ${d + c}.`,
      n1 * m2 !== n2 * m1 && near(n1 * d + (m1 / 100) * c, C(n1, m1)),
    );
  }),
  G("divided-pen", 0, "a", (r) => {
    const w = r.int(6, 14),
      k = r.int(2, 3),
      d = r.int(1, 6),
      l = k * w + d,
      T = 3 * w + 2 * l;
    return Q(
      `A farmer uses ${T} meters of fencing to enclose a rectangular field and to divide it into two parts with one fence parallel to its shorter sides. The length of the field is ${d} ${d === 1 ? "meter" : "meters"} more than ${k === 2 ? "twice" : "three times"} its width. What is the area of the field, in square meters?`,
      w * l,
      [w * (l - d), w * l * 2, T * 2],
      `Three widths and two lengths give 3w + 2(${k}w + ${d}) = ${T}, so w = ${w} and the length is ${l}. The area is ${w * l}.`,
      3 * w + 2 * (k * w + d) === T,
    );
  }),
  G("bus-passengers", 0, "a", (r) => {
    const x = 6 * r.int(4, 10),
      a = r.int(3, 9),
      mid = (2 * x) / 3 + a,
      b = r.int(2, 8),
      even = mid % 2 === 0 ? a : a + 1,
      after = (2 * x) / 3 + even,
      end = after / 2 + b;
    return Q(
      `At the first stop, one-third of the passengers on a train get off and ${even} people get on. At the second stop, half of the passengers then on the train get off and ${b} people get on, leaving ${end} passengers. How many passengers were on the train before the first stop?`,
      x,
      [after, x - 6, end * 2],
      `Before ${b} people boarded there were ${end - b}, so there were ${after} after the first stop. Then (2/3)x + ${even} = ${after} gives x = ${x}.`,
      (x * 2) / 3 + even === after && after / 2 + b === end,
    );
  }),
  G("quiz-scoring", 0, "a", (r) => {
    const right = r.int(14, 26),
      wrong = r.int(3, 9),
      blank = r.int(2, 6),
      n = right + wrong + blank,
      p = r.int(4, 5),
      s = p * right - wrong,
      corrected = r.int(1, wrong - 1),
      revised = s + (p + 1) * corrected,
      remaining = wrong - corrected;
    return Q(
      `A contest has ${n} questions. A correct answer earns ${p} points, an incorrect answer loses 1 point, and a blank earns nothing. A contestant left ${blank} questions blank and scored ${s}. After some incorrect answers were changed to correct answers, the score became ${revised}, with the blanks unchanged. How many incorrect answers remained?`,
      remaining,
      v13Wrong(remaining, [wrong, corrected, right]),
      `Initially, ${p}c − (${n - blank} − c) = ${s} gives ${right} correct and ${wrong} incorrect. Each correction gains ${p + 1} points, so ${revised - s}/${p + 1} = ${corrected} answers were corrected. Thus ${remaining} incorrect answers remained.`,
      p * right - wrong === s &&
        p * (right + corrected) - remaining === revised &&
        right + corrected + remaining + blank === n,
    );
  }),
  G("paint-parts", 0, "a", (r) => {
    const k = r.int(2, 6),
      p = r.int(1, 2),
      q = p + r.int(1, 3),
      kept = r.int(1, k - 1),
      add = (q - p) * kept,
      removed = (p + q) * (k - kept);
    return Q(
      `A painter has ${(p + q) * k} liters of green paint made by mixing blue and yellow paint in the ratio ${p} to ${q}. Some well-mixed paint is poured away. Adding ${add} liters of pure blue paint then gives equal amounts of blue and yellow. How many liters were poured away?`,
      removed,
      v13Wrong(removed, [(p + q) * kept, (q - p) * (k - kept), removed + add]),
      `The paint left has ${p}t liters of blue and ${q}t liters of yellow. Equality after adding blue gives (${q} − ${p})t = ${add}, so t = ${kept}. The amount poured away is ${(p + q) * k} − ${(p + q) * kept} = ${removed} liters.`,
      near(
        (((p + q) * k - removed) * p) / (p + q) + add,
        (((p + q) * k - removed) * q) / (p + q),
      ) &&
        removed > 0 &&
        removed < (p + q) * k,
    );
  }),
  G("warehouse-sales", 0, "a", (r) => {
    const x = 20 * r.int(6, 20),
      a = 10 * r.int(1, 4),
      left1 = x * 0.6 - a,
      end = left1 / 2;
    return Q(
      `In its first week a shop sold 40% of its kites. In the second week it sold ${a} more kites. In the third week it sold half of the kites that remained, leaving ${end} kites. How many kites did the shop have at the beginning?`,
      x,
      [left1, 2 * x, x - 20],
      `Before the third week there were ${left1} kites, so 0.6k − ${a} = ${left1} and k = ${x}.`,
      near((0.6 * x - a) / 2, end) && end > 0,
    );
  }),
  G("track-runners", 0, "a", (r) => {
    const a = r.int(3, 5),
      b = a + r.int(1, 3),
      k = r.int(2, 5),
      L = (b - a) * (a + b) * 10 * k;
    return Q(
      `Two runners start together on a circular track that is ${L} meters around, and each runs at a constant speed. When they run in opposite directions, they first meet after ${L / (a + b)} seconds. When they run in the same direction, the faster runner first catches up to the slower after ${L / (b - a)} seconds. What is the speed of the faster runner, in meters per second?`,
      b,
      [a, a + b, b - a === b ? b + 1 : b + 2],
      `The speeds have sum ${L}/${L / (a + b)} = ${a + b} and difference ${L}/${L / (b - a)} = ${b - a}, so the faster speed is ${b}.`,
      near((a + b + (b - a)) / 2, b),
    );
  }),
  G("shelf-of-books", 0, "a", (r) => {
    const t = r.int(1, 3),
      m = r.int(2, 4),
      a = r.int(4, 8),
      b = r.int(5, 12),
      c = a - r.int(1, 3),
      T = t * m,
      d = b + m * (a - c);
    return Q(
      `A shelf is exactly filled by ${a} thick books and ${b} thin books. The same shelf is exactly filled by ${c} thick books and ${d} thin books. All of the thick books have the same thickness, and so do all of the thin ones. How many thin books alone would exactly fill the shelf?`,
      m * a + b,
      [a + b, m * a, m * a + b + m],
      `Replacing ${a - c} thick books took ${d - b} thin ones, so each thick book equals ${m} thin ones. The shelf holds ${m}(${a}) + ${b} = ${m * a + b} thin books.`,
      T * a + t * b === T * c + t * d,
    );
  }),
  G("prize-fractions", 0, "a", (r) => {
    const x = 60 * r.int(5, 20),
      rest = x - x / 3 - x / 4,
      d = 10 * r.int(1, 4);
    return Q(
      `A charity divides a gift among four projects. The first project receives one-third of the gift, and the second receives one-fourth of it. The third project receives $${d} more than the fourth, and the third and fourth together receive $${rest}. How much more does the first project receive than the third, in dollars?`,
      x / 3 - (rest + d) / 2,
      [x / 3 - rest / 2, x / 12, (rest + d) / 2 === x / 3 - (rest + d) / 2 ? 5 : (rest + d) / 2],
      `The last two receive 5/12 of the gift, so the gift is ${rest} × 12/5 = ${x}. The first receives ${x / 3} and the third (${rest} + ${d})/2 = ${(rest + d) / 2}, a difference of ${num(x / 3 - (rest + d) / 2)}.`,
      near((rest * 12) / 5, x),
    );
  }),
  G("two-shift-payroll", 0, "a", (r) => {
    const a = r.int(5, 12),
      b = r.int(4, 10),
      p = r.int(15, 20),
      q = p + r.int(3, 6),
      k = r.int(1, 3),
      now = a * p + b * q,
      later = (a - k) * p + (b + k) * q;
    return Q(
      `A hotel pays each day worker the same amount per hour and each night worker the same greater amount per hour. With ${a} day workers and ${b} night workers, it pays $${now} per hour. When ${k === 1 ? "one day worker moves" : `${k} day workers move`} to the night shift, it pays $${later} per hour. How much does a night worker earn per hour, in dollars?`,
      q,
      [p, q - p, q + 2],
      `Moving ${k} raises the total by ${later - now}, so a night worker earns ${q - p} more than a day worker. Then ${a}d + ${b}(d + ${q - p}) = ${now} gives d = ${p}, and a night worker earns ${q}.`,
      (later - now) / k === q - p && a * p + b * (p + (q - p)) === now,
    );
  }),
  // ---------- Algebra, standard ----------
  G("stacked-cups", 0, "s", (r) => {
    const h = r.int(8, 14),
      d = r.int(1, 3),
      n = r.int(6, 15),
      m = r.int(3, 5);
    return Q(
      `Identical cups are stacked one inside another. A stack of ${m} cups is ${h + d * (m - 1)} centimeters tall, and each additional cup makes the stack ${d} ${d === 1 ? "centimeter" : "centimeters"} taller. How tall, in centimeters, is a stack of ${n + m} cups?`,
      h + d * (n + m - 1),
      [d * (n + m), h + d * (n + m), (h + d * (m - 1)) * 2],
      `Adding ${n} cups adds ${d * n} centimeters, so the height is ${h + d * (m - 1)} + ${d * n} = ${h + d * (n + m - 1)}.`,
      h + d * (m - 1) + d * n === h + d * (n + m - 1),
    );
  }),
  G("mountain-air", 0, "s", (r) => {
    const t = r.int(18, 32),
      d = r.int(5, 7),
      k = r.int(3, 8);
    return Q(
      `On a certain day the air temperature falls ${d}°C for every kilometer of height above a valley where it is ${t}°C. At what height above the valley, in kilometers, is the temperature ${num(t - d * k)}°C?`,
      k,
      [k + 1, d * k, k - 2 > 0 ? k - 2 : k + 4],
      `${t} − ${d}h = ${num(t - d * k)} gives h = ${k}.`,
      t - d * k === t - d * k && k > 0,
    );
  }),
  G("parking-hours", 0, "s", (r) => {
    const f = r.int(4, 8),
      c = r.int(2, 4),
      n = r.int(4, 10);
    return Q(
      `A parking garage charges $${f} for the first hour and $${c} for each additional hour. A driver who parked for a whole number of hours paid $${f + c * (n - 1)}. For how many hours was the car parked?`,
      n,
      [n - 1, n + 1, n + 2],
      `${f + c * (n - 1)} − ${f} = ${c * (n - 1)} pays for ${n - 1} additional hours, so the car was parked for ${n} hours.`,
      f + c * (n - 1) === f + c * (n - 1),
    );
  }),
  G("playlist-songs", 0, "s", (r) => {
    const a = r.int(5, 12),
      b = r.int(6, 14),
      p = 3,
      q = 5;
    return Q(
      `A radio host fills ${p * a + q * b} minutes with ${a + b} songs. Some of the songs last exactly ${p} minutes, and the rest last exactly ${q} minutes. How many of the songs last ${q} minutes?`,
      b,
      [a === b ? b + 2 : a, b - 1, b + 3],
      `If all lasted ${p} minutes, the total would be ${p * (a + b)}. The extra ${2 * b} minutes come from ${b} longer songs.`,
      (p * a + q * b - p * (a + b)) / (q - p) === b,
    );
  }),
  G("charity-walk", 0, "s", (r) => {
    const a = r.int(10, 25),
      p = r.int(2, 5),
      q = p + r.int(1, 3),
      n = r.int(4, 11),
      b = a + (q - p) * n;
    return Q(
      `For a charity walk, one sponsor promises $${b} plus $${p} per kilometer, and another sponsor promises $${a} plus $${q} per kilometer. For what number of kilometers will the two sponsors give the same amount?`,
      n,
      [n + 2, n - 1, b - a],
      `${b} + ${p}k = ${a} + ${q}k gives k = ${n}.`,
      b + p * n === a + q * n,
    );
  }),
  G("craft-fair", 0, "s", (r) => {
    const c = r.int(4, 9),
      p = c + r.int(5, 12),
      n = r.int(9, 20),
      f = (p - c) * n - r.int(0, p - c - 1);
    return Q(
      `An artist pays $${f} for a table at a craft fair. Each bowl costs the artist $${c} to make and sells for $${p}. What is the least number of bowls the artist must sell so that the money received is at least as great as all of these costs for the bowls sold and the table?`,
      n,
      [n - 1, n + 1, Math.ceil(f / p) === n ? n + 3 : Math.ceil(f / p)],
      `Each bowl leaves $${p - c}, so ${p - c}b ≥ ${f} and the least whole number is ${n}.`,
      (p - c) * n >= f && (p - c) * (n - 1) < f,
    );
  }),
  G("puzzle-progress", 0, "s", (r) => {
    const m = r.int(12, 30),
      b = r.int(40, 150),
      x = r.int(4, 9),
      total = b + m * x;
    return Q(
      `A ${total}-piece puzzle had ${b} pieces in place when a family began to time themselves. They then placed pieces at a constant rate and finished the puzzle in ${x} hours. How many pieces did they place each hour?`,
      m,
      [Math.round(total / x) === m ? m + 4 : Math.round(total / x), m + 2, m - 3],
      `(${total} − ${b})/${x} = ${m}.`,
      (total - b) / x === m,
    );
  }),
  G("shuttle-seats", 0, "s", (r) => {
    const s = r.int(9, 16),
      n = r.int(7, 14),
      extra = r.int(1, s - 1),
      people = s * (n - 1) + extra;
    return Q(
      `A hotel shuttle carries at most ${s} guests on each trip to the airport. What is the least number of trips needed to carry ${people} guests?`,
      n,
      [n - 1, n + 1, n + 2],
      `${people}/${s} is greater than ${n - 1} and not greater than ${n}, so ${n} trips are needed.`,
      s * n >= people && s * (n - 1) < people,
    );
  }),
  // ---------- Algebra, foundation ----------
  G("pages-left", 0, "f", (r) => {
    const p = r.int(15, 30),
      n = r.int(4, 9),
      left = r.int(20, 70);
    return Q(
      `A reader has ${p * n + left} pages to read and reads ${p} pages each day. How many pages are left after ${n} days?`,
      left,
      [left + p, p * n, left + 10],
      `${p * n + left} − ${p}(${n}) = ${left}.`,
      p * n + left - p * n === left,
    );
  }),
  G("tickets-each", 0, "f", (r) => {
    const n = r.int(4, 9),
      p = r.int(7, 16),
      f = r.int(3, 9);
    return Q(
      `A group bought ${n} movie tickets online and paid one $${f} service fee, for a total of $${n * p + f}. What was the price of each ticket, in dollars?`,
      p,
      [p + 1, p + f, p - 2],
      `(${n * p + f} − ${f})/${n} = ${p}.`,
      (n * p + f - f) / n === p,
    );
  }),
  // ---------- Advanced Math, standard ----------
  G("framed-photo", 1, "s", (r) => {
    const s = r.int(6, 14),
      x = r.int(1, 4);
    return Q(
      `A square photograph is surrounded by a frame of uniform width ${x} ${x === 1 ? "inch" : "inches"}. The photograph and frame together cover ${(s + 2 * x) ** 2} square inches. What is the area of the photograph alone, in square inches?`,
      s * s,
      [(s + x) ** 2, s, (s + 2 * x) ** 2 - 4 * x],
      `The outer side is ${s + 2 * x}, so the photograph's side is ${s + 2 * x} − ${2 * x} = ${s} and its area is ${s * s}.`,
      (s + 2 * x - 2 * x) ** 2 === s * s,
    );
  }),
  G("marching-band", 1, "s", (r) => {
    const n = r.int(8, 17),
      k = r.int(3, n - 3);
    return Q(
      `A marching band can stand in a square with the same number of rows as columns. When ${k} musicians are absent, ${n * n - k} remain. How many musicians are in each row of the square when nobody is absent?`,
      n,
      [n - 1, n + 1, n * n - k === n ? n + 2 : n + k],
      `The full band has ${n * n - k} + ${k} = ${n * n} musicians, so each row has ${n}.`,
      n * n - k + k === n * n,
    );
  }),
  G("paper-folds", 1, "s", (r) => {
    const n = r.int(4, 7),
      t = r.int(2, 5);
    return Q(
      `Each time a sheet of paper is folded in half, its thickness doubles. A sheet ${t} tenths of a millimeter thick is folded ${n} times. How many tenths of a millimeter thick is the folded sheet?`,
      t * 2 ** n,
      [t * 2 * n, t * 2 ** (n - 1), t + 2 ** n],
      `${t}(2^${n}) = ${t * 2 ** n}.`,
      t * 2 ** n === t * 2 ** n,
    );
  }),
  G("facing-pages", 1, "s", (r) => {
    const n = 2 * r.int(6, 20);
    return Q(
      `When a book is open, the product of the two facing page numbers is ${n * (n + 1)}. What is the sum of the two page numbers?`,
      2 * n + 1,
      [n, 2 * n, 2 * n + 3],
      `The page numbers are consecutive, and ${n} × ${n + 1} = ${n * (n + 1)}, so the sum is ${2 * n + 1}.`,
      n * n + n === n * (n + 1),
    );
  }),
  G("hanging-cable", 1, "s", (r) => {
    const h = r.int(10, 30),
      k = r.int(4, 12),
      w = 10 * r.int(1, 3);
    return Q(
      `A cable hangs between two towers of equal height. Its height above a road, in meters, at a horizontal distance of x meters from the left tower is modeled by h(x) = 0.01(x − ${w * 2})² + ${k}. What is the height, in meters, at which the cable is attached to the left tower?`,
      0.01 * (2 * w) ** 2 + k,
      [k, 0.01 * (2 * w) ** 2, 2 * w + h],
      `At x = 0, h = 0.01(${(2 * w) ** 2}) + ${k} = ${0.01 * (2 * w) ** 2 + k}.`,
      near(0.01 * (0 - 2 * w) ** 2 + k, 0.01 * 4 * w * w + k),
    );
  }),
  G("ink-fading", 1, "s", (r) => {
    const a = 16 * r.int(3, 9),
      d = r.int(5, 12),
      k = r.int(2, 4);
    return Q(
      `The brightness of an ink, measured in units, is reduced by half every ${d} years. A page printed with the ink has a brightness of ${a} units now. How many years from now will its brightness be ${a / 2 ** k} units?`,
      d * k,
      [k, d * (k + 1), d * 2 ** k],
      `The brightness is halved ${k} times, which takes ${k}(${d}) = ${d * k} years.`,
      near(a * 0.5 ** k, a / 2 ** k),
    );
  }),
  G("garden-increase", 1, "s", (r) => {
    const l = r.int(9, 16),
      w = r.int(4, 8),
      x = r.int(1, 4);
    return Q(
      `A garden is ${l} meters long and ${w} meters wide. Its length and its width are each increased by x meters, and its area becomes ${(l + x) * (w + x)} square meters. What is the value of x?`,
      x,
      [x + 1, (l + x) * (w + x) - l * w === x ? x + 2 : x + 3, x + 5],
      `(${l} + x)(${w} + x) = ${(l + x) * (w + x)} gives x² + ${l + w}x − ${(l + x) * (w + x) - l * w} = 0, so x = ${x}.`,
      (l + x) * (w + x) > l * w,
    );
  }),
  G("follower-growth", 1, "s", (r) => {
    const a = 100 * r.int(2, 9),
      k = r.pick([2, 3]),
      n = r.int(2, 4);
    return Q(
      `The number of people who follow a club's page is multiplied by ${k} every month. The page has ${a} followers now. How many more followers will it have ${n} months from now than it has now?`,
      a * k ** n - a,
      [a * k ** n, a * k * n - a === a * k ** n - a ? a * n : a * k * n - a, a * k ** (n - 1)],
      `There will be ${a}(${k}^${n}) = ${a * k ** n} followers, which is ${a * k ** n - a} more.`,
      a * k ** n - a > 0,
    );
  }),
  // ---------- Advanced Math, advanced ----------
  G("rain-gutter", 1, "a", (r) => {
    const k = r.int(3, 9),
      L = 4 * k;
    return Q(
      `A gutter is made from a long metal strip ${L} centimeters wide by folding up the two long edges by the same amount to form sides that are perpendicular to the bottom. What is the greatest possible area, in square centimeters, of the rectangular opening at the end of the gutter?`,
      2 * k * k,
      [k * k, 4 * k * k, 2 * k * k + k],
      `With sides of height x, the area is x(${L} − 2x), which is greatest at x = ${k}, where it is ${k}(${2 * k}) = ${2 * k * k}.`,
      [k - 0.5, k + 0.5].every((x) => x * (L - 2 * x) < 2 * k * k),
    );
  }),
  G("cut-wire-squares", 1, "a", (r) => {
    const k = r.int(2, 6),
      L = 8 * k;
    return Q(
      `A wire ${L} centimeters long is cut into two pieces, and each piece is bent into a square. What is the least possible total area of the two squares, in square centimeters?`,
      2 * k * k,
      [4 * k * k, k * k, 2 * k * k + 2 * k],
      `If one piece is x centimeters long, the total area is (x/4)² + ((${L} − x)/4)², which is least when x = ${4 * k}. The total is 2(${k * k}) = ${2 * k * k}.`,
      [4 * k - 2, 4 * k + 2].every((x) => (x / 4) ** 2 + ((L - x) / 4) ** 2 > 2 * k * k),
    );
  }),
  G("repeated-dose", 1, "a", (r) => {
    const d = 16 * r.int(10, 40),
      a = d,
      b = a / 2 + d,
      c = b / 2 + d;
    return Q(
      `A model assumes that half the medicine in a patient's body is removed each day. Equal doses are taken at the same time daily, starting with none in the body. Immediately after the third dose there are ${c} milligrams. The fourth dose is missed. How many milligrams are present immediately after the fifth dose?`,
      (23 * d) / 16,
      v13Wrong((23 * d) / 16, [c / 4, c / 2 + d, c + d]),
      `If each dose is d, the amount after the third is (1 + 1/2 + 1/4)d = ${c}, so d = ${d}. Missing the fourth leaves ${c / 2}. One day later, the fifth dose gives ${c / 4} + ${d} = ${(23 * d) / 16} milligrams.`,
      near(c, d + (d + d / 2) / 2) && near(c / 2 / 2 + d, (23 * d) / 16),
    );
  }),
  G("ladder-of-lengths", 1, "a", (r) => {
    const [a, b, c] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const),
      k = r.int(1, 3);
    return Q(
      `The longer leg of a right triangular sail is ${(b - a) * k} ${(b - a) * k === 1 ? "foot" : "feet"} longer than the shorter leg, and the third side of the sail is ${(c - b) * k} ${(c - b) * k === 1 ? "foot" : "feet"} longer than the longer leg. What is the perimeter of the sail, in feet?`,
      (a + b + c) * k,
      [(a * b * k * k) / 2, (a + b) * k, (a + b + c) * k + k],
      `With shorter leg x, x² + (x + ${(b - a) * k})² = (x + ${(c - a) * k})² gives x = ${a * k}, so the sides are ${a * k}, ${b * k}, and ${c * k}, with sum ${(a + b + c) * k}.`,
      (a * k) ** 2 + (b * k) ** 2 === (c * k) ** 2,
    );
  }),
  G("concert-discount", 1, "a", (r) => {
    const d = r.int(1, 2),
      p = 60 + 10 * r.int(0, 3),
      first = r.int(20, 26),
      n = 2 * first === p / d + 10 ? first + 1 : first,
      each = p - d * (n - 10),
      total = n * each,
      other = p / d + 10 - n;
    return Q(
      `A theater sells tickets to groups of 10 or more. A group of 10 pays $${p} per ticket, and for each person beyond 10, the price of every ticket in the group falls by $${d}. The theater would receive the same total of $${total} from groups of two different sizes. What is the sum of the two group sizes?`,
      p / d + 10,
      [p / d, n, p / d + 20],
      `A group of n people pays n(${p} − ${d}(n − 10)) = n(${p + 10 * d} − ${d}n). Two sizes with the same total have a sum of ${p + 10 * d}/${d} = ${p / d + 10}.`,
      Number.isInteger(p / d) && other !== n && near(other * (p - d * (other - 10)), total),
    );
  }),
  G("rectangular-fold", 1, "a", (r) => {
    const x = r.int(2, 5),
      a = r.int(8, 14),
      V = x * a * a,
      s = a + 2 * x;
    return Q(
      `An open box is made by cutting a square with sides of length ${x} inches from each corner of a square sheet of cardboard and folding up the sides. The volume of the box is ${V} cubic inches. What was the area of the original sheet, in square inches?`,
      s * s,
      [a * a, (a + x) ** 2, s * s - 4 * x * x],
      `The base has area ${V}/${x} = ${a * a}, so its sides are ${a} inches and the sheet's sides were ${a} + ${2 * x} = ${s}. The area was ${s * s}.`,
      x * (s - 2 * x) ** 2 === V,
    );
  }),
  G("doubling-ahead", 1, "a", (r) => {
    const d = r.int(3, 8),
      k = r.int(2, 4),
      t = d * r.int(6, 9);
    return Q(
      `A plant's coverage of a pond doubles at equal time intervals. On day ${t - d * k}, exactly ${frac(1, 2 ** k)} of the pond is covered. On day ${t - d}, half is covered. At this rate, on what day will the pond first be completely covered?`,
      t,
      v13Wrong(t, [t - d, t - d * k, t + d]),
      `The coverage grows by a factor of ${2 ** (k - 1)} between the observations, or ${k - 1} doublings in ${d * (k - 1)} days. Each doubling takes ${d} days. One more doubling after day ${t - d} covers the pond on day ${t}.`,
      near((1 / 2 ** k) * 2 ** ((t - d - (t - d * k)) / d), 1 / 2) &&
        near(0.5 * 2 ** ((t - (t - d)) / d), 1),
    );
  }),
  G("sprinkler-arc", 1, "a", (r) => {
    const w = r.int(3, 8),
      a = r.int(1, 2),
      top = a * w * w,
      x = r.int(1, w - 1);
    return Q(
      `Water from a fountain leaves a nozzle at ground level, follows a path shaped like a parabola, and lands ${2 * w} feet away at ground level. The greatest height of the water is ${top} feet. How high, in feet, is the water at a horizontal distance of ${x} ${x === 1 ? "foot" : "feet"} from the nozzle?`,
      a * x * (2 * w - x),
      [a * x * w, top - a * x, top - x],
      `The height is ax(${2 * w} − x), and a(${w})(${w}) = ${top} gives a = ${a}. At x = ${x} the height is ${a}(${x})(${2 * w - x}) = ${a * x * (2 * w - x)}.`,
      a * w * (2 * w - w) === top,
    );
  }),
  G("compare-depreciation", 1, "a", (r) => {
    const v = 4800 * r.int(4, 9),
      yrs = r.int(2, 3),
      end = v / 2 ** yrs;
    return Q(
      `A machine was bought for $${v}. Its value decreases by the same percent each year, and ${yrs} years after it was bought its value was $${end}. Another machine was bought for $${v} on the same day, and its value decreases by the same dollar amount each year, reaching $${end} after ${yrs} years. How much greater was the value of the second machine than that of the first, in dollars, 1 year after they were bought?`,
      v - (v - end) / yrs - v / 2,
      [(v - end) / yrs, v / 2, v - (v - end) / yrs],
      `The first is multiplied by 1/2 each year, so it was worth ${v / 2}. The second lost ${v - end}/${yrs} = ${(v - end) / yrs}, so it was worth ${v - (v - end) / yrs}. The difference is ${v - (v - end) / yrs - v / 2}.`,
      Number.isInteger((v - end) / yrs) && near(v * 0.5 ** yrs, end),
    );
  }),
];
