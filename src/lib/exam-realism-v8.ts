import { deliveredDifficultyV22, difficultyV22 } from "./v22-difficulty";
import { designIdeaV22 } from "./v22-english-ideas";
import { V22_ENGLISH_FIRST_MODULE, V22_ENGLISH_HOMES, englishPlaceV22 } from "./v22-english-homes";
import type { Difficulty, ExamQuestion } from "./exam-bank";
import { distinctTracker, sameTestRepeat } from "./exam-distinct";
import { reviewedReadingType } from "./exam-selection";
import { practicePromptKey } from "./practice-variety";
import type { RwType } from "./realism-audit";
import { canonicalRwSkill } from "./sat-style-reading";
import { V10_DATA, V10_READING } from "./v10-reading";
import { V12_READING } from "./v12-reading";
import { retiredInV12, standardWording } from "./v12-wording";
import { V14_DATA } from "./v14-data";
import { V14_LANGUAGE } from "./v14-language";
import { V14_READING } from "./v14-reading";
import { V18_EVIDENCE } from "./v18-evidence";
import { V18_LANGUAGE } from "./v18-language";
import { V18_READING } from "./v18-reading";
import { V18_HARD_ENGLISH } from "./v18-hard-english";
import { V18_REPLACEMENTS } from "./v18-replacements";
import { V18_UNSTATED_LOGIC } from "./v18-unstated-logic";
import { V18_CLOSE_CHOICES } from "./v18-close-choices";
import { V18_SUBTLE_ENGLISH } from "./v18-subtle-english";
import { V18_INTEGRATED_ENGLISH } from "./v18-integrated-english";
import { V18_MECHANISM_ENGLISH } from "./v18-mechanism-english";
import { V18_INTERDEPENDENT_ENGLISH } from "./v18-interdependent-english";
import { V18_EXEMPLAR_ENGLISH, V18_LITERARY_SUPPLY } from "./v18-exemplar-english";
import { V18_LITERARY_SUPPLY_ADVANCED, V18_SUPPLY_ENGLISH } from "./v18-supply-english";
import { V18_SUPPLY2_ENGLISH } from "./v18-supply2-english";
import { V18_SUPPLY3_ENGLISH } from "./v18-supply3-english";
import { V18_LITERARY_SUPPLY4, V18_SUPPLY4_ENGLISH } from "./v18-supply4-english";
import { V18_LITERARY_SUPPLY5, V18_SUPPLY5_ENGLISH } from "./v18-supply5-english";
import { V18_FINAL_ENGLISH } from "./v18-final-english";
import { V18_COPIES_ENGLISH } from "./v18-copies-english";
import { V22_ENGLISH } from "./v22-english";
import { V25_ENGLISH } from "./v25-english";
import { V25_ENGLISH_HOMES, V25_ENGLISH_FIRST_MODULE } from "./v25-english-homes";
import { V26_ENGLISH } from "./v26-english";
import { V26_ENGLISH_HOMES, V26_ENGLISH_HOMES_SECOND, V26_ENGLISH_FIRST_MODULE } from "./v26-english-homes";
import { V27_ENGLISH } from "./v27-english";
import { V27_ENGLISH_HOMES, V27_ENGLISH_HOMES_SECOND, V27_ENGLISH_FIRST_MODULE } from "./v27-english-homes";
import { V8_DATA } from "./v8-data";
import { V8_GRAMMAR } from "./v8-grammar";
import { V8_LANGUAGE } from "./v8-language";
import { V8_LONG_READING } from "./v8-long-reading";
import { V8_READING } from "./v8-reading";

/**
 * Realism v8 English. Compared with v7: domain counts stay inside the published ranges, long
 * passages are mixed with short ones by design, each grammar rule and transition relationship is
 * used sparingly within a test, notes questions have real distractors, data questions require
 * interpretation, answer positions are balanced, and consecutive tests walk through the pool
 * instead of hashing into it, so content returns only after the pool has been used.
 */
const mix = (...parts: number[]) =>
  parts.reduce((h, p) => (Math.imul(h ^ p, 16777619) + 2166136261) >>> 0, 2166136261);
