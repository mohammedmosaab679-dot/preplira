import { englishQuestionOrder, type ExamQuestion } from "./exam-bank";
import {
  DECEMBER_FORECAST_FORM,
  TIMED_DATED_FORMS,
  datedMath,
  datedReading,
  type DatedFormId,
} from "./dated-practice-content";
import { reviewedReadingType } from "./exam-selection";
import { familyShape, mathShapeKey } from "./math-shapes";
import { V18_EXEMPLAR_ENGLISH } from "./v18-exemplar-english";
import { V18_SUPPLY_ENGLISH } from "./v18-supply-english";
import { V18_SUPPLY2_ENGLISH } from "./v18-supply2-english";
import { V18_SUPPLY3_ENGLISH } from "./v18-supply3-english";
import { V18_SUPPLY4_ENGLISH } from "./v18-supply4-english";
import { V18_FINAL_ENGLISH } from "./v18-final-english";
import { V18_COPIES_ENGLISH } from "./v18-copies-english";
import { V18_MATH_ROUND13 } from "./v18-math-round13";
import { V18_MATH_ROUND14 } from "./v18-math-round14";
import { moduleRotationKey, varyReadingModule } from "./exam-module-rotation";
import { createFreeExam, prepareRealisticExam, type ExamState } from "./exam-engine";
import { HARD_READING_QUESTIONS } from "./extended-reading";
import { PAST_PAPER_ITEMS } from "./past-paper-items";

const FIRST_DATED_SEED = 1_500_000_000;
const FIRST_REVIEWED_DATED_SEED = 1_501_000_000;
const questionText = (question: ExamQuestion) =>
  question.passage.trim() + "\0" + question.prompt.trim();
const difficulty = { foundation: 0, standard: 1, advanced: 2 };
const focusOrder = [
  [1, 2, 3, 4, 0],
  [0, 2, 5, 1, 4],
  [1, 4, 2, 3, 5],
  [3, 2, 4, 0, 1],
  [2, 1, 4, 3, 5],
  [5, 0, 1, 3, 2],
  [2, 3, 1, 4, 0],
] as const;

function mathDomain(skill: string) {
  if (/geometry|trigonometry/i.test(skill)) return "geometry";
  if (/data|problem.solving/i.test(skill)) return "data";
  if (/advanced/i.test(skill)) return "advanced";
  return "algebra";
}

const extraReading = HARD_READING_QUESTIONS.filter(
  (question) => englishQuestionOrder(question) === 1,
);

