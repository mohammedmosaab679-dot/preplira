import type { ActWrittenSet } from "./act-forms";
import { ACT_ENGLISH_A } from "./act-english-a";
import { ACT_ENGLISH_B } from "./act-english-b";
import { ACT_ENGLISH_C } from "./act-english-c";
import { ACT_ENGLISH_D } from "./act-english-d";

import { ACT_ENGLISH_EXTRA } from "./act-english-extra";

export const ACT_ENGLISH_POOL: ActWrittenSet[] = [
  ...ACT_ENGLISH_A,
  ...ACT_ENGLISH_B,
  ...ACT_ENGLISH_C,
  ...ACT_ENGLISH_D,
  ...ACT_ENGLISH_EXTRA,
];
