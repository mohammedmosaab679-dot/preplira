import type { ActScienceGenerator } from "./act-forms";
import { ACT_SCIENCE_A } from "./act-science-a";
import { ACT_SCIENCE_B } from "./act-science-b";
import { ACT_SCIENCE_C } from "./act-science-c";

export const ACT_SCIENCE_GENERATORS: ActScienceGenerator[] = [
  ...ACT_SCIENCE_A,
  ...ACT_SCIENCE_B,
  ...ACT_SCIENCE_C,
];
