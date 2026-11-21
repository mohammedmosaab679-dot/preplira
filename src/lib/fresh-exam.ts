import type { ExamQuestion } from "./exam-bank";
import { STUDIES, type Study } from "./dynamic-exam";
import {
  FRESH_MATH_ONE,
  freshConvention,
  freshNotes,
  freshTransition,
  freshVocabulary,
} from "./fresh-exam-parts";
import { assumption, PASSAGE_FRAMES, type PassageInputs } from "./fresh-passages";

/**
 * "New Questions" exams. Module 1 reuses the original generators on separate form
 * numbers. Module 2 adds long-passage English and multi-step Math written only for
 * this collection. Every question's wording and numbers come from its exam number.
 */
export const FRESH_EXAM_COUNT = 200;
export const FRESH_FORM_OFFSET = 5000;
export const freshForm = (seed: number) => Math.floor(Math.abs(seed) / 104729);

type Random = { int: (min: number, max: number) => number; pick: <T>(items: readonly T[]) => T };
function random(seed: number): Random {
  let state = seed >>> 0 || 1;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state ^ (state >>> 15)) >>> 0;
  };
  for (let i = 0; i < 6; i++) next();
  return {
    int: (min, max) => min + (next() % (max - min + 1)),
    pick: (items) => items[next() % items.length]!,
  };
}
function radix(k: number): Random {
  let rest = k;
  const int = (min: number, max: number) => {
    const size = max - min + 1;
    if (size <= 1) return min;
    const digit = rest % size;
    rest = Math.floor(rest / size);
    return min + digit;
  };
  return { int, pick: (items) => items[int(0, items.length - 1)]! };
}
const mix = (...parts: number[]) =>
  parts.reduce((hash, part) => (Math.imul(hash ^ part, 16777619) + 2166136261) >>> 0, 2166136261);
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fraction = (top: number, bottom: number) => {
  const d = gcd(top, bottom) * (bottom < 0 ? -1 : 1);
  return bottom / d === 1 ? String(top / d) : `${top / d}/${bottom / d}`;
};
const signed = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const round = (n: number, places = 2) => Number(n.toFixed(places));

type Draft = {
  passage?: string;
  prompt: string;
  answer: number | string;
  wrong: (number | string)[];
  explanation: string;
};

function toQuestion(
  draft: Draft,
  r: Random,
  base: Pick<ExamQuestion, "id" | "section" | "skill">,
  typed: boolean,
  difficulty: ExamQuestion["difficulty"] = "advanced",
): ExamQuestion {
  const answerText = String(draft.answer);
  const common = {
    ...base,
    passage: draft.passage ?? "",
    prompt: draft.prompt,
    explanation: draft.explanation,
    difficulty,
  };
  if (typed && /^-?\d+(\.\d+)?$|^-?\d+\/\d+$/.test(answerText)) {
    return { ...common, choices: [], answer: answerText, input: "number" };
  }
  const options = [answerText];
  for (const item of draft.wrong) {
    let text = String(item);
    for (let bump = 1; options.includes(text); bump++) {
      text = typeof item === "number" ? String(round(item + bump, 3)) : `${item} (${bump})`;
    }
    options.push(text);
  }
  for (let i = 3; i > 0; i--) {
    const j = r.int(0, i);
    [options[i], options[j]] = [options[j]!, options[i]!];
  }
  return {
    ...common,
    choices: options,
    answer: String(options.indexOf(answerText)),
    input: "choice",
  };
}

// ---------- Math Module 2: multi-step questions ----------

type MathFamily = {
  id: string;
  skill:
    "Algebra" | "Advanced Math" | "Problem-Solving and Data Analysis" | "Geometry and Trigonometry";
  make: (r: Random) => Draft;
};
const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const;

