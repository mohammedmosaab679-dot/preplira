import type { ShapeFamily } from "./sat-style-math-families";

/** Original multi-step families for realism v8, mostly Algebra, where v7's pool was smallest. */
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const plus = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const neg = (n: number) => (n < 0 ? `−${-n}` : `${n}`);

export const V8_MATH: ShapeFamily[] = [
  {
    id: "v8-tanks-ratio",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const p = r.int(2, 7);
      const q = r.int(2, 6);
      const t = r.int(6, 15);
      const a = t * (p + 2 * q);
      return {
        prompt: `Tank A contains ${a} liters of water and drains at a constant rate of ${p} liters per minute. Tank B is empty and begins to fill at a constant rate of ${q} liters per minute at the same moment. How many liters of water are in tank A when it holds exactly twice as much as tank B?`,
        answer: 2 * q * t,
        wrong: [q * t, p * t, t],
        explanation: `After t minutes, ${a} − ${p}t = 2(${q}t), so t = ${t}. Tank A then holds ${a} − ${p}(${t}) = ${2 * q * t} liters.`,
      };
    },
  },
  {
    id: "v8-ticket-relation",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const x = r.int(8, 25);
      const e = r.int(3, 9);
      const adult = r.int(9, 15);
      const student = r.int(4, 8);
      const cost = adult * x + student * (2 * x + e);
      return {
        prompt: `A theater sold student tickets for $${student} each and adult tickets for $${adult} each. The number of student tickets sold was ${e} more than twice the number of adult tickets sold, and the tickets brought in $${cost} altogether. How many student tickets were sold?`,
        answer: 2 * x + e,
        wrong: [x, 2 * x, x + e],
        explanation: `With x adult tickets, ${adult}x + ${student}(2x + ${e}) = ${cost}, so x = ${x} and there were 2(${x}) + ${e} = ${2 * x + e} student tickets.`,
      };
    },
  },
  {
    id: "v8-intercept-triangle",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const s = r.int(1, 5);
      const q = r.int(2, 7);
      const k = q + s;
      return {
        prompt: `In the xy-plane, a line passes through the point (${2 * s}, ${q}). Its x-intercept is (2k, 0) and its y-intercept is (0, k), where k is a positive constant. What is the area of the triangle enclosed by the line and the two axes?`,
        answer: k * k,
        wrong: [2 * k * k, k, 2 * k],
        explanation: `The line is y = −x/2 + k. Substituting the point gives k = ${k}, so the legs are ${2 * k} and ${k} and the area is ${k * k}.`,
      };
    },
  },
  {
    id: "v8-tolerance-product",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const w = r.int(3, 9);
      const m = r.int(20, 45);
      return {
        prompt: `A machine accepts parts whose lengths, in millimeters, are at least ${m - w} and at most ${m + w}. The inequality |x − a| ≤ b, where a and b are constants, represents all accepted lengths x. What is the value of ab?`,
        answer: m * w,
        wrong: [m + w, m * 2 * w, (m - w) * w],
        explanation: `The midpoint is a = ${m} and the greatest distance from it is b = ${w}, so ab = ${m * w}.`,
      };
    },
  },
  {
    id: "v8-compound-count",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const p = r.int(3, 7);
      const q = r.int(2, 9);
      const l = r.int(-4, 2);
      const n = r.int(5, 10);
      const u = l + n - 1;
      const low = p * l + q - 1;
      const high = p * u + q + r.int(0, p - 1);
      return {
        prompt: `How many integers x satisfy ${neg(low)} < ${p}x + ${q} ≤ ${neg(high)}?`,
        answer: n,
        wrong: [n - 1, n + 1, n + 2],
        explanation: `Subtracting ${q} and dividing by ${p} shows that the integers run from ${neg(l)} through ${neg(u)}, which is ${n} integers.`,
      };
    },
  },
  {
    id: "v8-swapped-coefficients",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(3, 8);
      const b = a - r.int(1, 2);
      const x = r.int(5, 11);
      const y = r.int(1, 4);
      return {
        prompt: `The solution to the system of equations ${a}x + ${b}y = ${a * x + b * y} and ${b}x + ${a}y = ${b * x + a * y} is (x, y). What is the value of x² − y²?`,
        answer: x * x - y * y,
        wrong: [x + y, x - y, x * x + y * y],
        explanation: `Adding the equations gives ${a + b}(x + y) = ${(a + b) * (x + y)}, so x + y = ${x + y}. Subtracting gives x − y = ${x - y}. The product is ${x * x - y * y}.`,
      };
    },
  },
  {
    id: "v8-commission-line",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const rate = r.int(3, 8);
      const base = 10 * r.int(25, 45);
      const limit = 1000 * r.int(1, 2);
      const s1 = limit + 100 * r.int(5, 12);
      const gap = 100 * r.int(4, 9);
      const s2 = s1 + gap;
      const target = s2 + 100 * r.int(5, 15);
      const pay = (s: number) => base + (rate * (s - limit)) / 100;
      return {
        prompt: `An employee earns a fixed weekly amount plus a constant percentage of any weekly sales above $${limit}. In a week with sales of $${s1} the employee earned $${pay(s1)}, and in a week with sales of $${s2} the employee earned $${pay(s2)}. What weekly sales, in dollars, would result in earnings of $${pay(target)}?`,
        answer: target,
        wrong: [target - limit, target + 100, target - 200],
        explanation: `The percentage is (${pay(s2)} − ${pay(s1)})/(${s2} − ${s1}) = ${rate}%. The additional $${pay(target) - pay(s2)} requires $${target - s2} more in sales, for a total of $${target}.`,
      };
    },
  },
  {
    id: "v8-difference-function",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const s = r.int(2, 7);
      const gap = r.int(2, 4);
      const p = r.int(1, 4);
      const q = r.int(3, 15);
      const m = p + r.int(6, 12);
      return {
        prompt: `For the linear function h, h(a + ${gap}) − h(a) = ${s * gap} for every value of a, and h(${p}) = ${q}. What is the value of h(${m})?`,
        answer: q + s * (m - p),
        wrong: [q + s * gap * (m - p), q + s * m, s * m],
        explanation: `The slope is ${s * gap}/${gap} = ${s}, so h(${m}) = ${q} + ${s}(${m} − ${p}) = ${q + s * (m - p)}.`,
      };
    },
  },
  {
    id: "v8-catch-up",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const d = r.int(3, 6);
      const k = r.int(2, 4);
      const h = r.int(1, 3);
      const u = d * k;
      const v = u + d;
      const start = r.pick(["a cyclist", "a delivery rider", "a runner on a relay bike"]);
      return {
        prompt: `On a straight trail, ${start} travels at a constant speed of ${u} kilometers per hour. A second rider leaves the same point ${h === 1 ? "1 hour" : `${h} hours`} later, traveling in the same direction at a constant speed of ${v} kilometers per hour. How many kilometers from the starting point does the second rider catch up?`,
        answer: v * k * h,
        wrong: [u * k * h, k * h, v * h],
        explanation: `The second rider gains ${d} kilometers each hour on a lead of ${u * h}, catching up after ${k * h} hours at ${v}(${k * h}) = ${v * k * h} kilometers.`,
      };
    },
  },
  {
    id: "v8-both-sides",
    domain: 0,
    difficulty: "foundation",
    make: (r) => {
      const c = r.int(2, 5);
      const a = c + r.int(2, 5);
      const x = r.int(3, 12);
      const b = r.int(2, 15);
      const d = (a - c) * x - b;
      return {
        prompt: `What value of x is the solution to the equation ${a}x − ${b} = ${c}x ${plus(d)}?`,
        answer: x,
        wrong: [x + 1, x - 2, x + 3],
        explanation: `Subtracting ${c}x and adding ${b} gives ${a - c}x = ${d + b}, so x = ${x}.`,
      };
    },
  },
  {
    id: "v8-monthly-charge",
    domain: 0,
    difficulty: "foundation",
    make: (r) => {
      const n = r.int(5, 12);
      const m = r.int(14, 35);
      const j = 5 * r.int(5, 14);
      return {
        prompt: `A music studio charges a one-time registration fee of $${j} and the same amount each month for lessons. A student paid $${j + n * m} in total for registration and ${n} months of lessons. What is the monthly charge for lessons, in dollars?`,
        answer: m,
        wrong: [m + 5, m - 3, m + 2],
        explanation: `(${j + n * m} − ${j})/${n} = ${m}.`,
      };
    },
  },
  {
    id: "v8-intercepts-minimum",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(1, 3);
      const half = r.int(2, 5);
      const s = -r.int(1, 2 * half - 1);
      const t = s + 2 * half;
      const k = a;
      return {
        prompt: `The graph of y = f(x), where f is a quadratic function, has x-intercepts (${neg(s)}, 0) and (${neg(t)}, 0) and y-intercept (0, ${neg(k * s * t)}). What is the minimum value of f(x)?`,
        answer: -k * half * half,
        wrong: [k * s * t, -half * half * (k + 1), -2 * k * half],
        explanation: `f(x) = ${k === 1 ? "" : k}(x ${plus(-s)})(x ${plus(-t)}). The vertex is ${half} units from each intercept, so the minimum is −${k}(${half})² = ${neg(-k * half * half)}.`,
      };
    },
  },
  {
    id: "v8-exponent-system",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const x = r.int(2, 7);
      const y = r.int(1, 6);
      return {
        prompt: `If (2^x)(2^y) = 2^${x + y} and 4^x/2^y = ${2 * x - y < 0 ? `1/2^${y - 2 * x}` : `2^${2 * x - y}`}, what is the value of xy?`,
        answer: x * y,
        wrong: [x + y, x * y + x, 2 * x - y],
        explanation: `The exponents give x + y = ${x + y} and 2x − y = ${neg(2 * x - y)}. Adding gives 3x = ${3 * x}, so x = ${x}, y = ${y} and xy = ${x * y}.`,
      };
    },
  },
  {
    id: "v8-no-real-least",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5);
      const b = r.int(2, 6);
      return {
        prompt: `The equation ${a}x² − ${2 * a * b}x + c = 0, where c is an integer constant, has no real solutions. What is the least possible value of c?`,
        answer: a * b * b + 1,
        wrong: [a * b * b, a * b * b - 1, b * b + 1],
        explanation: `The discriminant ${4 * a * a * b * b} − ${4 * a}c must be negative, so c > ${a * b * b}. The least integer is ${a * b * b + 1}.`,
      };
    },
  },
  {
    id: "v8-percent-chain",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const n = 200 * r.int(1, 4);
      const up = r.pick([20, 25, 50]);
      const down = r.pick([10, 30, 40]);
      const final = (n * (100 + up) * (100 - down)) / 10000;
      return {
        prompt: `The price of a camera was increased by ${up}%, and the increased price was later reduced by ${down}%. After both changes, the price was $${final}. What was the price, in dollars, before the two changes?`,
        answer: n,
        wrong: [(n * (100 + up)) / 100, final, Math.round((final * 100) / (100 + up - down))],
        explanation: `Dividing by both factors, ${final}/(${(100 + up) / 100} × ${(100 - down) / 100}) = ${n}.`,
      };
    },
  },
  {
    id: "v8-plausible-greatest",
    domain: 2,
    difficulty: "standard",
    make: (r) => {
      const population = 1000 * r.int(4, 12);
      const p = r.int(31, 58);
      const m = r.int(2, 5);
      return {
        prompt: `In a random sample of a city's ${population} library members, ${p}% said they had borrowed a digital book this year, with a margin of error of ${m} percentage points. Based on the sample, what is the greatest plausible number of members who had borrowed a digital book this year?`,
        answer: (population * (p + m)) / 100,
        wrong: [
          (population * p) / 100,
          (population * (p - m)) / 100,
          (population * (p + 2 * m)) / 100,
        ],
        explanation: `The greatest plausible percentage is ${p + m}%, and ${p + m}% of ${population} is ${(population * (p + m)) / 100}.`,
      };
    },
  },
  {
    id: "v8-missing-group-mean",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const n = r.int(4, 12);
      const a = r.int(50, 70);
      const d = r.int(2, 8);
      return {
        prompt: `A class of ${3 * n} students took a test. The mean score of ${2 * n} of the students was ${a}, and the mean score of the entire class was ${a + d}. What was the mean score of the remaining ${n} students?`,
        answer: a + 3 * d,
        wrong: [a + 2 * d, a + d, a + 4 * d],
        explanation: `The class total is ${3 * n * (a + d)} and the first group's total is ${2 * n * a}. The difference divided by ${n} is ${a + 3 * d}.`,
      };
    },
  },
  {
    id: "v8-fill-time",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const w = 3 * r.int(1, 3);
      const l = r.int(5, 12);
      const d = r.int(2, 3);
      const t = (w * l * d) / 3;
      return {
        prompt: `An empty rectangular pool is ${w} meters wide, ${l} meters long and ${d} meters deep. A pump delivers water at a constant rate of 50 liters per second. How many minutes does it take to fill the pool? (1 cubic meter = 1,000 liters)`,
        answer: t,
        wrong: [60 * t, w * l * d, 20 * w * l * d],
        explanation: `The pool holds ${w * l * d * 1000} liters and the pump delivers 3,000 liters per minute, so it takes ${t} minutes.`,
      };
    },
  },
  {
    id: "v8-overlap-probability",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const c = r.int(3, 9);
      const a = c + r.int(8, 20);
      const b = c + r.int(5, 18);
      const total = a + b - c;
      const text = (x: number, y: number) => {
        const h = gcd(x, y);
        return `${x / h}/${y / h}`;
      };
      return {
        prompt: `At a school, ${a} students are in the band, ${b} students are in the chorus, and ${c} of these students are in both groups. If one student is selected at random from those in at least one of the groups, what is the probability that the student is in both groups?`,
        answer: text(c, total),
        wrong: [
          ...new Set([
            text(c, a + b),
            text(c, a),
            text(c, total - c),
            text(c, b),
            text(c + 1, total),
          ]),
        ].filter((option) => option !== text(c, total)),
        explanation: `The number of different students is ${a} + ${b} − ${c} = ${total}, so the probability is ${text(c, total)}.`,
      };
    },
  },
  {
    id: "v8-area-to-perimeter",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const [p, q] = r.pick([
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5],
      ] as const);
      const k = r.int(7, 15);
      const m = r.int(2, 4);
      return {
        prompt: `Two triangles are similar. The smaller has an area of ${m * p * p} square centimeters and the larger has an area of ${m * q * q} square centimeters. The perimeter of the smaller triangle is ${p * k} centimeters. What is the perimeter, in centimeters, of the larger triangle?`,
        answer: q * k,
        wrong: [p * k + (q - p) * m, (q + 1) * k, q * k + p],
        explanation: `The areas have ratio ${p * p}:${q * q}, so the lengths have ratio ${p}:${q}. The larger perimeter is ${p * k} × ${q}/${p} = ${q * k}.`,
      };
    },
  },
  {
    id: "v8-recast-cones",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const radius = 2 * r.int(2, 6);
      const height = r.int(2, 6);
      const k = r.int(1, 4);
      return {
        prompt: `A solid metal cylinder with a radius of ${radius} centimeters and a height of ${height * k} centimeters is melted, and all of the metal is used to make identical solid cones, each with a radius of ${radius / 2} centimeters and a height of ${height} centimeters. How many cones are made?`,
        answer: 12 * k,
        wrong: [4 * k, 3 * k, 6 * k],
        explanation: `The cylinder's volume is π(${radius})²(${height * k}) and each cone's is π(${radius / 2})²(${height})/3. The quotient is 4 × 3 × ${k} = ${12 * k}.`,
      };
    },
  },
];
