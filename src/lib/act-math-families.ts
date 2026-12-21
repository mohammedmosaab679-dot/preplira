import { sharedCandidates } from "./act-shared-math";
import { ACT_MATH_ALLOW } from "./act-math-allow";
import { withFigures } from "./act-figures-math";
import type { ActMathFamily } from "./act-forms";
import { ACT_MATH_A } from "./act-math-a";
import { ACT_MATH_B } from "./act-math-b";
import { ACT_MATH_C } from "./act-math-c";

import { ACT_MATH_EXTRA } from "./act-math-extra";
import { ACT_MATH_E } from "./act-math-e";
import { ACT_MATH_F } from "./act-math-f";
import { ACT_MATH_G } from "./act-math-g";

export const ACT_MATH_FAMILIES: ActMathFamily[] = withFigures([
  ...ACT_MATH_A,
  ...ACT_MATH_B,
  ...ACT_MATH_C,
  ...ACT_MATH_EXTRA,
  ...ACT_MATH_E,
  ...ACT_MATH_F,
  ...ACT_MATH_G,
  ...sharedCandidates.filter((f) => ACT_MATH_ALLOW.has(f.id)),
]);
