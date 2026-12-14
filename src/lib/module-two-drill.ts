import {
  STAGES,
  adaptiveFormLimit,
  advanceExam,
  createAdaptiveExam,
  prepareRealisticExam,
  type ExamState,
} from "./exam-engine";
import type { ExamQuestion } from "./exam-bank";
import {
  EXTREME_ALGEBRA_FAMILIES,
  EXTREME_DATA_FAMILIES,
  extremeDataQuestion,
} from "./extreme-data";
import { mathShapeKey } from "./math-shapes";
import {
  APPROVED_MATH_FAMILIES,
  APPROVED_READING,
  FLAWED_FOR_DRILLS,
  questionFamily,
} from "./extreme-approved";

export type DrillLevel = "hard" | "extreme";

/**
 * Module 2 simulators, one subject at a time, with the real module's timing. Module 1 is built only
 * so Module 2 avoids its questions, then dropped, so the student sees one module and gets accuracy
 * rather than a 200–800 score.
 *
 * "hard" is a real hard Module 2 (650+). "extreme" (750+) takes the most demanding question of each
 * skill from several tests, with College Board's mix: in Math the real shares of each domain, with
 * data questions built from Codex-approved families that have tables and graphs; in Reading and
 * Writing the real shares of Craft and Structure, Information and Ideas, Standard English
 * Conventions and Expression of Ideas. Both are built here, so exams and their locks are untouched.
 */

/** Most other tests a swap may read. Reading tests are cheap to build, Math ones are not. */
const MOST_PAPERS = { hard: { rw: 14, math: 14 }, extreme: { rw: 40, math: 16 } } as const;

/** Codex judged this question truly 750+ (see extreme-approved.ts). */
const approved = (q: ExamQuestion) => {
  const id = q.id.split("-pick-")[1] ?? q.id;
  return APPROVED_READING.has(id) || APPROVED_MATH_FAMILIES.has(questionFamily(id));
};

const LEVELS = {
  hard: { papers: { rw: 1, math: 1 }, constants: 3 },
  extreme: { papers: { rw: 8, math: 5 }, constants: 2 },
} as const;

/** Left out of the extreme drill: Codex judged them too easy for 750+. */
const TOO_EASY = new Set([
  // Direct grammar rules or explicit transitions without close distractors.
  "v22-mid-transition-0",
  "v8-grammar-transition-61",
  "v12-structure-transition-16",
  "v8-language-boundaries-17",
  "v8-grammar-boundaries-6",
  "v8-language-form-53",
  "v10-language-form-30",
  "v22-mid-words-5",
  "reviewed-rw-focus-microfilm-captions",
  "v8-language-boundaries-22",
  "v14-language-boundaries-2",
  "v10-language-form-36",
  "v22-hard2-form-24",
  "v10-language-form-32",
  "v8-language-form-34",
  "v22-hard2-transition-22",
  "extended-rw-brushes",
  "v8-grammar-synthesis-97",
  "reasoning-rw-v6-7",
  "v22-hard2-boundaries-61",
  "v14-language-form-20",
  "v10-language-form-23",
  "v14-language-form-25",
  "extended-rw-census",
  "v22-long2-synthesis-7",
  "v8-language-synthesis-79",
  "satfam~v22-system-solution-line-constant~86039",
  "variant-math-weighted-percent-155",
  "satfam~v17-phone-plans~91506",
  "satfam~v18-draining-tank-fraction~96811",
  "satfam~v13-two-viewpoints~94301",
  "satfam~v19-conditional-missing-cell~37269",
  "satfam~graph6-residual-comparison~94512",
  "satfam~v19-system-table-intersection~21014",
  "satfam~v17-tank-two-stages~74799",
]);

