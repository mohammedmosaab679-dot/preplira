import type { ExamQuestion } from "./exam-bank";
import { familyShape } from "./math-shapes";
import type { ShapeFamily } from "./sat-style-math-families";
import { EXTREME_NEW_MATH } from "./extreme-new-math";
import { V10_MATH } from "./v10-math";
import { V11_MATH } from "./v11-math";
import { V11_MATH_DATA } from "./v11-math-data";
import { V11_MATH_MORE } from "./v11-math-more";
import { V13_MATH } from "./v13-math";
import { V16_MATH } from "./v16-math";
import { V17_MATH } from "./v17-math";
import { V18_MATH } from "./v18-math";
import { V18_MATH_HARD } from "./v18-math-hard";
import { V18_MATH_ROUND13 } from "./v18-math-round13";
import { V18_MATH_ROUND14 } from "./v18-math-round14";
import { V18_MATH_ROUND8 } from "./v18-math-round8";
import { V19_MATH } from "./v19-math";
import { V22_MATH_HARD } from "./v22-math-hard";
import { V22_MATH_HARD_R5 } from "./v22-math-hard-r5";
import { V22_MATH_R7 } from "./v22-math-r7";

/**
 * Data questions in College Board's style (tables, graphs, means and spread, conditional shares)
 * that Codex judged truly 750+ (review of 2026-12-12). Several carry a "standard" label in their
 * exams, so the Extreme Module 2 builds them here, labelled advanced for this drill only; the
 * shared families are not changed.
 */
export const EXTREME_DATA_FAMILIES = [
  "v22-frequency-tables-mean-sd",
  "v11-combined-class-mean",
  "v11-regional-change",
  "v11-merged-density",
  "v11-revenue-change-table",
  "v11-unknown-bar-mean",
  "v11-budget-share-shift",
  "v11-residual-pair",
  "v13-who-lives-where",
  "v18-missing-group-conditional",
] as const;

/** New Algebra structures Codex approved as 750+ (second review of 2026-12-12). */
export const EXTREME_ALGEBRA_FAMILIES = [
  "x1-no-solution-sum",
  "x1-three-solution-absolute",
] as const;

let registry: Map<string, ShapeFamily> | undefined;
const families = () => {
  if (!registry) {
    registry = new Map();
    for (const list of [
      V10_MATH,
      V11_MATH,
      V11_MATH_DATA,
      V11_MATH_MORE,
      V13_MATH,
      V16_MATH,
      V17_MATH,
      V18_MATH,
      V18_MATH_HARD,
      V18_MATH_ROUND13,
      V18_MATH_ROUND14,
      V18_MATH_ROUND8,
      V19_MATH,
      V22_MATH_HARD,
      V22_MATH_HARD_R5,
      V22_MATH_R7,
      EXTREME_NEW_MATH,
    ])
      for (const family of list) registry.set(family.id, family);
  }
  return registry;
};

/** One data question from an approved family, or undefined if this variant cannot be built. */
export function extremeDataQuestion(familyId: string, variant: number): ExamQuestion | undefined {
  const family = families().get(familyId);
  if (!family) return undefined;
  const q = familyShape(family.id, family.domain, family.difficulty, family.make).make(
    variant,
    family.difficulty,
    false,
  );
  return q ? { ...q, difficulty: "advanced" } : undefined;
}
