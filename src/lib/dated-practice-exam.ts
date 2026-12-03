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
import { createFreeExam, type ExamState } from "./exam-engine";
import { HARD_READING_QUESTIONS } from "./extended-reading";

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
 * A fixed form, the same for every student. Compared with the first edition it:
 *  - keeps every Reading and Writing passage within the official 25-150 words;
 *  - fills hard Module 2's reading block with questions the difficulty review accepted as advanced,
 *    weighted toward the types test-takers report as hardest (inferences, textual and data
 *    evidence), with one cross-text pair, in the official domain order;
 *  - removes repeated Math structures and adds the most-reported hard quadratic pattern (a
 *    parameter fixed by a double root and a stated range) and a piecewise model, while keeping
 *    hard Math Module 2 lighter than the regular hard module, as fall 2026 reports describe.
 * The first edition keeps its own seed, so attempts started on it still regenerate exactly.
 */
export const FORECAST_SECOND_EDITION_SEED = 1_502_000_000;

const FORECAST_READING_IDS = {
  structure: ["v18-copies-structure-6", "v18-final-structure-3", "v18-copies-structure-19"],
  central: ["v18-supply4-central-9"],
  evidenceText: ["v18-exemplar-evidence-text-2", "v18-supply-evidence-text-6"],
  inference: ["v18-supply2-inference-0", "v18-supply3-inference-2", "v18-exemplar-inference-4"],
};

/**
 * The owner's standard keeps hard Module 2 reading long (see LONG_EXAM_PASSAGE_WORDS), while the
 * official limit is 150 words. These December-only copies add one neutral context sentence so each
 * passage lands between 130 and 150 words; the evidence, choices and keys are unchanged. The shared
 * v18 items stay as they are (their fingerprint is released).
 */
const FORECAST_CONTEXT: Record<string, (passage: string) => string> = {
  "v18-copies-structure-6": (p) =>
    "The league has recognized official statistics since its founding in 1901, but its earliest records survive only in the newspapers that covered its games. " + p,
  "v18-final-structure-3": (p) =>
    "The sonatas, written over a period of twelve years, are among the composer’s most frequently performed works. " + p,
  "v18-copies-structure-19": (p) =>
    "Such a catalog helps engineers estimate how often strong earthquakes recur in the region, which in turn shapes the building codes its cities adopt for new hospitals, schools, and bridges. " + p,
  "v18-supply4-central-9": (p) =>
    "Estimating the populations of ancient cities is difficult, because few kept records of how many people lived in them, so archaeologists usually have to work from the physical remains of their buildings and streets. " + p,
  "v18-exemplar-evidence-text-2": (p) =>
    "The task, often called a flanker task, has been used in hundreds of studies of attention in both children and adults. " + p,
  "v18-supply-evidence-text-6": (p) =>
    "The school’s six-month program teaches web development, data analysis, and the basics of designing software for mobile devices, and most of its graduates take jobs at companies in nearby cities. " + p,
  "v18-supply2-inference-0": (p) =>
    "The condition is treatable but often causes no noticeable symptoms in its early stages. " + p,
  "v18-supply3-inference-2": (p) =>
    "The intersection joins two state highways at a four-way stop, and traffic through it has grown steadily since a large distribution center opened nearby in 2019. " + p,
  "v18-exemplar-inference-4": (p) =>
    p.replace(
      "over nearly a century.",
      "over nearly a century. Most of these lawsuits were heard in the town’s small commercial court.",
    ),
  "dated-rw-6-1": (p) =>
    p
      .replace(
        "tested three hull designs.",
        "tested three hull designs. Each of the three designs was run fifty times along a straight course in an indoor tank, where the water was kept still and no wind reached the hulls.",
      )
      .replace(
        "recommended it for use on calm lakes.",
        "recommended it for use on calm lakes. The team noted that the narrow hull also used the least battery power per run in every trial.",
      )
      .replace(
        "tested the same designs outdoors.",
        "tested the same designs outdoors, over a week on a large reservoir where the wind usually rises sharply around midday.",
      ),
};

const withForecastContext = (q: ExamQuestion): ExamQuestion => {
  const extend = FORECAST_CONTEXT[q.id];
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
    const made = shape.make(5_120_000 + salt * 101 + attempt, family.difficulty, input === "number");
    if (made) return made;
  }
  throw new Error(`December forecast: ${id} produced no question`);
}