export function createDatedPracticeExam(
  paper: DatedFormId,
  now = Date.now(),
  reviewed = true,
  variedModules = true,
  secondEdition = true,
): ExamState {
  if (paper === DECEMBER_FORECAST_FORM.id && reviewed && secondEdition)
    return createDecemberForecastExam(now);
  if (reviewed && secondEdition && PAST_PAPER_ITEMS[paper])
    return createPastPaperEdition(paper, now);
  const index = TIMED_DATED_FORMS.findIndex((form) => form.id === paper);
  const form = TIMED_DATED_FORMS[index]!;
  const base = createFreeExam("full", form.base, now, false);
  const seed = (reviewed ? FIRST_REVIEWED_DATED_SEED : FIRST_DATED_SEED) + index;
  const reading = [...base.modules[1]!];
  const used = new Set([...base.modules[0]!, ...reading].map(questionText));
  const vocabulary = reading.findIndex((question) => englishQuestionOrder(question) === 0);
  const [word, analysis] = datedReading(index);
  reading[vocabulary] = word!;
  const articleSlots = reading.flatMap((question, slot) =>
    englishQuestionOrder(question) === 1 ? [slot] : [],
  );
  const repeatedPrompt =
    "Which choice most effectively uses data from the graph to support the researcher's claim?";
  const replacements = [
    analysis!,
    ...Array.from(
      { length: extraReading.length },
      (_, offset) => extraReading[(offset + index * 4) % extraReading.length]!,
    )
      .filter((question) => !used.has(questionText(question)))
      .slice(0, 4),
  ];
  const slots = [
    ...articleSlots.filter((slot) => reading[slot]!.prompt === repeatedPrompt).reverse(),
    ...articleSlots.filter((slot) => reading[slot]!.prompt !== repeatedPrompt).reverse(),
  ];
  replacements.forEach((question, slot) => {
    reading[slots[slot]!] = question;
  });

  const math = [...base.modules[4]!];
  const freshMath = datedMath(index);
  for (const additionIndex of focusOrder[index]!) {
    const addition = freshMath[additionIndex]!;
    const domain = mathDomain(addition.skill);
    const sameDomain = math
      .map((question, slot) => ({ question, slot }))
      .filter(
        ({ question }) =>
          !question.id.startsWith("dated-math-") &&
          mathDomain(question.skill) === domain &&
          question.input === addition.input,
      );
    const fallback = math
      .map((question, slot) => ({ question, slot }))
      .filter(
        ({ question }) =>
          !question.id.startsWith("dated-math-") && question.input === addition.input,
      );
    const ranked = (sameDomain.length ? sameDomain : fallback).sort(
      (a, b) => difficulty[a.question.difficulty] - difficulty[b.question.difficulty],
    );
    if (ranked[0]) math[ranked[0].slot] = addition;
  }
  math.sort((a, b) => difficulty[a.difficulty] - difficulty[b.difficulty]);
  const modules: ExamState["modules"] = {
    ...base.modules,
    1: variedModules ? varyReadingModule(reading, moduleRotationKey(seed, "full", false)) : reading,
    4: math,
  };
  if (reviewed) {
    const mathOne = [...base.modules[3]!];
    const added = packetInspiredMath(index);
    const slot = mathOne.findIndex(
      (question) =>
        mathDomain(question.skill) === mathDomain(added.skill) &&
        question.input === added.input &&
        question.difficulty !== "advanced",
    );
    if (slot >= 0) mathOne[slot] = added;
    else {
      const fallback = mathOne.findIndex(
        (question) => question.input === added.input && question.difficulty !== "advanced",
      );
      mathOne[Math.max(0, fallback)] = added;
    }
    modules[3] = mathOne;
  }
  return {
    ...base,
    modules,
    datedForm: paper,
    seed,
    ...(variedModules ? { variedModules: true as const } : {}),
  };
}

/**
 * December 2026 forecast, second edition (reports/December 2026 SAT test patterns.md).
 * A fixed form, the same for every student. It starts from the first edition put through the v18
 * realism pass (so every slot carries v18-quality questions and official passage lengths), then:
 *  - fills hard Reading and Writing Module 2's reading slots, in official domain order, with
 *    questions the difficulty review accepted as advanced, weighted toward the types test-takers
 *    report as hardest (three inferences, two textual-evidence items), keeping the realism pass's
 *    cross-text pair and two data items;
 *  - adds the most-reported hard quadratic pattern (a parameter fixed by a double root and a stated
 *    range) and swaps two hard Math Module 2 items for strong standard ones, so hard Math is lighter
 *    than the regular hard module, as fall 2026 reports describe; no Math structure repeats.
 * The result is marked as already realistic, so neither the start screen nor grading runs the
 * realism pass on it again. The first edition keeps its own seeds and still regenerates exactly.
 */
export const FORECAST_SECOND_EDITION_SEED = 1_502_000_000;

const READING_TYPES = new Set([
  "structure",
  "cross-text",
  "central",
  "evidence-text",
  "evidence-data",
  "inference",
]);

/**
 * The owner's standard keeps hard Module 2 reading long (LONG_EXAM_PASSAGE_WORDS), while the
 * official limit is 150 words. These December-only copies add one neutral context sentence so each
 * passage lands between 130 and 150 words; evidence, choices and keys are unchanged. The shared v18
 * items stay as they are, because v18's fingerprint is released.
 */
