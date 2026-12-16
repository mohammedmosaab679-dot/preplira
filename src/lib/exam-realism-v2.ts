import { difficultyV22 } from "./v22-difficulty";
import { mathDemandV18 } from "./v18-math-review";
import { mathWordingV19 } from "./v19-wording";
import { mathConceptV21, conceptSignatureV21, conceptSimilarityV21, selectionWordingV21 } from "./v21-math";
import { mathTaskTagsV22 } from "./v22-math";
import { V22_MATH_HARD } from "./v22-math-hard";
import { V22_MATH_HARD_R5 } from "./v22-math-hard-r5";
import { V22_MATH_FEATURED, V22_MATH_HOMES, V22_R7_HOMES } from "./v22-math-homes";
import { V25_MATH } from "./v25-math";
import { V25_MATH_HOMES } from "./v25-math-homes";
import { V26_MATH } from "./v26-math";
import { V26_MATH_HOMES } from "./v26-math-homes";
import { V27_MATH } from "./v27-math";
import { V27_MATH_HOMES } from "./v27-math-homes";
import { V22_MATH_R7 } from "./v22-math-r7";
import { V10_MATH } from "./v10-math";
import { V11_MATH } from "./v11-math";
import { V13_MATH } from "./v13-math";
import { keepInV13, mathWordingV13 } from "./v13-wording";
import { answerStandsOut, mathWordingV14 } from "./v14-wording";
import { V16_MATH } from "./v16-math";
import { V17_MATH } from "./v17-math";
import { V19_MATH, V19_MODEL_MATH } from "./v19-math";
import { keepInV19 } from "./v19-wording";
import { V18_MATH } from "./v18-math";
import { V18_MATH_HARD } from "./v18-math-hard";
import { V18_MATH_ROUND8 } from "./v18-math-round8";
import { V18_MATH_ROUND13 } from "./v18-math-round13";
import { V18_MATH_ROUND14 } from "./v18-math-round14";
import { mathWordingV12, OUT_OF_SCOPE_V12 } from "./v12-wording";
import { V9_MATH, demandShapeV9, balanceTypedV9 } from "./v9-math";
import { COMPARISON_READING } from "./comparison-reading";
import { distinctTracker } from "./exam-distinct";
import { mathPolish, mathRanks, mathUse, readingModuleV8 } from "./exam-realism-v8";
import { REASONING_READING } from "./reasoning-reading";
import { spreadQuestion, reviewedReadingType } from "./exam-selection";
import { REFINED_READING, refineReadingCandidate } from "./refined-reading";
import { rendersDiagram } from "@/components/GeometryDiagram";
import { MATH_BANK, READING_BANK, type Difficulty, type ExamQuestion } from "./exam-bank";
import { FOCUSED_ENGLISH_QUESTIONS } from "./focused-english-questions";
import { PACK_GEOMETRY_QUESTIONS } from "./geometry-practice-questions";
import { practiceFamily, practicePromptKey } from "./practice-variety";
import {
  MATH_RARE_TYPES,
  mathDomain,
  rwType,
  TEMPLATE_ARTIFACTS,
  type RwType,
} from "./realism-audit";
import { REVIEWED_PRACTICE } from "./reviewed-practice";
import { satStyleMathFigure } from "./sat-style-math";
import { familyShape, mathShapeKey, mathShapes, type MathShape } from "./math-shapes";
import { V8_MATH } from "./v8-math";
import {
  canonicalRwSkill,
  SAT_STYLE_TYPES,
  satStyleReading,
  satStyleTemplateCount,
} from "./sat-style-reading";
import { SOURCED_MATH_PRACTICE } from "./source-math-practice";
import { SOURCED_READING_PRACTICE } from "./source-reading-practice";

/**
 * Realism v2 fills each module to the public Digital SAT blueprint: the English question-type mix
 * in the official order, 25–150 word passages, two data questions with a table or graph, Math
 * domain counts, at least four graphs/tables/diagrams, about a quarter typed answers, and an
 * easy-to-hard order. It runs only for sessions started after it shipped; saved sessions keep
 * their v1 or original questions, and credits re-grade by the `realism-v2-` id prefix.
 */
const RW_PLAN: RwType[] = [
  "words",
  "words",
  "words",
  "words",
  "structure",
  "structure",
  "cross-text",
  "central",
  "central",
  "evidence-text",
  "evidence-text",
  "evidence-data",
  "evidence-data",
  "inference",
  "inference",
  "boundaries",
  "boundaries",
  "boundaries",
  "boundaries",
  "form",
  "form",
  "form",
  "transition",
  "transition",
  "transition",
  "synthesis",
  "synthesis",
];
const RW_PLAN_V3: RwType[] = [
  "words",
  "words",
  "words",
  "words",
  "structure",
  "structure",
  "cross-text",
  "central",
  "central",
  "evidence-text",
  "evidence-data",
  "evidence-data",
  "inference",
  "inference",
  "boundaries",
  "boundaries",
  "boundaries",
  "boundaries",
  "form",
  "form",
  "form",
  "transition",
  "transition",
  "transition",
  "synthesis",
  "synthesis",
  "synthesis",
];
function readingPlan(seed: number, stage: number, varied = false): RwType[] {
  const layout = varied ? (mix(seed, stage, 431) >>> 16) % 4 : mix(seed, stage, 431) % 4;
  const extraCraft = layout === 1 || layout === 3;
  const fewerIdeas = layout === 1 || layout === 2;
  const extraGrammar = layout === 1 || layout === 2;
  const fewerExpression = layout === 1 || layout === 3;
  return [
    ...Array<RwType>(extraCraft ? 5 : 4).fill("words"),
    "structure",
    "structure",
    "cross-text",
    ...Array<RwType>(fewerIdeas ? 1 : 2).fill("central"),
    "evidence-text",
    "evidence-data",
    "evidence-data",
    "inference",
    "inference",
    "boundaries",
    "boundaries",
    "boundaries",
    "boundaries",
    ...Array<RwType>(extraGrammar ? 4 : 3).fill("form"),
    ...Array<RwType>(fewerExpression ? 2 : 3).fill("transition"),
    "synthesis",
    "synthesis",
    "synthesis",
  ];
}

const GENERATED_FIRST = new Set<RwType>([
  "evidence-data",
  "boundaries",
  "form",
  "transition",
  "cross-text",
]);
const MATH_SKILLS = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
] as const;
const EASY_PATH_ADVANCED = 3;
const MODULE_ONE_ADVANCED = 9;
const HARD_PATH_EASIER = 4;
const READING_TYPES = new Set<RwType>([
  "words",
  "structure",
  "cross-text",
  "central",
  "evidence-text",
  "inference",
]);
const DIFFICULTY_RANK: Record<Difficulty, number> = { foundation: 0, standard: 1, advanced: 2 };

const mix = (...parts: number[]) =>
  parts.reduce((h, p) => (Math.imul(h ^ p, 16777619) + 2166136261) >>> 0, 2166136261);
const passageWords = (q: ExamQuestion) => q.passage.trim().split(/\s+/).filter(Boolean).length;
const validChoices = (q: ExamQuestion) =>
  q.input === "number"
    ? q.answer !== ""
    : q.choices.length === 4 && new Set(q.choices).size === 4 && /^[0-3]$/.test(q.answer);
const answerIsLongest = (q: ExamQuestion) => {
  if (q.input !== "choice") return false;
  const lengths = q.choices.map((c) => c.length);
  const own = lengths[Number(q.answer)]!;
  return own === Math.max(...lengths) && lengths.filter((l) => l === own).length === 1;
};

