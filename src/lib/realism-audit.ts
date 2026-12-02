import type { ExamQuestion } from "./exam-bank";
import { rendersDiagram } from "@/components/GeometryDiagram";

/**
 * Scores generated exam modules against the public Digital SAT test design
 * (question counts, domain mix, passage length, figures, answer balance, wording).
 * Each criterion is 0–100; a section score is the weighted average.
 */
export type RwType =
  | "words"
  | "structure"
  | "cross-text"
  | "central"
  | "evidence-text"
  | "evidence-data"
  | "inference"
  | "boundaries"
  | "form"
  | "transition"
  | "synthesis";

export const CANONICAL_RW_SKILLS = [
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
export const CANONICAL_MATH_SKILLS = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
] as const;

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function canonicalReadingType(q: ExamQuestion): RwType | undefined {
  const types: Record<string, RwType> = {
    Inferences: "inference",
    "Central Ideas and Details": "central",
    "Text Structure and Purpose": "structure",
    "Cross-Text Connections": "cross-text",
    "Words in Context": "words",
    Boundaries: "boundaries",
    "Form, Structure, and Sense": "form",
    Transitions: "transition",
    "Rhetorical Synthesis": "synthesis",
  };
  if (q.skill === "Command of Evidence") return q.figure ? "evidence-data" : "evidence-text";
  return types[q.skill];
}
export function rwType(q: ExamQuestion): RwType {
  if (
    /^(realism-v(?:[568]|1[012345678])-|reasoning-rw-v[56]-|v8-|v10-|v12-|v14-|v18-)/.test(q.id)
  ) {
    const explicit = canonicalReadingType(q);
    if (explicit) return explicit;
  }
  const skill = q.skill.toLowerCase();
  const prompt = q.prompt.toLowerCase();
  if (/transition/.test(skill) || /transition/.test(prompt)) return "transition";
  if (/rhetorical|synthesis|notes/.test(skill) || /from the notes/.test(prompt)) return "synthesis";
  if (/boundar|punctuat/.test(skill)) return "boundaries";
  if (
    /standard|convention|grammar|form, structure/.test(skill) ||
    /conventions of standard english/.test(prompt)
  )
    return /[,;:—]/.test(q.choices.join(" ")) &&
      !/\b(is|are|was|were|has|have)\b/.test(q.choices.join(" "))
      ? "boundaries"
      : "form";
  if (/cross-text|text 1|text 2/.test(skill) || /text 2/.test(prompt)) return "cross-text";
  if (/word|vocab/.test(skill) || /most logical and precise word/.test(prompt)) return "words";
  if (
    /structure|purpose|craft/.test(skill) ||
    /function of|overall structure|main purpose/.test(prompt)
  )
    return "structure";
  if (
    /evidence|data|quantitative/.test(skill) ||
    /data from the (table|graph|chart)|uses data/.test(prompt)
  )
    return q.figure || /table|graph|chart/.test(prompt) ? "evidence-data" : "evidence-text";
  if (/support|weaken|strengthen|quotation/.test(prompt)) return "evidence-text";
  if (/inference/.test(skill) || /most logically completes/.test(prompt)) return "inference";
  return "central";
}

export type MathDomain = 0 | 1 | 2 | 3;
export function mathDomain(q: ExamQuestion): MathDomain {
  if (/geometry|trigonometry/i.test(q.skill)) return 3;
  if (/data|problem.solving/i.test(q.skill)) return 2;
  if (/advanced/i.test(q.skill)) return 1;
  return 0;
}

export const TEMPLATE_ARTIFACTS: RegExp[] = [
  /recorded \d+(\.\d+)? for the/i,
  /cost of misreading/i,
  /universal causal law/i,
  /proves? the effect applies to everyone/i,
  /no pattern was observed in the data/i,
  /\b(undefined|NaN|Infinity|\[object Object\])\b/,
  /\b(\w+) \1\b/i,
  /\bA app\b/,
  /\s[,.;:]/,
  /___\s+___/,
];
export const MATH_RARE_TYPES: RegExp[] = [
  /least-squares|regression model of the form y = ax²/i,
  /fill (the|a) \d+-liter tank/i,
  /\bpump [ab]\b/i,
];

type Criterion = { name: string; weight: number; score: number; detail: string };
const pct = (n: number, d: number) => (d ? (100 * n) / d : 100);
const clamp = (v: number) => Math.max(0, Math.min(100, v));
const within = (value: number, low: number, high: number) =>
  value >= low && value <= high
    ? 100
    : clamp(100 - 25 * Math.min(Math.abs(value - low), Math.abs(value - high)));

