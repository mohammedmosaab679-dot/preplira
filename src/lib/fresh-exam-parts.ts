import type { ExamQuestion } from "./exam-bank";
import type { Study } from "./dynamic-exam";

/** Module 1 Math and the shorter English question types used only by New Questions exams. */
export type FreshRandom = {
  int: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
};
export type FreshDraft = {
  passage?: string;
  prompt: string;
  answer: number | string;
  wrong: (number | string)[];
  explanation: string;
};
type Family = { id: string; skill: string; make: (r: FreshRandom) => FreshDraft };

const NAMES = ["Rosa", "Dev", "Maren", "Tariq", "Lin", "Abeni", "Joel", "Saskia", "Emre", "Noa"];
const round = (n: number, places = 2) => Number(n.toFixed(places));

export const FRESH_MATH_ONE: Family[] = [
  {
    id: "savings-goal",
    skill: "Algebra",
    make: (r) => {
      const name = r.pick(NAMES),
        start = 5 * r.int(2, 40),
        weekly = r.int(6, 45),
        weeks = r.int(4, 30),
        goal = start + weekly * weeks;
      return {
        prompt: `${name} has $${start} saved and adds $${weekly} each week. After how many weeks will ${name} have exactly $${goal}?`,
        answer: weeks,
        wrong: [weeks + 1, Math.round(goal / weekly), weeks - 1],
        explanation: `(${goal} − ${start}) ÷ ${weekly} = ${weeks}.`,
      };
    },
  },
  {
    id: "order-cost",
    skill: "Algebra",
    make: (r) => {
      const each = r.int(3, 28),
        fee = r.int(4, 25),
        k = r.int(3, 40);
      return {
        prompt: `The cost, in dollars, of ordering x printed posters is given by C(x) = ${each}x + ${fee}. What is the cost of ordering ${k} posters?`,
        answer: each * k + fee,
        wrong: [each * k, (each + fee) * k, each + fee * k],
        explanation: `${each}(${k}) + ${fee}.`,
      };
    },
  },
  {
    id: "slope-points",
    skill: "Algebra",
    make: (r) => {
      const m = r.int(-7, 9) || 2,
        x1 = r.int(-9, 9),
        run = r.int(1, 6),
        y1 = r.int(-20, 20);
      return {
        prompt: `A line passes through the points (${x1}, ${y1}) and (${x1 + run}, ${y1 + m * run}). What is the slope of the line?`,
        answer: m,
        wrong: [-m, m * run, run],
        explanation: `${m * run} ÷ ${run} = ${m}.`,
      };
    },
  },
  {
    id: "recipe-scale",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const cups = r.int(2, 9),
        batch = 6 * r.int(2, 9),
        scale = r.int(2, 9);
      return {
        prompt: `A recipe uses ${cups} cups of oats to make ${batch} granola bars. At this rate, how many cups of oats are needed to make ${batch * scale} granola bars?`,
        answer: cups * scale,
        wrong: [cups + scale, batch * scale, cups * (scale + 1)],
        explanation: `The batch is ${scale} times as large.`,
      };
    },
  },
  {
    id: "town-growth",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const pop = 500 * r.int(4, 90),
        pct = r.pick([4, 5, 8, 10, 12, 15, 20, 25] as const);
      return {
        prompt: `A town had ${pop} residents. Over the next decade, its population increased by ${pct}%. What was the population at the end of the decade?`,
        answer: (pop * (100 + pct)) / 100,
        wrong: [pop + pct, (pop * pct) / 100, (pop * (100 - pct)) / 100],
        explanation: `${pop} × ${1 + pct / 100}.`,
      };
    },
  },
  {
    id: "mean-list",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const mean = r.int(12, 90),
        a = mean - r.int(1, 9),
        b = mean + r.int(1, 9),
        c = mean - r.int(1, 9),
        d = 5 * mean - a - b - c - mean;
      const list = [a, b, mean, c, d];
      return {
        prompt: `The daily high temperatures, in degrees, for five days were ${list.join(", ")}. What was the mean daily high temperature?`,
        answer: mean,
        wrong: [mean + 1, [...list].sort((x, y) => x - y)[2]!, Math.max(...list)],
        explanation: `The total is ${5 * mean}; divide by 5.`,
      };
    },
  },
  {
    id: "garden-area",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const w = r.int(3, 20),
        l = w + r.int(2, 25);
      return {
        prompt: `A rectangular garden has a perimeter of ${2 * (l + w)} feet. Its length is ${l} feet. What is the area of the garden, in square feet?`,
        answer: l * w,
        wrong: [l * (l + w), 2 * (l + w), (l + w) * w],
        explanation: `The width is ${l + w} − ${l} = ${w}, so the area is ${l * w}.`,
      };
    },
  },
  {
    id: "circle-from-diameter",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const d = 2 * r.int(2, 60),
        thing = r.pick(["rug", "tabletop", "mirror", "pool cover", "clock face"] as const);
      return {
        prompt: `A circular ${thing} has a diameter of ${d} inches. What is its area, in square inches?`,
        answer: `${(d / 2) ** 2}π`,
        wrong: [`${d * d}π`, `${d}π`, `${d / 2}π`],
        explanation: `The radius is ${d / 2}, so the area is ${(d / 2) ** 2}π.`,
      };
    },
  },
  {
    id: "substitution",
    skill: "Algebra",
    make: (r) => {
      const m = r.int(2, 6),
        b = r.int(-9, 9),
        a = r.int(2, 7),
        x = r.int(1, 12),
        c = a * x + m * x + b;
      return {
        prompt: `If y = ${m}x ${b < 0 ? `− ${-b}` : `+ ${b}`} and ${a}x + y = ${c}, what is the value of x?`,
        answer: x,
        wrong: [x + 1, m * x + b, c - b],
        explanation: `${a}x + ${m}x ${b < 0 ? `− ${-b}` : `+ ${b}`} = ${c}, so ${a + m}x = ${c - b}.`,
      };
    },
  },
  {
    id: "power-product",
    skill: "Advanced Math",
    make: (r) => {
      const a = r.int(2, 19),
        b = r.int(2, 19),
        base = r.pick([2, 3] as const);
      return {
        prompt: `If ${base}^${a} · ${base}^${b} = ${base}^n, what is the value of n?`,
        answer: a + b,
        wrong: [a * b, Math.abs(a - b), a + b + 1],
        explanation: `Add the exponents: ${a} + ${b}.`,
      };
    },
  },
  {
    id: "factor-sum",
    skill: "Advanced Math",
    make: (r) => {
      const p = r.int(1, 15),
        q = r.int(1, 15);
      return {
        prompt: `What is the sum of the solutions to x² ${p - q === 0 ? "" : p - q > 0 ? `+ ${p - q}x ` : `− ${q - p}x `}− ${p * q} = 0?`,
        answer: q - p,
        wrong: [p - q, p + q, p * q],
        explanation: `It factors as (x + ${p})(x − ${q}), with solutions ${-p} and ${q}.`,
      };
    },
  },
  {
    id: "budget-inequality",
    skill: "Algebra",
    make: (r) => {
      const each = r.int(3, 19),
        fee = r.int(5, 40),
        max = r.int(5, 30),
        budget = fee + each * max + r.int(0, each - 1);
      return {
        prompt: `A club has at most $${budget} to spend. It pays a $${fee} delivery fee and $${each} for each T-shirt. What is the greatest number of T-shirts it can buy?`,
        answer: max,
        wrong: [max + 1, Math.floor(budget / each), max - 1],
        explanation: `${fee} + ${each}t ≤ ${budget} gives t ≤ ${round((budget - fee) / each, 3)}.`,
      };
    },
  },
  {
    id: "speed-convert",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const ms = r.int(5, 60),
        model = r.pick(["survey", "delivery", "racing", "camera", "rescue"] as const);
      return {
        prompt: `A ${model} drone flies at a constant speed of ${ms} meters per second. What is its speed, in kilometers per hour?`,
        answer: round(ms * 3.6, 1),
        wrong: [round(ms / 3.6, 2), ms * 60, ms * 36],
        explanation: `${ms} × 3,600 ÷ 1,000 = ${round(ms * 3.6, 1)}.`,
      };
    },
  },
  {
    id: "isosceles-base",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const base = r.int(20, 75),
        label = r.pick([
          "ABC",
          "DEF",
          "GHI",
          "JKL",
          "MNP",
          "PQR",
          "RST",
          "UVW",
          "XYZ",
          "KLM",
        ] as const);
      return {
        prompt: `In isosceles triangle ${label}, each base angle measures ${base}°. What is the measure of the third angle, in degrees?`,
        answer: 180 - 2 * base,
        wrong: [180 - base, 90 - base, base],
        explanation: `180 − 2(${base}).`,
      };
    },
  },
  {
    id: "point-distance",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [6, 8, 10],
        ] as const),
        x = r.int(-9, 9),
        y = r.int(-9, 9);
      return {
        prompt: `What is the distance between the points (${x}, ${y}) and (${x + a}, ${y - b}) in the xy-plane?`,
        answer: c,
        wrong: [a + b, c + 1, b],
        explanation: `√(${a}² + ${b}²) = ${c}.`,
      };
    },
  },
  {
    id: "vertex-value",
    skill: "Advanced Math",
    make: (r) => {
      const a = r.int(2, 5),
        h = r.int(-6, 6),
        k = r.int(-20, 20),
        x = h + r.int(1, 5);
      return {
        prompt: `The function g is defined by g(x) = ${a}(x ${h < 0 ? `+ ${-h}` : `− ${h}`})² ${k < 0 ? `− ${-k}` : `+ ${k}`}. What is g(${x})?`,
        answer: a * (x - h) ** 2 + k,
        wrong: [a * (x - h) + k, (a * (x - h)) ** 2 + k, a * (x + h) ** 2 + k],
        explanation: `${a}(${x - h})² ${k < 0 ? `− ${-k}` : `+ ${k}`}.`,
      };
    },
  },
  {
    id: "club-probability",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const chess = r.int(8, 40),
        robotics = r.int(8, 40),
        both = r.int(2, 7);
      return {
        prompt: `A school has ${chess} students in the chess club and ${robotics} students in the robotics club. Of these, ${both} are in both clubs. If one of these students is chosen at random, what is the probability that the student is in both clubs?`,
        answer: `${both}/${chess + robotics - both}`,
        wrong: [`${both}/${chess + robotics}`, `${both}/${chess}`, `${chess}/${chess + robotics}`],
        explanation: `There are ${chess + robotics - both} different students.`,
      };
    },
  },
  {
    id: "frequency-median",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const v = r.int(1, 30),
        counts = [r.int(1, 4), r.int(5, 9), r.int(1, 4)];
      return {
        prompt: `A data set contains the value ${v} a total of ${counts[0]} times, the value ${v + 2} a total of ${counts[1]} times, and the value ${v + 5} a total of ${counts[2]} times. What is the median of the data set?`,
        answer: v + 2,
        wrong: [v, v + 5, round((v + v + 2 + v + 5) / 3)],
        explanation: `More than half the values equal ${v + 2}, so the middle value is ${v + 2}.`,
      };
    },
  },
  {
    id: "absolute-pair",
    skill: "Algebra",
    make: (r) => {
      const a = r.int(-12, 12),
        b = r.int(2, 25);
      return {
        prompt: `What is the product of the two solutions to |x ${a < 0 ? `+ ${-a}` : `− ${a}`}| = ${b}?`,
        answer: (a + b) * (a - b),
        wrong: [2 * a, a * a + b * b, -(a + b) * (a - b)],
        explanation: `x = ${a + b} or ${a - b}.`,
      };
    },
  },
  {
    id: "discount-tax",
    skill: "Problem-Solving and Data Analysis",
    make: (r) => {
      const price = 10 * r.int(4, 60),
        off = r.pick([10, 15, 20, 25, 30] as const),
        tax = r.pick([5, 8, 10] as const);
      const final = round((price * (100 - off) * (100 + tax)) / 10000);
      return {
        prompt: `A coat is marked $${price}. It is discounted ${off}%, and then a ${tax}% sales tax is added to the discounted price. What is the final cost, in dollars?`,
        answer: final,
        wrong: [
          round((price * (100 - off + tax)) / 100),
          round((price * (100 - off)) / 100),
          round((price * (100 + tax)) / 100),
        ],
        explanation: `${price} × ${1 - off / 100} × ${1 + tax / 100} = ${final}.`,
      };
    },
  },
  {
    id: "consecutive-sum",
    skill: "Algebra",
    make: (r) => {
      const n = r.int(3, 5),
        first = r.int(5, 90),
        total = n * first + (n * (n - 1)) / 2;
      return {
        prompt: `The sum of ${n} consecutive integers is ${total}. What is the least of these integers?`,
        answer: first,
        wrong: [first + 1, Math.round(total / n), first - 1],
        explanation: `${n}x + ${(n * (n - 1)) / 2} = ${total}, so x = ${first}.`,
      };
    },
  },
  {
    id: "box-volume",
    skill: "Geometry and Trigonometry",
    make: (r) => {
      const l = r.int(4, 25),
        w = r.int(3, 15),
        h = r.int(2, 12);
      return {
        prompt: `A storage box shaped like a rectangular prism is ${l} inches long, ${w} inches wide, and ${h} inches tall. What is its volume, in cubic inches?`,
        answer: l * w * h,
        wrong: [2 * (l * w + w * h + l * h), l + w + h, l * w],
        explanation: `${l} × ${w} × ${h}.`,
      };
    },
  },
];