const FORECAST_CONTEXT: Record<string, (passage: string) => string> = {
  "v18-final-structure-3": (p) =>
    "The sonatas, written over a period of twelve years, are among the composer’s most frequently performed works. " +
    p,
  "v18-supply4-cross-text-7": (p) =>
    p.replace(
      "Ridgeway serves about 9,000 students in twelve schools.",
      "Ridgeway serves about 9,000 students in twelve schools and adopted the curriculum in all of them in the same year.",
    ),
  "v18-supply4-central-9": (p) =>
    "Estimating the populations of ancient cities is difficult, because few kept records of how many people lived in them, so archaeologists usually have to work from the physical remains of their buildings and streets. " +
    p,
  "v18-exemplar-evidence-text-2": (p) =>
    "The task, often called a flanker task, has been used in hundreds of studies of attention in both children and adults. " +
    p,
  "v18-supply-evidence-text-6": (p) =>
    "The school’s six-month program teaches web development, data analysis, and the basics of designing software for mobile devices, and most of its graduates take jobs at companies in nearby cities. " +
    p,
  "v18-supply2-inference-0": (p) =>
    "The condition is treatable but often causes no noticeable symptoms in its early stages. " + p,
  "v18-supply3-inference-2": (p) =>
    "The intersection joins two state highways at a four-way stop, and traffic through it has grown steadily since a large distribution center opened nearby in 2019. " +
    p,
  "v18-exemplar-inference-4": (p) =>
    p.replace(
      "over nearly a century.",
      "over nearly a century. Most of these lawsuits were heard in the town’s small commercial court.",
    ),
};

const baseId = (id: string) => id.replace(/^realism-v\d+-\d-\d+-pick-/, "");

/**
 * Shared questions the December form includes that need a December-only repair (Codex's review of
 * the delivered form): a passage below the official 25 words gets a neutral phrase away from its
 * blank, and a Math model whose scenario is physically impossible is replaced.
 */
const FORECAST_PASSAGE_FIXES: [from: string, to: string][] = [
  [
    "The village market opens before sunrise.",
    "The village market opens before sunrise in the town square.",
  ],
];
const FORECAST_MATH_REPLACEMENTS: [shape: RegExp, families: string[]][] = [
  // d(t) = −a(t − h)² + k is negative at t = 0 for these values: an impossible water depth. The
  // first listed family not already in the test replaces it.
  [
    /maximum-time/,
    ["exponential-from-two-values", "parabola-intercepts-vertex", "draining-tank-fraction"],
  ],
];

function repairPassage(q: ExamQuestion): ExamQuestion {
  for (const [from, to] of FORECAST_PASSAGE_FIXES)
    if (q.passage.includes(from))
      return { ...q, id: `${q.id}-december`, passage: q.passage.replace(from, to) };
  return q;
}

const withForecastContext = (q: ExamQuestion): ExamQuestion => {
  const extend = FORECAST_CONTEXT[baseId(q.id)];
  if (!extend) return q;
  const passage = extend(q.passage);
  if (passage === q.passage) throw new Error(`December forecast: context did not apply to ${q.id}`);
  return { ...q, id: `${q.id}-december`, passage };
};

const forecastSupply = () =>
  new Map(
    [
      ...V18_EXEMPLAR_ENGLISH,
      ...V18_SUPPLY_ENGLISH,
      ...V18_SUPPLY2_ENGLISH,
      ...V18_SUPPLY3_ENGLISH,
      ...V18_SUPPLY4_ENGLISH,
      ...V18_FINAL_ENGLISH,
      ...V18_COPIES_ENGLISH,
    ].map((q) => [q.id, q]),
  );

function forecastFamily(id: string, input: ExamQuestion["input"], salt: number): ExamQuestion {
  const family = [...V18_MATH_ROUND13, ...V18_MATH_ROUND14].find((f) => f.id === `v18-${id}`)!;
  const shape = familyShape(family.id, family.domain, family.difficulty, family.make);
  for (let attempt = 0; attempt < 50; attempt++) {
    const made = shape.make(
      5_120_000 + salt * 101 + attempt,
      family.difficulty,
      input === "number",
    );
    if (made) return made;
  }
  throw new Error(`December forecast: ${id} produced no question`);
}

