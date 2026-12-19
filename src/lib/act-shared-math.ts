// Unreleased realism versions (v27 and later) stay out until they are published.
// Use only Preplira's original generators. No external bank, scored sitting or
// private pack is read. The ACT allowlist is built offline by scripts/act-draws.cjs.
import type { ActMathFamily } from "./act-forms";
import type { ShapeFamily } from "./sat-style-math-families";
import { OUT_OF_SCOPE_V12 } from "./v12-wording";
import { SHAPE_FAMILIES } from "./sat-style-math-families";
import { V8_MATH } from "./v8-math";
import { V9_MATH } from "./v9-math";
import { V10_MATH } from "./v10-math";
import { V11_MATH } from "./v11-math";
import { V13_MATH } from "./v13-math";
import { V16_MATH } from "./v16-math";
import { V17_MATH } from "./v17-math";
import { V18_MATH } from "./v18-math";
import { V18_MATH_HARD } from "./v18-math-hard";
import { V18_MATH_ROUND8 } from "./v18-math-round8";
import { V18_MATH_ROUND13 } from "./v18-math-round13";
import { V18_MATH_ROUND14 } from "./v18-math-round14";
import { V19_MATH } from "./v19-math";
import { V22_MATH_HARD } from "./v22-math-hard";
import { V22_MATH_HARD_R5 } from "./v22-math-hard-r5";
import { V22_MATH_R7 } from "./v22-math-r7";
import { V25_MATH } from "./v25-math";
import { V26_MATH } from "./v26-math";

function comparable(value: string) {
  const normalized = value.replace(/−/g, "-").trim();
  if (!/^-?\d+(?:\.\d+|\/\d+)?$/.test(normalized)) return normalized;
  const [n, d = 1] = normalized.split("/").map(Number);
  return (n! / d).toFixed(9);
}

function adapt(f: ShapeFamily): ActMathFamily {
  return {
    id: "shared-" + f.id,
    skill: [
      "Algebra",
      "Functions and expressions",
      "Statistics and probability",
      "Geometry and trigonometry",
    ][f.domain]!,
    level: f.difficulty === "foundation" ? 1 : f.difficulty === "standard" ? 2 : 3,
    make(r) {
      const { prompt, answer, wrong, figure, explanation, ...rest } = f.make(r);
      if (("ok" in rest && !rest.ok) || (figure && figure.kind !== "table")) throw Error(f.id);
      const options = [answer, ...wrong].map((x) => String(x).trim());
      if (
        options.length !== 4 ||
        new Set(options.map(comparable)).size !== 4 ||
        options.some((x) => !x) ||
        /NaN|undefined|Infinity|\^|\[object|\bSAT\b|Desmos/i.test(
          [prompt, ...options, explanation].join(" "),
        )
      )
        throw Error(f.id);
      if (figure && figure.rows.some((row) => row.values.length + 1 !== figure.columns.length))
        throw Error(f.id);
      return {
        prompt,
        answer: options[0]!,
        wrong: [options[1]!, options[2]!, options[3]!],
        explanation,
        ...(figure
          ? {
              table: {
                caption: figure.title,
                headers: figure.columns,
                rows: figure.rows.map((row) => [row.label, ...row.values.map(String)]),
              },
            }
          : {}),
      };
    },
  };
}

export const sharedCandidates: ActMathFamily[] = [
  ...SHAPE_FAMILIES,
  ...V8_MATH,
  ...V9_MATH,
  ...V10_MATH,
  ...V11_MATH,
  ...V13_MATH,
  ...V16_MATH,
  ...V17_MATH,
  ...V18_MATH,
  ...V18_MATH_HARD,
  ...V18_MATH_ROUND8,
  ...V18_MATH_ROUND13,
  ...V18_MATH_ROUND14,
  ...V19_MATH,
  ...V22_MATH_HARD,
  ...V22_MATH_HARD_R5,
  ...V22_MATH_R7,
  ...V25_MATH,
  ...V26_MATH,
]
  .filter((f) => !OUT_OF_SCOPE_V12.has(f.id))
  .map(adapt);
