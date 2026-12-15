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
import { practiceWording } from "./practice-wording";
import { replacePunctuationOnlyChoice } from "./conventions-word-choices";
import { ORIGINAL_HARD_MATH } from "./original-hard-math";
import {
  isPracticeVariant,
  practicePromptKey,
  practiceQuestionsAreSimilar,
  repeatedVocabularyKey,
} from "./practice-variety";

import { REVIEWED_PRACTICE } from "./reviewed-practice";
import { PRACTICE_BOUNDARIES, isReportTemplate } from "./practice-boundaries";
import { PRACTICE_CROSS_TEXT, isRepeatStudyTemplate } from "./practice-cross-text";
import { PRACTICE_EVIDENCE, isVisitsTemplate } from "./practice-evidence";
import { PRACTICE_INFERENCES, isWeeklyChecksTemplate } from "./practice-inferences";
import { PRACTICE_MATH, isMathVariant, mathVariantFamily } from "./practice-math";
import { PRACTICE_TRANSITIONS, isWeekStudyTemplate } from "./practice-transitions";

export { practicePromptKey } from "./practice-variety";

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

const baseById = new Map(
  [...ALL_EXAM_QUESTIONS, ...REVIEWED_PRACTICE].map((question) => [question.id, question]),
);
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

function buildPracticeBank(section: ExamSection) {
  let questions: ExamQuestion[] = [];
  const levels = { foundation: 0, standard: 0, advanced: 0 };
  const seen = new Set<string>();
  const ids = new Set<string>();
  const quota = targets[section];
  const vocabulary = new Set<string>();
  let skipRepeatedVocabulary = false;

  function add(question: ExamQuestion, supplemental = false) {
    const prompt =
      question.section === "math" && supplemental
        ? question.prompt
            .replace(/\bA app\b/g, "An app")
            .replace(/([a-z])² \+ kx \+ m/g, "$1² + k$1 + m")
        : question.prompt;
    const plain = prompt === question.prompt ? question : { ...question, prompt };
    // Bank copies carry their own ids, so they can take the practice wording fixes directly.
    const q = supplemental ? practiceWording(plain) : plain;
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
    if (skipRepeatedVocabulary && repeatsVocabulary(q)) return;
    seen.add(key);
    ids.add(id);
    levels[q.difficulty]++;
    questions.push(supplemental ? { ...q, id } : q);
  }

  function repeatsVocabulary(question: ExamQuestion) {
    const key = repeatedVocabularyKey(question);
    if (!key) return false;
    if (vocabulary.has(key)) return true;
    vocabulary.add(key);
    return false;
  }

  for (const question of section === "rw" ? READING_BANK : MATH_BANK) {
    // A question with a reworded ending joins the bank as its own item, so old links keep the original.
    const reworded = practiceWording(question);
    if (reworded === question) add(question);
    else add(reworded, true);
  }
  if (section === "math") {
    for (const question of ORIGINAL_HARD_MATH) add(question, true);
  }

  function collectStep(step: number) {
    // Walk the whole set of reviewed forms before reusing a form number.
    const form = (step * 73) % 200;
    const fresh = (5001 + form) * 104729;
    const dynamic = (301 + form + 200 * Math.floor(step / 200)) * 104729;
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

  const filled = () => PRACTICE_DIFFICULTIES.every((level) => levels[level] >= quota[level]);
  let step = 0;
  for (; step < 200 && !filled(); step++) collectStep(step);

  // Existing links still resolve even when a nearly identical vocabulary variant is hidden.
  const byId = new Map(questions.map((q) => [q.id, q]));
  if (section === "rw") {
    questions = questions.filter((q) => {
      if (!repeatsVocabulary(q)) return true;
      levels[q.difficulty]--;
      return false;
    });
    skipRepeatedVocabulary = true;
    for (; step < 400 && !filled(); step++) collectStep(step);
    for (const q of questions) byId.set(q.id, q);
  }
  const additions = REVIEWED_PRACTICE.filter((q) => q.section === section);
  for (const question of additions) {
    let replacement = -1;
    for (let i = questions.length - 1; i >= 0; i--) {
      const candidate = questions[i]!;
      if (!isPracticeVariant(candidate) || candidate.difficulty !== question.difficulty) continue;
      if (replacement < 0) replacement = i;
      if (practiceSkill(candidate.skill) === practiceSkill(question.skill)) {
        replacement = i;
        break;
      }
    }
    if (replacement >= 0) questions.splice(replacement, 1);
    else levels[question.difficulty]++;
    byId.set(question.id, question);
  }
  // Leave the first question in place for existing users and surface the new set near the start.
  questions.splice(1, 0, ...additions);
  if (section === "rw") {
    // Original questions take the place of copies of a repeated template, at the same
    // difficulty. The replaced copies stay in byId, so saved links to them still open.
    const sets = [
      [PRACTICE_INFERENCES, isWeeklyChecksTemplate],
      [PRACTICE_CROSS_TEXT, isRepeatStudyTemplate],
      [PRACTICE_TRANSITIONS, isWeekStudyTemplate],
      [PRACTICE_EVIDENCE, isVisitsTemplate],
      [PRACTICE_BOUNDARIES, isReportTemplate],
    ] as const;
    for (const [set, isTemplate] of sets)
      for (const question of set) {
        let slot = -1;
        for (let i = questions.length - 1; i >= 0 && slot < 0; i--) {
          const candidate = questions[i]!;
          if (isTemplate(candidate) && candidate.difficulty === question.difficulty) slot = i;
        }
        // No copy at this difficulty left: take any copy of the template instead.
        for (let i = questions.length - 1; i >= 0 && slot < 0; i--)
          if (isTemplate(questions[i]!)) slot = i;
        if (slot >= 0) {
          levels[questions[slot]!.difficulty]--;
          levels[question.difficulty]++;
          questions[slot] = question;
        } else {
          questions.push(question);
          levels[question.difficulty]++;
        }
        byId.set(question.id, question);
      }
  }
  if (section === "math") {
    // Original questions take the place of numeric copies of a "variant" template with the same
    // skill and difficulty, always from the template that has the most copies left, so no single
    // template loses all its copies. Replaced copies stay in byId, so saved links still open.
    for (const question of PRACTICE_MATH) {
      const copies = new Map<string, number[]>();
      questions.forEach((candidate, i) => {
        if (
          isMathVariant(candidate) &&
          candidate.skill === question.skill &&
          candidate.difficulty === question.difficulty
        ) {
          const family = mathVariantFamily(candidate);
          copies.set(family, [...(copies.get(family) ?? []), i]);
        }
      });
      const largest = [...copies.values()].sort((x, y) => y.length - x.length)[0];
      if (largest) questions[largest[largest.length - 1]!] = question;
      else {
        questions.push(question);
        levels[question.difficulty]++;
      }
      byId.set(question.id, question);
    }
  }
  return { questions, levels, byId };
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

export function sameSkillQuestion(
  question: ExamQuestion,
  exclude: ExamQuestion[],
  seen: ExamQuestion[],
) {
  const unavailable = new Set([question, ...exclude, ...seen].map(practicePromptKey));
  const skill = practiceSkill(question.skill);
  const matches = subjectPracticeBank(question.section).questions.filter(
    (candidate) =>
      practiceSkill(candidate.skill) === skill && !unavailable.has(practicePromptKey(candidate)),
  );
  const difficultyMatches = matches.filter((q) => q.difficulty === question.difficulty);
  const recent = [question, ...exclude, ...seen.slice(-4)];
  return (
    difficultyMatches.find((q) =>
      recent.every((other) => !practiceQuestionsAreSimilar(q, other)),
    ) ??
    difficultyMatches[0] ??
    matches[0]
  );
}
