import { ACT_DRAWS } from "./act-draws";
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
  table?: TrackPassage["table"];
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

// Slot selection is independent of the order in which a student opens tests.
// Walk the written pool without replacement and offset the two series by half
// a deck. Shuffle within a section so the same essay does not always open it.
const schedule = new Map<string, number[][]>();
const writtenSlots = new Map<string, number[]>();

function walk<T>(
  pool: readonly T[],
  series: ActSeries,
  salt: number,
  start: number,
  count: number,
) {
  const index = start / count;
  if (salt >= 300) {
    // A continuous queue keeps the 12-test guarantee even when a series
    // starts partway through a group. Stagger the four Reading categories.
    const offset = series === 1 ? 0 : salt === 300 ? 32 : 3 + 2 * (salt - 400);
    const cacheKey = [salt, pool.length, count].join(":");
    let slots = writtenSlots.get(cacheKey);
    if (!slots) {
      const random = actRandom(seedOf(salt, 29));
      const queue = random.shuffle(pool.map((_, i) => i));
      slots = [];
      const options = pool.length - 12 * count + 1;
      if (options < 1) throw Error("ACT passage supply below 12 forms");
      for (let i = 0; i < ACT_FORMS_PER_SERIES * count + pool.length; i++) {
        const at = random.int(0, options - 1);
        const item = queue.splice(at, 1)[0]!;
        slots.push(item);
        queue.push(item);
      }
      writtenSlots.set(cacheKey, slots);
    }
    const draw = slots.slice(offset + start, offset + start + count).map((i) => pool[i]!);
    return actRandom(seedOf(series, salt, index)).shuffle(draw);
  }
  // Exclude recent sections for as long as each generator pool permits.
  // Refill from least recently used families, mixing the spare slots on every
  // turn instead of repeating a fixed pair of Math sections forever.
  const key = [series, salt, pool.length, count].join("-");
  let rows = schedule.get(key);
  if (!rows) {
    rows = [];
    schedule.set(key, rows);
  }
  const gap = Math.max(0, Math.floor(pool.length / count) - 1);
  while (rows.length <= index) {
    const random = actRandom(seedOf(series, salt, rows.length, 31));
    const recent = new Set(rows.slice(Math.max(0, rows.length - gap)).flat());
    const available = random.shuffle(pool.map((_, i) => i).filter((i) => !recent.has(i)));
    const previous = new Set(rows.slice(Math.max(0, rows.length - gap - 1)).flat());
    // Give long-absent families priority, while retaining some random choices.
    const overdue = available.filter((i) => !previous.has(i));
    const priority = new Set(overdue.slice(0, Math.ceil(overdue.length / 2)));
    rows.push(
      random.shuffle([...priority, ...available.filter((i) => !priority.has(i))].slice(0, count)),
    );
  }
  return rows[index]!.map((i) => pool[i]!);
}

export function mathSection(series: ActSeries, form: number, draw = 0): TrackQuestion[] {
  // A real section runs from easy to hard: 15 easy, 18 medium, 12 hard.
  const plan: [ActLevel, number][] = [
    [1, 15],
    [2, 18],
    [3, 12],
  ];
  return plan.flatMap(([level, count]) => {
    const families = ACT_MATH_FAMILIES.filter((f) => f.level === level);
    // Keep ACT-specific content in each difficulty band as the general pool grows.
    const focus = families.filter((f) =>
      /^(?:b-log-|c-(?:matrix|complex|permutation|combination|law-of|vector-|unit-circle|trig-quadrant|arrangements)|d-(?:matrix|complex|factorial|vector|coterminal|set$|i-power))/.test(
        f.id,
      ),
    );
    const rest = families.filter((f) => !focus.includes(f));
    // SAT-style shared families fill at most a third of each band, so the section keeps an ACT feel.
    const native = rest.filter((f) => !f.id.startsWith("shared-"));
    const shared = rest.filter((f) => f.id.startsWith("shared-"));
    const extra = shared.length ? Math.floor(count / 3) : 0;
    const core = count - 1 - extra;
    const chosen = actRandom(seedOf(series, form, level, 32)).shuffle([
      ...walk(native, series, 100 + level, (form - 1) * core, core),
      ...(extra ? walk(shared, series, 120 + level, (form - 1) * extra, extra) : []),
      ...walk(focus, series, 110 + level, form - 1, 1),
    ]);
    return chosen.map((family, k) => {
      const r = actRandom(seedOf(series, form, level, k, 7, draw));
      for (let tries = 0; ; tries++) {
        try {
          const draft = family.make(r);
          const { choices, answer } = choicesFrom(draft, r, family.id);
          return {
            id: `act${series}-f${form}-ma-${family.id}`,
            skill: family.skill,
            ...(draft.table
              ? { passage: { id: family.id, title: draft.table.caption, table: draft.table } }
              : {}),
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

export function scienceSection(series: ActSeries, form: number, draw = 0): TrackQuestion[] {
  const plan = [
    ["data", 2],
    ["research", 3],
    ["viewpoints", 1],
  ] as const;
  const gens = actRandom(seedOf(series, form, 204)).shuffle(
    plan.flatMap(([kind, count], i) =>
      walk(
        ACT_SCIENCE_GENERATORS.filter((g) => g.kind === kind),
        series,
        200 + i,
        (form - 1) * count,
        count,
      ),
    ),
  );
  // 40 questions over six passages: 7, 7, 7, 7, 6, 6.
  const sizes = [7, 7, 7, 7, 6, 6];
  return gens.flatMap((gen, k) => {
    const r = actRandom(seedOf(series, form, k, 11, draw));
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

const hashText = (text: string) =>
  [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/**
 * Written items store the key in a fixed slot, so each form reorders the choices. ACT English keeps
 * its conventions: NO CHANGE first, a DELETE or OMIT choice last, and Yes/Yes/No/No or
 * Kept/Kept/Deleted/Deleted pairs in place.
 */
function reorderChoices<Q extends { id: string; choices: string[]; answer: number; ref?: number }>(
  q: Q,
  series: ActSeries,
  form: number,
): Q {
  const paired = /^(?:Yes|No|Kept|Deleted)\b/;
  if (q.choices.filter((c) => paired.test(c)).length >= 2) return q;
  const fixed = q.choices.map(
    (c, i) => (i === 0 && c === "NO CHANGE") || /^(?:DELETE|OMIT)\b/.test(c),
  );
  const movable = q.choices.map((_, i) => i).filter((i) => !fixed[i]);
  const order = actRandom(seedOf(series, form, hashText(q.id), 53)).shuffle(movable);
  const slots = q.choices.map((_, i) => i);
  movable.forEach((slot, k) => (slots[slot] = order[k]!));
  return { ...q, choices: slots.map((i) => q.choices[i]!), answer: slots.indexOf(q.answer) };
}

function writtenSection(
  sets: readonly ActWrittenSet[],
  series: ActSeries,
  form: number,
  tag: string,
) {
  return sets.flatMap((set) =>
    set.questions.map((q) => ({
      ...reorderChoices(q, series, form),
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
      ...reorderChoices(q, series, form),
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
  const draws = ACT_DRAWS[series - 1]!;
  const built: ActForm = {
    series,
    form: n,
    name: `ACT ${series} · Test ${n}`,
    sections: {
      english: englishSection(series, n),
      math: mathSection(series, n, draws.math[n]),
      reading: readingSection(series, n),
      science: scienceSection(series, n, draws.science[n]),
    },
  };
  cache.set(key, built);
  return built;
}

export const actFormIsFree = (form: number) => form <= ACT_FREE_FORMS;