function balance(questions: ExamQuestion[]) {
  const mc = questions.filter((q) => q.input === "choice" && q.choices.length === 4);
  const longest = mc.filter((q) => {
    const lengths = q.choices.map((c) => c.length);
    const answerLength = lengths[Number(q.answer)]!;
    return (
      answerLength === Math.max(...lengths) &&
      lengths.filter((l) => l === answerLength).length === 1
    );
  }).length;
  const positions = [0, 1, 2, 3].map((p) => mc.filter((q) => Number(q.answer) === p).length);
  const longestRate = pct(longest, mc.length);
  const worstPosition = Math.max(...positions.map((n) => Math.abs(pct(n, mc.length) - 25)));
  return {
    longest: {
      score: clamp(100 - 4 * Math.max(0, longestRate - 35)),
      detail: `answer is longest choice ${longestRate.toFixed(0)}%`,
    },
    position: {
      score: clamp(100 - 5 * Math.max(0, worstPosition - 7)),
      detail: `positions ${positions.join("/")}`,
    },
  };
}

function validFormat(q: ExamQuestion) {
  if (q.input === "number")
    return q.answer !== "" && Number.isFinite(Number(q.answer.split("/")[0]));
  return q.choices.length === 4 && new Set(q.choices).size === 4 && /^[0-3]$/.test(q.answer);
}

export type ModuleSample = { questions: ExamQuestion[]; moduleNumber: 1 | 2; hard: boolean };

export function auditEnglish(modules: ModuleSample[]) {
  const all = modules.flatMap((m) => m.questions);
  const criteria: Criterion[] = [];
  const add = (name: string, weight: number, score: number, detail: string) =>
    criteria.push({ name, weight, score: clamp(score), detail });

  add(
    "27 questions, valid choices",
    10,
    (pct(modules.filter((m) => m.questions.length === 27).length, modules.length) *
      pct(all.filter(validFormat).length, all.length)) /
      100,
    `${all.filter(validFormat).length}/${all.length} valid`,
  );

  const passageOk = all.filter((q) => {
    const n = words(q.passage);
    return n >= 25 && n <= 150;
  }).length;
  add(
    "passages 25–150 words",
    15,
    clamp(100 - 4 * (100 - pct(passageOk, all.length))),
    `${(100 - pct(passageOk, all.length)).toFixed(1)}% outside`,
  );

  // Domain targets per 27-question module (College Board ranges): C&S 7–8, I&I 6–8, SEC 7–8, EOI 5–6.
  const domainOf = (t: RwType) =>
    t === "words" || t === "structure" || t === "cross-text"
      ? 0
      : t === "boundaries" || t === "form"
        ? 2
        : t === "transition" || t === "synthesis"
          ? 3
          : 1;
  const domainScores = modules.map((m) => {
    const c = [0, 0, 0, 0];
    m.questions.forEach((q) => c[domainOf(rwType(q))]!++);
    return (
      (within(c[0]!, 7, 8) + within(c[1]!, 6, 8) + within(c[2]!, 7, 8) + within(c[3]!, 5, 6)) / 4
    );
  });
  add(
    "domain mix",
    15,
    domainScores.reduce((a, b) => a + b, 0) / modules.length,
    "C&S 7–8 · I&I 6–8 · SEC 7–8 · EOI 5–6",
  );

  const coverage = modules.map((m) => {
    const types = m.questions.map(rwType);
    const has = (t: RwType, n = 1) => types.filter((x) => x === t).length >= n;
    const checks = [
      has("words", 3),
      has("structure"),
      has("cross-text"),
      has("central"),
      has("evidence-text"),
      has("evidence-data"),
      has("inference"),
      has("boundaries", 3),
      has("form", 2),
      has("transition", 2),
      has("synthesis", 2),
    ];
    return pct(checks.filter(Boolean).length, checks.length);
  });
  add(
    "question-type coverage",
    15,
    coverage.reduce((a, b) => a + b, 0) / modules.length,
    "each module has every SAT question type",
  );

  const b = balance(all);
  add("correct answer not the longest", 10, b.longest.score, b.longest.detail);
  add("answer position balance", 5, b.position.score, b.position.detail);

  const artifacts = all.filter((q) =>
    TEMPLATE_ARTIFACTS.some((r) => r.test([q.passage, q.prompt, ...q.choices].join(" \n "))),
  );
  add(
    "no template artifacts",
    15,
    clamp(100 - 10 * pct(artifacts.length, all.length)),
    `${artifacts.length} flagged`,
  );

  const choiceWords = all.flatMap((q) => q.choices.map(words));
  const longChoices = pct(choiceWords.filter((n) => n > 25).length, choiceWords.length);
  add(
    "answer-choice length",
    5,
    clamp(100 - 8 * Math.max(0, longChoices - 5)),
    `${longChoices.toFixed(1)}% over 25 words`,
  );

  const canonical = all.filter((q) =>
    (CANONICAL_RW_SKILLS as readonly string[]).includes(q.skill),
  ).length;
  add(
    "consistent skill labels",
    5,
    pct(canonical, all.length),
    `${all.length - canonical} non-standard`,
  );

  const hardModules = modules.filter((m) => m.hard);
  const hardScore = hardModules.length
    ? hardModules.reduce(
        (s, m) =>
          s + clamp(pct(m.questions.filter((q) => q.difficulty === "advanced").length, 27) * 2),
        0,
      ) / hardModules.length
    : 100;
  add("hard Module 2 is hard", 5, hardScore, "≥50% advanced");
  add("easy Module 2 is easier", 5, easyScore(modules), "≤25% advanced after a weaker Module 1");

  return finish(criteria, artifacts);
}