const MULTI_STEP: MathFamily[] = [];
MULTI_STEP.push(
  {
    id: "exponent-substitution",
    skill: "Advanced Math",
    make: (r) => {
      const u = r.int(0, 7),
        v = u + r.int(1, 6),
        ask = r.int(0, 2),
        form = r.int(0, 1),
        p = 2 ** u,
        q = 2 ** v;
      const lead = form ? "2^(2x)" : "4^x";
      const question = [
        "the sum of all solutions",
        "the product of all solutions",
        "the greatest solution",
      ][ask]!;
      const answer = [u + v, u * v, v][ask]!;
      return {
        prompt: `What is ${question} to the equation ${lead} − ${p + q}(2^x) + ${p * q} = 0?`,
        answer,
        wrong: [
          ...new Set([p + q, u + v + 1, u * v + v, v + 1, p, q].filter((n) => n !== answer)),
        ].slice(0, 3),
        explanation: `Let w = 2^x, so ${lead} = w². Then w² − ${p + q}w + ${p * q} = (w − ${p})(w − ${q}) = 0, so 2^x = ${p} or ${q} and x = ${u} or ${v}. The requested value is ${answer}.`,
      };
    },
  },
  {
    id: "tangent-triangle",
    skill: "Advanced Math",
    make: (r) => {
      const half = r.int(1, 8),
        m = 2 * half,
        p = -(half * half + r.int(1, 60));
      const c = p - half * half;
      const area = (c * c) / (2 * m);
      return {
        prompt: `The line y = ${m}x + c, where c is a constant, is tangent to the parabola y = x² ${signed(p)}. What is the area of the triangle formed by this line and the two coordinate axes? (Round to the nearest hundredth if necessary.)`,
        answer: round(area),
        wrong: [round(area * 2), Math.abs(c), round((c * c) / m)],
        explanation: `Setting x² ${signed(p)} = ${m}x + c gives x² − ${m}x + (${p} − c) = 0, which has one solution when ${m * m} − 4(${p} − c) = 0, so c = ${c}. The intercepts are (0, ${c}) and (${round(-c / m, 3)}, 0), so the area is ${round(area)}.`,
      };
    },
  },
  {
    id: "chord-center-area",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const [a, b, c] = r.pick(triples),
        k = r.int(1, 4),
        h = r.int(-8, 8),
        v = r.int(-8, 8);
      return {
        prompt: `The circle (x ${signed(-h)})² + (y ${signed(-v)})² = ${(c * k) ** 2} is intersected by the line y = ${v - a * k} at points P and Q. Point C is the center of the circle. What is the area of triangle CPQ?`,
        answer: a * b * k * k,
        wrong: [2 * a * b * k * k, b * c * k * k, (a * c * k * k) / 2],
        explanation: `The line is ${a * k} below the center, so PQ = 2√(${(c * k) ** 2} − ${(a * k) ** 2}) = ${2 * b * k}. Area = ½ × ${2 * b * k} × ${a * k}.`,
      };
    },
  },
  {
    id: "two-investments",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const total = 1000 * r.int(4, 30),
        low = r.pick([2, 3, 4] as const),
        high = low + r.pick([2, 3, 4] as const);
      const atLow = 500 * r.int(2, total / 500 - 2);
      const interest = (atLow * low + (total - atLow) * high) / 100;
      return {
        prompt: `An investor splits $${total} between two accounts. One earns ${low}% simple interest per year and the other earns ${high}%. After one year, the total interest earned is $${interest}. How much, in dollars, was invested at ${low}%?`,
        answer: atLow,
        wrong: [total - atLow, round((interest * 100) / high), total / 2],
        explanation: `${low / 100}x + ${high / 100}(${total} − x) = ${interest}, so x = ${atLow}.`,
      };
    },
  },
  {
    id: "rebound-distance",
    skill: "Advanced Math",
    make: (r) => {
      const h = 16 * r.int(2, 40),
        bounces = r.int(3, 6),
        peak = r.int(0, 1);
      let distance = h;
      for (let n = 1; n < bounces; n++) distance += 2 * h * 0.5 ** n;
      if (peak) distance += h * 0.5 ** bounces;
      const nth = ["", "", "", "third", "fourth", "fifth", "sixth"][bounces];
      const moment = peak
        ? `reaches the top of its rebound after hitting the ground for the ${nth} time`
        : `hits the ground for the ${nth} time`;
      return {
        prompt: `A ball is dropped from a height of ${h} centimeters. Each time it hits the ground, it rebounds to half the height of its previous fall. What is the total vertical distance, in centimeters, the ball has traveled when it ${moment}?`,
        answer: distance,
        wrong: [
          h * 2,
          distance - h / 2 ** (bounces - 1),
          h + h / 2 + h / 4 + (peak ? 0 : h / 8),
        ].filter((n) => n !== distance),
        explanation: `Add the first drop of ${h}, twice each completed rebound height${peak ? ", and the final rise of " + h * 0.5 ** bounces : ""}: ${distance}.`,
      };
    },
  },
  {
    id: "infinite-system-sum",
    skill: "Algebra",
    make: (r) => {
      const p = r.int(2, 9),
        q = r.int(2, 9),
        c = r.int(3, 40),
        s = r.int(2, 7);
      return {
        prompt: `In the system ${p}x + ${q}y = ${c} and kx + ${q * s}y = m, k and m are constants. If the system has infinitely many solutions, what is the value of k + m?`,
        answer: s * p + s * c,
        wrong: [s * p, s * c, p + c],
        explanation: `The second equation must be ${s} times the first, so k = ${s * p} and m = ${s * c}.`,
      };
    },
  },
  {
    id: "system-expression",
    skill: "Algebra",
    make: (r) => {
      const x = r.int(2, 19),
        y = r.int(1, 17),
        a = x + 2 * y,
        b = 3 * x - y;
      return {
        prompt: `If x + 2y = ${a} and 3x − y = ${b}, what is the value of x² − y²?`,
        answer: x * x - y * y,
        wrong: [(x - y) ** 2, a * b, x * x + y * y],
        explanation: `Solve the system: x = ${x}, y = ${y}. Then x² − y² = ${x * x - y * y}.`,
      };
    },
  },
  {
    id: "single-solution-root",
    skill: "Advanced Math",
    make: (r) => {
      const p = r.int(2, 9),
        s = r.int(2, 30);
      return {
        prompt: `The equation ${p}x² + bx + ${p * s * s} = 0, where b is a positive constant, has exactly one real solution. What is that solution?`,
        answer: -s,
        wrong: [s, -2 * s, -(p * s)],
        explanation: `One solution requires b² = 4(${p})(${p * s * s}), so b = ${2 * p * s}. The solution is −b/(2·${p}) = ${-s}.`,
      };
    },
  },
  {
    id: "growth-backsolve",
    skill: "Advanced Math",
    make: (r) => {
      const rate = r.pick([10, 20, 25, 50] as const),
        start = 400 * r.int(2, 60),
        t = r.int(3, 4);
      const after2 = (start * (100 + rate) ** 2) / 10000;
      const later = start * ((100 + rate) / 100) ** t;
      return {
        prompt: `The value of a collection increases by ${rate}% each year. Two years after it was first appraised, it was worth $${after2}. To the nearest dollar, what was it worth ${t} years after it was first appraised?`,
        answer: Math.round(later),
        wrong: [
          Math.round(after2 * (1 + (rate * (t - 2)) / 100)),
          start,
          Math.round(later * (1 + rate / 100)),
        ],
        explanation: `The original value was $${start}; multiply by ${(100 + rate) / 100} a total of ${t} times.`,
      };
    },
  },
  {
    id: "chord-length",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const [a, b, c] = r.pick(triples),
        k = r.int(1, 3),
        h = r.int(-9, 9),
        v = r.int(-9, 9);
      return {
        prompt: `A circle in the xy-plane has equation (x ${signed(-h)})² + (y ${signed(-v)})² = ${(c * k) ** 2}. The line y = ${v + a * k} intersects the circle at two points. What is the distance between those two points?`,
        answer: 2 * b * k,
        wrong: [b * k, 2 * c * k, 2 * a * k],
        explanation: `The line is ${a * k} units from the center, so half the chord is √(${(c * k) ** 2} − ${(a * k) ** 2}) = ${b * k}.`,
      };
    },
  },
  {
    id: "tangent-slope",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const [a, b, c] = r.pick(triples),
        h = r.int(-8, 8),
        v = r.int(-8, 8);
      const px = h + a,
        py = v + b;
      return {
        prompt: `A circle has center (${h}, ${v}) and passes through the point (${px}, ${py}). What is the slope of the line tangent to the circle at (${px}, ${py})?`,
        answer: fraction(-a, b),
        wrong: [fraction(b, a), fraction(a, b), fraction(-b, a)],
        explanation: `The radius has slope ${fraction(b, a)}; the tangent is perpendicular, with slope ${fraction(-a, b)}. The radius is ${c}.`,
      };
    },
  },
  {
    id: "trapezoid-from-similarity",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const q = r.int(3, 7),
        p = r.int(1, q - 1),
        unit = r.int(2, 40),
        area = q * q * unit;
      return {
        prompt: `Triangle ABC has an area of ${area} square units. Point D lies on AB and point E lies on AC so that DE is parallel to BC and AD/AB = ${p}/${q}. What is the area of quadrilateral DBCE, in square units?`,
        answer: area - p * p * unit,
        wrong: [area - p * q * unit, p * p * unit, (area * (q - p)) / q],
        explanation: `Triangle ADE has area ${area} × (${p}/${q})² = ${p * p * unit}, so DBCE has area ${area - p * p * unit}.`,
      };
    },
  },
  {
    id: "cylinder-change",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const up = r.pick([10, 20, 30, 50] as const),
        down = r.pick([10, 20, 25, 40] as const),
        radius = r.int(2, 30),
        height = r.int(5, 40);
      const factor = ((100 + up) / 100) ** 2 * ((100 - down) / 100);
      return {
        prompt: `A right circular cylinder has a radius of ${radius} centimeters and a height of ${height} centimeters. Its radius is increased by ${up}%, and its height is decreased by ${down}%. By what percent does the volume of the cylinder change? (Enter a negative number for a decrease, rounded to the nearest tenth.)`,
        answer: round((factor - 1) * 100, 1),
        wrong: [
          up - down,
          2 * up - down,
          round((((100 + up) / 100) * ((100 - down) / 100) - 1) * 100, 1),
        ],
        explanation: `Volume scales by ${(100 + up) / 100}² × ${(100 - down) / 100} = ${round(factor, 4)}.`,
      };
    },
  },
  {
    id: "composition-solve",
    skill: "Advanced Math",
    make: (r) => {
      const a = r.int(2, 6),
        x = r.int(1, 9),
        b = r.int(1 - a * x, 9),
        c = r.int(1, 30),
        d = (a * x + b) ** 2 - c;
      return {
        prompt: `The functions f and g are defined by f(x) = ${a}x ${signed(b)} and g(x) = x² − ${c}. What is the positive value of x for which g(f(x)) = ${d} and f(x) > 0?`,
        answer: x,
        wrong: [a * x + b, x + 1, -x],
        explanation: `g(f(x)) = ${d} gives f(x)² = ${d + c}, so f(x) = ${a * x + b} and x = ${x}.`,
      };
    },
  },
  {
    id: "pipes",
    skill: "Algebra",
    make: (r) => {
      const [a, b, c] = r.pick([
        [6, 3, 4],
        [4, 6, 12],
        [10, 15, 30],
        [3, 6, 4],
        [8, 12, 24],
        [5, 20, 10],
      ] as const);
      const scale = r.int(1, 6),
        liters = 100 * r.int(2, 40);
      const together = 1 / (1 / (a * scale) + 1 / (b * scale) - 1 / (c * scale));
      return {
        prompt: `Pump A can fill a ${liters}-liter tank in ${a * scale} hours and pump B can fill it in ${b * scale} hours. A drain can empty the full tank in ${c * scale} hours. If the tank starts empty and both pumps and the drain run together, how many hours will it take to fill the tank?`,
        answer: round(together),
        wrong: [
          round(1 / (1 / (a * scale) + 1 / (b * scale))),
          (a + b) * scale,
          round(together + scale),
        ],
        explanation: `The combined rate is 1/${a * scale} + 1/${b * scale} − 1/${c * scale}; its reciprocal is ${round(together)}.`,
      };
    },
  },
  {
    id: "complementary-trig",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const [a, b, c] = r.pick(triples),
        k = r.int(2, 60);
      return {
        prompt: `In right triangle JKL, angle K is the right angle, sin(J) = ${a}/${c}, and the hypotenuse JL is ${c * k}. What is the perimeter of triangle JKL?`,
        answer: (a + b + c) * k,
        wrong: [(a + c) * k, (a + b) * k, a + b + c],
        explanation: `The legs are ${a * k} and ${b * k}; add the hypotenuse ${c * k}.`,
      };
    },
  },
  {
    id: "decay-threshold",
    skill: "Advanced Math",
    make: (r) => {
      const start = 100 * r.int(20, 90),
        rate = r.pick([10, 15, 20, 25] as const),
        limit = Math.round(start * r.pick([0.4, 0.5, 0.3] as const));
      let years = 0;
      for (let value = start; value >= limit; value *= 1 - rate / 100) years++;
      return {
        prompt: `A machine is worth $${start} when new, and its value decreases by ${rate}% each year. After how many whole years will its value first be less than $${limit}?`,
        answer: years,
        wrong: [years - 1, years + 1, Math.ceil((start - limit) / ((start * rate) / 100))],
        explanation: `Multiply by ${1 - rate / 100} each year until the value drops below $${limit}: that happens after year ${years}.`,
      };
    },
  },
  {
    id: "parabola-intercepts",
    skill: "Advanced Math",
    make: (r) => {
      const a = r.int(1, 4),
        s = r.int(2, 9),
        h = r.int(-6, 6),
        k = a * s * s;
      return {
        prompt: `The graph of y = −${a}(x ${signed(-h)})² + ${k} crosses the x-axis at two points. What is the distance between them?`,
        answer: 2 * s,
        wrong: [s, 2 * s * a, k],
        explanation: `Set y = 0: (x ${signed(-h)})² = ${s * s}, so x = ${h} ± ${s}.`,
      };
    },
  },
  {
    id: "alloy-mix",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const low = 10 * r.int(1, 4),
        high = low + 10 * r.int(2, 5),
        target = low + 10,
        total = 10 * r.int(2, 40);
      const heavy = (total * (target - low)) / (high - low);
      return {
        prompt: `A chemist mixes a ${low}% acid solution with a ${high}% acid solution to make ${total} liters of a ${target}% solution. How many liters of the ${high}% solution are used?`,
        answer: round(heavy),
        wrong: [round(total - heavy), round(total / 2), round((total * target) / high)],
        explanation: `${low}%(${total} − h) + ${high}%h = ${target}%(${total}); solve for h.`,
      };
    },
  },
  {
    id: "cubic-root-product",
    skill: "Advanced Math",
    make: (r) => {
      const p = r.int(1, 6),
        q = -r.int(1, 7),
        s = r.int(2, 8);
      const B = -(p + q + s),
        C = p * q + q * s + p * s,
        D = -p * q * s;
      return {
        prompt: `The polynomial x³ ${signed(B)}x² ${signed(C)}x ${signed(D)} has x − ${p} as a factor. What is the product of its other two roots?`,
        answer: q * s,
        wrong: [-(q * s), q + s, D],
        explanation: `The product of all three roots is ${-D}; divide by ${p} to get ${q * s}.`,
      };
    },
  },
  {
    id: "inscribed-arc",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const angle = 9 * r.int(2, 9),
        radius = r.int(2, 60);
      return {
        prompt: `An inscribed angle in a circle of radius ${radius} measures ${angle}°. What is the length of the arc it intercepts?`,
        answer: `${fraction(angle * radius, 90)}π`,
        wrong: [
          `${fraction(angle * radius, 180)}π`,
          `${fraction(angle * radius, 45)}π`,
          `${fraction(2 * angle, 360)}π`,
        ],
        explanation: `The intercepted arc measures ${2 * angle}°, so its length is ${2 * angle}/360 × 2π(${radius}).`,
      };
    },
  },
  {
    id: "conditional-share",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const n = 400 * r.int(1, 6),
        bio = r.pick([40, 50, 60] as const),
        both = r.pick([25, 50, 75] as const),
        chemOnly = 10 * r.int(1, 5);
      const bothCount = (n * bio * both) / 10000,
        chem = bothCount + chemOnly;
      return {
        prompt: `Of ${n} students, ${bio}% take biology. Of the biology students, ${both}% also take chemistry, and ${chemOnly} other students take only chemistry. If a chemistry student is chosen at random, what is the probability that the student also takes biology?`,
        answer: fraction(bothCount, chem),
        wrong: [fraction(both, 100), fraction(bothCount, n), fraction(chemOnly, chem)],
        explanation: `${bothCount} students take both, and ${chem} take chemistry.`,
      };
    },
  },
  {
    id: "equivalent-intercept",
    skill: "Advanced Math",
    make: (r) => {
      const a = r.int(2, 6),
        b = r.int(1, 9),
        c = r.int(1, 9);
      return {
        prompt: `The function h is defined by h(x) = (${a}x − ${b})(x + ${c}) − ${a * c}x. What is the y-intercept of the graph of y = h(x) plus the coefficient of x in h(x)?`,
        answer: -b * c - b,
        wrong: [-b * c, a * c - b, b * c - b],
        explanation: `Expand: ${a}x² + (${a * c} − ${b})x − ${b * c} − ${a * c}x = ${a}x² − ${b}x − ${b * c}.`,
      };
    },
  },
);

