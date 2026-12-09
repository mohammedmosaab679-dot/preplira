import type { ExamQuestion } from "./exam-bank";

// Layout defects seen in delivered v22 Math items. The correct answer never changes.
// one-substitution already ends with its question, so it needs no fix.

const toNumber = (s: string) => Number(s.replace(/,/g, "").replace("−", "-"));
const isLong = (s: string) => /^[−-]?[\d,]*\d\.\d{2,}$/.test(s);
const toTenth = (s: string) => toNumber(s).toFixed(1).replace("-", "−");

// Frustum choices such as "81.33333": show one decimal place.
function fixFrustum(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice" || !q.choices.some(isLong)) return q;
  const key = q.choices[Number(q.answer)] ?? "";
  // A long key needs the prompt to ask for rounding, and every choice to match.
  const roundKey = isLong(key);
  const choices = q.choices.map((c) => (roundKey || isLong(c) ? toTenth(c) : c));
  if (new Set(choices.map(toNumber)).size !== choices.length) return q;
  const prompt = roundKey ? q.prompt.replace(/\?\s*$/, ", to the nearest tenth?") : q.prompt;
  return { ...q, prompt, choices };
}

export function fixLayoutV22(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  if (q.id.includes("module-two-frustum")) return fixFrustum(q);
  let { prompt, explanation } = q;
  if (q.id.includes("satfam~v19-rational-isolate-input"))
    prompt = prompt.replace(
      /^The expression\s*\n+(.+?)\s*\n+is defined/,
      "The expression $1 is defined",
    );
  if (q.id.includes("discriminant-count")) prompt = prompt.replace(/\n{2,}/g, "\n");
  if (q.id.includes("satfam~v10-positive-pairs")) {
    prompt = prompt.replace(/… ,/g, "…,");
    explanation = explanation.replace(/… ,/g, "…,");
  }
  return prompt === q.prompt && explanation === q.explanation ? q : { ...q, prompt, explanation };
}
