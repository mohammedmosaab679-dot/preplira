import type { TrackPassage, TrackQuestion } from "./track-questions";
import type { ActTestSectionId } from "./act-content";
import { ACT_MATH_FAMILIES } from "./act-math-families";
import { ACT_SCIENCE_GENERATORS } from "./act-science-generators";
import { ACT_ENGLISH_POOL } from "./act-english-pool";
import { ACT_READING_POOL } from "./act-reading-pool";

/*
 * ACT 1 and ACT 2: 500 full-length practice forms each, built from original Preplira material.
 * The format follows the enhanced ACT: English 50 questions in 35 minutes, Math 45 in 50, Reading 36
 * in 40, Science 40 in 40, four answer choices throughout. Math and Science come from templates with
 * random values; English and Reading come from written passage sets. A form is fully determined by
 * its series and number, so a student who returns to Form 37 sees the same questions.
 */

export type ActSeries = 1 | 2;
export const ACT_FORMS_PER_SERIES = 500;
/** Forms 1 to 100 of each series are free; the rest need Pro. */
export const ACT_FREE_FORMS = 100;

export const ACT_FORM_COUNTS: Record<ActTestSectionId, number> = {
  english: 50,
  math: 45,
  reading: 36,
  science: 40,
};
export const ACT_FORM_MINUTES: Record<ActTestSectionId, number> = {
  english: 35,
  math: 50,
  reading: 40,
  science: 40,
};

/** 1 easy, 2 medium, 3 hard. */
export type ActLevel = 1 | 2 | 3;

export type ActRandom = {
  /** Whole number from min to max, both included. */
  int: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
  /** A copy in random order. */
  shuffle: <T>(items: readonly T[]) => T[];
};

/** What a Math template or a Science question returns: the key first, then three wrong answers. */
export type ActDraft = {
  prompt: string;
  answer: string;
  wrong: [string, string, string];
  explanation: string;
};

export type ActMathFamily = {
  id: string;
  skill: string;
  level: ActLevel;
  make: (r: ActRandom) => ActDraft;
};

export type ActScienceGenerator = {
  id: string;
  /** Data representation, research summaries, or conflicting viewpoints. */
  kind: "data" | "research" | "viewpoints";
  make: (r: ActRandom) => {
    passage: TrackPassage;
    questions: (ActDraft & { skill: string })[];
  };
};