// ---------- Module assembly ----------

export function selectFreshModule(
  section: "rw" | "math",
  moduleNumber: 1 | 2,
  seed: number,
  _takenIds: string[],
  base: ExamQuestion[],
  categoryOf: (question: ExamQuestion) => number,
): ExamQuestion[] {
  const form = freshForm(seed);
  const index =
    (((form - FRESH_FORM_OFFSET - 1) % FRESH_EXAM_COUNT) + FRESH_EXAM_COUNT) % FRESH_EXAM_COUNT;
  const spread = (index * 7919) % FRESH_EXAM_COUNT;
  if (section === "math") {
    const families = moduleNumber === 1 ? FRESH_MATH_ONE : MULTI_STEP;
    const order = [...families.keys()].sort(
      (a, b) => mix(form, moduleNumber, a, 3) - mix(form, moduleNumber, b, 3),
    );
    return base.map((question, slot) => {
      const family = families[order[slot % order.length]!]!;
      return toQuestion(
        family.make(radix(spread)),
        random(mix(form, moduleNumber, slot, 89)),
        {
          id: `fresh-math-m${moduleNumber}-${family.id}-f${form}-${slot}`,
          section: "math",
          skill: family.skill,
        },
        slot % 4 === 2,
        moduleNumber === 2 ? "advanced" : question.difficulty,
      );
    });
  }
  const seen = [0, 0, 0, 0, 0];
  return base.map((question, slot) => {
    const category = categoryOf(question);
    const order = seen[category]!++;
    const s = STUDIES[(form * 13 + slot * 5 + moduleNumber * 7) % STUDIES.length]!;
    const r = random(mix(form, moduleNumber, slot, 113));
    const n = 20 + index * 3 + (slot % 3);
    const year = 1990 + ((index + slot + moduleNumber) % 35);
    const turn = index + order * 5 + moduleNumber;
    const id = `fresh-rw-m${moduleNumber}-${category}-f${form}-${slot}`;
    if (category === 1) {
      const kinds = moduleNumber === 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [3, 4, 6, 7];
      const kind = kinds[(index + order) % kinds.length]!;
      const frame = moduleNumber === 2 ? (index + order * 3) % 5 : 0;
      const low = 12 + ((index + slot * 3) % 30);
      const inputs: PassageInputs = {
        s,
        year: 1985 + ((index + slot) % 38),
        weeks: 6 + ((index + slot * 5) % 43),
        count: 30 + index * 2 + (slot % 2),
        low,
        high: low + 9 + ((index * 5 + slot) % 21),
        pick: r.pick,
      };
      const { skill, ...draft } =
        frame === 0
          ? assumption(inputs, kind, moduleNumber === 1)
          : PASSAGE_FRAMES[frame - 1]!(inputs, index + order);
      return toQuestion(
        draft,
        r,
        {
          id: moduleNumber === 2 ? `fresh-rw-long-f${form}-${slot}` : id,
          section: "rw",
          skill,
        },
        false,
        moduleNumber === 2 ? "advanced" : question.difficulty,
      );
    }
    const draft =
      category === 0
        ? freshVocabulary(r, s, n, year, turn)
        : category === 2
          ? freshConvention(r, s, n, year, turn)
          : category === 3
            ? freshTransition(s, n, year, turn)
            : freshNotes(s, n, year, turn);
    return toQuestion(
      draft,
      r,
      { id, section: "rw", skill: question.skill },
      false,
      question.difficulty,
    );
  });
}

export const FRESH_MATH_FAMILY_COUNT = () => MULTI_STEP.length;
