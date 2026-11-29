import { HARD_ENGLISH_BATCH } from "./hard-english";

import { STUDENT_NOTES_BANK, VARIED_STUDENT_NOTES } from "./student-notes-bank";
import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";

/**
 * Original, seeded questions for Practice Tests 301+ and Adaptive Tests 101+.
 * Each form gets its own numbers, contexts and answer order. A Math family uses a
 * different question style on consecutive forms, and never repeats inside a form.
 */
export const dynamicFormNumber = (seed: number) => Math.floor(Math.abs(seed) / 104729);

type Random = {
  int: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
};
type Built = Pick<ExamQuestion, "prompt" | "choices" | "answer" | "explanation" | "input"> & {
  passage?: string;
  figure?: ExamFigure;
};
type Family = { id: string; skill: string; make: (r: Random, style: 0 | 1) => Built };
type Tier = "easy" | "medium" | "hard";

function random(seed: number): Random {
  let state = seed >>> 0 || 1;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state ^ (state >>> 15)) >>> 0;
  };
  for (let i = 0; i < 4; i++) next();
  return {
    int: (min, max) => min + (next() % (max - min + 1)),
    pick: (items) => items[next() % items.length]!,
  };
}
const mix = (...parts: number[]) =>
  parts.reduce((hash, part) => (Math.imul(hash ^ part, 16777619) + 2166136261) >>> 0, 2166136261);

function choice(
  r: Random,
  prompt: string,
  right: number | string,
  wrong: (number | string)[],
  why: string,
): Built {
  const options = [String(right)];
  for (const item of wrong) {
    let text = String(item);
    let bump = 1;
    while (options.includes(text)) {
      text = typeof item === "number" ? String(item + bump++) : `${item}${" ".repeat(bump++)}`;
    }
    options.push(text);
  }
  let filler = typeof right === "number" ? right + 2 : 0;
  while (options.length < 4) {
    if (!options.includes(String(filler))) options.push(String(filler));
    filler += 3;
  }
  const choices = options.slice(0, 4);
  for (let i = 3; i > 0; i--) {
    const j = r.int(0, i);
    [choices[i], choices[j]] = [choices[j]!, choices[i]!];
  }
  return {
    prompt,
    choices,
    answer: String(choices.indexOf(String(right))),
    explanation: why,
    input: "choice",
  };
}
const grid = (prompt: string, right: number | string, why: string): Built => ({
  prompt,
  choices: [],
  answer: String(right),
  explanation: why,
  input: "number",
});
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fraction = (a: number, b: number) => {
  const d = gcd(a, b) * (b < 0 ? -1 : 1);
  return b / d === 1 ? String(a / d) : `${a / d}/${b / d}`;
};
const signed = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);

const ALG = "Algebra";
const ADV = "Advanced Math";
const DATA = "Problem-Solving and Data Analysis";
const GEO = "Geometry and Trigonometry";
const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [12, 35, 37],
] as const;

const TRAVELERS = ["train", "ferry", "cyclist", "delivery van", "tour bus", "research boat"];
const TRIANGLES = ["ABC", "DEF", "JKL", "PQR", "RST", "UVW"];
const CIRCLES = ["O", "P", "Q", "R", "S", "T"];
const FUNCTIONS = ["g", "h", "p", "q", "v"];
const SQUARES = ["ABCD", "EFGH", "JKLM", "PQRS", "WXYZ"];
const CONTAINERS = ["water tank", "storage drum", "grain silo", "metal can", "rain barrel"];
const PRODUCTS = ["bicycle", "laptop", "camera", "desk", "guitar"];
const PLACES = ["towns", "lakes", "trailheads", "stations", "farms"];
const RIDERS = ["driver", "cyclist", "courier", "bus"];
const SHARES = [
  [20, 30, 50],
  [10, 30, 60],
  [25, 35, 40],
  [15, 45, 40],
  [30, 40, 30],
  [20, 45, 35],
] as const;
const VARIABLES = ["x", "n", "t", "u", "w", "z", "m", "h"];

/** Renames the unknown so the same algebra does not read identically on another form. */
function renameUnknown(built: Built, form: number, slot: number): Built {
  const unknown = /(?:(?<![A-Za-z])x(?=y(?![A-Za-z])|(?![A-Za-z-]))|(?<=\bk)x\b)/g;
  const text = [built.prompt, built.explanation, ...built.choices].join(" ");
  if (!text.match(unknown) || /(?<![A-Za-z])x-/.test(text)) return built;
  const free = VARIABLES.filter(
    (letter) => letter === "x" || !new RegExp(`(?<![A-Za-z])${letter}(?![A-Za-z])`).test(text),
  );
  const letter = free[mix(form, slot, 13) % free.length]!;
  const rename = (value: string) => value.replace(unknown, letter);
  return {
    ...built,
    prompt: rename(built.prompt),
    explanation: rename(built.explanation),
    choices: built.choices.map(rename),
  };
}

