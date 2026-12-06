import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";
import { englishQuestionOrder } from "./exam-bank";
import { STAGES, type ExamMode, type ExamState } from "./exam-engine";

/**
 * Pro "PDF to exam": a student's own PDF is read by the AI a few pages at a time, and the
 * questions it finds become a private digital exam (Module 1 and Module 2, official order and
 * timing) or a Question Rain run. Everything stays on the student's device; nothing is published.
 */

/** Pages sent to the AI per request. Each request uses one unit of the Pro AI allowance. */
export const PDF_PAGES_PER_PART = 8;
export const PDF_MAX_PAGES = 120;
export const PDF_MAX_BYTES = 20 * 1024 * 1024;
/** Largest single part sent to the server, after splitting. */
export const PDF_PART_MAX_BYTES = 8 * 1024 * 1024;

export const RW_SKILLS = [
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
] as const;
export const MATH_SKILLS = [
  "Linear equations in one variable",
  "Linear functions",
  "Linear equations in two variables",
  "Systems of two linear equations in two variables",
  "Linear inequalities in one or two variables",
  "Nonlinear functions",
  "Nonlinear equations in one variable and systems of equations in two variables",
  "Equivalent expressions",
  "Ratios, rates, proportional relationships, and units",
  "Percentages",
  "One-variable data: distributions and measures of center and spread",
  "Two-variable data: models and scatterplots",
  "Probability and conditional probability",
  "Inference from sample statistics and margin of error",
  "Evaluating statistical claims: observational studies and experiments",
  "Area and volume",
  "Lines, angles, and triangles",
  "Right triangles and trigonometry",
  "Circles",
] as const;

export type PdfQuestion = {
  section: "rw" | "math";
  module: 1 | 2 | null;
  number: number | null;
  skill: string;
  difficulty: Difficulty;
  passage: string;
  prompt: string;
  underlinedText?: string;
  choices: string[];
  /** A letter A–D for multiple choice, or the typed answer for student-produced responses. */
  answer: string | null;
  answerFromKey: boolean;
  explanation: string;
  figure?: ExamFigure;
};
export type PdfKeyEntry = {
  section: "rw" | "math" | null;
  module: 1 | 2 | null;
  number: number;
  answer: string;
};
export type PdfPart = { questions: PdfQuestion[]; answerKey: PdfKeyEntry[] };

export type PdfQuestionSet = {
  id: string;
  title: string;
  createdAt: string;
  questions: ExamQuestion[];
  /** How many keys came from the PDF's own answer key, and how many the AI worked out. */
  keyed: number;
  solved: number;
  /** Questions found but left out because no answer could be settled. */
  dropped: number;
  /** Whether the PDF itself labelled Module 1 and Module 2. */
  labelledModules: boolean;
};

export const PDF_EXTRACTION_INSTRUCTIONS = `You turn pages of a student's own SAT practice PDF into structured questions.
Read every page image and text. Return ONLY JSON:
{"questions":[{"section":"rw"|"math","module":1|2|null,"number":int|null,"skill":string,"difficulty":"foundation"|"standard"|"advanced","passage":string,"prompt":string,"underlinedText":string|null,"choices":[string],"answer":string|null,"answerFromKey":boolean,"explanation":string,"table":{"title":string,"columns":[string],"rows":[[string]]}|null,"figureNote":string|null}],
"answerKey":[{"section":"rw"|"math"|null,"module":1|2|null,"number":int,"answer":string}]}
Rules:
- Copy each question exactly as printed: passage (empty string if none), question stem, and the four choices without their letters. Use plain text with Unicode math (x², √, π, ≤) and a/b for fractions.
- "module" and "number" come from the page headers and question numbers; use null when the page does not show them.
- Student-produced response (grid-in) questions have "choices": [].
- "answer": the letter A–D, or the typed value for grid-ins. If the PDF shows the answer, set "answerFromKey": true. Otherwise solve the question carefully, check your work, and set "answerFromKey": false. Use null only if the question cannot be answered from what is shown.
- If pages contain an answer key, list its entries in "answerKey" as well.
- "explanation": 1–3 sentences on why the answer is right. If the PDF has an explanation, summarize it.
- "skill": for Reading and Writing use one of: ${RW_SKILLS.join("; ")}. For Math use one of: ${MATH_SKILLS.join("; ")}.
- "difficulty": your judgment against real SAT difficulty.
- Put a data table in "table". Describe any graph or diagram in "figureNote" with every value a student needs.
- If the underlined part of a passage matters, give it exactly in "underlinedText".
- Skip directions, cover pages and anything that is not a question. Do not invent questions.`;