function readingFits(q: ExamQuestion, maximumChoiceWords = 30) {
  const n = passageWords(q);
  return (
    q.section === "rw" &&
    !q.artwork &&
    validChoices(q) &&
    n >= 25 &&
    n <= 150 &&
    !TEMPLATE_ARTIFACTS.some((r) => r.test([q.passage, q.prompt, ...q.choices].join(" \n "))) &&
    q.choices.every((c) => c.split(/\s+/).length <= maximumChoiceWords)
  );
}
function mathFits(q: ExamQuestion) {
  const promptWords = q.prompt.trim().split(/\s+/).length;
  return (
    q.section === "math" &&
    validChoices(q) &&
    promptWords >= 6 &&
    promptWords <= 90 &&
    ![...TEMPLATE_ARTIFACTS, ...MATH_RARE_TYPES].some((r) =>
      r.test([q.prompt, ...q.choices].join(" \n ")),
    )
  );
}

const readingPools = new Map<number, Map<RwType, ExamQuestion[]>>();
function readingByType(refined: 0 | 4 | 5 | 6 = 0) {
  const existing = readingPools.get(refined);
  if (existing) return existing;
  const pool = new Map<RwType, ExamQuestion[]>();
  const seen = new Set<string>();
  for (const q of [
    ...(refined === 6 ? COMPARISON_READING : []),
    ...READING_BANK,
    ...REVIEWED_PRACTICE,
    ...SOURCED_READING_PRACTICE,
    ...FOCUSED_ENGLISH_QUESTIONS,
    ...(refined ? REFINED_READING : []),
    ...(refined === 5 || refined === 6 ? REASONING_READING : []),
    ...(refined
      ? SAT_STYLE_TYPES.flatMap((type) =>
          Array.from({ length: satStyleTemplateCount(type) }, (_, index) =>
            Array.from({ length: 24 }, (_, variant) => satStyleReading(type, index, variant)),
          )
            .flat()
            .filter((q): q is ExamQuestion => Boolean(q)),
        )
      : []),
  ].map((q) => (refined ? refineReadingCandidate(q) : q))) {
    if (!readingFits(q, refined === 6 ? 50 : 30) || seen.has(practicePromptKey(q))) continue;
    seen.add(practicePromptKey(q));
    const type = refined === 5 || refined === 6 ? reviewedReadingType(q) : rwType(q);
    pool.set(type, [...(pool.get(type) ?? []), q]);
  }
  readingPools.set(refined, pool);
  return pool;
}
let mathPool: ExamQuestion[][] | undefined;
function mathByDomain() {
  if (mathPool) return mathPool;
  const pool: ExamQuestion[][] = [[], [], [], []];
  const seen = new Set<string>();
  for (const q of [
    ...MATH_BANK,
    ...REVIEWED_PRACTICE,
    ...SOURCED_MATH_PRACTICE,
    ...PACK_GEOMETRY_QUESTIONS,
  ]) {
    if (!mathFits(q) || seen.has(practicePromptKey(q))) continue;
    seen.add(practicePromptKey(q));
    pool[mathDomain(q)]!.push(q);
  }
  return (mathPool = pool);
}

/**
 * Seeded pick among acceptable items. Preferences are dropped (last first) whenever fewer than
 * MIN_CHOICE items satisfy them, so one "perfect" item is never chosen for every exam.
 */
const MIN_CHOICE = 6;
function choose(
  pool: ExamQuestion[],
  start: number,
  accept: (q: ExamQuestion) => boolean,
  prefer: ((q: ExamQuestion) => boolean)[],
) {
  const acceptable = pool.filter(accept);
  for (let level = prefer.length; level >= 0; level--) {
    const wanted = prefer.slice(0, level);
    const list = level ? acceptable.filter((q) => wanted.every((test) => test(q))) : acceptable;
    if (list.length >= MIN_CHOICE || (level === 0 && list.length)) return list[start % list.length];
  }
  return undefined;
}

function difficultyFor(moduleNumber: 1 | 2, hard: boolean, slot: number): Difficulty {
  if (moduleNumber === 2) {
    if (hard) return slot % 5 === 0 ? "standard" : "advanced";
    return slot % 3 === 0 ? "foundation" : "standard";
  }
  return (["standard", "foundation", "standard", "advanced"] as const)[slot % 4]!;
}

const reviewedPools = new WeakMap<ExamQuestion[], ExamQuestion[]>();
function reviewedPoolV22(source: ExamQuestion[]) {
  let pool = reviewedPools.get(source);
  if (!pool) reviewedPools.set(source, (pool = source.map(difficultyV22)));
  return pool;
}