const MATH: Record<Tier, Family[]> = {
  easy: [
    {
      id: "solve-linear",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          x = r.int(2, 14),
          b = r.int(3, 30),
          c = a * x + b;
        return s
          ? grid(
              `If ${a}x + ${b} = ${c}, what is the value of ${a}x?`,
              a * x,
              `Subtract ${b} from both sides: ${a}x = ${a * x}.`,
            )
          : choice(
              r,
              `What value of x satisfies ${a}x + ${b} = ${c}?`,
              x,
              [x + 1, a * x, c - a],
              `${a}x = ${c - b}, so x = ${x}.`,
            );
      },
    },
    {
      id: "percent",
      skill: DATA,
      make: (r, s) => {
        const n = 20 * r.int(3, 30),
          p = 5 * r.int(2, 15),
          part = (n * p) / 100;
        return s
          ? grid(
              `A jacket priced at $${n} is discounted by ${p}%. What is the sale price, in dollars?`,
              n - part,
              `The discount is $${part}, so the price is ${n} − ${part} = ${n - part}.`,
            )
          : choice(
              r,
              `What is ${p}% of ${n}?`,
              part,
              [part + p, n - part, part * 2],
              `${p}/100 × ${n} = ${part}.`,
            );
      },
    },
    {
      id: "slope",
      skill: ALG,
      make: (r, s) => {
        const m = r.int(2, 7),
          x = r.int(1, 6),
          run = r.int(1, 5),
          b = r.int(-8, 9),
          y = m * x + b;
        return s
          ? grid(
              `A line has slope ${m} and passes through (${x}, ${y}). What is its y-intercept?`,
              b,
              `b = ${y} − ${m}(${x}) = ${b}.`,
            )
          : choice(
              r,
              `What is the slope of the line through (${x}, ${y}) and (${x + run}, ${y + m * run})?`,
              m,
              [run, m + run, -m],
              `Rise ${m * run} over run ${run} equals ${m}.`,
            );
      },
    },
    {
      id: "mean",
      skill: DATA,
      make: (r, s) => {
        const a = r.int(4, 20),
          b = r.int(4, 20),
          c = r.int(4, 20),
          mean = r.int(10, 24),
          d = 4 * mean - a - b - c;
        return s
          ? grid(
              `Three scores are ${a}, ${b}, and ${c}. What fourth score makes the mean of all four ${mean}?`,
              d,
              `The total must be ${4 * mean}, so the score is ${4 * mean} − ${a + b + c} = ${d}.`,
            )
          : choice(
              r,
              `What is the mean of ${a}, ${b}, ${c}, and ${d}?`,
              mean,
              [mean + 2, mean - 3, Math.max(a, b, c)],
              `The sum is ${4 * mean}; divide by 4.`,
            );
      },
    },
    {
      id: "rectangle",
      skill: GEO,
      make: (r, s) => {
        const l = r.int(13, 40),
          w = r.int(2, 12);
        return s
          ? grid(
              `A rectangle has perimeter ${2 * (l + w)} and length ${l}. What is its width?`,
              w,
              `${l + w} − ${l} = ${w}.`,
            )
          : choice(
              r,
              `A rectangle has length ${l} and width ${w}. What is its area?`,
              l * w,
              [2 * (l + w), l + w, l * w + w],
              `Area = ${l} × ${w}.`,
            );
      },
    },
    {
      id: "ratio",
      skill: DATA,
      make: (r, s) => {
        const a = r.int(2, 5),
          b = a + r.int(1, 5),
          k = r.int(3, 12),
          total = k * (a + b);
        const intro = `Paint is mixed in a ${a}:${b} ratio of white to blue, making ${total} liters.`;
        return s
          ? grid(
              `${intro} How many more liters of blue than white are used?`,
              k * (b - a),
              `One part is ${k} liters, so the gap is ${b - a} × ${k}.`,
            )
          : choice(
              r,
              `${intro} How many liters are blue?`,
              k * b,
              [k * a, total - a, k + b],
              `One part is ${total} ÷ ${a + b} = ${k}; ${b} × ${k} = ${k * b}.`,
            );
      },
    },
    {
      id: "evaluate",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 6),
          b = r.int(1, 15),
          k = r.int(2, 6);
        return s
          ? grid(
              `For f(x) = ${a}x² + ${b}, what is f(${k}) − f(0)?`,
              a * k * k,
              `The ${b} cancels, leaving ${a}(${k})².`,
            )
          : choice(
              r,
              `For f(x) = ${a}x² + ${b}, what is f(${k})?`,
              a * k * k + b,
              [a * k + b, (a * k) ** 2 + b, a * k * k],
              `${a}(${k * k}) + ${b}.`,
            );
      },
    },
    {
      id: "linear-model",
      skill: ALG,
      make: (r, s) => {
        const f = 5 * r.int(2, 12),
          rate = r.int(6, 24),
          h = r.int(2, 12),
          cost = f + rate * h;
        const intro = `A studio charges a $${f} booking fee plus $${rate} per hour.`;
        return s
          ? grid(
              `${intro} A session costs $${cost}. How many hours is it?`,
              h,
              `(${cost} − ${f}) ÷ ${rate} = ${h}.`,
            )
          : choice(
              r,
              `${intro} What is the cost of ${h} hours, in dollars?`,
              cost,
              [(f + rate) * h, rate * h, cost + rate],
              `${f} + ${rate}(${h}) = ${cost}.`,
            );
      },
    },
  ],
  medium: [
    {
      id: "system-sum",
      skill: ALG,
      make: (r, s) => {
        const x = r.int(12, 40),
          y = r.int(1, 11),
          sum = x + y,
          gap = x - y;
        const sys = `x + y = ${sum} and x − y = ${gap}`;
        return s
          ? grid(
              `If ${sys}, what is the value of xy?`,
              x * y,
              `Adding gives x = ${x}, so y = ${y} and xy = ${x * y}.`,
            )
          : choice(
              r,
              `If ${sys}, what is x?`,
              x,
              [y, sum, gap],
              `Add the equations: 2x = ${2 * x}.`,
            );
      },
    },
    {
      id: "root-sum",
      skill: ADV,
      make: (r, s) => {
        const p = r.int(1, 15),
          q = p + r.int(1, 15),
          eq = `x² − ${p + q}x + ${p * q} = 0`;
        return s
          ? grid(
              `What is the product of the solutions to ${eq}?`,
              p * q,
              `The solutions are ${p} and ${q}.`,
            )
          : choice(
              r,
              `What is the greatest solution to ${eq}?`,
              q,
              [p, p + q, p * q],
              `It factors as (x − ${p})(x − ${q}).`,
            );
      },
    },
    {
      id: "doubling",
      skill: ADV,
      make: (r, s) => {
        const p = 25 * r.int(2, 20),
          k = r.int(2, 12),
          n = r.int(2, 4);
        const model = `A culture is modeled by N(t) = ${p}(2)^(t/${k}), where t is in hours.`;
        return s
          ? grid(
              `${model} After how many hours will N be ${p * 2 ** n}?`,
              n * k,
              `2^(t/${k}) = ${2 ** n}, so t/${k} = ${n}.`,
            )
          : choice(
              r,
              `${model} What is N(${n * k})?`,
              p * 2 ** n,
              [p * 2 * n, p * n, p * 2 ** (n + 1)],
              `The exponent is ${n}.`,
            );
      },
    },
    {
      id: "two-step-percent",
      skill: DATA,
      make: (r, s) => {
        const start = 200 * r.int(1, 20),
          up = r.pick([10, 20, 25, 50]),
          down = r.pick([10, 20, 50]),
          end = (start * (100 + up) * (100 - down)) / 10000;
        const intro = `The $${start} price of a ${r.pick(PRODUCTS)} rises ${up}%, and the new price then falls ${down}%.`;
        return s
          ? grid(
              `${intro} What is the final price as a percent of the original?`,
              (end / start) * 100,
              `$${end} ÷ $${start} = ${(end / start) * 100}%.`,
            )
          : choice(
              r,
              `${intro} What is the final price, in dollars?`,
              end,
              [start + (start * (up - down)) / 100, start + (start * up) / 100, end + 10],
              `${start} × ${1 + up / 100} × ${1 - down / 100} = ${end}.`,
            );
      },
    },
    {
      id: "circle-equation",
      skill: GEO,
      make: (r, s) => {
        const h = r.int(1, 12),
          k = r.int(1, 12),
          c = r.int(2, 15),
          eq = `(x − ${h})² + (y + ${k})² = ${c * c}`;
        return s
          ? grid(
              `The circle ${eq} has center (a, b). What is a + b?`,
              h - k,
              `The center is (${h}, ${-k}).`,
            )
          : choice(
              r,
              `What is the diameter of the circle ${eq}?`,
              2 * c,
              [c, c * c, 4 * c],
              `r = ${c}, so d = ${2 * c}.`,
            );
      },
    },
    {
      id: "right-triangle",
      skill: GEO,
      make: (r, s) => {
        const [a, b, c] = r.pick(triples),
          k = r.int(1, 10);
        return s
          ? choice(
              r,
              `Right triangle ${r.pick(TRIANGLES)} has legs ${a * k} and ${b * k}. What is the sine of the angle opposite the leg ${a * k}?`,
              `${a}/${c}`,
              [`${b}/${c}`, `${a}/${b}`, `${c}/${a}`],
              `Opposite over hypotenuse is ${a}/${c}.`,
            )
          : grid(
              `Right triangle ${r.pick(TRIANGLES)} has legs ${a * k} and ${b * k}. What is the length of its hypotenuse?`,
              c * k,
              `√(${(a * k) ** 2} + ${(b * k) ** 2}) = ${c * k}.`,
            );
      },
    },
    {
      id: "line-slopes",
      skill: ALG,
      make: (r, s) => {
        const b = r.int(2, 9),
          m = r.int(2, 6),
          a = b * m,
          c = r.int(5, 60);
        return s
          ? grid(
              `What is the slope of a line perpendicular to ${a}x + ${b}y = ${c}?`,
              fraction(1, m),
              `The line's slope is −${m}; the negative reciprocal is 1/${m}.`,
            )
          : choice(
              r,
              `What is the slope of a line parallel to ${a}x + ${b}y = ${c}?`,
              -m,
              [m, -a, b],
              `y = −${m}x + ${fraction(c, b)}.`,
            );
      },
    },
    {
      id: "system-count",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(2, 9),
          c = r.int(3, 15),
          m = r.int(2, 5);
        return s
          ? grid(
              `The system ${a}x + ${b}y = ${c} and ${a * m}x + ${b * m}y = d has infinitely many solutions. What is d?`,
              c * m,
              `The second equation must be ${m} times the first.`,
            )
          : choice(
              r,
              `The system ${a}x + ${b}y = ${c} and ${a * m}x + ky = ${c * m + 1} has no solution. What is k?`,
              b * m,
              [b + m, a * m, c * m],
              `Parallel lines need k = ${m} × ${b}.`,
            );
      },
    },
    {
      id: "two-way",
      skill: DATA,
      make: (r, s) => {
        const yes = r.int(12, 48),
          no = r.int(12, 48),
          other = r.int(10, 40),
          n = yes + no;
        const intro = `In a survey, ${yes} juniors said yes, ${no} juniors said no, and ${other} seniors responded.`;
        return s
          ? grid(
              `${intro} If the same yes rate holds for ${n * 2} juniors, how many yes responses are expected?`,
              yes * 2,
              `The yes rate is ${yes}/${n}; ${n * 2} × ${yes}/${n} = ${yes * 2}.`,
            )
          : choice(
              r,
              `${intro} What is the probability a randomly chosen junior said yes?`,
              fraction(yes, n),
              [fraction(no, n), fraction(yes, n + other), fraction(n, n + other)],
              `${yes} of ${n} juniors said yes.`,
            );
      },
    },
    {
      id: "median-range",
      skill: DATA,
      make: (r, s) => {
        const low = r.int(2, 10),
          steps = [r.int(1, 5), r.int(1, 5), r.int(1, 5), r.int(1, 5)];
        const sorted = steps.reduce((list, step) => [...list, list.at(-1)! + step], [low]);
        const shown = [sorted[2]!, sorted[0]!, sorted[4]!, sorted[1]!, sorted[3]!].join(", ");
        return s
          ? grid(`What is the range of ${shown}?`, sorted[4]! - low, `${sorted[4]} − ${low}.`)
          : choice(
              r,
              `What is the median of ${shown}?`,
              sorted[2]!,
              [sorted[1]! - 1, sorted[4]!, low],
              `Sorted, the middle value is ${sorted[2]}.`,
            );
      },
    },
    {
      id: "sector",
      skill: GEO,
      make: (r, s) => {
        const angle = r.pick([30, 60, 90, 120, 150, 180]),
          rad = 6 * r.int(1, 15);
        const base = `Circle ${r.pick(CIRCLES)} has radius ${rad} and a central angle of ${angle}°.`;
        return s
          ? grid(
              `${base} The sector's area is kπ. What is k?`,
              (angle * rad * rad) / 360,
              `${angle}/360 × ${rad * rad}.`,
            )
          : choice(
              r,
              `${base} What is the arc length?`,
              `${(angle * 2 * rad) / 360}π`,
              [`${(angle * rad) / 360}π`, `${2 * rad}π`, `${(angle * rad * rad) / 360}π`],
              `${angle}/360 × ${2 * rad}π.`,
            );
      },
    },
    {
      id: "vertex",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(1, 4),
          h = r.int(1, 15),
          k = r.int(-9, 12),
          c = h * h + r.int(1, 20);
        return s
          ? grid(
              `At what x-value does y = x² − ${2 * h}x + ${c} reach its minimum?`,
              h,
              `x = ${2 * h}/2 = ${h}.`,
            )
          : choice(
              r,
              `What is the minimum value of y = ${a}(x − ${h})² ${signed(k)}?`,
              k,
              [h, a + k, -h],
              `The squared term is least at 0, leaving ${k}.`,
            );
      },
    },
    {
      id: "rate",
      skill: DATA,
      make: (r, s) => {
        const v = 6 * r.int(2, 20),
          t = r.pick([10, 20, 30, 40, 50]),
          d = (v * t) / 60;
        return s
          ? grid(
              `A ${r.pick(TRAVELERS)} travels ${d} km at ${v} km/h. How many minutes does the trip take?`,
              t,
              `${d}/${v} hour = ${t} minutes.`,
            )
          : choice(
              r,
              `A ${r.pick(TRAVELERS)} travels at ${v} km/h for ${t} minutes. How many kilometers does it go?`,
              d,
              [v * t, d + v, v - t > 0 ? v - t : d + 3],
              `${v} × ${t}/60 = ${d}.`,
            );
      },
    },
    {
      id: "absolute",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 30),
          b = r.int(1, 20);
        return s
          ? grid(
              `What is the sum of the solutions to |x − ${a}| = ${b}?`,
              2 * a,
              `x = ${a + b} or ${a - b}.`,
            )
          : choice(
              r,
              `What is the greatest solution to |x − ${a}| = ${b}?`,
              a + b,
              [a - b, b - a, a * b],
              `x − ${a} = ${b}.`,
            );
      },
    },
  ],
  hard: [
    {
      id: "discriminant-threshold",
      skill: ADV,
      make: (r, s) => {
        const half = r.int(2, 40),
          b = 2 * half,
          top = half * half;
        return s
          ? grid(
              `What is the greatest integer c for which x² + ${b}x + c = 0 has two distinct real solutions?`,
              top - 1,
              `Need ${b * b} − 4c > 0, so c < ${top}.`,
            )
          : choice(
              r,
              `For what value of c does x² + ${b}x + c = 0 have exactly one real solution?`,
              top,
              [b, 2 * top, top - b],
              `Set ${b * b} − 4c = 0.`,
            );
      },
    },
    {
      id: "tangent",
      skill: ADV,
      make: (r, s) => {
        const half = r.int(1, 15),
          m = 2 * half,
          p = r.int(-20, 20),
          c = p - half * half;
        return s
          ? grid(
              `The line y = ${m}x + c is tangent to y = x² ${signed(p)}. What is c?`,
              c,
              `x² − ${m}x ${signed(p)} − c has discriminant 0, so c = ${p} − ${half * half}.`,
            )
          : choice(
              r,
              `The line y = ${m}x ${signed(c)} touches y = x² ${signed(p)} at one point. What is its x-coordinate?`,
              half,
              [m, -half, p],
              `The double root is ${m}/2.`,
            );
      },
    },
    {
      id: "root-symmetry",
      skill: ADV,
      make: (r, s) => {
        const p = r.int(1, 12),
          q = p + r.int(1, 12),
          sum = p + q,
          product = p * q,
          eq = `x² − ${sum}x + ${product} = 0`;
        return s
          ? choice(
              r,
              `If a and b are the solutions to ${eq}, what is 1/a + 1/b?`,
              fraction(sum, product),
              [fraction(product, sum), `${sum}`, fraction(1, sum)],
              `(a + b)/(ab) = ${sum}/${product}.`,
            )
          : grid(
              `If a and b are the solutions to ${eq}, what is a² + b²?`,
              sum * sum - 2 * product,
              `(a + b)² − 2ab = ${sum * sum} − ${2 * product}.`,
            );
      },
    },
    {
      id: "line-parabola",
      skill: ADV,
      make: (r, s) => {
        const p = r.int(1, 12),
          q = p + r.int(1, 12),
          pair = `y = x² and y = ${p + q}x − ${p * q}`;
        return s
          ? grid(
              `The graphs of ${pair} meet at two points. What is the positive difference of their x-coordinates?`,
              q - p,
              `They meet at x = ${p} and x = ${q}.`,
            )
          : choice(
              r,
              `The graphs of ${pair} meet at two points. What is the sum of their y-coordinates?`,
              p * p + q * q,
              [(p + q) ** 2, p + q, p * q],
              `${p * p} + ${q * q}.`,
            );
      },
    },
    {
      id: "exponent-match",
      skill: ADV,
      make: (r, s) => {
        const k = r.int(1, 30),
          d = r.int(1, 3),
          a = 3 + d,
          t = r.int(1, 30);
        return s
          ? grid(`If 9^x = 27^(x − ${k}), what is x?`, 3 * k, `2x = 3x − ${3 * k}.`)
          : choice(
              r,
              `If 2^(${a}x) = 8^(x + ${d * t}), what is x?`,
              3 * t,
              [d * t, 3 * t + d, a * t],
              `${a}x = 3x + ${3 * d * t}, so ${d}x = ${3 * d * t}.`,
            );
      },
    },
    {
      id: "work-rate",
      skill: ALG,
      make: (r, s) => {
        const k = r.int(2, 6),
          j = r.int(2, 20),
          t = (k + 1) * j,
          n = k * j;
        return s
          ? grid(
              `Pump A fills a ${r.pick(CONTAINERS)} in ${t} hours. Pump B takes ${k} times as long. How many hours do they take together?`,
              (t * k) / (k + 1),
              `1/${t} + 1/${t * k} = ${k + 1}/${t * k}.`,
            )
          : choice(
              r,
              `If 1/x + 1/(${k}x) = 1/${n}, what is x?`,
              j * (k + 1),
              [n, j, n + k],
              `(${k} + 1)/(${k}x) = 1/${n}.`,
            );
      },
    },
    {
      id: "similar-scale",
      skill: GEO,
      make: (r, s) => {
        const a = r.int(2, 6),
          b = a + r.int(1, 4),
          u = r.int(2, 24);
        return s
          ? grid(
              `Two ${r.pick(["storage", "display", "shipping", "ice"])} cubes have edges in the ratio ${a}:${b}. The smaller has volume ${a ** 3 * u}. What is the larger cube's volume?`,
              b ** 3 * u,
              `Volume scales by (${b}/${a})³.`,
            )
          : choice(
              r,
              `Similar triangles have sides in the ratio ${a}:${b}. The smaller has area ${a * a * u}. What is the larger area?`,
              b * b * u,
              [a * b * u, b * u * a * a, b * b * u + a],
              `Area scales by (${b}/${a})².`,
            );
      },
    },
    {
      id: "cofunction",
      skill: GEO,
      make: (r, s) => {
        const [a, b, c] = r.pick(triples),
          x = r.int(6, 16),
          scale = r.int(2, 12),
          m = r.int(2, 3),
          n = r.int(1, 2),
          d = r.int(2, 12),
          e = 90 - (m + n) * x - d;
        return s
          ? choice(
              r,
              `In right triangle ${r.pick(TRIANGLES)} with hypotenuse ${c * scale}, the side opposite acute angle θ is ${a * scale}. What is tan θ?`,
              `${a}/${b}`,
              [`${b}/${a}`, `${b}/${c}`, `${c}/${b}`],
              `The legs are ${a} and ${b}.`,
            )
          : grid(
              `If sin((${m}x + ${d})°) = cos((${n}x ${signed(e)})°), with both angles acute, what is x?`,
              x,
              `The angles add to 90: ${m + n}x + ${d + e} = 90.`,
            );
      },
    },
    {
      id: "inscribed-square",
      skill: GEO,
      make: (r, s) => {
        const rad = r.int(2, 30);
        return s
          ? grid(
              `Square ${r.pick(SQUARES)} is circumscribed about circle ${r.pick(CIRCLES)}, which has radius ${rad}. Its area minus the area of the square inscribed in the same circle is what?`,
              2 * rad * rad,
              `${4 * rad * rad} − ${2 * rad * rad}.`,
            )
          : choice(
              r,
              `Square ${r.pick(SQUARES)} is inscribed in circle ${r.pick(CIRCLES)}, which has radius ${rad}. What is its area?`,
              2 * rad * rad,
              [rad * rad, 4 * rad * rad, 8 * rad],
              `Its diagonal is ${2 * rad}; area = d²/2.`,
            );
      },
    },
    {
      id: "mixture",
      skill: DATA,
      make: (r, s) => {
        const low = 5 * r.int(1, 8),
          gap = 5 * r.int(1, 8),
          high = low + 2 * gap,
          l = r.int(2, 30),
          mid = low + gap;
        return s
          ? grid(
              `${l} liters of a ${low}% solution is mixed with x liters of a ${high}% solution to make a ${mid}% solution. What is x?`,
              l,
              `${mid}% is halfway between, so the amounts match.`,
            )
          : choice(
              r,
              `${l} liters of ${low}% solution is mixed with ${l} liters of ${high}% solution. What is the percent concentration?`,
              mid,
              [low + high, high - low, mid + 5],
              `Equal amounts average to ${mid}%.`,
            );
      },
    },
    {
      id: "half-life",
      skill: ADV,
      make: (r, s) => {
        const n = r.int(2, 5),
          k = r.int(2, 20),
          end = 5 * r.int(1, 20),
          start = end * 2 ** n;
        return s
          ? grid(
              `A ${start} mg sample halves every ${k} days. After how many days does ${end} mg remain?`,
              n * k,
              `${n} half-lives × ${k} days.`,
            )
          : choice(
              r,
              `A ${start} mg sample halves every ${k} days. How many mg remain after ${n * k} days?`,
              end,
              [start / n, end * 2, start - n * k],
              `Divide by 2 exactly ${n} times.`,
            );
      },
    },
    {
      id: "composition",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 5),
          b = r.int(1, 9),
          c = r.int(1, 9),
          k = r.int(1, 5),
          g = k * k + c,
          f = a * k + b;
        const defs = `Let f(x) = ${a}x + ${b} and g(x) = x² + ${c}.`;
        return s
          ? grid(`${defs} What is g(f(${k}))?`, f * f + c, `f(${k}) = ${f}; ${f}² + ${c}.`)
          : choice(
              r,
              `${defs} What is f(g(${k}))?`,
              a * g + b,
              [f * f + c, a * k * k + b, g + f],
              `g(${k}) = ${g}; ${a}(${g}) + ${b}.`,
            );
      },
    },
    {
      id: "weighted-mean",
      skill: DATA,
      make: (r, s) => {
        const u = 5 * r.int(1, 6),
          v = 5 * r.int(1, 6),
          m = 2 * r.int(30, 45),
          gap = ((u + v) * 2) / 5,
          n = m + gap,
          all = (u * m + v * n) / (u + v);
        return s
          ? grid(
              `${u} students average ${m}. With ${v} more students the overall mean is ${all}. What is the mean of the ${v} new students?`,
              n,
              `(${(u + v) * all} − ${u * m}) ÷ ${v}.`,
            )
          : choice(
              r,
              `${u} students average ${m} and ${v} students average ${n}. What is the overall mean?`,
              all,
              [(m + n) / 2 === all ? all + 2 : (m + n) / 2, n, m],
              `${(u + v) * all} ÷ ${u + v}.`,
            );
      },
    },
    {
      id: "factor-root",
      skill: ADV,
      make: (r, s) => {
        const k = r.int(1, 12),
          drawn = r.int(-12, -1),
          other = drawn === -k ? drawn - 1 : drawn;
        const b = -(k + other),
          c = k * other;
        const eq = `x² ${signed(b)}x + c`;
        return s
          ? grid(
              `x − ${k} is a factor of ${eq}. What is the other root?`,
              other,
              `Roots add to ${-b}, so ${-b} − ${k} = ${other}.`,
            )
          : choice(
              r,
              `x − ${k} is a factor of ${eq}. What is c?`,
              c,
              [-c, b, k * b],
              `Substitute x = ${k}: ${k * k} ${signed(b * k)} + c = 0.`,
            );
      },
    },
  ],
};