/** Reading and Writing skills in the order of the real test's sections. */
const RW_ORDER = [
  "Words in Context",
  "Text Structure and Purpose",
  "Cross-Text Connections",
  "Central Ideas and Details",
  "Command of Evidence",
  "Inferences",
  "Boundaries",
  "Form, Structure, and Sense",
  "Transitions",
  "Rhetorical Synthesis",
];
/** Reading and Writing places in the extreme module, like a real hard Module 2 (27 questions). */
const RW_PLAN: Record<string, number> = {
  "Words in Context": 4,
  "Text Structure and Purpose": 2,
  "Cross-Text Connections": 2,
  "Central Ideas and Details": 2,
  "Command of Evidence": 4,
  Inferences: 2,
  Boundaries: 3,
  "Form, Structure, and Sense": 3,
  Transitions: 2,
  "Rhetorical Synthesis": 3,
};
/** Left out of both drills: Codex judged them clearly easy even for Hard (one step, stated answer). */
const HARD_TOO_EASY = new Set([
  "satfam~one-point-distance",
  "satfam~one-savings-goal",
  "satfam~intercept-meaning",
  "satfam~v19-intercept-interpretation",
  "satfam~v19-percent-base-recovery",
  "satfam~v11-difference-of-outputs",
  "satfam~v10-tripling",
  "v10-language-synthesis-81",
  "v10-language-synthesis-89",
  "v10-language-synthesis-98",
  "reviewed-rw-atlas-vantage",
  "reviewed-rw-telescope-time",
  "v10-language-boundaries-15",
  "v8-language-form-36",
]);
/**
 * Drill-only replacements for two synthesis questions Codex found too easy for 750+. Each new
 * question is original: every choice uses the notes accurately and meets part of the goal, and
 * only one meets all of it. Exams keep their own questions; the swap happens only in the Extreme
 * drill, and only while the original's key is the expected text.
 */
export const DRILL_REPLACEMENTS: Record<
  string,
  {
    originalKey: string;
    passage: string;
    prompt: string;
    choices: [string, string, string, string];
    answer: "0" | "1" | "2" | "3";
    explanation: string;
  }
> = {
  "v8-language-synthesis-83": {
    originalKey:
      "The city should favor trees with broad, dense crowns, since their shade would keep cooling streets even when a lack of water limits cooling from vapor.",
    passage:
      "While researching a topic, a student has taken the following notes:\n" +
      "• Mosaic workshops in the towns of Ostra and Velin both made their tiles from recycled bottle glass.\n" +
      "• Ostra artists cut the glass into uniform squares about 1 centimeter wide.\n" +
      "• Velin artists kept the irregular shapes the glass took when the bottles shattered.\n" +
      "• Both workshops paid the same price for their glass.\n" +
      "• Art historian Noor Halabi argues that Velin's irregular pieces were a deliberate style rather than a way to save money.",
    prompt:
      "The student wants to emphasize a difference in how the two workshops used the same material. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Ostra artists cut their glass into uniform squares, whereas Velin artists kept irregular shapes, a choice Noor Halabi argues was a deliberate style rather than a saving.",
      "Although both Ostra and Velin made their tiles from recycled bottle glass, Ostra artists cut it into uniform squares, whereas Velin artists kept its shattered shapes.",
      "Ostra and Velin both bought recycled bottle glass at the same price, yet Noor Halabi argues that Velin's irregular pieces reflect a deliberate style of its own.",
      "Because Ostra and Velin paid the same price for their recycled bottle glass, Noor Halabi concludes that Velin's irregular tiles were not a way to save money.",
    ],
    answer: "1",
    explanation:
      "The goal has two parts: the material is the same, and the workshops used it differently. Only this choice states both. The first gives the difference but never says the glass was the same; the third mentions the shared glass but does not say how Ostra used it; the fourth turns the price into a cause of Halabi's view, which the notes never claim.",
  },
  "rw-varied-notes-11": {
    originalKey:
      "Rubbings record raised areas of carvings on paper, and the library’s copies preserve details of boundary stones whose carvings later became difficult to read.",
    passage:
      "While researching a topic, a student has taken the following notes:\n" +
      "• A pollen core is a column of lake mud; each layer keeps pollen from the plants that grew nearby when it formed.\n" +
      "• Historians had dated the start of farming around Lake Teral to about 900 CE, when village records first mention fields.\n" +
      "• In 2022, Ilse Moreau analyzed a pollen core from Lake Teral.\n" +
      "• Grain pollen first appears in layers dated to about 650 CE.\n" +
      "• Tree pollen falls sharply in the same layers.",
    prompt:
      "The student wants to present Moreau's finding to an audience unfamiliar with pollen cores, emphasizing how the finding challenges an earlier view. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Ilse Moreau found grain pollen in Lake Teral layers dated to about 650 CE, which suggests that farming began there about 250 years before the date historians took from village records.",
      "A pollen core is a column of lake mud whose layers keep pollen from nearby plants, and Ilse Moreau's core from Lake Teral shows grain pollen rising and tree pollen falling around 650 CE.",
      "Village records first mention fields around Lake Teral in 900 CE, but in pollen cores, columns of lake mud that keep pollen, tree pollen there falls sharply around 650 CE.",
      "Ilse Moreau's pollen core, a column of lake mud whose layers keep pollen from nearby plants, shows grain at Lake Teral by about 650 CE, centuries before the 900 CE date historians had used.",
    ],
    answer: "3",
    explanation:
      "The goal needs three things: explain what a pollen core is, give Moreau's finding, and show that it challenges the earlier 900 CE date. Only this choice does all three. The first skips the explanation of pollen cores; the second explains and reports but never mentions the earlier view; the third contrasts with the records but reports only falling tree pollen, which does not by itself show farming.",
  },
};