export function realisticModuleV2(
  source: ExamQuestion[],
  previous: ExamQuestion[],
  seed: number,
  stage: number,
  hard: boolean,
  version: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 25 | 26 | 27 = 2,
  /** v14 English: whether the first tests of a group also avoid the end of the group before. */
  carry = true,
  mathPlan?: Difficulty[],
): ExamQuestion[] {
  // v22: selection sees the reviewed labels, so hard slots go to items that are really hard.
  const questions = version >= 22 ? reviewedPoolV22(source) : source;
  if (!questions.length) return questions;
  const recent =
    version >= 10
      ? recentlyUsed(
          questions,
          seed,
          stage,
          hard,
          version as 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 25 | 26,
          carry,
        )
      : undefined;
  if (version >= 8 && stage < 2)
    return readingModuleV8(readingByType(6), previous, seed, stage, hard, recent, version);
  const v3 = version >= 3;
  const v4 = version >= 4;
  const v5 = version >= 5;
  const v6 = version >= 6;
  // v7: nothing a student reads repeats within a test, even with new names or numbers.
  const tracker = version >= 7 ? distinctTracker(previous, version >= 10) : undefined;
  const distinct = (q: ExamQuestion) => !tracker || tracker.accepts(q);
  const moduleNumber = stage === 1 || stage === 4 ? 2 : 1;
  const seen = new Set(previous.map(practicePromptKey));
  const families = new Set<string>();
  const used = new Set<string>();
  const fresh = (q: ExamQuestion) =>
    !seen.has(practicePromptKey(q)) && !used.has(q.id) && !families.has(practiceFamily(q));
  // The easier second module (after a weaker first module) allows only a few advanced questions.
  const easy = moduleNumber === 2 && !hard;
  let advancedLeft = easy
    ? EASY_PATH_ADVANCED
    : v3 && moduleNumber === 1
      ? MODULE_ONE_ADVANCED
      : v5 && version < 7 && moduleNumber === 2 && hard
        ? stage < 2
          ? 18
          : 14
        : Infinity;
  // v3: the harder second module allows only a few questions below advanced.
  let easierLeft =
    v5 && version < 7 && moduleNumber === 2 && hard
      ? stage < 2
        ? 9
        : 8
      : v3 && moduleNumber === 2 && hard
        ? HARD_PATH_EASIER
        : Infinity;
  const allowed = (q: ExamQuestion) =>
    q.difficulty === "advanced" ? advancedLeft > 0 : easierLeft > 0;
  const take = (q: ExamQuestion) => {
    seen.add(practicePromptKey(q));
    families.add(practiceFamily(q));
    used.add(q.id);
    tracker?.add(q);
    if (q.difficulty === "advanced") advancedLeft--;
    else easierLeft--;
  };
  const pickId = (slot: number, original: ExamQuestion | undefined, selected: ExamQuestion) =>
    v4
      ? `realism-v${Math.min(version, 22)}-${stage}-${slot}-pick-${selected.id}`
      : `realism-v${Math.min(version, 22)}-${stage}-${slot}-${original?.id ?? "plan"}-pick-${selected.id}`;

  if (stage < 2) {
    const pool = readingByType(v6 ? 6 : v5 ? 5 : v4 ? 4 : 0);
    const originals = questions.filter((q) => readingFits(q, v6 ? 50 : 30));
    const generated = new Map<RwType, number>();
    const offset = stage === 1 ? 5 : 0;
    return (v4 ? readingPlan(seed, stage, v5) : v3 ? RW_PLAN_V3 : RW_PLAN).map((type, slot) => {
      const difficulty: Difficulty =
        v5 && version < 7 && moduleNumber === 2 && hard
          ? slot % 3 === 0
            ? "standard"
            : "advanced"
          : difficultyFor(moduleNumber, hard, slot);
      const sameDifficulty = (q: ExamQuestion) => q.difficulty === difficulty;
      const reading = READING_TYPES.has(type);
      const suitedLength = (q: ExamQuestion) =>
        !v3 || !reading
          ? true
          : moduleNumber === 2 && hard
            ? passageWords(q) >= 70
            : passageWords(q) <= 90;
      const original = v4
        ? undefined
        : choose(
            originals,
            slot,
            (q) => rwType(q) === type && fresh(q) && allowed(q),
            v3 ? [sameDifficulty, suitedLength] : [sameDifficulty],
          );
      const spread = (extra: (q: ExamQuestion) => boolean, only?: Difficulty) =>
        spreadQuestion(
          pool.get(type) ?? [],
          seed,
          stage,
          slot,
          (q) =>
            fresh(q) && allowed(q) && distinct(q) && extra(q) && (!only || q.difficulty === only),
          difficulty,
        );
      const dense =
        version >= 7 && reading && moduleNumber === 2 && hard
          ? (spread(suitedLength, difficulty) ?? undefined)
          : undefined;
      let selected =
        dense ??
        (v5
          ? spreadQuestion(
              pool.get(type) ?? [],
              seed,
              stage,
              slot,
              (q) => fresh(q) && allowed(q) && distinct(q),
              difficulty,
            )
          : undefined) ??
        original ??
        (GENERATED_FIRST.has(type) && !v4
          ? undefined
          : choose(
              pool.get(type) ?? [],
              mix(seed, stage, slot),
              (q) => fresh(q) && allowed(q) && distinct(q),
              v3
                ? [(q) => !answerIsLongest(q), sameDifficulty, suitedLength]
                : [(q) => !answerIsLongest(q), sameDifficulty],
            ));
      if (!selected && SAT_STYLE_TYPES.includes(type)) {
        const k = generated.get(type) ?? 0;
        generated.set(type, k + 1);
        const count = Math.max(1, satStyleTemplateCount(type));
        for (let attempt = 0; attempt < count && !selected; attempt++) {
          const index = (mix(seed, 911) + offset + k + attempt) % count;
          const candidate = satStyleReading(type, index, mix(seed, stage, slot) % 997, difficulty);
          const checked = candidate && v4 ? refineReadingCandidate(candidate) : candidate;
          if (checked && fresh(checked) && allowed(checked) && distinct(checked))
            selected = checked;
        }
      }
      selected ??= choose(
        pool.get(type) ?? [],
        mix(seed, stage, slot),
        (q) => fresh(q) && allowed(q) && distinct(q),
        [],
      );
      // A repeat is worse than a question slightly off the difficulty budget.
      if (tracker)
        selected ??= choose(
          pool.get(type) ?? [],
          mix(seed, stage, slot),
          (q) => fresh(q) && distinct(q),
          hard ? [(q) => q.difficulty === "advanced"] : [],
        );
      selected ??= choose(pool.get(type) ?? [], mix(seed, stage, slot), fresh, []);
      selected ??= questions[slot] ?? questions[0]!;
      take(selected);
      return {
        ...selected,
        skill: canonicalRwSkill(v5 ? reviewedReadingType(selected) : rwType(selected)),
        id: pickId(slot, original ?? questions[slot], selected),
      };
    });
  }

  // Preserve the actual v20 slot labels, including legacy fallback choices.
  let budget: Difficulty[] | undefined;
  if (version >= 21 && stage >= 3) {
    budget = [];
    const baselinePrevious = stage === 4
      ? realisticModuleV2(questions, [], seed, 3, false, 19).map(q => ({
          ...mathWordingV19(mathDemandV18(q, false)), id: q.id.replace("realism-v19-", "realism-v20-"),
        }))
      : [];
    realisticModuleV2(questions, baselinePrevious, seed, stage, hard, 20, carry, budget);
    if (version >= 22 && stage === 3) {
      // Keep the inherited foundation slots; request actual reviewed hard demand of 5/22.
      let advanced = 0;
      budget = budget.map(level => level === "advanced" && ++advanced > 5 ? "standard" : level);
      advanced = budget.filter(level => level === "advanced").length;
      for (let slot = budget.length - 1; advanced < 5 && slot >= 0; slot--) {
        if (budget[slot] === "standard") {
          budget[slot] = "advanced";
          advanced++;
        }
      }
    }
    if (version >= 22 && stage === 4 && !hard) {
      // Lower-route calibration: request 11 foundation, 10 standard and one advanced item.
      // Interleave the requests across the domain walk; the existing final sort orders delivery.
      budget = Array.from({ length: 22 }, (_, slot) =>
        slot === 21 ? "advanced" : slot % 4 < 2 ? "foundation" : "standard",
      );
    }
  }
  if (v3)
    return shapeMathModule(
      seed,
      stage,
      moduleNumber,
      hard,
      previous,
      { fresh, allowed, take, distinct },
      pickId,
      v6 ? 6 : v5 ? 5 : v4,
      version,
      recent,
      budget,
      mathPlan,
    );
  const pools = mathByDomain();
  const targets = [8, 8, 3, 3];
  const counts = [0, 0, 0, 0];
  const chosen: { q: ExamQuestion; original?: ExamQuestion | undefined }[] = [];
  for (const q of questions) {
    const domain = mathDomain(q);
    if (mathFits(q) && counts[domain]! < targets[domain]! && fresh(q) && allowed(q)) {
      take(q);
      counts[domain]!++;
      chosen.push({ q, original: q });
    }
  }
  for (const domain of [0, 1, 2, 3] as const) {
    while (counts[domain]! < targets[domain]!) {
      const slot = chosen.length;
      const typed = chosen.filter(({ q }) => q.input === "number").length;
      const difficulty = difficultyFor(moduleNumber, hard, slot);
      const q = choose(
        pools[domain]!,
        mix(seed, stage, slot, domain),
        (c) => fresh(c) && allowed(c),
        [
          (c) => c.difficulty === difficulty,
          (c) => (typed < 5 ? c.input === "number" : c.input === "choice"),
        ],
      );
      if (!q) break;
      take(q);
      counts[domain]!++;
      chosen.push({ q });
    }
  }
  // At least two data displays and two diagrams per module, as on the real test.
  for (const domain of [2, 3] as const) {
    let have = chosen.filter(({ q }) => mathDomain(q) === domain && rendersDiagram(q)).length;
    for (let i = chosen.length - 1; i >= 0 && have < 2; i--) {
      const entry = chosen[i]!;
      if (mathDomain(entry.q) !== domain || rendersDiagram(entry.q)) continue;
      for (let attempt = 0; attempt < 8; attempt++) {
        const figure = satStyleMathFigure(
          domain,
          (mix(seed, stage, i) % 5) + attempt,
          mix(seed, stage, i, attempt) % 9973,
        );
        if (!fresh(figure) || !allowed(figure)) continue;
        take(figure);
        chosen[i] = { q: figure, original: entry.original };
        have++;
        break;
      }
    }
  }
  return chosen
    .slice(0, 22)
    .map((entry, index) => ({ ...entry, index }))
    .sort(
      (a, b) =>
        DIFFICULTY_RANK[a.q.difficulty] - DIFFICULTY_RANK[b.q.difficulty] || a.index - b.index,
    )
    .map(({ q, original }, slot) => ({
      ...q,
      skill: MATH_SKILLS[mathDomain(q)],
      diagramSourceId: q.diagramSourceId ?? q.id,
      id: pickId(slot, original, q),
    }));
}