const MORE_MATH: Record<Tier, Family[]> = {
  easy: [
    {
      id: "unit-price",
      skill: DATA,
      make: (r, s) => {
        const each = r.int(2, 15),
          n = r.int(3, 12),
          m = n + r.int(2, 9),
          item = r.pick(["notebooks", "tickets", "plants", "folders"]);
        return s
          ? grid(
              `${n} ${item} cost $${each * n}. At the same rate, how much do ${m} ${item} cost, in dollars?`,
              each * m,
              `Each costs $${each}; ${m} × ${each} = ${each * m}.`,
            )
          : choice(
              r,
              `${n} ${item} cost $${each * n}. What is the cost of one, in dollars?`,
              each,
              [each + 1, n, each * 2],
              `${each * n} ÷ ${n} = ${each}.`,
            );
      },
    },
    {
      id: "exponent-rules",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(2, 8);
        return s
          ? grid(
              `If (x^${a})^${b} = x^k for x > 1, what is k?`,
              a * b,
              `Multiply the exponents: ${a} × ${b}.`,
            )
          : choice(
              r,
              `If x^${a} · x^${b} = x^k for x > 1, what is k?`,
              a + b,
              [a * b, Math.abs(a - b) + 1, a + b + 2],
              `Add the exponents: ${a} + ${b}.`,
            );
      },
    },
    {
      id: "inequality",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          m = r.int(3, 20),
          b = r.int(1, 25),
          c = a * m + b,
          d = a * m - b;
        return s
          ? grid(
              `What is the least integer x that satisfies ${a}x − ${b} > ${d}?`,
              m + 1,
              `${a}x > ${a * m}, so x > ${m}.`,
            )
          : choice(
              r,
              `What is the greatest integer x that satisfies ${a}x + ${b} < ${c}?`,
              m - 1,
              [m, m + 1, m - 2],
              `${a}x < ${a * m}, so x < ${m}.`,
            );
      },
    },
    {
      id: "triangle-angles",
      skill: GEO,
      make: (r, s) => {
        const a = r.int(25, 80),
          b = r.int(25, 70),
          v = 2 * r.int(15, 70);
        return s
          ? grid(
              `Isosceles triangle ${r.pick(TRIANGLES)} has a vertex angle of ${v}°. What is the measure of each base angle, in degrees?`,
              (180 - v) / 2,
              `(180 − ${v}) ÷ 2.`,
            )
          : choice(
              r,
              `Two angles of triangle ${r.pick(TRIANGLES)} measure ${a}° and ${b}°. What is the third angle, in degrees?`,
              180 - a - b,
              [a + b, 360 - a - b, 90 - Math.min(a, b)],
              `180 − ${a} − ${b}.`,
            );
      },
    },
    {
      id: "survey-share",
      skill: DATA,
      make: (r, s) => {
        const k = 2 * r.int(1, 20),
          shares = r.pick(SHARES),
          a = shares[0] * k,
          b = shares[1] * k,
          c = shares[2] * k,
          label = r.pick(["bus", "bike", "walk"]);
        const intro = `A school survey recorded ${a} students who ${label === "walk" ? "walk" : `ride a ${label}`}, ${b} who drive, and ${c} who take the train.`;
        return s
          ? grid(
              `${intro} What percent of these students take the train?`,
              shares[2],
              `${c} ÷ ${a + b + c} = ${shares[2]}%.`,
            )
          : choice(
              r,
              `${intro} How many students were surveyed?`,
              a + b + c,
              [a + b, b + c, a + c],
              `${a} + ${b} + ${c}.`,
            );
      },
    },
    {
      id: "distribute",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(1, 12),
          x = r.int(1, 15),
          c = a * (x + b);
        return s
          ? grid(
              `If ${a}(x + ${b}) = ${c}, what is the value of x + ${b}?`,
              x + b,
              `Divide both sides by ${a}.`,
            )
          : choice(
              r,
              `If ${a}(x + ${b}) = ${c}, what is x?`,
              x,
              [x + b, c - b, x + a],
              `x + ${b} = ${x + b}.`,
            );
      },
    },
  ],
  medium: [
    {
      id: "expand-product",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 12),
          b = r.int(2, 12);
        return s
          ? grid(
              `If (x + ${a})(x + ${b}) = x² + kx + m, what is m?`,
              a * b,
              `The constant term is ${a} × ${b}.`,
            )
          : choice(
              r,
              `If (x + ${a})(x + ${b}) = x² + kx + m, what is k?`,
              a + b,
              [a * b, Math.abs(a - b) + 1, a + b + 1],
              `The middle coefficient is ${a} + ${b}.`,
            );
      },
    },
    {
      id: "linear-function",
      skill: ALG,
      make: (r, s) => {
        const m = r.int(2, 8),
          b = r.int(-9, 15),
          x1 = r.int(1, 5),
          x2 = x1 + r.int(1, 6),
          info = `A linear function f has f(${x1}) = ${m * x1 + b} and f(${x2}) = ${m * x2 + b}.`;
        return s
          ? grid(
              `${info} What is f(0)?`,
              b,
              `The slope is ${m}, so f(0) = ${m * x1 + b} − ${m * x1}.`,
            )
          : choice(
              r,
              `${info} What is the slope of f?`,
              m,
              [m + 1, x2 - x1, -m],
              `${m * (x2 - x1)} ÷ ${x2 - x1} = ${m}.`,
            );
      },
    },
    {
      id: "reverse-percent",
      skill: DATA,
      make: (r, s) => {
        const base = 20 * r.int(2, 40),
          p = 5 * r.int(1, 8),
          after = (base * (100 + p)) / 100,
          item = r.pick(["rent", "membership fee", "ticket price"]);
        return s
          ? grid(
              `After a ${p}% increase, a ${item} is $${after}. By how many dollars did it rise?`,
              after - base,
              `The original was $${base}.`,
            )
          : choice(
              r,
              `After a ${p}% increase, a ${item} is $${after}. What was it before the increase, in dollars?`,
              base,
              [(after * (100 - p)) / 100, after - p, base + p],
              `${after} ÷ ${1 + p / 100} = ${base}.`,
            );
      },
    },
    {
      id: "map-scale",
      skill: DATA,
      make: (r, s) => {
        const k = r.int(2, 25),
          cm = r.int(3, 20),
          scale = `On a map, 1 centimeter represents ${k} kilometers.`;
        return s
          ? grid(
              `${scale} Two ${r.pick(PLACES)} are ${k * cm} kilometers apart. How many centimeters apart are they on the map?`,
              cm,
              `${k * cm} ÷ ${k}.`,
            )
          : choice(
              r,
              `${scale} Two ${r.pick(PLACES)} are ${cm} centimeters apart on the map. How many kilometers apart are they?`,
              k * cm,
              [k + cm, k * cm + k, cm],
              `${cm} × ${k}.`,
            );
      },
    },
    {
      id: "cylinder",
      skill: GEO,
      make: (r, s) => {
        const rad = r.int(2, 10),
          h = r.int(2, 15),
          v = rad * rad * h;
        return s
          ? grid(
              `A cylindrical ${r.pick(CONTAINERS)} has radius ${rad} and volume ${v}π. What is its height?`,
              h,
              `${v}π ÷ ${rad * rad}π.`,
            )
          : choice(
              r,
              `A cylindrical ${r.pick(CONTAINERS)} has radius ${rad} and height ${h}. What is its volume?`,
              `${v}π`,
              [`${2 * rad * h}π`, `${rad * h}π`, `${v * 2}π`],
              `π(${rad})²(${h}).`,
            );
      },
    },
    {
      id: "parallel-angles",
      skill: GEO,
      make: (r, s) => {
        const x = r.int(5, 20),
          a = r.int(3, 5),
          c = a - r.int(1, 2),
          b = r.int(2, 20),
          d = (a - c) * x + b,
          sum = 180 - c * x - d,
          m = a * x + b;
        return s
          ? grid(
              `Parallel lines are cut by a transversal. Corresponding angles measure (${a}x + ${b})° and (${c}x + ${d})°. What is the measure of the first angle, in degrees?`,
              m,
              `x = ${x}, so ${a}(${x}) + ${b} = ${m}.`,
            )
          : choice(
              r,
              `Parallel lines are cut by a transversal. Corresponding angles measure (${a}x + ${b})° and (${c}x + ${d})°. What is x?`,
              x,
              [x + 1, m, sum > 0 ? sum : x + 4],
              `${a - c}x = ${d - b}.`,
            );
      },
    },
    {
      id: "exponential-values",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(2, 6),
          t = r.int(2, 4),
          fn = r.pick(FUNCTIONS);
        return s
          ? grid(
              `For ${fn}(t) = a(b)^t, ${fn}(1) = ${a * b} and ${fn}(2) = ${a * b * b}. What is b?`,
              b,
              `${a * b * b} ÷ ${a * b} = ${b}.`,
            )
          : choice(
              r,
              `For ${fn}(t) = ${a}(${b})^t, what is ${fn}(${t})?`,
              a * b ** t,
              [(a * b) ** t, a * b * t, a + b ** t],
              `${a} × ${b ** t}.`,
            );
      },
    },
    {
      id: "radical",
      skill: ADV,
      make: (r, s) => {
        const c = r.int(3, 12),
          a = r.int(2, 6),
          x = r.int(2, 12),
          b = c * c - a * x;
        return s
          ? grid(
              `If √(${a}x ${signed(b)}) = ${c}, what is the value of ${a}x?`,
              a * x,
              `Square both sides: ${a}x ${signed(b)} = ${c * c}.`,
            )
          : choice(
              r,
              `If √(${a}x ${signed(b)}) = ${c}, what is x?`,
              x,
              [c, x + a, c * c],
              `${a}x = ${a * x}.`,
            );
      },
    },
    {
      id: "difference-squares",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 30),
          k = a + r.int(1, 15);
        return s
          ? grid(
              `For x ≠ ${a}, (x² − ${a * a})/(x − ${a}) = x + c. What is c?`,
              a,
              `x² − ${a * a} = (x − ${a})(x + ${a}).`,
            )
          : choice(
              r,
              `What is the value of (x² − ${a * a})/(x − ${a}) when x = ${k}?`,
              k + a,
              [k - a, k * a, k + a * a],
              `It simplifies to x + ${a}.`,
            );
      },
    },
    {
      id: "simple-interest",
      skill: DATA,
      make: (r, s) => {
        const p = 100 * r.int(2, 30),
          rate = r.int(2, 9),
          y = r.int(2, 8),
          earned = (p * rate * y) / 100,
          intro = `An account of $${p} earns ${rate}% simple annual interest.`;
        return s
          ? grid(
              `${intro} After how many years has it earned $${earned}?`,
              y,
              `Each year earns $${(p * rate) / 100}.`,
            )
          : choice(
              r,
              `${intro} How much interest does it earn in ${y} years, in dollars?`,
              earned,
              [(p * rate) / 100, p + earned, earned + y],
              `${p} × ${rate / 100} × ${y}.`,
            );
      },
    },
  ],
  hard: [
    {
      id: "other-root",
      skill: ADV,
      make: (r, s) => {
        const p = r.int(2, 12),
          q = p + r.int(1, 12);
        return s
          ? grid(
              `One solution of x² − kx + ${p * q} = 0 is ${p}. What is k?`,
              p + q,
              `The other root is ${q}, and k is their sum.`,
            )
          : choice(
              r,
              `One solution of x² − kx + ${p * q} = 0 is ${p}. What is the other solution?`,
              q,
              [p + q, p * q - p, q - p],
              `${p * q} ÷ ${p} = ${q}.`,
            );
      },
    },
    {
      id: "sum-product-system",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 12),
          b = a + r.int(1, 10),
          sum = a + b,
          product = a * b;
        return s
          ? grid(
              `If x + y = ${sum} and xy = ${product}, what is (x − y)²?`,
              sum * sum - 4 * product,
              `${sum}² − 4(${product}).`,
            )
          : choice(
              r,
              `If x + y = ${sum} and xy = ${product}, what is x² + y²?`,
              sum * sum - 2 * product,
              [sum * sum, sum * sum + 2 * product, sum * sum - product],
              `${sum}² − 2(${product}).`,
            );
      },
    },
    {
      id: "complete-circle",
      skill: GEO,
      make: (r, s) => {
        const h = r.int(1, 9),
          k = r.int(1, 9),
          rad = r.int(h + k, h + k + 8),
          c = rad * rad - h * h - k * k,
          eq = `x² + ${2 * h}x + y² − ${2 * k}y = ${c}`;
        return s
          ? grid(
              `The circle ${eq} has center (a, b). What is a + b?`,
              k - h,
              `The center is (${-h}, ${k}).`,
            )
          : choice(
              r,
              `What is the radius of the circle ${eq}?`,
              rad,
              [rad * rad, c, rad + h],
              `Complete the squares: the right side becomes ${rad * rad}.`,
            );
      },
    },
    {
      id: "compound-growth",
      skill: ADV,
      make: (r, s) => {
        const n = 100 * r.int(1, 40),
          p = r.pick([10, 20, 50]),
          value = (n * (100 + p) ** 2) / 10000,
          town = r.pick(["town", "app", "club"]);
        return s
          ? grid(
              `A ${town} with ${n} members grows ${p}% each year for 2 years. What is the total percent increase in membership?`,
              ((100 + p) ** 2 - 10000) / 100,
              `(${1 + p / 100})² = ${(100 + p) ** 2 / 10000}.`,
            )
          : choice(
              r,
              `A ${town} has ${n} members and grows ${p}% each year. How many members does it have after 2 years?`,
              value,
              [n + (2 * n * p) / 100, (n * (100 + p)) / 100, value + p],
              `${n}(${1 + p / 100})².`,
            );
      },
    },
    {
      id: "infinite-solutions",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(2, 12),
          e = a * b + r.int(1, 9);
        return s
          ? choice(
              r,
              `For what value of c does ${a}(x + ${b}) = cx + ${e} have no solution?`,
              a,
              [b, e, a + b],
              `Equal x-coefficients with different constants give no solution.`,
            )
          : grid(
              `If ${a}(x + ${b}) = ${a}x + d has infinitely many solutions, what is d?`,
              a * b,
              `${a} × ${b}.`,
            );
      },
    },
    {
      id: "inscribed-angle",
      skill: GEO,
      make: (r, s) => {
        const t = r.int(15, 80);
        return s
          ? grid(
              `In circle ${r.pick(CIRCLES)}, chord AB subtends a central angle of ${2 * t}° at the center C. What is the measure of angle CAB, in degrees?`,
              90 - t,
              `Triangle OAB is isosceles: (180 − ${2 * t}) ÷ 2.`,
            )
          : choice(
              r,
              `An inscribed angle of circle ${r.pick(CIRCLES)} measures ${t}°. What is the measure of its intercepted arc, in degrees?`,
              2 * t,
              [t, 180 - t, 360 - t],
              `The arc is twice the inscribed angle.`,
            );
      },
    },
    {
      id: "average-speed",
      skill: DATA,
      make: (r, s) => {
        const k = r.int(1, 12),
          slow = 10 * k,
          fast = 15 * k,
          d = 30 * k * r.int(1, 8),
          hours = d / slow + d / fast;
        return s
          ? grid(
              `A ${r.pick(RIDERS)} goes ${d} km at ${slow} km/h and returns at ${fast} km/h. How many hours is the round trip?`,
              hours,
              `${d / slow} + ${d / fast}.`,
            )
          : choice(
              r,
              `A ${r.pick(RIDERS)} goes ${d} km at ${slow} km/h and returns at ${fast} km/h. What is the average speed for the trip, in km/h?`,
              12 * k,
              [(slow + fast) / 2, fast, slow],
              `${2 * d} km ÷ ${hours} h.`,
            );
      },
    },
    {
      id: "projectile-peak",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 12),
          c = r.int(5, 60),
          model = `A ball's height is h(t) = −t² + ${2 * a}t + ${c}.`;
        return s
          ? grid(`${model} At what time t does it reach its maximum height?`, a, `t = ${2 * a}/2.`)
          : choice(
              r,
              `${model} What is its maximum height?`,
              c + a * a,
              [c, a * a, c + 2 * a],
              `h(${a}) = ${a * a} + ${c}.`,
            );
      },
    },
  ],
};
(Object.keys(MORE_MATH) as Tier[]).forEach((tier) => MATH[tier].push(...MORE_MATH[tier]));

