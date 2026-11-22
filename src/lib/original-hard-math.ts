import type { ExamFigure, ExamQuestion } from "./exam-bank";

/**
 * Original hard Math questions for the two challenge slots in Math Module 2.
 * Every item is generated from a fixed parameter list, so each test number keeps
 * the same questions and every answer is computed rather than typed by hand.
 */
type Draft = {
  prompt: string;
  figure?: ExamFigure;
  answer: number | string;
  wrong: (number | string)[];
  explanation: string;
};
type Family = {
  skill: "Advanced Math" | "Geometry and Trigonometry" | "Problem-Solving and Data Analysis";
  make: (variant: number) => Draft;
};

const pick = <T>(items: readonly T[], variant: number) => items[variant % items.length]!;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fraction = (top: number, bottom: number) => {
  const d = gcd(top, bottom) * (bottom < 0 ? -1 : 1);
  return bottom / d === 1 ? String(top / d) : `${top / d}/${bottom / d}`;
};
const signed = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);

const FAMILIES: Family[] = [
  {
    skill: "Advanced Math",
    make: (v) => {
      const base = 20 + 2 * (v % 6);
      const step = 1 + (v % 3);
      const lost = 2 + (v % 4) * 2;
      const crowd = 200 + 40 * (v % 5);
      // Revenue (base + step x)(crowd − lost x) is greatest at x = (step·crowd − lost·base) / (2·step·lost).
      const top = step * crowd - lost * base;
      const x = top / (2 * step * lost);
      const best = base + step * x;
      return {
        prompt: `A theater sells ${crowd} tickets per show at $${base} each. For every $${step} increase in the ticket price, it expects to sell ${lost} fewer tickets. Based on this model, what ticket price, in dollars, gives the greatest revenue per show?`,
        answer: Number(best.toFixed(2)),
        wrong: [base, Number((best + step).toFixed(2)), Number((crowd / lost).toFixed(2))],
        explanation: `Revenue is (${base} + ${step}x)(${crowd} − ${lost}x). Its vertex is at x = ${Number(x.toFixed(3))}, so the price is ${base} + ${step}(${Number(x.toFixed(3))}) = ${Number(best.toFixed(2))}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const a = 3 + (v % 5);
      const b = 1 + (v % 3);
      const height = 16 * a * b;
      const speed = 16 * (a - b);
      return {
        prompt: `A ball is launched upward from a platform. Its height above the ground, in feet, t seconds after launch is modeled by h(t) = −16t² + ${speed}t + ${height}. How many seconds after launch does the ball hit the ground?`,
        answer: a,
        wrong: [b, a + b, (a - b) / 2],
        explanation: `Factor: −16(t − ${a})(t + ${b}). The positive solution is t = ${a}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const c = 2 + (v % 5);
      const b = 1 + (v % 4);
      const x = 3 + v;
      const a = x * (c - 1) - c * b;
      return {
        prompt: `What value of x satisfies the equation (x ${signed(a)})/(x − ${b}) = ${c}?`,
        answer: x,
        wrong: [x + 1, b, c * b],
        explanation: `Multiply both sides by x − ${b}: x ${signed(a)} = ${c}x − ${c * b}, so ${c - 1}x = ${a + c * b} and x = ${x}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const h = 1 + (v % 6);
      const k = 2 + (v % 5);
      const right = 2 + (v % 4);
      const up = 1 + (v % 7);
      return {
        prompt: `The function f is defined by f(x) = (x − ${h})² + ${k}. The graph of y = g(x) is the graph of y = f(x) shifted ${right} units to the right and ${up} units down. If the vertex of the graph of y = g(x) is (a, b), what is the value of a + b?`,
        answer: h + right + k - up,
        wrong: [h + k, h - right + k + up, h + right + k + up],
        explanation: `The vertex moves from (${h}, ${k}) to (${h + right}, ${k - up}), so a + b = ${h + right + k - up}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const r = 1 + (v % 4);
      const a = 2 + (v % 5);
      const b = -(3 + (v % 3));
      const c = 2 * (v % 6) + 1;
      const value = r ** 3 + a * r * r + b * r + c;
      return {
        prompt: `The polynomial p is defined by p(x) = x³ + ${a}x² ${signed(b)}x ${signed(c)}. What is the remainder when p(x) is divided by x − ${r}?`,
        answer: value,
        wrong: [value - c, r ** 3 + a * r * r - b * r + c, value + 2 * r],
        explanation: `By the remainder theorem, the remainder is p(${r}) = ${value}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const a = 2 + (v % 7);
      const b = 3 + (v % 5);
      return {
        prompt: `The expression (${a}x − ${b})² is equivalent to Ax² + Bx + C, where A, B, and C are constants. What is the value of A + B + C?`,
        answer: (a - b) ** 2,
        wrong: [a * a + b * b, a * a - 2 * a * b, (a + b) ** 2],
        explanation: `A + B + C equals the expression's value at x = 1: (${a} − ${b})² = ${(a - b) ** 2}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const p = 1 + (v % 5);
      const q = p + 2 + (v % 4);
      const c = p * q;
      const m = q - p;
      return {
        prompt: `The graphs of y = x² − ${c} and y = ${m}x intersect at two points. What is the product of the x-coordinates of the two points?`,
        answer: -c,
        wrong: [c, m, -m],
        explanation: `x² − ${m}x − ${c} = 0 has roots ${q} and ${-p}; their product is ${-c}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const a = 2 + (v % 6);
      const b = 3 + (v % 4);
      return {
        prompt: `For a positive number x, the expression ∜(x^${a * b}) · x^(${b}/2) can be written as x^k. What is the value of k?`,
        answer: Number(((a * b) / 4 + b / 2).toFixed(3)),
        wrong: [a * b + b, (a * b) / 4, Number(((a * b) / 2 + b).toFixed(3))],
        explanation: `∜(x^${a * b}) = x^(${a * b}/4). Adding exponents gives ${a * b}/4 + ${b}/2 = ${Number(((a * b) / 4 + b / 2).toFixed(3))}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const a = 1 + (v % 4);
      const b = 2 + (v % 9);
      const k = 3 + (v % 3);
      return {
        prompt: `A quadratic function f is defined by f(x) = ax² + b, where a and b are constants. If f(1) = ${a + b} and f(2) = ${4 * a + b}, what is the value of f(${k})?`,
        answer: a * k * k + b,
        wrong: [a * k + b, a * k * k, (a + b) * k],
        explanation: `Subtracting gives 3a = ${3 * a}, so a = ${a} and b = ${b}. Then f(${k}) = ${a * k * k + b}.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const a = 4 + (v % 9);
      const b = 3 + (v % 6);
      return {
        prompt: `How many integer values of x satisfy the inequality |${2}x − ${2 * a}| ≤ ${2 * b}?`,
        answer: 2 * b + 1,
        wrong: [2 * b, 4 * b + 1, b + 1],
        explanation: `The inequality simplifies to |x − ${a}| ≤ ${b}, so x runs from ${a - b} to ${a + b}: ${2 * b + 1} integers.`,
      };
    },
  },
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const r = 3 * (1 + (v % 4));
      const h = 4 + 2 * (v % 5);
      const shape = pick(["a cone", "a square pyramid"], v);
      const isCone = shape === "a cone";
      const volume = isCone ? `${(r * r * h) / 3}π` : String((4 * r * r * h) / 3);
      const base = isCone
        ? `a circular base of radius ${r}`
        : `a square base with side length ${2 * r}`;
      return {
        prompt: `A solid shaped like ${shape} has ${base} and a height of ${h} centimeters. What is its volume, in cubic centimeters?`,
        answer: volume,
        wrong: isCone
          ? [`${r * r * h}π`, `${(2 * r * h) / 3}π`, `${(r * r * h) / 2}π`]
          : [String(4 * r * r * h), String((2 * r * r * h) / 3), String(2 * r * r * h)],
        explanation: `A pyramid or cone has one-third the volume of a prism or cylinder with the same base and height.`,
      };
    },
  },
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const r = 2 + (v % 9);
      const top = 1 + (v % 5);
      const bottom = pick([3, 4, 6], v);
      return {
        prompt: `In a circle with radius ${r} centimeters, a central angle measures ${top}π/${bottom} radians. What is the length of the arc intercepted by this angle, in centimeters?`,
        answer: `${fraction(r * top, bottom)}π`,
        wrong: [
          `${fraction(top, bottom)}π`,
          `${fraction(r * r * top, 2 * bottom)}π`,
          `${fraction(2 * r * top, bottom)}π`,
        ],
        explanation: `Arc length is rθ = ${r} × ${top}π/${bottom}.`,
      };
    },
  },
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const ad = 2 + (v % 5);
      const db = 1 + (v % 4);
      const de = ad * (2 + (v % 3));
      const bc = (de * (ad + db)) / ad;
      return {
        prompt: `In triangle ABC, point D lies on side AB and point E lies on side AC so that segment DE is parallel to segment BC. If AD = ${ad}, DB = ${db}, and DE = ${de}, what is the length of BC?`,
        answer: bc,
        wrong: [(de * db) / ad, de + db, (de * ad) / (ad + db)],
        explanation: `Triangles ADE and ABC are similar with scale factor ${ad + db}/${ad}, so BC = ${de} × ${ad + db}/${ad} = ${bc}.`,
      };
    },
  },
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const [a, b, c] = pick(
        [
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
          [20, 21, 29],
        ] as const,
        v,
      );
      const k = 2 + (v % 4);
      return {
        prompt: `In right triangle PQR, angle Q is the right angle. The length of side PQ is ${a * k} and the length of hypotenuse PR is ${c * k}. What is the value of cos(R) − sin(P)?`,
        answer: 0,
        wrong: [fraction(b, c), fraction(a - b, c), fraction(2 * b, c)],
        explanation: `cos(R) and sin(P) are both the side adjacent to R over the hypotenuse, ${fraction(b * k, c * k)}, so their difference is 0.`,
      };
    },
  },
  {
    skill: "Problem-Solving and Data Analysis",
    make: (v) => {
      const p = 10 * (2 + (v % 5));
      const q = 5 * (2 + (v % 4));
      const result = (100 + p) * (100 - q);
      return {
        prompt: `A store raised the price of a jacket by ${p}%. During a later sale, it reduced the new price by ${q}%. The sale price is what percent of the original price?`,
        answer: Number((result / 100).toFixed(2)),
        wrong: [100 + p - q, Number(((100 + p - q) * 1.01).toFixed(2)), 100 - q],
        explanation: `${1 + p / 100} × ${1 - q / 100} = ${result / 10000}, or ${result / 100}% of the original price.`,
      };
    },
  },
  {
    skill: "Problem-Solving and Data Analysis",
    make: (v) => {
      const n = 8 + 2 * (v % 6);
      const mean = 70 + (v % 9);
      const removed = mean - 10 - 2 * (v % 5);
      const newMean = (n * mean - removed) / (n - 1);
      return {
        prompt: `The mean score of ${n} students on a quiz was ${mean}. After one student's score of ${removed} was removed from the data set, what was the mean score of the remaining students? (Round your answer to the nearest tenth.)`,
        answer: Number(newMean.toFixed(1)),
        wrong: [
          mean,
          Number(((n * mean + removed) / (n + 1)).toFixed(1)),
          Number((mean + (mean - removed) / n).toFixed(1)),
        ],
        explanation: `The remaining total is ${n * mean} − ${removed} = ${n * mean - removed}; divide by ${n - 1}.`,
      };
    },
  },
];

const REFERENCE_FAMILY_START = FAMILIES.length;

// These original problems use the reasoning patterns in the older Math practice material.
FAMILIES.push(
  {
    skill: "Advanced Math",
    make: (v) => {
      const m = 5 + v;
      const k = (v % 4) + 2;
      const a = 2 + (v % 3);
      const middle = k - a * m;
      const constant = -m * k;
      return {
        prompt: `The polynomial ${a}x² ${signed(middle)}x ${signed(constant)} can be written as (x − m)(${a}x + c), where m and c are positive constants. What is the value of ${a}m − c + m?`,
        answer: -middle + m,
        wrong: [middle + m, -middle, a * m + k + m],
        explanation: `The positive root is ${m}, and expansion gives c − ${a}m = ${middle}. Thus ${a}m − c + m = ${-middle} + ${m} = ${-middle + m}.`,
      };
    },
  },
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const radius = 12 + v;
      const angle = 45 + 3 * v;
      const other = 180 - angle;
      const answer = fraction((other - angle) * radius, 180);
      return {
        prompt: `Four points A, B, C, and D lie on a circle of radius ${radius} centimeters, in that order. AC and BD are diameters. The central angle subtending minor arc AB is ${angle}°. What is the positive difference between the lengths of minor arcs BC and AB, in centimeters?`,
        figure: { kind: "sector", radius: String(radius), angle },
        answer: `${answer}π`,
        wrong: [
          `${fraction(other * radius, 180)}π`,
          `${fraction(angle * radius, 180)}π`,
          `${radius}π`,
        ],
        explanation: `Minor arcs AB and BC make a semicircle, so BC subtends ${other}°. Their angle difference is ${other - angle}°. Multiply that fraction of 360° by the circumference.`,
      };
    },
  },
  {
    skill: "Problem-Solving and Data Analysis",
    make: (v) => {
      const base = 70 + v * 5;
      const rate = 20 + (v % 4) * 10;
      const fractionOfRest = 25 + (v % 3) * 5;
      const remaining = (base * (100 - rate)) / 100;
      const value = (remaining * (100 - fractionOfRest)) / 100;
      return {
        prompt: `A library receives ${base} boxes of donated books. It reserves ${rate}% of the boxes for schools. Of the remaining boxes, ${fractionOfRest}% by volume goes to community centers and the rest goes to public branches. Assuming all original boxes are the same size, how many box-equivalents go to public branches?`,
        answer: Number(value.toFixed(3)),
        wrong: [
          remaining,
          Number(((base * (100 - fractionOfRest)) / 100).toFixed(3)),
          Number(((remaining * fractionOfRest) / 100).toFixed(3)),
        ],
        explanation: `After the schools receive their share, ${remaining} box-equivalents remain. Branches receive ${100 - fractionOfRest}% of those, or ${value}.`,
      };
    },
  },
  {
    skill: "Problem-Solving and Data Analysis",
    make: (v) => {
      const middle = 24 + v,
        lo = 3 + v,
        hi = lo + 3,
        extra = (v % 3) + 1;
      return {
        prompt: `Two datasets have the same mean, ${middle}. Sample A consists of ${middle - lo}, ${middle}, and ${middle + lo}. Sample B consists of ${middle - hi}, ${middle}, and ${middle + hi}. A fourth value of ${middle} is added to A, and all values of B are increased by ${extra}. Which statement describes the resulting standard deviations?`,
        answer: "B's standard deviation stays the same, and A's decreases.",
        wrong: [
          "Both standard deviations decrease.",
          "A's standard deviation stays the same, and B's increases.",
          "Both standard deviations stay the same.",
        ],
        explanation:
          "Adding a value at the mean leaves the sum of squared deviations unchanged while increasing the count. A constant shift leaves every deviation from the mean unchanged.",
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const u = v + 3,
        jump = (v % 4) + 2,
        d = (v % 5) + 2,
        value = u + jump;
      const c = d * u - v - 2;
      return {
        prompt: `For the linear equations ${d}x − ${d + 1}y = ${c} and y = (kx − ${c + d * jump})/(${d + 1}), k is a constant. When k = ${d}, the equations describe parallel lines. If k is changed so that the lines intersect at x = ${value}, what is the resulting value of k − ${d}?`,
        answer: fraction(d * jump, value),
        wrong: [fraction(-d * jump, value), fraction(d * jump, u), jump],
        explanation: `Multiplying the second equation by ${d + 1} gives kx − ${d + 1}y = ${c + d * jump}. Subtract the first equation and use x = ${value}, giving (k − ${d}) × ${value} = ${d * jump}.`,
      };
    },
  },
);

const SIMILAR_SKILL_START = FAMILIES.length;
FAMILIES.push(
  {
    skill: "Geometry and Trigonometry",
    make: (v) => {
      const scale = 2 + (v % 3);
      const area = 42 + 3 * v;
      const capacity = 15 + 5 * v;
      const drained = v % 2 === 0 ? 20 : 40;
      const full = capacity * scale ** 3;
      return {
        prompt: `Two glass tanks are geometrically similar. The smaller tank has a surface area of ${area} square centimeters and a capacity of ${capacity} milliliters. The larger tank has a surface area of ${area * scale ** 2} square centimeters. After ${drained}% of the water is drained from the full larger tank, how many milliliters remain?`,
        answer: (full * (100 - drained)) / 100,
        wrong: [full, (capacity * scale ** 2 * (100 - drained)) / 100, (full * drained) / 100],
        explanation: `The surface area ratio is ${scale ** 2}, so the length ratio is ${scale} and the volume ratio is ${scale ** 3}. The larger tank holds ${full} milliliters, of which ${100 - drained}% remain.`,
      };
    },
  },
  {
    skill: "Problem-Solving and Data Analysis",
    make: (v) => {
      const scale = 2 + (v % 2);
      const models = 3 + v;
      const small = 375 + 25 * v;
      const total = (small * models * scale ** 3) / 1000;
      return {
        prompt: `A museum orders ${models} identical display casts. Each cast is made from a model by multiplying every length by ${scale}. The casts require a total of ${total} liters of resin. Given that 1 liter equals 1,000 cubic centimeters, what is the volume of one original model, in cubic centimeters?`,
        answer: small,
        wrong: [small * models, small * scale, small * scale ** 2],
        explanation: `Convert the resin volume to cubic centimeters, then divide by ${models} for one cast. Divide again by ${scale ** 3} because volumes scale by the cube of the length ratio.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const total = 480 + 20 * v;
      const accepted = 32 + 3 * v;
      const percent = 2 + v;
      const growth = 1 + percent / 100;
      return {
        prompt: `Each shift, a plant sorts ${total} kilograms of recovered glass. In the first shift, ${accepted} kilograms pass inspection. For the first eight shifts, the amount passing inspection increases ${percent}% per shift. Which expression gives the number of kilograms failing inspection in shift n for 1 ≤ n ≤ 8?`,
        answer: `${total} − ${accepted}(${growth})^(n − 1)`,
        wrong: [
          `${total} − ${accepted}(${growth})^n`,
          `${total - accepted}(${growth})^(n − 1)`,
          `${total} − ${accepted}(${(1 - percent / 100).toFixed(2)})^(n − 1)`,
        ],
        explanation: `Shift 1 has zero growth steps. The passing amount in shift n is therefore ${accepted}(${growth})^(n − 1), which is subtracted from the constant total of ${total} kilograms.`,
      };
    },
  },
  {
    skill: "Advanced Math",
    make: (v) => {
      const interval = 2 + (v % 4);
      const r = 2 + (v % 3);
      const start = 7 + 2 * v;
      const fixed = (v + 2) * 3;
      return {
        prompt: `A lab records ${start + fixed} milligrams of a solution at hour 0 and ${start * r ** 2 + fixed} milligrams at hour ${2 * interval}. The record includes a constant ${fixed} milligrams of inactive material. The active material grows by a fixed percentage every ${interval} hours. How many total milligrams does the lab record at hour ${3 * interval}?`,
        answer: start * r ** 3 + fixed,
        wrong: [start * r ** 3, start * r ** 2 + fixed, (start + fixed) * r ** 3],
        explanation: `Remove the constant ${fixed} to find that active material grew by a factor of ${r ** 2} over two intervals. Over three intervals it grows by ${r ** 3}. Add ${fixed} back to obtain the total reading.`,
      };
    },
  },
);

const VARIANTS = 12;
const letterChoices = (draft: Draft, seed: number) => {
  const options = [String(draft.answer)];
  for (const item of draft.wrong) {
    let text = String(item);
    for (let bump = 1; options.includes(text); bump++) {
      text = typeof item === "number" ? String(item + bump) : `${item} (${bump})`;
    }
    options.push(text);
  }
  const offset = seed % 4;
  const choices = [...options.slice(4 - offset), ...options.slice(0, 4 - offset)].slice(0, 4);
  return { choices, answer: String(choices.indexOf(String(draft.answer))) };
};

export const ORIGINAL_HARD_MATH: ExamQuestion[] = FAMILIES.flatMap((family, familyIndex) =>
  Array.from({ length: VARIANTS }, (_, variant) => {
    const draft = family.make(variant);
    const number = familyIndex * VARIANTS + variant + 1;
    const typed =
      (variant + familyIndex) % 5 < 2 && /^-?\d+(\.\d+)?$|^-?\d+\/\d+$/.test(String(draft.answer));
    const base = {
      id: `original-hard-math-${number}`,
      section: "math" as const,
      skill: family.skill,
      passage: "",
      prompt: draft.prompt,
      ...(draft.figure && { figure: draft.figure }),
      explanation: draft.explanation,
      difficulty: "advanced" as const,
    };
    return typed
      ? { ...base, choices: [], answer: String(draft.answer), input: "number" as const }
      : { ...base, ...letterChoices(draft, number), input: "choice" as const };
  }),
);
export const LEGACY_ORIGINAL_HARD_MATH = ORIGINAL_HARD_MATH.slice(
  0,
  REFERENCE_FAMILY_START * VARIANTS,
);
export const OLDER_EXAM_REFERENCE_MATH = ORIGINAL_HARD_MATH.slice(
  REFERENCE_FAMILY_START * VARIANTS,
  SIMILAR_SKILL_START * VARIANTS,
);
export const OLDER_EXAM_SIMILAR_SKILL_MATH = ORIGINAL_HARD_MATH.slice(
  SIMILAR_SKILL_START * VARIANTS,
);
