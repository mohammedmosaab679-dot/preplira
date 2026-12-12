/**
 * Questions Codex judged truly 750+ (review of 271 hard Module 2 candidates, 2026-12-12), used by the
 * Extreme Module 2 drill. Reading and Writing questions are listed by id. Math questions are
 * generated with a different number each time, so they are listed by family: the id without its
 * trailing "~number". Questions Codex found flawed are left out of every drill.
 */
export const APPROVED_READING = new Set([
  "v22-mid-words-3",
  "v22-hard-words-0",
  "v22-hard-words-1",
  "v22-hard-words-20",
  "v22-hard-words-14",
  "v22-hard-words-29",
  "v22-literary-structure-3",
  "v22-long2-structure-13",
  "v12-literary-structure-43",
  "v12-literary-structure-2",
  "v18-supply-cross-text-9",
  "extended-rw-long-paired-river-sensors",
  "v18-exemplar-cross-text-7",
  "v18-exemplar-cross-text-8",
  "v18-supply2-cross-text-7",
  "v18-supply3-cross-text-7",
  "v22-literary-central-22",
  "v22-long2-central-15",
  "v18-supply3-central-11",
  "v8-long-central-4",
  "extended-rw-long-library-sample",
  "v18-supply-central-4",
  "v12-literary-central-0",
  "reviewed-rw-focus-unseen-birdsong",
  "v22-long2-evidence-text-23",
  "v18-exemplar-evidence-text-0",
  "v8-long-evidence-text-12",
  "v8-long-evidence-text-13",
  "v18-exemplar-evidence-text-2",
  "v14-reading-evidence-text-12",
  "v18-reading-evidence-text-14",
  "v18-supply-evidence-text-7",
  "v10-long-inference-1",
  "v8-long-inference-6",
  "v18-exemplar-inference-4",
  "v10-long-inference-5",
  "v8-long-inference-8",
  "v8-long-inference-5",
  "v10-long-inference-3",
  "v8-long-inference-10",
  "v14-reading-inference-24",
  "v14-language-synthesis-56",
  "v8-language-synthesis-86",
  "v8-language-synthesis-76",
  "v8-language-synthesis-83",
]);

export const APPROVED_MATH_FAMILIES = new Set([
  "satfam~v22-tangent-two-triangles-cosine",
  "satfam~v5-frame-area-diagonal",
  "satfam~v22-inscribed-square-leftover",
  "satfam~v17-chord-sixty",
  "satfam~v11-mirror-across-diagonal",
  "satfam~v13-paint-parts",
  "satfam~v11-pairwise-sums",
  "satfam~v19-absolute-parameter-tangency",
  "satfam~v6-replacement-mixture",
  "satfam~v11-half-price-after-noon",
  "satfam~v19-rational-hole-root",
  "satfam~v9-extraneous-parameter",
  "satfam~v5-offset-exponential",
  "satfam~v22-linear-demand-max-revenue",
  "module-two-frustum-38",
]);

export const FLAWED_FOR_DRILLS = new Set([
  "v8-language-synthesis-74",
  "module-two-quadratic-vertex-piecewise-15",
  "v10-long-inference-4",
]);

/** The family of a generated Math question, or its own id when it has none. */
export const questionFamily = (id: string) => id.replace(/~\d+$/, "");
