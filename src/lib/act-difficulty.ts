import { ACT_MATH_FAMILIES } from "./act-math-families";
import type { ActLevel } from "./act-forms";
import type { ActPracticeArea } from "./act-topics";

/**
 * Easy, medium or hard for each question in the ACT question bank, compared with other questions
 * of the same subject. These labels are used by the bank only; the timed tests do not read them.
 * ACT 1 Math (and the Math 2 questions built from it) keep the level of their template.
 */
export type ActDifficulty = "easy" | "medium" | "hard";

const NAMES: Record<ActLevel, ActDifficulty> = { 1: "easy", 2: "medium", 3: "hard" };
export const ACT_DIFFICULTIES: readonly ActDifficulty[] = ["easy", "medium", "hard"];
export const ACT_DIFFICULTY_LABELS: Record<ActDifficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

/** One digit per question of a passage, in order: 1 easy, 2 medium, 3 hard. */
const BY_PASSAGE: Partial<Record<ActPracticeArea, string>> = {
  english: `eb-seismometer 1222321232 ed-hardware-store 1122311222 ed-bicycle-restoration 2121212132
    ed-ink 1121122223 ed-bus 1112222113 ea-winterbourne-maps 1211221323 ed-clay 1111212223
    ed-pancake-breakfast 1122222222 ea-harlan-operators 2212312323 ed-drawer 1111222213
    ed-night-market 1222211233 ea-thorne-reaper 1223122323 eb-suspension-bridge 1212332313
    eb-hurricane-hunters 2222332232 eb-weather-station 1221322123 ed-stairs 1221122223
    ed-atlas 1112112213 eb-mars-rover 1221231133 ed-barbershop 2222221323
    ec-haverford-marsh 1223232132 eb-tide-gauge 2121132133 ec-kellan-fiddlers 1222222132
    ed-night 1121222123 ec-verano-dance 1322222132 ed-glove 1122211123
    ea-sparrowhawk 1212222323 ec-pickling-day 2122122233 ed-bench 1212212213
    ec-oakhurst-kiln 2132122233 ed-caption 1111222213`,
  reading: `rl-radio-shop 212122232 rs-homework-debate 221132232 rh-third-day-fire 222232123
    rn-cascadia 212122223 rl-glass-harbor 212313132 rs-bells 212223233 rh-frame 312332213
    rn-dunes 321132332 rl-ferry-boy 212313232 rs-library-commons 221221222
    rh-agasalho 212332233 rn-kelp 112233122 rl-salt-ledger 212231223
    rs-census-machine 121222213 rh-varga-bridges 313232323 rn-coral 111221233
    rl-piano-tuner 212222332 rs-school-start 121221212 rh-dance-score 221233333
    rn-pools 312232133 rl-wool-auction 211332233 rs-plains-settlement 221222212
    rh-weather-words 212221123 rn-acidrain 122122122`,
  science: `sa-photo 1211232 fig-rust 1322122 fig-germ 1223213 fig-evap 1323221
    sc-quake-waves 111223 sc-crater-peak 122122 fig-shade 1122232 sb-ph 1123123
    fig-frost 1132223 sd-insulation 1112222 sc-lake-origin 212223 fig-dust 122322
    sa-physio 1122232 fig-flight 1122332 sb-circuit 1121233 sc-ocean-density 1112223
    sa-behavior 112222 fig-wheels 123312 fig-sound 1122232 sb-rate 1212233 fig-ink 1222332
    fig-bark 1132332 sb-friction 111122 hyp-bridge 212113 fig-cloud 1222232
    fig-stars 2321213 fig-fuel 1122222 sb-cooling 1122133 sa-pop 121122 fig-bubble 123223
    fig-shore 1211223 hyp-glow 2121131 sa-microbe 1211222 fig-beetles 1122122
    fig-osmosis 123213 fig-battery 122222`,
};