const BALANCE_MATH: Record<Tier, Family[]> = {
  easy: [
    {
      id: "steady-change",
      skill: ALG,
      make: (r, s) => {
        const rate = r.int(2, 12),
          t = r.int(3, 15),
          left = r.int(5, 40),
          start = left + rate * t,
          what = r.pick(["tank", "pool", "cooler"]);
        return s
          ? grid(
              `A ${what} holds ${start} liters and drains ${rate} liters per minute. After how many minutes will ${left} liters remain?`,
              t,
              `(${start} − ${left}) ÷ ${rate} = ${t}.`,
            )
          : choice(
              r,
              `A ${what} holds ${start} liters and drains ${rate} liters per minute. How many liters remain after ${t} minutes?`,
              left,
              [start - rate, rate * t, left + rate],
              `${start} − ${rate}(${t}) = ${left}.`,
            );
      },
    },
    {
      id: "proportion",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 12),
          b = r.int(2, 12),
          k = r.int(2, 9);
        return s
          ? grid(`If ${a}/${b} = ${a * k}/y, what is y?`, b * k, `The scale factor is ${k}.`)
          : choice(
              r,
              `If ${a}/${b} = x/${b * k}, what is x?`,
              a * k,
              [a + k, b * k, a * b],
              `The scale factor is ${k}.`,
            );
      },
    },
    {
      id: "zero-product",
      skill: ADV,
      make: (r, s) => {
        const a = r.int(2, 20),
          b = r.int(1, 20),
          eq = `(x − ${a})(x + ${b}) = 0`;
        return s
          ? grid(
              `What is the sum of the solutions to ${eq}?`,
              a - b,
              `The solutions are ${a} and ${-b}.`,
            )
          : choice(
              r,
              `What is the positive solution to ${eq}?`,
              a,
              [b, a + b, a * b],
              `Set x − ${a} = 0.`,
            );
      },
    },
    {
      id: "square-value",
      skill: ADV,
      make: (r, s) => {
        const n = r.int(2, 15),
          c = r.int(1, 30);
        return s
          ? grid(`If x² = ${n * n}, what is the value of x² + ${c}?`, n * n + c, `${n * n} + ${c}.`)
          : choice(
              r,
              `If x > 0 and x² = ${n * n}, what is x?`,
              n,
              [n * n, 2 * n, n + 1],
              `√${n * n} = ${n}.`,
            );
      },
    },
    {
      id: "circle-basics",
      skill: GEO,
      make: (r, s) => {
        const rad = r.int(2, 25),
          name = r.pick(CIRCLES);
        return s
          ? grid(
              `Circle ${name} has radius ${rad}. Its area is kπ. What is k?`,
              rad * rad,
              `${rad}² = ${rad * rad}.`,
            )
          : choice(
              r,
              `Circle ${name} has radius ${rad}. What is its circumference?`,
              `${2 * rad}π`,
              [`${rad}π`, `${rad * rad}π`, `${4 * rad}π`],
              `2π(${rad}).`,
            );
      },
    },
  ],
  medium: [],
  hard: [
    {
      id: "ticket-system",
      skill: ALG,
      make: (r, s) => {
        const low = r.int(4, 12),
          high = low + r.int(2, 9),
          p = r.int(8, 60),
          q = r.int(8, 60),
          n = p + q,
          total = high * p + low * q,
          event = r.pick(["concert", "science fair", "school play", "museum night"]);
        const intro = `A ${event} sold ${n} tickets for $${total}. Tickets cost $${high} or $${low}.`;
        return s
          ? grid(
              `${intro} How many $${low} tickets were sold?`,
              q,
              `Solve a + b = ${n} and ${high}a + ${low}b = ${total}.`,
            )
          : choice(
              r,
              `${intro} How many $${high} tickets were sold?`,
              p,
              [q, n - 1, p + low],
              `(${total} − ${low * n}) ÷ ${high - low} = ${p}.`,
            );
      },
    },
    {
      id: "line-intersection",
      skill: ALG,
      make: (r, s) => {
        const m = r.int(2, 9),
          n = r.int(-6, 1),
          p = r.int(1, 12),
          b = r.int(-15, 15),
          c = (m - n) * p + b,
          q = m * p + b;
        const lines = `The lines y = ${m}x ${signed(b)} and y = ${n}x ${signed(c)} intersect at (a, b).`;
        return s
          ? grid(`${lines} What is b?`, q, `a = ${p}, so b = ${m}(${p}) ${signed(b)}.`)
          : choice(r, `${lines} What is a?`, p, [p + 1, q, m - n], `${m - n}x = ${c - b}.`);
      },
    },
    {
      id: "scaled-expression",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(2, 9),
          b = r.int(2, 9),
          c = r.int(3, 40),
          k = r.int(2, 7),
          p = r.int(2, 9),
          q = r.int(2, 9),
          j = r.int(2, 12);
        return s
          ? grid(
              `If x/y = ${p}/${q} and x + y = ${(p + q) * j}, what is x?`,
              p * j,
              `One part is ${j}, so x = ${p}(${j}).`,
            )
          : choice(
              r,
              `If ${a}x + ${b}y = ${c}, what is ${a * k}x + ${b * k}y?`,
              c * k,
              [c + k, c * (k + 1), (a + b) * k],
              `Multiply the equation by ${k}.`,
            );
      },
    },
    {
      id: "region-peak",
      skill: ALG,
      make: (r, s) => {
        const a = r.int(1, 6),
          x = r.int(1, 12),
          d = r.int(-8, 15),
          c = (a + 1) * x + d,
          y = x + d;
        const region = `A region is defined by y ≤ −${a}x ${signed(c)} and y ≥ x ${signed(d)}.`;
        return s
          ? grid(
              `${region} What is the x-coordinate of the point where its boundary lines meet?`,
              x,
              `${a + 1}x = ${c - d}.`,
            )
          : choice(
              r,
              `${region} What is the greatest possible value of y?`,
              y,
              [c, x, y + a],
              `The maximum occurs where the boundaries meet, at x = ${x}.`,
            );
      },
    },
  ],
};
(Object.keys(BALANCE_MATH) as Tier[]).forEach((tier) => MATH[tier].push(...BALANCE_MATH[tier]));

const CHART_MATH: Family[] = [
  {
    id: "scatter-trend",
    skill: DATA,
    make: (r, s) => {
      const m = r.int(2, 6),
        b = r.int(2, 15),
        k = r.int(9, 16),
        [xLabel, yLabel] = r.pick([
          ["Hours practiced", "Points earned"],
          ["Weeks of training", "Laps completed"],
          ["Days of growth", "Plant height (cm)"],
          ["Workers", "Boxes packed"],
        ] as const);
      const points = [1, 2, 3, 4, 5, 6, 7, 8].map(
        (x) => [x, m * x + b + r.int(-2, 2)] as [number, number],
      );
      const intro = `The scatterplot shows ${yLabel.toLowerCase()} and ${xLabel.toLowerCase()} for 8 groups. The line of best fit is y = ${m}x + ${b}.`;
      const built = s
        ? grid(
            `${intro} By how much does the line predict y will increase when x increases by 1?`,
            m,
            `The slope of the line is ${m}.`,
          )
        : choice(
            r,
            `${intro} What value of y does the line predict when x = ${k}?`,
            m * k + b,
            [m * k, m + k + b, m * (k + 1) + b],
            `${m}(${k}) + ${b} = ${m * k + b}.`,
          );
      return {
        ...built,
        figure: { kind: "scatter", xLabel, yLabel, points, slope: m, intercept: b },
      };
    },
  },
];
MATH.medium.push(...CHART_MATH);

function figureFor(id: string, prompt: string): ExamFigure | undefined {
  const read = (pattern: RegExp) => pattern.exec(prompt);
  if (id === "rectangle") {
    const full = read(/length (\d+) and width (\d+)/);
    if (full) return { kind: "rectangle", length: full[1]!, width: full[2]! };
    const partial = read(/and length (\d+)/);
    return partial ? { kind: "rectangle", length: partial[1]!, width: "?" } : undefined;
  }
  if (id === "right-triangle") {
    const legs = read(/legs (\d+) and (\d+)/);
    return legs
      ? {
          kind: "right-triangle",
          vertical: legs[1]!,
          base: legs[2]!,
          hypotenuse: prompt.includes("hypotenuse") ? "?" : "",
        }
      : undefined;
  }
  if (id === "sector") {
    const parts = read(/radius (\d+) and a central angle of (\d+)°/);
    return parts ? { kind: "sector", radius: parts[1]!, angle: Number(parts[2]) } : undefined;
  }
  if (id === "circle-basics") {
    const radius = read(/radius (\d+)/);
    return radius ? { kind: "circle", radius: radius[1]! } : undefined;
  }
  if (id === "triangle-angles") {
    const two = read(/measure (\d+)° and (\d+)°/);
    if (two) return { kind: "triangle", angles: [`${two[1]}°`, `${two[2]}°`, "?"] };
    const vertex = read(/vertex angle of (\d+)°/);
    return vertex ? { kind: "triangle", angles: ["?", "?", `${vertex[1]}°`] } : undefined;
  }
  if (id === "parallel-angles") {
    const angles = read(/\(([^)]+)\)° and \(([^)]+)\)°/);
    return angles
      ? { kind: "parallel", first: `(${angles[1]})°`, second: `(${angles[2]})°` }
      : undefined;
  }
  if (id === "survey-share") {
    const counts = read(
      /recorded (\d+) students who (walk|ride a \w+), (\d+) who drive, and (\d+)/,
    );
    return counts
      ? {
          kind: "bars",
          title: "Students by travel method",
          bars: [
            {
              label: counts[2] === "walk" ? "Walk" : cap(counts[2]!.replace("ride a ", "")),
              value: Number(counts[1]),
            },
            { label: "Drive", value: Number(counts[3]) },
            { label: "Train", value: Number(counts[4]) },
          ],
        }
      : undefined;
  }
  return undefined;
}

function prepareFamilyQuestion(
  family: Family,
  r: Random,
  style: 0 | 1,
  form: number,
  slot: number,
) {
  const made = family.make(r, style);
  if (made.figure) return made;
  const built = renameUnknown(made, form, slot);
  const figure = figureFor(family.id, built.prompt);
  return figure ? { ...built, figure } : built;
}

const tierFor = (difficulty: Difficulty): Tier =>
  difficulty === "foundation" ? "easy" : difficulty === "advanced" ? "hard" : "medium";
const familyOf = (id: string) => /^dyn-math-(.+)-s[01]-f\d+/.exec(id)?.[1];

export const DYNAMIC_MATH_FAMILIES = Object.values(MATH)
  .flat()
  .map((family) => family.id);

const TIER_ORDER: Record<Tier, Tier[]> = {
  easy: ["easy", "medium", "hard"],
  medium: ["medium", "easy", "hard"],
  hard: ["hard", "medium", "easy"],
};
const TIER_DIFFICULTY: Record<Tier, Difficulty> = {
  easy: "foundation",
  medium: "standard",
  hard: "advanced",
};