const text = (value: unknown, max: number) =>
  typeof value === "string"
    ? value
        .replace(/\u0000/g, "")
        .trim()
        .slice(0, max)
    : "";
const moduleOf = (value: unknown): 1 | 2 | null =>
  value === 1 || value === "1" ? 1 : value === 2 || value === "2" ? 2 : null;
const sectionOf = (value: unknown): "rw" | "math" | null =>
  value === "rw" || value === "math" ? value : null;
const numberOf = (value: unknown): number | null => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isInteger(n) && n > 0 && n < 200 ? n : null;
};
const DIFFICULTIES: Difficulty[] = ["foundation", "standard", "advanced"];

function tableOf(value: unknown): ExamFigure | undefined {
  if (!value || typeof value !== "object") return undefined;
  const t = value as { title?: unknown; columns?: unknown; rows?: unknown };
  const columns = Array.isArray(t.columns) ? t.columns.map((c) => text(c, 80)).slice(0, 8) : [];
  const rows = Array.isArray(t.rows)
    ? t.rows
        .filter(Array.isArray)
        .slice(0, 20)
        .map((row: unknown[]) => row.map((cell) => text(String(cell ?? ""), 80)))
    : [];
  if (columns.length < 2 || !rows.length) return undefined;
  return {
    kind: "table",
    title: text(t.title, 120),
    columns,
    rows: rows.map((row) => ({ label: row[0] ?? "", values: row.slice(1, columns.length) })),
  };
}

/** Accepts what the AI returned for one part and keeps only well-formed questions. */
export function normalizePdfPart(raw: unknown): PdfPart {
  const value = (raw ?? {}) as { questions?: unknown; answerKey?: unknown };
  const questions: PdfQuestion[] = [];
  for (const item of Array.isArray(value.questions) ? value.questions.slice(0, 80) : []) {
    if (!item || typeof item !== "object") continue;
    const q = item as Record<string, unknown>;
    const section = sectionOf(q["section"]);
    const prompt = text(q["prompt"], 1500);
    if (!section || !prompt) continue;
    const choices = Array.isArray(q["choices"])
      ? q["choices"].map((c) => text(c, 800).replace(/^\(?[A-D][).:]\s+/, ""))
      : [];
    if (choices.length !== 0 && (choices.length !== 4 || choices.some((c) => !c))) continue;
    const passage = text(q["passage"], 5000);
    const note = text(q["figureNote"], 800);
    const underlined = text(q["underlinedText"], 400);
    const skills: readonly string[] = section === "rw" ? RW_SKILLS : MATH_SKILLS;
    const skill = text(q["skill"], 120);
    const difficulty = DIFFICULTIES.find((d) => d === q["difficulty"]) ?? "standard";
    const answer = text(q["answer"], 40);
    const figure = tableOf(q["table"]);
    questions.push({
      section,
      module: moduleOf(q["module"]),
      number: numberOf(q["number"]),
      skill: skills.includes(skill)
        ? skill
        : section === "rw"
          ? "Central Ideas and Details"
          : skill || "Problem solving",
      difficulty,
      passage: note ? `${passage}${passage ? "\n\n" : ""}[Figure] ${note}` : passage,
      prompt,
      ...(underlined && passage.includes(underlined) ? { underlinedText: underlined } : {}),
      choices,
      answer: answer || null,
      answerFromKey: q["answerFromKey"] === true,
      explanation: text(q["explanation"], 2000),
      ...(figure ? { figure } : {}),
    });
  }
  const answerKey: PdfKeyEntry[] = [];
  for (const item of Array.isArray(value.answerKey) ? value.answerKey.slice(0, 250) : []) {
    if (!item || typeof item !== "object") continue;
    const k = item as Record<string, unknown>;
    const number = numberOf(k["number"]);
    const answer = text(k["answer"], 40);
    if (number && answer)
      answerKey.push({
        section: sectionOf(k["section"]),
        module: moduleOf(k["module"]),
        number,
        answer,
      });
  }
  return { questions, answerKey };
}

