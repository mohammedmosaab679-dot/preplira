import { actForm, actFormsForSeries } from "./act-forms";
import { ACT_HARD_EXTRA } from "./act-hard-extra";
import { act2Form, ACT2_FORMS } from "./act2/forms";
import { math2Form, MATH2_FORMS } from "./act-math2";
import { actTopicOf, type ActPracticeArea } from "./act-topics";
import type { TrackQuestion } from "./track-questions";

/** How many ACT 1 tests of each series are read to collect the practice questions. */
const ACT1_FORMS = 60;

/** Questions of one form, as groups that stay together (a passage or a single question). */
function formsOf(area: ActPracticeArea): TrackQuestion[][] {
  if (area === "math1" || area === "biology" || area === "chemistry")
    return Array.from({ length: ACT2_FORMS }, (_, i) => act2Form(area, i + 1).flat());
  if (area === "math2") return Array.from({ length: MATH2_FORMS }, (_, i) => math2Form(i + 1));
  return ([1, 2] as const).flatMap((series) =>
    Array.from(
      { length: Math.min(ACT1_FORMS, actFormsForSeries(series)) },
      (_, i) => actForm(series, i + 1).sections[area],
    ),
  );
}

/** The same question or passage appears in many tests; the test number is part of its id. */
const family = (id: string) => id.replace(/^act\d?-f\d+-/, "");
export { family as actQuestionKey };

const pools = new Map<ActPracticeArea, TrackQuestion[]>();

/** Every different question of one area, each passage kept together and in order. */
export function actPracticePool(area: ActPracticeArea): TrackQuestion[] {
  const hit = pools.get(area);
  if (hit) return hit;
  const seen = new Set<string>();
  const out: TrackQuestion[] = [];
  for (const form of formsOf(area)) {
    const groups = new Map<string, TrackQuestion[]>();
    for (const q of form) {
      const key = family(q.passage?.id ?? q.id);
      groups.set(key, [...(groups.get(key) ?? []), q]);
    }
    for (const [key, group] of groups) {
      const prompt = group[0]!.prompt;
      if (seen.has(key) || (!group[0]!.passage && seen.has(`p:${prompt}`))) continue;
      seen.add(key);
      if (!group[0]!.passage) seen.add(`p:${prompt}`);
      out.push(...group);
    }
  }
  // The timed tests never read these.
  out.push(...(ACT_HARD_EXTRA[area] ?? []));
  pools.set(area, out);
  return out;
}

function shuffle<T>(items: readonly T[], seed: number) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const hash = (text: string) =>
  [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

/** Questions of one topic (or all topics, for null), in a fixed mixed order by passage. */
export function actTopicQuestions(area: ActPracticeArea, topic: string | null) {
  const pool = actPracticePool(area).filter((q) => !topic || actTopicOf(area, q.skill) === topic);
  const groups = new Map<string, TrackQuestion[]>();
  for (const q of pool)
    groups.set(q.passage?.id ?? q.id, [...(groups.get(q.passage?.id ?? q.id) ?? []), q]);
  return shuffle([...groups.values()], hash(`${area}:${topic ?? "all"}`)).flat();
}

/** Set \`index\` (from 0) of exactly \`size\` questions; every question comes once before any repeats. */
export function buildActSet(items: readonly TrackQuestion[], index: number, size: number) {
  const length = Math.min(size, items.length);
  return Array.from({ length }, (_, i) => {
    const at = index * length + i;
    const q = items[at % items.length]!;
    return { ...q, id: `act-practice-q${at}-${q.id}` };
  });
}
