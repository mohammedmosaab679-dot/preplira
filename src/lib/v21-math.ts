import type { ExamQuestion } from "./exam-bank";
import { mathDemandV14 } from "./v14-difficulty";
import { mathDemandV15 } from "./v15-math";
import { mathDemandV18 } from "./v18-math-review";
import { mathWordingV19 } from "./v19-wording";
import { mathWordingV20 } from "./v20-wording";

/** Concepts describe the task, rather than the numbers or the wording of a stem.
 * Unlisted structures retain their own concept; no family leaves the catalog.
 * Some pairs in the audit (e.g. exponent laws vs absolute minimum) share prose
 * but not a concept. The separate resemblance check covers those pairs.
 */
const groups: Record<string, string[]> = {
  composition: ["composition-value", "v9-affine-composition-equation", "v11-double-application",
    "For v linear function v, v(#) = # and v(#) = #. If v(v(v)) = "],
  "linear-equation": ["v8-both-sides", "v10-distribute-both", "v11-two-step",
    "If #v + # = #, what is the value of v?"],
  "linear-expression-value": ["scaled-expression", "v10-evaluate-after-solving"],
  "slope-intercepts": ["v11-slope-from-intercepts", "v9-intercept-coordinate-midpoint",
    "v10-midpoint-line", "v13-through-midpoint", "v11-translated-intercept",
    "v line passes through (#, #) and (#, #). What is its slope?"],
  "line-intersection-shift": ["v13-line-through-hole", "v18-line-shift-graph"],
  "function-input": ["function-input", "v10-input-for-output"],
  "function-shift": ["v10-unit-difference", "v18-shifted-input-value"],
  "polynomial-evaluation": ["v11-substitute-negative", "v10-function-square-plus", "v11-values-at-opposites",
    "The function v is defined by v(v) = v² + #v + #. What is the ",
    "The function v(v) = #v² − #v + # is defined for all real v. "],
  "quadratic-roots": ["factored-zeros", "one-factor-sum", "square-solve", "v10-shifted-square", "v10-product-zero"],
  "quadratic-discriminant": ["v10-root-gap", "v8-no-real-least", "v19-quadratic-root-gap"],
  "quadratic-vertex": ["vertex-minimum", "v13-same-height-quadratic"],
  "radical-equation": ["radical-solve", "v6-radical-domain", "v10-radical-sum", "v11-isolate-radical"],
  "circle-chord": ["multi-chord-center-area", "v4-circle-chord-area", "v16-diameter-chord-triangle", "v17-chord-sixty"],
  "polynomial-identity": ["v10-square-difference-coefficient", "v11-greatest-common-factor", "v10-subtract-polynomials"],
  "rational-cancellation": ["difference-squares", "v11-zero-of-rational",
    "If (v² − #v + #)/(v − #) = #, what is the value of v² − #v?"],
  "system-combination": ["v10-equation-in-sum", "v11-elimination-sum", "v10-multiple-system"],
  "system-parameter": ["v19-parallel-system-reciprocal",
    "The system v + v = # and #v − #v = # has solution (v, v). If "],
  "exponential-evaluation": ["exponential-evaluate", "v11-exponential-value", "v5-offset-exponential"],
  "exponent-laws": ["v11-combined-powers", "v11-power-product", "v11-divide-monomials"],
  "exponential-period": ["v19-exponential-period-percent"],
  "quadratic-average-rate": ["v18-rate-of-change-coefficient"],
  "linear-table": ["v9-signed-linear-table", "v19-system-rate-table"],
  "quadratic-table": ["v9-quadratic-table-difference"],
  "absolute-minimum": ["v19-absolute-minimum"],
  "frequency-median": ["figure-2-15", "figure-2-16"],
};

export const MATH_CONCEPTS_V21: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(Object.entries(groups).flatMap(([concept, keys]) => keys.map(key => [key, concept]))),
);
export const mathConceptV21 = (key: string): string => MATH_CONCEPTS_V21[key] ?? key;

/** Same symbol-preserving signature as reports/v21-concept-measure.test.ts.txt. */
export const conceptSignatureV21 = (prompt: string): Set<string> => new Set(prompt.toLowerCase()
  .replace(/\d[\d,.]*/g, "#").replace(/\b[a-z]\b(?=\()/g, "F")
  .match(/[a-z]{3,}|F\(|[²³√|π≤≥<>]|#/g) ?? []);
export function conceptSimilarityV21(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared / (a.size + b.size - shared || 1);
}

/** Undo only short displayed function definitions, keeping multi-line systems and
 * long expressions displayed. This runs after v20's wording and numeric repairs.
 */
export function mathWordingV21(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  const prompt = q.prompt.replace(/([^\n]*)\n([^\n]+)\n/g, (all, prefix: string, equation: string) => {
    if (!/\b(?:defined by|defined as|satisfies)\s*$/.test(prefix) || equation.length > 85 ||
        !/^[a-zA-Z]\([a-zA-Z]\)\s*=/.test(equation) || /\bwhere\b|\^|\//.test(equation)) return all;
    return `${prefix} ${equation.trim()} `;
  });
  return { ...q, prompt };
}

/** Selection checks what will actually be delivered, using the same version-only
 * overlays as the engine. Raw catalog text and all earlier versions stay intact.
 */
export function selectionWordingV21(q: ExamQuestion, stage: number): ExamQuestion {
  const reviewed = stage === 4 ? mathDemandV15(mathDemandV14(q)) : q;
  return mathWordingV21(mathWordingV20(mathWordingV19(mathDemandV18(reviewed, stage === 4))));
}
