import type { Difficulty, ExamQuestion } from "./exam-bank";

/**
 * v22 delivery labels, applied after selection and all inherited wording/demand passes.
 * Source labels remain the frozen rotation tiers: relabeling them before selection
 * would change which questions students receive and cross the variety ownership boundary.
 * This review is an unpublished candidate until the difficulty locks can be met.
 */
type ReviewGroup = readonly [Difficulty, Difficulty, readonly string[]];
const itemReviews: readonly ReviewGroup[] = [
  // One convention, local transition, or explicit note selection; passage length adds no reasoning step.
  [
    "advanced",
    "standard",
    [
      "v22-sec-boundaries-0",
      "v22-sec-boundaries-1",
      "v22-sec-boundaries-2",
      "v22-sec-boundaries-3",
      "v22-sec-boundaries-4",
      "v22-sec-boundaries-5",
      "v22-sec-boundaries-9",
      "v22-sec-boundaries-10",
      "v22-sec-boundaries-11",
      "v22-sec-form-14",
      "v22-sec-form-15",
      "v22-sec-form-16",
      "v22-sec-form-17",
      "v22-sec-form-18",
      "v22-sec-form-19",
      "v22-sec-form-20",
      "v22-sec-form-22",
      "v22-sec-transition-24",
      "v22-sec-transition-25",
      "v22-sec-transition-26",
      "v22-sec-transition-27",
      "v22-sec-synthesis-28",
      "v22-sec-synthesis-29",
      "v22-sec-synthesis-30",
      "v22-sec-synthesis-31",
      "v22-sec-synthesis-32",
      "v22-sec-synthesis-33",
      "v22-sec2-form-0",
      "v22-sec2-form-1",
      "v22-sec2-form-2",
      "v22-sec2-form-3",
      "v22-sec2-form-4",
      "v22-sec2-form-6",
      "v22-sec2-form-8",
      "v22-sec2-form-10",
      "v22-sec2-form-11",
      "v22-sec2-form-13",
      "v22-sec2-form-14",
      "v22-sec2-form-15",
      "v22-sec2-form-16",
      "v22-sec2-form-17",
      "v22-sec2-form-18",
      "v22-sec2-form-19",
      "v22-sec2-form-20",
      "v22-sec2-boundaries-22",
      "v22-sec2-boundaries-23",
      "v22-sec2-boundaries-24",
      "v22-sec2-boundaries-25",
      "v22-sec2-boundaries-26",
      "v22-sec2-boundaries-27",
      "v22-sec2-boundaries-28",
      "v22-sec2-boundaries-30",
      "v22-sec2-boundaries-31",
      "v22-sec2-boundaries-33",
      "v22-sec2-boundaries-34",
      "v22-sec2-boundaries-35",
      "v22-sec2-boundaries-39",
    ],
  ],
  // A preposition directly takes its object; every distractor inserts punctuation.
  ["advanced", "foundation", ["v22-sec2-boundaries-32"]],
  // Direct paraphrase, stated relationship, or single contradiction; no competing constraints to resolve.
  [
    "advanced",
    "standard",
    [
      "v22-supply-structure-1",
      "v22-supply-structure-6",
      "v22-supply-evidence-text-12",
      "v22-supply-evidence-text-13",
      "v22-supply-evidence-text-17",
      "v22-supply-cross-text-18",
      "v22-supply-cross-text-19",
      "v22-supply-cross-text-21",
      "v22-supply-inference-25",
      "v22-reading2-inference-2",
      "v22-reading2-inference-5",
      "v22-reading2-inference-11",
      "v22-reading2-evidence-text-13",
      "v22-reading2-evidence-text-21",
      "v22-reading2-structure-24",
      "v22-reading2-structure-28",
    ],
  ],
  // Basic verb/object boundary or pronoun form with no competing grammatical structure.
  [
    "standard",
    "foundation",
    ["v22-sec-boundaries-7", "v22-sec2-form-5", "v22-sec2-form-21", "v22-sec2-boundaries-38"],
  ],
  // Context supplies a definition, or one familiar grammatical/rhetorical relationship determines the answer.
  [
    "advanced",
    "standard",
    [
      "v8-grammar-words-88",
      "v8-language-words-7",
      "v12-reading-words-24",
      "v12-reading-words-12",
      "v8-language-boundaries-18",
      "v8-grammar-boundaries-11",
      "v14-language-form-21",
      "v8-language-form-38",
      "v8-language-transition-66",
      "v8-language-transition-67",
      "v10-language-transition-64",
      "v12-reading-words-20",
      "reviewed-rw-smelter-qualification",
      "v8-grammar-words-89",
      "reviewed-rw-field-notebook-proxy",
      "sat-style-rw-boundaries-8-11-advanced",
      "v14-language-boundaries-5",
      "v8-language-form-52",
      "reviewed-rw-v4-24",
      "v8-language-form-47",
      "sat-style-rw-transition-4-0-advanced",
      "sat-style-rw-transition-5-0-advanced",
      "v8-language-transition-73",
      "sat-style-rw-words-7-0-advanced",
      "reviewed-rw-weathered-stamp",
      "v8-language-form-46",
    ],
  ],
];
const familyReviews: readonly ReviewGroup[] = [
  // Routine equation, coefficient/formula use, or repeated growth factor without a second reasoning constraint.
  [
    "advanced",
    "standard",
    [
      "multi-parabola-intercepts",
      "multi-equivalent-intercept",
      "reviewed-math-source-parallelogram-ratio",
      "v19-dependent-system-offset",
      "multi-two-investments",
      "v19-absolute-root-spacing",
      "multi-cubic-root-product",
      "multi-reciprocal-root-sum",
      "v11-reciprocal-roots",
      "v19-remainder-shift-factor",
      "v19-polygon-diagonal-angle",
      "module-two-negative-root-branch",
      "sat-style-math-2-13",
      "v19-exponential-period-percent",
      "reviewed-math-source-repeat-growth-ratio",
    ],
  ],
  // Direct substitution, one arithmetic formula, or explicitly stated coefficient/identity.
  [
    "standard",
    "foundation",
    [
      "one-box-volume",
      "v10-box-height",
      "v19-slope-interpretation",
      "v11-exponential-plus-constant",
      "one-slope-points",
      "complement-sine",
      "v19-decay-percent-period",
      "v19-absolute-minimum",
      "v11-five-bar-mean",
      "v11-angle-sum-missing",
      "v19-special-triangle-perimeter",
      "v19-sphere-volume-ratio",
    ],
  ],
  // Combine transformations or reconstruct a model, then evaluate a different requested feature.
  [
    "standard",
    "advanced",
    [
      "module-two-quadratic-translation",
      "module-two-quadratic-zeros-value",
      "v9-linear-interval-image",
    ],
  ],
];
function index(groups: readonly ReviewGroup[]) {
  return new Map(groups.flatMap(([from, to, ids]) => ids.map((id) => [id, { from, to }] as const)));
}
const items = index(itemReviews);
const families = index(familyReviews);

export function difficultyV22(q: ExamQuestion): ExamQuestion {
  const id = q.id.split("-pick-").at(-1)!;
  const family = /satfam~([^~]+)~/.exec(id)?.[1] ?? id.replace(/-\d+$/, "");
  const review = items.get(id) ?? (q.section === "math" ? families.get(family) : undefined);
  return review && q.difficulty === review.from ? { ...q, difficulty: review.to } : q;
}
