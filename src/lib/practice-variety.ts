import { STUDIES } from "./dynamic-exam";
import type { ExamQuestion } from "./exam-bank";

function normalizeText(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[−–]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

export function practicePromptKey(q: Pick<ExamQuestion, "passage" | "prompt">) {
  return normalizeText(q.passage + "\n" + q.prompt);
}

const studyNames = STUDIES.flatMap(
  ({ group, topic }) =>
    [
      [group.toLowerCase(), topic],
      [topic.toLowerCase(), topic],
    ] as const,
);
const studyByName = new Map(studyNames);
const escapePattern = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const studyPattern = new RegExp(
  "\\b(?:" +
    [...studyByName.keys()]
      .sort((a, b) => b.length - a.length)
      .map(escapePattern)
      .join("|") +
    ")\\b",
  "g",
);

type Variety = {
  family: string;
  template: string;
  context: string | undefined;
  key: string;
};

const descriptions = new WeakMap<ExamQuestion, Variety>();

function describe(q: ExamQuestion): Variety {
  const cached = descriptions.get(q);
  if (cached) return cached;
  const key = practicePromptKey(q);
  let template = key.replace(/\d+(?:[.,]\d+)*/g, "#");
  let family = template;
  let context: string | undefined;
  if (q.section === "math") {
    const id = q.id.replace(/^bank-v1-math-/, "");
    family =
      /^reviewed-math-source-(.+)-\d+$/.exec(id)?.[1] ??
      /^dyn-math-(.+?)-s\d+-f\d+/.exec(id)?.[1] ??
      /^fresh-math-m\d+-(.+?)-f\d+/.exec(id)?.[1] ??
      /^variant-math-(.+)-\d+$/.exec(id)?.[1] ??
      template;
  } else {
    const passage = normalizeText(q.passage);
    const masked = passage
      .replace(studyPattern, (match) => {
        context ??= studyByName.get(match);
        return " study ";
      })
      .replace(/\d+(?:[.,]\d+)*/g, "#")
      .replace(/\s+/g, " ");
    const narrativeFrame =
      /^(for years, accounts|every year,|what explains the finding|in #, archivist|for # years,)/.exec(
        masked,
      )?.[0];
    const vocabFrame =
      /^(?:the .+? in the # report from study was ___|reviewers called the work of study ___):/.exec(
        masked,
      );
    if (vocabFrame)
      template = vocabFrame[0].startsWith("the ") ? "report vocabulary" : "reviewer vocabulary";
    const words = masked.match(/[\p{L}#]+/gu);
    if (words && words.length >= 5) {
      family = narrativeFrame ?? words.slice(0, 5).join(" ");
      context ??= /^reviewed-rw-source-(.+)-(?:reading|editing)$/.exec(q.id)?.[1] ?? passage;
    }
  }
  const result = { key, family: q.section + ":" + family, template, context };
  descriptions.set(q, result);
  return result;
}

export function practiceFamily(question: ExamQuestion) {
  return describe(question).family;
}

export function practiceQuestionsAreSimilar(first: ExamQuestion, second: ExamQuestion) {
  if (first.section !== second.section) return false;
  const a = describe(first),
    b = describe(second);
  return (
    a.family === b.family ||
    a.template === b.template ||
    Boolean(a.context && a.context === b.context)
  );
}

export function distinctPracticeQuestions(questions: readonly ExamQuestion[]) {
  const seen = new Set<string>();
  return questions.filter((question) => {
    const key = describe(question).key;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Round-robin question families. Within each round, prefer a different recent template and context. */
export function rotatePracticeQuestions(
  questions: readonly ExamQuestion[],
  previous: readonly ExamQuestion[] = [],
) {
  const families = new Map<string, ExamQuestion[]>();
  for (const question of distinctPracticeQuestions(questions)) {
    const family = practiceFamily(question);
    const group = families.get(family) ?? [];
    group.push(question);
    families.set(family, group);
  }

  const recent = previous.slice(-4);
  const result: ExamQuestion[] = [];
  let pending = [...families.values()];
  let row = 0;
  while (pending.length) {
    const next: ExamQuestion[][] = [];
    // Look ahead a few families for a clean transition without letting a dominant template
    // jump the queue or repeatedly pushing a less common family to the next round.
    for (let i = 0; i < pending.length; i++) {
      let best = i;
      let priority = -1;
      for (let j = i; j < Math.min(i + 16, pending.length); j++) {
        const candidate = pending[j]![row]!;
        let distance = recent.length + 1;
        for (let k = recent.length - 1; k >= 0; k--) {
          if (practiceQuestionsAreSimilar(candidate, recent[k]!)) {
            distance = recent.length - k;
            break;
          }
        }
        if (describe(candidate).key === (recent.length ? describe(recent.at(-1)!).key : undefined))
          distance = 0;
        if (distance > priority) {
          best = j;
          priority = distance;
          if (distance > recent.length) break;
        }
      }
      [pending[i], pending[best]] = [pending[best]!, pending[i]!];
      const group = pending[i]!;
      const question = group[row]!;
      result.push(question);
      recent.push(question);
      if (recent.length > 4) recent.shift();
      if (row + 1 < group.length) next.push(group);
    }
    row++;
    pending = next;
  }
  return result;
}

export function repeatedVocabularyKey(question: ExamQuestion) {
  if (question.section !== "rw" || !isPracticeVariant(question)) return undefined;
  const passage = normalizeText(question.passage);
  const clue =
    /^(?:the .+? in the \d{4} report from .+? was|reviewers called the work of .+?) ___: (.+)$/.exec(
      passage,
    )?.[1];
  if (!clue) return undefined;
  const answer = question.choices[Number(question.answer)];
  if (!answer) return undefined;
  return (
    normalizeText(answer) +
    "\0" +
    clue.replace(/\d+(?:[.,]\d+)*/g, "#").replace(studyPattern, " study ")
  );
}
export function isPracticeVariant(question: ExamQuestion) {
  return /^(?:bank-v1-(?:rw|math)-)?(?:dyn-|fresh-|variant-math-)/.test(question.id);
}