/** Easy and hard questions by test; every other question of the subject is medium. */
type Marks = { easy: string; hard: string };
const BY_TEST: Partial<Record<ActPracticeArea, readonly Marks[]>> = {
  math1: [
    {
      easy: "2 3 5 6 7 9 10 12 13 14 15 21 25 29 31 33 39 44 45 47 48",
      hard: "24 35 41 49",
    },
    {
      easy: "3 6 10 11 12 13 14 18 20 21 22 29 44 47",
      hard: "1 17 24 28 32 39 41 42 43 46 49",
    },
    { easy: "2 3 17 21 25 31 34 40 44 48 50", hard: "8 10 19 22 24 32 36 42" },
    { easy: "3 4 9 12 16 18 26 27 45", hard: "15 17 20 35 36 37 38 41 43 46 49 50" },
  ],
  biology: [
    {
      easy: "1 2 3 4 5 6 10 11 30 34 36 42 43 44 45 46 48 50 52 53 61 66",
      hard: "7 9 18 23 26 28 33 35 38 47 64 67 71",
    },
    {
      easy: "1 2 3 6 7 8 10 11 21 26 29 31 36 44 50 52 53 54 58 64 66 68 72 73 75 76",
      hard: "16 19 20 22 23 24 32 38 40 48 59 65",
    },
    {
      easy: "1 2 4 5 6 7 11 12 14 15 16 17 18 26 32 33 34 41 43 44 50 52 53 59 67 68 74 75",
      hard: "10 13 19 23 24 28 30 31 45 47 60 64 66",
    },
    {
      easy: "2 4 5 10 16 18 20 22 23 40 43 46 48 54 56 58 60 66 67 71",
      hard: "6 8 17 24 28 29 30 34 35 37 41 50 55 57 68 76",
    },
  ],
  chemistry: [
    {
      easy: "1 3 6 9 11 12 14 16 17 19 22 23 27 30 31 32 34 36 37 45 46 51 52 56 63 68 75",
      hard: "4 13 15 20 26 38 41 48 53 54 62 64 65 67 70 72 74",
    },
    {
      easy: "1 3 6 8 11 12 13 15 16 17 21 22 26 27 30 32 33 42 43 46 52 53 54 55 66 73 76",
      hard: "4 20 23 25 29 36 44 47 56 57 61 62 65 75",
    },
    {
      easy: "1 2 3 4 5 6 9 10 11 12 14 17 18 30 32 37 39 51 59 60 76",
      hard: "13 15 21 40 46 47 48 49 50 55 62 64 66 70 74 75",
    },
    {
      easy: "1 2 5 8 9 17 22 24 27 29 32 34 35 36 37 40 53 54 55 56 64 72",
      hard: "28 33 41 44 45 50 51 57 63 67 69 70",
    },
  ],
};

const MATH2: Marks = {
  easy: `pre-horizontal-asymptote pre-remainder pre-even-odd pre-exact-trig pre-table-model
    pre-poly-avg-rate pre-end-behavior pre-log-expand written-1-0 written-1-2 written-1-18
    1-algebra-1 1-algebra-2 1-algebra-3 1-precalculus-1 1-precalculus-3 2-algebra-1
    2-precalculus-1 3-algebra-13 3-algebra-14 3-precalculus-8 3-precalculus-15 3-precalculus-24
    4-algebra-5 4-algebra-19 4-algebra-21 4-algebra-22 4-precalculus-8 4-precalculus-12
    4-precalculus-20 4-precalculus-22`,
  hard: `pre-finite-differences pre-complex-zeros pre-trig-concavity pre-semi-log
    pre-sinusoid-equation pre-hole-asymptote pre-first-time pre-limacon written-0-9 written-0-11
    written-0-12 written-1-8 written-1-11 written-1-13 3-algebra-5 3-algebra-8 3-algebra-10
    3-algebra-12 3-algebra-17 3-precalculus-1 3-precalculus-7 3-precalculus-12 3-precalculus-14
    3-precalculus-18 3-precalculus-19 3-precalculus-21 4-algebra-2 4-algebra-4 4-algebra-9
    4-algebra-13 4-algebra-14 4-algebra-15 4-algebra-17 4-algebra-20 4-algebra-23 4-algebra-24
    4-precalculus-10 4-precalculus-14 4-precalculus-18 4-precalculus-25`,
};

const words = (text: string) => text.trim().split(/\s+/);
const levels = new Map<string, ActDifficulty>();
for (const family of ACT_MATH_FAMILIES) {
  levels.set(`math:${family.id}`, NAMES[family.level]);
  levels.set(`math2:m2-${family.id}`, NAMES[family.level]);
}
for (const [area, text] of Object.entries(BY_PASSAGE)) {
  const parts = words(text);
  for (let i = 0; i < parts.length; i += 2)
    [...parts[i + 1]!].forEach((digit, k) =>
      levels.set(`${area}:${parts[i]}:${k}`, NAMES[Number(digit) as ActLevel]),
    );
}
for (const [area, tests] of Object.entries(BY_TEST))
  tests.forEach((marks, t) => {
    for (const n of words(marks.easy)) levels.set(`${area}:${n}-${t + 1}`, "easy");
    for (const n of words(marks.hard)) levels.set(`${area}:${n}-${t + 1}`, "hard");
  });
for (const id of words(MATH2.easy)) levels.set(`math2:m2-${id}`, "easy");
for (const id of words(MATH2.hard)) levels.set(`math2:m2-${id}`, "hard");

/** A question's id without its test number: "en-eb-seismometer-3" becomes "eb-seismometer-3". */
const bare = (id: string) =>
  id.replace(/^act\d-f\d+-(?:en|ma|rd|sc)-/, "").replace(/^act2-(?:math1|biology|chemistry)-/, "");

/**
 * Difficulty of a question. `position` is its place among the questions of its passage, from 0.
 * Returns null for a passage that has not been rated yet, so a test can catch it.
 */
export function actDifficulty(
  area: ActPracticeArea,
  id: string,
  position: number,
): ActDifficulty | null {
  const key = bare(id);
  if (area in BY_PASSAGE)
    return levels.get(`${area}:${key.replace(/-[^-]*$/, "")}:${position}`) ?? null;
  return levels.get(`${area}:${key}`) ?? (area === "math" ? null : "medium");
}

/** Every label that names a question, for the test that checks none is misspelled. */
export const actDifficultyKeys = () => [...levels.keys()].filter((key) => !/^math2?:/.test(key));
export const math2DifficultyIds = () => [...words(MATH2.easy), ...words(MATH2.hard)];
