import { ACT_MATH_FAMILIES } from "./act-math-families";
import type { ActLevel } from "./act-forms";
import type { ActPracticeArea } from "./act-topics";

/**
 * Easy, medium or hard for each question in the ACT question bank, compared with other questions
 * of the same subject. These labels are used by the bank only; the timed tests do not read them.
 * Codex rated every question by reading it in full (December 2026). ACT 1 Math, and the Math 2
 * questions built from it, keep the level of their template.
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
  english: `eb-seismometer 1211122212 ed-hardware-store 1121111211
    ed-bicycle-restoration 2111122111 ed-ink 1111212211 ed-bus 1121223111
    ea-winterbourne-maps 1212211121 ed-clay 2111212212 ed-pancake-breakfast 1111121211
    ea-harlan-operators 2211212211 ed-drawer 2111121212 ed-night-market 2211211211
    ea-thorne-reaper 1122121121 eb-suspension-bridge 1212122311 eb-hurricane-hunters 3321112211
    eb-weather-station 1212111111 ed-stairs 2211222122 ed-atlas 1112112222
    eb-mars-rover 1221112121 ed-barbershop 2211221121 ec-haverford-marsh 1121232112
    eb-tide-gauge 2121212221 ec-kellan-fiddlers 1221211112 ed-night 1111222112
    ec-verano-dance 1211111112 ed-glove 2122211122 ea-sparrowhawk 2312212231
    ec-pickling-day 1112222112 ed-bench 2212212111 ec-oakhurst-kiln 3121121121
    ed-caption 1211122211
    eh-seeds 1122221222 eh-dial-tone 1222313213 eh-signs 2222221222
    eh-tide-mill 2322121221`,
  reading: `rl-radio-shop 111111221 rs-homework-debate 111122121 rh-third-day-fire 111222111
    rn-cascadia 112122212 rl-glass-harbor 111212122 rs-bells 211121122 rh-frame 111221212
    rn-dunes 211211122 rl-ferry-boy 111212121 rs-library-commons 111121111 rh-agasalho 112111121
    rn-kelp 111111112 rl-salt-ledger 211121123 rs-census-machine 111111211
    rh-varga-bridges 112121221 rn-coral 111111222 rl-piano-tuner 111111321
    rs-school-start 111111111 rh-dance-score 121122211 rn-pools 212132123
    rl-wool-auction 111211122 rs-plains-settlement 121211111 rh-weather-words 111111211
    rn-acidrain 111111212
    rl-inventory 23221222 rs-waiting 12221223 rh-splice 22322322 rn-slow-wood 22222212
    rs-diaries 22233121`,
  science: `sa-photo 1212222 fig-rust 1321121 fig-germ 1113112 fig-evap 1212221
    sc-quake-waves 111132 sc-crater-peak 111122 fig-shade 1222321 sb-ph 1122122 fig-frost 1231222
    sd-insulation 1121122 sc-lake-origin 212123 fig-dust 122311 sa-physio 1112121
    fig-flight 1122231 sb-circuit 1111222 sc-ocean-density 1111213 sa-behavior 111223
    fig-wheels 122321 fig-sound 1222232 sb-rate 1111233 fig-ink 1121222 fig-bark 1231322
    sb-friction 111122 hyp-bridge 111112 fig-cloud 1222321 fig-stars 1221212 fig-fuel 1222112
    sb-cooling 1122133 sa-pop 112112 fig-bubble 123222 fig-shore 1111222 hyp-glow 1111121
    sa-microbe 1111122 fig-beetles 1122211 fig-osmosis 123232 fig-battery 122232`,
};

/** Easy and hard questions by test; every other question of the subject is medium. */
type Marks = { easy: string; hard: string };
const BY_TEST: Partial<Record<ActPracticeArea, readonly Marks[]>> = {
  math1: [
    {
      easy: "2 5 9 21 25 26 29 33 34 40 44 45 47 48",
      hard: "15 24 35 36 38 49",
    },
    {
      easy: "4 6 9 10 11 13 14 18 20 21 22 25 29 34 37 40 45 47 50",
      hard: "8 15 24 32 35 39 42 46",
    },
    {
      easy: "11 17 21 22 25 26 28 29 34 37 40 44 45 48 50",
      hard: "8 32 35 36 38 39 41 42",
    },
    {
      easy: "2 4 11 12 16 18 25 26 44 47",
      hard: "15 32 33 36 38 39 43 49",
    },
  ],
  biology: [
    {
      easy: "1 2 3 4 5 6 7 10 11 12 17 30 36 39 40 41 42 43 44 45 46 47 48 50 51 52 53 55 59 60 65 66 68 72 73 74 75",
      hard: "9 26 28 33 38 62 67",
    },
    {
      easy: "1 2 3 4 5 6 7 8 10 11 12 13 15 17 18 21 22 24 28 29 31 33 36 37 39 42 43 44 45 47 50 52 53 54 55 56 58 59 62 64 66 67 68 69 70 72 73 74 75 76",
      hard: "38 49 61",
    },
    {
      easy: "1 2 3 4 5 6 7 10 11 12 14 15 16 17 18 22 25 26 27 32 33 39 40 43 44 46 47 50 51 52 53 54 55 56 57 59 60 61 62 65 67 68 69 70 72 74 75",
      hard: "8 20 24 37 49",
    },
    {
      easy: "2 3 4 5 7 9 10 11 16 18 20 22 23 25 27 30 32 39 40 43 44 45 46 47 48 52 54 56 58 60 61 66 67 69 70 71 72 73",
      hard: "8 29 34 36 41 76",
    },
    {
      easy: "2",
      hard: "4 13 14 15 17 19",
    },
  ],
  chemistry: [
    {
      easy: "1 2 3 6 9 11 12 13 14 16 17 19 22 23 27 30 31 32 34 36 37 42 45 46 47 48 49 50 51 52 55 56 57 61 63 75",
      hard: "4 18 20 28 54 62 65 66 67 69 70 72",
    },
    {
      easy: "1 3 5 6 9 11 13 17 22 26 27 28 30 32 33 34 35 37 40 42 43 45 46 48 49 52 53 54 55 59 64 71 73 76",
      hard: "20 25 29 44 62 65 70 75",
    },
    {
      easy: "1 2 3 4 5 6 8 9 10 11 12 14 17 18 22 23 27 29 30 32 37 39 41 48 51 52 57 59 60 72 73 76",
      hard: "15 21 28 45 47 50 62 64 66 69 70 74 75",
    },
    {
      easy: "1 2 5 6 8 9 11 14 17 22 24 25 27 31 32 34 35 36 37 38 40 42 48 49 51 52 53 54 55 56 59 60 62 64 72 74 76",
      hard: "10 28 33 45 50 67 69 75",
    },
  ],
};