// Target Math mix for each 22-question module. Module 2 leans toward data and advanced math.
const MODULE_DOMAINS: Record<1 | 2, Record<string, number>> = {
  1: { [ALG]: 8, [ADV]: 7, [DATA]: 3, [GEO]: 4 },
  2: { [ALG]: 6, [ADV]: 8, [DATA]: 5, [GEO]: 3 },
};

function studentResponseSlots(form: number, moduleNumber: 1 | 2, length: number) {
  const count = 5 + ((form + moduleNumber) % 2);
  const offset = mix(form, moduleNumber, 59) % Math.ceil(length / count);
  return new Set(
    Array.from({ length: count }, (_, i) => (offset + Math.floor((i * length) / count)) % length),
  );
}

function withAnswerFormat(built: Built, r: Random, studentResponse: boolean): Built {
  const answer = built.input === "choice" ? built.choices[Number(built.answer)]! : built.answer;
  const fractionParts = /^(-?\d+)\/(\d+)$/.exec(answer);
  const numeric = /^-?\d+(\.\d+)?$/.test(answer);
  if (!numeric && !fractionParts) return built;
  if (studentResponse) {
    return built.input === "number" ? built : { ...built, choices: [], answer, input: "number" };
  }
  if (built.input === "choice") return built;
  let wrong: (string | number)[];
  let right: string | number = answer;
  if (fractionParts) {
    const top = Number(fractionParts[1]);
    const bottom = Number(fractionParts[2]);
    wrong = [
      top === 0 ? `1/${bottom}` : `${bottom}/${top}`,
      `${top}/${bottom + 1}`,
      `${top + 1}/${bottom}`,
    ];
  } else {
    const value = Number(answer);
    const step = Math.max(1, Math.round(Math.abs(value) / 10));
    right = value;
    wrong = [value + step, value - step, value === 0 ? 2 : value * 2];
  }
  return {
    ...choice(r, built.prompt, right, wrong, built.explanation),
    ...(built.passage ? { passage: built.passage } : {}),
    ...(built.figure ? { figure: built.figure } : {}),
  };
}

const reviewedMath = new Set([
  "line-intersection",
  "scaled-expression",
  "similar-scale",
  "cofunction",
  "inscribed-angle",
  "other-root",
  "exponent-match",
  "projectile-peak",
  "ticket-system",
  "weighted-mean",
  "root-symmetry",
]);
function reviseMathItem(
  question: ExamQuestion,
  family: string,
  form: number,
  slot: number,
): ExamQuestion {
  const r = random(mix(form, slot, 7321));
  const slope = 3 + (form % 9);
  const fixed = 12 + (form % 25);
  const count = 25 + (form % 80);
  let built: Built | undefined;
  if (family === "region-peak") {
    // A single linear inequality rather than optimization over a region.
    built = choice(
      r,
      `A theater pays $${fixed} for lighting and $${slope} for each chair it rents. Its budget for lighting and chairs is $${fixed + slope * count + 1}. What is the greatest number of chairs it can rent?`,
      count,
      [count - 1, count + 1, count + slope],
      `If c chairs are rented, the cost must satisfy ${fixed} + ${slope}c ≤ ${fixed + slope * count + 1}. Thus c ≤ ${count} + 1/${slope}, so the greatest whole-number count is ${count}.`,
    );
  } else if (family === "sum-product-system") {
    const difference = 7 + (form % 13);
    const smaller = 10 + (form % 90);
    built = choice(
      r,
      `Together, two baskets contain ${2 * smaller + difference} pieces of fruit. The larger basket contains ${difference} more pieces than the smaller basket. How many pieces are in the larger basket?`,
      smaller + difference,
      [smaller, smaller + 2 * difference, 2 * smaller + difference],
      `Subtract the difference from the total and divide the remainder by 2 to find the smaller count. Add ${difference} to get the larger count, ${smaller + difference}.`,
    );
  } else if (family === "composition") {
    const left = 2 + (form % 11),
      right = count + 2;
    built = choice(
      r,
      `A quadratic function f has zeros ${left} and ${right}. Its leading coefficient is ${slope}, and f(x) = ${slope}x² + bx + c. What is the value of c?`,
      slope * left * right,
      [left * right, slope * (left + right), -slope * left * right],
      `The factored form is ${slope}(x − ${left})(x − ${right}). Its constant term is the product ${slope} × ${left} × ${right}.`,
    );
  }
  if (built) {
    return {
      ...question,
      ...withAnswerFormat(built, r, question.input === "number"),
      difficulty: "standard",
    };
  }
  if (
    question.input === "choice" &&
    new Set(question.choices.map((label) => label.trim())).size < 4
  ) {
    const key = Number(question.answer);
    const used = new Set([question.choices[key]!.trim()]);
    const choices = question.choices.map((raw, index) => {
      const label = raw.trim();
      if (index === key) return label;
      let option = label;
      const coefficient = Number(label.replace(/π$/, ""));
      if (!Number.isFinite(coefficient)) return label;
      for (let offset = 1; used.has(option); offset++) {
        option = `${coefficient + offset}${label.endsWith("π") ? "π" : ""}`;
      }
      used.add(option);
      return option;
    });
    return { ...question, choices };
  }
  return reviewedMath.has(family) && question.difficulty === "advanced"
    ? { ...question, difficulty: "standard" }
    : question;
}

export function blendDynamicMath(
  base: ExamQuestion[],
  seed: number,
  moduleNumber: 1 | 2,
  takenIds: string[],
  hardRoute = false,
  revised = false,
) {
  const form = dynamicFormNumber(seed);
  const style = (form % 2) as 0 | 1;
  const used = new Set(takenIds.map(familyOf).filter(Boolean));
  const targets = MODULE_DOMAINS[moduleNumber];
  const domainCounts: Record<string, number> = {};
  const responseSlots = studentResponseSlots(form, moduleNumber, base.length);
  let owedResponses = 0;
  const questions = base.map((question, slot) => {
    const wanted: Tier = hardRoute
      ? slot % 4 === 3
        ? "medium"
        : "hard"
      : tierFor(question.difficulty);
    for (const tier of TIER_ORDER[wanted]) {
      const pool = MATH[tier];
      const start = mix(form, 17, tier.length) % pool.length;
      const open = Array.from(
        { length: pool.length },
        (_, i) => pool[(start + i) % pool.length]!,
      ).filter(({ id }) => !used.has(id));
      const family =
        open.find(({ skill }) => (domainCounts[skill] ?? 0) < (targets[skill] ?? 0)) ?? open[0];
      if (!family) continue;
      used.add(family.id);
      domainCounts[family.skill] = (domainCounts[family.skill] ?? 0) + 1;
      const r = random(mix(form, moduleNumber, slot, family.id.length, 41));
      const reserved = responseSlots.has(slot);
      const built = withAnswerFormat(
        prepareFamilyQuestion(family, r, style, form, slot),
        r,
        reserved || owedResponses > 0,
      );
      // Answers like 12π stay multiple choice, so the next numeric question takes that turn.
      if (built.input === "number" && !reserved && owedResponses > 0) owedResponses--;
      if (built.input !== "number" && reserved) owedResponses++;
      const generated: ExamQuestion = {
        ...built,
        id: `dyn-math-${family.id}-s${style}-f${form}-m${moduleNumber}-${slot}`,
        section: "math" as const,
        skill: family.skill,
        passage: built.passage ?? "",
        difficulty: TIER_DIFFICULTY[tier],
      };
      return revised ? reviseMathItem(generated, family.id, form, slot) : generated;
    }
    return question;
  });

  if (!revised) return questions;
  const levels = { foundation: 0, standard: 1, advanced: 2 };
  return questions
    .map((q) => ({ ...q, id: q.id + "-r12" }))
    .sort((a, b) => levels[a.difficulty] - levels[b.difficulty]);
}

export type Study = {
  topic: string;
  group: string;
  noun: string;
  base: string;
  past: string;
  ing: string;
  item: string;
  place: string;
  finding: string;
  next: string;
  contrast: string;
  extra: string;
  a: string;
  b: string;
};
const study = (
  ...f: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ]
): Study => ({
  topic: f[0],
  group: f[1],
  noun: f[2],
  base: f[3],
  past: f[4],
  ing: f[5],
  item: f[6],
  place: f[7],
  finding: f[8],
  next: f[9],
  contrast: f[10],
  extra: f[11],
  a: f[12],
  b: f[13],
});
export const STUDIES = [
  study(
    "shifting tidal channels",
    "the Harbor Survey team",
    "team",
    "map",
    "mapped",
    "mapping",
    "tidal channels",
    "along a northern bay",
    "two channels had moved east",
    "the team proposed new navigation markers",
    "older charts showed those channels in fixed positions",
    "it logged changes in water depth",
    "the north shore",
    "the south shore",
  ),
  study(
    "bees in city gardens",
    "the Rooftop Pollinator Lab",
    "lab",
    "count",
    "counted",
    "counting",
    "bee visits",
    "across downtown gardens",
    "native flowers drew the most visits",
    "the lab advised gardeners to plant more native species",
    "imported flowers had been expected to do better",
    "it noted which hours were busiest",
    "the east garden",
    "the west garden",
  ),
  study(
    "restoring old murals",
    "the Civic Arts crew",
    "crew",
    "photograph",
    "photographed",
    "photographing",
    "mural sections",
    "in the old market district",
    "sun exposure had faded the upper panels",
    "the crew added protective coatings",
    "the shaded panels remained vivid",
    "it recorded the original pigments",
    "the upper wall",
    "the lower wall",
  ),
  study(
    "salt in winter roads",
    "the Roadway Research group",
    "group",
    "sample",
    "sampled",
    "sampling",
    "roadside soils",
    "beside two highways",
    "salt levels peaked in early spring",
    "the group suggested a lighter treatment schedule",
    "summer samples were close to normal",
    "it measured nearby stream water",
    "the eastbound shoulder",
    "the westbound shoulder",
  ),
  study(
    "birdsong near airports",
    "the Field Acoustics team",
    "team",
    "record",
    "recorded",
    "recording",
    "dawn songs",
    "near a regional airport",
    "birds began singing earlier near the runway",
    "the team planned a follow-up in quieter towns",
    "birds farther away kept their usual schedule",
    "it tracked changes in pitch",
    "the runway edge",
    "the distant meadow",
  ),
  study(
    "drought-tolerant wheat",
    "the Plains Seed cooperative",
    "cooperative",
    "test",
    "tested",
    "testing",
    "wheat strains",
    "on dry upland farms",
    "one strain kept its yield with little rain",
    "the cooperative began sharing that seed",
    "the common strain lost much of its yield",
    "it monitored root depth",
    "the irrigated plot",
    "the dry plot",
  ),
  study(
    "library lending habits",
    "the Community Data office",
    "office",
    "track",
    "tracked",
    "tracking",
    "audiobook loans",
    "at neighborhood branches",
    "evening loans had doubled",
    "the office extended online support hours",
    "morning loans stayed flat",
    "it surveyed new members",
    "the central branch",
    "the riverside branch",
  ),
  study(
    "coral recovery",
    "the Reef Watch crew",
    "crew",
    "survey",
    "surveyed",
    "surveying",
    "coral colonies",
    "around three atolls",
    "shaded colonies recovered first",
    "the crew prioritized shaded sites for replanting",
    "exposed colonies showed little regrowth",
    "it logged water temperatures",
    "the inner reef",
    "the outer reef",
  ),
  study(
    "bicycle commuting",
    "the Metro Mobility team",
    "team",
    "measure",
    "measured",
    "measuring",
    "bike trips",
    "along new protected lanes",
    "ridership rose after the lanes opened",
    "the team recommended extending the network",
    "nearby unprotected streets saw no gain",
    "it collected rider feedback",
    "the river route",
    "the hill route",
  ),
  study(
    "ancient grain storage",
    "the Valley Archaeology unit",
    "unit",
    "catalog",
    "cataloged",
    "cataloging",
    "storage jars",
    "at a hillside settlement",
    "many jars held traces of barley",
    "the unit revised its account of local farming",
    "earlier reports had assumed wheat was dominant",
    "it dated the surrounding layers",
    "the upper terrace",
    "the lower terrace",
  ),
  study(
    "urban tree shade",
    "the Cool Streets project",
    "project",
    "monitor",
    "monitored",
    "monitoring",
    "street blocks",
    "during summer heat waves",
    "shaded blocks stayed noticeably cooler",
    "the project asked the city to plant more trees",
    "treeless blocks retained heat after dark",
    "it compared energy use",
    "the tree-lined block",
    "the open block",
  ),
  study(
    "glacier meltwater",
    "the Alpine Hydrology group",
    "group",
    "gauge",
    "gauged",
    "gauging",
    "meltwater streams",
    "below a shrinking glacier",
    "peak flow arrived weeks earlier",
    "the group alerted downstream water managers",
    "historical peaks came in late summer",
    "it sampled sediment loads",
    "the left fork",
    "the right fork",
  ),
  study(
    "river otter returns",
    "the Watershed Wildlife team",
    "team",
    "track",
    "tracked",
    "tracking",
    "otter dens",
    "along a restored river",
    "dens clustered near replanted banks",
    "the team urged further bank restoration",
    "unplanted banks stayed mostly empty",
    "it mapped nearby fish runs",
    "the upper reach",
    "the lower reach",
  ),
  study(
    "soil fungi and forests",
    "the Canopy Soil lab",
    "lab",
    "sample",
    "sampled",
    "sampling",
    "soil cores",
    "beneath old oak stands",
    "fungal networks were densest near mature trees",
    "the lab advised keeping older trees during thinning",
    "recently cleared ground held sparse networks",
    "it measured soil moisture",
    "the ridge stand",
    "the valley stand",
  ),
  study(
    "night sky brightness",
    "the Dark Sky project",
    "project",
    "measure",
    "measured",
    "measuring",
    "night readings",
    "around a growing suburb",
    "brightness rose near new shopping centers",
    "the project proposed shielded street lamps",
    "rural readings changed very little",
    "it surveyed amateur astronomers",
    "the town center",
    "the county line",
  ),
  study(
    "rain gardens and runoff",
    "the Green Drainage office",
    "office",
    "monitor",
    "monitored",
    "monitoring",
    "storm drains",
    "beside new rain gardens",
    "runoff fell during moderate storms",
    "the office funded more curbside gardens",
    "streets without gardens flooded as before",
    "it tested water clarity",
    "the school street",
    "the market street",
  ),
  study(
    "handwriting and memory",
    "the Learning Sciences group",
    "group",
    "test",
    "tested",
    "testing",
    "student volunteers",
    "at two community colleges",
    "handwritten notes aided later recall",
    "the group suggested mixing note-taking methods",
    "typed notes captured more words but less recall",
    "it timed each study session",
    "the morning class",
    "the evening class",
  ),
  study(
    "historic ship timbers",
    "the Maritime Heritage unit",
    "unit",
    "catalog",
    "cataloged",
    "cataloging",
    "hull timbers",
    "from a harbor wreck",
    "the oak came from inland forests",
    "the unit revised its map of old trade routes",
    "records had pointed to coastal suppliers",
    "it dated the iron fittings",
    "the bow section",
    "the stern section",
  ),
  study(
    "school garden lessons",
    "the Young Growers program",
    "program",
    "survey",
    "surveyed",
    "surveying",
    "fifth graders",
    "at participating schools",
    "students reported eating more vegetables",
    "the program expanded its cooking lessons",
    "nonparticipating classes reported no change",
    "it interviewed classroom teachers",
    "the north campus",
    "the south campus",
  ),
  study(
    "wind and bird migration",
    "the Flyway Radar team",
    "team",
    "track",
    "tracked",
    "tracking",
    "migrating flocks",
    "over a coastal ridge",
    "flocks flew lower on windy nights",
    "the team recommended pausing turbines on those nights",
    "calm nights kept flocks far above the blades",
    "it recorded flock sizes",
    "the ridge crest",
    "the coastal flat",
  ),
  study(
    "reused building bricks",
    "the Circular Materials lab",
    "lab",
    "test",
    "tested",
    "testing",
    "salvaged bricks",
    "from demolished warehouses",
    "most bricks met current strength standards",
    "the lab published guidance for builders",
    "the weakest bricks came from damp basements",
    "it estimated carbon savings",
    "the first warehouse",
    "the second warehouse",
  ),
  study(
    "public piano use",
    "the Street Music collective",
    "collective",
    "count",
    "counted",
    "counting",
    "impromptu performances",
    "at transit stations",
    "stations with benches drew longer visits",
    "the collective asked planners to add seating",
    "stations without seating saw brief visits",
    "it noted the most played styles",
    "the central station",
    "the harbor station",
  ),
  study(
    "tiny forest plantings",
    "the Pocket Woods project",
    "project",
    "survey",
    "surveyed",
    "surveying",
    "young saplings",
    "on vacant city lots",
    "dense planting improved survival",
    "the project adopted tighter spacing",
    "widely spaced saplings dried out faster",
    "it counted returning insects",
    "the corner lot",
    "the rail lot",
  ),
  study(
    "sea ice and seal pups",
    "the Polar Ecology crew",
    "crew",
    "photograph",
    "photographed",
    "photographing",
    "seal pups",
    "on spring ice floes",
    "pups weaned earlier on thinning ice",
    "the crew extended its aerial surveys",
    "thicker floes supported longer nursing",
    "it logged ice thickness",
    "the eastern floes",
    "the western floes",
  ),
  study(
    "museum audio guides",
    "the Visitor Studies office",
    "office",
    "track",
    "tracked",
    "tracking",
    "gallery visits",
    "at a history museum",
    "visitors using guides stayed longer",
    "the office added guides in more languages",
    "visitors without guides skipped many rooms",
    "it collected exit surveys",
    "the first gallery",
    "the final gallery",
  ),
  study(
    "pollen in lake mud",
    "the Paleoclimate unit",
    "unit",
    "sample",
    "sampled",
    "sampling",
    "sediment layers",
    "from a mountain lake",
    "pine pollen surged after a warm period",
    "the unit refined its regional climate timeline",
    "older layers were dominated by grasses",
    "it dated volcanic ash bands",
    "the shallow basin",
    "the deep basin",
  ),
  study(
    "shared e-scooter parking",
    "the Curbside Policy team",
    "team",
    "count",
    "counted",
    "counting",
    "parked scooters",
    "across downtown blocks",
    "marked zones reduced sidewalk clutter",
    "the team recommended more painted zones",
    "unmarked blocks remained crowded",
    "it interviewed wheelchair users",
    "the theater block",
    "the hospital block",
  ),
  study(
    "heritage apple varieties",
    "the Orchard Archive group",
    "group",
    "catalog",
    "cataloged",
    "cataloging",
    "apple trees",
    "in abandoned orchards",
    "several varieties resisted a common blight",
    "the group began grafting those trees",
    "commercial varieties suffered heavy losses",
    "it recorded harvest dates",
    "the hill orchard",
    "the creek orchard",
  ),
  study(
    "noise in hospital wards",
    "the Quiet Care team",
    "team",
    "measure",
    "measured",
    "measuring",
    "overnight sound levels",
    "in recovery wards",
    "alarms caused most nighttime peaks",
    "the team revised alarm settings",
    "wards with adjusted alarms stayed quieter",
    "it asked patients about sleep",
    "the east ward",
    "the west ward",
  ),
  study(
    "kelp farm habitats",
    "the Coastal Aquaculture lab",
    "lab",
    "survey",
    "surveyed",
    "surveying",
    "juvenile fish",
    "around kelp farm lines",
    "young fish gathered near the kelp",
    "the lab recommended spacing farms along the coast",
    "open water nearby held fewer fish",
    "it measured dissolved oxygen",
    "the inshore farm",
    "the offshore farm",
  ),
  study(
    "old radio archives",
    "the Sound Preservation unit",
    "unit",
    "catalog",
    "cataloged",
    "cataloging",
    "broadcast reels",
    "from a closed station",
    "many reels preserved local dialects",
    "the unit opened a public listening room",
    "printed station logs omitted those voices",
    "it restored damaged tape",
    "the news shelves",
    "the music shelves",
  ),
  study(
    "cool roofs in summer",
    "the Building Energy group",
    "group",
    "monitor",
    "monitored",
    "monitoring",
    "apartment roofs",
    "during a hot season",
    "reflective coatings lowered attic temperatures",
    "the group promoted coating grants",
    "dark roofs stayed far hotter",
    "it compared electric bills",
    "the coated building",
    "the uncoated building",
  ),
] as const;

