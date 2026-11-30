import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";

/**
 * Original Digital SAT-style Math items that come with a graph, table or diagram, the format the
 * older banks lack. Every value in the figure is computed with the answer, so they always agree.
 */
const hash = (n: number) => {
  let x = n | 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return (x ^ (x >>> 16)) >>> 0;
};
const pick = <T>(items: readonly T[], seed: number) => items[hash(seed) % items.length]!;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fraction = (top: number, bottom: number) => {
  const g = gcd(top, bottom);
  return `${top / g}/${bottom / g}`;
};

type Draft = {
  skill: "Problem-Solving and Data Analysis" | "Geometry and Trigonometry";
  prompt: string;
  correct: string;
  wrong?: [string, string, string];
  explanation: string;
  figure: ExamFigure;
  difficulty: Difficulty;
  accepted?: string[];
};

function toQuestion(draft: Draft, id: string, seed: number): ExamQuestion {
  if (!draft.wrong) {
    return {
      id,
      section: "math",
      skill: draft.skill,
      passage: "",
      prompt: draft.prompt,
      choices: [],
      answer: draft.correct,
      ...(draft.accepted ? { acceptedAnswers: draft.accepted } : {}),
      explanation: draft.explanation,
      difficulty: draft.difficulty,
      input: "number",
      figure: draft.figure,
    };
  }
  const position = hash(seed * 13 + 5) % 4;
  // Distractors must differ from the answer and from each other.
  const used = new Set([draft.correct]);
  const choices = draft.wrong.map((choice) => {
    let next = choice;
    for (let bump = 1; used.has(next); bump++) {
      const n = Number(next);
      next = Number.isFinite(n) ? String(n + bump) : `${choice} `.trim() + " ".repeat(bump);
    }
    used.add(next);
    return next;
  });
  choices.splice(position, 0, draft.correct);
  return {
    id,
    section: "math",
    skill: draft.skill,
    passage: "",
    prompt: draft.prompt,
    choices,
    answer: String(position),
    explanation: draft.explanation,
    difficulty: draft.difficulty,
    input: "choice",
    figure: draft.figure,
  };
}

// ---------- Problem-Solving and Data Analysis ----------
const SINGULAR: Record<string, string> = {
  points: "point",
  feet: "foot",
  drinks: "drink",
  minutes: "minute",
};
const SCATTER_CONTEXTS = [
  {
    x: "Hours of practice",
    y: "Score",
    who: "a group of students",
    xs: "hours of practice",
    ys: "score",
    unit: "points",
  },
  {
    x: "Age of tree (years)",
    y: "Height (feet)",
    who: "young oak trees in a nursery",
    xs: "age",
    ys: "height",
    unit: "feet",
  },
  {
    x: "Daily high (°F)",
    y: "Drinks sold",
    who: "a café on 10 summer days",
    xs: "daily high temperature",
    ys: "number of drinks sold",
    unit: "drinks",
  },
  {
    x: "Distance (miles)",
    y: "Delivery time (min)",
    who: "deliveries made by a courier",
    xs: "distance",
    ys: "delivery time",
    unit: "minutes",
  },
] as const;

