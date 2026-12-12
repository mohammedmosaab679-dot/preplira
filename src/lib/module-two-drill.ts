import {
  STAGES,
  adaptiveFormLimit,
  advanceExam,
  createAdaptiveExam,
  prepareRealisticExam,
  type ExamState,
} from "./exam-engine";
import type { ExamQuestion } from "./exam-bank";
import { mathShapeKey } from "./math-shapes";

export type DrillLevel = "hard" | "extreme";

/**
 * Module 2 simulators, one subject at a time, with the real module's timing. Module 1 is built only
 * so Module 2 avoids its questions, then dropped, so the student sees one module and gets accuracy
 * rather than a 200–800 score.
 *
 * "hard" is a real hard Module 2 (650+). "extreme" (750+) keeps the same skill mix but takes the
 * most demanding question of each skill from several tests, in the same places as the real module. Both are built here, so exams and
 * their locks are untouched.
 */
/** Most other tests a swap may read. */
const MOST_PAPERS = 14;

const LEVELS = {
  hard: { papers: 1, constants: 3 },
  extreme: { papers: 5, constants: 2 },
} as const;

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** "where k is a constant" style questions; "a constant rate" does not count. */
export function usesConstantParameter(q: Pick<ExamQuestion, "prompt" | "passage">) {
  return /\bwhere\b[^.?!\n]*\bconstants?\b|\b(?:is|are)\s+(?:an?\s+)?(?:[a-z]+\s+){0,2}constants?\b/i.test(
    `${q.prompt} ${q.passage}`,
  );
}

const READING_WEIGHT: Record<string, number> = {
  "Cross-Text Connections": 3,
  Inferences: 2,
  "Command of Evidence": 2,
  "Rhetorical Synthesis": 1.5,
  "Words in Context": 1,
  "Central Ideas and Details": 1,
};

/** How demanding a question is to read and reason through. Only used to rank questions. */
export function demandScore(q: ExamQuestion) {
  if (q.section === "math") {
    const steps = (q.explanation.match(/[=⇒→]|so |then |gives/g) ?? []).length;
    return steps * 3 + words(q.prompt) / 6 + (q.input === "number" ? 2 : 0) + (q.figure ? 1 : 0);
  }
  const choiceWords = q.choices.reduce((sum, c) => sum + words(c), 0) / (q.choices.length || 1);
  return words(q.passage) / 10 + choiceWords + (READING_WEIGHT[q.skill] ?? 0);
}

const pickId = (q: ExamQuestion) => q.id.split("-pick-")[1] ?? q.id;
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
): ExamState {
  const limit = adaptiveFormLimit(section);
  const number = Math.min(limit, Math.max(1, Math.floor(paper)));
  const { second, firstStage, questions } = hardModuleTwo(section, number, now);
  const stage = firstStage + 1;
  const { papers, constants } = LEVELS[level];

  // The same skills, from other tests' hard Module 2: for variety, or to take the hardest. More
  // tests are read only when a swap needs them.
  const others: ExamQuestion[] = [];
  let loaded = 0;
  const loadMore = () => {
    if (loaded >= MOST_PAPERS) return false;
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
  const take = (q: ExamQuestion) => {
    chosen.push(q);
    used.add(pickId(q));
    tasks.add(sameTask(section, q));
    if (usesConstantParameter(q)) constantCount++;
  };
  const fits = (q: ExamQuestion, skill: string, difficulty: string) =>
    q.skill === skill &&
    q.difficulty === difficulty &&
    !used.has(pickId(q)) &&
    !tasks.has(sameTask(section, q)) &&
    (!usesConstantParameter(q) || constantCount < constants);

  for (const original of questions) {
    // Extreme: the most demanding fitting question of this skill. Hard: keep the question, unless
    // it is one of too many "constant" questions, then swap in one of the same skill and level.
    if (level === "extreme") {
      const best = pool()
        .filter((q) => fits(q, original.skill, "advanced"))
        .sort((a, b) => demandScore(b) - demandScore(a))[0];
      take(best ?? original);
    } else if (usesConstantParameter(original) && constantCount >= constants) {
      const wanted = (q: ExamQuestion) => fits(q, original.skill, original.difficulty);
      let swap = others.find(wanted);
      while (!swap && loadMore()) swap = others.find(wanted);
      take(swap ?? original);
    } else take(original);
  }

  const modules = { ...second.modules, [firstStage]: [], [stage]: chosen };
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
