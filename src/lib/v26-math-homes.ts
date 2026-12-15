import { V25_MATH_HOMES } from "./v25-math-homes";

/** Realism v26: home places for the v26 families; v26 reads every v25 and v22 home as well. */
export const V26_MATH_HOMES: ReadonlyMap<string, { place: number; hard: boolean }> = new Map([
  ...V25_MATH_HOMES,
]);
