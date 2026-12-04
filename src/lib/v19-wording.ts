import type { ExamQuestion } from "./exam-bank";
import type { MathShape } from "./math-shapes";
/** Catalog exclusions apply only to v19; saved versions keep their original questions. */
export const V19_EXCLUSIONS: Record<string, string> = {
  "multi-sector-percent-change":
    "Fractional degree angles obscure an otherwise routine scale-factor comparison.",
  "v11-revenue-change-table":
    "A one-value-column sales table adds clutter without providing useful evidence.",
};
export function keepInV19(shape: MathShape) {
  // Legacy non-family shapes use prompt prefixes as keys.
  return (
    !V19_EXCLUSIONS[shape.key] && !shape.key.startsWith("The diagram shows a sector with radius")
  );
}
/** Run after v18's demand pass so its graph rewrite also receives v19 wording. */
export function mathWordingV19(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  let prompt = q.prompt.replace(
    "The graph of the quadratic function f has its vertex and another point marked.",
    "The graph of the function f is shown in the xy-plane.",
  );
  // Display inherited directives as questions while retaining all mathematical givens.
  prompt = prompt.replace(/\bFind the value of ([^.?!]+)\./g, "What is the value of $1?");
  const value = (s: string) => {
    const parts = s.replaceAll("−", "-").trim().split("/").map(Number);
    return parts.length === 2 ? parts[0]! / parts[1]! : parts[0]!;
  };
  if (
    q.input === "choice" &&
    q.choices.length === 4 &&
    q.choices.every((c) => /^−?\d+(?:\.\d+)?(?:\/\d+)?$/.test(c.trim()))
  ) {
    const correct = q.choices[Number(q.answer)];
    const choices = [...q.choices].sort((a, b) => value(a) - value(b));
    return { ...q, prompt, choices, answer: String(choices.indexOf(correct!)) };
  }
  return { ...q, prompt };
}
