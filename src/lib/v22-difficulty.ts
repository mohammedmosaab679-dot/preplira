import type { Difficulty, ExamQuestion } from "./exam-bank";

/**
 * v22 delivery labels, applied after selection and all inherited wording/demand passes.
 * Source labels remain the frozen rotation tiers: relabeling them before selection
 * would change which questions students receive and cross the variety ownership boundary.
 * This review is an unpublished candidate until the difficulty locks can be met.
 */
type ReviewGroup = readonly [Difficulty, Difficulty, readonly string[]];
const itemReviews: readonly ReviewGroup[] = [
  // Round 2: a direct contrast, stated outcome, or definition still fixes the word.
  // The other rewritten rows require competing evidence, causal controls, or scope checks.
  [
    "advanced",
    "standard",
    [
      "v22-hard-words-3",
      "v22-hard-words-4",
      "v22-hard-words-6",
      "v22-hard-words-7",
      "v22-hard-words-8",
      "v22-hard-words-9",
      "v22-hard-words-10",
      "v22-hard-words-13",
      "v22-hard-words-15",
      "v22-hard-words-18",
      "v22-hard-words-21",
      "v22-hard-words-22",
      "v22-hard-words-23",
      "v22-hard-words-24",
      "v22-hard-words-25",
      "v22-hard-words-26",
      "v22-hard-words-27",
      "v22-hard-words-28",
      "v22-hard-words-30",
      "v22-hard-words-31",
      "v22-hard-words-34",
      "v22-hard-words-35",
    ],
  ],
  // Round 2: one local rhetorical relation or punctuation constraint remains sufficient.
  // Rows 48/60/63 also need content repair: their choices repeat the following word.
  [
    "advanced",
    "standard",
    [
      "v22-hard2-transition-2",
      "v22-hard2-transition-5",
      "v22-hard2-transition-6",
      "v22-hard2-transition-7",
      "v22-hard2-transition-8",
      "v22-hard2-transition-9",
      "v22-hard2-transition-10",
      "v22-hard2-transition-11",
      "v22-hard2-transition-12",
      "v22-hard2-transition-15",
      "v22-hard2-transition-16",
      "v22-hard2-transition-17",
      "v22-hard2-transition-18",
      "v22-hard2-transition-19",
      "v22-hard2-transition-20",
      "v22-hard2-transition-21",
      "v22-hard2-transition-23",
      "v22-hard2-boundaries-48",
      "v22-hard2-boundaries-50",
      "v22-hard2-boundaries-51",
      "v22-hard2-boundaries-53",
      "v22-hard2-boundaries-57",
      "v22-hard2-boundaries-58",
      "v22-hard2-boundaries-60",
      "v22-hard2-boundaries-62",
      "v22-hard2-boundaries-63",
    ],
  ],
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
// Round 2 Math reviews must run on delivery only. The current v22 catalog relabels
// advertised tiers, but its candidate check still reads selectionWordingV21's tiers.
// Applying these reviews to catalog probes would make the families unselectable.
// Keep all five in their existing rotation until the selection adapter can be fixed.
const deliveryFamilyReviews: readonly ReviewGroup[] = [
  // Two supplied percentage changes only require multiplying their two known factors.
  ["advanced", "standard", ["v22-compound-percent-region"]],
  [
    "standard",
    "advanced",
    [
      // Complete squares, recover radius, then connect a circumscribed square's side to it.
      "module-two-square-circle-equation",
      // Solve the source angles, map the correspondence, then take the exterior supplement.
      "module-two-similar-angle-labels",
      // Differences remove the offset; infer growth, then extrapolate the original model.
      "v5-offset-exponential",
      // Exhaust the first pricing tier, apply the second rate, then enforce an integer bound.
      "v6-tiered-budget",
    ],
  ],
];
function index(groups: readonly ReviewGroup[]) {
  return new Map(groups.flatMap(([from, to, ids]) => ids.map((id) => [id, { from, to }] as const)));
}
const items = index(itemReviews);
const families = index(familyReviews);
const deliveryFamilies = index(deliveryFamilyReviews);

export function difficultyV22(q: ExamQuestion): ExamQuestion {
  const id = q.id.split("-pick-").at(-1)!;
  const family = /satfam~([^~]+)~/.exec(id)?.[1] ?? id.replace(/-\d+$/, "");
  const review =
    items.get(id) ??
    (q.section === "math"
      ? ((q.id.startsWith("realism-v22-") ? deliveryFamilies.get(family) : undefined) ??
        families.get(family))
      : undefined);
  return review && q.difficulty === review.from ? { ...q, difficulty: review.to } : q;
}

// Round 4 is delivery-only, with explicit module/route context. In particular, the
// synthetic M1 catalog probes above must keep their round-2 selection tiers.
const module1Foundation = new Set([
  // Direct substitution, a stated formula, or one familiar algebraic relationship.
  "literal-solve",
  "v10-exterior-angle",
  "v13-paper-folds",
  "graph6-line-equation",
  "v11-fraction-power",
  "math-function",
  "v10-descending",
  "v13-mountain-air",
  "v10-shifted-square",
  "v10-radical-linear",
  "v10-direct-variation",
  "v11-growth-factor",
  "v10-axis-from-zeros",
  "v19-complement-ratio",
  "v19-rational-isolate-input",
  "v10-recipe-scale",
  "one-order-cost",
  "v10-maximum-time",
  "v10-vertex-form-intercept",
  "v19-factor-recover-constant",
  "v19-inference-sampling-frame",
  "intercept-meaning",
  "v19-absolute-two-root-sum",
  "v11-hexagon-like-sum",
  "v11-zero-of-rational",
  "v13-puzzle-progress",
  "v11-row-percent",
  "v10-exponent-simplify",
  "v11-lowest-unit-price",
  "v11-bouncing-height",
  "sat-style-math-2-10",
  "sat-style-math-2-19",
  "v19-median-insertion",
  "v10-percent-change",
  "difference-squares",
]);
const module2Standard = new Set([
  // Round 6: translating a total and one linear relationship is a routine system.
  "v11-quotient-and-remainder",
  // Round 5: complement/equation/ratio/graph-reading procedures. Delivery only:
  // difficultyV22 also runs on synthetic M1 probes and must retain their tiers.
  "v22-sine-cosine-complement-angle",
  "v22-circle-general-form-area",
  "v22-system-infinite-parameters",
  "v22-histogram-conditional-percent",
  "v22-line-graph-peak-drop-percent",
  "v22-box-plots-iqr-difference",
  "v11-always-positive-count",
  "v5-rational-excluded-solution",
  // Factor, identify an open interval, and count; or recover a linear zero.
  "v10-quadratic-inequality-count",
  "v10-break-even-between",
  // The rewritten item now asks for two routine inverse substitutions.
  "v13-order-of-functions",
]);
const easierModule2Standard = new Set([
  // Recover a slope and intercept, partition a total ratio, or map corresponding sides.
  "variant-math-intercept",
  "ratio-part",
  "similar-side",
  "v8-monthly-charge",
  "supplementary-x",
  "v13-tickets-each",
  "variant-math-solve",
  "scaled-expression",
]);
const englishStandard = new Set([
  // Round 6: the explicit germination contrast and "even though" resolve the word;
  // the abandoned storage plan does not introduce a second inference.
  "reviewed-rw-seed-vault",
  // Round 5: one agreement or parallelism decision, regardless of the topic.
  "v8-language-form-53",
  "v8-grammar-form-47",
  // Re-reviewed after Claude's round-4 rewrites: the extra context still resolves
  // one local definition, syntactic boundary, tense, contrast, or ironic outcome.
  // The two medium boundary rewrites are deferred: demoting those as well takes
  // the 30 hard-route sittings below the 90% advanced floor (89.75%).
  "reviewed-rw-telescope-time",
  "extended-rw-butterflies",
  "rw-q-0c92713a",
  "v8-grammar-transition-56",
]);
const longEnglishStandard = new Set([
  // Round 7b: direct lexical contrasts, explicit note combinations, stated
  // day/night conditions, agreement/disagreement, or a literal two-part quote.
  // Advanced rewrites now require continuity versus reoccupation (central-15),
  // cohort replacement (inference-18), a repaired dating proxy (inference-19),
  // or separating competing causes (evidence-text-23/25).
  "v22-long2-words-0", // Unread plans directly establish superficial approval.
  "v22-long2-words-1", // Months of deliberate additions directly define studied.
  "v22-long2-words-2", // No new flaking directly gives stopped, not restored.
  "v22-long2-words-3", // Consistent warnings instead of penalties give leniency.
  "v22-long2-words-4", // Goat/rainfall tallies directly give everyday subjects.
  "v22-long2-words-5", // Issuing licenses directly gives official approval.
  "v22-long2-words-6", // No personal stake directly resolves disinterested.
  "v22-long2-synthesis-8", // Combines an explicit cause with the stated retreat gap.
  "v22-long2-synthesis-10", // Combines the stated shared sites and separate seasons.
  // Synthesis-9 also remains source-standard: explicit scoring/occasion pairing.
  "v22-long2-central-16", // Restates the explicit day/night and street-width findings.
  "v22-long2-cross-text-21", // Restates explicit agreement on numbers and dissent on survival.
  "v22-long2-evidence-text-22", // Matches resentment/pride to two literal ledger statements.
  // Round 6b: retain the direct limitation/finding contrast and the locally
  // defined fragmentary record as standard. The other four rewrites now earn
  // advanced: chronology versus retrospective fame; complaints versus the
  // recurring commission; seasonal coverage versus obsolescence; and a matched
  // settlement comparison separating orientation from doorway width.
  "v22-mid-transition-1",
  "v22-mid-words-4",
  // Explicit definition, conclusion, contrast or sequence; length adds no inference.
  "v22-long-words-0",
  "v22-long-central-1",
  "v22-long-inference-2",
  "v22-long-structure-4",
  "v22-long-cross-text-5",
  "v22-long-cross-text-6",
  "v22-long-structure-9",
]);

function easierBudgetV22(q: ExamQuestion): ExamQuestion {
  // The hard route retains both modeled inequalities. On the easier route the
  // minimum is supplied, leaving one cost model and an inclusive integer count.
  if (!q.prompt.includes("units of space")) return q;
  const numbers =
    /contains (\d+) boxes[\s\S]*small box costs \$(\d+)[\s\S]*large box costs \$(\d+)[\s\S]*cannot exceed \$(\d+)/.exec(
      q.prompt,
    );
  const bounds = /Thus (\d+) ≤ l ≤ (\d+)/.exec(q.explanation);
  if (!numbers || !bounds) return q;
  const [n, small, large, budget] = numbers.slice(1).map(Number) as [
    number,
    number,
    number,
    number,
  ];
  const lo = Number(bounds[1]),
    hi = Number(bounds[2]);
  const count = hi - lo + 1;
  const key = q.input === "choice" ? q.choices[Number(q.answer)] : q.answer;
  if (Number(key) !== count || Math.floor((budget - small * n) / (large - small)) !== hi) return q;
  return {
    ...q,
    difficulty: "standard",
    prompt: `A shipment contains ${n} boxes, each small or large, including at least ${lo} large boxes. A small box costs $${small} to ship and a large box costs $${large}. Shipping cost cannot exceed $${budget}. How many different whole numbers of large boxes satisfy these conditions?`,
    explanation: `For l large boxes, shipping costs ${small * n} + ${large - small}l dollars. The budget gives l ≤ ${hi}; the stated minimum gives l ≥ ${lo}. Thus ${lo} ≤ l ≤ ${hi}, giving ${count} whole numbers.`,
  };
}

export function deliveredDifficultyV22(
  original: ExamQuestion,
  stage: number,
  hard: boolean,
  round7 = true,
): ExamQuestion {
  let q = difficultyV22(original);
  if (!q.id.startsWith("realism-v22-")) return q;
  const id = q.id.split("-pick-").at(-1)!;
  const family = /satfam~([^~]+)~/.exec(id)?.[1] ?? id.replace(/-\d+$/, "");
  if (q.section === "math" && stage === 4 && !hard && family === "v9-two-budget-bounds")
    q = easierBudgetV22(q);
  let difficulty = q.difficulty;
  if (q.section === "math") {
    // Round 7 reviews are delivery-only; source/catalog tiers retain rotation.
    if (round7 && stage === 4 && family === "v22-margin-of-error-two-farms")
      difficulty = "standard";
    if (round7 && stage === 4 && family === "v22-vertex-form-shift-evaluate")
      difficulty = "advanced";
    if (stage === 3 && difficulty === "standard" && module1Foundation.has(family))
      difficulty = "foundation";
    if (stage === 4 && difficulty === "advanced" && module2Standard.has(family))
      difficulty = "standard";
    if (stage === 4 && !hard && difficulty === "foundation" && easierModule2Standard.has(family))
      difficulty = "standard";
  } else if (
    difficulty === "advanced" &&
    ((longEnglishStandard.has(id) && (round7 || !id.startsWith("v22-long2-"))) ||
      (stage === 1 && hard && englishStandard.has(id)))
  ) {
    difficulty = "standard";
  }
  return difficulty === q.difficulty ? q : { ...q, difficulty };
}

/** Ease into standard tasks after three opening foundation items, then alternate.
 * Keeps every selected item, its identity, input mode and within-tier order.
 */
export function easierOrderV22(questions: ExamQuestion[]): ExamQuestion[] {
  const foundation = questions.filter((q) => q.difficulty === "foundation");
  const rest = questions.filter((q) => q.difficulty !== "foundation");
  const ordered = foundation.slice(0, 3);
  let f = ordered.length,
    r = 0;
  while (f < foundation.length || r < rest.length) {
    if (r < rest.length) ordered.push(rest[r++]!);
    if (f < foundation.length) ordered.push(foundation[f++]!);
  }
  return ordered;
}