function scatter(seed: number, mode = hash(seed + 9) % 2): Draft {
  const ctx = pick(SCATTER_CONTEXTS, seed);
  const slope = pick([1.5, 2, 2.5, 3, 4, 5], seed + 1);
  const intercept = pick([4, 6, 8, 10, 12, 15], seed + 2);
  const points: [number, number][] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((x) => [
    x,
    Math.max(0, Math.round(slope * x + intercept + ((hash(seed * 31 + x) % 7) - 3))),
  ]);
  const figure: ExamFigure = {
    kind: "scatter",
    xLabel: ctx.x,
    yLabel: ctx.y,
    points,
    slope,
    intercept,
  };
  if (mode === 0) {
    const x = pick([12, 14, 15, 16], seed + 3);
    const value = slope * x + intercept;
    const wrong: [string, string, string] = [
      String(slope * x),
      String(value + slope * 2),
      String(Math.round((intercept * x) / 2)),
    ];
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The scatterplot shows the relationship between ${ctx.xs} and ${ctx.ys} for ${ctx.who}. The line of best fit is also shown and has the equation y = ${slope}x + ${intercept}. Based on the line of best fit, what is the predicted ${ctx.ys} when the ${ctx.xs} is ${x}?`,
      correct: String(value),
      wrong: wrong.map((w) => (w === String(value) ? String(value + 3) : w)) as [
        string,
        string,
        string,
      ],
      explanation: `Substitute x = ${x}: y = ${slope}(${x}) + ${intercept} = ${value}.`,
      figure,
      difficulty: "standard",
    };
  }
  if (mode === 2) {
    const offsets = points.map(([x, y]) => [x, y, y - (slope * x + intercept)] as const);
    const [px, py, residual] = offsets.find(([, , r], k) => r !== 0 && k >= 3) ?? offsets[4]!;
    const predicted = slope * px + intercept;
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The scatterplot shows the relationship between ${ctx.xs} and ${ctx.ys} for ${ctx.who}, along with the line of best fit, y = ${slope}x + ${intercept}. For the data point whose ${ctx.xs} is ${px}, the actual ${ctx.ys} is ${py}. What is the actual ${ctx.ys} minus the ${ctx.ys} predicted by the line of best fit?`,
      correct: String(Number(residual.toFixed(2))),
      explanation: `The line predicts ${slope}(${px}) + ${intercept} = ${predicted}, and ${py} − ${predicted} = ${Number(residual.toFixed(2))}.`,
      figure,
      difficulty: "advanced",
    };
  }
  return {
    skill: "Problem-Solving and Data Analysis",
    prompt: `The scatterplot shows the relationship between ${ctx.xs} and ${ctx.ys} for ${ctx.who}, along with the line of best fit, y = ${slope}x + ${intercept}. Which of the following is the best interpretation of the slope of the line of best fit?`,
    correct: `For each increase of 1 in ${ctx.xs}, the predicted ${ctx.ys} increases by about ${slope} ${ctx.unit}.`,
    wrong: [
      `For each increase of 1 in ${ctx.xs}, the predicted ${ctx.ys} increases by about ${intercept} ${ctx.unit}.`,
      `The predicted ${ctx.ys} is about ${slope} ${ctx.unit} when the ${ctx.xs} is 0.`,
      `For each increase of ${slope} in ${ctx.xs}, the predicted ${ctx.ys} increases by about 1 ${SINGULAR[ctx.unit]}.`,
    ],
    explanation: `The slope, ${slope}, is the predicted change in ${ctx.ys} for each 1-unit increase in ${ctx.xs}.`,
    figure,
    difficulty: "standard",
  };
}

const BAR_CONTEXTS = [
  {
    title: "Books checked out by genre",
    items: "books checked out",
    labels: ["Mystery", "Science", "History", "Poetry"],
  },
  {
    title: "Votes for new school mascot",
    items: "votes",
    labels: ["Falcon", "Bear", "Comet", "Wolf"],
  },
  {
    title: "Trees planted by volunteers",
    items: "trees planted",
    labels: ["Maple", "Oak", "Pine", "Birch"],
  },
  {
    title: "Tickets sold by day",
    items: "tickets sold",
    labels: ["Thursday", "Friday", "Saturday", "Sunday"],
  },
] as const;

