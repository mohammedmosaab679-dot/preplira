import type { ExamQuestion } from "./exam-bank";
import type { MathShape } from "./math-shapes";

/** Math wording for realism v13. Values and answers stay the same. */
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export function mathWordingV13(q: ExamQuestion): ExamQuestion {
  const tidy = (text: string) =>
    text
      .replace(/\b(\d+(?:\.\d+)?) dollars\b/g, "$$$1")
      .replace(/\(x \+ 0\)²/g, "x²")
      .replace(/\(y \+ 0\)²/g, "y²")
      .replace(/\ba (8|11|18|8\d)%/g, "an $1%")
      .replace(/\b(\d{4,6})(?= [a-z])(?! (?:and|or|is|to|by|in|at|if|for|when|with)\b)/g, (n) =>
        Number(n) >= 1900 && Number(n) <= 2100 ? n : Number(n).toLocaleString("en-US"),
      )
      .replace(/\bis (\d+) to (\d+)(?=[.,])/g, (all, a, b) => {
        const k = gcd(Number(a), Number(b));
        return k > 1 ? `is ${Number(a) / k} to ${Number(b) / k}` : all;
      })
      .replace(/(\d+)π\/(\d+)/g, (all, a, b) =>
        Number(a) % Number(b) === 0 ? `${Number(a) / Number(b)}π` : all,
      );
  return { ...q, prompt: tidy(q.prompt), explanation: tidy(q.explanation) };
}

/** Awkward decimals or setups that the SAT does not use. */
const AWKWARD =
  /nearest (thousandth|hundredth)|A scan records the area|projected revenue is R\(x\)|point P moves along the line|For each real t, consider/i;

/**
 * Keeps a structure only when its numbers can change: older problems with one fixed version would
 * come back word for word. Figure problems are kept because their pool is small.
 */
export function keepInV13(shape: MathShape) {
  if (/^v1[013]-/.test(shape.key)) return true;
  const versions = new Set<string>();
  for (const level of shape.difficulties)
    for (let variant = 1; variant <= 40; variant++) {
      const q = shape.make(variant * 97, level, false);
      if (!q) continue;
      if (AWKWARD.test(q.prompt)) return false;
      versions.add(q.prompt + JSON.stringify(q.figure ?? ""));
      if (versions.size > 3) break;
    }
  return versions.size > 3;
}
