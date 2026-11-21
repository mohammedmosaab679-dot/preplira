import type { ExamQuestion } from "./exam-bank";
import { STUDIES, type Study } from "./dynamic-exam";
import {
  FRESH_MATH_ONE,
  freshConvention,
  freshNotes,
  freshTransition,
  freshVocabulary,
} from "./fresh-exam-parts";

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

// ---------- English Module 2: long passages ----------

const RESEARCHERS = [
  "Amara Okafor",
  "Lucas Brandt",
  "Hira Siddiqui",
  "Mateo Varela",
  "Ingrid Solberg",
  "Kenji Arai",
  "Zainab Haddad",
  "Callum Reid",
  "Priya Venkat",
  "Elena Rusu",
  "Omar Bakri",
  "Freya Lund",
];

function longPassage(s: Study, form: number, slot: number, r: Random, index: number) {
  const year = 1998 + ((form * 7 + slot) % 27);
  const weeks = 6 + ((form + slot * 5) % 43);
  const count = 30 + index * 2 + (slot % 2);
  const low = 12 + ((form + slot * 3) % 30);
  const high = low + 9 + ((form * 5 + slot) % 21);
  const researcher = r.pick(RESEARCHERS);
  const surname = researcher.split(" ")[1]!;
  const extra = s.extra.replace(/^it /, `the ${s.noun} also `);
  const sentences = [
    `For years, accounts of ${s.topic} rested on scattered observations: a report here, an anecdote there, rarely enough to compare one season or site with another.`,
    `Many observers assumed that conditions at ${s.a} and ${s.b} were essentially interchangeable, so that any difference between them would be too small to matter.`,
    `In ${year}, ${s.group} set out to test that assumption, and over ${weeks} weeks its members ${s.past} ${count} ${s.item} ${s.place}, recording each case with the same procedure at both locations.`,
    `The totals were not close: ${s.b} accounted for ${high} percent of the notable cases, while ${s.a} accounted for ${low} percent.`,
    `More striking still, the work showed that ${s.finding}.`,
    `The pattern was not uniform, however; ${s.contrast}, a detail that ${researcher}, who led the analysis, regards as the most revealing part of the study.`,
    `${surname} cautions that a single study cannot show why conditions at the two sites differ.`,
    `Partly for that reason, ${s.next}, and ${extra}.`,
  ];
  return { text: sentences.join(" "), sentences, researcher, surname, year, weeks, low, high };
}