export function createDecemberForecastExam(now = Date.now()): ExamState {
  const firstEdition = createDatedPracticeExam(DECEMBER_FORECAST_FORM.id, now, true, false, false);
  const { variedModules: _unused, ...plain } = firstEdition;
  const base = prepareRealisticExam({ ...plain, seed: FORECAST_SECOND_EDITION_SEED }, 18);
  const supply = forecastSupply();
  const pick = (...ids: string[]) =>
    ids.map((id) => {
      const q = supply.get(id);
      if (!q) throw new Error(`December forecast: missing ${id}`);
      return q;
    });

  // Reading and Writing Module 2: the reading slots in official order (Craft and Structure, then
  // Information and Ideas).
  const reading = [...base.modules[1]!];
  const slots = reading.flatMap((q, slot) =>
    READING_TYPES.has(reviewedReadingType(q)) ? [slot] : [],
  );
  const kept = (type: string, count: number) =>
    reading.filter((q) => reviewedReadingType(q) === type).slice(0, count);
  const ordered = [
    ...pick("v18-final-structure-3"),
    ...kept("cross-text", 1),
    ...pick("v18-supply4-central-9", "v18-exemplar-evidence-text-2", "v18-supply-evidence-text-6"),
    ...kept("evidence-data", 2),
    ...pick("v18-supply2-inference-0", "v18-supply3-inference-2", "v18-exemplar-inference-4"),
  ];
  if (ordered.length !== slots.length)
    throw new Error(`December forecast: ${ordered.length} reading items for ${slots.length} slots`);
  slots.forEach((slot, index) => {
    reading[slot] = withForecastContext(ordered[index]!);
  });

  // Math Module 2: the discriminant pattern on the first hard Advanced Math slot, and two hard items
  // traded for strong standard ones. Accepted model families stay.
  const mathOne = [...base.modules[3]!];
  const mathTwo = [...base.modules[4]!];
  let salt = 0;
  const swap = (domain: RegExp, family: string) => {
    const slot = mathTwo.findIndex(
      (q) =>
        q.difficulty === "advanced" && domain.test(q.skill) && !mathShapeKey(q).startsWith("v18-"),
    );
    if (slot < 0) throw new Error(`December forecast: no slot for ${family}`);
    mathTwo[slot] = forecastFamily(family, mathTwo[slot]!.input, salt++);
  };
  swap(/advanced/i, "double-root-parameter-range");
  swap(/problem-solving|data/i, "combined-mean-missing-count");
  swap(/geometry|trigonometry/i, "altitude-segments-leg");
  // Any structure that also appears in Module 1 is replaced, so nothing repeats within the test.
  const firstKeys = new Set(mathOne.map(mathShapeKey));
  mathTwo.forEach((q, slot) => {
    if (firstKeys.has(mathShapeKey(q)))
      mathTwo[slot] = forecastFamily("draining-tank-fraction", q.input, salt++);
  });
  mathOne.forEach((q, slot) => {
    const fix = FORECAST_MATH_REPLACEMENTS.find(([shape]) => shape.test(mathShapeKey(q)));
    if (!fix) return;
    const present = new Set([...mathOne, ...mathTwo].map(mathShapeKey));
    const family = fix[1].find((id) => !present.has(`v18-${id}`));
    if (!family) throw new Error(`December forecast: no replacement for ${mathShapeKey(q)}`);
    mathOne[slot] = forecastFamily(family, q.input, salt++);
  });
  mathTwo.sort((a, b) => difficulty[a.difficulty] - difficulty[b.difficulty]);

  return {
    ...base,
    modules: {
      ...base.modules,
      0: base.modules[0]!.map(repairPassage),
      1: reading.map(repairPassage),
      3: mathOne,
      4: mathTwo,
    },
    datedForm: DECEMBER_FORECAST_FORM.id,
    seed: FORECAST_SECOND_EDITION_SEED,
    realistic: 18,
  };
}

