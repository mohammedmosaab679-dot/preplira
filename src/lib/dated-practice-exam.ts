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
 * the original type-matched slots, hard Module 2 first, followed by an edition-only difficulty
 * review and sitting-specific demand adjustments. First editions keep their seeds and still regenerate exactly, so attempts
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

const PAST_PAPER_RELABELLED = new Set([
  "pp2-october-2026-math-0",
  "pp2-august-2025-cross-text-0",
  "pp2-august-2025-evidence-data-2",
  "pp2-august-2025-inference-3",
  "pp2-august-2025-math-0",
  "pp2-august-2025-math-4",
  "pp2-november-2025-transition-1",
  "pp2-november-2025-evidence-data-4",
  "pp2-november-2025-math-1",
  "pp2-november-2025-math-2",
  "pp2-november-2025-math-3",
  "pp2-december-2025-cross-text-0",
  "pp2-december-2025-inference-2",
  "pp2-december-2025-evidence-data-4",
  "pp2-december-2025-math-0",
  "pp2-december-2025-math-2",
  "pp2-june-2026-transition-1",
  "pp2-june-2026-central-4",
  "pp2-june-2026-math-0",
  "pp2-june-2026-math-2",
  "pp2-october-2026-words-0",
  "pp2-october-2026-boundaries-1",
  "pp2-october-2026-evidence-data-2",
  "pp2-october-2026-math-2",
  "pp2-november-2026-synthesis-1",
  "pp2-november-2026-transition-2",
  "pp2-november-2026-math-1",
  "pp2-november-2026-math-3",
]);

