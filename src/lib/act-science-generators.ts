import { withFigureStudies } from "./act-figures-science";
import type { ActScienceGenerator } from "./act-forms";
import { ACT_SCIENCE_A } from "./act-science-a";
import { ACT_SCIENCE_B } from "./act-science-b";
import { ACT_SCIENCE_C } from "./act-science-c";

import { ACT_STUDIES } from "./act-science-studies";
import { ACT_SCIENCE_EXTRA } from "./act-science-extra";

export const ACT_SCIENCE_GENERATORS: ActScienceGenerator[] = withFigureStudies([
  ...ACT_SCIENCE_A,
  ...ACT_SCIENCE_B,
  ...ACT_SCIENCE_C,
  ...ACT_SCIENCE_EXTRA,
  ...ACT_STUDIES,
]);