function bars(seed: number, mode = hash(seed + 6) % 2): Draft {
  const ctx = pick(BAR_CONTEXTS, seed);
  const total = pick([200, 400, 500, 600], seed + 1);
  // Shares in whole percents that sum to 100.
  const a = 10 + (hash(seed + 2) % 6) * 5;
  const b = 10 + (hash(seed + 3) % 5) * 5;
  const c = 5 + (hash(seed + 4) % 4) * 5;
  const shares = [a, b, c, 100 - a - b - c];
  const values = shares.map((s) => (s * total) / 100);
  const target = hash(seed + 5) % 4;
  const label = ctx.labels[target]!;
  const figure: ExamFigure = {
    kind: "bars",
    title: ctx.title,
    bars: ctx.labels.map((l, k) => ({ label: l, value: values[k]! })),
  };
  if (mode === 0) {
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The bar graph shows the number of ${ctx.items} in each of four categories. What percent of all the ${ctx.items} are in the ${label} category?`,
      correct: String(shares[target]),
      explanation: `The total is ${total}, so ${values[target]} ÷ ${total} = ${shares[target]! / 100}, or ${shares[target]}%.`,
      figure,
      difficulty: "standard",
    };
  }
  const other = (target + 1 + (hash(seed + 7) % 3)) % 4;
  if (mode === 2) {
    const right = fraction(values[target]!, values[other]!);
    const flip = fraction(values[other]!, values[target]!);
    const ofTotal = fraction(values[target]!, total);
    const sum = fraction(values[target]!, values[target]! + values[other]!);
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The bar graph shows the number of ${ctx.items} in each of four categories. What is the ratio of the number in the ${label} category to the number in the ${ctx.labels[other]} category?`,
      correct: right.includes("/") ? right.replace("/", " to ") : `${right} to 1`,
      wrong: [flip, ofTotal, sum].map((v) =>
        v.includes("/") ? v.replace("/", " to ") : `${v} to 1`,
      ) as [string, string, string],
      explanation: `${values[target]} to ${values[other]} simplifies to ${right.replace("/", " to ")}.`,
      figure,
      difficulty: "standard",
    };
  }
  const ratio = values[target]! / values[other]!;
  const correct = Number.isInteger(ratio * 100) ? String(Math.round((ratio - 1) * 100)) : "";
  if (correct && values[target]! > values[other]!) {
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The bar graph shows the number of ${ctx.items} in each of four categories. The number in the ${label} category is what percent greater than the number in the ${ctx.labels[other]} category?`,
      correct,
      explanation: `(${values[target]} − ${values[other]}) ÷ ${values[other]} = ${(ratio - 1).toFixed(2)}, or ${correct}%.`,
      figure,
      difficulty: "advanced",
    };
  }
  const diff = values[target]! - values[other]!;
  return {
    skill: "Problem-Solving and Data Analysis",
    prompt: `The bar graph shows the number of ${ctx.items} in each of four categories. What is the difference between the number in the ${label} category and the number in the ${ctx.labels[other]} category?`,
    correct: String(Math.abs(diff)),
    explanation: `|${values[target]} − ${values[other]}| = ${Math.abs(diff)}.`,
    figure,
    difficulty: "foundation",
  };
}

const TABLE_CONTEXTS = [
  {
    title: "Survey of students",
    rows: ["10th grade", "11th grade"],
    cols: ["Walks to school", "Does not walk"],
    person: "student",
    who: "who",
    colPhrase: "walks to school",
    rowPhrase: "is in 11th grade",
  },
  {
    title: "Results of a plant trial",
    rows: ["Fertilizer A", "Fertilizer B"],
    cols: ["Flowered", "Did not flower"],
    person: "plant",
    who: "that",
    colPhrase: "flowered",
    rowPhrase: "was given fertilizer B",
  },
  {
    title: "Museum visitors",
    rows: ["Members", "Nonmembers"],
    cols: ["Took a tour", "Did not take a tour"],
    person: "visitor",
    who: "who",
    colPhrase: "took a tour",
    rowPhrase: "is a nonmember",
  },
] as const;

function twoWay(seed: number, mode = 0): Draft {
  const ctx = pick(TABLE_CONTEXTS, seed);
  const a = 12 + (hash(seed + 1) % 20);
  const b = 8 + (hash(seed + 2) % 20);
  const c = 10 + (hash(seed + 3) % 25);
  const d = 6 + (hash(seed + 4) % 25);
  const figure: ExamFigure = {
    kind: "table",
    title: ctx.title,
    columns: ["", ctx.cols[0], ctx.cols[1], "Total"],
    rows: [
      { label: ctx.rows[0], values: [a, b, a + b] },
      { label: ctx.rows[1], values: [c, d, c + d] },
      { label: "Total", values: [a + c, b + d, a + b + c + d] },
    ],
  };
  if (mode === 1) {
    const total = a + b + c + d;
    const share = fraction(d, total);
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The table summarizes the results for the ${ctx.person}s in a study. What fraction of all the ${ctx.person}s in the study are in the ${ctx.rows[1]} row and the ${ctx.cols[1]} column?`,
      correct: share,
      accepted: [String(Number((d / total).toFixed(4))), String(Number((d / total).toFixed(3)))],
      explanation: `${d} of the ${total} ${ctx.person}s are in that cell, so the fraction is ${d}/${total} = ${share}.`,
      figure,
      difficulty: "standard",
    };
  }
  const answer = fraction(c, a + c);
  return {
    skill: "Problem-Solving and Data Analysis",
    prompt: `The table summarizes the results for the ${ctx.person}s in a study. If one ${ctx.person} ${ctx.who} ${ctx.colPhrase} is selected at random, what is the probability that the ${ctx.person} ${ctx.rowPhrase}?`,
    correct: answer,
    accepted: [String(Number((c / (a + c)).toFixed(4))), String(Number((c / (a + c)).toFixed(3)))],
    explanation: `Of the ${a + c} who ${ctx.colPhrase}, ${c} ${ctx.rowPhrase.replace(/^is /, "are ").replace(/^was /, "were ")}, so the probability is ${c}/${a + c} = ${answer}.`,
    figure,
    difficulty: "advanced",
  };
}

