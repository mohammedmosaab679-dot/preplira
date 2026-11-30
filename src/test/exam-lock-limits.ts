/**
 * Limits for exam-locks.test.ts. Only the site owner may approve changing a number in this file.
 * Baseline: realism v9 (commit bdc62e7), measured 2026-11-30. Each limit allows about two points
 * of movement. To measure again, set LOCK_REPORT to a file path and run exam-locks.test.ts.
 */

/** Lowest and highest allowed values. The measured v9 value is in the comment. */
export const DIFFICULTY_LOCK = {
  englishModule1Advanced: [36, 45], // 38.5%
  englishModule2Advanced: [90, 96], // 92.6%
  mathModule1Advanced: [22, 32], // 24.0%
  mathModule2Advanced: [80, 88], // 81.8%
  englishModule1PassageWords: [50, 62], // 51.9
  englishModule2PassageWords: [67, 85], // 68.9
  englishModule2ChoiceWords: [10, 14], // 10.5
  englishModule2LongPassages: [5.5, 9], // 6.1 passages of 95+ words
  mathModule2PromptWords: [32, 42], // 32.9
  mathModule2Steps: [2.4, 4], // 2.5
} satisfies Record<string, [number, number]>;

/**
 * Highest allowed percent of a test that a student has already seen when taking tests in order,
 * counting renamed or renumbered copies. Tighten these as variety improves; never loosen them.
 */
export const VARIETY_LOCK = {
  english: {
    test2: 9.5, // 7.4
    test4: 16, // 13.9
    test6: 21.5, // 19.4
    test12: 65.5, // 63.4
    exactTest6: 21, // 19.0, word-for-word repeats
    withinOneTest: 0, // repeats inside a single test
    distinct: 450, // 461 different questions in 12 tests
  },
  math: {
    test2: 15.5, // 13.6
    test4: 28.5, // 26.7
    test6: 54.5, // 52.3
    test12: 83.5, // 81.3
    exactTest6: 13, // 10.8
    withinOneTest: 0,
    distinct: 282, // 290 different structures in 12 tests
  },
};

/**
 * Fingerprints of sittings on released versions. Students may still be taking or grading them, so
 * these never change. When a new version is released, add its line and leave the others alone.
 */
export const FROZEN_VERSIONS: Record<string, string> = {
  "1": "5a911950278bc0b1b6b3bdb8",
  "2": "f00192a760f0b790eceaa791",
  "3": "1cf549b098d0d0da266ab61e",
  "4": "61728bde946ae18ca27f7ac2",
  "5": "708065f71d70464da35f2d36",
  "6": "76246dd556f6cb37333f05d1",
  "7": "f1792f9a349ba3892091ecd2",
  "8": "2f08dedb4f6146c57b1c1fda",
  "9": "f878488d9ec8c3cd12e2827c",
  "10": "3ee17a04ae9ecdecccd4417f",
};
