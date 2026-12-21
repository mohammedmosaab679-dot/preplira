import type { TrackPassage, TrackQuestion } from "./track-questions";
import { getApSubject } from "./ap-content";

/**
 * Full AP practice exams: Section I multiple choice and Section II free response, with the
 * counts and times College Board lists for each subject (ap-content.ts). Each subject has a
 * bank of written items and seeded templates; a test number picks a deterministic selection.
 * All AP exams are free.
 */

export type ApRandom = {
  int: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
  shuffle: <T>(items: readonly T[]) => T[];
};

export function apRandom(seed: number): ApRandom {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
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

export const seedOf = (...parts: number[]) =>
  parts.reduce((h, p) => Math.imul(h ^ (p + 0x9e3779b9), 0x85ebca6b) >>> 0, 2166136261);
export const hashText = (text: string) =>
  [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** A multiple-choice template: the key first, then three wrong answers. */
export type ApMcqTemplate = {
  id: string;
  skill: string;
  make: (r: ApRandom) => {
    prompt: string;
    answer: string;
    wrong: [string, string, string];
    explanation: string;
    passage?: TrackPassage;
  };
};

/** One scored part of a free-response question. Each guideline line is worth one point. */
export type ApFrqPart = {
  label: string;
  prompt: string;
  guide: string[];
  sample: string;
};

export type ApFrq = {
  id: string;
  skill: string;
  title: string;
  /**
   * The exam part this question belongs to, spelled as in ap-content.ts ("Short answer",
   * "Document-based question", "Long essay"). Leave out when the exam has one free-response part.
   */
  part?: string;
  /** Shared stimulus: a scenario, data table, or source excerpt. */
  stimulus?: TrackPassage;
  intro?: string;
  parts: ApFrqPart[];
};

export type ApFrqTemplate = { id: string; skill: string; make: (r: ApRandom) => Omit<ApFrq, "id"> };

export type ApBank = {
  slug: string;
  mcq: (Omit<TrackQuestion, "id"> & { id: string })[];
  mcqTemplates: ApMcqTemplate[];
  frq: ApFrq[];
  frqTemplates: ApFrqTemplate[];
};

export type ApSectionPlan = { count: number; minutes: number };

/** Reads "42 questions · 1 h 40 min" from the subject's listed exam format. */
export function parsePart(detail: string): ApSectionPlan {
  const count = Number(detail.match(/(\d+)\s+(?:questions|question|essays|essay)/)?.[1] ?? 0);
  const hours = Number(detail.match(/(\d+)\s*h\b/)?.[1] ?? 0);
  const mins = Number(detail.match(/(\d+)\s*min/)?.[1] ?? 0);
  return { count, minutes: hours * 60 + mins };
}

export function apPlan(slug: string) {
  const parts = getApSubject(slug)?.exam ?? [];
  const mc = parts.find((p) => /multiple choice/i.test(p.part));
  const free = parts.filter((p) => !/multiple choice/i.test(p.part));
  const mcq = mc ? parsePart(mc.detail) : { count: 0, minutes: 0 };
  const frq = free.map((p) => ({
    part: p.part,
    ...parsePart(p.detail),
    // "6 questions (2 long, 4 short)": how many of them are long questions.
    long: Number(p.detail.match(/\((\d+)\s+long/)?.[1] ?? 0),
  }));
  // Share of the composite from Section I, as College Board weights it ("50%", "≈63%").
  const mcqWeight = Number(mc?.weight?.match(/(\d+)/)?.[1] ?? 50) / 100;
  return {
    mcq,
    mcqWeight,
    frqParts: frq,
    frq: {
      count: frq.reduce((s, p) => s + p.count, 0),
      minutes: frq.reduce((s, p) => s + p.minutes, 0),
    },
  };
}

export const AP_FORMS_PER_SUBJECT = 500;
/** A written question does not come back within this many neighbouring tests. */
export const AP_WRITTEN_GAP = 4;

function choicesFrom(
  d: { answer: string; wrong: [string, string, string] },
  r: ApRandom,
  where: string,
) {
  const all = [d.answer, ...d.wrong];
  if (new Set(all.map((c) => c.trim())).size !== 4) throw new Error(`${where}: repeated choice`);
  const order = r.shuffle([0, 1, 2, 3]);
  return { choices: order.map((i) => all[i]!), answer: order.indexOf(0) };
}

/** Takes `count` items for test `form`, walking a fixed shuffle so neighbours share little. */
function rotate<T>(pool: readonly T[], salt: number, form: number, count: number): T[] {
  return rotateWithCycle(pool, salt, form, count).map((x) => x.item);
}

/** rotate, plus which pass through the pool each pick comes from (a template's nth use). */
function rotateWithCycle<T>(pool: readonly T[], salt: number, form: number, count: number) {
  if (!pool.length || !count) return [];
  const order = apRandom(seedOf(salt, 17)).shuffle(pool.map((_, i) => i));
  const out: { item: T; cycle: number }[] = [];
  for (let k = 0; k < count; k++) {
    const at = (form - 1) * count + k;
    out.push({ item: pool[order[at % pool.length]!]!, cycle: Math.floor(at / pool.length) });
  }
  return out;
}

/**
 * Seed for a template's nth use. Each use tries a few seeds and keeps the first whose question
 * differs from that template's previous three uses, so neighbouring tests never show the same
 * numbers twice. The chain is computed once per template and cached.
 */
const seedChains = new Map<string, { seed: number; key: string }[]>();
function templateSeed(tag: string, cycle: number, keyOf: (seed: number) => string | null) {
  let chain = seedChains.get(tag);
  if (!chain) seedChains.set(tag, (chain = []));
  const base = hashText(tag);
  while (chain.length <= cycle) {
    const c = chain.length;
    const recent = chain.slice(Math.max(0, c - 3)).map((x) => x.key);
    let pick: { seed: number; key: string } | null = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      const seed = seedOf(base, c, attempt, 29);
      const key = keyOf(seed);
      if (key === null) continue;
      pick ??= { seed, key };
      if (!recent.includes(key)) {
        pick = { seed, key };
        break;
      }
    }
    chain.push(pick ?? { seed: seedOf(base, c, 0, 29), key: "" });
  }
  return chain[cycle]!.seed;
}

/**
 * Like rotate, but keeps questions that share a stimulus together and walks whole sets, so a
 * document-based set never arrives split. The last set is trimmed if it overflows the count.
 */
function rotateSets(pool: readonly TrackQuestion[], salt: number, form: number, count: number) {
  if (!pool.length || !count) return [];
  const sets: TrackQuestion[][] = [];
  const byPassage = new Map<string, TrackQuestion[]>();
  for (const q of pool) {
    const key = q.passage?.id;
    if (!key) sets.push([q]);
    else if (byPassage.has(key)) byPassage.get(key)!.push(q);
    else {
      const set = [q];
      byPassage.set(key, set);
      sets.push(set);
    }
  }
  const order = apRandom(seedOf(salt, 19)).shuffle(sets.map((_, i) => i));
  const total = pool.length;
  let at = ((form - 1) * count) % total;
  let g = 0;
  while (at >= sets[order[g]!]!.length) at -= sets[order[g++]!]!.length;
  const out: TrackQuestion[] = [];
  // Start at the set holding position `at`; begin at its first question so sets stay whole.
  for (let k = 0; out.length < count && k < sets.length; k++) {
    const set = sets[order[(g + k) % sets.length]!]!;
    out.push(...set.slice(0, count - out.length));
  }
  return out;
}

export type ApForm = {
  slug: string;
  form: number;
  mcq: TrackQuestion[];
  frq: ApFrq[];
  plan: ReturnType<typeof apPlan>;
};

/** One question from a template, with its choices shuffled. */
export function fromTemplate(t: ApMcqTemplate, seed: number, id: string): TrackQuestion {
  const r = apRandom(seed);
  for (let tries = 0; ; tries++) {
    try {
      const d = t.make(r);
      const { choices, answer } = choicesFrom(d, r, t.id);
      return {
        id,
        skill: t.skill,
        prompt: d.prompt,
        choices,
        answer,
        explanation: d.explanation,
        ...(d.passage ? { passage: d.passage } : {}),
      };
    } catch (error) {
      if (tries > 20) throw error;
    }
  }
}

export function buildApForm(bank: ApBank, form: number): ApForm {
  const plan = apPlan(bank.slug);
  const salt = hashText(bank.slug);
  // Written items never repeat inside a test; templates fill what written items cannot.
  // Written items fill at most half the section, and only as many as the pool can supply without
  // a repeat inside AP_WRITTEN_GAP neighbouring tests; seeded templates fill the rest.
  const writtenCount = bank.mcqTemplates.length
    ? Math.min(Math.round(plan.mcq.count / 2), Math.floor(bank.mcq.length / AP_WRITTEN_GAP))
    : Math.min(bank.mcq.length, plan.mcq.count);
  const written = rotateSets(bank.mcq, salt, form, writtenCount);
  const templated = bank.mcqTemplates.length
    ? rotateWithCycle(bank.mcqTemplates, salt + 1, form, plan.mcq.count - written.length)
    : [];
  const made: TrackQuestion[] = templated.map(({ item: t, cycle }, k) => {
    const seed = templateSeed(`${bank.slug}:${t.id}`, cycle, (sd) => {
      try {
        return fromTemplate(t, sd, "").prompt;
      } catch {
        return null;
      }
    });
    return fromTemplate(t, seed, `ap-${bank.slug}-f${form}-${t.id}-${k}`);
  });
  const fixed: TrackQuestion[] = written.map((q) => {
    const order = apRandom(seedOf(salt, form, hashText(q.id), 53)).shuffle([0, 1, 2, 3]);
    return {
      ...q,
      id: `ap-${bank.slug}-f${form}-${q.id}`,
      choices: order.map((i) => q.choices[i]!),
      answer: order.indexOf(q.answer),
    };
  });
  // Items sharing a stimulus stay together, as on the real exam.
  const mcq = apRandom(seedOf(salt, form, 3))
    .shuffle([...fixed, ...made])
    .sort((a, b) => (a.passage?.id ?? "~").localeCompare(b.passage?.id ?? "~"));
  const frqPool: (ApFrq | ApFrqTemplate)[] = [...bank.frq, ...bank.frqTemplates];
  const typed = frqPool.some((q) => "parts" in q && q.part);
  const picks = typed
    ? plan.frqParts.flatMap((p, i) =>
        rotateWithCycle(
          frqPool.filter((q) => "parts" in q && q.part === p.part),
          salt + 2 + i,
          form,
          p.count,
        ),
      )
    : plan.frqParts[0]?.long
      ? (() => {
          // Long questions are those worth 8 points or more, as on the real exam.
          const isLong = (q: ApFrq | ApFrqTemplate) =>
            ("parts" in q ? q : q.make(apRandom(1))).parts.reduce(
              (t, x) => t + x.guide.length,
              0,
            ) >= 8;
          const long = plan.frqParts[0]!.long;
          return [
            ...rotateWithCycle(frqPool.filter(isLong), salt + 2, form, long),
            ...rotateWithCycle(
              frqPool.filter((q) => !isLong(q)),
              salt + 3,
              form,
              plan.frq.count - long,
            ),
          ];
        })()
      : rotateWithCycle(frqPool, salt + 2, form, plan.frq.count);
  const frq = picks.map(({ item, cycle }, k) => {
    if ("parts" in item) return { ...item, id: `ap-${bank.slug}-f${form}-${item.id}` };
    const seed = templateSeed(`${bank.slug}:frq:${item.id}`, cycle, (sd) => {
      try {
        const q = item.make(apRandom(sd));
        return JSON.stringify([q.title, q.intro, q.stimulus, q.parts.map((x) => x.prompt)]);
      } catch {
        return null;
      }
    });
    const made = item.make(apRandom(seed));
    return { ...made, id: `ap-${bank.slug}-f${form}-${item.id}-${k}` };
  });
  return { slug: bank.slug, form, mcq, frq, plan };
}

export function frqPoints(frq: readonly ApFrq[]) {
  return frq.reduce((s, q) => s + q.parts.reduce((t, p) => t + p.guide.length, 0), 0);
}

/**
 * Estimated AP score from the two section shares. Cut points follow the published spread of
 * composite cuts across recent exams (about 70%, 57%, 43% and 28%); a real exam varies by year.
 */
export function apScore(mcqShare: number, frqShare: number, mcqWeight: number): 1 | 2 | 3 | 4 | 5 {
  const composite = mcqWeight * mcqShare + (1 - mcqWeight) * frqShare;
  if (composite >= 0.7) return 5;
  if (composite >= 0.57) return 4;
  if (composite >= 0.43) return 3;
  if (composite >= 0.28) return 2;
  return 1;
}

/** Pace of the real multiple-choice section; 90 seconds when a subject lists no such section. */
export function apSecondsPerQuestion(slug: string) {
  const { count, minutes } = apPlan(slug).mcq;
  return count && minutes ? (minutes * 60) / count : 90;
}

/** Time for a practice set at that pace, rounded to half a minute. */
export const apPracticeSeconds = (slug: string, questions: number) =>
  Math.max(1, Math.round((questions * apSecondsPerQuestion(slug)) / 30)) * 30;
