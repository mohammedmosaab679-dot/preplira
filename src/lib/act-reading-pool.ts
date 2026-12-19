import type { ActWrittenSet } from "./act-forms";
import { ACT_READING_LITERARY } from "./act-reading-literary";
import { ACT_READING_SOCIAL } from "./act-reading-social";
import { ACT_READING_HUMANITIES } from "./act-reading-humanities";
import { ACT_READING_NATURAL } from "./act-reading-natural";

export const ACT_READING_POOL: ActWrittenSet[] = [
  ...ACT_READING_LITERARY,
  ...ACT_READING_SOCIAL,
  ...ACT_READING_HUMANITIES,
  ...ACT_READING_NATURAL,
];