const PEOPLE = [
  "Mara Lind",
  "Tomas Reyes",
  "Priya Nair",
  "Owen Adeyemi",
  "Sofia Marin",
  "Jun Park",
  "Leila Haddad",
  "Nina Kowal",
];
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

type Numbers = { n: number; year: number; x: number; gap: number; order: number; form: number };

function convention(
  r: Random,
  s: Study,
  pattern: number,
  { n, year }: Numbers,
  revised = false,
): Built {
  const opener = `In ${year}, ${s.group} ${s.past} ${n} ${s.item} ${s.place}`;
  const last = opener.split(" ").at(-1)!;
  const stem = opener.slice(0, -last.length);
  const first = s.finding.split(" ")[0]!;
  const person = r.pick(PEOPLE);
  const ask =
    "Which choice completes the text so that it conforms to the conventions of Standard English?";
  const make = (passage: string, right: string, wrong: string[], why: string): Built => ({
    ...choice(r, ask, right, wrong, why),
    passage,
  });
  switch (pattern % 10) {
    case 0:
      return make(
        `${stem}___ ${revised ? s.finding.slice(first.length).trimStart() : s.finding}.`,
        `${last}; ${first}`,
        [`${last}, ${first}`, `${last} ${first}`, `${last}, and, ${first}`],
        "A semicolon correctly joins two independent clauses.",
      );
    case 1:
      return make(
        `The ${n}-page ${year} report on ${s.topic} ___ now available to local residents.`,
        "is",
        ["are", "were", "have been"],
        'The singular subject "report" takes "is."',
      );
    case 2:
      return make(
        `After reviewing ${n} months of data from ${year}, ${s.group} published ___ findings in a regional journal.`,
        "its",
        ["it's", "their", "there"],
        `The singular ${s.noun} takes the possessive "its."`,
      );
    case 3:
      return make(
        `After ${s.ing} ${n} ${s.item} ${s.place} in ${year}, ___`,
        `${s.group} reported that ${s.finding}.`,
        [
          `the report stated that ${s.finding}.`,
          `${s.finding}, according to ${s.group}.`,
          `it was reported that ${s.finding}.`,
        ],
        `The ${s.noun} did the ${s.ing}, so it must follow the opening phrase.`,
      );
    case 4:
      if (revised)
        return make(
          `${person}, who participated in the study, presented the findings on ${s.topic} at a public meeting. The report, which was based on ${n} months of observations___ included an appendix detailing the methods.`,
          ",",
          [";", ":", "—"],
          "The closing comma completes the nonessential clause beginning with ‘which.’",
        );
      return make(
        `${person}___ a member of ${s.group}___ presented a ${n}-page report at a public meeting in ${year}.`,
        ", … ,",
        ["; … ;", "— … ,", ", … —"],
        "A matching pair of commas sets off the descriptive phrase.",
      );
    case 5:
      return make(
        `In ${year}, ${s.group} ___ ${n} ${s.item} ${s.place}.`,
        s.past,
        [`${s.base}s`, `will ${s.base}`, `is ${s.ing}`],
        `A completed action in ${year} calls for the past tense.`,
      );
    case 6:
      if (revised)
        return make(
          `The ${year} report concluded that ${s.finding}___ ${s.contrast}.`,
          "; however,",
          [", however,", "; however", ", however"],
          "A semicolon separates the independent clauses, and a comma follows the transition.",
        );
      return make(
        `In ${year}, ${s.group} found that ${s.finding}___ however___ ${s.contrast}.`,
        "; however,",
        [", however,", "; however", ", however"],
        "A semicolon joins the clauses, and a comma follows the transition.",
      );
    case 7:
      return make(
        `In ${year}, ${s.group}—a ${s.noun} devoted to ${s.topic}___ ${s.past} ${n} ${s.item} ${s.place}.`,
        "—",
        [",", ";", ":"],
        "A second dash must close the phrase opened by the first dash.",
      );
    case 8:
      return make(
        `The ${n}-page ${year} report compared two ${n % 2 ? "sites" : "locations"}___ ${s.a} and ${s.b}.`,
        ":",
        [";", " that", " which"],
        "A colon can introduce the items named by a complete clause.",
      );
    default:
      return make(
        `The ${n} ${s.item} that ${s.group} ${s.past} in ${year} ___ later described in a regional journal.`,
        "were",
        ["was", "being", "to be"],
        `The plural subject "${s.item}" needs the finite verb "were."`,
      );
  }
}

function transition(r: Random, s: Study, pattern: number, { n, year }: Numbers): Built {
  const prompt = "Which choice completes the text with the most logical transition?";
  const options = ["However", "Therefore", "Moreover", "For example"];
  const study = `After a ${n}-week study in ${year}, ${s.group} found that ${s.finding}.`;
  const [passage, right, why] =
    pattern % 3 === 0
      ? [`${study} ___, ${s.contrast}.`, "However", "The second sentence contrasts with the first."]
      : pattern % 3 === 1
        ? [`${study} ___, ${s.next}.`, "Therefore", "The second sentence is a result of the first."]
        : [
            `In ${year}, ${s.group} ${s.past} ${n} ${s.item} ${s.place}. ___, ${s.extra}.`,
            "Moreover",
            "The second sentence adds related work.",
          ];
  return {
    ...choice(
      r,
      prompt,
      right,
      options.filter((option) => option !== right),
      why,
    ),
    passage,
  };
}

function notes(r: Random, s: Study, pattern: number, { year, x, gap }: Numbers): Built {
  const y = x + gap;
  const a = cap(s.a);
  const b = cap(s.b);
  const studied = `${cap(s.group)} studied ${s.item} ${s.place} in ${year}.`;
  const passage = `While researching ${s.topic}, a student has taken the following notes:\n• ${studied}\n• Observations logged at ${s.a}: ${x}.\n• Observations logged at ${s.b}: ${y}.\n• Overall, ${s.finding}.`;
  const compare = pattern % 2 === 0;
  const right = compare
    ? `${b} had ${y} logged observations, ${gap} more than the ${x} at ${s.a}.`
    : `Studying ${s.item} ${s.place} in ${year}, ${s.group} found that ${s.finding}.`;
  return {
    ...choice(
      r,
      compare
        ? "The student wants to compare the two locations. Which choice most effectively uses relevant information from the notes?"
        : "The student wants to present the study's overall finding. Which choice most effectively uses relevant information from the notes?",
      right,
      [
        compare ? `Overall, ${s.finding}.` : `${a} had ${x} logged observations.`,
        studied,
        `${b} had ${y} logged observations.`,
      ],
      compare
        ? "Only this choice states both figures and how they differ."
        : "Only this choice gives the study and its overall result.",
    ),
    passage,
  };
}

function evidence(r: Random, s: Study, { n, year, x, gap, form, order }: Numbers): Built {
  const y = x + 6 + (gap % 15);
  const z = x + 1 + ((form + order) % (y - x - 1));
  const passage = `Over ${n} visits in ${year}, ${s.group} logged observations while studying ${s.item}. The graph shows the totals. A researcher claims that ${s.b} had the highest total of the three locations.`;
  return {
    ...choice(
      r,
      "Which choice most effectively uses data from the graph to support the researcher's claim?",
      `${cap(s.b)} had ${y}, compared with ${x} at ${s.a} and ${z} at the comparison site.`,
      [
        `${cap(s.a)} had ${x}, while the comparison site had ${z}.`,
        `The comparison site had ${z}, more than ${s.a}.`,
        `${cap(s.b)} and the comparison site together had ${y + z}.`,
      ],
      "It is the only choice comparing that location with both others.",
    ),
    passage,
    figure: {
      kind: "bars",
      title: "Observation totals",
      bars: [
        { label: cap(s.a.replace(/^the /, "")), value: x },
        { label: cap(s.b.replace(/^the /, "")), value: y },
        { label: "Comparison site", value: z },
      ],
    },
  };
}

