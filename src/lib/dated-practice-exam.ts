import { englishQuestionOrder, type ExamQuestion } from "./exam-bank";
import {
  TIMED_DATED_FORMS,
  datedMath,
  datedReading,
  type DatedFormId,
} from "./dated-practice-content";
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
): ExamState {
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

export function datedExamFromSeed(mode: string, seed: number, variedModules = true) {
  if (mode !== "full") return undefined;
  const reviewed = seed >= FIRST_REVIEWED_DATED_SEED;
  const form = TIMED_DATED_FORMS[seed - (reviewed ? FIRST_REVIEWED_DATED_SEED : FIRST_DATED_SEED)];
  return form ? createDatedPracticeExam(form.id, 0, reviewed, variedModules) : undefined;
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