function longQuestion(
  s: Study,
  form: number,
  slot: number,
  kind: number,
  r: Random,
  short: boolean,
  index: number,
): Draft {
  const p = longPassage(s, form, slot, r, index);
  const passage = short ? p.sentences.slice(0, 5).join(" ") : p.text;
  switch (kind % 8) {
    case 0:
      return {
        passage,
        prompt: "Which choice best states the main idea of the text?",
        answer: `A study challenged an assumption about ${s.a} and ${s.b} by finding a clear difference between them, though its cause remains uncertain.`,
        wrong: [
          `Researchers have concluded that ${s.a} and ${s.b} should no longer be studied.`,
          `${p.researcher} believes the study's findings were caused by chance.`,
          `Earlier observations of ${s.topic} were more reliable than the ${s.noun}'s new data.`,
        ],
        explanation:
          "The text tests an assumption, finds a difference, and notes that its cause is not yet known.",
      };
    case 1:
      return {
        passage,
        prompt:
          'Which choice best describes the function of the sentence beginning "The pattern was not uniform" in the text as a whole?',
        answer:
          "It introduces a qualification to the main result that the lead researcher considers especially important.",
        wrong: [
          "It summarizes the assumption the study was designed to test.",
          "It explains the procedure used to record each case.",
          "It rejects the study's main result as unreliable.",
        ],
        explanation: `The sentence adds a complication and notes that ${p.researcher} values it highly.`,
      };
    case 2:
      return {
        passage,
        prompt: `Based on the text, ${p.surname} would most likely agree with which statement?`,
        answer:
          "Additional research is needed to explain why the two sites produced different results.",
        wrong: [
          `The difference between ${s.a} and ${s.b} is too small to be meaningful.`,
          "The study proves exactly which condition caused the difference.",
          `Further work on ${s.topic} should stop until the old anecdotes are verified.`,
        ],
        explanation: `${p.surname} cautions that one study cannot show why conditions differ.`,
      };
    case 3:
      return {
        passage,
        prompt: `According to the text, what assumption did ${s.group} set out to test?`,
        answer: `That conditions at ${s.a} and ${s.b} were essentially interchangeable`,
        wrong: [
          `That ${s.next.replace(/^the \w+ /, "the group ")}`,
          `That ${p.weeks} weeks would be enough time to finish the study`,
          `That scattered observations were more accurate than recorded data`,
        ],
        explanation:
          "The second and third sentences state the assumption and the decision to test it.",
      };
    case 4:
      return {
        passage,
        prompt:
          "Which choice best uses data from the text to challenge the assumption described in the text?",
        answer: `${cap(s.b)} accounted for ${p.high} percent of the notable cases, compared with ${p.low} percent at ${s.a}.`,
        wrong: [
          `The study lasted ${p.weeks} weeks and began in ${p.year}.`,
          `${cap(s.group)} used the same procedure at both locations.`,
          `${cap(s.a)} accounted for ${p.low} percent of the notable cases.`,
        ],
        explanation: "Only this choice shows the large gap between the two sites.",
      };
    case 5:
      return {
        passage,
        prompt: "Which choice best describes the overall structure of the text?",
        answer:
          "It presents a common assumption, reports a study that tested it, and then notes a qualification and a response.",
        wrong: [
          "It describes a study, criticizes its methods, and proposes a replacement.",
          "It compares two competing theories and declares one of them correct.",
          "It lists the history of a field in chronological order without evaluating it.",
        ],
        explanation: "The passage moves from assumption to study to complication to response.",
      };
    case 6:
      return {
        passage: `${p.sentences.slice(0, 6).join(" ")} Taken together, these results suggest that ___`,
        prompt: "Which choice most logically completes the text?",
        answer:
          "the difference between the two sites is real, even if its causes have not yet been established.",
        wrong: [
          `${s.a} and ${s.b} are in fact interchangeable, as observers once believed.`,
          "every site studied in the future will show exactly the same percentages.",
          `the ${s.noun} recorded its cases using different procedures at each site.`,
        ],
        explanation:
          "The large gap supports a real difference, while the complication leaves its cause open.",
      };
    default:
      return {
        passage,
        prompt: 'As used in the text, what does the phrase "rested on" most nearly mean?',
        answer: "depended on",
        wrong: ["paused at", "slept beside", "leaned against"],
        explanation: "Earlier accounts depended on scattered observations.",
      };
  }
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
    id: "plan-crossover",
    skill: "Algebra",
    make: (r) => {
      const m = r.int(4, 20),
        a = r.int(15, 60),
        b = a - r.int(3, 9),
        fee = (a - b) * m;
      return {
        prompt: `Plan A costs $${a} per month with no sign-up fee. Plan B costs $${b} per month plus a one-time sign-up fee of $${fee}. After some number of months, the total amounts paid under the two plans are equal. What is that total amount, in dollars?`,
        answer: a * m,
        wrong: [m, b * m, a * m + fee],
        explanation: `${a}m = ${b}m + ${fee} gives m = ${m}; the total is ${a}(${m}) = ${a * m}.`,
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
    id: "class-sizes",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const nA = r.int(5, 30),
        nB = r.int(5, 20),
        mA = r.int(80, 95),
        overall = mA - nB,
        mB = overall - nA,
        gap = nA - nB;
      return {
        prompt: `Class A has ${nA} students with a mean test score of ${mA}. Class B has a mean score of ${mB}. When the two classes are combined, the mean score is ${overall}. How many students are in class B?`,
        answer: nB,
        wrong: [nA, nB + 2, Math.abs(gap) + nB + 1],
        explanation: `${nA}(${mA} − ${overall}) = n(${overall} − ${mB}), so n = ${nB}.`,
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
    id: "fuel-cost",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const use = r.pick([5, 6, 8, 10] as const),
        km = 50 * r.int(4, 30),
        price = r.pick([1.2, 1.5, 1.8, 2] as const);
      return {
        prompt: `A car uses ${use} liters of fuel per 100 kilometers. Fuel costs $${price.toFixed(2)} per liter. What is the fuel cost, in dollars, of a ${km}-kilometer round trip (${km / 2} kilometers each way)?`,
        answer: round((km / 100) * use * price),
        wrong: [
          round((km / 200) * use * price),
          round((km * use * price) / 10),
          round((km / 100) * use),
        ],
        explanation: `${km} km uses ${(km / 100) * use} liters, costing ${(km / 100) * use} × ${price}.`,
      };
    },
  },
  {
    id: "integer-overlap",
    skill: "Algebra",
    make: (r) => {
      const low = r.int(-6, 6),
        high = low + r.int(3, 12),
        a = r.int(2, 5),
        b = r.int(1, 9),
        c = r.int(1, 9);
      return {
        prompt: `How many integers x satisfy both ${a}x − ${b} > ${a * low - b} and 2x + ${c} ≤ ${2 * high + c}?`,
        answer: high - low,
        wrong: [high - low + 1, high - low - 1, high + low],
        explanation: `The inequalities give x > ${low} and x ≤ ${high}.`,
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
    id: "rate-inverse",
    skill: "Algebra",
    make: (r) => {
      const m = r.int(3, 15),
        b = r.int(20, 120),
        t1 = r.int(2, 6),
        t2 = t1 + r.int(2, 6),
        target = m * r.int(10, 25) + b;
      return {
        prompt: `A tank's water level, in centimeters, rises at a constant rate. It reads ${m * t1 + b} cm after ${t1} hours and ${m * t2 + b} cm after ${t2} hours. After how many hours will it read ${target} cm?`,
        answer: (target - b) / m,
        wrong: [target / m, (target - b) / m + t1, round((target - m * t1) / m)],
        explanation: `The rate is ${m} cm per hour and the starting level is ${b} cm.`,
      };
    },
  },
  {
    id: "triangle-area-coordinates",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const x1 = r.int(-6, 2),
        y1 = r.int(-6, 2),
        base = r.int(4, 14),
        height = r.int(3, 12),
        shift = r.int(-4, 8);
      return {
        prompt: `What is the area of the triangle with vertices (${x1}, ${y1}), (${x1 + base}, ${y1}), and (${x1 + shift}, ${y1 + height})?`,
        answer: (base * height) / 2,
        wrong: [base * height, ((base + shift) * height) / 2, (base + height) / 2],
        explanation: `The base is ${base} and the height is ${height}.`,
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
      return toQuestion(
        longQuestion(s, form, slot, kind, r, moduleNumber === 1, index),
        r,
        {
          id: moduleNumber === 2 ? `fresh-rw-long-f${form}-${slot}` : id,
          section: "rw",
          skill: READING_SKILLS[kind]!,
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

const READING_SKILLS = [
  "Central Ideas and Details",
  "Text Structure and Purpose",
  "Inferences",
  "Central Ideas and Details",
  "Command of Evidence",
  "Text Structure and Purpose",
  "Inferences",
  "Words in Context",
] as const;

export const FRESH_MATH_FAMILY_COUNT = () => MULTI_STEP.length;