let catalogV8: MathShape[][] | undefined;
function mathCatalogV8() {
  if (catalogV8) return catalogV8;
  const next = mathShapes(mathByDomain().flat(), 6).map((shapes) => [...shapes]);
  for (const f of V8_MATH) next[f.domain]!.push(familyShape(f.id, f.domain, f.difficulty, f.make));
  return (catalogV8 = next);
}
let catalogV9: MathShape[][] | undefined;
function mathCatalogV9() {
  if (catalogV9) return catalogV9;
  const next = mathCatalogV8().map((shapes) => shapes.map(demandShapeV9));
  for (const f of V9_MATH) {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    const probe = f.make({ int: (min) => min, pick: (xs) => xs[0]! });
    shape.figure = Boolean(probe.figure);
    next[f.domain]!.push(shape);
  }
  return (catalogV9 = next);
}
let catalogV10: MathShape[][] | undefined;
function mathCatalogV10() {
  if (catalogV10) return catalogV10;
  const next = mathCatalogV9().map((shapes) => [...shapes]);
  for (const f of V10_MATH) {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    shape.figure = Boolean(f.make({ int: (min) => min, pick: (xs) => xs[0]! }).figure);
    next[f.domain]!.push(shape);
  }
  return (catalogV10 = next);
}

let catalogV11: MathShape[][] | undefined;
function mathCatalogV11() {
  if (catalogV11) return catalogV11;
  const next = mathCatalogV10().map((shapes) => [...shapes]);
  for (const f of V11_MATH) {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    shape.figure = Boolean(f.make({ int: (min) => min, pick: (xs) => xs[0]! }).figure);
    next[f.domain]!.push(shape);
  }
  return (catalogV11 = next);
}

let catalogV12: MathShape[][] | undefined;
function mathCatalogV12() {
  if (catalogV12) return catalogV12;
  return (catalogV12 = mathCatalogV11().map((shapes) =>
    shapes
      .filter((shape) => !OUT_OF_SCOPE_V12.has(shape.key))
      .map((shape) => ({
        ...shape,
        make: (variant: number, difficulty: Difficulty, typed: boolean) => {
          const q = shape.make(variant, difficulty, typed);
          return q && mathWordingV12(q);
        },
      })),
  ));
}

let catalogV13: MathShape[][] | undefined;
function mathCatalogV13() {
  if (catalogV13) return catalogV13;
  const next = mathCatalogV12().map((shapes) => shapes.filter(keepInV13));
  for (const f of V13_MATH) {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    shape.figure = Boolean(f.make({ int: (min) => min, pick: (xs) => xs[0]! }).figure);
    next[f.domain]!.push(shape);
  }
  return (catalogV13 = next.map((shapes) =>
    shapes.map((shape) => ({
      ...shape,
      make: (variant: number, difficulty: Difficulty, typed: boolean) => {
        const q = shape.make(variant, difficulty, typed);
        return q && mathWordingV13(mathWordingV12(q));
      },
    })),
  ));
}

let catalogV14: MathShape[][] | undefined;
/** v14: the v13 structures with natural wording, and numbers that do not give the answer away. */
function mathCatalogV14() {
  return (catalogV14 ??= mathCatalogV13().map((shapes) =>
    shapes.map((shape) => ({
      ...shape,
      make: (variant: number, difficulty: Difficulty, typed: boolean) => {
        let q = shape.make(variant, difficulty, typed);
        for (let next = 1; q && answerStandsOut(q) && next <= 8; next++)
          q = shape.make(variant + next * 10007, difficulty, typed) ?? q;
        return q && mathWordingV14(q);
      },
    })),
  ));
}

/** v16: each structure is compared in the wording it started from (v13 text, or its own if new). */
const startingTexts = new Map<MathShape[], MathShape[]>();
function startingText(shapes: MathShape[], domain: number) {
  const known = startingTexts.get(shapes);
  if (known) return known;
  const before = new Map(mathCatalogV13()[domain]!.map((shape) => [shape.key, shape]));
  const made = shapes.map((shape) => before.get(shape.key) ?? shape);
  startingTexts.set(shapes, made);
  return made;
}
let catalogV16: MathShape[][] | undefined;
let catalogV17: MathShape[][] | undefined;
/** v16: the v14 structures plus situational Advanced Math, with the same wording and checks. */
function mathCatalogV16() {
  return (catalogV16 ??= withFamilies(mathCatalogV14(), V16_MATH));
}
/** v17: v16 plus longer problems that combine two or three facts. */
function mathCatalogV17() {
  return (catalogV17 ??= withFamilies(mathCatalogV16(), V17_MATH));
}
let catalogV18: MathShape[][] | undefined;
/** v18: v17 plus problems read from tables, bar graphs and graphs in the xy-plane, and hard structures. */
function mathCatalogV18() {
  return (catalogV18 ??= withFamilies(mathCatalogV17(), [
    ...V18_MATH,
    ...V18_MATH_HARD,
    ...V18_MATH_ROUND8,
    ...V18_MATH_ROUND13,
    ...V18_MATH_ROUND14,
  ]));
}
let catalogV19: MathShape[][] | undefined;
export function mathCatalogV19() {
  return (catalogV19 ??= withFamilies(
    mathCatalogV18().map((shapes) => shapes.filter(keepInV19)),
    V19_MATH,
  ));
}
/** v20 keeps every v19 structure, label, and model home. Its wording/demand overlay
 * runs on delivered questions in exam-engine, after the inherited demand passes.
 * Keeping the selection text intact also preserves prompt-keyed legacy families.
 */
export function mathCatalogV20() {
  return mathCatalogV19();
}
let catalogV21: MathShape[][] | undefined;
/** All v20 families remain available, under their existing delivered v18-review
 * labels. In particular, a previously downgraded family remains selectable on a
 * standard slot rather than disappearing behind its old catalog label.
 */
export function mathCatalogV21() {
  return (catalogV21 ??= mathCatalogV20().map(shapes => shapes.map(shape => ({
    ...shape,
    difficulties: new Set([...shape.difficulties].map(level => {
      const sample = shape.make(101, level, false);
      return sample ? mathDemandV18(sample).difficulty : level;
    })),
  }))));
}
let catalogV22: MathShape[][] | undefined;
/** v22: the v21 families under the v22 difficulty review, so a hard slot only takes a family
 * whose delivered item is still hard. */