const MATH2: Marks = {
  easy: `pre-table-model 1-algebra-3 pre-even-odd pre-exact-trig pre-exp-two-points 2-algebra-3
    written-0-4 3-algebra-20 3-precalculus-15 4-precalculus-22 4-algebra-5 4-algebra-10
    4-algebra-22 4-algebra-9 4-precalculus-16 4-precalculus-24 4-precalculus-15 4-algebra-21
    4-precalculus-8`,
  hard: `written-1-15 written-1-12 written-0-14 written-0-17 pre-phase-shift pre-sinusoid-features
    1-algebra-1 pre-inverse-trig written-0-8 written-1-11 written-0-3 pre-trig-concavity
    written-0-10 2-algebra-2 pre-semi-log pre-sinusoid-equation pre-hole-asymptote pre-first-time
    written-0-11 written-0-9 written-0-12 pre-limacon written-1-1 written-1-4 pre-log-equation
    written-1-6 pre-inverse-exp 3-precalculus-6 3-precalculus-7 3-precalculus-21 3-precalculus-17
    3-algebra-3 3-algebra-12 3-precalculus-12 3-algebra-7 3-precalculus-1 3-algebra-5 3-algebra-8
    3-precalculus-2 3-precalculus-14 3-algebra-22 3-precalculus-11 4-precalculus-1
    4-precalculus-21 4-algebra-2 4-algebra-4 4-precalculus-10 4-precalculus-18 4-precalculus-25
    4-algebra-8`,
};

const words = (text: string) => text.split(/\s+/).filter(Boolean);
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