function frequency(seed: number, mode = hash(seed + 3) % 2): Draft {
  const counts = [1, 2, 3, 4, 5].map((k) => 1 + (hash(seed * 7 + k) % 6));
  const values = [0, 1, 2, 3, 4];
  const n = counts.reduce((s, c) => s + c, 0);
  const sum = counts.reduce((s, c, k) => s + c * values[k]!, 0);
  const subject = pick(
    [
      {
        title: "Pets per household",
        thing: "pets",
        who: "households on one street",
        more: "How many of the households have more than 2 pets?",
      },
      {
        title: "Books read in July",
        thing: "books read",
        who: "members of a reading club",
        more: "How many of the members read more than 2 books?",
      },
      {
        title: "Goals scored per game",
        thing: "goals scored",
        who: "games played by a soccer team",
        more: "In how many of the games were more than 2 goals scored?",
      },
    ],
    seed + 2,
  );
  const figure: ExamFigure = {
    kind: "table",
    title: subject.title,
    columns: ["Number of " + subject.thing, "Frequency"],
    rows: values.map((v, k) => ({ label: String(v), values: [counts[k]!] })),
  };
  const ordered = values.flatMap((v, k) => Array(counts[k]!).fill(v) as number[]);
  const median = n % 2 ? ordered[(n - 1) / 2]! : (ordered[n / 2 - 1]! + ordered[n / 2]!) / 2;
  if (mode === 2) {
    const more = counts[3]! + counts[4]!;
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The frequency table shows the number of ${subject.thing} for ${n} ${subject.who}. ${subject.more}`,
      correct: String(more),
      explanation: `Add the frequencies for 3 and 4: ${counts[3]} + ${counts[4]} = ${more}.`,
      figure,
      difficulty: "foundation",
    };
  }
  if (Number.isInteger((sum / n) * 100) && mode === 0) {
    return {
      skill: "Problem-Solving and Data Analysis",
      prompt: `The frequency table shows the number of ${subject.thing} for ${n} ${subject.who}. What is the mean number of ${subject.thing}?`,
      correct: String(Number((sum / n).toFixed(2))),
      explanation: `The total is ${sum} across ${n} values, and ${sum} ÷ ${n} = ${Number((sum / n).toFixed(2))}.`,
      figure,
      difficulty: "standard",
    };
  }
  return {
    skill: "Problem-Solving and Data Analysis",
    prompt: `The frequency table shows the number of ${subject.thing} for ${n} ${subject.who}. What is the median number of ${subject.thing}?`,
    correct: String(median),
    explanation: `With ${n} values in order, the median is ${median}.`,
    figure,
    difficulty: "standard",
  };
}

// ---------- Geometry and Trigonometry ----------
function rightTriangle(seed: number, mode = hash(seed + 4) % 3 === 0 ? 1 : 0): Draft {
  const [p, q, r] = pick(
    [
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
    ] as const,
    seed,
  );
  const k = pick([1, 2, 3], seed + 1);
  const [a, b, c] = [p * k, q * k, r * k];
  const missing = hash(seed + 2) % 3;
  const labels = [String(a), String(b), String(c)];
  labels[missing] = "x";
  const answer = [a, b, c][missing]!;
  if (mode === 1) {
    return {
      skill: "Geometry and Trigonometry",
      prompt: `In the right triangle shown, the legs have lengths ${a} and ${b}. What is the value of sin θ, where θ is the angle opposite the leg of length ${a}?`,
      correct: fraction(a, c),
      wrong: [fraction(b, c), fraction(a, b), fraction(c, a)],
      explanation: `The hypotenuse is ${c}, so sin θ = opposite/hypotenuse = ${a}/${c} = ${fraction(a, c)}.`,
      figure: { kind: "right-triangle", vertical: String(a), base: String(b), hypotenuse: "" },
      difficulty: "advanced",
    };
  }
  return {
    skill: "Geometry and Trigonometry",
    prompt: `In the right triangle shown, what is the value of x?`,
    correct: String(answer),
    explanation: `By the Pythagorean theorem, ${a}² + ${b}² = ${c}², so x = ${answer}.`,
    figure: {
      kind: "right-triangle",
      vertical: labels[0]!,
      base: labels[1]!,
      hypotenuse: labels[2]!,
    },
    difficulty: "standard",
  };
}

function triangleAngles(seed: number): Draft {
  const x = 20 + (hash(seed) % 9) * 2;
  const known = 180 - 3 * x - pick([0, 10, 20], seed + 1);
  const extra = 180 - known - 3 * x;
  const labels: [string, string, string] = [`${known}°`, `x°`, extra ? `(2x + ${extra})°` : `2x°`];
  return {
    skill: "Geometry and Trigonometry",
    prompt: `In the triangle shown, the measures of the angles are given. What is the value of x?`,
    correct: String(x),
    wrong: [String(x + 10), String(Math.round((180 - known) / 2)), String(180 - known)],
    explanation: `${known} + x + 2x${extra ? " + " + extra : ""} = 180, so 3x = ${180 - known - extra} and x = ${x}.`,
    figure: { kind: "triangle", angles: labels },
    difficulty: "standard",
  };
}

function parallelLines(seed: number): Draft {
  const x = 10 + (hash(seed) % 15);
  const a = 2 + (hash(seed + 1) % 3);
  const b = a + 1 + (hash(seed + 2) % 3);
  const c = 10 + (hash(seed + 3) % 30);
  const d = (b - a) * x - c;
  const first = `(${a}x + ${c})°`;
  const second = d >= 0 ? `(${b}x − ${d})°` : `(${b}x + ${-d})°`;
  return {
    skill: "Geometry and Trigonometry",
    prompt: `In the figure shown, two parallel lines are cut by a transversal, and the marked angles are corresponding angles. What is the value of x?`,
    correct: String(x),
    explanation: `Corresponding angles are congruent: ${a}x + ${c} = ${b}x ${d >= 0 ? "− " + d : "+ " + -d}, so x = ${x}.`,
    figure: { kind: "parallel", first, second },
    difficulty: "standard",
  };
}

function rectangle(seed: number): Draft {
  const w = 3 + (hash(seed) % 9);
  const extra = 2 + (hash(seed + 1) % 8);
  const area = w * (w + extra);
  return {
    skill: "Geometry and Trigonometry",
    prompt: `The rectangle shown has length x + ${extra} and width x. If the area of the rectangle is ${area} square units, what is the perimeter of the rectangle, in units?`,
    correct: String(2 * (2 * w + extra)),
    wrong: [String(2 * w + extra), String(area / 2), String(4 * w)],
    explanation: `x(x + ${extra}) = ${area} gives x = ${w}, so the perimeter is 2(${w} + ${w + extra}) = ${2 * (2 * w + extra)}.`,
    figure: { kind: "rectangle", length: `x + ${extra}`, width: "x" },
    difficulty: "advanced",
  };
}

function sector(seed: number, mode = hash(seed + 2) % 2): Draft {
  const r = pick([3, 4, 6, 9, 10, 12], seed);
  const angle = pick([30, 45, 60, 90, 120], seed + 1);
  const areaCoef = (r * r * angle) / 360;
  const arcCoef = (2 * r * angle) / 360;
  const fmt = (v: number) => {
    if (Number.isInteger(v)) return v === 1 ? "π" : `${v}π`;
    // Every value here is a whole number of 360ths, so this fraction is exact.
    const [top, bottom] = fraction(Math.round(v * 360), 360).split("/");
    return `${top === "1" ? "" : top}π/${bottom}`;
  };
  if (mode === 0) {
    return {
      skill: "Geometry and Trigonometry",
      prompt: `The circle shown has radius ${r}, and the shaded sector has a central angle of ${angle}°. What is the area of the shaded sector?`,
      correct: fmt(areaCoef),
      wrong: [fmt(arcCoef), fmt(r * r), fmt(areaCoef * 2)].map((w, k) =>
        w === fmt(areaCoef) ? fmt(areaCoef + k + 1) : w,
      ) as [string, string, string],
      explanation: `Area = (${angle}/360)π(${r})² = ${fmt(areaCoef)}.`,
      figure: { kind: "sector", radius: String(r), angle },
      difficulty: "advanced",
    };
  }
  return {
    skill: "Geometry and Trigonometry",
    prompt: `The circle shown has radius ${r}, and the shaded sector has a central angle of ${angle}°. What is the length of the arc that forms the curved edge of the shaded sector?`,
    correct: fmt(arcCoef),
    wrong: [fmt(areaCoef), fmt(2 * r), fmt(arcCoef / 2)].map((w, k) =>
      w === fmt(arcCoef) ? fmt(arcCoef + k + 1) : w,
    ) as [string, string, string],
    explanation: `Arc length = (${angle}/360)(2π · ${r}) = ${fmt(arcCoef)}.`,
    figure: { kind: "sector", radius: String(r), angle },
    difficulty: "standard",
  };
}

const DATA_GENERATORS = [scatter, bars, twoWay, frequency];
const GEOMETRY_GENERATORS = [rightTriangle, triangleAngles, parallelLines, rectangle, sector];

/** Domain 2 = Problem-Solving and Data Analysis, 3 = Geometry and Trigonometry. */
export function satStyleMathFigure(domain: 2 | 3, index: number, variant: number): ExamQuestion {
  const generators = domain === 2 ? DATA_GENERATORS : GEOMETRY_GENERATORS;
  const generator = generators[index % generators.length]!;
  const seed = variant * 104729 + index * 7919 + domain;
  const draft = generator(seed);
  return toQuestion(
    draft,
    `sat-style-math-${domain}-${index % generators.length}-${variant}`,
    seed,
  );
}

/** Each chart or diagram question type as its own shape, for the v3 realism pass. */
const DATA_SHAPES: ((seed: number) => Draft)[] = [
  (s) => scatter(s, 0),
  (s) => scatter(s, 1),
  (s) => bars(s, 0),
  (s) => bars(s, 1),
  twoWay,
  (s) => frequency(s, 0),
  (s) => frequency(s, 1),
  (s) => scatter(s, 2),
  (s) => bars(s, 2),
  (s) => twoWay(s, 1),
  (s) => frequency(s, 2),
];
const GEOMETRY_SHAPES: ((seed: number) => Draft)[] = [
  (s) => rightTriangle(s, 0),
  (s) => rightTriangle(s, 1),
  triangleAngles,
  parallelLines,
  rectangle,
  (s) => sector(s, 0),
  (s) => sector(s, 1),
];
export const SAT_STYLE_FIGURE_SHAPES = {
  2: DATA_SHAPES.length,
  3: GEOMETRY_SHAPES.length,
} as const;

export function satStyleMathFigureShape(
  domain: 2 | 3,
  index: number,
  variant: number,
): ExamQuestion {
  const shapes = domain === 2 ? DATA_SHAPES : GEOMETRY_SHAPES;
  const seed = variant * 104729 + index * 7919 + domain;
  return toQuestion(
    shapes[index % shapes.length]!(seed),
    `sat-style-math-${domain}-${10 + (index % shapes.length)}-${variant}`,
    seed,
  );
}