export function mathCatalogV22() {
  // Round 2: original multistep structures (Module 2 only; see shapeMathModule).
  // Round 5: trigonometry, circle equations, a parameter system and new data figures.
  // Round 7: sixteen more; each is used only at its home (atHomeR7V22 below).
  return (catalogV22 ??= withFamilies(mathCatalogV21(), [...V22_MATH_HARD, ...V22_MATH_HARD_R5, ...V22_MATH_R7]).map((shapes) => shapes.map((shape) => ({
    ...shape,
    difficulties: new Set([...shape.difficulties].map((level) => {
      const sample = shape.make(101, level, false);
      return sample ? difficultyV22({ ...sample, difficulty: level }).difficulty : level;
    })),
  }))));
}
let catalogV25: MathShape[][] | undefined;
/** v25: the v22 catalog plus eight new hard structures (v25-math.ts), labelled the same way. */
export function mathCatalogV25() {
  if (catalogV25) return catalogV25;
  const base = mathCatalogV22();
  const fresh = withFamilies(base.map(() => []), V25_MATH).map((shapes) =>
    shapes.map((shape) => ({
      ...shape,
      difficulties: new Set([...shape.difficulties].map((level) => {
        const sample = shape.make(101, level, false);
        return sample ? difficultyV22({ ...sample, difficulty: level }).difficulty : level;
      })),
    })),
  );
  return (catalogV25 = base.map((shapes, d) => [...shapes, ...fresh[d]!]));
}
let catalogV26: MathShape[][] | undefined;
/** v26: the v25 catalog plus the v26 hard structures (v26-math.ts). */
export function mathCatalogV26() {
  if (catalogV26) return catalogV26;
  const base = mathCatalogV25();
  const fresh = withFamilies(base.map(() => []), V26_MATH).map((shapes) =>
    shapes.map((shape) => ({
      ...shape,
      difficulties: new Set([...shape.difficulties].map((level) => {
        const sample = shape.make(101, level, false);
        return sample ? difficultyV22({ ...sample, difficulty: level }).difficulty : level;
      })),
    })),
  );
  return (catalogV26 = base.map((shapes, d) => [...shapes, ...fresh[d]!]));
}
let catalogV27: MathShape[][] | undefined;
/** v27: the v26 catalog plus the v27 hard structures (v27-math.ts). */
export function mathCatalogV27() {
  if (catalogV27) return catalogV27;
  const base = mathCatalogV26();
  const fresh = withFamilies(base.map(() => []), V27_MATH).map((shapes) =>
    shapes.map((shape) => ({
      ...shape,
      difficulties: new Set([...shape.difficulties].map((level) => {
        const sample = shape.make(101, level, false);
        return sample ? difficultyV22({ ...sample, difficulty: level }).difficulty : level;
      })),
    })),
  );
  return (catalogV27 = base.map((shapes, d) => [...shapes, ...fresh[d]!]));
}
const catalogsR7V22 = new Map<string, MathShape[][]>();
let roundSixV22: MathShape[][] | undefined;
const roundSixV25 = new WeakMap<MathShape[][], MathShape[][]>();
/** v22 round 7: Module 2 sees a round-7 family only at its home place on its own route. A domain
 * with none at home gets one fixed array equal to the round-6 catalog, so rankings stay as they were. */
function atHomeR7V22(catalog: MathShape[][], hard: boolean, now: number, tier: 22 | 25 | 26 | 27 = 22): MathShape[][] {
  const v25 = tier !== 22;
  const homes = tier === 27 ? V27_MATH_HOMES : tier === 26 ? V26_MATH_HOMES : tier === 25 ? V25_MATH_HOMES : V22_R7_HOMES;
  let base = v25 ? roundSixV25.get(catalog) : roundSixV22;
  if (!base) {
    base = catalog.map((shapes) => shapes.filter((s) => !homes.has(s.key)));
    if (v25) roundSixV25.set(catalog, base);
    else roundSixV22 = base;
  }
  const key = `${tier}|${hard}|${now}`;
  let made = catalogsR7V22.get(key);
  if (!made) {
    const atHome = (s: MathShape) => {
      const home = homes.get(s.key);
      return home !== undefined && home.place === now && home.hard === hard;
    };
    made = catalog.map((shapes, d) =>
      shapes.some(atHome)
        ? shapes.filter((s) => !homes.has(s.key) || atHome(s))
        : base![d]!,
    );
    catalogsR7V22.set(key, made);
  }
  return made;
}
function reviewedMathM1V22(q: ExamQuestion): ExamQuestion {
  const reviewed = difficultyV22({ ...q, id: `realism-v22-3-1-pick-${q.id}` });
  return reviewed.difficulty === q.difficulty ? q : { ...q, difficulty: reviewed.difficulty };
}
let catalogM1V22: MathShape[][] | undefined;
function mathCatalogM1V22() {
  return (catalogM1V22 ??= mathCatalogV22().map(shapes => shapes
    .filter(shape => !shape.key.startsWith("v22-"))
    .map(shape => ({
      ...shape,
      difficulties: new Set([...shape.difficulties].map(level => {
        const sample = shape.make(101, level, false);
        return sample ? reviewedMathM1V22(selectionWordingV21(sample, 3)).difficulty : level;
      })),
    }))));
}
function withFamilies(catalog: MathShape[][], families: typeof V16_MATH) {
  const next = catalog.map((shapes) => [...shapes]);
  for (const f of families) {
    const plain = familyShape(f.id, f.domain, f.difficulty, f.make);
    // Families with a table or graph count toward each module's figures.
    plain.figure = Boolean(plain.make(1, f.difficulty, false)?.figure);
    next[f.domain]!.push({
      ...plain,
      make: (variant: number, difficulty: Difficulty, typed: boolean) => {
        let q = plain.make(variant, difficulty, typed);
        for (let more = 1; q && answerStandsOut(q) && more <= 8; more++)
          q = plain.make(variant + more * 10007, difficulty, typed) ?? q;
        return q && mathWordingV14(q);
      },
    });
  }
  return next;
}

/**
 * v10 variety: tests are numbered in groups of twenty-four. Within a group, each test is built knowing
 * what the earlier ones used, so a question returns only when nothing unused of its kind is left,
 * and then the one seen longest ago comes first. Everything is derived from the test number, so a
 * sitting still regenerates exactly.
 */
const RECENT_GROUP = 24;
/**
 * v11 Math: structures rotate on a fixed cycle of twelve tests, with new numbers and a new order
 * each time, so any twelve tests in a row share almost none. Returns the place in the cycle, 1–12.
 */