export function createDecemberForecastExam(now = Date.now()): ExamState {
  const first = createDatedPracticeExam(DECEMBER_FORECAST_FORM.id, now, true, false, false);
  const supply = forecastSupply();
  const pick = (ids: readonly string[]) =>
    ids.map((id) => {
      const q = supply.get(id);
      if (!q) throw new Error(`December forecast: missing ${id}`);
      return q;
    });

  // Reading and Writing Module 2: the reading block in official order (Craft and Structure, then
  // Information and Ideas). The first edition's cross-text pair and two data items stay.
  const reading = [...first.modules[1]!];
  const block = reading.flatMap((q, slot) => (englishQuestionOrder(q) === 1 ? [slot] : []));
  const kept = (type: string, count: number) =>
    reading.filter((q) => englishQuestionOrder(q) === 1 && reviewedReadingType(q) === type).slice(0, count);
  const ordered = [
    ...pick(FORECAST_READING_IDS.structure),
    ...kept("cross-text", 1),
    ...pick(FORECAST_READING_IDS.central),
    ...pick(FORECAST_READING_IDS.evidenceText),
    ...kept("evidence-data", 2),
    ...pick(FORECAST_READING_IDS.inference),
  ];
  if (ordered.length !== block.length)
    throw new Error(`December forecast: ${ordered.length} reading items for ${block.length} slots`);
  block.forEach((slot, index) => {
    reading[slot] = withForecastContext(ordered[index]!);
  });

  // Math: replace any structure that repeats within the test, then add the discriminant pattern.
  const mathOne = [...first.modules[3]!];
  const mathTwo = [...first.modules[4]!];
  // Repeats inside Module 1 get standard families; the first repeat in Module 2 gets a hard Algebra
  // family; any further Module 2 repeat keeps its hard version and replaces its Module 1 twin
  // instead, so the hard module keeps its Algebra and no scenario appears twice in one module.
  const firstModuleFixes = ["combined-mean-missing-count", "exponential-from-two-values"];
  const secondModuleFixes = ["draining-tank-fraction"];
  const twinFixes = ["allowance-plan-crossing"];
  let salt = 0;
  const seenOne = new Map<string, number>();
  mathOne.forEach((q, slot) => {
    if (seenOne.has(mathShapeKey(q)) && firstModuleFixes.length)
      mathOne[slot] = forecastFamily(firstModuleFixes.shift()!, q.input, salt++);
    seenOne.set(mathShapeKey(mathOne[slot]!), slot);
  });
  const seenTwo = new Set<string>();
  mathTwo.forEach((q, slot) => {
    const key = mathShapeKey(q);
    const twin = seenOne.get(key);
    if (seenTwo.has(key) || (twin !== undefined && secondModuleFixes.length)) {
      mathTwo[slot] = forecastFamily(secondModuleFixes.shift() ?? twinFixes[0]!, q.input, salt++);
    } else if (twin !== undefined && twinFixes.length) {
      mathOne[twin] = forecastFamily(twinFixes.shift()!, mathOne[twin]!.input, salt++);
    }
    seenTwo.add(mathShapeKey(mathTwo[slot]!));
  });
  const quadratic = mathTwo.findIndex(
    (q) => q.difficulty === "standard" && /advanced/i.test(q.skill) && q.input === "choice",
  );
  if (quadratic >= 0) mathTwo[quadratic] = forecastFamily("double-root-parameter-range", "choice", salt++);
  mathOne.sort((a, b) => difficulty[a.difficulty] - difficulty[b.difficulty]);
  mathTwo.sort((a, b) => difficulty[a.difficulty] - difficulty[b.difficulty]);

  const { variedModules: _unused, ...rest } = first;
  return {
    ...rest,
    modules: { ...first.modules, 1: reading, 3: mathOne, 4: mathTwo },
    datedForm: DECEMBER_FORECAST_FORM.id,
    seed: FORECAST_SECOND_EDITION_SEED,
  };
}

export function datedExamFromSeed(mode: string, seed: number, variedModules = true) {
  if (mode !== "full") return undefined;
  if (seed === FORECAST_SECOND_EDITION_SEED) return createDecemberForecastExam(0);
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
