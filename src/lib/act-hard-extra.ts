import { ACT_HARD_BIOLOGY } from "./act-hard-biology";
import { ACT_HARD_ENGLISH } from "./act-hard-english";
import { hardQuestions } from "./act-hard-kit";
import { ACT_HARD_READING } from "./act-hard-reading";
import type { ActPracticeArea } from "./act-topics";
import type { TrackQuestion } from "./track-questions";

/** Test number in the ids of the hard biology questions, after the tests that exist. */
const BIOLOGY_TEST = 5;
const before = (id: string) => {
  const at = ACT_HARD_BIOLOGY.findIndex((set) => set.id === id);
  return ACT_HARD_BIOLOGY.slice(0, at).reduce((n, set) => n + set.rows.length, 0);
};

/** Extra questions that only the question bank and ACT Practice use. */
export const ACT_HARD_EXTRA: Partial<Record<ActPracticeArea, TrackQuestion[]>> = {
  english: hardQuestions(
    ACT_HARD_ENGLISH,
    (set, i) => `act1-f0-en-${set.id}-${i + 1}`,
    (set) => `act1-f0-en-${set.id}`,
  ),
  reading: hardQuestions(
    ACT_HARD_READING,
    (set, i) => `act1-f0-rd-${set.id}-${i}`,
    (set) => `act1-f0-rd-${set.id}`,
  ),
  biology: hardQuestions(
    ACT_HARD_BIOLOGY,
    (set, i) => `act2-biology-${before(set.id) + i + 1}-${BIOLOGY_TEST}`,
    (set) => `act2-biology-${set.id}`,
  ),
};