/**
 * Past-paper practice, second editions (reports/SAT past sitting blueprints.md). Each sitting is a
 * fixed form, the same for every student: the first edition put through the v18 realism pass under
 * its own seed, then the sitting's original questions (src/lib/past-paper-items.ts) placed into
 * slots of the same question type and difficulty, hard Module 2 first, so every module keeps its
 * difficulty mix. First editions keep their seeds and still regenerate exactly, so attempts
 * started on them grade.
 */
export const PAST_PAPER_EDITION_SEED = 1_503_000_000;

/** Edition-only copies of shared items whose passages fall below the official 25 words. */
const PAST_PAPER_PASSAGE_FIXES: [from: string, to: string][] = [
  [
    "The kitten was so ___ that",
    "Adopted from a local animal shelter in early spring, the kitten was so ___ that",
  ],
];

/** The official Reading and Writing domains, in test order. */
const RW_DOMAIN: Record<string, number> = {
  words: 0,
  structure: 0,
  "cross-text": 0,
  central: 1,
  "evidence-text": 1,
  "evidence-data": 1,
  inference: 1,
  boundaries: 2,
  form: 2,
  transition: 3,
  synthesis: 3,
};
const passageWords = (q: ExamQuestion) => q.passage.trim().split(/\s+/).filter(Boolean).length;

function placeItem(modules: ExamQuestion[][], item: ExamQuestion, placed: Set<string>) {
  const open = (q: ExamQuestion) => !placed.has(q.id) && q.difficulty === item.difficulty;
  const tests: ((q: ExamQuestion) => boolean)[] =
    item.section === "rw"
      ? [
          (q) => open(q) && reviewedReadingType(q) === reviewedReadingType(item),
          (q) =>
            open(q) && RW_DOMAIN[reviewedReadingType(q)] === RW_DOMAIN[reviewedReadingType(item)],
        ]
      : [
          (q) =>
            open(q) && mathDomain(q.skill) === mathDomain(item.skill) && q.input === item.input,
          (q) => open(q) && q.input === item.input,
        ];
  for (const fits of tests)
    for (const module of modules) {
      // Prefer a slot whose passage is below the official 25 words, then the shortest passage.
      const slots = module
        .map((q, slot) => ({ q, slot }))
        .filter(({ q }) => fits(q))
        .sort((a, b) => passageWords(a.q) - passageWords(b.q));
      if (slots[0]) {
        module[slots[0].slot] = item;
        placed.add(item.id);
        return;
      }
    }
  throw new Error(`Past paper: no ${item.difficulty} slot for ${item.id}`);
}

export function createPastPaperEdition(paper: DatedFormId, now = Date.now()): ExamState {
  const index = TIMED_DATED_FORMS.findIndex((form) => form.id === paper);
  const items = PAST_PAPER_ITEMS[paper];
  if (index < 0 || !items) throw new Error(`Past paper: no second edition for ${paper}`);
  const seed = PAST_PAPER_EDITION_SEED + index;
  const firstEdition = createDatedPracticeExam(paper, now, true, false, false);
  const { variedModules: _unused, ...plain } = firstEdition;
  const base = prepareRealisticExam({ ...plain, seed }, 18);
  const rwOne = [...base.modules[0]!];
  const rwTwo = [...base.modules[1]!];
  const mathOne = [...base.modules[3]!];
  const mathTwo = [...base.modules[4]!];
  const placed = new Set<string>();
  for (const item of items)
    placeItem(item.section === "rw" ? [rwTwo, rwOne] : [mathTwo, mathOne], item, placed);
  for (const module of [mathOne, mathTwo])
    module.sort((a, b) => difficulty[a.difficulty] - difficulty[b.difficulty]);
  const repair = (q: ExamQuestion) => {
    const fixed = repairPassage(q);
    for (const [from, to] of PAST_PAPER_PASSAGE_FIXES)
      if (fixed.passage.includes(from))
        return { ...fixed, id: `${q.id}-pp2`, passage: fixed.passage.replace(from, to) };
    return fixed;
  };
  return {
    ...base,
    modules: {
      ...base.modules,
      0: rwOne.map(repair),
      1: rwTwo.map(repair),
      3: mathOne,
      4: mathTwo,
    },
    datedForm: paper,
    seed,
    realistic: 18,
  };
}

