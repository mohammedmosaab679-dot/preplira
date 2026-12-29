import type { TrackQuestion } from "@/lib/track-questions";
import type { ExamPdfPart } from "./schemas";

export type ExamPdfSet = {
  id: string;
  exam: string;
  subject: string;
  title: string;
  createdAt: string;
  questions: TrackQuestion[];
  /** Answers the AI worked out because the PDF had no key for them. */
  solved: number;
  skipped: number;
};

/** A–E, or F–K on the even questions of an ACT paper. */
function letterPosition(letter: string) {
  const upper = letter.toUpperCase();
  return Math.max("ABCDE".indexOf(upper), "FGHJK".indexOf(upper));
}

export function mergeExamPdf(
  parts: readonly ExamPdfPart[],
  info: Pick<ExamPdfSet, "id" | "exam" | "subject" | "title" | "createdAt">,
): ExamPdfSet {
  const seen = new Set<string>();
  const found = parts
    .flatMap((part) => part.questions)
    .filter((question) => {
      const key =
        `${question.passage.slice(0, 200)}|${question.question}|${question.choices.join("|")}`
          .toLowerCase()
          .replace(/\s+/g, " ");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  const count = (values: (number | null)[]) => {
    const times = new Map<number, number>();
    for (const value of values) if (value) times.set(value, (times.get(value) ?? 0) + 1);
    return times;
  };
  // Parts of one PDF overlap, so the same line of the key can arrive twice.
  const key = [
    ...new Map(
      parts
        .flatMap((part) => part.answerKey)
        .map((entry) => [`${entry.number}|${entry.answer.toUpperCase()}`, entry]),
    ).values(),
  ];
  const keyTimes = count(key.map((entry) => entry.number));
  const questionTimes = count(found.map((question) => question.number));
  const passages = new Map<string, string>();
  let solved = 0;
  const questions = found.map((question, index): TrackQuestion => {
    // Papers with several sections restart at 1, so a number is matched only when it is unique.
    const unique =
      question.number !== null &&
      keyTimes.get(question.number) === 1 &&
      questionTimes.get(question.number) === 1;
    const listed = unique
      ? letterPosition(key.find((entry) => entry.number === question.number)!.answer)
      : -1;
    const fromKey = listed >= 0 && listed < question.choices.length;
    const checked = fromKey || question.answerFromKey;
    if (!checked) solved++;
    if (question.passage && !passages.has(question.passage))
      passages.set(question.passage, `${info.id}-p${passages.size + 1}`);
    const changed = fromKey && listed !== question.answer;
    return {
      id: `pdf-${info.id}-${index}`,
      skill: question.skill,
      prompt: question.question,
      choices: question.choices,
      answer: fromKey ? listed : question.answer,
      explanation: changed
        ? "This is the answer in your PDF's key. The AI reached a different answer, so check this one with your teacher."
        : question.explanation + (checked ? "" : " (Answer worked out by AI: the PDF had no key.)"),
      ...(question.passage
        ? {
            passage: {
              id: passages.get(question.passage)!,
              title: info.title,
              paragraphs: question.passage.split(/\n+/),
            },
          }
        : {}),
    };
  });
  return {
    ...info,
    questions,
    solved,
    skipped: parts.reduce((sum, part) => sum + part.skipped, 0),
  };
}
