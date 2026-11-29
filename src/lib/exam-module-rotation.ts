import { englishQuestionOrder, type ExamQuestion } from "./exam-bank";
import { supplementaryReadingQuestion } from "./fresh-exam";
import { mathFormNumber, mathHash } from "./varied-math";

export const LONG_EXAM_PASSAGE_WORDS = 130;

export function moduleRotationKey(seed: number, mode: string | undefined, adaptive: boolean) {
  const form =
    seed % 104729 === 0
      ? mathFormNumber(seed)
      : seed >= 1_400_000_000
        ? 6000 + (seed % 1_000_000)
        : seed;
  return form * 8 + (mode === "rw" ? 2 : mode === "math" ? 4 : 0) + Number(adaptive);
}

function longPassage(question: ExamQuestion) {
  return (question.passage.trim().match(/\S+/g)?.length ?? 0) >= LONG_EXAM_PASSAGE_WORDS;
}

function prioritizeReading(question: ExamQuestion) {
  if (question.id.startsWith("dated-rw-")) return 3;
  if (question.figure) return 2;
  if (/^(It was |In this poem|In this scene)/.test(question.passage)) return 1;
  return 0;
}

function keepChartContext(question: ExamQuestion): ExamQuestion {
  if (question.figure?.kind !== "bars" || longPassage(question)) return question;
  return {
    ...question,
    id: question.id + "-rotation-chart",
    passage:
      question.passage +
      " The chart presents the quantities the researchers recorded for the categories shown. The labels identify the groups, and the height of each bar represents the value recorded for its group. A comparison can establish which groups had higher or lower recorded values and by how much. The chart alone cannot establish why the values differ. That would require information beyond the measurements shown, such as how the groups were selected and whether other conditions varied between them.",
  };
}

export function varyReadingModule(questions: ExamQuestion[], key: number) {
  const layout = mathHash(key + 531);
  const readingCount = 10 + (layout % 3);
  const shortCount = Math.max(
    Math.floor(layout / 3) % 3,
    Number(
      questions.some(
        (q) => q.id.startsWith("dated-rw-") && englishQuestionOrder(q) === 1 && !longPassage(q),
      ),
    ),
  );
  const longCount = readingCount - shortCount;
  const vocabulary = questions
    .filter((question) => englishQuestionOrder(question) === 0)
    .slice(0, 4);
  const reading = questions
    .filter((question) => englishQuestionOrder(question) <= 1 && !vocabulary.includes(question))
    .map(keepChartContext);
  const byLength = (isLong: boolean, count: number) =>
    reading
      .filter(
        (question) => englishQuestionOrder(question) === 1 && longPassage(question) === isLong,
      )
      .sort((a, b) => prioritizeReading(b) - prioritizeReading(a))
      .slice(0, count);
  const selectedLong = byLength(true, longCount);
  const selectedShort = byLength(false, shortCount);
  const kept = new Set([...selectedLong, ...selectedShort]);
  const removed = reading.filter((question) => !kept.has(question));
  const newLong = longCount - selectedLong.length;
  const newShort = shortCount - selectedShort.length;
  const replacements = new Map<ExamQuestion, ExamQuestion>();
  const rotated = removed
    .map((question, slot) => ({ question, slot }))
    .sort((a, b) => mathHash(key + a.slot * 709) - mathHash(key + b.slot * 709));
  for (const [index, { question, slot }] of rotated.slice(0, newLong + newShort).entries()) {
    replacements.set(
      question,
      supplementaryReadingQuestion(
        key,
        slot,
        index < newLong ? "long" : "short",
        question.difficulty,
      ),
    );
  }
  const conventions = questions.filter((question) => englishQuestionOrder(question) === 2);
  const conventionsNeeded = 17 - readingCount;
  const conventionExtras = Array.from(
    { length: Math.max(0, conventionsNeeded - conventions.length) },
    (_, slot) =>
      supplementaryReadingQuestion(
        key,
        24 + slot,
        "conventions",
        conventions[slot % conventions.length]?.difficulty ?? "standard",
      ),
  );
  return [
    ...vocabulary,
    ...reading.flatMap((question) => {
      const replacement = replacements.get(question);
      return kept.has(question) ? [question] : replacement ? [replacement] : [];
    }),
    ...Array.from({ length: Math.max(0, newLong + newShort - rotated.length) }, (_, slot) =>
      supplementaryReadingQuestion(
        key,
        16 + slot,
        rotated.length + slot < newLong ? "long" : "short",
        reading[0]?.difficulty ?? "standard",
      ),
    ),
    ...conventions.slice(0, conventionsNeeded),
    ...conventionExtras,
    ...questions.filter((question) => englishQuestionOrder(question) > 2),
  ];
}

