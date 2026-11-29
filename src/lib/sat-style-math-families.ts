import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";

/**
 * Additional original Math question shapes in the Digital SAT style, weighted toward the easy and
 * medium levels the older banks barely cover. Each family is one "shape"; numbers, names and
 * contexts vary by seed so the same shape reads differently from exam to exam.
 */
export type FamilyRandom = {
  int: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
};
export type FamilyDraft = {
  figure?: ExamFigure;
  prompt: string;
  answer: number | string;
  wrong: (number | string)[];
  explanation: string;
};
export type ShapeFamily = {
  id: string;
  domain: 0 | 1 | 2 | 3;
  difficulty: Difficulty;
  make: (r: FamilyRandom) => FamilyDraft;
};

const NAMES = [
  "Kai",
  "Lena",
  "Musa",
  "Ivy",
  "Rafael",
  "Noor",
  "Theo",
  "Aiko",
  "Bruno",
  "Zara",
  "Femi",
  "Ines",
];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (top: number, bottom: number) => {
  const g = gcd(top, bottom) * (bottom < 0 ? -1 : 1);
  return bottom / g === 1 ? String(top / g) : `${top / g}/${bottom / g}`;
};
const sign = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
/** Negative numbers with a true minus sign, as the SAT prints them. */
const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const sup = (n: number) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]!);

const A = 0,
  ADV = 1,
  DATA = 2,
  GEO = 3;