export function datedExamFromSeed(mode: string, seed: number, variedModules = true) {
  if (mode !== "full") return undefined;
  if (seed === FORECAST_SECOND_EDITION_SEED) return createDecemberForecastExam(0);
  const edition = TIMED_DATED_FORMS[seed - PAST_PAPER_EDITION_SEED];
  if (edition && PAST_PAPER_ITEMS[edition.id]) return createPastPaperEdition(edition.id, 0);
  const reviewed = seed >= FIRST_REVIEWED_DATED_SEED;
  const form = TIMED_DATED_FORMS[seed - (reviewed ? FIRST_REVIEWED_DATED_SEED : FIRST_DATED_SEED)];
  return form ? createDatedPracticeExam(form.id, 0, reviewed, variedModules, false) : undefined;
}

// The packet and public recaps inform the skills. These scenarios and values are original.
function packetInspiredMath(index: number): ExamQuestion {
  const n = index + 3;
  const variants = [
    {
      skill: "Advanced Math",
      prompt:
        "For the function f defined by f(x) = √(3x − " +
        (3 * n - 1) +
        ") + 2, what value of x satisfies f(x) = 6?",
      value: n + 5,
      wrong: [n + 1, n + 4, n + 6],
      explanation:
        "The radical must equal 4. Squaring gives 3x − " +
        (3 * n - 1) +
        " = 16. Solve for x, then substitute to check the result.",
    },
    {
      skill: "Algebra",
      prompt:
        "A stationery shop sells packs of plain and ruled cards. A total of " +
        5 * n +
        " packs are sold. The number of plain packs sold is " +
        n +
        " greater than the number of ruled packs sold. How many ruled packs are sold?",
      value: 2 * n,
      wrong: [n, 3 * n, 4 * n],
      explanation:
        "If r is the number of ruled packs, then r + (r + " + n + ") = " + 5 * n + ". Solve for r.",
    },
    {
      skill: "Problem-Solving and Data Analysis",
      prompt:
        "A studio recorded daily rental times. Three rentals lasted " +
        n +
        " hours, four lasted " +
        (n + 2) +
        " hours, and two lasted " +
        (n + 7) +
        " hours. What is the median rental time, in hours?",
      value: n + 2,
      wrong: [n, n + 3, n + 7],
      explanation:
        "The fifth of the nine values is the median. Values four through seven are all " +
        (n + 2) +
        ".",
    },
    {
      skill: "Geometry and Trigonometry",
      prompt:
        "A circular stage has radius " +
        3 * n +
        " feet. A sector of the stage has a central angle of 120°. What is the area of the sector, in square feet, divided by π?",
      value: 3 * n * n,
      wrong: [2 * n * n, 6 * n * n, 9 * n * n],
      explanation:
        "A 120° sector has one-third of the circle's area. Divide the square of the radius by 3.",
    },
  ];
  const item = variants[[0, 1, 2, 3, 0, 3, 2][index]!]!;
  const choices = item.wrong.map(String);
  const answer = index % 4;
  choices.splice(answer, 0, String(item.value));
  return {
    id: "packet-inspired-math-" + index,
    section: "math",
    difficulty: "standard",
    input: "choice",
    skill: item.skill,
    prompt: item.prompt,
    explanation: item.explanation,
    passage: "",
    choices,
    answer: String(answer),
  };
}
