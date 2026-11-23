import {
  ALL_EXAM_QUESTIONS,
  FRESH_EXAM_CONTENT,
  MATH_BANK,
  READING_BANK,
  WORD_CHOICE_DYNAMIC_CONTENT,
  cleanNumericAnswer,
  englishQuestionOrder,
  selectModule,
  type Difficulty,
  type ExamQuestion,
  type ExamSection,
} from "./exam-bank";
import { blendDynamicEnglish } from "./dynamic-exam";
import { replacePunctuationOnlyChoice } from "./conventions-word-choices";
import { ORIGINAL_HARD_MATH } from "./original-hard-math";

export const PRACTICE_DIFFICULTIES = ["foundation", "standard", "advanced"] as const;
export const PRACTICE_DIFFICULTY_LABELS = {
  foundation: "Easy",
  standard: "Medium",
  advanced: "Hard",
} satisfies Record<Difficulty, string>;
export const PRACTICE_SUBJECTS = [
  { id: "rw", name: "English", detail: "Reading & Writing" },
  { id: "math", name: "Math", detail: "Algebra, data, and geometry" },
] as const;

const targets = {
  rw: { foundation: 2100, standard: 2300, advanced: 2300 },
  math: { foundation: 1500, standard: 2150, advanced: 5100 },
} satisfies Record<ExamSection, Record<Difficulty, number>>;

const baseById = new Map(ALL_EXAM_QUESTIONS.map((question) => [question.id, question]));
const catalogs = new Map<ExamSection, ReturnType<typeof buildPracticeBank>>();
const foundationSlots = [4, 6, 5, 3, 3];
const foundationEnglish = foundationSlots.flatMap((size, category) => {
  const example = READING_BANK.find((q) => englishQuestionOrder(q) === category)!;
  return Array.from({ length: size }, () => ({ ...example, difficulty: "foundation" as const }));
});

export function practiceSkill(skill: string) {
  if (skill === "Geometry & Trigonometry") return "Geometry and Trigonometry";
  if (skill === "Problem Solving & Data Analysis") return "Problem-Solving and Data Analysis";
  return skill;
}

export function practicePromptKey(q: ExamQuestion) {
  return `${q.passage}\n${q.prompt}`.normalize("NFC").replace(/\s+/g, " ").trim();
}

function buildPracticeBank(section: ExamSection) {
  const questions: ExamQuestion[] = [];
  const levels = { foundation: 0, standard: 0, advanced: 0 };
  const seen = new Set<string>();
  const ids = new Set<string>();
  const quota = targets[section];

  function add(q: ExamQuestion, supplemental = false) {
    if (supplemental && levels[q.difficulty] >= quota[q.difficulty]) return;
    if (q.artwork || q.id.startsWith("local-pdf-") || !q.answer) return;
    if (q.input === "choice") {
      const choices = q.choices.map((choice) => choice?.trim());
      if (
        !/^[0-3]$/.test(q.answer) ||
        choices.length !== 4 ||
        [...choices].some((choice) => !choice) ||
        new Set(choices).size !== 4
      )
        return;
    } else if (!cleanNumericAnswer(q.answer)) return;
    const key = practicePromptKey(q);
    const id = supplemental ? `bank-v1-${section}-${q.id}` : q.id;
    if (seen.has(key) || ids.has(id)) return;
    seen.add(key);
    ids.add(id);
    levels[q.difficulty]++;
    questions.push(supplemental ? { ...q, id } : q);
  }

  for (const question of section === "rw" ? READING_BANK : MATH_BANK) add(question);
  if (section === "math") {
    for (const question of ORIGINAL_HARD_MATH) add(question, true);
  }

  for (let step = 0; step < 200; step++) {
    if (PRACTICE_DIFFICULTIES.every((level) => levels[level] >= quota[level])) break;

    // Walk the whole set of reviewed forms before reusing a form number.
    const form = (step * 73) % 200;
    const fresh = (5001 + form) * 104729;
    const dynamic = (301 + form) * 104729;
    if (section === "rw") {
      if (levels.foundation < quota.foundation) {
        const seed = (7101 + 73 * step) * 104729;
        const easy = blendDynamicEnglish(foundationEnglish, seed, 1, englishQuestionOrder);
        easy.forEach((q, slot) => add(replacePunctuationOnlyChoice(q, seed, slot), true));
      }
      if (levels.standard < quota.standard) {
        const medium = selectModule("rw", 1, dynamic, [], 0, WORD_CHOICE_DYNAMIC_CONTENT);
        medium.filter((q) => q.difficulty === "standard").forEach((q) => add(q, true));
      }
      if (levels.advanced < quota.advanced) {
        const hard =
          step % 2 === 0
            ? selectModule("rw", 2, fresh + 21, [], "hard", FRESH_EXAM_CONTENT)
            : selectModule("rw", 2, dynamic + 21, [], "hard", WORD_CHOICE_DYNAMIC_CONTENT);
        hard.filter((q) => q.difficulty === "advanced").forEach((q) => add(q, true));
      }
    } else {
      const core = selectModule("math", 1, dynamic + 321, [], 0, WORD_CHOICE_DYNAMIC_CONTENT);
      core.filter((q) => q.difficulty !== "advanced").forEach((q) => add(q, true));
      if (levels.advanced < quota.advanced) {
        selectModule("math", 2, fresh + 543, [], "hard", FRESH_EXAM_CONTENT).forEach((q) =>
          add(q, true),
        );
      }
    }
  }

  return { questions, levels, byId: new Map(questions.map((q) => [q.id, q])) };
}

export function subjectPracticeBank(section: ExamSection) {
  const existing = catalogs.get(section);
  if (existing) return existing;
  const bank = buildPracticeBank(section);
  catalogs.set(section, bank);
  return bank;
}

export function getPracticeQuestion(id: string) {
  const base = baseById.get(id);
  if (base) return base;
  const section = /^bank-v1-(rw|math)-/.exec(id)?.[1];
  return section === "rw" || section === "math"
    ? subjectPracticeBank(section).byId.get(id)
    : undefined;
}