export function auditMath(modules: ModuleSample[]) {
  const all = modules.flatMap((m) => m.questions);
  const criteria: Criterion[] = [];
  const add = (name: string, weight: number, score: number, detail: string) =>
    criteria.push({ name, weight, score: clamp(score), detail });

  const typed = pct(all.filter((q) => q.input === "number").length, all.length);
  add(
    "22 questions, valid answers",
    10,
    (pct(modules.filter((m) => m.questions.length === 22).length, modules.length) *
      pct(all.filter(validFormat).length, all.length)) /
      100,
    `${all.filter(validFormat).length}/${all.length} valid`,
  );
  add("typed answers ≈25%", 5, within(typed, 20, 32), `${typed.toFixed(0)}% typed`);

  const domainScores = modules.map((m) => {
    const c = [0, 0, 0, 0];
    m.questions.forEach((q) => c[mathDomain(q)]!++);
    return (
      (within(c[0]!, 7, 9) + within(c[1]!, 7, 9) + within(c[2]!, 3, 4) + within(c[3]!, 3, 4)) / 4
    );
  });
  add(
    "domain mix",
    20,
    domainScores.reduce((a, b) => a + b, 0) / modules.length,
    "Alg 7–9 · Adv 7–9 · PSDA 3–4 · Geo 3–4",
  );

  const figureScores = modules.map((m) => {
    const n = m.questions.filter((q) => q.artwork || rendersDiagram(q)).length;
    return n >= 4 ? 100 : n * 25;
  });
  add(
    "graphs, tables and figures",
    20,
    figureScores.reduce((a, b) => a + b, 0) / modules.length,
    "≥4 per module",
  );

  const odd = all.filter((q) =>
    [...TEMPLATE_ARTIFACTS, ...MATH_RARE_TYPES].some((r) =>
      r.test([q.prompt, ...q.choices].join(" \n ")),
    ),
  );
  add(
    "no template artifacts or off-test types",
    15,
    clamp(100 - 10 * pct(odd.length, all.length)),
    `${odd.length} flagged`,
  );

  const promptOk = pct(
    all.filter((q) => words(q.prompt) >= 6 && words(q.prompt) <= 90).length,
    all.length,
  );
  add("question length", 5, promptOk, "6–90 words");

  const canonical = all.filter((q) =>
    (CANONICAL_MATH_SKILLS as readonly string[]).includes(q.skill),
  ).length;
  add(
    "consistent skill labels",
    5,
    pct(canonical, all.length),
    `${all.length - canonical} non-standard`,
  );

  const b = balance(all);
  add(
    "answer position balance",
    10,
    (b.position.score + b.longest.score) / 2,
    `${b.position.detail}; ${b.longest.detail}`,
  );

  const hardModules = modules.filter((m) => m.hard);
  const hardScore = hardModules.length
    ? hardModules.reduce(
        (s, m) =>
          s + clamp(pct(m.questions.filter((q) => q.difficulty === "advanced").length, 22) * 2.5),
        0,
      ) / hardModules.length
    : 100;
  add("hard Module 2 is hard", 10, hardScore, "≥40% advanced");
  add("easy Module 2 is easier", 5, easyScore(modules), "≤25% advanced after a weaker Module 1");

  return finish(criteria, odd);
}

/** The easier second module should be mostly foundation and standard questions. */
function easyScore(modules: ModuleSample[]) {
  const easy = modules.filter((m) => m.moduleNumber === 2 && !m.hard);
  if (!easy.length) return 100;
  return (
    easy.reduce((s, m) => {
      const share = pct(
        m.questions.filter((q) => q.difficulty === "advanced").length,
        m.questions.length,
      );
      return s + clamp(100 - 4 * Math.max(0, share - 25));
    }, 0) / easy.length
  );
}

function finish(criteria: Criterion[], flagged: ExamQuestion[]) {
  const total = criteria.reduce((s, c) => s + c.weight, 0);
  const score = criteria.reduce((s, c) => s + c.weight * c.score, 0) / total;
  return { score: Math.round(score * 10) / 10, criteria, flagged: flagged.slice(0, 12) };
}
