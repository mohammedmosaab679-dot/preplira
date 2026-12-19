import type { ActDraft, ActLevel, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part A: Pre-Algebra and Elementary Algebra. 30 original templates.
 * Each template draws random values, computes the key, and builds wrong answers from specific mistakes.
 * Candidate wrong answers are listed in priority order; `fin` drops any that repeat the key or each
 * other and throws (so `fam` redraws the values) when fewer than three remain.
 */

const NAMES = ["Maya", "Dev", "Lena", "Omar", "Priya", "Tomas", "Chloe", "Kofi", "Ines", "Ravi", "Sofia", "Marcus", "Hana", "Luca", "Amara", "Jonas"];

const ok = (cond: boolean, message: string) => {
  if (!cond) throw new Error(message);
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

const commas = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** A clean number string (at most two decimals, true minus sign), or "" when the value is not clean. */
function N(x: number): string {
  if (!Number.isFinite(x) || Math.abs(x * 100 - Math.round(x * 100)) > 1e-6) return "";
  const v = Math.round(x * 100) / 100;
  const [whole, frac] = String(Math.abs(v)).split(".");
  const body = commas(whole!) + (frac ? `.${frac}` : "");
  return v < 0 ? `−${body}` : body;
}

/** Dollars from cents, always with two decimals. */
const M = (cents: number): string => {
  if (!Number.isInteger(cents)) return "";
  const sign = cents < 0 ? "−" : "";
  const abs = Math.abs(cents);
  return `${sign}$${commas(String(Math.floor(abs / 100)))}.${String(abs % 100).padStart(2, "0")}`;
};

/** A reduced fraction, or a whole number when the denominator divides out. */
const F = (n: number, d: number): string => {
  const g = gcd(n, d);
  const nn = n / g;
  const dd = d / g;
  return dd === 1 ? String(nn) : `${nn}/${dd}`;
};

/** Signed term for building expressions: "+ 5" or "− 5". */
const sg = (n: number) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);

function fin(prompt: string, answer: string, cands: (string | number)[], explanation: string): ActDraft {
  ok(answer !== "", "bad key");
  const seen = new Set([answer.trim()]);
  const wrong: string[] = [];
  for (const c of cands) {
    const s = typeof c === "number" ? N(c) : c;
    if (!s || seen.has(s.trim())) continue;
    seen.add(s.trim());
    wrong.push(s);
    if (wrong.length === 3) break;
  }
  ok(wrong.length === 3, "not enough distinct wrong answers");
  return { prompt, answer, wrong: wrong as [string, string, string], explanation };
}

function fam(id: string, skill: string, level: ActLevel, build: (r: ActRandom) => ActDraft): ActMathFamily {
  return {
    id,
    skill,
    level,
    make: (r) => {
      let last: unknown;
      for (let i = 0; i < 80; i++) {
        try {
          return build(r);
        } catch (e) {
          last = e;
        }
      }
      throw last;
    },
  };
}

const tclock = (h: number, m: number) => (m >= 0 && m < 60 ? `${h}:${String(m).padStart(2, "0")}` : "");

const lin = (root: number) => (root >= 0 ? `(x − ${root})` : `(x + ${Math.abs(root)})`);

const quad = (b: number, c: number) => `x² ${sg(b)}x ${sg(c)}`;

const FLIP: Record<string, string> = { "<": ">", "≤": "≥", ">": "<", "≥": "≤" };

export const ACT_MATH_A: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1
  fam("a-pct-of", "Percent of a number", 1, (r) => {
    const p = r.pick([10, 15, 20, 25, 30, 40, 60, 75, 80]);
    const total = r.int(2, 30) * 20;
    const [place, things, verb] = r.pick([
      ["A farm stand", "apples", "sold"],
      ["A school store", "pencils", "sold"],
      ["A bakery", "muffins", "sold"],
      ["A theater", "tickets", "sold"],
      ["A garden center", "tomato plants", "sold"],
      ["A bookstore", "paperbacks", "sold"],
    ] as const);
    const key = (total * p) / 100;
    ok(Number.isInteger(key), "not whole");
    return fin(
      `${place} had ${total} ${things} in stock on Friday morning. By closing time, ${p}% of them had ${verb}. How many ${things} had ${verb}?`,
      N(key),
      [key * 10, total - key, key / 10, total / p],
      `Taking ${p}% of ${total} means multiplying ${total} by ${p / 100}, which gives ${key}. A value ten times as large comes from shifting the decimal point the wrong way, and ${N(total - key)} is the number that were left rather than the number that ${verb}.`,
    );
  }),

  fam("a-fraction-add", "Adding fractions", 1, (r) => {
    const b = r.int(2, 9);
    let d = r.int(2, 9);
    while (d === b) d = r.int(2, 9);
    const a = r.int(1, b - 1);
    const c = r.int(1, d - 1);
    ok(gcd(a, b) === 1 && gcd(c, d) === 1, "not reduced");
    const num = a * d + c * b;
    const den = b * d;
    const name = r.pick(NAMES);
    const stuff = r.pick(["paint", "juice", "milk", "soup", "lemonade", "olive oil"]);
    return fin(
      `${name} has ${a}/${b} of a gallon of ${stuff} in one container and ${c}/${d} of a gallon in another. How many gallons of ${stuff} does ${name} have in all?`,
      F(num, den),
      [F(a + c, b + d), F(a * c, b * d), F(a + c, b * d), F(num, b + d)],
      `The denominators differ, so rewrite both fractions over ${den}: ${a * d}/${den} plus ${c * b}/${den} is ${num}/${den}, which reduces to ${F(num, den)}. Adding the numerators and the denominators separately, as in ${F(a + c, b + d)}, is not how fractions combine.`,
    );
  }),

  fam("a-ratio-share", "Ratios", 1, (r) => {
    const m = r.int(2, 7);
    let n = r.int(2, 7);
    while (n === m) n = r.int(2, 7);
    const k = r.int(4, 15);
    const total = k * (m + n);
    const [grpA, grpB, where] = r.pick([
      ["sixth graders", "seventh graders", "a school choir"],
      ["red beads", "blue beads", "a jewelry kit"],
      ["cats", "dogs", "an animal shelter"],
      ["hardcover books", "paperback books", "a donation box"],
      ["guitars", "keyboards", "a music store's window display"],
    ] as const);
    const larger = m > n ? grpA : grpB;
    const key = k * Math.max(m, n);
    return fin(
      `In ${where}, the ratio of ${grpA} to ${grpB} is ${m} to ${n}. There are ${total} ${grpA} and ${grpB} combined. How many ${larger} are there?`,
      N(key),
      [k * Math.min(m, n), key + k, total - k, total / 2],
      `The ratio ${m}:${n} splits the total into ${m + n} equal parts, so each part is ${total} ÷ ${m + n} = ${k}. The larger group has ${Math.max(m, n)} parts, or ${key}. Using ${N(k * Math.min(m, n))} would answer for the smaller group instead.`,
    );
  }),

  fam("a-unit-conv", "Unit conversion", 1, (r) => {
    const x = r.int(3, 15) + r.pick([0, 0, 0.5]);
    const conv = r.pick([
      { from: "quarts", to: "cups", f: 4, s: (v: string) => `A soup recipe calls for ${v} quarts of broth.` },
      { from: "feet", to: "inches", f: 12, s: (v: string) => `A shelf board is ${v} feet long.` },
      { from: "yards", to: "feet", f: 3, s: (v: string) => `A roll of fabric holds ${v} yards of cloth.` },
      { from: "hours", to: "minutes", f: 60, s: (v: string) => `A bus tour lasts ${v} hours.` },
      { from: "pounds", to: "ounces", f: 16, s: (v: string) => `A bag of flour weighs ${v} pounds.` },
      { from: "gallons", to: "quarts", f: 4, s: (v: string) => `A cooler holds ${v} gallons of lemonade.` },
      { from: "days", to: "hours", f: 24, s: (v: string) => `A hiking trip lasts ${v} days.` },
      { from: "weeks", to: "days", f: 7, s: (v: string) => `A summer program runs for ${v} weeks.` },
    ]);
    const key = x * conv.f;
    return fin(
      `${conv.s(N(x))} How many ${conv.to} is that?`,
      N(key),
      [x / conv.f, x + conv.f, key - conv.f, key + x],
      `Each ${conv.from.replace(/s$/, "")} equals ${conv.f} ${conv.to}, so ${N(x)} ${conv.from} is ${N(x)} × ${conv.f} = ${N(key)} ${conv.to}. Dividing instead of multiplying, or adding the conversion number, gives a value that is far too small or off by a fixed amount.`,
    );
  }),

  fam("a-mean", "Mean of a data set", 1, (r) => {
    const ctx = r.pick([
      { what: "points scored in her last five games", lo: 8, hi: 40 },
      { what: "pages read on five different days", lo: 12, hi: 60 },
      { what: "scores on five quizzes", lo: 60, hi: 100 },
      { what: "minutes of practice on five afternoons", lo: 15, hi: 55 },
    ]);
    const vals = Array.from({ length: 4 }, () => r.int(ctx.lo, ctx.hi));
    const s4 = vals.reduce((a, b) => a + b, 0);
    const options: number[] = [];
    for (let v = ctx.lo; v <= ctx.hi; v++) if ((s4 + v) % 5 === 0) options.push(v);
    vals.push(r.pick(options));
    const sum = vals.reduce((a, b) => a + b, 0);
    const key = sum / 5;
    const sorted = [...vals].sort((a, b) => a - b);
    return fin(
      `${r.pick(NAMES)} recorded these five values, the ${ctx.what}: ${vals.join(", ")}. What is the mean of the five values?`,
      N(key),
      [sorted[2]!, sum, sum / 4, sorted[4]! - sorted[0]!],
      `The mean is the sum divided by the number of values: ${sum} ÷ 5 = ${N(key)}. The middle value ${sorted[2]} is the median, and the total ${sum} has not been divided by the count at all.`,
    );
  }),

  fam("a-linear-1", "One-step and two-step equations", 1, (r) => {
    const a = r.int(2, 9);
    const x = r.int(2, 14);
    const taxi = r.int(0, 1) === 1;
    const b = taxi ? r.int(2, 12) : r.pick([-1, 1]) * r.int(2, 20);
    const c = a * x + b;
    ok(c > 0, "nonpositive");
    const prompt = taxi
      ? `A taxi charges a flat fee of $${b} plus $${a} for each mile traveled. ${r.pick(NAMES)}'s fare was $${c}. How many miles did the taxi travel?`
      : `If ${a}x ${sg(b)} = ${c}, what is the value of x?`;
    return fin(
      prompt,
      N(x),
      [(c + b) / a, (c - b) * a, c / a - b, c - b - a],
      `Undo the ${taxi ? "flat fee" : "added constant"} first: ${c} ${b >= 0 ? "−" : "+"} ${Math.abs(b)} = ${c - b}. Then divide by ${a} to get ${N(x)}. Moving the constant with the wrong sign, or multiplying by ${a} when it should divide, leads to the other values.`,
    );
  }),

  fam("a-exponent-rules", "Exponent rules", 1, (r) => {
    const v = r.int(1, 3);
    if (v === 1) {
      const b = r.int(2, 5);
      const p = r.int(2, 4);
      const q = r.int(2, 4);
      const key = b ** (p + q);
      return fin(
        `What is the value of ${b}^${p} · ${b}^${q}?`,
        N(key),
        [b ** (p * q), b * (p + q), b ** (p + q - 1), (b * b) ** (p + q) > 5e6 ? "" : (b * b) ** Math.max(p, q)],
        `Multiplying powers with the same base adds the exponents, so ${b}^${p} · ${b}^${q} = ${b}^${p + q} = ${N(key)}. Multiplying the exponents, or multiplying the base by their sum, mixes up the rules for products and powers.`,
      );
    }
    if (v === 2) {
      const b = r.int(2, 3);
      const p = r.int(2, 3);
      const q = r.int(2, 3);
      const key = b ** (p * q);
      return fin(
        `What is the value of (${b}^${p})^${q}?`,
        N(key),
        [b ** (p + q), b * p * q, b ** (p * q - 1), b ** p * q],
        `Raising a power to a power multiplies the exponents: (${b}^${p})^${q} = ${b}^${p * q} = ${N(key)}. Adding the exponents applies the product rule, which does not fit a power raised to another power.`,
      );
    }
    const b = r.int(2, 6);
    const q = r.int(2, 4);
    const p = q + r.int(2, 4);
    const key = b ** (p - q);
    return fin(
      `What is the value of ${b}^${p} ÷ ${b}^${q}?`,
      N(key),
      [b ** (p / q), b * (p - q), b ** (p + q), 1],
      `Dividing powers with the same base subtracts the exponents: ${b}^${p} ÷ ${b}^${q} = ${b}^${p - q} = ${N(key)}. Dividing the exponents, or adding them, applies the wrong rule.`,
    );
  }),

  fam("a-sqrt-simplify", "Simplifying square roots", 1, (r) => {
    const k = r.int(2, 9);
    const m = r.pick([2, 3, 5, 6, 7, 10, 11]);
    return fin(
      `Which of the following is equivalent to √${k * k * m}?`,
      `${k}√${m}`,
      [`${k * k}√${m}`, `${m}√${k}`, `${k}√${k * m}`, `${2 * k}√${m}`],
      `Since ${k * k * m} = ${k * k} · ${m}, the square root separates into √${k * k} · √${m} = ${k}√${m}. Pulling out ${k * k} instead of its square root ${k} is the usual slip.`,
    );
  }),

  fam("a-evaluate", "Evaluating expressions", 1, (r) => {
    const a = r.int(2, 6);
    const b = r.int(2, 9);
    const c = r.int(1, 15);
    const t = r.int(2, 5);
    const key = a * t * t + b * t + c;
    const expr = `${a}x² − ${b}x + ${c}`;
    const prompt = r.pick([
      `What is the value of ${expr} when x = −${t}?`,
      `If f(x) = ${expr}, what is f(−${t})?`,
      `Evaluate ${expr} for x = −${t}.`,
    ]);
    return fin(
      prompt,
      N(key),
      [a * t * t - b * t + c, -a * t * t + b * t + c, -2 * a * t + b * t + c, -key],
      `Substituting −${t} gives ${a}(${t * t}) − ${b}(−${t}) + ${c} = ${a * t * t} + ${b * t} + ${c} = ${key}. Squaring a negative number gives a positive result, and subtracting a negative term adds it, so each sign slip lands on a different wrong value.`,
    );
  }),

  fam("a-absolute-value", "Absolute value", 1, (r) => {
    const x = r.int(-9, 3);
    const y = x + r.int(3, 12);
    const z = -r.int(2, 12);
    const u = y - x;
    const v = -z;
    ok(u !== v, "zero");
    const key = u - v;
    return fin(
      `What is the value of |${N(x)} − ${N(y)}| − |${N(z)}|?`,
      N(key),
      [-key, -u - v, u + v, x - y - v],
      `Evaluate inside the bars first: |${N(x - y)}| = ${u} and |${N(z)}| = ${v}, so the expression is ${u} − ${v} = ${N(key)}. Dropping the bars leaves negative values and flips the result, and adding instead of subtracting ignores the minus between the two terms.`,
    );
  }),

  fam("a-money-change", "Money word problems", 1, (r) => {
    const [item1, item2] = r.pick([
      ["notebooks", "pens"],
      ["sandwiches", "drinks"],
      ["tickets", "programs"],
      ["bags of rice", "jars of salsa"],
      ["tomato plants", "bags of soil"],
    ] as const);
    const a = r.int(2, 6);
    const b = r.int(2, 6);
    const p = r.int(60, 780);
    const q = r.int(40, 540);
    const total = a * p + b * q;
    const W = (Math.floor(total / 1000) + 1) * 1000;
    const key = W - total;
    return fin(
      `${r.pick(NAMES)} buys ${a} ${item1} at ${M(p)} each and ${b} ${item2} at ${M(q)} each, then pays with ${M(W)}. How much change should ${r.pick(["the cashier give back", "the customer receive", "be returned"])}?`,
      M(key),
      [M(W - a * p), M(total), M(W - (a * q + b * p)), M(W - total - a * p)],
      `The purchase costs ${a} × ${M(p)} + ${b} × ${M(q)} = ${M(total)}, so the change is ${M(W)} − ${M(total)} = ${M(key)}. Reporting the total cost, or leaving out one of the items, does not account for everything bought.`,
    );
  }),

  fam("a-clock-time", "Time and elapsed time", 1, (r) => {
    const sh = r.int(1, 7);
    const sm = r.pick([35, 40, 45, 50, 55]);
    const h = r.int(1, 3);
    const dm = r.pick([20, 25, 30, 35, 40]);
    const sum = sm + dm;
    ok(sum >= 60 && sum < 100, "range");
    const endH = sh + h + 1;
    const endM = sum - 60;
    const what = r.pick(["The school play", "The soccer match", "The concert", "The film", "The science fair"]);
    return fin(
      `${what} starts at ${tclock(sh, sm)} p.m. and lasts ${h === 1 ? "1 hour" : `${h} hours`} and ${dm} minutes. At what time does it end?`,
      `${tclock(endH, endM)} p.m.`,
      [`${tclock(sh + h, endM)} p.m.`, `${tclock(endH, sum - 40)} p.m.`, `${tclock(sh + h, sm)} p.m.`, `${tclock(endH + 1, endM)} p.m.`],
      `Adding ${dm} minutes to ${sm} minutes gives ${sum}, which is one hour and ${endM} minutes, so the clock reads ${tclock(endH, endM)}. Forgetting to carry the extra hour, or treating an hour as 100 minutes, produces the other times.`,
    );
  }),

  fam("a-linear-inequality", "Linear inequalities", 1, (r) => {
    const a = r.int(2, 7);
    let t = r.int(-8, 8);
    while (t === 0) t = r.int(-8, 8);
    const b = r.int(1, 20);
    const c = b - a * t;
    const sym = r.pick(["<", "≤", ">", "≥"]);
    return fin(
      `Which of the following inequalities is equivalent to ${b} − ${a}x ${sym} ${N(c)}?`,
      `x ${FLIP[sym]} ${N(t)}`,
      [`x ${sym} ${N(t)}`, `x ${FLIP[sym]} ${N(-t)}`, `x ${sym} ${N(-t)}`],
      `Subtract ${b} from both sides to get −${a}x ${sym} ${N(c - b)}, then divide by −${a}. Dividing by a negative number reverses the inequality, so the solution is x ${FLIP[sym]} ${N(t)}. Keeping the original direction is the classic mistake.`,
    );
  }),

  fam("a-median", "Median", 1, (r) => {
    const n = r.pick([6, 7]);
    const pool = r.shuffle(Array.from({ length: 56 }, (_, i) => i + 5));
    const arr = pool.slice(0, n);
    const s = [...arr].sort((a, b) => a - b);
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    const what = r.pick(["daily temperatures in degrees", "the number of visitors to a museum each hour", "delivery times in minutes", "scores in a video game"]);
    if (n === 7) {
      const key = s[3]!;
      return fin(
        `A student recorded ${what}: ${arr.join(", ")}. What is the median of these 7 values?`,
        N(key),
        [arr[3]!, mean, s[4]!, s[6]! - s[0]!, s[2]!],
        `Put the values in order first: ${s.join(", ")}. With 7 values the median is the 4th one, ${key}. The 4th value of the unordered list, ${arr[3]}, was never sorted, and ${N(mean)} is the mean.`,
      );
    }
    const key = (s[2]! + s[3]!) / 2;
    return fin(
      `A student recorded ${what}: ${arr.join(", ")}. What is the median of these 6 values?`,
      N(key),
      [(arr[2]! + arr[3]!) / 2, mean, s[3]!, s[2]!, s[5]! - s[0]!],
      `Sorted, the values are ${s.join(", ")}. With 6 values the median is the average of the 3rd and 4th: (${s[2]} + ${s[3]}) ÷ 2 = ${N(key)}. Averaging the middle two of the unsorted list, or picking just one middle value, misses this step.`,
    );
  }),

  // ---------------------------------------------------------------- level 2
  fam("a-discount-tax", "Percent change", 2, (r) => {
    const P = r.int(2, 20) * 20;
    const d = r.pick([10, 15, 20, 25, 30, 40]);
    const t = r.pick([5, 6, 8, 10, 12]);
    const key = (P * (100 - d) * (100 + t)) / 100;
    ok(Number.isInteger(key), "cents");
    const thing = r.pick(["jacket", "pair of hiking boots", "backpack", "desk lamp", "winter coat", "tablet case"]);
    return fin(
      `A ${thing} is originally priced at $${P}. It is on sale for ${d}% off, and a sales tax of ${t}% is then charged on the sale price. What is the total cost of the ${thing}, including tax?`,
      M(key),
      [M(P * (100 - d + t)), M(P * (100 - d)), M((P * (100 - d) * (100 - t)) / 100)],
      `The sale price is ${P} × ${(100 - d) / 100}, and the tax is applied to that price: multiplying by ${(100 + t) / 100} gives ${M(key)}. Adding ${d}% and ${t}% as a single net change treats the two percents as if they applied to the same amount, which they do not.`,
    );
  }),

  fam("a-rate-hours", "Rates and proportional reasoning", 2, (r) => {
    const rate = r.int(2, 14);
    const m = r.int(3, 9);
    const P = rate * m;
    const H = r.pick([1.5, 2, 2.5, 3, 4]);
    const [machine, unit] = r.pick([
      ["printer", "pages"],
      ["bottling machine", "bottles"],
      ["oven line", "rolls"],
      ["assembly robot", "parts"],
      ["packing machine", "boxes"],
    ] as const);
    const key = rate * 60 * H;
    return fin(
      `A ${machine} produces ${P} ${unit} in ${m} minutes. At this rate, how many ${unit} will it produce in ${N(H)} hours?`,
      N(key),
      [rate * H, P * H, P * 60 * H, rate * H * 100],
      `The rate is ${P} ÷ ${m} = ${rate} ${unit} per minute, and ${N(H)} hours is ${N(60 * H)} minutes, so the machine produces ${rate} × ${N(60 * H)} = ${N(key)}. Leaving the hours unconverted, or treating an hour as 100 minutes, gives the other values.`,
    );
  }),

  fam("a-factor-quadratic", "Factoring quadratics", 2, (r) => {
    const pick = () => r.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const r1 = pick();
    const r2 = pick();
    ok(r1 !== r2 && r1 + r2 !== 0, "roots");
    const b = -(r1 + r2);
    const c = r1 * r2;
    const poly = (x: number) => x * x + b * x + c;
    const cands = [-r1, -r2, r1 + r2, -(r1 + r2)].filter((root) => poly(root) !== 0).map(lin);
    return fin(
      `Which of the following is a factor of ${quad(b, c)}?`,
      lin(r1),
      cands,
      `Two numbers that multiply to ${c} and add to ${b} are ${-r1} and ${-r2}, so the polynomial factors as ${lin(r1)}${lin(r2)}. A factor with the opposite sign has the wrong root and does not divide the polynomial evenly.`,
    );
  }),

  fam("a-ticket-system", "Systems of equations in context", 2, (r) => {
    const a = r.pick([8, 9, 10, 12, 15]);
    const c = r.pick([4, 5, 6]);
    const A = r.int(20, 80);
    const K = r.int(20, 80);
    ok(A !== K, "equal");
    const n = A + K;
    const T = a * A + c * K;
    const event = r.pick(["school play", "museum open house", "spring concert", "puppet show", "robotics fair"]);
    return fin(
      `Tickets to the ${event} cost $${a} for adults and $${c} for children. A total of ${n} tickets were sold, and the ticket sales came to $${commas(String(T))}. How many child tickets were sold?`,
      N(K),
      [A, n / 2, T / (a + c), T / a, K + (a - c)],
      `Let k be the child tickets, so adults are ${n} − k. Then ${c}k + ${a}(${n} − k) = ${T}, which gives ${a * n - T} = ${a - c}k and k = ${K}. The number ${A} is the adult count, and splitting the tickets evenly ignores the different prices.`,
    );
  }),

  fam("a-average-next", "Mean and missing value", 2, (r) => {
    const n = r.int(3, 7);
    const m1 = r.int(70, 88);
    const diff = r.int(1, 3);
    const m2 = m1 + diff;
    const key = m2 + n * diff;
    ok(key <= 100, "too high");
    const name = r.pick(NAMES);
    return fin(
      `${name}'s mean score on ${n} tests is ${m1}. After ${name} takes one more test, the mean score on all ${n + 1} tests is ${m2}. What did ${name} score on the last test?`,
      N(key),
      [m2, n * diff, 2 * m2 - m1, m2 + diff],
      `The first ${n} tests total ${n} × ${m1} = ${n * m1}, and all ${n + 1} tests total ${n + 1} × ${m2} = ${(n + 1) * m2}. The difference, ${N(key)}, is the last score. Simply reusing the new mean ${m2} ignores how the totals changed.`,
    );
  }),

  fam("a-fraction-remainder", "Fractions of a quantity", 2, (r) => {
    const b = r.int(3, 6);
    const d = r.int(2, 5);
    const k = r.int(10, 40);
    const S = k * b * d;
    const key = (S * (b - 1) * (d - 1)) / (b * d);
    const name = r.pick(NAMES);
    const [t1, t2] = r.pick([
      ["bicycle helmet", "water bottle"],
      ["video game", "case"],
      ["pair of cleats", "gym bag"],
      ["calculator", "set of pens"],
    ] as const);
    return fin(
      `${name} had $${S}. ${name} spent 1/${b} of it on a ${t1}, and then spent 1/${d} of the money that remained on a ${t2}. How much money did ${name} have left?`,
      `$${commas(String(key))}`,
      [`$${commas(String(S - S / b - S / d))}`, `$${commas(String((S * (b - 1)) / b))}`, `$${commas(String(S / b + S / d))}`, `$${commas(String(S / (b * d)))}`],
      `After the first purchase ${name} has $${(S * (b - 1)) / b}, and the second purchase takes 1/${d} of that remainder, leaving $${commas(String(key))}. Subtracting both fractions from the original $${S} treats the second fraction as part of the starting amount.`,
    );
  }),

  fam("a-radical-sum", "Radicals", 2, (r) => {
    const k = r.int(2, 6);
    const j = r.int(2, 6);
    const m = r.pick([2, 3, 5, 7]);
    return fin(
      `Which of the following is equivalent to √${k * k * m} + √${j * j * m}?`,
      `${k + j}√${m}`,
      [`√${(k * k + j * j) * m}`, `${k * j}√${m}`, `${(k + j) * m}`, `${k + j}√${2 * m}`],
      `Simplify each radical: √${k * k * m} = ${k}√${m} and √${j * j * m} = ${j}√${m}. The terms share √${m}, so they combine as (${k} + ${j})√${m} = ${k + j}√${m}. Adding the numbers under the radicals does not work, because √x + √y is not √(x + y).`,
    );
  }),

  fam("a-equation-variables-both-sides", "Linear equations with distribution", 2, (r) => {
    let x = r.int(-9, 9);
    while (x === 0) x = r.int(-9, 9);
    const a = r.int(3, 9);
    const c = r.int(1, a - 1);
    const p = r.int(1, 6);
    const d = (a - c) * x + a * p;
    return fin(
      `If ${a}(x + ${p}) = ${c}x ${sg(d)}, what is the value of x?`,
      N(x),
      [(d - p) / (a - c), (d - a * p) / (a + c), -x, (d + a * p) / (a - c)],
      `Distribute to get ${a}x + ${a * p} = ${c}x ${sg(d)}, then collect the x terms: ${a - c}x = ${N(d - a * p)}, so x = ${N(x)}. Multiplying only the x by ${a} leaves out ${a * p}, and combining ${a}x with ${c}x by adding sets up the wrong equation.`,
    );
  }),

  fam("a-percent-whole", "Finding the whole from a percent", 2, (r) => {
    const p = r.pick([10, 15, 20, 25, 30, 40, 60, 75, 80]);
    const whole = r.int(2, 20) * 20;
    const part = (whole * p) / 100;
    ok(Number.isInteger(part), "whole");
    const [group, trait] = r.pick([
      ["students surveyed", "chose swimming as their favorite sport"],
      ["voters polled", "supported the new library"],
      ["customers interviewed", "preferred the oat-milk latte"],
      ["hikers counted", "started before sunrise"],
    ] as const);
    return fin(
      `In a poll, ${part} of the ${group} said they ${trait}, which was ${p}% of everyone in the poll. How many ${group} were in the poll?`,
      N(whole),
      [(part * p) / 100, (part * 100) / (100 - p), part + p, part / p],
      `If ${part} is ${p}% of the total, the total is ${part} ÷ ${p / 100} = ${N(whole)}. Taking ${p}% of ${part} runs the percent in the wrong direction, and dividing by ${100 - p}% finds a different whole.`,
    );
  }),

  fam("a-best-buy", "Unit rates", 2, (r) => {
    const sizes = r.shuffle([8, 10, 12, 16, 18, 20, 24, 30, 32, 36]).slice(0, 4);
    const units = r.shuffle(Array.from({ length: 34 }, (_, i) => i + 12)).slice(0, 4);
    const prices = sizes.map((s, i) => s * units[i]!);
    const keyIdx = units.indexOf(Math.min(...units));
    const cheapest = prices.indexOf(Math.min(...prices));
    ok(keyIdx !== cheapest, "no trap");
    const label = (i: number) => `${sizes[i]} ounces for ${M(prices[i]!)}`;
    const product = r.pick(["granola", "peanut butter", "dried mango", "laundry soap", "pasta sauce", "trail mix"]);
    const store = r.pick(["Harbor Market", "Greenfield Grocery", "Corner Pantry", "Willow Foods"]);
    return fin(
      `${store} sells ${product} in four package sizes: ${[0, 1, 2, 3].map(label).join("; ")}. Which package has the lowest cost per ounce?`,
      label(keyIdx),
      [0, 1, 2, 3].filter((i) => i !== keyIdx).map(label),
      `Dividing each price by its weight gives ${units.join(", ")} cents per ounce in the order listed, and the lowest is ${Math.min(...units)} cents per ounce. The package with the smallest total price costs more per ounce, so comparing total prices alone misleads.`,
    );
  }),

  // ---------------------------------------------------------------- level 3
  fam("a-average-speed", "Rates: average speed", 3, (r) => {
    const [[p, q], s] = r.pick([
      [[1, 2], r.pick([3, 6, 9, 12])],
      [[2, 3], r.pick([5, 10, 15])],
      [[1, 3], r.pick([2, 4, 6, 8])],
      [[1, 4], r.pick([5, 10, 15])],
      [[3, 4], r.pick([7, 14])],
    ] as const);
    const a0 = p * s;
    const b0 = q * s;
    const key = (2 * a0 * b0) / (a0 + b0);
    ok(Number.isInteger(key), "not whole");
    const [a, b] = r.int(0, 1) === 1 ? [a0, b0] : [b0, a0];
    const [t1, t2] = r.shuffle(["Millbrook", "Cedar Falls", "Harlow", "Port Alden", "Northfield", "Eastmere"]);
    return fin(
      `${r.pick(NAMES)} drives from ${t1} to ${t2} at an average speed of ${a} miles per hour and returns by the same route at an average speed of ${b} miles per hour. What is the average speed, in miles per hour, for the entire round trip?`,
      N(key),
      [(a + b) / 2, (a * b) / (a + b), Math.min(a, b), Math.max(a, b)],
      `For a round trip over equal distances, average speed is total distance over total time, which works out to 2·${a}·${b} ÷ (${a} + ${b}) = ${N(key)}. Averaging the two speeds to get ${N((a + b) / 2)} is wrong because more time is spent at the slower speed.`,
    );
  }),

  fam("a-solution-mixture", "Mixture problems", 3, (r) => {
    const [p, q] = r.pick([
      [30, 20],
      [40, 10],
      [60, 40],
      [20, 10],
      [50, 20],
      [50, 25],
      [45, 30],
      [80, 40],
      [36, 24],
    ] as const);
    const t = r.int(2, 9);
    const V = q * t;
    const W = t * (p - q);
    ok(Math.abs((V * p) / 100 - ((V + W) * q) / 100) < 1e-9, "check");
    const what = r.pick(["saline solution", "cleaning solution", "fruit-juice concentrate", "acid solution", "plant fertilizer mix"]);
    return fin(
      `A lab has ${V} milliliters of a ${p}% ${what}. How many milliliters of pure water must be added to make a ${q}% solution?`,
      N(W),
      [V + W, (V * (p - q)) / p, (V * (p - q)) / 100, W / 2],
      `The amount of ${what} stays fixed at ${N((V * p) / 100)} mL, which must equal ${q}% of the new volume, so the new volume is ${V + W} mL. The water added is ${V + W} − ${V} = ${N(W)} mL. The total volume ${V + W} is the final volume, not the amount added.`,
    );
  }),

  fam("a-work-together", "Work-rate problems", 3, (r) => {
    const [a0, b0] = r.pick([
      [3, 6],
      [4, 12],
      [6, 12],
      [10, 15],
      [12, 24],
      [20, 30],
      [15, 30],
      [6, 3],
    ] as const);
    const mult = r.pick([1, 1, 2]);
    const a = a0 * mult;
    const b = b0 * mult;
    const key = (a * b) / (a + b);
    ok(Number.isInteger(key), "not whole");
    const [n1, n2] = r.shuffle(NAMES);
    const job = r.pick(["paint a fence", "stock the shelves", "assemble the display boxes", "mow the school field", "wrap the holiday orders"]);
    return fin(
      `Working alone, ${n1} can ${job} in ${a} hours, and ${n2} can do the same job alone in ${b} hours. Working together at these rates, how many hours will the job take?`,
      N(key),
      [(a + b) / 2, Math.min(a, b) / 2, a + b, Math.abs(a - b)],
      `Together they complete 1/${a} + 1/${b} of the job per hour, which is ${F(a + b, a * b)}, so the job takes ${a * b} ÷ ${a + b} = ${N(key)} hours. Averaging the two times to get ${N((a + b) / 2)} cannot be right because working together must be faster than either worker alone.`,
    );
  }),

  fam("a-consecutive", "Consecutive integers", 3, (r) => {
    const n = r.pick([3, 5]);
    const kind = r.pick([
      { word: "integers", st: 1, par: -1 },
      { word: "even integers", st: 2, par: 0 },
      { word: "odd integers", st: 2, par: 1 },
    ]);
    let m = r.int(6, 40);
    if (kind.par >= 0 && m % 2 !== kind.par) m += 1;
    const S = n * m;
    const half = (kind.st * (n - 1)) / 2;
    const key = m + half;
    return fin(
      `The sum of ${n} consecutive ${kind.word} is ${S}. What is the largest of these ${n} integers?`,
      N(key),
      [m, m - half, key + kind.st, key - kind.st],
      `The middle value is ${S} ÷ ${n} = ${m}. The consecutive ${kind.word} step by ${kind.st}, so the largest is ${m} + ${half} = ${key}. The number ${m} is only the middle term, and ${N(m - half)} is the smallest term.`,
    );
  }),

  fam("a-compound-interest", "Compound growth", 3, (r) => {
    const P = r.int(25, 500) * 4;
    const rate = r.pick([5, 10, 20, 25, 30]);
    const cents = (P * (100 + rate) ** 2) / 100;
    ok(Number.isInteger(cents), "cents");
    const name = r.pick(NAMES);
    return fin(
      `${name} deposits $${commas(String(P))} in an account that earns ${rate}% interest each year, compounded annually. If no other deposits or withdrawals are made, what is the balance after 2 years?`,
      M(cents),
      [M(P * (100 + 2 * rate)), M(P * 2 * rate), M(P * (100 + rate))],
      `Each year the balance is multiplied by ${(100 + rate) / 100}, so after two years it is $${commas(String(P))} × ${(100 + rate) / 100}² = ${M(cents)}. Simple interest adds the same dollar amount each year and misses the interest earned on interest.`,
    );
  }),

  fam("a-coin-system", "Coin problems", 3, (r) => {
    const dimes = r.int(5, 30);
    const quarters = r.int(4, 30);
    ok(dimes !== quarters, "equal");
    const n = dimes + quarters;
    const V = 10 * dimes + 25 * quarters;
    const name = r.pick(NAMES);
    return fin(
      `${name} has ${n} coins, all of them dimes and quarters, with a total value of ${M(V)}. How many quarters does ${name} have?`,
      N(quarters),
      [dimes, V / 25, n / 2, V / 10],
      `If all ${n} coins were dimes they would be worth ${n * 10} cents, and each quarter adds 15 more cents, so the number of quarters is (${V} − ${n * 10}) ÷ 15 = ${quarters}. The count ${dimes} is the number of dimes, and dividing the total value by 25 assumes every coin is a quarter.`,
    );
  }),
];