function placeItem(modules: ExamQuestion[][], item: ExamQuestion, placed: Set<string>) {
  // Keep Claude's selected slots when a proposed hard item is relabeled: a label review
  // must not silently change which other questions the sitting contains.
  const slotLevel = PAST_PAPER_RELABELLED.has(item.id) ? "advanced" : item.difficulty;
  const open = (q: ExamQuestion) => !placed.has(q.id) && q.difficulty === slotLevel;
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

/** Review a shared item only in this unreleased edition; preserve its source everywhere else. */
function pastPaperCopy(q: ExamQuestion, change: Partial<ExamQuestion>): ExamQuestion {
  return { ...q, ...change, id: `${q.id}-pp2-demand` };
}

/** Shorten the reasoning chain without introducing another family or changing its context. */
function pastPaperMathTarget(
  q: ExamQuestion,
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  position: 0 | 1 | 2 | 3,
): ExamQuestion {
  const choices = [...wrong.slice(0, position), answer, ...wrong.slice(position)];
  return pastPaperCopy(q, {
    prompt,
    explanation,
    difficulty: "standard",
    choices: q.input === "number" ? [] : choices,
    answer: q.input === "number" ? answer : String(position),
  });
}

function augustClosingDemand(q: ExamQuestion): ExamQuestion {
  if (q.id.endsWith("v8-grammar-transition-58"))
    return pastPaperCopy(q, {
      passage:
        "A tax on sugar can reduce the amount consumers buy without changing the sugar content of the products still sold. Conversely, manufacturers may reformulate their products in response to the tax even if consumers buy as many of those products as before. A study that measures only changes in the quantity of taxed products purchased would capture the first response but could miss the second. The researchers want to assess the tax's effect on sugar consumption through both routes. ___ they plan to combine sales records with measurements of the products' sugar content rather than treat either measure alone as sufficient.",
      choices: ["Nevertheless,", "For instance,", "Accordingly,", "Similarly,"],
      answer: "2",
      explanation:
        "The final sentence gives the methodological consequence of needing to capture both routes. It neither contrasts with that need nor provides an example or a parallel case: combining the measures follows from their separate limitations.",
      difficulty: "advanced",
    });
  if (q.id.endsWith("v14-language-transition-40"))
    return pastPaperCopy(q, {
      passage:
        "Reviewers complained that the film's hero is absent from its longest scene, in which a dozen minor characters wait for a train. They assumed that his absence interrupts the story's concern with his influence on the town. The director, however, regards the scene as the clearest expression of that concern: the characters repeat his sayings and organize their plans around his expected return without recognizing how thoroughly he directs their lives. His influence is most visible precisely because he is not there to issue instructions; ___ having him enter the scene would obscure the dependence that his absence reveals.",
      choices: ["instead,", "likewise,", "meanwhile,", "indeed,"],
      answer: "3",
      explanation:
        "The counterfactual about his entrance reinforces the director's explanation of why absence reveals influence. It strengthens the preceding claim rather than replacing it, comparing a separate case, or describing simultaneous action.",
      difficulty: "advanced",
    });
  if (q.id.endsWith("rw-varied-notes-8"))
    return pastPaperCopy(q, {
      passage:
        "While researching a topic, a student has taken the following notes:\n• An archive keeps an original scan and a repaired version of a damaged photograph.\n• The repaired version fills missing sections with an illustrator's reconstructions.\n• Exhibitions use it to make the depicted scene easier to recognize.\n• Some reconstructed details are plausible but cannot be verified from the surviving photograph.\n• The original scan records the surviving details, stains, and tears.\n• Comparing the files reveals where reconstruction has replaced missing evidence.",
      prompt:
        "The student wants to explain why the repaired version's usefulness for exhibitions does not make the original scan unnecessary for research. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
      choices: [
        "Although the repaired image makes the scene easier to recognize, comparison with the original scan distinguishes surviving evidence from plausible but unverified reconstructions.",
        "Since both versions depict the same scene, researchers can use the repaired image to verify details that are missing from the damaged photograph.",
        "The original scan records stains and tears, whereas the repaired version records the scene before those forms of damage occurred.",
        "The archive keeps two versions because the original scan is intended for research and the repaired version makes the depicted scene easier to recognize in exhibitions.",
      ],
      answer: "0",
      explanation:
        "The key connects the exhibition benefit with the research need to distinguish evidence from reconstruction. The last choice names the uses but does not explain the research need. The others wrongly treat reconstructed details as verified historical evidence.",
      difficulty: "advanced",
    });
  if (q.id.endsWith("v8-grammar-synthesis-94"))
    return pastPaperCopy(q, {
      passage:
        "While researching a topic, a student has taken the following notes:\n• Researchers played recorded bee sounds to silverbell flowers.\n• Intact flowers made sweeter nectar within three minutes.\n• Flowers whose petals were removed did not respond.\n• Petal removal also damaged nectar-producing tissue, which could itself prevent a response.\n• In a second experiment, researchers restrained intact petals without damaging that tissue.\n• Flowers with restrained petals did not respond, but flowers given the same handling without restraint did.",
      prompt:
        "The student wants to explain how the second experiment addresses a limitation of the first experiment's evidence that petal movement contributes to the response. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
      choices: [
        "Because intact flowers responded to bee sounds within three minutes, the failure of flowers with removed petals to respond established that movement alone controls nectar sweetness.",
        "Restraining intact petals prevented the response without damaging nectar-producing tissue, making tissue damage a less plausible explanation for the result than it was after petal removal.",
        "Restrained flowers did not respond to recorded bee sounds, confirming that bee sounds cannot stimulate nectar production in flowers with intact petals.",
        "Both experiments found a response in some flowers but not others, showing that removing petals and restraining petals have identical effects on nectar-producing tissue.",
      ],
      answer: "1",
      explanation:
        "Restraint separates petal movement from tissue damage, the confound in the removal experiment; the handling control rules out handling alone. The other choices overstate what removal establishes, generalize to all intact petals, or falsely equate the procedures' effects on tissue.",
      difficulty: "advanced",
    });
  // The remaining closing transition is a straightforward contrast, below the four above.
  if (q.id.endsWith("v8-language-transition-66"))
    return pastPaperCopy(q, { difficulty: "standard" });
  return q;
}

function octoberBriskMath(q: ExamQuestion): ExamQuestion {
  // These retain the longest reasoning chains and will sort into positions 20–22.
  if (
    /v18-double-root-parameter-range|module-two-inscribed-circle|module-two-delta-absolute-parameter/.test(
      q.id,
    )
  )
    return q;
  if (q.id.includes("v11-four-solutions-squares"))
    return pastPaperMathTarget(
      q,
      "The graph of y = |x² − 9| intersects the horizontal line y = 6 at four points. What is the greater of the two possible values of x² at these intersections?",
      "15",
      ["3", "9", "36"],
      "At an intersection, x² − 9 equals 6 or −6, giving x² = 15 or 3. The greater value is 15.",
      2,
    );
  if (q.id.includes("v18-constrained-product-maximum"))
    return pastPaperMathTarget(
      q,
      "The positive numbers x and y satisfy x + 4y = 16 and x = 4y. What is the value of xy?",
      "16",
      ["2", "8", "32"],
      "Substituting x = 4y gives 8y = 16, so y = 2 and x = 8. Then xy = 8(2) = 16.",
      2,
    );
  if (q.id.includes("v13-sliced-pyramid"))
    return pastPaperMathTarget(
      q,
      "A square pyramid has a height of 27 centimeters. A plane parallel to its base cuts it 18 centimeters from the top, forming a square slice with sides of length 4 centimeters. What is the side length, in centimeters, of the pyramid's base?",
      "6",
      ["8/3", "9", "12"],
      "The slice and base have side-length ratio 18/27 = 2/3, so the base side is 4 ÷ (2/3) = 6 centimeters.",
      1,
    );
  if (q.id.includes("v13-track-runners"))
    return pastPaperMathTarget(
      q,
      "Two runners run at constant speeds around a 480-meter track. Their speeds sum to 8 meters per second. Starting together and running in the same direction, the faster runner first catches the slower after 240 seconds. What is the faster runner's speed, in meters per second?",
      "5",
      ["2", "4", "6"],
      "Their speed difference is 480/240 = 2. Adding f + s = 8 and f − s = 2 gives 2f = 10, so f = 5.",
      2,
    );
  if (q.id.includes("v4-parameter-elimination"))
    return pastPaperMathTarget(
      q,
      "For a nonzero constant k, the equations 5x + 13y = 101 and (5 + k)x + (13 + 2k)y = 101 + 16k have the same solution (x, y). What is the value of x + 2y?",
      "16",
      ["9", "32", "101"],
      "Subtracting the first equation from the second gives kx + 2ky = 16k. Since k is nonzero, divide by k to obtain x + 2y = 16.",
      1,
    );
  if (q.id.includes("v18-draining-tank-fraction"))
    return pastPaperMathTarget(
      q,
      "Water is drained from a full tank at a constant rate. Two hours after draining begins, the tank holds 350 liters, and four hours after draining begins, it holds 300 liters. How many hours after draining begins will the tank be empty?",
      "16",
      ["12", "14", "18"],
      "The tank loses 350 − 300 = 50 liters in 2 hours, or 25 liters per hour. It started with 350 + 2(25) = 400 liters, so it is empty after 400/25 = 16 hours. 14 hours would be 350/25, measured from the wrong starting volume.",
      2,
    );
  if (q.id.includes("v11-diamond-area"))
    return pastPaperMathTarget(
      q,
      "In the xy-plane, the graph of 2|x| + 3|y| = 30 intersects the positive x-axis at (a, 0) and the positive y-axis at (0, b). What is the value of a + b?",
      "25",
      ["15", "30", "50"],
      "On the x-axis y = 0, so 2|x| = 30 and a = 15. On the y-axis x = 0, so 3|y| = 30 and b = 10. Then a + b = 25.",
      1,
    );
  // The remaining tasks are standard with Desmos: a quadratic interval or vertex,
  // two weighted totals, tiered commission, a sector ratio, a line transform, and a tangent slope.
  return q.difficulty === "advanced" ? pastPaperCopy(q, { difficulty: "standard" }) : q;
}

function calibratePastPaper(paper: DatedFormId, reading: ExamQuestion[], math: ExamQuestion[]) {
  const mediumReading: Partial<Record<DatedFormId, string[]>> = {
    "november-2025": [
      "v8-grammar-boundaries-4",
      "sat-style-rw-boundaries-4-2-advanced",
      "v8-grammar-form-37",
      "v8-grammar-form-33",
      "v10-language-form-30",
      "sat-style-rw-transition-12-5-advanced",
    ],
    "december-2025": [
      "v8-language-boundaries-14",
      "v8-language-boundaries-17",
      "v8-language-form-44",
      "v8-language-form-42",
      "v8-language-transition-64",
      "v8-grammar-synthesis-92",
    ],
  };
  const mediumMath: Partial<Record<DatedFormId, string[]>> = {
    "august-2025": ["multi-infinite-system-sum", "coefficients-after-scale", "v13-small-vehicles"],
    "november-2026": [
      "variant-math-parameter-system",
      "graph6-transformed-line",
      "pick-math-system-9",
    ],
  };
  reading.forEach((q, slot) => {
    if ((mediumReading[paper] ?? []).some((key) => q.id.endsWith(key)))
      reading[slot] = pastPaperCopy(q, { difficulty: "standard" });
    else if (paper === "august-2025") reading[slot] = augustClosingDemand(q);
  });
  math.forEach((q, slot) => {
    if (paper === "october-2026") math[slot] = octoberBriskMath(q);
    else if ((mediumMath[paper] ?? []).some((key) => q.id.includes(key)))
      math[slot] = pastPaperCopy(q, { difficulty: "standard" });
  });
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
  calibratePastPaper(paper, rwTwo, mathTwo);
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
