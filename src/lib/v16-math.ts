import { F, Q, frac, near, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Realism v16: Math set in real situations, written for the short Advanced Math questions that
 * kept reading alike from one test to the next. Every answer is checked forward.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const draft = make(r);
    if (!draft.ok) throw new Error(`v16-${id} failed its check`);
    return draft;
  }),
  id: `v16-${id}`,
});
const W = v13Wrong;
const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const grouped = (n: number) => n.toLocaleString("en-US");

export const V16_MATH: ShapeFamily[] = [
  // ---------- Advanced Math, foundation ----------
  G("kayak-charge", 1, "f", (r) => {
    const a = r.int(9, 18),
      b = 5 * r.int(2, 6),
      h = r.int(3, 8);
    return Q(
      `A shop charges C(h) = ${a}h + ${b} dollars to rent a kayak for h hours. What is the charge, in dollars, to rent a kayak for ${h} hours?`,
      a * h + b,
      W(a * h + b, [a * h, a + b, a * (h + b)]),
      `C(${h}) = ${a}(${h}) + ${b} = ${a * h + b}.`,
      true,
    );
  }),
  G("square-garden", 1, "f", (r) => {
    const s = r.int(6, 15);
    return Q(
      `The area A, in square meters, of a square garden with sides of length s meters is given by A = s². A square garden has an area of ${s * s} square meters. What is the length, in meters, of one side of the garden?`,
      s,
      W(s, [(s * s) / 2, s * 4, s + 2]),
      `s² = ${s * s}, and s is positive, so s = ${s}.`,
      true,
    );
  }),
  G("account-opening", 1, "f", (r) => {
    const p = 100 * r.int(3, 18),
      g = r.pick([3, 4, 5, 6] as const);
    return Q(
      `The balance, in dollars, of a savings account t years after it was opened is modeled by B(t) = ${grouped(p)}(1.0${g})ᵗ. According to the model, what was the balance, in dollars, when the account was opened?`,
      p,
      W(p, [p + g, (p * (100 + g)) / 100, p * g]),
      `When the account was opened, t = 0, and (1.0${g})⁰ = 1, so B(0) = ${p}.`,
      true,
    );
  }),
  G("chair-cost", 1, "f", (r) => {
    const a = r.int(2, 4),
      b = 5 * r.int(2, 5),
      c = 50 * r.int(4, 10),
      x = r.pick([5, 10, 20] as const);
    const v = a * x * x + b * x + c;
    return Q(
      `A company estimates that its cost, in dollars, to make x chairs in a day is C(x) = ${a}x² + ${b}x + ${c}. What is the estimated cost, in dollars, to make ${x} chairs in a day?`,
      v,
      W(v, [a * x + b * x + c, a * x * x + b + c, (a * x) ** 2 + b * x + c]),
      `C(${x}) = ${a}(${x * x}) + ${b}(${x}) + ${c} = ${v}.`,
      true,
    );
  }),
  G("culture-doubles", 1, "f", (r) => {
    const n = 10 * r.int(2, 9),
      h = r.int(3, 5);
    return Q(
      `A culture of bacteria begins with ${n} cells, and the number of cells doubles every hour. How many cells are in the culture after ${h} hours?`,
      n * 2 ** h,
      W(n * 2 ** h, [n * 2 * h, n + 2 ** h, n * 2 ** (h - 1)]),
      `After ${h} doublings the count is ${n}(2^${h}) = ${n * 2 ** h}.`,
      true,
    );
  }),
  G("ball-lands", 1, "f", (r) => {
    const k = r.int(3, 9);
    return Q(
      `A ball is thrown upward from the ground. Its height, in meters, t seconds after it is thrown is h(t) = −5t(t − ${k}). How many seconds after it is thrown does the ball return to the ground?`,
      k,
      W(k, [5, k / 2 === Math.floor(k / 2) ? k / 2 : k + 1, 5 * k]),
      `h(t) = 0 when t = 0 or t = ${k}; the ball returns to the ground at t = ${k}.`,
      k !== 5,
    );
  }),
  // ---------- Advanced Math, standard ----------
  G("peak-of-throw", 1, "s", (r) => {
    const t = r.int(2, 5),
      v = 32 * t,
      h0 = r.int(3, 9);
    return Q(
      `A ball is thrown upward from a balcony. Its height, in feet, t seconds after it is thrown is h(t) = −16t² + ${v}t + ${h0}. How many seconds after it is thrown does the ball reach its greatest height?`,
      t,
      W(t, [2 * t, h0, t + 1]),
      `The vertex of the parabola is at t = −${v}/(2(−16)) = ${t}.`,
      true,
    );
  }),
  G("first-break-even", 1, "s", (r) => {
    const a = 10 * r.int(2, 6),
      b = a + 10 * r.int(3, 8),
      k = r.int(2, 5);
    return Q(
      `A company's daily profit, in dollars, from selling x lamps is modeled by P(x) = −${k}(x − ${a})(x − ${b}). What is the least number of lamps the company can sell in a day without losing money?`,
      a,
      W(a, [b, (a + b) / 2, k * a]),
      `P(x) ≥ 0 when ${a} ≤ x ≤ ${b}, so the least number is ${a}.`,
      true,
    );
  }),
  G("value-decrease-rate", 1, "s", (r) => {
    const p = 1000 * r.int(12, 40),
      d = r.pick([8, 12, 15, 18, 22] as const);
    return Q(
      `The value, in dollars, of a delivery van t years after it was bought is modeled by V(t) = ${grouped(p)}(1 − r/100)ᵗ, where r is a constant. One year after it was bought, the van's value was $${grouped((p * (100 - d)) / 100)}. What is the value of r?`,
      d,
      W(d, [100 - d, d + 10, d - 5]),
      `${p}(1 − r/100) = ${(p * (100 - d)) / 100} gives 1 − r/100 = ${(100 - d) / 100}, so r/100 = ${d / 100} and r = ${d}.`,
      near(p * (1 - d / 100), (p * (100 - d)) / 100),
    );
  }),
  G("two-year-factor", 1, "s", (r) => {
    const [g, sq] = r.pick([
      [10, "1.21"],
      [20, "1.44"],
      [30, "1.69"],
    ] as const);
    const p = 500 * r.int(2, 9);
    return Q(
      `The population of a town t years after 2020 is modeled by P(t) = ${grouped(p)}(${sq})^(t/2). By what percent does the model predict the population increases each year?`,
      g,
      W(g, [Number(sq.slice(2)), 2 * g, g / 2]),
      `(${sq})^(t/2) = (√${sq})ᵗ = (${1 + g / 100})ᵗ, so each year the population is multiplied by ${1 + g / 100}, an increase of ${g}%.`,
      near((1 + g / 100) ** 2, Number(sq)),
    );
  }),
  G("rug-sides", 1, "s", (r) => {
    const w = r.int(4, 12),
      d = r.int(2, 5);
    return Q(
      `The length of a rectangular rug is ${d} feet greater than its width, and the area of the rug is ${w * (w + d)} square feet. What is the width, in feet, of the rug?`,
      w,
      W(w, [w + d, w - 1, w * 2]),
      `w(w + ${d}) = ${w * (w + d)}, so w² + ${d}w − ${w * (w + d)} = 0, and (w − ${w})(w + ${w + d}) = 0. The width is ${w}.`,
      true,
    );
  }),
  G("tripling-colony", 1, "s", (r) => {
    const n = 10 * r.int(2, 8),
      k = r.int(2, 5),
      m = r.int(3, 4);
    return Q(
      `The number of insects in a colony triples every ${k} days. The colony has ${n} insects now. In how many days will it have ${grouped(n * 3 ** m)} insects?`,
      k * m,
      W(k * m, [m, k * m + k, 3 * k]),
      `${grouped(n * 3 ** m)}/${n} = ${3 ** m} = 3^${m}, so ${m} tripling periods of ${k} days, or ${k * m} days, are needed.`,
      true,
    );
  }),
  G("wave-speed", 1, "s", (r) => {
    const c = r.int(2, 4),
      d = r.int(3, 9);
    return Q(
      `In shallow water, the speed v, in meters per second, of a wave is modeled by v = ${c}√d, where d is the depth of the water in meters. According to the model, what is the depth, in meters, of water in which the speed of a wave is ${c * d} meters per second?`,
      d * d,
      W(d * d, [d, c * d * d, (c * d) ** 2]),
      `${c * d} = ${c}√d gives √d = ${d}, so d = ${d * d}.`,
      true,
    );
  }),
  G("hoses-and-pool", 1, "s", (r) => {
    const [a, b, t] = r.pick([
      [4, 6, 9],
      [3, 5, 10],
      [6, 4, 8],
      [2, 3, 12],
      [5, 3, 6],
      [8, 6, 9],
    ] as const);
    return Q(
      `The time it takes to fill a pool varies inversely with the number of hoses that are used, each of which delivers water at the same rate. With ${a} hoses, the pool fills in ${t} hours. How many hours will it take to fill the pool with ${b} hoses?`,
      (a * t) / b,
      W((a * t) / b, [(b * t) / a, t + a - b, a * t]),
      `The product of hoses and hours is constant: ${a}(${t}) = ${a * t}, so with ${b} hoses the time is ${a * t}/${b} = ${(a * t) / b} hours.`,
      Number.isInteger((a * t) / b),
    );
  }),
  G("best-ticket-price", 1, "s", (r) => {
    const k = r.int(2, 6),
      p = r.int(8, 20),
      c = 2 * k * p;
    return Q(
      `A theater estimates that its revenue, in dollars, from a show is R(p) = p(${c} − ${k}p) when each ticket costs p dollars. According to the estimate, what ticket price, in dollars, gives the greatest revenue?`,
      p,
      W(p, [2 * p, c / 2, p * k]),
      `R(p) = −${k}p² + ${c}p has its vertex at p = ${c}/(2 · ${k}) = ${p}.`,
      true,
    );
  }),
  G("two-years-interest", 1, "s", (r) => {
    const p = 2000 * r.int(1, 4),
      g = r.pick([5, 10] as const);
    const v = p * (1 + g / 100) ** 2;
    return Q(
      `An account earns ${g}% interest, compounded once a year, and no deposits or withdrawals are made. If the account begins with ${money(p)}, what is the balance, in dollars, after 2 years?`,
      Math.round(v),
      W(Math.round(v), [p + (2 * g * p) / 100, p * (1 + g / 100), Math.round(v) + p / 100]),
      `${p}(1.${g === 5 ? "05" : "1"})² = ${Math.round(v)}.`,
      Number.isInteger(Math.round(v * 100) / 100) && near(v, Math.round(v)),
    );
  }),
  G("average-cost", 1, "s", (r) => {
    const f = 100 * r.int(2, 9),
      c = r.int(3, 9),
      a = c + r.pick([1, 2, 4, 5] as const);
    const n = f / (a - c);
    return Q(
      `A print shop's average cost per poster, in dollars, for an order of n posters is A(n) = (${f} + ${c}n)/n. For how many posters is the average cost $${a} per poster?`,
      n,
      W(n, [f / a, f / c === Math.floor(f / c) ? f / c : n + 10, n * 2]),
      `(${f} + ${c}n)/n = ${a} gives ${f} + ${c}n = ${a}n, so ${a - c}n = ${f} and n = ${n}.`,
      Number.isInteger(n),
    );
  }),
  G("cheapest-day", 1, "s", (r) => {
    const h = r.int(8, 20),
      m = 10 * r.int(5, 30);
    return Q(
      `A bakery's daily cost, in dollars, of making n loaves is modeled by C(n) = n² − ${2 * h}n + ${h * h + m}. According to the model, what is the least possible daily cost, in dollars?`,
      m,
      W(m, [h * h + m, h, m + h]),
      `Completing the square, C(n) = (n − ${h})² + ${m}, so the least cost is ${m}, when n = ${h}.`,
      true,
    );
  }),
  G("box-from-volume", 1, "s", (r) => {
    const x = r.int(4, 9),
      d = r.int(1, 3);
    return Q(
      `A box has a square base with sides of length x inches and a height that is ${d} ${d === 1 ? "inch" : "inches"} less than the length of a side of the base. The volume of the box is ${x * x * (x - d)} cubic inches. What is the value of x?`,
      x,
      W(x, [x - d, x + 1, x * x]),
      `x²(x − ${d}) = ${x * x * (x - d)}. The left side increases as x increases past ${d}, and ${x}²(${x - d}) = ${x * x * (x - d)}, so x = ${x}.`,
      true,
    );
  }),
  // ---------- Advanced Math, advanced ----------
  G("time-above-height", 1, "a", (r) => {
    const r1 = r.int(1, 3),
      r2 = r1 + r.int(2, 4),
      H = 5 * r.int(r1 * r2 + 2, r1 * r2 + 9);
    const b = 5 * (r1 + r2),
      c = H - 5 * r1 * r2;
    return Q(
      `A ball is launched upward from the top of a tower. Its height, in meters, t seconds after launch is h(t) = −5t² + ${b}t + ${c}. For how many seconds is the ball at least ${H} meters above the ground?`,
      r2 - r1,
      W(r2 - r1, [
        r2,
        r1 + r2,
        (r1 + r2) / 2 === Math.floor((r1 + r2) / 2) ? (r1 + r2) / 2 : r2 + 1,
      ]),
      `−5t² + ${b}t + ${c} ≥ ${H} gives t² − ${r1 + r2}t + ${r1 * r2} ≤ 0, or (t − ${r1})(t − ${r2}) ≤ 0. The ball is that high from t = ${r1} to t = ${r2}, for ${r2 - r1} seconds.`,
      c > 0,
    );
  }),
  G("doubling-meets-quadrupling", 1, "a", (r) => {
    const t = r.int(2, 5),
      b = 25 * r.int(1, 4);
    const delay = r.int(1, 3),
      initial = b * 2 ** (t + delay);
    return Q(
      `An app launched with ${grouped(initial)} users, and its number of users doubles each month. A second app launched ${delay} ${delay === 1 ? "month" : "months"} later with ${b} users, and its number of users quadruples each month. How many months after the second app's launch will it have half as many users as the first app?`,
      t + 2 * delay - 1,
      W(t + 2 * delay - 1, [t - 1, t + 2 * delay, t + 2 * delay + 1]),
      `If x months have passed since the second launch, the first app has ${initial}(2)^(x + ${delay}) users. Thus ${b}(4)^x = ${initial}(2)^(x + ${delay})/2 gives 2^x = 2^${t + 2 * delay - 1}, so x = ${t + 2 * delay - 1}.`,
      b * 4 ** (t + 2 * delay - 1) === (initial * 2 ** (t + 3 * delay - 1)) / 2,
    );
  }),
  G("app-growth-form", 1, "a", (r) => {
    const p = 100 * r.int(2, 9),
      m = r.pick([10, 15, 20, 30] as const);
    const per = 60 / m;
    const right = `${p}(${2 ** per})^h`;
    return Q(
      `The number of bacteria in a sample doubles at a constant time interval. At 10:00 a.m. the sample contains ${grouped(p * 2)} bacteria, and at ${m === 10 ? "10:20" : m === 15 ? "10:30" : m === 20 ? "10:40" : "11:00"} a.m. it contains ${grouped(p * 8)} bacteria. Which expression gives the number of bacteria h hours after the sample contained ${p} bacteria?`,
      right,
      [`${p}(2)^h`, `${p}(2)^(${m}h)`, `${p}(${per})(2)^h`],
      `The count increases by a factor of ${p * 8}/${p * 2} = 4 in ${2 * m} minutes, so two doublings take ${2 * m} minutes. One doubling takes ${m} minutes, giving 60/${m} = ${per} doublings per hour. Starting at ${p}, the count is ${p}(2)^(${per}h) = ${right}.`,
      near(2 ** ((2 * m) / m), (p * 8) / (p * 2)) && per * m === 60,
    );
  }),
  G("profit-integer-range", 1, "a", (r) => {
    const a = r.int(6, 12),
      b = a + r.int(4, 9),
      c = r.int(10, 30);
    const R = a + b + c,
      cost = a * b;
    return Q(
      `A craft studio's weekly revenue, in dollars, from selling x mugs is R(x) = ${R}x − x², and its weekly cost is C(x) = ${c}x + ${cost}. For how many integer values of x does the studio make a profit, that is, have revenue greater than cost?`,
      b - a - 1,
      W(b - a - 1, [b - a + 1, b - a, b]),
      `R(x) > C(x) gives x² − ${a + b}x + ${cost} < 0, or (x − ${a})(x − ${b}) < 0, so ${a} < x < ${b}. That includes ${b - a - 1} integers.`,
      b - a - 1 > 1,
    );
  }),
  G("savings-plans", 1, "a", (r) => {
    const p = 1000 * r.int(1, 5),
      add = r.int(110, 140);
    const A = p * 1.331,
      B = p + 3 * add * (p / 1000);
    const diff = Math.round(Math.abs(B - A));
    return Q(
      `Plans A and B begin with the same amount of money. Plan A grows by 10% each year, compounded once a year, and holds ${money(p * 1.21)} after 2 years. Plan B grows by ${money(add * (p / 1000))} each year. After 3 years, how much more, in dollars, does ${B > A ? "plan B" : "plan A"} hold than the other plan?`,
      diff,
      W(diff, [diff - p / 1000, diff + p / 1000, Math.round(Math.abs(p * 1.3 - B))]),
      `The starting amount is ${p * 1.21}/(1.1)² = ${p}. Plan A: ${p}(1.1)³ = ${A}. Plan B: ${p} + 3(${add * (p / 1000)}) = ${B}. The difference is ${diff}.`,
      near(p * 1.1 ** 2, p * 1.21) && near(A, Math.round(A)) && diff > 0,
    );
  }),
  G("half-every-hours", 1, "a", (r) => {
    const k = r.int(2, 4),
      m = r.int(4, 6),
      end = 75 * r.int(2, 8);
    const initial = (end * 2 ** m * 4) / 3,
      answer = k * (m + 1);
    return Q(
      `A tank holds ${grouped(initial)} liters of water. During the first ${k} hours, one-fourth of this water drains out. After that, half of the water remaining drains out every ${k} hours. How many hours after draining begins will the tank first hold ${end} liters?`,
      answer,
      W(answer, [m, k * m, answer + k]),
      `After ${k} hours, the tank holds (3/4)(${initial}) = ${end * 2 ** m} liters. The ratio ${end * 2 ** m}/${end} = 2^${m} requires ${m} halvings. These take ${k * m} more hours, so the total is ${k} + ${k * m} = ${answer} hours.`,
      Number.isInteger(initial) && near(((initial * 3) / 4) * 2 ** -m, end),
    );
  }),
  G("shared-solution", 1, "a", (r) => {
    const p = r.int(1, 4),
      q = p + r.int(1, 4),
      s = q + r.int(1, 3);
    const b = -(s + p),
      c = q * s;
    return Q(
      `The equations x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${s * p} = 0 and x² − ${q + s}x + ${c} = 0 have exactly one solution in common. What is the product of the two solutions that are not shared?`,
      p * q,
      W(p * q, [s * p * c, p + q, s * s]),
      `The first equation factors as (x − ${s})(x − ${p}) = 0 and the second as (x − ${s})(x − ${q}) = 0. The shared solution is ${s}, and the others are ${p} and ${q}, with product ${p * q}.`,
      p !== q && p !== s && q !== s,
    );
  }),
  // ---------- Algebra, advanced ----------
  G("coffee-blend", 0, "a", (r) => {
    const lo = r.int(6, 10),
      hi = lo + r.int(3, 6),
      price = lo + r.int(1, hi - lo - 1),
      m = 5 * r.int(1, 3),
      total = (hi - lo) * m,
      cheap = (hi - price) * m;
    return Q(
      `A café makes ${total} pounds of a uniform blend using coffee worth $${lo} per pound and coffee worth $${hi} per pound. Half of the blend is sold and replaced with the same weight of the $${hi} coffee. The resulting blend is worth $${((price + hi) / 2).toFixed((price + hi) % 2 ? 2 : 0)} per pound. How many pounds of the $${lo} coffee were in the original blend?`,
      cheap,
      W(cheap, [cheap - m, cheap + m, total - cheap]),
      `If the original blend was worth v dollars per pound, (v + ${hi})/2 = ${(price + hi) / 2}, so v = ${price}. Then ${lo}c + ${hi}(${total} − c) = ${price}(${total}) gives ${hi - lo}c = ${hi * total - price * total}, so c = ${cheap}.`,
      cheap !== total / 2 &&
        near(((lo * cheap) / 2 + hi * (total - cheap / 2)) / total, (price + hi) / 2),
    );
  }),
  G("rides-and-tickets", 0, "a", (r) => {
    const a = r.int(3, 6),
      b = a + r.int(2, 4),
      x = r.int(4, 10),
      y = r.int(3, 9),
      bonus = r.int(2, 5);
    const answer = (a + bonus) * x + (b - 1) * y;
    return Q(
      `At a fair, each small ride costs ${a} tickets and each large ride costs ${b} tickets. Mari went on ${x + y} rides and used ${a * x + b * y} tickets. If each small ride had cost ${a + bonus} tickets and each large ride had cost ${b - 1} tickets, how many tickets would the same rides have cost?`,
      answer,
      W(answer, [answer - x, answer + y, answer + bonus * x]),
      `With s small and l large rides, s + l = ${x + y} and ${a}s + ${b}l = ${a * x + b * y}, so s = ${x} and l = ${y}. At the new prices, the cost is ${a + bonus}(${x}) + ${b - 1}(${y}) = ${answer} tickets.`,
      bonus < x && answer === a * x + b * y + bonus * x - y,
    );
  }),
  // ---------- Problem-Solving and Data Analysis ----------
  G("two-class-mean", 2, "s", (r) => {
    const [n1, n2, unit] = r.pick([
        [10, 20, 3],
        [20, 10, 3],
        [15, 30, 3],
        [30, 15, 3],
        [20, 30, 5],
        [30, 20, 5],
        [12, 28, 10],
      ] as const),
      m1 = r.int(70, 80),
      gap = unit * r.int(1, 3);
    const m2 = m1 + gap,
      mean = (n1 * m1 + n2 * m2) / (n1 + n2);
    return Q(
      `In one class, ${n1} students took a test and their mean score was ${m1}. In another class, ${n2} students took the same test and their mean score was ${m2}. What was the mean score of all ${n1 + n2} students?`,
      mean,
      W(mean, [(m1 + m2) / 2 === mean ? mean + 1 : (m1 + m2) / 2, m2 - 1, m1 + 1]),
      `The total is ${n1}(${m1}) + ${n2}(${m2}) = ${n1 * m1 + n2 * m2}, and ${n1 * m1 + n2 * m2}/${n1 + n2} = ${mean}.`,
      Number.isInteger(mean) && n1 !== n2,
    );
  }),
  G("sale-price-back", 2, "s", (r) => {
    const p = 20 * r.int(2, 9),
      d = r.pick([10, 20, 25, 40] as const);
    const sale = (p * (100 - d)) / 100;
    return Q(
      `During a sale, every jacket in a store is ${d}% off its original price. A jacket costs $${sale} during the sale. What was its original price, in dollars?`,
      p,
      W(p, [Math.round(sale * (1 + d / 100)), sale + d, Math.round(sale / (d / 100))]),
      `${(100 - d) / 100}p = ${sale}, so p = ${sale}/${(100 - d) / 100} = ${p}.`,
      Number.isInteger(sale) && Math.round(sale * (1 + d / 100)) !== p,
    );
  }),
  G("printer-hours", 2, "s", (r) => {
    const rate = 5 * r.int(6, 15),
      h = r.int(2, 6);
    return Q(
      `A printer prints ${rate} pages per minute. At this rate, how many hours will it take the printer to print ${grouped(rate * 60 * h)} pages?`,
      h,
      W(h, [60 * h, h * 2, h + 1]),
      `${rate * 60 * h}/${rate} = ${60 * h} minutes, which is ${h} hours.`,
      true,
    );
  }),
  G("swimmers-and-runners", 2, "s", (r) => {
    const total = 20 * r.int(8, 12),
      swim = 10 * r.int(6, 9),
      both = 10 * r.int(2, 4),
      neither = 10 * r.int(1, 3);
    const run = total - neither - swim + both;
    return Q(
      `Each of the ${total} members of a sports club swims, runs, both, or neither. ${swim} members swim, ${both} members both swim and run, and ${neither} members do neither. If a member who runs is selected at random, what is the probability that the member also swims?`,
      frac(both, run),
      W(frac(both, run), [frac(both, total), frac(both, swim), frac(run - both, run)]),
      `${total} − ${neither} = ${total - neither} members do at least one, so ${total - neither} − ${swim} + ${both} = ${run} run. Of those, ${both} also swim: ${both}/${run} = ${frac(both, run)}.`,
      run > both && both < swim,
    );
  }),
  G("median-after-change", 2, "s", (r) => {
    const m = r.int(20, 60),
      add = r.int(2, 9),
      k = r.int(2, 3);
    return Q(
      `A data set has 9 values, and its median is ${m}. Each value in the data set is increased by ${add}, and then each result is multiplied by ${k}. What is the median of the new data set?`,
      k * (m + add),
      W(k * (m + add), [k * m + add, m + add, k * m]),
      `Adding and multiplying keep the values in the same order, so the middle value becomes ${k}(${m} + ${add}) = ${k * (m + add)}.`,
      true,
    );
  }),
  G("rise-then-fall", 2, "s", (r) => {
    const [up, down, net] = r.pick([
      [50, 20, 20],
      [60, 25, 20],
      [40, 25, 5],
      [100, 40, 20],
    ] as const);
    return Q(
      `The price of a concert ticket was increased by ${up}%. Later, the new price was decreased by ${down}%. The final price is what percent greater than the original price?`,
      net,
      W(net, [up - down, up + down, net + 10]),
      `The price is multiplied by ${(100 + up) / 100} and then by ${(100 - down) / 100}, which is ${(100 + net) / 100} in all, an increase of ${net}%.`,
      near((1 + up / 100) * (1 - down / 100), 1 + net / 100) && up - down !== net,
    );
  }),
  // ---------- Geometry and Trigonometry ----------
  G("stone-in-tank", 3, "s", (r) => {
    const l = 10 * r.int(3, 6),
      w = 5 * r.int(4, 8),
      h = r.int(2, 6);
    return Q(
      `A fish tank shaped like a rectangular prism has a base ${l} centimeters long and ${w} centimeters wide. When a stone is placed in the tank, it sinks completely and the water level rises by ${h} centimeters. What is the volume, in cubic centimeters, of the stone?`,
      l * w * h,
      W(l * w * h, [l * w, (l + w) * h, 2 * (l + w) * h]),
      `The volume of the stone equals the volume of water raised: ${l}(${w})(${h}) = ${l * w * h}.`,
      true,
    );
  }),
  G("diameter-chord-triangle", 3, "a", (r) => {
    const k = 2 * r.int(1, 3);
    const [a, b, c] = r.pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
    ] as const);
    const even = (c * k) % 2 === 0;
    return Q(
      `Points A, B, and C lie on a circle, and segment AB is a diameter of the circle. If AC = ${a * k} and BC = ${b * k}, what is the radius of the circle?`,
      frac(c * k, 2),
      W(frac(c * k, 2), [c * k, frac((a + b) * k, 2), frac(b * k, 2)]),
      `An angle inscribed in a semicircle is a right angle, so AB = √(${(a * k) ** 2} + ${(b * k) ** 2}) = ${c * k}, and the radius is ${frac(c * k, 2)}.`,
      even,
    );
  }),
  G("ramp-run", 3, "s", (r) => {
    const k = r.int(2, 6);
    const [opp, adj, hyp] = r.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
    ] as const);
    return Q(
      `A straight ramp ${hyp * k} feet long rises from level ground. The ramp makes an angle θ with the ground, where sin θ = ${opp}/${hyp}. What is the horizontal distance, in feet, covered by the ramp?`,
      adj * k,
      W(adj * k, [opp * k, hyp * k - opp * k, (adj + opp) * k]),
      `The ramp rises ${hyp * k}(${opp}/${hyp}) = ${opp * k} feet. By the Pythagorean theorem, the horizontal distance is √(${(hyp * k) ** 2} − ${(opp * k) ** 2}) = ${adj * k}.`,
      true,
    );
  }),
];