type Scene = {
  frame?: "poem" | "play";
  subject?: string;
  text: (name: string) => string;
  truth: (name: string) => string;
  falses: ((name: string) => string)[];
  ending: string;
  word: string;
  meaning: string;
  wrongMeanings: string[];
};
const WRITERS = [
  "Mira",
  "Tomas",
  "Anika",
  "Rafael",
  "Lena",
  "Idris",
  "Noor",
  "Mateo",
  "Sana",
  "Elias",
  "Yuki",
  "Dara",
  "Kofi",
  "Ines",
  "Arjun",
  "Talia",
];
const MOMENTS = [
  "a rainy Tuesday in March",
  "the first cold morning of October",
  "a windless evening in June",
  "the last Sunday of winter",
  "a gray afternoon in November",
  "an early hour in April",
  "a humid night in August",
  "the morning after the fair",
  "a bright day in January",
  "the quiet end of September",
  "a stormy Friday in May",
  "the longest evening of July",
  "a foggy dawn in February",
  "the week before the harvest",
  "a mild night in December",
  "the first warm day of spring",
  "a dim morning in autumn",
  "the eve of the town festival",
  "a still noon in summer",
  "a snowy Thursday in January",
  "the hour before sunrise",
  "a blue evening in October",
  "a washed-out morning in April",
  "a slow Sunday in August",
  "the final night of the year",
];
const SCENES: Scene[] = [
  {
    text: (n) =>
      `${n} unfolded the letter for the third time, as though its words might have rearranged themselves overnight. They had not. ${n} set the page beside the cold tea and looked out at the empty road.`,
    truth: (n) => `${n} is struggling to accept what the letter says.`,
    falses: [
      (n) => `${n} has not yet read the letter.`,
      (n) => `${n} is eager to share happy news.`,
      (n) => `${n} is waiting for a visitor to bring more tea.`,
    ],
    ending: "It shows a turn from the letter toward a quiet sense of emptiness.",
    word: "set",
    meaning: "placed",
    wrongMeanings: ["hardened", "scheduled", "decided"],
  },
  {
    text: (n) =>
      `The storm had spent itself by dawn, and ${n} climbed the lighthouse stairs with a lantern no longer needed. Still, ${n} polished the great lens until it shone, for a promise to the sea did not end with fair weather.`,
    truth: (n) => `${n} regards the duty as lasting regardless of conditions.`,
    falses: [
      (n) => `${n} expects the storm to return within the hour.`,
      (n) => `${n} resents having to maintain the lighthouse.`,
      (n) => `${n} climbed the stairs to escape the rising water.`,
    ],
    ending: "It explains the devotion behind an apparently unnecessary task.",
    word: "spent",
    meaning: "exhausted",
    wrongMeanings: ["purchased", "passed", "paid"],
  },
  {
    text: (n) =>
      `Every vendor on Mill Street knew that ${n} would haggle over a single pear, then leave a coin on the counter for the child sweeping the floor.`,
    truth: (n) => `${n} is careful about small costs yet generous to others.`,
    falses: [
      (n) => `${n} is unknown to the vendors on Mill Street.`,
      (n) => `${n} refuses to spend money on anything.`,
      (n) => `${n} works alongside the child in the shop.`,
    ],
    ending: "It complicates the impression of thrift with an act of kindness.",
    word: "sweeping",
    meaning: "cleaning with a broom",
    wrongMeanings: ["extensive", "curving", "winning easily"],
  },
  {
    text: (n) =>
      `${n} had planned to clear the overgrown garden in a single afternoon. Instead, the hours went to a patch of wild mint, where ${n} kept kneeling to breathe it in, the shovel forgotten in the grass.`,
    truth: (n) => `${n} became absorbed in the garden rather than finishing the work.`,
    falses: [
      (n) => `${n} completed the planned work ahead of schedule.`,
      (n) => `${n} dislikes the smell of the mint.`,
      (n) => `${n} lost the shovel while digging.`,
    ],
    ending: "It shows how fully the original plan has been abandoned.",
    word: "clear",
    meaning: "remove the growth from",
    wrongMeanings: ["explain", "brighten", "jump over"],
  },
  {
    text: (n) =>
      `When the whistle sounded, ${n} lifted one hand, then lowered it before anyone on the departing train could notice. The platform emptied slowly around that unfinished gesture.`,
    truth: (n) => `${n} hesitates to show feeling openly.`,
    falses: [
      (n) => `${n} is boarding the departing train.`,
      (n) => `${n} is signaling the engineer to stop.`,
      (n) => `${n} did not know anyone on the train.`,
    ],
    ending: "It lingers on the gesture to emphasize what was left unexpressed.",
    word: "sounded",
    meaning: "was heard",
    wrongMeanings: ["seemed", "measured", "was healthy"],
  },
  {
    text: (n) =>
      `${n} ran a thumb along the finished chair and frowned at a flaw no customer would ever find. By lamplight the plane was out again, curling thin ribbons of wood onto the floor.`,
    truth: (n) => `${n} holds the work to an exacting personal standard.`,
    falses: [
      (n) => `${n} is responding to a customer's complaint.`,
      (n) => `${n} has decided to discard the chair.`,
      (n) => `${n} is learning woodworking for the first time.`,
    ],
    ending: "It shows that the small flaw is enough to restart the work.",
    word: "plane",
    meaning: "woodworking tool",
    wrongMeanings: ["aircraft", "flat surface", "level of thought"],
  },
  {
    text: (n) =>
      `The new teacher's name was still chalked crookedly on the board when ${n} arrived, and the room smelled of rain and pencil shavings. ${n} chose a desk by the window, close enough to the door to leave unnoticed.`,
    truth: (n) => `${n} feels unsure about remaining in the classroom.`,
    falses: [
      (n) => `${n} has attended this class for many years.`,
      (n) => `${n} wants to sit beside the teacher.`,
      (n) => `${n} wrote the name on the board.`,
    ],
    ending: "It reveals unease through a seemingly ordinary choice of seat.",
    word: "close",
    meaning: "near",
    wrongMeanings: ["shut", "careful", "finish"],
  },
  {
    text: (n) =>
      `${n} had rowed this bend of the river for forty years and still slowed at the willows, the way one slows when passing an old friend's house.`,
    truth: (n) => `${n} feels lasting affection for this stretch of river.`,
    falses: [
      (n) => `${n} is rowing the river for the first time.`,
      (n) => `${n} fears the current near the willows.`,
      (n) => `${n} is hurrying to reach a friend's house.`,
    ],
    ending: "It uses a comparison to convey warmth toward a familiar place.",
    word: "bend",
    meaning: "curve",
    wrongMeanings: ["stoop", "yield", "knot"],
  },
  {
    text: (n) =>
      `The recipe called for patience, and ${n} had brought only hunger. The bread came from the oven as dense as a doorstop, yet ${n} cut the first slice with great ceremony.`,
    truth: (n) => `${n} meets the disappointing result with good humor.`,
    falses: [
      (n) => `${n} followed the recipe with perfect care.`,
      (n) => `${n} throws the bread away in anger.`,
      (n) => `${n} is preparing the loaf for a formal banquet.`,
    ],
    ending: "It adds comic dignity to a small failure.",
    word: "called for",
    meaning: "required",
    wrongMeanings: ["telephoned", "named aloud", "shouted to"],
  },
  {
    text: (n) =>
      `Snow had erased the path to the barn, but ${n} walked it anyway, each step placed from memory rather than sight.`,
    truth: (n) => `${n} knows the route from long familiarity.`,
    falses: [
      (n) => `${n} has become lost in the snow.`,
      (n) => `${n} is seeing the barn for the first time.`,
      (n) => `${n} waits for the path to be cleared.`,
    ],
    ending: "It stresses how deeply the route has been learned.",
    word: "erased",
    meaning: "hidden from view",
    wrongMeanings: ["forgiven", "corrected", "scratched"],
  },
  {
    text: (n) =>
      `Long after the audience had gone, ${n} stood at the center of the stage and spoke the last line once more, softly, to the rows of folded seats.`,
    truth: (n) => `${n} is reluctant to let the performance end.`,
    falses: [
      (n) => `${n} is rehearsing for an audience that is still arriving.`,
      (n) => `${n} has forgotten the final line.`,
      (n) => `${n} is eager to leave the theater.`,
    ],
    ending: "It creates a mood of private farewell.",
    word: "folded",
    meaning: "closed flat",
    wrongMeanings: ["failed", "blended", "surrendered"],
  },
  {
    text: (n) =>
      `${n} traced the inked coastline with one finger, naming harbors never visited, and for a moment the small attic room seemed to tilt like the deck of a ship.`,
    truth: (n) => `${n} imagines journeys beyond the attic.`,
    falses: [
      (n) => `${n} has sailed to each of the harbors.`,
      (n) => `${n} is repairing a damaged ship.`,
      (n) => `${n} is afraid that the attic will collapse.`,
    ],
    ending: "It shows imagination briefly transforming an ordinary room.",
    word: "traced",
    meaning: "followed the line of",
    wrongMeanings: ["investigated", "located", "decorated"],
  },
  {
    frame: "poem",
    subject: "the speaker",
    text: () =>
      `The kettle hums its small domestic tune,\nand I, who swore I'd leave this house by June,\nam counting cups again, and setting two.`,
    truth: () => "The speaker remains attached to the home despite an earlier vow.",
    falses: [
      () => "The speaker has already moved far away.",
      () => "The speaker is annoyed by the sound of the kettle.",
      () => "The speaker is preparing a meal for a large gathering.",
    ],
    ending: "It reveals through a small action that the speaker has not left.",
    word: "swore",
    meaning: "promised firmly",
    wrongMeanings: ["cursed", "guessed", "hoped"],
  },
  {
    frame: "poem",
    subject: "the speaker",
    text: () =>
      `Low tide has left its ledger on the sand:\nshell, rope, a bottle no one's message filled.\nI read the debts the ocean could not pay.`,
    truth: () => "The speaker treats what the tide leaves behind as a kind of record.",
    falses: [
      () => "The speaker has found a message inside the bottle.",
      () => "The speaker is collecting shells to sell.",
      () => "The speaker fears the returning tide.",
    ],
    ending: "It extends the comparison of the shore to an account book.",
    word: "ledger",
    meaning: "record",
    wrongMeanings: ["shelf", "boundary", "loan"],
  },
  {
    frame: "poem",
    subject: "the speaker",
    text: () =>
      `All winter the orchard kept its counsel,\nbare arms raised against the white.\nNow one bud breaks the long agreement.`,
    truth: () => "The speaker sees the first bud as ending a long stillness.",
    falses: [
      () => "The speaker regrets that winter is ending.",
      () => "The speaker believes the orchard has died.",
      () => "The speaker is describing a harvest.",
    ],
    ending: "It marks a change from stillness to renewal.",
    word: "counsel",
    meaning: "silence",
    wrongMeanings: ["lawyer", "advice", "committee"],
  },
  {
    frame: "poem",
    subject: "the speaker",
    text: () =>
      `My father's coat still keeps the shape of him;\nI wear it to the gate and no farther,\nas if the road might ask me who I am.`,
    truth: () => "The speaker feels unsure about stepping into a father's place.",
    falses: [
      () => "The speaker is eager to travel far from home.",
      () => "The speaker has bought the coat recently.",
      () => "The speaker is waiting at the gate for a stranger.",
    ],
    ending: "It suggests hesitation about moving beyond what is familiar.",
    word: "keeps",
    meaning: "retains",
    wrongMeanings: ["guards", "delays", "celebrates"],
  },
  {
    frame: "play",
    subject: "Orsa",
    text: () =>
      `HALE: You might have told me the well was dry.\nORSA: And spoil the one hopeful morning you've had all year?`,
    truth: () => "Orsa withheld the news out of a wish to spare Hale.",
    falses: [
      () => "Orsa did not know that the well was dry.",
      () => "Orsa wants Hale to leave the farm.",
      () => "Orsa blames Hale for the dry well.",
    ],
    ending: "It reveals the motive behind Orsa's silence.",
    word: "spoil",
    meaning: "ruin",
    wrongMeanings: ["rot", "indulge", "steal"],
  },
  {
    frame: "play",
    subject: "Corin",
    text: () =>
      `VALE: The curtain rises in five minutes.\nCORIN: Then I have five minutes in which I am still nobody.`,
    truth: () => "Corin values a last moment before being seen by the public.",
    falses: [
      () => "Corin has forgotten when the show begins.",
      () => "Corin wants the performance to start sooner.",
      () => "Corin believes the show has been canceled.",
    ],
    ending: "It shows Corin's wish to hold on to the time before the performance.",
    word: "still",
    meaning: "even now",
    wrongMeanings: ["motionless", "quiet", "nevertheless"],
  },
];

function literary(r: Random, form: number, moduleNumber: 1 | 2): Built & { kind: number } {
  const scene = SCENES[(form + moduleNumber * 5) % SCENES.length]!;
  const name = WRITERS[(form * 3 + moduleNumber) % WRITERS.length]!;
  const moment = MOMENTS[(form + moduleNumber * 2) % MOMENTS.length]!;
  const kind = (form + moduleNumber) % 3;
  const who = scene.subject ?? name;
  const passage =
    scene.frame === "poem"
      ? `In this poem, set on ${moment}, the speaker reflects:\n${scene.text(name)}`
      : scene.frame === "play"
        ? `In this scene, set on ${moment}, two characters speak:\n${scene.text(name)}`
        : `It was ${moment}. ${scene.text(name)}`;
  const built =
    kind === 0
      ? choice(
          r,
          `Based on the text, what can most reasonably be inferred about ${who}?`,
          scene.truth(name),
          scene.falses.map((make) => make(name)),
          "The details of the text support this reading.",
        )
      : kind === 1
        ? choice(
            r,
            "Which choice best describes the function of the final line or sentence in the text?",
            scene.ending,
            [
              "It introduces a conflict between two people who have not yet met.",
              "It provides a detailed history of the setting.",
              "It reveals what will happen many years later.",
            ],
            "The closing line develops the moment described before it.",
          )
        : choice(
            r,
            `As used in the text, what does "${scene.word}" most nearly mean?`,
            scene.meaning,
            scene.wrongMeanings,
            `In this context, "${scene.word}" means "${scene.meaning}."`,
          );
  return { ...built, passage, kind };
}

type Word = { word: string; sense: number; noun: string; clue: (n: number) => string };
const words = (sense: number, noun: string, entries: [string, (n: number) => string][]): Word[] =>
  entries.map(([word, clue]) => ({ word, sense, noun, clue }));