const letterIndex = (answer: string) => {
  const match = /^\(?([A-Da-d])\)?\.?$/.exec(answer.trim());
  return match ? "ABCD".indexOf(match[1]!.toUpperCase()) : -1;
};
const sameText = (q: PdfQuestion) =>
  `${q.section}|${q.passage.slice(0, 300)}|${q.prompt}`.replace(/\s+/g, " ").toLowerCase();

/** Resolves an answer to the exam format, or undefined if it cannot be graded. */
function examAnswer(q: PdfQuestion, answer: string | null): string | undefined {
  if (!answer) return undefined;
  if (q.choices.length) {
    const index = letterIndex(answer);
    if (index >= 0) return String(index);
    const byText = q.choices.findIndex((c) => c.toLowerCase() === answer.trim().toLowerCase());
    return byText >= 0 ? String(byText) : undefined;
  }
  // Grid-ins may list alternatives such as "3/4, .75".
  const first = answer.split(/\s*(?:,|;| or )\s*/)[0]!.trim();
  return /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:\/-?\d+(?:\.\d+)?)?$/.test(first) ? first : undefined;
}

/** Joins the parts of one import, in page order, into a gradable question set. */
export function mergePdfParts(
  parts: PdfPart[],
  title: string,
  id: string,
  createdAt = new Date().toISOString(),
): PdfQuestionSet {
  const seen = new Set<string>();
  const found: PdfQuestion[] = [];
  let section: "rw" | "math" | null = null;
  let module: 1 | 2 | null = null;
  for (const part of parts)
    for (const q of part.questions) {
      // Headers often appear only on some pages: carry the last section's module forward.
      if (q.section !== section) module = null;
      section = q.section;
      if (q.module) module = q.module;
      const key = sameText(q);
      if (seen.has(key)) continue;
      seen.add(key);
      found.push({ ...q, module: q.module ?? module });
    }
  const key = new Map<string, string>();
  for (const entry of parts.flatMap((part) => part.answerKey)) {
    key.set(`${entry.section ?? "?"}|${entry.module ?? "?"}|${entry.number}`, entry.answer);
  }
  const fromKey = (q: PdfQuestion) =>
    q.number === null
      ? undefined
      : [
          `${q.section}|${q.module ?? "?"}|${q.number}`,
          `?|${q.module ?? "?"}|${q.number}`,
          `${q.section}|?|${q.number}`,
          `?|?|${q.number}`,
        ]
          .map((k) => key.get(k))
          .find(Boolean);
  let keyed = 0;
  let solved = 0;
  let dropped = 0;
  const questions: ExamQuestion[] = [];
  found.forEach((q, index) => {
    const listed = fromKey(q);
    const answer = examAnswer(q, listed ?? q.answer);
    if (answer === undefined) {
      dropped++;
      return;
    }
    if (listed || q.answerFromKey) keyed++;
    else solved++;
    const checked =
      listed || q.answerFromKey ? "" : " (Answer worked out by AI: the PDF had no key.)";
    questions.push({
      id: `pdf-${id}-${index}`,
      section: q.section,
      skill: q.skill,
      passage: q.passage,
      prompt: q.prompt,
      ...(q.underlinedText ? { underlinedText: q.underlinedText } : {}),
      choices: q.choices,
      answer,
      explanation: (q.explanation || "No explanation was given in the PDF.") + checked,
      difficulty: q.difficulty,
      input: q.choices.length ? "choice" : "number",
      ...(q.figure ? { figure: q.figure } : {}),
      source: `${title}${q.module ? ` · Module ${q.module}` : ""}${q.number ? ` · Question ${q.number}` : ""}`,
    });
  });
  const labelledModules = found.some((q) => q.module === 2) && found.some((q) => q.module === 1);
  return { id, title, createdAt, questions, keyed, solved, dropped, labelledModules };
}

const RANK: Record<Difficulty, number> = { foundation: 0, standard: 1, advanced: 2 };