const hashText = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
};
const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
/** The catalog number behind a seed, so neighboring tests get neighboring positions. */
const formOf = (seed: number) => (seed % 104729 === 0 ? seed / 104729 : seed);
/** Well-mixed shuffle rank for a key: a plain hash of similar ids keeps them adjacent. */
const shuffleRank = (key: string, salt: number) => {
  let x = (hashText(key) ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
};

type Plan = [RwType, number][];
/** Craft 13–15, Information 12–14, Conventions 11–15 and Expression 8–12 across both modules. */
const MODULE_ONE: Plan[] = [
  [
    ["words", 4],
    ["structure", 2],
    ["cross-text", 1],
    ["central", 2],
    ["evidence-text", 2],
    ["evidence-data", 1],
    ["inference", 2],
    ["boundaries", 4],
    ["form", 3],
    ["transition", 3],
    ["synthesis", 3],
  ],
  [
    ["words", 5],
    ["structure", 2],
    ["cross-text", 1],
    ["central", 1],
    ["evidence-text", 1],
    ["evidence-data", 2],
    ["inference", 2],
    ["boundaries", 3],
    ["form", 4],
    ["transition", 3],
    ["synthesis", 3],
  ],
];
const MODULE_TWO: Plan[] = [
  [
    ["words", 4],
    ["structure", 2],
    ["cross-text", 1],
    ["central", 2],
    ["evidence-text", 1],
    ["evidence-data", 2],
    ["inference", 2],
    ["boundaries", 3],
    ["form", 4],
    ["transition", 3],
    ["synthesis", 3],
  ],
  [
    ["words", 4],
    ["structure", 2],
    ["cross-text", 1],
    ["central", 1],
    ["evidence-text", 2],
    ["evidence-data", 1],
    ["inference", 3],
    ["boundaries", 4],
    ["form", 4],
    ["transition", 3],
    ["synthesis", 2],
  ],
];
const planFor = (seed: number, stage: number) =>
  (stage === 0 ? MODULE_ONE : MODULE_TWO)[mix(seed, stage, 733) % 2]!;
const LENGTH_TYPES = new Set<RwType>([
  "structure",
  "cross-text",
  "central",
  "evidence-text",
  "inference",
]);
/** Types that may use a literary passage in v12. */
const LITERARY_TYPES = new Set<RwType>(["structure", "central", "inference"]);
/** Accepted model hard items (reports/v18-exemplars.md and the round 13 review). */
const V18_MODEL_ENGLISH = new Set([
  "extended-rw-long-statistical-museum",
  "reviewed-rw-focus-unseen-birdsong",
  "extended-rw-long-copies",
  "extended-rw-reef",
  "v18-exemplar-evidence-text-0",
  "v18-exemplar-evidence-text-2",
  "v18-exemplar-inference-4",
  "v18-exemplar-cross-text-7",
  "v18-exemplar-cross-text-8",
  "v18-supply-inference-2",
  "v18-supply-central-4",
  "v18-supply-evidence-text-6",
  "v18-supply-evidence-text-7",
  "v18-supply-cross-text-9",
  "v18-supply2-inference-0",
  "v18-supply2-cross-text-7",
  "v18-supply3-inference-1",
  "v18-supply3-inference-2",
  "v18-supply3-cross-text-7",
  "v18-supply3-central-11",
  "v18-supply4-inference-4",
  "v18-supply4-inference-5",
  "v18-supply4-cross-text-7",
  "v18-supply4-central-9",
  "v18-supply5-central-7",
  "v18-final-structure-0",
  "v18-final-structure-2",
  "v18-final-structure-3",
  "v18-copies-structure-0",
  "v18-copies-structure-1",
  "v18-copies-structure-2",
  "v18-copies-structure-4",
  "v18-copies-structure-5",
  "v18-copies-structure-6",
  "v18-copies-structure-7",
  "v18-copies-structure-8",
  "v18-copies-structure-13",
  "v18-copies-structure-18",
  "v18-copies-structure-19",]);
const V18_MODEL_ENGLISH_SLOTS = 3;
/**
 * A model item may return once this many tests have passed since its last use, so it never repeats
 * within twelve consecutive tests. The key matches RECENT_NOW in exam-realism-v2.ts, where the
 * recent-use map records the current test's own position.
 */
const V18_MODEL_ENGLISH_GAP = 12;
const RECENT_NOW = "\u0000now";
const LONG_WORDS = 95;
const MEDIUM_WORDS = 55;
const MODULE_ONE_ADVANCED = 12;
const EASY_PATH_ADVANCED = 3;

type Length = "long" | "medium" | "any";
type Slot = { type: RwType; wanted: Difficulty; length?: Length };
type Path = "first" | "hard" | "easy";
/**
 * What each position asks for. Three of every four reading passages in the hard module and one
 * of every three elsewhere are long; the rest stay shorter, as on the real test.
 */
function slotsFor(plan: Plan, path: Path, lengthStart: number): Slot[] {
  let reading = lengthStart;
  return plan
    .flatMap(([type, count]) => Array<RwType>(count).fill(type))
    .map((type, slot) => {
      const measured = LENGTH_TYPES.has(type);
      if (path === "hard") {
        const length: Length | undefined = measured
          ? reading++ % 4 === 3
            ? "medium"
            : "long"
          : undefined;
        return {
          type,
          wanted: slot % 9 === 7 && !measured ? "standard" : "advanced",
          ...(length ? { length } : {}),
        };
      }
      const long = measured && path === "first" && reading++ % 3 === 0;
      const wanted: Difficulty = long
        ? "advanced"
        : path === "easy"
          ? slot % 3 === 0
            ? "foundation"
            : "standard"
          : (["standard", "advanced", "standard", "foundation", "standard", "advanced"] as const)[
              slot % 6
            ]!;
      return { type, wanted, ...(measured ? { length: long ? "long" : "any" } : {}) } as Slot;
    });
}
const bucket = (s: Slot) => `${s.type}|${s.wanted}|${s.length ?? ""}`;
const tally = (slots: Slot[]) => {
  const counts = new Map<string, number>();
  for (const s of slots) counts.set(bucket(s), (counts.get(bucket(s)) ?? 0) + 1);
  return counts;
};
const demandCache = new Map<Path, Map<string, number>>();
/** The most of each kind of question that any plan for this module asks for. */
function demand(path: Path) {
  const known = demandCache.get(path);
  if (known) return known;
  const most = new Map<string, number>();
  for (const plan of path === "first" ? MODULE_ONE : MODULE_TWO)
    for (let start = 0; start < 12; start++)
      for (const [key, count] of tally(slotsFor(plan, path, start)))
        most.set(key, Math.max(most.get(key) ?? 0, count));
  demandCache.set(path, most);
  return most;
}

// ---------- What a grammar or transition question really tests ----------
const CONCEPTS: [string, RegExp][] = [
  ["list-semicolons", /semicolons? .*(list|items)|items .*semicolon/i],
  ["paired-dashes", /dash/i],
  ["colon", /colon (introduces|correctly|is|before|after|signals)|(^|\W)a colon/i],
  ["semicolon", /semicolon|two independent clauses|comma splice|separate sentences|period/i],
  ["introductory-clause", /introductory|dependent clause/i],
  ["no-punctuation", /no punctuation|no comma|essential name|restrictive|needs no/i],
  ["nonessential", /pair of commas|nonessential|parenthetical|appositive|set off|sets off/i],
  ["series", /series|list/i],
  ["modifier", /modif/i],
  ["comparison", /compar/i],
  ["parallel", /parallel/i],
  ["possessive", /possess|apostrophe/i],
  ["pronoun", /pronoun|antecedent/i],
  ["inversion", /inver/i],
  ["tense", /tense|past perfect|conditional|already|time /i],
  ["agreement", /singular|plural|agree|subject/i],
  ["verb-form", /participle|finite|infinitive|complete sentence/i],
];
const RELATIONS: [string, RegExp][] = [
  [
    "contrast",
    /however|yet|still|nevertheless|nonetheless|even so|all the same|contrast|conversely|regardless|that said|though/i,
  ],
  ["replacement", /instead|rather|alternatively|then again/i],
  ["result", /therefore|thus|hence|result|consequently|accordingly|for this reason|consequence/i],
  ["example", /for example|for instance|for one thing|in particular|specifically/i],
  [
    "addition",
    /addition|moreover|furthermore|besides|also|likewise|similarly|in the same way|what.s more/i,
  ],
  [
    "time",
    /next|then|afterward|later|meanwhile|today|previously|until|finally|eventually|now|first|in the end/i,
  ],
  ["restatement", /in other words|in short|in effect|that is|in fact|indeed|in sum/i],
];
const answerText = (q: ExamQuestion) => q.choices[Number(q.answer)]!.toLowerCase().trim();
export function testedConcept(q: ExamQuestion, type = reviewedReadingType(q)): string | undefined {
  if (type === "form" || type === "boundaries")
    return `${type}:${CONCEPTS.find(([, test]) => test.test(q.explanation))?.[0] ?? "other"}`;
  if (type === "transition")
    return `transition:${RELATIONS.find(([, test]) => test.test(answerText(q)))?.[0] ?? answerText(q)}`;
  return undefined;
}
/** The word or transition a student chooses; the same one should not be right twice in a test. */
export const repeatedAnswer = (q: ExamQuestion, type: RwType) =>
  type === "transition" || type === "words" ? `${type}:${answerText(q)}` : undefined;

// ---------- Pool ----------
const THROWAWAY =
  /superior in every possible respect|Neither project recorded|identical methods and obtained identical|no one has ever|proves? that every/i;
/** Old notes tables whose distractors ignore the goal, and sentence-length notes. */
const WEAK_NOTES = /^rw-(study-notes|notes|q)-/;
const keep = (q: ExamQuestion, type: RwType) =>
  type === "evidence-data"
    ? false // v8 data questions come only from V8_DATA.
    : !(
        type === "synthesis" &&
        (WEAK_NOTES.test(q.id) || q.choices.some((c) => THROWAWAY.test(c)))
      );

/** Items that share one template, whatever names or nouns fill it. */
function template(q: ExamQuestion) {
  const style = /^sat-style-rw-([a-z-]+-\d+)-/.exec(q.id)?.[1];
  if (style) return `style-${style}`;
  if (/^The head of the subject is the singular noun/.test(q.explanation)) return "agreement-head";
  if (/ends at “interpret\.”/.test(q.explanation)) return "although-interpret";
  return undefined;
}
type Group = { key: string; items: ExamQuestion[]; words: number; tier: Difficulty };
const groupCache = new Map<number, Map<RwType, Group[]>>();
function grouped(base: Map<RwType, ExamQuestion[]>, pool: 8 | 10 | 12 | 14 | 18 | 22 | 25 | 26 | 27) {
  const v10 = pool >= 10;
  const v12 = pool >= 12;
  const known = groupCache.get(pool);
  if (known) return known;
  const result = new Map<RwType, Group[]>();
  const seen = new Set<string>();
  const add = (source: ExamQuestion, type: RwType) => {
    if (v12 && retiredInV12(source, type)) return;
    const reviewed = pool >= 22 ? difficultyV22(source) : source;
    const original = v12 ? standardWording(reviewed, type) : reviewed;
    // These short pairs have one clearly supported choice, so they are medium practice.
    const q =
      type === "cross-text" &&
      original.id.startsWith("sat-style-") &&
      original.difficulty === "advanced"
        ? { ...original, difficulty: "standard" as const }
        : original;
    const key = practicePromptKey(q);
    if (seen.has(key) || !keep(q, type)) return;
    seen.add(key);
    const list = result.get(type) ?? [];
    result.set(type, list);
    const name = template(q);
    const same = list.find(
      (g) => g.tier === q.difficulty && (name ? g.key === name : sameTestRepeat(g.items[0]!, q)),
    );
    if (same) same.items.push(q);
    else
      list.push({
        key: name ?? q.id,
        items: [q],
        words: wordCount(q.passage),
        tier: q.difficulty,
      });
  };
  for (const q of [...V8_READING, ...V8_LONG_READING, ...V8_LANGUAGE, ...V8_GRAMMAR])
    add(q, reviewedReadingType(q));
  if (pool >= 14) for (const q of [...V14_READING, ...V14_LANGUAGE]) add(q, reviewedReadingType(q));
  if (pool >= 18)
    for (const q of [
      ...V18_READING,
      ...V18_LANGUAGE,
      ...V18_EVIDENCE.filter((e) => !e.figure),
      ...V18_REPLACEMENTS,
      ...V18_HARD_ENGLISH,
      ...V18_UNSTATED_LOGIC,
      ...V18_CLOSE_CHOICES,
      ...V18_SUBTLE_ENGLISH,
      ...V18_INTEGRATED_ENGLISH,
      ...V18_MECHANISM_ENGLISH,
      ...V18_INTERDEPENDENT_ENGLISH,
      ...V18_EXEMPLAR_ENGLISH,
      ...V18_LITERARY_SUPPLY,
      ...V18_SUPPLY_ENGLISH,
      ...V18_LITERARY_SUPPLY_ADVANCED,
      ...V18_SUPPLY2_ENGLISH,
      ...V18_SUPPLY3_ENGLISH,
      ...V18_SUPPLY4_ENGLISH,
      ...V18_LITERARY_SUPPLY4,
      ...V18_SUPPLY5_ENGLISH,
      ...V18_LITERARY_SUPPLY5,
      ...V18_FINAL_ENGLISH,
      ...V18_COPIES_ENGLISH,
      ...(pool >= 22 ? V22_ENGLISH : []),
      ...(pool >= 25 ? V25_ENGLISH : []),
      ...(pool >= 26 ? V26_ENGLISH : []),
      ...(pool >= 27 ? V27_ENGLISH.filter((q) => !q.figure) : []),
    ])
      add(q, reviewedReadingType(q));
  if (v12) for (const q of V12_READING) add(q, reviewedReadingType(q));
  if (v10) for (const q of V10_READING) add(q, reviewedReadingType(q));
  for (const q of [
    ...(v10 ? [...V8_DATA, ...V10_DATA] : V8_DATA),
    ...(pool >= 14 ? V14_DATA : []),
    ...(pool >= 18 ? V18_EVIDENCE.filter((e) => e.figure) : []),
    ...(pool >= 27 ? V27_ENGLISH.filter((q) => q.figure) : []),
  ]) {
    const list = result.get("evidence-data") ?? [];
    result.set("evidence-data", list);
    list.push({ key: q.id, items: [q], words: wordCount(q.passage), tier: q.difficulty });
  }
  for (const [type, questions] of base) for (const q of questions) add(q, type);
  groupCache.set(pool, result);
  return result;
}

/** Places the correct choice at `position`, keeping the other choices in order. */
function moveAnswer(q: ExamQuestion, position: number): ExamQuestion {
  if (q.input !== "choice" || q.choiceFigures || q.choices.length !== 4) return q;
  const correct = q.choices[Number(q.answer)]!;
  const choices = q.choices.filter((_, i) => i !== Number(q.answer));
  choices.splice(position, 0, correct);
  return { ...q, choices, answer: String(position) };
}
/** A balanced, seeded sequence of answer positions for one module. */
function answerPositions(seed: number, stage: number, size: number) {
  const list = Array.from({ length: size }, (_, i) => (i + mix(seed, stage, 59)) % 4);
  return list
    .map((position, i) => ({ position, rank: shuffleRank(`${i}`, mix(seed, stage, 61)) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ position }) => position);
}

export function readingModuleV8(
  base: Map<RwType, ExamQuestion[]>,
  previous: ExamQuestion[],
  seed: number,
  stage: number,
  hard: boolean,
  /** v10: how recently each question was used in earlier tests (higher is more recent). */
  recent?: ReadonlyMap<string, number>,
  version = 8,
): ExamQuestion[] {
  const v10 = recent !== undefined;
  const age = (g: Group) =>
    recent ? g.items.reduce((most, q) => Math.max(most, recent.get(q.id) ?? 0), 0) : 0;
  const v12 = version >= 12;
  const pool = grouped(base, version >= 27 ? 27 : version >= 26 ? 26 : version >= 25 ? 25 : version >= 22 ? 22 : version >= 18 ? 18 : version >= 14 ? 14 : v12 ? 12 : v10 ? 10 : 8);
  // v12: a few passages per test are literary prose or poetry.
  let literaryLeft = v12 ? (stage === 0 ? 2 : 1) : 0;
  // The literary pool lasts about fifteen tests; only later tests in a group may reuse it.
  const reuseLiterary = (((formOf(seed) - 1) % 24) + 24) % 24 >= 15;
  // v18 adds original literary passages of its own; older pools never contain them.
  // v22 literary ids exist only in the v22 pool, so older versions select exactly as before.
  const isLiterary = (g: Group) => /^v(1[28]|22|25|26)-(hard-)?literary-/.test(g.key);
  // v18: hard Module 2 reaches first for the questions the difficulty review accepted as model
  // hard items, on its first few hard slots; unused questions still come before seen ones.
  let modelsLeft = version >= 18 && stage === 1 && hard ? V18_MODEL_ENGLISH_SLOTS : 0;
  const isModel = (g: Group) => g.items.some((q) => V18_MODEL_ENGLISH.has(q.id));
  const now = recent?.get(RECENT_NOW) ?? 0;
  const reusableModel = (g: Group) =>
    version >= 18 && isModel(g) && age(g) > 0 && now - age(g) >= V18_MODEL_ENGLISH_GAP;
  const form = formOf(seed);
  const tracker = distinctTracker(previous);
  const second = stage === 1;
  const easy = second && !hard;
  const strict = second && hard;
  let advancedLeft = easy ? EASY_PATH_ADVANCED : second ? Infinity : MODULE_ONE_ADVANCED;
  const typeOf = new Map(previous.map((q) => [q.id, reviewedReadingType(q)]));
  const earlier = previous.filter((q) => q.section === "rw");
  const usedAnswers = new Set(
    earlier.map((q) => repeatedAnswer(q, typeOf.get(q.id)!)).filter(Boolean),
  );
  const testConcepts = new Map<string, number>();
  for (const q of earlier) {
    const concept = testedConcept(q, typeOf.get(q.id));
    if (concept) testConcepts.set(concept, (testConcepts.get(concept) ?? 0) + 1);
  }
  // v22: each study-design idea (who chose the treatment, groups that already differed) once a test.
  const ideaOf = (q: ExamQuestion) => (version >= 22 ? designIdeaV22(q) : undefined);
  const testIdeas = new Set(earlier.map(ideaOf).filter(Boolean));
  // v22: an item from the last eleven tests waits while a fresher one of the same kind fits.
  const rested = (g: Group) => !(age(g) > 0 && now - age(g) < 12);
  // v22 round 7: homed rows are tried first at their cycle home (v22-english-homes.ts).
  const place = englishPlaceV22(formOf(seed));
  const atHome = (g: Group) =>
    g.items.some(
      (q) =>
        (V22_ENGLISH_HOMES.get(q.id) === place ||
          (version >= 25 && V25_ENGLISH_HOMES.get(q.id) === place) ||
          (version >= 26 &&
            (V26_ENGLISH_HOMES.get(q.id) === place || V26_ENGLISH_HOMES_SECOND.get(q.id) === place)) ||
          (version >= 27 &&
            (V27_ENGLISH_HOMES.get(q.id) === place || V27_ENGLISH_HOMES_SECOND.get(q.id) === place))) &&
        (V22_ENGLISH_FIRST_MODULE.has(q.id) ||
          V25_ENGLISH_FIRST_MODULE.has(q.id) ||
          V26_ENGLISH_FIRST_MODULE.has(q.id) ||
          V27_ENGLISH_FIRST_MODULE.has(q.id)) === (stage === 0),
    );
  // These first looks never take an item that delivery relabels below what the slot asks for.
  const delivers = (g: Group, wanted: Difficulty) =>
    g.items.every(
      (q) =>
        // Freeze Claude's round-7 selection check at the pre-review tiers.
        deliveredDifficultyV22({ ...q, id: `realism-v22-${stage}-0-pick-${q.id}` }, stage, hard, false)
          .difficulty === wanted,
    );
  const moduleConcepts = new Map<string, number>();
  const usedGroups = new Set<string>();
  const usedInModule = new Map<string, number>();
  const positions = answerPositions(seed, stage, 27);
  const path: Path = strict ? "hard" : easy ? "easy" : "first";

  return slotsFor(planFor(seed, stage), path, mix(seed, stage, 89) % 12).map(
    ({ type, wanted, length }, slot) => {
      const key = bucket({ type, wanted, ...(length ? { length } : {}) });
      const nth = usedInModule.get(key) ?? 0;
      usedInModule.set(key, nth + 1);
      const measured = length !== undefined;
      const all = pool.get(type) ?? [];
      const firstDemand = demand("first").get(key) ?? 0;
      // A kind used in both modules walks once per test: Module 1 first, then Module 2.
      const turn =
        form * (firstDemand + (demand(second ? path : "hard").get(key) ?? 0)) +
        (second ? firstDemand : 0) +
        nth;

      const concept = (q: ExamQuestion) => testedConcept(q, type);
      const open = (q: ExamQuestion, level: number) => {
        if (q.difficulty === "advanced" && advancedLeft <= 0) return false;
        if (!tracker.accepts(q)) return false;
        if (level >= 4) return true;
        const idea = level < 3 ? ideaOf(q) : undefined;
        if (idea && testIdeas.has(idea)) return false;
        const answer = repeatedAnswer(q, type);
        if (answer && usedAnswers.has(answer)) return false;
        const c = concept(q);
        if (!c) return true;
        const inModule = moduleConcepts.get(c) ?? 0;
        const inTest = testConcepts.get(c) ?? 0;
        return level < 2 ? inModule < 1 && inTest < 2 : level < 3 ? inModule < 1 : inModule < 2;
      };
      const tiers: Difficulty[] =
        wanted === "advanced"
          ? ["advanced", "standard", "foundation"]
          : wanted === "standard"
            ? strict
              ? ["standard", "advanced", "foundation"]
              : ["standard", "foundation", "advanced"]
            : ["foundation", "standard", "advanced"];
      const fits = (g: Group) =>
        length === "long"
          ? g.words >= LONG_WORDS
          : length === "medium"
            ? g.words >= MEDIUM_WORDS && g.words < LONG_WORDS
            : g.words < LONG_WORDS;
      const search = (
        tier: Difficulty,
        exact: boolean,
        level: number,
        unused = false,
        only?: (g: Group) => boolean,
        restedOnly: boolean | "home" = false,
      ) => {
        const list = all.filter(
          (g) =>
            g.tier === tier &&
            (!exact || fits(g)) &&
            // Literary passages are kept for their own places so that every test has some.
            (only ? only(g) : !v12 || level >= 4 || !isLiterary(g)),
        );
        if (!list.length) return undefined;
        const epoch = Math.floor(turn / list.length);
        const ordered = [...list].sort((a, b) => shuffleRank(a.key, 7) - shuffleRank(b.key, 7));
        const start = (turn + epoch) % ordered.length;
        let walk = ordered.map((_, i) => ordered[(start + i) % ordered.length]!);
        if (v10)
          walk = unused
            ? walk.filter((g) => age(g) === 0 || (only === isModel && reusableModel(g)))
            : walk
                .map((g, i) => ({ g, i, age: age(g) }))
                .sort((a, b) => a.age - b.age || a.i - b.i)
                .map(({ g }) => g);
        // v26: a homed long row comes back six tests later at its second place, so it needs only five tests' rest.
        if (restedOnly) walk = walk.filter(restedOnly === "home" ? (g) => !(age(g) > 0 && now - age(g) < 5) : rested);
        for (let i = 0; i < walk.length; i++) {
          const group = walk[i]!;
          if (usedGroups.has(group.key)) continue;
          const q = group.items[(epoch + i) % group.items.length]!;
          if (open(q, level)) return { group, q };
        }
        return undefined;
      };
      let found: { group: Group; q: ExamQuestion } | undefined;
      // A homed row may also fill a medium reading slot, which lengthens that passage.
      const homes = version >= 22 && (strict || stage === 0);
      for (let step = 0; homes && step < 4 && !found; step++)
        found = search(
          wanted,
          measured && step < 2,
          step % 2,
          false,
          (g) => atHome(g) && (stage === 0 || delivers(g, wanted)),
          version >= 26 ? "home" : true,
        );
      // Hard Module 2 Words in Context reaches first for a rested passage of 60 or more words.
      const fuller = (g: Group) => g.words >= 60 && !isLiterary(g) && delivers(g, wanted);
      const wordsFirst = version >= 22 && strict && type === "words";
      for (let level = 0; wordsFirst && level <= 1 && !found; level++)
        found = search(wanted, false, level, false, fuller, true);
      if (literaryLeft > 0 && LITERARY_TYPES.has(type))
        for (let level = 0; level <= 1 && !found; level++)
          found =
            search(wanted, measured, level, true, isLiterary) ??
            (reuseLiterary
              ? search(wanted, measured, level, false, isLiterary, version >= 22)
              : undefined);
      if (modelsLeft > 0 && wanted === "advanced")
        for (let level = 0; level <= 1 && !found; level++)
          found = search(wanted, measured, level, true, isModel);
      // v10: anything unused of the requested kind comes before anything already seen.
      for (let level = 0; v10 && level <= 2 && !found; level++)
        found = search(wanted, measured, level, true);
      for (let level = 0; version >= 22 && level <= 2 && !found; level++)
        found = search(wanted, measured, level, false, undefined, true);
      for (let level = 0; level <= 4 && !found; level++)
        for (const tier of level < 3 ? tiers.slice(0, 1) : tiers) {
          if (measured && level < 3) found = search(tier, true, level);
          found ??= measured && level === 0 ? undefined : search(tier, false, level);
          if (found) break;
        }
      if (!found) {
        const fallback = all.find((g) => tracker.accepts(g.items[0]!)) ?? all[0]!;
        found = { group: fallback, q: fallback.items[0]! };
      }
      const { group, q } = found;
      usedGroups.add(group.key);
      if (isLiterary(group)) literaryLeft--;
      if (modelsLeft > 0 && isModel(group)) modelsLeft--;
      tracker.add(q);
      if (q.difficulty === "advanced") advancedLeft--;
      const answer = repeatedAnswer(q, type);
      if (answer) usedAnswers.add(answer);
      const c = concept(q);
      if (c) {
        moduleConcepts.set(c, (moduleConcepts.get(c) ?? 0) + 1);
        testConcepts.set(c, (testConcepts.get(c) ?? 0) + 1);
      }
      const idea = ideaOf(q);
      if (idea) testIdeas.add(idea);
      return {
        ...moveAnswer(q, positions[slot]!),
        skill: canonicalRwSkill(type),
        id: `realism-v${v10 ? Math.min(version, 22) : 8}-${stage}-${slot}-pick-${q.id}`,
      };
    },
  );
}

// ---------- Math ----------
const MATH_SHARE: Record<"first" | "hard" | "easy", Record<Difficulty, number>> = {
  first: { foundation: 0.12, standard: 0.63, advanced: 0.25 },
  hard: { foundation: 0, standard: 0.2, advanced: 0.8 },
  easy: { foundation: 0.34, standard: 0.66, advanced: 0 },
};
/**
 * Ranks shapes for one slot by walking a fixed shuffled order. Each difficulty (and the figures)
 * has its own walk that moves past exactly what one test uses, so consecutive tests share shapes
 * only after the whole list has been used.
 */
export function mathRanks(
  keys: string[],
  seed: number,
  moduleNumber: 1 | 2,
  firstUse: number,
  secondUse: number,
) {
  const order = [...new Set(keys)].sort((a, b) => shuffleRank(a, 11) - shuffleRank(b, 11));
  const turn = formOf(seed) * (firstUse + secondUse) + (moduleNumber === 2 ? firstUse : 0);
  const start = order.length ? (turn + Math.floor(turn / order.length)) % order.length : 0;
  return new Map(
    order.map((key, index) => [key, (index - start + order.length) % order.length] as const),
  );
}
/** How many questions of this difficulty the two modules take from a domain. */
export const mathUse = (
  path: "first" | "hard" | "easy",
  difficulty: Difficulty,
  perModule: number,
) => Math.ceil(MATH_SHARE[path][difficulty] * perModule * 1.25);

const minus = (text: string) =>
  text
    .replace(/(^|[\s(=,+×·/])-(?=[\d.]|[a-z](?![a-z]))/g, "$1−")
    .replace(/([\d)a-z²³]) - (?=[\d(a-z√])/g, "$1 − ")
    .replace(/(^|[^\w.)])1(?=[xyt](?![a-z0-9])|\([a-z] )/g, "$1");
/** Typographic minus signs, no "1x", and no temperature chart whose axis values are unrealistic. */
export function mathPolish(q: ExamQuestion): ExamQuestion | undefined {
  if (q.figure?.kind === "scatter" && /Daily high/.test(q.figure.xLabel)) return undefined;
  const choices = q.choices.map(minus);
  return {
    ...q,
    prompt: minus(q.prompt),
    passage: minus(q.passage),
    explanation: minus(q.explanation),
    choices: new Set(choices).size === q.choices.length ? choices : q.choices,
  };
}