/** A written passage with its questions, in order: 10 for English, 9 for Reading. */
export type ActWrittenSet = {
  id: string;
  /** Reading only: which of the four ACT passage types this is. */
  category?: "literary" | "social" | "humanities" | "natural";
  passage: TrackPassage;
  questions: Omit<TrackQuestion, "passage">[];
};

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function actRandom(seed: number): ActRandom {
  const next = mulberry(seed);
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  const shuffle = <T>(items: readonly T[]) => {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i--) {
      const j = int(0, i);
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  return { int, pick: (items) => items[int(0, items.length - 1)]!, shuffle };
}

const seedOf = (...parts: number[]) =>
  parts.reduce((h, p) => Math.imul(h ^ (p + 0x9e3779b9), 0x85ebca6b) >>> 0, 2166136261);

/** Places the key among the wrong answers; throws if two choices read the same. */
function choicesFrom(draft: ActDraft, r: ActRandom, where: string) {
  const all = [draft.answer, ...draft.wrong];
  if (new Set(all.map((c) => c.trim())).size !== 4) throw new Error(`${where}: repeated choice`);
  const order = r.shuffle([0, 1, 2, 3]);
  return { choices: order.map((i) => all[i]!), answer: order.indexOf(0) };
}

/** Each series walks a pool in its own fixed order, so neighbouring forms share nothing. */
function walk<T>(
  pool: readonly T[],
  series: ActSeries,
  salt: number,
  start: number,
  count: number,
) {
  const order = actRandom(seedOf(series, salt)).shuffle(pool.map((_, i) => i));
  return Array.from({ length: count }, (_, k) => pool[order[(start + k) % pool.length]!]!);
}

function mathSection(series: ActSeries, form: number): TrackQuestion[] {
  // A real section runs from easy to hard: 15 easy, 18 medium, 12 hard.
  const plan: [ActLevel, number][] = [
    [1, 15],
    [2, 18],
    [3, 12],
  ];
  return plan.flatMap(([level, count]) => {
    const families = ACT_MATH_FAMILIES.filter((f) => f.level === level);
    const chosen = walk(
      families,
      series,
      100 + level,
      (form - 1) * count,
      Math.min(count, families.length),
    );
    return chosen.map((family, k) => {
      const r = actRandom(seedOf(series, form, level, k, 7));
      for (let tries = 0; ; tries++) {
        try {
          const draft = family.make(r);
          const { choices, answer } = choicesFrom(draft, r, family.id);
          return {
            id: `act${series}-f${form}-ma-${family.id}`,
            skill: family.skill,
            prompt: draft.prompt,
            choices,
            answer,
            explanation: draft.explanation,
          };
        } catch (error) {
          if (tries > 20) throw error;
        }
      }
    });
  });
}

function scienceSection(series: ActSeries, form: number): TrackQuestion[] {
  const gens = walk(ACT_SCIENCE_GENERATORS, series, 200, (form - 1) * 6, 6);
  // 40 questions over six passages: 7, 7, 7, 7, 6, 6.
  const sizes = [7, 7, 7, 7, 6, 6];
  return gens.flatMap((gen, k) => {
    const r = actRandom(seedOf(series, form, k, 11));
    const { passage, questions } = gen.make(r);
    return questions.slice(0, sizes[k]).map((draft, i) => {
      const { choices, answer } = choicesFrom(draft, r, gen.id);
      return {
        id: `act${series}-f${form}-sc-${gen.id}-${i}`,
        skill: draft.skill,
        passage: { ...passage, id: `act${series}-f${form}-sc-${gen.id}` },
        prompt: draft.prompt,
        choices,
        answer,
        explanation: draft.explanation,
      };
    });
  });
}

function writtenSection(
  sets: readonly ActWrittenSet[],
  series: ActSeries,
  form: number,
  tag: string,
) {
  return sets.flatMap((set) =>
    set.questions.map((q) => ({
      ...q,
      id: `act${series}-f${form}-${tag}-${q.id}`,
      passage: set.passage,
    })),
  );
}

/** English sets number their underlines 1 to 10; on a form they run 1 to 50, as on the real test. */
function englishSection(series: ActSeries, form: number) {
  return walk(ACT_ENGLISH_POOL, series, 300, (form - 1) * 5, 5).flatMap((set, k) => {
    const shift = (n: number) => n + k * 10;
    const passage: TrackPassage = {
      ...set.passage,
      id: `act${series}-f${form}-en-${set.id}`,
      paragraphs: (set.passage.paragraphs ?? []).map((p) =>
        p.replace(/\[\[(\d+)\|/g, (_, n: string) => `[[${shift(Number(n))}|`),
      ),
    };
    return set.questions.map((q) => ({
      ...q,
      id: `act${series}-f${form}-en-${q.id}`,
      passage,
      ...(q.ref ? { ref: shift(q.ref) } : {}),
    }));
  });
}

const READING_ORDER = ["literary", "social", "humanities", "natural"] as const;
function readingSection(series: ActSeries, form: number) {
  const sets = READING_ORDER.map(
    (category, k) =>
      walk(
        ACT_READING_POOL.filter((set) => set.category === category),
        series,
        400 + k,
        form - 1,
        1,
      )[0]!,
  );
  return writtenSection(sets, series, form, "rd");
}

export type ActForm = {
  series: ActSeries;
  form: number;
  name: string;
  sections: Record<ActTestSectionId, TrackQuestion[]>;
};

const cache = new Map<string, ActForm>();

export function actForm(series: ActSeries, form: number): ActForm {
  const n = Math.min(ACT_FORMS_PER_SERIES, Math.max(1, Math.floor(form)));
  const key = `${series}-${n}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const built: ActForm = {
    series,
    form: n,
    name: `ACT ${series} · Test ${n}`,
    sections: {
      english: englishSection(series, n),
      math: mathSection(series, n),
      reading: readingSection(series, n),
      science: scienceSection(series, n),
    },
  };
  cache.set(key, built);
  return built;
}

export const actFormIsFree = (form: number) => form <= ACT_FREE_FORMS;