export const SHAPE_FAMILIES: ShapeFamily[] = [
  // ---------------- Algebra ----------------
  {
    id: "fee-months",
    domain: A,
    difficulty: "foundation",
    make: (r) => {
      const name = r.pick(NAMES),
        fee = 5 * r.int(2, 12),
        monthly = r.int(12, 45),
        months = r.int(3, 14);
      const place = r.pick(["gym", "music school", "climbing center", "streaming service"]);
      return {
        prompt: `A ${place} charges a one-time sign-up fee of $${fee} plus $${monthly} per month. ${name} has paid a total of $${fee + monthly * months}. For how many months has ${name} paid?`,
        answer: months,
        wrong: [months + 1, Math.round((fee + monthly * months) / monthly), months - 1],
        explanation: `${fee} + ${monthly}m = ${fee + monthly * months}, so m = ${months}.`,
      };
    },
  },
  {
    id: "distribute-solve",
    domain: A,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 9),
        b = r.int(1, 12),
        x = r.int(2, 15);
      return {
        prompt: `If ${a}(x − ${b}) = ${a * (x - b)}, what is the value of x?`,
        answer: x,
        wrong: [x - b, x - 2 * b, x + 1],
        explanation: `Divide by ${a}: x − ${b} = ${x - b}, so x = ${x}.`,
      };
    },
  },
  {
    id: "scaled-expression",
    domain: A,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 9),
        b = r.int(1, 15),
        x = r.int(2, 12),
        k = r.int(2, 4);
      return {
        prompt: `If ${a}x − ${b} = ${a * x - b}, what is the value of ${k * a}x − ${k * b}?`,
        answer: k * (a * x - b),
        wrong: [a * x - b, x, k * a * x],
        explanation: `${k * a}x − ${k * b} = ${k}(${a}x − ${b}) = ${k}(${a * x - b}) = ${k * (a * x - b)}.`,
      };
    },
  },
  {
    id: "function-input",
    domain: A,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 9),
        b = r.int(1, 20),
        k = r.int(2, 14);
      return {
        prompt: `The function f is defined by f(x) = ${a}x − ${b}. If f(k) = ${a * k - b}, what is the value of k?`,
        answer: k,
        wrong: [a * k - b, k + 1, a * k],
        explanation: `${a}k − ${b} = ${a * k - b}, so k = ${k}.`,
      };
    },
  },
  {
    id: "capacity-inequality",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const box = r.int(12, 35),
        loaded = 10 * r.int(15, 60),
        limit = loaded + box * r.int(8, 30) + r.int(1, box - 1);
      const most = Math.floor((limit - loaded) / box);
      return {
        prompt: `A delivery van can carry at most ${limit} kilograms. It already holds ${loaded} kilograms of equipment. If each additional box weighs ${box} kilograms, what is the maximum number of boxes that can be added?`,
        answer: most,
        wrong: [most + 1, Math.floor(limit / box), most - 1],
        explanation: `${loaded} + ${box}b ≤ ${limit} gives b ≤ ${((limit - loaded) / box).toFixed(2)}, so the maximum is ${most}.`,
      };
    },
  },
  {
    id: "elimination-y",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 6),
        x = r.int(-6, 9),
        y = r.int(-5, 9),
        b = r.int(2, 5);
      return {
        prompt: `In the system ${a}x + ${b}y = ${num(a * x + b * y)} and ${a}x − y = ${num(a * x - y)}, what is the value of y?`,
        answer: y,
        wrong: [x, y + 1, -y],
        explanation: `Subtracting the equations gives ${b + 1}y = ${(b + 1) * y}, so y = ${y}.`,
      };
    },
  },
  {
    id: "intercept-meaning",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const ctx = r.pick([
        {
          what: "the total cost, in dollars, of renting a kayak for h hours",
          unit: "dollars",
          b: "the cost before any hours are charged",
          wrongs: [
            "the cost per hour",
            "the number of hours rented",
            "the total cost for one hour",
          ],
        },
        {
          what: "the height, in centimeters, of a plant w weeks after it was measured",
          unit: "centimeters",
          b: "the plant's height when it was first measured",
          wrongs: [
            "the growth per week",
            "the number of weeks",
            "the plant's height after one week",
          ],
        },
        {
          what: "the amount of water, in liters, in a tank t minutes after a valve opens",
          unit: "liters",
          b: "the amount of water in the tank when the valve opens",
          wrongs: [
            "the change in water per minute",
            "the number of minutes the valve is open",
            "the amount of water after one minute",
          ],
        },
      ]);
      const m = r.int(2, 18),
        b = r.int(5, 60);
      return {
        prompt: `The equation y = ${m}x + ${b} gives ${ctx.what}. What is the best interpretation of ${b} in this context?`,
        answer: `It is ${ctx.b}.`,
        wrong: ctx.wrongs.map((w) => `It is ${w}.`),
        explanation: `${b} is the value of y when x = 0, which is ${ctx.b}.`,
      };
    },
  },
  {
    id: "two-item-system",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const ctx = r.pick([
        ["notebooks", "pens"],
        ["adult tickets", "child tickets"],
        ["large pizzas", "small pizzas"],
        ["plants", "pots"],
      ] as const);
      const p = r.int(4, 15),
        q = r.int(1, p - 1),
        x = r.int(3, 25),
        y = r.int(3, 25);
      return {
        prompt: `A school club bought ${x + y} items in total, some ${ctx[0]} at $${p} each and the rest ${ctx[1]} at $${q} each. The club spent $${p * x + q * y}. How many ${ctx[0]} did the club buy?`,
        answer: x,
        wrong: [y, x + 2, Math.round((p * x + q * y) / p)],
        explanation: `a + b = ${x + y} and ${p}a + ${q}b = ${p * x + q * y}; solving gives a = ${x}.`,
      };
    },
  },
  {
    id: "abs-sum",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(-9, 12),
        b = r.int(2, 15);
      return {
        prompt: `What is the sum of the solutions to |x ${sign(-a)}| = ${b}?`,
        answer: 2 * a,
        wrong: [a, 2 * b, a + b],
        explanation: `x = ${a + b} or x = ${a - b}; their sum is ${2 * a}.`,
      };
    },
  },
  {
    id: "literal-solve",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const f = r.pick([
        {
          eq: "P = 2L + 2W",
          ask: "W",
          right: "W = (P − 2L)/2",
          wrong: ["W = P − 2L", "W = (P − L)/2", "W = 2P − L"],
        },
        {
          eq: "A = (1/2)bh",
          ask: "h",
          right: "h = 2A/b",
          wrong: ["h = A/(2b)", "h = Ab/2", "h = 2b/A"],
        },
        { eq: "d = rt", ask: "t", right: "t = d/r", wrong: ["t = dr", "t = r/d", "t = d − r"] },
        {
          eq: "F = (9/5)C + 32",
          ask: "C",
          right: "C = (5/9)(F − 32)",
          wrong: ["C = (9/5)(F − 32)", "C = (5/9)F − 32", "C = F − 32"],
        },
      ]);
      return {
        prompt: `The formula ${f.eq} relates several quantities. Which equation correctly expresses ${f.ask} in terms of the other quantities?`,
        answer: f.right,
        wrong: f.wrong,
        explanation: `Isolate ${f.ask}: ${f.right}.`,
      };
    },
  },
  {
    id: "line-through-points",
    domain: A,
    difficulty: "standard",
    make: (r) => {
      const m = r.int(-4, 6) || 2,
        b = r.int(-10, 15),
        x1 = r.int(-3, 3),
        x2 = x1 + r.int(2, 5);
      return {
        prompt: `A line in the xy-plane passes through the points (${x1}, ${m * x1 + b}) and (${x2}, ${m * x2 + b}). Which equation defines this line?`,
        answer: `y = ${m}x ${sign(b)}`,
        wrong: [`y = ${m}x ${sign(-b)}`, `y = ${-m}x ${sign(b)}`, `y = ${b}x ${sign(m)}`],
        explanation: `The slope is ${m}, and substituting a point gives an intercept of ${b}.`,
      };
    },
  },
  {
    id: "no-solution-system",
    domain: A,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 7),
        b = r.int(2, 9),
        k = r.int(2, 5),
        c = r.int(3, 20);
      return {
        prompt: `In the system of equations ${a}x + ${b}y = ${c} and ${a * k}x + ny = ${c * k + r.int(1, 9)}, n is a constant. For what value of n does the system have no solution?`,
        answer: b * k,
        wrong: [b, a * k, b + k],
        explanation: `The lines must be parallel: n/${b} = ${a * k}/${a}, so n = ${b * k}.`,
      };
    },
  },
  // ---------------- Advanced Math ----------------
  {
    id: "monomial-product",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 7),
        b = r.int(2, 6),
        m = r.int(2, 6),
        n = r.int(2, 6);
      return {
        prompt: `Which expression is equivalent to (${a}x${sup(m)})(${b}x${sup(n)})?`,
        answer: `${a * b}x${sup(m + n)}`,
        wrong: [
          `${a * b}x${sup(m * n)}`,
          `${a + b}x${sup(m + n)}`,
          `${a * b}x${sup(Math.max(m, n))}`,
        ],
        explanation: `Multiply coefficients and add exponents: ${a * b}x${sup(m + n)}.`,
      };
    },
  },
  {
    id: "vertex-minimum",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 6),
        h = r.int(-8, 9),
        k = r.int(-12, 15);
      return {
        prompt: `The function g is defined by g(x) = ${a}(x ${sign(-h)})² ${sign(k)}. What is the minimum value of g(x)?`,
        answer: k,
        wrong: [h, a, -k],
        explanation: `A squared term is never negative, so the minimum is ${k}, at x = ${h}.`,
      };
    },
  },
  {
    id: "radical-solve",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const b = r.int(3, 11),
        a = r.int(-9, 15);
      return {
        prompt: `What is the solution to the equation √(x ${sign(a)}) = ${b}?`,
        answer: b * b - a,
        wrong: [b - a, b * b + a, b * b],
        explanation: `Square both sides: x ${sign(a)} = ${b * b}, so x = ${b * b - a}.`,
      };
    },
  },
  {
    id: "factor-choice",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const p = r.int(1, 9),
        q = r.int(1, 9) + p;
      return {
        prompt: `Which of the following is a factor of x² ${sign(q - p)}x − ${p * q}?`,
        answer: `x ${sign(-p)}`,
        wrong: [`x ${sign(p)}`, `x ${sign(-q)}`, `x ${sign(p * q)}`],
        explanation: `x² ${sign(q - p)}x − ${p * q} = (x ${sign(-p)})(x ${sign(q)}).`,
      };
    },
  },
  {
    id: "growth-model",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const start = 100 * r.int(5, 90),
        pct = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]),
        what = r.pick([
          "the number of members of a library",
          "the population of a town",
          "the number of subscribers to a newsletter",
        ]);
      const rate = (1 + pct / 100).toFixed(2),
        down = (1 - pct / 100).toFixed(2);
      return {
        prompt: `In year 0, ${what} was ${start}. It increases by ${pct}% each year. Which function gives the value t years after year 0?`,
        answer: `f(t) = ${start}(${rate})ᵗ`,
        wrong: [
          `f(t) = ${start}(${down})ᵗ`,
          `f(t) = ${start}(${pct})ᵗ`,
          `f(t) = ${start} + ${pct}t`,
        ],
        explanation: `Each year multiplies the value by 1 + ${pct / 100} = ${rate}.`,
      };
    },
  },
  {
    id: "product-expand",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(1, 9),
        b = a + r.int(1, 6);
      return {
        prompt: `Which expression is equivalent to (x ${sign(a)})(x ${sign(-b)})?`,
        answer: `x² ${sign(a - b)}x − ${a * b}`,
        wrong: [`x² ${sign(a + b)}x − ${a * b}`, `x² ${sign(a - b)}x + ${a * b}`, `x² − ${a * b}`],
        explanation: `FOIL: x² ${sign(-b)}x ${sign(a)}x − ${a * b} = x² ${sign(a - b)}x − ${a * b}.`,
      };
    },
  },
  {
    id: "composition-value",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(1, 12),
        b = r.int(2, 6),
        c = r.int(-4, 9);
      return {
        prompt: `The functions f and g are defined by f(x) = x ${sign(a)} and g(x) = ${b}x². What is the value of g(f(${c}))?`,
        answer: b * (c + a) ** 2,
        wrong: [b * c * c + a, (b * c + a) ** 2, b * (c + a)],
        explanation: `f(${c}) = ${c + a}, and g(${c + a}) = ${b}(${c + a})² = ${b * (c + a) ** 2}.`,
      };
    },
  },
  {
    id: "half-life",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const h = r.pick([2, 3, 4, 5, 6, 8]),
        k = r.int(2, 5),
        start = 2 ** k * r.int(3, 40);
      return {
        prompt: `A sample of a substance has a mass of ${start} grams. Its mass is halved every ${h} hours. What is the mass, in grams, of the sample after ${h * k} hours?`,
        answer: start / 2 ** k,
        wrong: [start / 2 ** (k - 1), start / 2 ** (k + 1), start - start / 2 ** k],
        explanation: `${h * k} hours is ${k} half-lives: ${start}(1/2)${sup(k)} = ${start / 2 ** k}.`,
      };
    },
  },
  {
    id: "difference-squares",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 12),
        x = r.int(1, 15) + a;
      return {
        prompt: `For x ≠ ${a}, the expression (x² − ${a * a})/(x − ${a}) is equivalent to which of the following?`,
        answer: `x + ${a}`,
        wrong: [`x − ${a}`, `x + ${a * a}`, `x² + ${a}`],
        explanation: `x² − ${a * a} = (x − ${a})(x + ${a}), and the factor x − ${a} cancels. For example, x = ${x} gives ${x + a}.`,
      };
    },
  },
  {
    id: "discriminant-count",
    domain: ADV,
    difficulty: "advanced",
    make: (r) => {
      const b = r.int(2, 12),
        c = r.int(1, 40),
        d = b * b - 4 * c;
      const count = d > 0 ? 2 : d === 0 ? 1 : 0;
      return {
        prompt: `How many distinct real solutions does the equation x² ${sign(b)}x ${sign(c)} = 0 have?`,
        answer: String(count),
        wrong: ["0", "1", "2", "3"].filter((s) => s !== String(count)).slice(0, 3),
        explanation: `The discriminant is ${b}² − 4(${c}) = ${d}, so there ${count === 1 ? "is 1 solution" : `are ${count} solutions`}.`,
      };
    },
  },
  {
    id: "exponential-evaluate",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 9),
        b = r.int(2, 5),
        k = r.int(2, 4);
      return {
        prompt: `The function f is defined by f(x) = ${a}(${b})ˣ. What is the value of f(${k})?`,
        answer: a * b ** k,
        wrong: [(a * b) ** k, a * b * k, a + b ** k],
        explanation: `f(${k}) = ${a}(${b})${sup(k)} = ${a}(${b ** k}) = ${a * b ** k}.`,
      };
    },
  },
  {
    id: "square-solve",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const x = r.int(3, 15),
        c = r.int(2, 6);
      return {
        prompt: `What is the positive solution to the equation ${c}x² = ${c * x * x}?`,
        answer: x,
        wrong: [x * x, c * x, x + c],
        explanation: `Divide by ${c}: x² = ${x * x}, so the positive solution is ${x}.`,
      };
    },
  },
  {
    id: "power-of-power",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 6),
        b = r.int(2, 5),
        c = r.int(2, 4);
      return {
        prompt: `Which expression is equivalent to (${c}x${sup(a)})${sup(b)}?`,
        answer: `${c ** b}x${sup(a * b)}`,
        wrong: [`${c * b}x${sup(a * b)}`, `${c ** b}x${sup(a + b)}`, `${c}x${sup(a * b)}`],
        explanation: `Raise each factor to the power ${b}: ${c ** b}x${sup(a * b)}.`,
      };
    },
  },
  {
    id: "factored-zeros",
    domain: ADV,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(1, 12),
        b = r.int(1, 12);
      return {
        prompt: `What is the sum of the solutions to the equation (x − ${a})(x + ${b}) = 0?`,
        answer: a - b,
        wrong: [a + b, b - a, a * b],
        explanation: `The solutions are ${a} and −${b}, so their sum is ${a - b}.`,
      };
    },
  },
  {
    id: "rational-exponent",
    domain: ADV,
    difficulty: "standard",
    make: (r) => {
      const base = r.pick([4, 8, 9, 16, 25, 27, 32, 64, 81]);
      const root =
        base === 8 || base === 27 ? 3 : base === 32 ? 5 : base === 64 ? r.pick([2, 3, 6]) : 2;
      const p = r.int(1, 3);
      const value = Math.round(base ** (1 / root)) ** p;
      return {
        prompt: `What is the value of ${base}^(${p}/${root})?`,
        answer: value,
        wrong: [(base * p) / root, base ** p, value * root],
        explanation: `${base}^(1/${root}) = ${Math.round(base ** (1 / root))}, and raising it to the power ${p} gives ${value}.`,
      };
    },
  },
  // ---------------- Problem-Solving and Data Analysis ----------------
  {
    id: "percent-increase",
    domain: DATA,
    difficulty: "foundation",
    make: (r) => {
      const old = 20 * r.int(2, 30),
        pct = r.pick([5, 10, 15, 20, 25, 30, 40, 50]),
        item = r.pick(["a bicycle", "a concert ticket", "a monthly bus pass", "a textbook"]);
      return {
        prompt: `The price of ${item} increased from $${old} to $${(old * (100 + pct)) / 100}. By what percent did the price increase?`,
        answer: pct,
        wrong: [100 + pct, (old * pct) / 100, pct / 2],
        explanation: `The increase is $${(old * pct) / 100}, and ${(old * pct) / 100}/${old} = ${pct / 100}, or ${pct}%.`,
      };
    },
  },
  {
    id: "unit-rate",
    domain: DATA,
    difficulty: "foundation",
    make: (r) => {
      const g = r.int(2, 8),
        mpg = r.int(22, 45),
        trip = r.int(3, 12);
      return {
        prompt: `A car travels ${g * mpg} miles using ${g} gallons of gasoline. At this rate, how many gallons will the car use to travel ${mpg * trip} miles?`,
        answer: trip,
        wrong: [trip * g, mpg, trip + g],
        explanation: `The car gets ${mpg} miles per gallon, so ${mpg * trip} miles needs ${trip} gallons.`,
      };
    },
  },
  {
    id: "ratio-part",
    domain: DATA,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(2, 7),
        b = r.int(2, 8),
        k = r.int(3, 15),
        what = r.pick([
          ["red", "blue", "marbles in a jar"],
          ["fiction", "nonfiction", "books on a shelf"],
          ["oak", "maple", "trees in a park"],
        ] as const);
      return {
        prompt: `The ratio of ${what[0]} to ${what[1]} ${what[2]} is ${a} to ${b}. If there are ${(a + b) * k} ${what[2]} in all, how many are ${what[0]}?`,
        answer: a * k,
        wrong: [b * k, (a + b) * k - a, a * (a + b)],
        explanation: `${a} of every ${a + b} are ${what[0]}: ${(a + b) * k} × ${a}/${a + b} = ${a * k}.`,
      };
    },
  },
  {
    id: "missing-mean",
    domain: DATA,
    difficulty: "standard",
    make: (r) => {
      const mean = r.int(60, 92),
        vals = [0, 1, 2, 3].map(() => mean + r.int(-12, 12)),
        fifth = 5 * mean - vals.reduce((s, v) => s + v, 0);
      return {
        prompt: `The mean of five test scores is ${mean}. Four of the scores are ${vals.join(", ")}. What is the fifth score?`,
        answer: fifth,
        wrong: [mean, fifth + 5, Math.round(vals.reduce((s, v) => s + v, 0) / 4)],
        explanation: `The total is 5 × ${mean} = ${5 * mean}, so the fifth score is ${fifth}.`,
      };
    },
  },
  {
    id: "sample-estimate",
    domain: DATA,
    difficulty: "standard",
    make: (r) => {
      const n = r.pick([40, 50, 80, 100, 120, 200]),
        k = Math.round(n * r.pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45])),
        total = n * r.int(8, 30);
      return {
        prompt: `In a random sample of ${n} students at a school, ${k} said they bike to school. The school has ${total} students. Based on the sample, about how many students at the school bike to school?`,
        answer: (total * k) / n,
        wrong: [k, total - (total * k) / n, (total * k) / (2 * n)],
        explanation: `${k}/${n} of ${total} is ${(total * k) / n}.`,
      };
    },
  },
  {
    id: "margin-of-error",
    domain: DATA,
    difficulty: "standard",
    make: (r) => {
      const est = r.int(30, 70),
        moe = r.int(2, 6),
        topic = r.pick(["support a new park", "use the library weekly", "prefer online classes"]);
      return {
        prompt: `A survey of a random sample of residents estimated that ${est}% of all residents ${topic}, with a margin of error of ${moe} percentage points. Which statement is the most appropriate conclusion?`,
        answer: `The percent of all residents who ${topic} is plausibly between ${est - moe}% and ${est + moe}%.`,
        wrong: [
          `Exactly ${est}% of all residents ${topic}.`,
          `Between ${est - moe}% and ${est + moe}% of the surveyed residents gave no answer.`,
          `The survey shows that at most ${moe}% of residents ${topic}.`,
        ],
        explanation: `A margin of error gives a plausible range for the population value: ${est} ± ${moe}.`,
      };
    },
  },
  {
    id: "percent-of-percent",
    domain: DATA,
    difficulty: "standard",
    make: (r) => {
      const a = r.pick([10, 20, 25, 40, 50]),
        b = r.pick([10, 20, 30, 40, 50, 60]),
        n = 400 * r.int(1, 10);
      return {
        prompt: `${a}% of the ${n} visitors to a museum attended a guided tour. Of those who attended a tour, ${b}% bought a souvenir. How many visitors attended a tour and bought a souvenir?`,
        answer: (n * a * b) / 10000,
        wrong: [(n * b) / 100, (n * a) / 100, (n * (a + b)) / 100],
        explanation: `${a}% of ${n} is ${(n * a) / 100}, and ${b}% of that is ${(n * a * b) / 10000}.`,
      };
    },
  },
  {
    id: "simple-probability",
    domain: DATA,
    difficulty: "foundation",
    make: (r) => {
      const red = r.int(2, 12),
        green = r.int(2, 12),
        blue = r.int(1, 10),
        total = red + green + blue;
      return {
        prompt: `A bag contains ${red} red, ${green} green, and ${blue} blue tiles. One tile is chosen at random. What is the probability that the tile is not red?`,
        answer: frac(total - red, total),
        wrong: [frac(red, total), frac(green, total), frac(total - red, red)],
        explanation: `${total - red} of the ${total} tiles are not red.`,
      };
    },
  },
  // ---------------- Geometry and Trigonometry ----------------
  {
    id: "cylinder-volume",
    domain: GEO,
    difficulty: "foundation",
    make: (r) => {
      const rad = r.int(2, 9),
        h = r.int(3, 15);
      return {
        prompt: `A right circular cylinder has a radius of ${rad} centimeters and a height of ${h} centimeters. What is the volume of the cylinder, in cubic centimeters?`,
        answer: `${rad * rad * h}π`,
        wrong: [`${2 * rad * h}π`, `${rad * h}π`, `${rad * rad * h}`],
        explanation: `V = πr²h = π(${rad})²(${h}) = ${rad * rad * h}π.`,
      };
    },
  },
  {
    id: "circle-radius",
    domain: GEO,
    difficulty: "foundation",
    make: (r) => {
      const a = r.int(-9, 9),
        b = r.int(-9, 9),
        rad = r.int(2, 12);
      return {
        prompt: `The equation (x ${sign(-a)})² + (y ${sign(-b)})² = ${rad * rad} defines a circle in the xy-plane. What is the radius of the circle?`,
        answer: rad,
        wrong: [rad * rad, 2 * rad, Math.abs(a) + rad],
        explanation: `The right side is r², so r = √${rad * rad} = ${rad}.`,
      };
    },
  },
  {
    id: "isosceles-right",
    domain: GEO,
    difficulty: "standard",
    make: (r) => {
      const leg = r.int(3, 20);
      return {
        prompt: `An isosceles right triangle has legs of length ${leg}. What is the length of its hypotenuse?`,
        answer: `${leg}√2`,
        wrong: [`${2 * leg}`, `${leg}√3`, `${leg * leg}`],
        explanation: `In a 45°-45°-90° triangle the hypotenuse is leg × √2 = ${leg}√2.`,
      };
    },
  },
  {
    id: "regular-polygon-angle",
    domain: GEO,
    difficulty: "standard",
    make: (r) => {
      const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
      return {
        prompt: `What is the measure, in degrees, of each interior angle of a regular polygon with ${n} sides?`,
        answer: (180 * (n - 2)) / n,
        wrong: [360 / n, 180 * (n - 2), 180],
        explanation: `The angles sum to 180(${n} − 2) = ${180 * (n - 2)}, so each is ${(180 * (n - 2)) / n}.`,
      };
    },
  },
  {
    id: "similar-side",
    domain: GEO,
    difficulty: "foundation",
    make: (r) => {
      const k = r.int(2, 5),
        a = r.int(3, 12),
        c = r.int(4, 15);
      return {
        prompt: `Triangle PQR is similar to triangle STU, with P, Q, and R corresponding to S, T, and U. If PQ = ${a}, ST = ${a * k}, and QR = ${c}, what is TU?`,
        answer: c * k,
        wrong: [c + a * k - a, a * k, c],
        explanation: `The scale factor is ${k}, so TU = ${k} × ${c} = ${c * k}.`,
      };
    },
  },
  {
    id: "complement-sine",
    domain: GEO,
    difficulty: "standard",
    make: (r) => {
      const [p, q, h] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
        [20, 21, 29],
      ] as const);
      return {
        prompt: `In right triangle ABC, angle C is a right angle and cos A = ${p}/${h}. What is the value of sin B?`,
        answer: `${p}/${h}`,
        wrong: [`${q}/${h}`, `${h}/${p}`, `${p}/${q}`],
        explanation: `For complementary angles, sin B = cos A = ${p}/${h}.`,
      };
    },
  },
  {
    id: "triangle-area-context",
    domain: GEO,
    difficulty: "foundation",
    make: (r) => {
      const b = 2 * r.int(3, 20),
        h = r.int(4, 25);
      return {
        prompt: `A triangular garden bed has a base of ${b} feet and a height of ${h} feet. What is the area of the garden bed, in square feet?`,
        answer: (b * h) / 2,
        wrong: [b * h, b + h, (b * h) / 4],
        explanation: `Area = (1/2)(${b})(${h}) = ${(b * h) / 2}.`,
      };
    },
  },
  {
    id: "sphere-volume",
    domain: GEO,
    difficulty: "standard",
    make: (r) => {
      const rad = 3 * r.int(1, 5);
      return {
        prompt: `A sphere has a radius of ${rad} inches. What is the volume of the sphere, in cubic inches?`,
        answer: `${(4 * rad ** 3) / 3}π`,
        wrong: [`${4 * rad * rad}π`, `${rad ** 3}π`, `${(4 * rad ** 2) / 3}π`],
        explanation: `V = (4/3)πr³ = (4/3)π(${rad})³ = ${(4 * rad ** 3) / 3}π.`,
      };
    },
  },
  {
    id: "supplementary-x",
    domain: GEO,
    difficulty: "foundation",
    make: (r) => {
      const x = r.int(10, 25),
        a = r.int(2, 4),
        b = r.int(2, 5),
        c = r.int(1, 20);
      const d = 180 - (a + b) * x - c;
      return {
        prompt: `Two angles are supplementary. Their measures are (${a}x + ${c})° and (${b}x ${sign(d)})°. What is the value of x?`,
        answer: x,
        wrong: [x + 5, Math.round((90 - c) / (a + b)), 180 - a * x],
        explanation: `(${a}x + ${c}) + (${b}x ${sign(d)}) = 180, so ${a + b}x = ${(a + b) * x} and x = ${x}.`,
      };
    },
  },
];