const VOCAB: [string, number, (n: number, year: number) => string][] = [
  [
    "meticulous",
    0,
    (n, y) =>
      `every one of the ${n} samples collected in ${y} was weighed twice and logged by hand`,
  ],
  [
    "tentative",
    1,
    (n, y) => `the ${y} findings would stand only until ${n} more sites were surveyed`,
  ],
  ["pervasive", 2, (n, y) => `by ${y}, the pattern appeared in all ${n} districts examined`],
  ["fleeting", 3, (n, y) => `the glow observed in ${y} faded after only ${n} seconds`],
  [
    "candid",
    4,
    (n, y) => `the ${y} report listed all ${n} of the project's mistakes without excuses`,
  ],
  ["redundant", 5, (n, y) => `its ${n} appendices from ${y} merely repeated the main chapter`],
  ["pivotal", 6, (n, y) => `the next ${n} studies after ${y} were all built upon that result`],
  ["obscure", 7, (n, y) => `before ${y}, only ${n} specialists had ever heard of the method`],
  ["robust", 8, (n, y) => `the conclusion held after ${n} separate tests run in ${y}`],
  ["frugal", 9, (n, y) => `the ${y} budget stretched ${n} dollars further than any year before`],
  [
    "ambivalent",
    10,
    (n, y) => `of the ${n} reviewers in ${y}, most praised and doubted it in equal measure`,
  ],
  ["innovative", 11, (n, y) => `no earlier team had tried its ${n}-step design before ${y}`],
  [
    "corroborated",
    12,
    (n, y) => `in ${y}, ${n} independent logs recorded the same detail that the team had reported`,
  ],
  [
    "anomalous",
    13,
    (n, y) =>
      `only this result fell outside the range observed in the other ${n} trials conducted in ${y}`,
  ],
  [
    "incremental",
    14,
    (n, y) =>
      `the ${y} revision altered ${n} individual steps without replacing the underlying procedure`,
  ],
  [
    "contingent",
    15,
    (n, y) =>
      `the ${y} recommendation applied only if all ${n} sites retained their existing permits`,
  ],
  [
    "equivocal",
    16,
    (n, y) =>
      `the ${n} observations from ${y} could reasonably support either of two competing explanations`,
  ],
  [
    "intractable",
    17,
    (n, y) => `even after ${n} attempts during ${y}, no available method could solve the problem`,
  ],
  [
    "conspicuous",
    18,
    (n, y) =>
      `in ${y}, observers could identify the marker from ${n} meters away without searching for it`,
  ],
  [
    "provisional",
    19,
    (n, y) =>
      `the ${y} classifications were assigned before review and were scheduled to be replaced after ${n} additional reports arrived`,
  ],
  [
    "incongruous",
    20,
    (n, y) =>
      `one label followed the ${y} system while all ${n} labels surrounding it followed a visibly incompatible convention`,
  ],
  [
    "convergent",
    21,
    (n, y) =>
      `methods that began with different assumptions led the ${n} teams to the same conclusion in ${y}`,
  ],
  [
    "circumscribed",
    22,
    (n, y) => `the ${y} analysis deliberately covered only the ${n} entries with complete records`,
  ],
  [
    "exhaustive",
    23,
    (n, y) =>
      `the ${y} inventory covered all ${n} known cases, including the ones the earlier summaries had omitted`,
  ],
  [
    "inadvertent",
    24,
    (n, y) => `the ${n} omissions in the ${y} report followed from an unnoticed export setting`,
  ],
  [
    "deliberate",
    25,
    (n, y) => `the team had chosen and recorded all ${n} exclusions before the ${y} study began`,
  ],
  [
    "counterproductive",
    26,
    (n, y) => `a plan meant to save time added ${n} hours to each work cycle in ${y}`,
  ],
  [
    "durable",
    27,
    (n, y) => `the markings remained legible after ${n} wash cycles in the ${y} test`,
  ],
];