const WORDS: Word[] = [
  ...words(0, "summary", [
    ["concise", (n) => `it covered all ${n} results in one short paragraph`],
    ["succinct", (n) => `it reduced ${n} pages of notes to a few plain sentences`],
    ["brief", (n) => `readers could finish its ${n} key points in about a minute`],
  ]),
  ...words(1, "method", [
    ["meticulous", (n) => `each of its ${n} measurements was checked twice`],
    ["rigorous", (n) => `all ${n} steps had to pass an independent review`],
    ["painstaking", (n) => `the researchers spent ${n} days labeling every sample by hand`],
  ]),
  ...words(2, "conclusion", [
    ["tentative", (n) => `the authors warned that ${n} further trials could change it`],
    ["provisional", (n) => `it would stand only until ${n} more sites were studied`],
    ["cautious", (n) => `the authors said ${n} results were too few to be certain`],
  ]),
  ...words(3, "result", [
    ["unexpected", (n) => `none of the ${n} specialists consulted had predicted it`],
    ["surprising", (n) => `it reversed what ${n} earlier forecasts had suggested`],
    ["unforeseen", (n) => `the ${n}-step plan had made no allowance for it`],
  ]),
  ...words(4, "pattern", [
    ["pervasive", (n) => `it appeared at every one of the ${n} sites`],
    ["widespread", (n) => `it was found across all ${n} districts`],
    ["ubiquitous", (n) => `not one of the ${n} samples lacked it`],
  ]),
  ...words(5, "effect", [
    ["transient", (n) => `it disappeared within ${n} minutes`],
    ["fleeting", (n) => `it could be detected for only ${n} seconds`],
    ["ephemeral", (n) => `it was gone ${n} hours after it began`],
  ]),
  ...words(6, "data", [
    ["inconsistent", (n) => `the ${n} readings pointed in different directions`],
    ["conflicting", (n) => `its ${n} sources disagreed with one another`],
    ["contradictory", (n) => `half of the ${n} entries undercut the other half`],
  ]),
  ...words(7, "advice", [
    ["practical", (n) => `its ${n} suggestions could be used the next day`],
    ["pragmatic", (n) => `it favored ${n} workable fixes over ideal ones`],
    ["actionable", (n) => `each of its ${n} points named a clear next step`],
  ]),
  ...words(8, "wording", [
    ["ambiguous", (n) => `its ${n} key terms could each be read in two ways`],
    ["vague", (n) => `it offered no specifics in any of its ${n} sections`],
    ["unclear", (n) => `${n} readers came away unsure of its meaning`],
  ]),
  ...words(9, "approach", [
    ["novel", (n) => `no earlier study had tried its ${n}-step design`],
    ["innovative", (n) => `it combined ${n} tools in a way never attempted before`],
    ["unprecedented", (n) => `nothing like it appeared in ${n} years of records`],
  ]),
  ...words(10, "finding", [
    ["durable", (n) => `it still held after ${n} years of new evidence`],
    ["enduring", (n) => `researchers were still citing it ${n} years later`],
    ["lasting", (n) => `its influence continued for ${n} more years`],
  ]),
  ...words(11, "change", [
    ["negligible", (n) => `it amounted to ${n} thousandths of a percent`],
    ["marginal", (n) => `it moved the total by only ${n} units in a million`],
    ["slight", (n) => `instruments could barely register its ${n}-point shift`],
  ]),
  ...words(12, "survey", [
    ["comprehensive", (n) => `it left out none of the ${n} regions`],
    ["exhaustive", (n) => `all ${n} archives were examined page by page`],
    ["thorough", (n) => `it reviewed every one of ${n} possible causes`],
  ]),
  ...words(13, "discovery", [
    ["pivotal", (n) => `the next ${n} studies were all built upon it`],
    ["crucial", (n) => `the ${n}-year project could not have continued without it`],
    ["decisive", (n) => `it settled a debate that had lasted ${n} years`],
  ]),
  ...words(14, "discussion", [
    ["impartial", (n) => `it favored none of the ${n} competing views`],
    ["balanced", (n) => `it gave equal space to all ${n} positions`],
    ["objective", (n) => `it judged the ${n} claims by evidence alone`],
  ]),
  ...words(15, "material", [
    ["redundant", (n) => `its ${n} appendices only restated the main text`],
    ["repetitive", (n) => `the same point recurred ${n} times`],
    ["superfluous", (n) => `removing its ${n} extra pages changed nothing`],
  ]),
];

const ADVANCED_WORDS = [
  "laconic",
  "scrupulous",
  "equivocal",
  "anomalous",
  "omnipresent",
  "evanescent",
  "discordant",
  "utilitarian",
  "nebulous",
  "groundbreaking",
  "abiding",
  "infinitesimal",
  "encyclopedic",
  "seminal",
  "dispassionate",
  "extraneous",
];

function vocabulary(
  r: Random,
  s: Study,
  { n, year, form, order }: Numbers,
  moduleNumber: 1 | 2,
  advanced: boolean,
): Built {
  const item = WORDS[(form * 8 + (moduleNumber - 1) * 4 + order) % WORDS.length]!;
  const right = advanced ? ADVANCED_WORDS[item.sense]! : item.word;
  const wrong: string[] = [];
  while (wrong.length < 3) {
    const other = r.pick(WORDS);
    const word = advanced ? ADVANCED_WORDS[other.sense]! : other.word;
    if (other.sense !== item.sense && !wrong.includes(word)) wrong.push(word);
  }
  return {
    ...choice(
      r,
      "Which choice completes the text with the most logical and precise word or phrase?",
      right,
      wrong,
      `The clue after the colon shows that "${right}" fits the ${item.noun}.`,
    ),
    passage: `The ${item.noun} in the ${year} report from ${s.group} was ___: ${item.clue(n)}.`,
  };
}

const READING_SKILLS = [
  "Central Ideas and Details",
  "Text Structure and Purpose",
  "Inferences",
  "Central Ideas and Details",
  "Command of Evidence",
  "Text Structure and Purpose",
  "Command of Evidence",
  "Cross-Text Connections",
  "Inferences",
] as const;
const ADVANCED_READING_KINDS = [8, 2, 7, 6, 1, 8, 4, 2];

function reading(
  r: Random,
  s: Study,
  kind: number,
  { n, year }: Numbers,
  advanced: boolean,
): Built {
  const lead = advanced
    ? `Earlier accounts of ${s.topic} relied largely on scattered observations, which made firm comparisons difficult. `
    : "";
  const method = `In ${year}, ${s.group} ${s.past} ${n} ${s.item} ${s.place}.`;
  const core = `${lead}${method} The work showed that ${s.finding}. By comparison, ${s.contrast}. In response, ${s.next}.`;
  const build = (
    passage: string,
    prompt: string,
    right: string,
    wrong: string[],
    why: string,
  ): Built => ({
    ...choice(r, prompt, right, wrong, why),
    passage,
  });
  switch (kind % 9) {
    case 0:
      return build(
        core,
        "Which choice best states the main idea of the text?",
        `A study of ${s.item} found that ${s.finding}, and that result prompted a response.`,
        [
          `Researchers have stopped studying ${s.topic} because the results were unclear.`,
          `The main purpose of the study was to criticize earlier work on ${s.topic}.`,
          `${cap(s.group)} found no meaningful differences in its ${n} cases.`,
        ],
        "This choice captures both the finding and what followed from it.",
      );
    case 1:
      return build(
        `${lead}${method} The work showed that ${s.finding}. By comparison, ${s.contrast}.`,
        'Which choice best describes the function of the sentence beginning "By comparison"?',
        "It presents a contrast that sharpens the finding stated before it.",
        [
          "It questions whether the study was conducted properly.",
          "It describes the equipment the researchers used.",
          "It explains why the study was first funded.",
        ],
        "The sentence sets a contrasting case beside the finding.",
      );
    case 2:
      return build(
        `${lead}${method} In each of ${n} weekly checks, the total at ${s.b} was higher than the total at ${s.a}. Based on these checks, it can most reasonably be inferred that ___`,
        "Which choice most logically completes the text?",
        "the difference between the two locations was not limited to a single week.",
        [
          `${s.a} will have the higher total in the coming year.`,
          `${s.a} had the higher total in at least one weekly check.`,
          `${s.group} studied only one location.`,
        ],
        `${cap(s.b)} led in every check, so the gap persisted across weeks.`,
      );
    case 3:
      return build(
        core,
        `According to the text, what led to this outcome: ${s.next}?`,
        `The discovery that ${s.finding}`,
        [
          `The fact that ${s.extra.replace(/^it /, `${s.group} `)}`,
          `A request to end the study after ${n} cases`,
          `A decision to stop studying ${s.place.replace(/^(along|across|in|on|at|near|beside|around|over|from|during|beneath|below) /, "")}`,
        ],
        "The text says the response came after that finding.",
      );
    case 4:
      return build(
        `${lead}${method} The work showed that ${s.finding}. A researcher concludes that this result is not specific to one location.`,
        "Which finding, if true, would most directly support the researcher's conclusion?",
        `Repeating the work at both ${s.a} and ${s.b} produced the same result.`,
        [
          `The full report on the work ran to ${n} pages.`,
          `${cap(s.group)} added new staff after ${year}.`,
          `The result appeared at ${s.a} but not at ${s.b}.`,
        ],
        "Matching results at both places show the pattern is not local.",
      );
    case 5:
      return build(
        core,
        "Which choice best describes the overall structure of the text?",
        "It describes a study, reports its result and a contrast, and then notes a response.",
        [
          "It states a theory and then rejects it with a personal story.",
          "It lists several unrelated studies in order of their dates.",
          "It compares two opposing explanations and declares neither correct.",
        ],
        "The sentences move from study to result to contrast to response.",
      );
    case 6:
      return build(
        `${lead}${method} ${cap(s.group)} claims that across this area, ${s.finding}.`,
        "Which finding, if true, would most directly weaken the claim?",
        `A larger follow-up study ${s.place} found no such pattern.`,
        [
          `The ${n} cases were recorded by trained staff.`,
          `Similar work has been praised by other researchers.`,
          `${cap(s.group)} plans to publish more results after ${year}.`,
        ],
        "A larger study without the pattern directly undercuts the claim.",
      );
    case 8:
      return build(
        `${lead}${method} The work showed that ${s.finding}. By comparison, ${s.contrast}. Taken together, these observations suggest that ___`,
        "Which choice most logically completes the text?",
        "the outcome depended on conditions that differed among the cases studied.",
        [
          "the same outcome would occur in every possible setting.",
          `${s.group} recorded its observations incorrectly.`,
          `no further research on ${s.topic} is needed.`,
        ],
        "The contrast shows that the result varied with conditions, without overclaiming.",
      );
    default:
      return build(
        `Text 1\n${method} The work showed that ${s.finding}, and many observers treated the question as settled.\n\nText 2\nA study of only ${n} ${s.item} can reveal a promising pattern, but one season of work cannot show that the pattern will last. Similar studies should be repeated before firm conclusions are drawn.`,
        "Based on the texts, how would the author of Text 2 most likely respond to the observers in Text 1?",
        "By cautioning that the result should be confirmed through repeated study",
        [
          `By insisting that ${s.group} recorded its numbers incorrectly`,
          `By agreeing that no further work on ${s.topic} is needed`,
          `By arguing that ${s.item} are not worth studying`,
        ],
        "Text 2 accepts the pattern as promising but calls for repetition.",
      );
  }
}

const HARD_COMPREHENSION = HARD_ENGLISH_BATCH.filter(
  (q) => q.skill === "Inferences" || q.skill === "Cross-Text Connections",
);

export function blendDynamicEnglish(
  base: ExamQuestion[],
  seed: number,
  moduleNumber: 1 | 2,
  categoryOf: (question: ExamQuestion) => number,
  hardRoute = false,
  revised = false,
) {
  const form = dynamicFormNumber(seed);
  const seen = [0, 0, 0, 0, 0];
  return base.map((question, slot) => {
    const category = categoryOf(question);
    const order = seen[category]!++;
    const s = STUDIES[(form * 11 + slot + (moduleNumber - 1) * 27) % STUDIES.length]!;
    const r = random(mix(form, moduleNumber, slot, 97));
    const pattern = form + order + moduleNumber;
    const numbers: Numbers = {
      n: 11 + ((form + slot * 7) % 86),
      year: 2001 + (form % 24),
      x: 14 + ((form + order * 5 + moduleNumber) % 47),
      gap: 4 + ((form + order * 3) % 29),
      order,
      form,
    };
    const advanced = question.difficulty === "advanced";
    const turn = (form + order + moduleNumber * 5) % 8;
    const kind = advanced ? ADVANCED_READING_KINDS[turn]! : turn;
    const id = `dyn-rw-${category}-f${form}-m${moduleNumber}-${slot}${revised ? "-r12" : ""}`;
    if (revised && category === 4 && order === 2) {
      const n = 2 * form + moduleNumber - 1;
      const reviewed =
        form % 3 === 0
          ? VARIED_STUDENT_NOTES[(form + moduleNumber) % VARIED_STUDENT_NOTES.length]!
          : STUDENT_NOTES_BANK[n % STUDENT_NOTES_BANK.length]!;
      return {
        ...reviewed,
        id: id + "-reviewed",
        difficulty: hardRoute ? "advanced" : "standard",
      } as ExamQuestion;
    }
    if (revised && hardRoute && form % 3 === 1 && category === 1 && order === 7) {
      const curated = HARD_COMPREHENSION[Math.floor(form / 3) % HARD_COMPREHENSION.length]!;
      return { ...curated, id: id + "-reviewed" };
    }
    let skill = question.skill;
    let built: Built;
    if (category === 0) built = vocabulary(r, s, numbers, moduleNumber, advanced);
    else if (category === 2) built = convention(r, s, pattern, numbers, revised);
    else if (category === 3) built = transition(r, s, pattern, numbers);
    else if (category === 4) built = notes(r, s, pattern, numbers);
    else if (order === 0) {
      const { kind: literaryKind, ...scene } = literary(r, form, moduleNumber);
      built = scene;
      skill = ["Inferences", "Text Structure and Purpose", "Words in Context"][literaryKind]!;
    } else if (order === 1) {
      built = evidence(r, s, numbers);
      skill = "Command of Evidence";
    } else {
      built = reading(r, s, kind, numbers, advanced);
      skill = READING_SKILLS[kind]!;
    }
    return {
      ...built,
      id,
      section: "rw" as const,
      skill,
      passage: built.passage ?? "",
      difficulty:
        revised && category >= 2 && category <= 3 && !hardRoute ? "standard" : question.difficulty,
    };
  });
}