function sectionModules(set: PdfQuestionSet, section: "rw" | "math") {
  const limit = section === "rw" ? STAGES[0]!.count : STAGES[3]!.count;
  const all = set.questions.filter((q) => q.section === section);
  const labelled = (n: 1 | 2) => all.filter((q) => q.source?.includes(` · Module ${n}`));
  let first: ExamQuestion[];
  let second: ExamQuestion[];
  if (set.labelledModules && labelled(1).length && labelled(2).length) {
    // The PDF's own modules, in its own order: that order is already the official one.
    first = labelled(1).slice(0, limit);
    second = labelled(2).slice(0, limit);
  } else {
    // Unlabelled questions follow the official layout rules: split evenly, then order English
    // by question type and Math from easier to harder.
    const used = all.slice(0, limit * 2);
    const half = Math.ceil(used.length / 2);
    const order = (qs: ExamQuestion[]) =>
      section === "rw"
        ? [...qs].sort((a, b) => englishQuestionOrder(a) - englishQuestionOrder(b))
        : [...qs].sort((a, b) => RANK[a.difficulty] - RANK[b.difficulty]);
    first = order(used.slice(0, half));
    second = order(used.slice(half));
  }
  return [first, second] as const;
}

/** Official seconds per question, so a shorter PDF gets proportionally less time. */
export const SECONDS_PER_QUESTION = { rw: 1920 / 27, math: 2100 / 22 };

/** Builds the Module 1 / Module 2 digital exam. Each section needs at least two questions. */
export function createPdfExam(set: PdfQuestionSet, now = Date.now()): ExamState | null {
  const [rw1, rw2] = sectionModules(set, "rw");
  const [math1, math2] = sectionModules(set, "math");
  const hasRw = rw1.length > 0 && rw2.length > 0;
  const hasMath = math1.length > 0 && math2.length > 0;
  if (!hasRw && !hasMath) return null;
  const mode: ExamMode = hasRw && hasMath ? "full" : hasRw ? "rw" : "math";
  const modules: Record<string, ExamQuestion[]> = {};
  const stageSeconds: Record<string, number> = { 2: STAGES[2]!.seconds };
  const add = (stage: number, qs: ExamQuestion[], section: "rw" | "math") => {
    modules[stage] = qs;
    stageSeconds[stage] = Math.max(60, Math.round(qs.length * SECONDS_PER_QUESTION[section]));
  };
  if (hasRw) {
    add(0, rw1, "rw");
    add(1, rw2, "rw");
  }
  if (hasMath) {
    add(3, math1, "math");
    add(4, math2, "math");
  }
  const stage = hasRw ? 0 : 3;
  return {
    seed: now % 1_000_000_000,
    privatePaper: set.title,
    mode,
    adaptive: false,
    stage,
    modules,
    stageSeconds,
    answers: {},
    flags: [],
    excluded: {},
    notes: {},
    highlights: {},
    times: {},
    deadline: now + stageSeconds[stage]! * 1000,
    startedAt: new Date(now).toISOString(),
  };
}

export type PdfSection = "both" | "rw" | "math";

/** The set limited to one section, for an English-only or Math-only exam or rain. */
export function pdfSetSection(set: PdfQuestionSet, section: PdfSection): PdfQuestionSet {
  if (section === "both") return set;
  return {
    ...set,
    title: `${set.title} · ${section === "rw" ? "Reading and Writing" : "Math"}`,
    questions: set.questions.filter((q) => q.section === section),
  };
}

/** Question Rain's level for a run of correct answers, as in the arena. */
export function rainLevel(streak: number): Difficulty {
  return streak >= 6 ? "advanced" : streak >= 3 ? "standard" : "foundation";
}

/**
 * The next Question Rain question: the level the streak calls for (or the nearest one left),
 * a different skill from the last question, and the other section when both remain.
 */
export function nextRainQuestion(
  pool: ExamQuestion[],
  used: Set<string>,
  streak: number,
  last?: ExamQuestion,
): ExamQuestion | undefined {
  const left = pool.filter((q) => !used.has(q.id));
  if (!left.length) return undefined;
  const target = RANK[rainLevel(streak)];
  const score = (q: ExamQuestion) =>
    Math.abs(RANK[q.difficulty] - target) * 4 +
    (last && q.skill === last.skill ? 2 : 0) +
    (last && q.section === last.section && left.some((o) => o.section !== last.section) ? 1 : 0);
  return left.reduce((best, q) => (score(q) < score(best) ? q : best));
}

/** Free mode labels a question's level the way students read it. */
export const LEVEL_LABEL: Record<Difficulty, string> = {
  foundation: "Easy",
  standard: "Medium",
  advanced: "Hard",
};

/** Seconds a free-mode question bank gets at SAT pace for its questions. */
export function bankSeconds(questions: ExamQuestion[]) {
  return Math.max(
    60,
    Math.round(questions.reduce((sum, q) => sum + SECONDS_PER_QUESTION[q.section], 0)),
  );
}