const LEGACY_VOCAB = VOCAB.slice(0, 12);

export function freshVocabulary(
  r: FreshRandom,
  s: Study,
  n: number,
  year: number,
  turn: number,
  legacy: boolean,
): FreshDraft {
  const words = legacy ? LEGACY_VOCAB : VOCAB;
  const [word, sense, clue] = words[turn % words.length]!;
  const wrong: string[] = [];
  while (wrong.length < 3) {
    const [other, otherSense] = r.pick(words);
    if (otherSense !== sense && !wrong.includes(other)) wrong.push(other);
  }
  return {
    passage: `Reviewers called the work of ${s.group} ___: ${clue(n, year)}.`,
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    answer: word,
    wrong,
    explanation: `The clue after the colon shows that "${word}" fits.`,
  };
}

export function freshConvention(
  r: FreshRandom,
  s: Study,
  n: number,
  year: number,
  turn: number,
): FreshDraft {
  const prompt =
    "Which choice completes the text so that it conforms to the conventions of Standard English?";
  switch (turn % 6) {
    case 0:
      return {
        passage: `During ${year}, ${s.group} reviewed ${n} ${s.item} ${s.place} and ___ ${s.finding}.`,
        prompt,
        answer: "concluded that",
        wrong: ["concluded;", "concluded:", "concluding, that"],
        explanation: `"That" introduces the clause; no punctuation is needed.`,
      };
    case 1:
      return {
        passage: `The archive of ${n} field journals that ${s.group} kept through ${year} ___ now open to visiting researchers.`,
        prompt,
        answer: "is",
        wrong: ["are", "were", "have been"],
        explanation: `The singular subject "archive" takes "is."`,
      };
    case 2:
      return {
        passage: `Once ${s.group} had compared all ${n} ___ ${s.finding}.`,
        prompt,
        answer: `${s.item}, it found that`,
        wrong: [`${s.item} it found that`, `${s.item}; it found that,`, `${s.item}, finding that`],
        explanation:
          "A comma follows the introductory clause, and a subject and verb complete the sentence.",
      };
    case 3:
      return {
        passage: `After coordinating ${n} volunteers in ${year}, ${s.group} published ___ guide to the project.`,
        prompt,
        answer: "its",
        wrong: ["it's", "their", "there"],
        explanation: `The singular ${s.noun} takes the possessive "its."`,
      };
    case 4:
      return {
        passage: `By the end of ${year}, the volunteers ___ ${n} ${s.item}, more than in any previous season.`,
        prompt,
        answer: "had logged",
        wrong: ["logs", "will log", "are logging"],
        explanation: '"By the end of" a past year calls for the past perfect.',
      };
    default:
      return {
        passage: `The ${year} survey covered two ___ and ${s.b}, and recorded ${n} ${s.item} in total.`,
        prompt,
        answer: `areas: ${s.a}`,
        wrong: [`areas; ${s.a}`, `areas, which ${s.a}`, `areas ${s.a}`],
        explanation: "A colon can introduce the two areas named by the complete clause.",
      };
  }
}