const label = "Advanced Math";
function modeledMath(
  key: number,
  slot: number,
  family: number,
  template: ExamQuestion,
): ExamQuestion {
  const turn = mathHash(key + slot * 37);
  const varied = Math.floor(key / 8);
  const a = 2 + (turn % 7);
  const b = 3 + (Math.floor(turn / 7) % 9);
  const c = 9 + ((varied * 47 + slot) % 2048);
  const places = [
    "a greenhouse",
    "a railway station",
    "a library",
    "an indoor arena",
    "a warehouse",
  ];
  let prompt: string;
  let answer: string;
  let wrong: string[];
  let explanation: string;
  if (family === 0) {
    const m = a + c;
    const n = b + c;
    prompt =
      "For positive x and y, the expression (x^" +
      m +
      " y^" +
      (n + 2) +
      ") / (x^" +
      c +
      " y^" +
      (b + n + 2) +
      ") is equivalent to x^p / y^q, where p and q are positive integers. What is p + q?";
    answer = String(a + b);
    wrong = [String(a), String(b - a), String(m + b)];
    explanation =
      "Subtract the exponents for each matching base. The exponent of x is " +
      (m - c) +
      " and the exponent of y is " +
      -b +
      ", so y^" +
      b +
      " belongs in the denominator. Add " +
      a +
      " and " +
      b +
      ".";
  } else if (family === 1) {
    const p = b + 2;
    const disc = p * p + 4 * a * c;
    prompt =
      "The greater solution of " +
      a +
      "x² − " +
      p +
      "x − " +
      c +
      " = 0 can be written as (" +
      p +
      " + √k) / " +
      2 * a +
      ". What is k?";
    answer = String(disc);
    wrong = [String(p * p + c), String(p * p - 4 * a * c), String(disc + p)];
    explanation =
      "The expression under the square root in the quadratic formula is b² − 4ac. Substitute b = −" +
      p +
      ", a = " +
      a +
      ", and c = −" +
      c +
      " to get " +
      disc +
      ".";
  } else {
    const time = a + b / 10;
    const start = c + 21;
    const accel = 5 + (turn % 12);
    const ground = Math.round((start + accel * time * time) * 100) / 100;
    prompt =
      "A cable lowers a sensor from a platform inside " +
      places[(turn >>> 5) % places.length] +
      ". Its downward distance after t seconds is d(t) = " +
      accel +
      "t² + " +
      start +
      " centimeters, measured from a reference mark. The floor is " +
      ground +
      " centimeters below that mark. How many seconds does the model give for the sensor to reach the floor?";
    answer = String(time);
    wrong = [String(a), String(b), String(Math.round(time * time * 100) / 100)];
    explanation =
      "Set d(t) equal to " +
      ground +
      ". Subtract " +
      start +
      " and divide by " +
      accel +
      ". The positive square root gives " +
      time +
      " seconds.";
  }
  const common = {
    id: "math-family-rotation-" + key + "-" + slot + "-" + family,
    section: "math" as const,
    skill: label,
    passage: "",
    prompt,
    explanation,
    difficulty: template.difficulty,
  };
  if (template.input === "number") return { ...common, input: "number", answer, choices: [] };
  const distractors = [...new Set(wrong)].filter((choice) => choice !== answer);
  for (let offset = 1; distractors.length < 3; offset++) {
    const fallback = String(Number(answer) + offset);
    if (!distractors.includes(fallback)) distractors.push(fallback);
  }
  const position = (turn >>> 7) % 4;
  distractors.splice(position, 0, answer);
  return { ...common, input: "choice", choices: distractors, answer: String(position) };
}

export function varyMathModule(
  questions: ExamQuestion[],
  key: number,
  module: 1 | 2,
  hard: boolean,
) {
  const turn = mathHash(key + 719);
  if (module === 1 && turn % 4 !== 0) return questions;
  const settings = questions
    .map((q, index) => ({ q, index }))
    .filter(
      ({ q, index }) =>
        index >= (module === 1 ? 15 : 7) &&
        q.skill === label &&
        !q.figure &&
        !q.artwork &&
        !q.id.includes("-packet-") &&
        (module !== 1 || q.difficulty !== "foundation"),
    );
  const count = module === 2 && hard && turn % 3 === 0 ? 2 : 1;
  const slots = new Map(
    settings.slice(-count).map(({ index }, offset) => [index, (Math.floor(turn / 4) + offset) % 3]),
  );
  return questions.map((question, slot) => {
    const family = slots.get(slot);
    return family === undefined
      ? question
      : modeledMath(key, slot + (module - 1) * 22, family, question);
  });
}