/** Swaps in DRILL_REPLACEMENTS, keeping the question's id, skill and difficulty. */
export function harderInDrill(q: ExamQuestion): ExamQuestion {
  const next = DRILL_REPLACEMENTS[pickId(q)];
  if (!next || q.choices[Number(q.answer)] !== next.originalKey) return q;
  const { passage, prompt, choices, answer, explanation } = next;
  return { ...q, passage, prompt, choices: [...choices], answer, explanation };
}

const RW_EASY = ["Boundaries", "Form, Structure, and Sense", "Transitions"];

/** Question types College Board almost never uses; left out of the extreme Math module. */
const EXTREME_AVOID = new Set([
  "satfam~v18-five-integers-greatest",
  "satfam~v11-factorable-count",
  "satfam~multi-rebound-distance",
  "satfam~v13-rental-car-miles",
  "satfam~v22-tables-seats-rental-cost",
]);
const RW_REASONING = [
  "Inferences",
  "Command of Evidence",
  "Cross-Text Connections",
  "Rhetorical Synthesis",
  "Central Ideas and Details",
  "Text Structure and Purpose",
  "Words in Context",
];

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** "where k is a constant" style questions; "a constant rate" does not count. */
export function usesConstantParameter(q: Pick<ExamQuestion, "prompt" | "passage">) {
  return /\bwhere\b[^.?!\n]*\bconstants?\b|\b(?:is|are)\s+(?:an?\s+)?(?:[a-z]+\s+){0,2}constants?\b|\bconstants?\s+[a-z]\b/i.test(
    `${q.prompt} ${q.passage}`,
  );
}

/**
 * A rough rank of how demanding a question is, only used to pick among questions of one skill.
 * Surface measures cannot tell a 750+ question from a merely long one (Codex's review), so they are
 * capped and the "too easy" list above does the rest.
 */
export function demandScore(q: ExamQuestion) {
  if (q.section === "math") {
    const parts = q.explanation.split(/[.?!]\s/).filter((part) => part.trim()).length;
    return Math.min(parts, 6) * 2 + Math.min(words(q.prompt) / 8, 5) + (q.figure ? 1 : 0);
  }
  if (RW_EASY.includes(q.skill)) return 5;
  const choiceWords = q.choices.reduce((sum, c) => sum + words(c), 0) / (q.choices.length || 1);
  return Math.min(words(q.passage) / 12, 10) + Math.min(choiceWords, 10) / 2;
}