export function freshTransition(s: Study, n: number, year: number, turn: number): FreshDraft {
  const prompt = "Which choice completes the text with the most logical transition?";
  const options = ["Nevertheless,", "Consequently,", "Likewise,", "For instance,"];
  const [passage, answer, explanation] =
    turn % 4 === 0
      ? [
          `Some members doubted the ${year} results from ${s.group}. ___ the ${n}-case study showed that ${s.finding}.`,
          "Nevertheless,",
          "The sentence holds despite the doubts.",
        ]
      : turn % 4 === 1
        ? [
            `A ${n}-case study in ${year} showed that ${s.finding}. ___ ${s.next}.`,
            "Consequently,",
            "The action follows from the finding.",
          ]
        : turn % 4 === 2
          ? [
              `In ${year}, ${s.group} shared its ${n} records with nearby schools. ___ it opened its field sessions to visiting students.`,
              "Likewise,",
              "Both sentences describe similar outreach.",
            ]
          : [
              `${cap(s.group)} reported several surprises in ${year}. ___ ${s.contrast}, a contrast that appeared in ${n} of its records.`,
              "For instance,",
              "The sentence gives an example of a surprise.",
            ];
  return { passage, prompt, answer, wrong: options.filter((o) => o !== answer), explanation };
}

export function freshNotes(s: Study, n: number, year: number, turn: number): FreshDraft {
  const low = 10 + (n % 40);
  const high = low + 5 + (turn % 9);
  const passage = `While researching ${s.topic}, a student has taken the following notes:\n• In ${year}, ${s.group} studied ${s.item} ${s.place}.\n• ${cap(s.a)}: ${low} cases recorded.\n• ${cap(s.b)}: ${high} cases recorded.\n• The team used the same method at both sites.\n• Overall, ${s.finding}.`;
  const compare = turn % 2 === 0;
  return {
    passage,
    prompt: compare
      ? "The student wants to emphasize a difference between the two sites. Which choice most effectively uses relevant information from the notes?"
      : "The student wants to explain the study's purpose and main result. Which choice most effectively uses relevant information from the notes?",
    answer: compare
      ? `Using the same method, ${s.group} recorded ${high} cases at ${s.b} but only ${low} at ${s.a}.`
      : `In ${year}, ${s.group} studied ${s.item} ${s.place} and found that ${s.finding}.`,
    wrong: compare
      ? [
          `Overall, ${s.finding}.`,
          `${cap(s.a)} had ${low} recorded cases.`,
          `In ${year}, ${s.group} studied ${s.item} ${s.place}.`,
        ]
      : [
          `${cap(s.b)} had ${high} recorded cases.`,
          "The team used the same method at both sites.",
          `${cap(s.a)} and ${s.b} were both studied.`,
        ],
    explanation: compare
      ? "Only this choice contrasts both totals."
      : "Only this choice gives both the study and its result.",
  };
}

const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export type FreshQuestionBase = Pick<ExamQuestion, "id" | "section" | "skill">;
