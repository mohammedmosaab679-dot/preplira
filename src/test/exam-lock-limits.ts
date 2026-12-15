/**
 * Limits for exam-locks.test.ts. Only the site owner may approve changing a number in this file.
 * Difficulty baseline: realism v9 (bdc62e7). Variety baseline: realism v10 (3729c26), tightened with
 * the owner's approval on 2026-11-30. Each limit allows about two points of movement. To measure again, set LOCK_REPORT to a file path and run exam-locks.test.ts.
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
    test2: 2, // 0
    test4: 2, // 0
    test6: 5.7, // 3.7
    test12: 28.4, // 26.4
    exactTest6: 5.7, // 3.7, word-for-word repeats
    withinOneTest: 0, // repeats inside a single test
    distinct: 603, // 613 different questions in 12 tests
  },
  math: {
    test2: 10, // 8.0
    test4: 13.9, // 11.9
    test6: 29.8, // 27.8
    test12: 67.9, // 65.9
    exactTest6: 5.4, // 3.4
    withinOneTest: 0,
    distinct: 408, // 416 different structures in 12 tests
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
  "11": "02d2213f66ca22a8342b1beb",
  "12": "0d5a1ea500d2bbb172bc4cc2",
  "13": "19d02aef542b9a0891de82ae",
  "14": "40f44e41f35b7e1421108510",
  "15": "a0048312cf8d770b2d6b8f48",
  "16": "06dade843102c987684febe6",
  "17": "7712b51a2f173bc8243b2ab8",
  "18": "22ab4820bf3dc95324cbc26e",
  "19": "3f55f57a56f0baa44cb414c9",
  "20": "b5cfba2a213374be7cf8f358",
  "21": "93db7731edd3671a2bdbdece",
  "22": "7f02de8dbc9b35ec2f478921",
  "23": "9512240d8b72a1348cc84fa4",
  "24": "9512240d8b72a1348cc84fa4",
  "26": "aea19d25ff8a1d5cdc3aefda",
};