const pickId = (q: ExamQuestion) => q.id.split("-pick-")[1] ?? q.id;
/** The question type: generated Math questions share one, every other question is its own. */
export const familyOf = (q: ExamQuestion) => questionFamily(pickId(q));
const sameTask = (section: "rw" | "math", q: ExamQuestion) =>
  section === "math" ? mathShapeKey(q) : q.passage.slice(0, 60) + q.prompt.slice(0, 40);

function hardModuleTwo(section: "rw" | "math", number: number, now: number) {
  const base = prepareRealisticExam({
    ...createAdaptiveExam(section, number, now),
    adaptive: false,
  });
  const second = advanceExam(base, now);
  const firstStage = section === "rw" ? 0 : 3;
  return { second, firstStage, questions: second.modules[firstStage + 1] ?? [] };
}

export function createModuleTwoDrill(
  section: "rw" | "math",
  paper: number,
  now = Date.now(),
  level: DrillLevel = "hard",
  /** Question types this student saw in recent drills; others are taken first. */
  recent: ReadonlySet<string> = new Set(),
): ExamState {
  const limit = adaptiveFormLimit(section);
  const number = Math.min(limit, Math.max(1, Math.floor(paper)));
  const { second, firstStage, questions } = hardModuleTwo(section, number, now);
  const stage = firstStage + 1;
  const { constants } = LEVELS[level];
  const papers = LEVELS[level].papers[section];
  const skip = (q: ExamQuestion) =>
    FLAWED_FOR_DRILLS.has(pickId(q)) ||
    HARD_TOO_EASY.has(pickId(q)) ||
    HARD_TOO_EASY.has(questionFamily(pickId(q))) ||
    (level === "extreme" &&
      ((TOO_EASY.has(pickId(q)) && !approved(q)) || EXTREME_AVOID.has(questionFamily(pickId(q)))));

  // The same skills, from other tests' hard Module 2: for variety, or to take the hardest. More
  // tests are read only when a swap needs them.
  const others: ExamQuestion[] = [];
  let loaded = 0;
  const loadMore = () => {
    if (loaded >= MOST_PAPERS[level][section]) return false;
    const n = ((number + 7 * ++loaded) % limit) + 1;
    if (n !== number) others.push(...hardModuleTwo(section, n, now).questions);
    return true;
  };
  while (loaded < papers - 1) loadMore();
  const pool = () => (level === "extreme" ? [...questions, ...others] : others);

  const chosen: ExamQuestion[] = [];
  const used = new Set<string>();
  const tasks = new Set<string>();
  let constantCount = 0;
  let replaceCount = 0;
  const replaces = (q: ExamQuestion) =>
    /\b(?:replace[ds]?|poured? (?:away|out)|pours? (?:away|out)|evaporat\w+)\b/i.test(q.prompt);
  const take = (q: ExamQuestion) => {
    if (replaces(q)) replaceCount++;
    chosen.push(q);
    used.add(pickId(q));
    tasks.add(sameTask(section, q));
    if (usesConstantParameter(q)) constantCount++;
  };
  const fits = (q: ExamQuestion, skill: string, difficulty: string) =>
    q.skill === skill &&
    (q.difficulty === difficulty || (level === "extreme" && approved(q))) &&
    (level !== "extreme" || !replaces(q) || replaceCount < 1) &&
    !skip(q) &&
    !used.has(pickId(q)) &&
    !tasks.has(sameTask(section, q)) &&
    (!usesConstantParameter(q) || constantCount < constants);
  // Approved questions come first, in an order that depends on the test number so that different
  // drills do not all open with the same ones; the rest are ranked by the rough score.
  const shuffle = (q: ExamQuestion) =>
    [...pickId(q)].reduce((hash, ch) => (hash * 31 + ch.charCodeAt(0)) >>> 0, number);
  const best = (skill: string) =>
    pool()
      .filter((q) => fits(q, skill, "advanced"))
      .sort(
        (a, b) =>
          Number(approved(b)) - Number(approved(a)) ||
          Number(recent.has(familyOf(a))) - Number(recent.has(familyOf(b))) ||
          (approved(a) ? shuffle(a) - shuffle(b) : demandScore(b) - demandScore(a)),
      )[0];
  // Read more tests until an approved question turns up, as far as is cheap.
  const hardest = (skill: string) => {
    let pick = best(skill);
    while ((!pick || !approved(pick)) && loadMore()) pick = best(skill);
    return pick;
  };

  if (level === "extreme") {
    let skills = questions.map((q) => q.skill);
    if (section === "rw")
      skills = Object.entries(RW_PLAN).flatMap(([skill, count]) => Array(count).fill(skill));
    const dataFamilies = [...EXTREME_DATA_FAMILIES].sort(
      (x, y) =>
        Number(recent.has(`satfam~${x}`)) - Number(recent.has(`satfam~${y}`)) ||
        shuffle({ id: x } as ExamQuestion) - shuffle({ id: y } as ExamQuestion),
    );
    let nextData = 0;
    const algebraFamilies = [...EXTREME_ALGEBRA_FAMILIES].sort(
      (x, y) =>
        Number(recent.has(`satfam~${x}`)) - Number(recent.has(`satfam~${y}`)) ||
        shuffle({ id: x } as ExamQuestion) - shuffle({ id: y } as ExamQuestion),
    );
    let nextAlgebra = 0;
    skills.forEach((skill, index) => {
      let pick: ExamQuestion | undefined;
      if (section === "math" && skill === "Problem-Solving and Data Analysis") {
        while (!pick && nextData < dataFamilies.length) {
          const family = dataFamilies[nextData++]!;
          const candidate = extremeDataQuestion(family, number * 131 + index * 17 + nextData);
          if (candidate && !tasks.has(sameTask(section, candidate))) pick = candidate;
        }
      }
      if (section === "math" && skill === "Algebra" && nextAlgebra < algebraFamilies.length) {
        const family = algebraFamilies[nextAlgebra++]!;
        for (let tries = 0; !pick && tries < 40; tries++) {
          const candidate = extremeDataQuestion(family, number * 977 + index * 31 + tries);
          if (candidate && !tasks.has(sameTask(section, candidate))) pick = candidate;
        }
      }
      pick ??= hardest(skill);
      pick ??= section === "rw" ? RW_REASONING.map(hardest).find(Boolean) : undefined;
      take(pick ?? questions[index]!);
    });
    if (section === "rw")
      chosen.sort((x, y) => RW_ORDER.indexOf(x.skill) - RW_ORDER.indexOf(y.skill));
  } else {
    for (const original of questions) {
      // Keep the real question, unless it is flawed or one of too many "constant" questions: then
      // swap in one of the same skill and level from another test.
      if (skip(original) || (usesConstantParameter(original) && constantCount >= constants)) {
        const wanted = (q: ExamQuestion) => fits(q, original.skill, original.difficulty);
        let swap = others.find(wanted);
        while (!swap && loadMore()) swap = others.find(wanted);
        take(swap ?? original);
      } else take(original);
    }
  }

  const modules = {
    ...second.modules,
    [firstStage]: [],
    [stage]: level === "extreme" ? chosen.map(harderInDrill) : chosen,
  };
  return {
    ...second,
    stage,
    questionIndex: 0,
    modules,
    answers: {},
    deadline: now + STAGES[stage]!.seconds * 1000,
    moduleTwoDrill: section,
    ...(level === "extreme" ? { moduleTwoLevel: "extreme" as const } : {}),
  };
}

/** A test number for a new drill: random, so repeated drills differ. */
export function randomDrillPaper(section: "rw" | "math") {
  return 1 + Math.floor(Math.random() * adaptiveFormLimit(section));
}