const MATH_CYCLE = 12;
const mathCycle = (seed: number) => {
  const form = seed % 104729 === 0 ? seed / 104729 : seed;
  return ((((form - 1) % MATH_CYCLE) + MATH_CYCLE) % MATH_CYCLE) + 1;
};
/** Structures whose wording is nearly the same, found once from sample questions (v11). */
const wordingGroups = new WeakMap<MathShape[], Map<string, string[]>>();
const wordingOf = (prompt: string) =>
  new Set(
    prompt
      .toLowerCase()
      .replace(/[−-]?\d[\d,.]*/g, " # ")
      .replace(/[^\p{Ll}#\s]/gu, " ")
      .split(/\s+/)
      .filter((word) => word.length > 2 || word === "#"),
  );
function similarlyWorded(shapes: MathShape[], worded = shapes) {
  const known = wordingGroups.get(shapes);
  if (known) return known;
  // v14 judges resemblance by the wording it started from; rewording alone should not steer selection.
  const samples = shapes.map((shape, index) => {
    const made = worded[index]!.make(101, [...shape.difficulties][0]!, false);
    return { keys: shapeKeys(shape), words: wordingOf(made?.prompt ?? shape.key) };
  });
  const result = new Map<string, string[]>();
  samples.forEach((a, i) => {
    const near: string[] = [];
    samples.forEach((b, j) => {
      const [small, large] = a.words.size < b.words.size ? [a.words, b.words] : [b.words, a.words];
      if (i === j || small.size < 0.65 * large.size) return;
      let shared = 0;
      for (const word of small) if (large.has(word)) shared++;
      if (shared / (small.size + large.size - shared || 1) >= 0.65) near.push(...b.keys);
    });
    result.set(shapes[i]!.key, near);
  });
  wordingGroups.set(shapes, result);
  return result;
}
/** Keys a shape can be recorded under once its wording is polished. */
const aliases = new WeakMap<MathShape, string[]>();
function shapeKeys(shape: MathShape) {
  let keys = aliases.get(shape);
  if (!keys) {
    const found = new Set([shape.key]);
    for (const level of shape.difficulties)
      for (let variant = 1; variant <= 12; variant++) {
        const made = shape.make(variant * 97, level, false);
        const polished = made && mathPolish(made);
        if (polished) found.add(mathShapeKey(polished));
      }
    keys = [...found];
    aliases.set(shape, keys);
  }
  return keys;
}
const builtModules = new Map<string, ExamQuestion[]>();
/** How many tests at the end of a group the next group starts out avoiding. */
const CARRIED = 6;
/** Key in the recent-use map (v18) holding the current test's own position. */
export const RECENT_NOW = "\u0000now";
function recentlyUsed(
  questions: ExamQuestion[],
  seed: number,
  stage: number,
  hard: boolean,
  version: 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 25 | 26,
  carry: boolean,
): ReadonlyMap<string, number> {
  const paper = seed % 104729 === 0;
  const form = paper ? seed / 104729 : seed;
  const first = form - ((((form - 1) % RECENT_GROUP) + RECENT_GROUP) % RECENT_GROUP);
  const one = stage < 2 ? 0 : 3;
  const cycle = version >= 11 && stage >= 3;
  const position = cycle ? mathCycle(seed) : 0;
  const path = stage === one ? true : hard;
  const used = new Map<string, number>();
  const build = (at: number, at2: number, strong: boolean, linked = carry): ExamQuestion[] => {
    const key = `${version}|${at}|${at2}|${strong}|${linked}`;
    const known = builtModules.get(key);
    if (known) return known;
    const before = at2 === one ? [] : build(at, one, true, linked);
    const made = realisticModuleV2(questions, before, at, at2, strong, version, linked);
    if (builtModules.size > 400) builtModules.clear();
    builtModules.set(key, made);
    return made;
  };
  // The end of the group before, rebuilt without a link of its own so that the chain stops there.
  // v18 English carries twelve tests across a group boundary, the window the repeat ceiling measures;
  // with six, the seventh test of a group forgot the end of the group before.
  const carried = version >= 18 ? 12 : CARRIED;
  const linkedTests = version >= 14 && stage < 2 && carry && form - first < carried ? carried : 0;
  // v22: an unlinked rebuild differed from what that test delivered in 12-25 of 27 items, so most
  // repeats crossed a group boundary. Groups now pair into blocks; inside a block the group before
  // is rebuilt with its own history, exactly as delivered; a block's first group keeps the old rebuild.
  const carriedLink =
    version >= 22 && carry && Math.floor((first - 1) / RECENT_GROUP) % 2 === 1;
  for (let i = 0; i < linkedTests; i++) {
    const other = first - carried + i;
    if (other < 1) continue;
    const otherSeed = paper ? other * 104729 : other;
    for (const q of [
      ...build(otherSeed, one, true, carriedLink),
      ...build(otherSeed, one + 1, path, carriedLink),
    ])
      used.set(q.id.split("-pick-").at(-1)!, i + 1);
  }
  for (let other = cycle ? 1 : first; other < (cycle ? position : form); other++) {
    const otherSeed = !cycle && paper ? other * 104729 : other;
    for (const q of [...build(otherSeed, one, true), ...build(otherSeed, one + 1, path)]) {
      if (version >= 21 && stage >= 3) {
        const delivered = selectionWordingV21(q, /^realism-v\d+-4-/.test(q.id) ? 4 : 3);
        used.set("\u0000v21-words:" + JSON.stringify([...wordingOf(delivered.prompt)].sort()), other);
      }
      used.set(
        stage < 2 ? q.id.split("-pick-").at(-1)! : mathShapeKey(q),
        cycle ? other : linkedTests + other - first + 1,
      );
    }
  }
  // v18: where this test itself stands on the same scale, so a selector can tell how long ago
  // something was used. No question has this key.
  if (version >= 18) used.set(RECENT_NOW, cycle ? position : linkedTests + form - first + 1);
  return used;
}
const MATH_COUNTS = { 1: [8, 7, 4, 3], 2: [7, 8, 3, 4] };
const hashText = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
};

/**
 * v3 Math: every question comes from a different shape, shapes are ranked in a seeded order per
 * exam (so exams differ), Module 2 never reuses a Module 1 shape, and each module keeps the
 * domain mix, four figures, about a quarter typed answers and an easy-to-hard order.
 */
/**
 * v18 distribution: families the difficulty review accepted as model hard questions
 * (reports/v18-exemplars.md, v18-round13.md, v18-round14.md). On the first few hard slots of hard
 * Module 2 they come first, and one used at least V18_MODEL_MATH_GAP tests ago counts as unused,
 * always with new numbers. Everything else keeps the recent-use order.
 */
const V18_MODEL_MATH = new Set([
  "v18-constrained-product-maximum",
  "v18-other-intersection-height",
  "v18-reversed-conditional",
  "v18-allowance-plan-crossing",
  "v18-double-root-parameter-range",
  "v18-missing-group-conditional",
  "v18-similar-area-segment",
  "v18-draining-tank-fraction",
  "v18-parabola-intercepts-vertex",
  "v18-five-integers-greatest",
]);
const V18_MODEL_MATH_SLOTS = 3;
let modelHomes: Map<string, number> | undefined;
/**
 * v19: every model family has one home place in the twelve-test Math cycle and appears only there,
 * so it returns once per cycle whichever order the tests are taken in.
 */
function modelHome(key: string) {
  modelHomes ??= new Map(
    [...V18_MODEL_MATH, ...[...V19_MODEL_MATH].sort()].map((k, i) => [k, (i % 12) + 1]),
  );
  return modelHomes.get(key) ?? 0;
}
const V18_MODEL_MATH_GAP = 3;

function shapeMathModule(
  realSeed: number,
  stage: number,
  moduleNumber: 1 | 2,
  hard: boolean,
  previous: ExamQuestion[],
  rules: {
    fresh: (q: ExamQuestion) => boolean;
    allowed: (q: ExamQuestion) => boolean;
    take: (q: ExamQuestion) => void;
    distinct: (q: ExamQuestion) => boolean;
  },
  pickId: (slot: number, original: ExamQuestion | undefined, selected: ExamQuestion) => string,
  refined: boolean | 5 | 6 = false,
  version = 0,
  recent?: ReadonlyMap<string, number>,
  budget?: Difficulty[],
  capturePlan?: Difficulty[],
): ExamQuestion[] {
  const v8 = version >= 8;
  // v11 chooses structures by place in the cycle; the real seed still sets every number.
  const seed = version >= 11 ? mathCycle(realSeed) : realSeed;
  const catalogR7Now = recent?.get(RECENT_NOW) ?? 0;
  const catalog =
    version >= 22
      ? moduleNumber === 1
        ? mathCatalogM1V22()
        : version >= 27
          ? atHomeR7V22(mathCatalogV27(), hard, catalogR7Now, 27)
          : version >= 26
          ? atHomeR7V22(mathCatalogV26(), hard, catalogR7Now, 26)
          : version >= 25
          ? atHomeR7V22(mathCatalogV25(), hard, catalogR7Now, 25)
          : atHomeR7V22(mathCatalogV22(), hard, catalogR7Now)
      : version >= 21
      ? mathCatalogV21()
      : version >= 20
      ? mathCatalogV20()
      : version >= 19
      ? mathCatalogV19()
      : version >= 18
        ? mathCatalogV18()
        : version >= 17
          ? mathCatalogV17()
          : version >= 16
            ? mathCatalogV16()
            : version >= 14
              ? mathCatalogV14()
              : version >= 13
                ? mathCatalogV13()
                : version >= 12
                  ? mathCatalogV12()
                  : version >= 11
                    ? mathCatalogV11()
                    : version >= 10
                      ? mathCatalogV10()
                      : version >= 9
                        ? mathCatalogV9()
                        : v8
                          ? mathCatalogV8()
                          : mathShapes(mathByDomain().flat(), refined);
  const usedShapes = new Set(previous.map(mathShapeKey));
  const usedConcepts = new Set(previous.map(q => mathConceptV21(mathShapeKey(q))));
  const conceptTexts = version >= 21 ? previous.map(q => conceptSignatureV21(selectionWordingV21(q, 3).prompt)) : [];
  const usedTags = new Set<string>(
    version >= 22 ? previous.flatMap(q => mathTaskTagsV22(selectionWordingV21(q, 3).prompt)) : [],
  );
  const counts = MATH_COUNTS[moduleNumber];
  const domains = counts.flatMap((count, domain) => Array<number>(count).fill(domain)) as (
    0 | 1 | 2 | 3
  )[];
  const order = domains
    .map((domain, index) => ({ domain, rank: mix(seed, stage, index, 77) }))
    .sort((a, b) => a.rank - b.rank);
  const figureSplit = refined ? 1 + (mix(seed, stage, 821) % 3) : 2;
  const figureTotal = refined === 5 || refined === 6 ? 3 + (mix(seed, stage, 967) % 2) : 4;
  const figuresLeft = { 2: figureSplit, 3: Math.max(1, figureTotal - figureSplit) } as Record<
    number,
    number
  >;
  const chosen: ExamQuestion[] = [];
  const recentWords = version >= 21 && recent ? [...recent].filter(([key]) => key.startsWith("\u0000v21-words:"))
    .map(([key, at]) => ({ words: new Set<string>(JSON.parse(key.slice(11))), at })) : [];
  const lastUsed = (shape: MathShape) =>
    !recent
      ? 0
      : version >= 11
        ? Math.max(...shapeKeys(shape).map((key) => recent.get(key) ?? 0))
        : (recent.get(shape.key) ?? 0);

  const lastWorded = (shape: MathShape, domain: number) =>
    recent && version >= 11
      ? (
          similarlyWorded(
            catalog[domain]!,
            version >= 16
              ? startingText(catalog[domain]!, domain)
              : version >= 14
                ? mathCatalogV13()[domain]!
                : undefined,
          ).get(shape.key) ?? []
        ).reduce((most, key) => Math.max(most, recent.get(key) ?? 0), 0)
      : 0;
  const formNumber = seed % 104729 === 0 ? seed / 104729 : seed;
  let modelsLeft = version >= 18 && moduleNumber === 2 && hard ? V18_MODEL_MATH_SLOTS : 0;
  const now = recent?.get(RECENT_NOW) ?? 0;
  const isModelFamily = (shape: MathShape) =>
    V18_MODEL_MATH.has(shape.key) || (version >= 19 && V19_MODEL_MATH.has(shape.key));
  const isModel = (shape: MathShape) => modelsLeft > 0 && isModelFamily(shape);
  // v18 retains its three-test shortcut; v19 keeps a model out for the complete cycle.
  // v22 round 6: on the hard route, families with a cycle home (v22-math-homes.ts) appear only
  // there, and on hard Module 2 the round-5 families come first at their home.
  const atHomeV22 = (shape: MathShape) =>
    version < 22 ||
    now === 0 ||
    (moduleNumber === 2 && !hard) ||
    (V22_MATH_HOMES.get(shape.key) ?? now) === now;
  const featuredV22 = (shape: MathShape) =>
    version >= 22 && moduleNumber === 2 && hard && V22_MATH_FEATURED.has(shape.key);
  // Round 7: present only at home (atHomeR7V22), and ranked right after the round-5 families.
  const featuredR7V22 = (shape: MathShape) => version >= 22 && (version >= 27 ? V27_MATH_HOMES : version >= 26 ? V26_MATH_HOMES : version >= 25 ? V25_MATH_HOMES : V22_R7_HOMES).has(shape.key);
  const recency = (shape: MathShape) => {
    const last = lastUsed(shape);
    return isModel(shape) && last > 0 && now - last >= (version >= 19 ? 12 : V18_MODEL_MATH_GAP)
      ? 0
      : last;
  };
  order.forEach(({ domain }, slot) => {
    // v8: fewer easy questions in Module 1, and typed answers no longer fall on the easy slots.
    const difficulty: Difficulty = budget?.[slot] ?? (
      version >= 18 && moduleNumber === 2 && hard && (slot === 10 || slot === 20)
        ? "advanced"
        : // v10 difficulty review: one additional hard slot on two of every five Module 1 forms.
          // This changes the difficulty budget only; the variety ranking and recent-use walk are intact.
          version >= 10 && moduleNumber === 1 && slot === 2 && formNumber % 5 < 2
          ? "advanced"
          : v8 && moduleNumber === 1 && slot % 8 === 5
            ? "standard"
            : difficultyFor(moduleNumber, hard, slot));
    const typedSlot = v8 ? (moduleNumber === 1 ? 2 : hard ? 3 : 1) : 1;
    // About a quarter typed answers: slots 1, 5, 9, 13, 17 and 21 ask for one; elsewhere a typed
    // question is accepted only while the module still has fewer than five.
    const typedSoFar = chosen.filter((q) => q.input === "number").length;
    const form = seed % 104729 === 0 ? seed / 104729 : seed;
    const typedTarget = version >= 9 ? 5 + ((form + moduleNumber) % 2) : 6;
    const typed = slot % 4 === typedSlot && typedSoFar < typedTarget;
    const inputFits = (q: ExamQuestion) =>
      q.input === "choice" || typed || (typedSoFar < 5 && slot >= 18);
    const needFigure = (figuresLeft[domain] ?? 0) > 0;
    // Chart and diagram shapes are few, so they rotate evenly: each exam starts the cycle at a
    // different point. Other shapes are ranked in a seeded random order.
    const figureShapes = catalog[domain]!.filter((shape) => shape.figure);
    const start =
      (mix(seed, domain, 5) + (moduleNumber === 2 ? 2 : 0)) % Math.max(1, figureShapes.length);
    const path = moduleNumber === 1 ? "first" : hard ? "hard" : "easy";
    const v8Ranks = v8
      ? mathRanks(
          catalog[domain]!.filter((s) => s.difficulties.has(difficulty)).map((s) => s.key),
          seed,
          moduleNumber,
          mathUse("first", difficulty, MATH_COUNTS[1][domain]!),
          mathUse(path === "first" ? "hard" : path, difficulty, MATH_COUNTS[2][domain]!),
        )
      : undefined;
    const v8Figures =
      v8 && needFigure
        ? mathRanks(
            figureShapes.map((s) => s.key),
            seed,
            moduleNumber,
            2,
            2,
          )
        : undefined;
    const candidates = new Map<MathShape, ExamQuestion | undefined>();
    const deliveredCandidates = new Map<MathShape, ExamQuestion | undefined>();
    const deliveredRecencies = new Map<MathShape, number>();
    const candidate = (shape: MathShape) => {
      if (!candidates.has(shape)) {
        const made = shape.make(mix(realSeed, stage, slot, hashText(shape.key)) % 100003, difficulty, typed);
        candidates.set(shape, made && v8 ? mathPolish(made) : made);
      }
      return candidates.get(shape);
    };
    const deliveredCandidate = (shape: MathShape) => {
      if (!deliveredCandidates.has(shape)) {
        const q = candidate(shape);
        const worded = q && selectionWordingV21(q, stage);
        deliveredCandidates.set(shape, version >= 22 && stage === 3 && worded ? reviewedMathM1V22(worded) : worded);
      }
      return deliveredCandidates.get(shape);
    };
    const wordRecency = (shape: MathShape) => {
      if (!recentWords.length) return 0;
      if (!deliveredRecencies.has(shape)) {
        const q = deliveredCandidate(shape);
        const words = q && wordingOf(q.prompt);
        deliveredRecencies.set(shape, words ? recentWords.reduce((last, old) =>
          Math.min(words.size, old.words.size) >= 0.75 * Math.max(words.size, old.words.size) &&
          conceptSimilarityV21(words, old.words) >= 0.75 ? Math.max(last, old.at) : last, 0) : 0);
      }
      return deliveredRecencies.get(shape)!;
    };
    const ranked = catalog[domain]!.filter(
      (shape) =>
        !usedShapes.has(shape.key) &&
        (version < 21 || shape.difficulties.has(difficulty)) &&
        (version < 19 || !isModelFamily(shape) || modelHome(shape.key) === now || now === 0) &&
        atHomeV22(shape),
    )
      .map((shape) => ({
        shape,
        rank:
          needFigure && shape.figure
            ? (v8Figures?.get(shape.key) ??
              (figureShapes.indexOf(shape) - start + figureShapes.length) % figureShapes.length)
            : 1000 +
              (v8Ranks?.get(shape.key) ??
                (v8 ? 10_000 : 0) + (mix(seed, hashText(shape.key)) % 1_000_000)),
      }))
      .sort(
        (a, b) =>
          recency(a.shape) - recency(b.shape) ||
          Number(!isModel(a.shape)) - Number(!isModel(b.shape)) ||
          Number(!featuredV22(a.shape)) - Number(!featuredV22(b.shape)) ||
          Number(!featuredR7V22(a.shape)) - Number(!featuredR7V22(b.shape)) ||
          lastWorded(a.shape, domain) - lastWorded(b.shape, domain) ||
          a.rank - b.rank,
      )
      .map(({ shape }) => shape);
    const tiers = [
      (s: (typeof ranked)[number]) => (!needFigure || s.figure) && s.difficulties.has(difficulty),
      (s: (typeof ranked)[number]) => !needFigure || s.figure,
      () => true,
    ];
    // v21 exhausts concept-fresh candidates in the seeded ranking before falling
    // back. Older versions keep their original difficulty-relaxing tiers; v21
    // always requires the inherited delivered difficulty, even in the fallback.
    for (const [tier, relaxed, repeats, conceptFallback] of [
      ...(version >= 21 ? [
        [(s: MathShape) => (!needFigure || s.figure) && s.difficulties.has(difficulty) && lastUsed(s) === 0 && wordRecency(s) === 0, false, false, false] as const,
        [(s: MathShape) => s.difficulties.has(difficulty) && lastUsed(s) === 0 && wordRecency(s) === 0, false, false, false] as const,
        [(s: MathShape) => (!needFigure || s.figure) && s.difficulties.has(difficulty) && lastUsed(s) === 0, false, false, false] as const,
        [(s: MathShape) => s.difficulties.has(difficulty) && lastUsed(s) === 0, false, false, false] as const,
        [(s: MathShape) => (!needFigure || s.figure) && s.difficulties.has(difficulty), false, false, false] as const,
        [(s: MathShape) => s.difficulties.has(difficulty), false, false, false] as const,
        [(s: MathShape) => s.difficulties.has(difficulty), true, false, false] as const,
      ] : []),
      ...tiers.map((t) => [t, false, false, true] as const),
      [() => true, true, false, true] as const,
      [() => true, true, true, true] as const,
    ]) {
      let picked: ExamQuestion | undefined;
      for (const shape of ranked) {
        if (!tier(shape)) continue;
        if (version >= 21 && !conceptFallback && usedConcepts.has(mathConceptV21(shape.key))) continue;
        const q = candidate(shape);
        const delivered = version >= 21 && q ? deliveredCandidate(shape) : undefined;
        const signature = delivered ? conceptSignatureV21(delivered.prompt) : undefined;
        if (version >= 21 && q && (delivered?.difficulty !== difficulty || !shape.difficulties.has(difficulty))) continue;
        if (version >= 22 && !conceptFallback && delivered && mathTaskTagsV22(delivered.prompt).some(t => usedTags.has(t))) continue;
        if (!conceptFallback && signature && conceptTexts.some(s => conceptSimilarityV21(s, signature) >= 0.5)) continue;
        if (
          q &&
          mathFits(q) &&
          (version < 9 || q.input !== "number" || typedSoFar < typedTarget) &&
          (!refined ||
            q.input === "number" ||
            new Set(q.choices.map((c) => c.trim())).size === 4) &&
          rules.fresh(q) &&
          (repeats || rules.distinct(q)) &&
          (relaxed || (rules.allowed(q) && (inputFits(q) || (needFigure && shape.figure))))
        ) {
          picked = q;
          usedShapes.add(shape.key);
          if (version >= 21) {
            usedConcepts.add(mathConceptV21(shape.key));
            if (signature) conceptTexts.push(signature);
            if (version >= 22 && delivered) for (const t of mathTaskTagsV22(delivered.prompt)) usedTags.add(t);
          }
          if (isModel(shape)) modelsLeft--;
          break;
        }
      }
      if (picked) {
        if (capturePlan) capturePlan[slot] = mathDemandV18(picked, stage === 4).difficulty;
        rules.take(picked);
        if (needFigure && rendersDiagram(picked)) figuresLeft[domain]!--;
        chosen.push(picked);
        return;
      }
    }
  });
  return (version >= 9 ? balanceTypedV9(chosen, realSeed, moduleNumber) : chosen)
    .map((q, index) => ({ q, index: version >= 11 ? mix(realSeed, stage, index, 53) : index }))
    .sort(
      (a, b) =>
        DIFFICULTY_RANK[a.q.difficulty] - DIFFICULTY_RANK[b.q.difficulty] || a.index - b.index,
    )
    .map(({ q }, slot) => ({
      ...q,
      skill: MATH_SKILLS[mathDomain(q)],
      diagramSourceId: q.diagramSourceId ?? q.id,
      id: pickId(slot, undefined, q),
    }));
}
