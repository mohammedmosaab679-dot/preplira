import type { ExamQuestion } from "./exam-bank";
import { addFigureV22 } from "./v22-math-figures";
import { fixConstantAnswersV22 } from "./v22-math-fix";
import { fixDistractorsV22 } from "./v22-math-distractors";
import { fixLayoutV22 } from "./v22-math-layout";
import { fixPresentationV22 } from "./v22-math-present";
import { fixRound5V22 } from "./v22-math-round5";

/** Realism v22 Math: task tags (one per sitting) and presentation fixes. */

const TASK_TAGS_V22: [string, RegExp][] = [
  [
    "capacity-limit",
    /\b(at most|no more than|maximum|greatest (whole )?number|can (carry|hold)|limit)\b[\s\S]*\b(each|per)\b|\b(each|per)\b[\s\S]*\b(at most|no more than|maximum number|greatest number)\b/i,
  ],
  [
    "fee-plus-rate",
    /\b(one-time|fee|flat|bonus|registration|plus)\b[\s\S]*\b(per|each|every|an hour|a month)\b|\b(per|each)\b[\s\S]*\b(one-time|fee|flat|bonus)\b/i,
  ],
  [
    "two-rates-meet",
    /\b(catch up|same (height|amount|number|cost|distance)|heights are equal|be equal|twice as many|at the same time)\b/i,
  ],
  [
    "exponential-step",
    /\b(halved|doubles|doubled|half-life)\b|\bmultiplied by the same (positive )?factor\b|\bincreases by \d+(\.\d+)?% (each|every) year\b/i,
  ],
  ["rate-time-distance", /\b(kilometers per hour|miles per hour|speed|current|round trip)\b/i],
  ["circle-sector", /\b(sector|arc|central angle)\b/i],
  ["similar-scale", /\bsimilar\b[\s\S]*\b(area|volume|side|scale)\b/i],
  // Round 2: structures the joint rating found twice in one sitting (Module 1 and Module 2).
  ["box-volume", /\bbox\b[\s\S]*\bvolume\b|\bvolume\b[\s\S]*\bbox\b/i],
  ["root-distance", /[³⁴][\s\S]*\b(distance|positive difference)\b/i],
  ["least-count", /\bleast (whole )?number of\b/i],
  ["table-linear-predict", /\btable shows\b[\s\S]*\b(constant rate|linear function)\b/i],
  [
    "percent-change",
    /\b(\d+(\.\d+)?%|percent)\b[\s\S]*\b(increase|decrease|discount|more|less|tax|markup)\b/i,
  ],
  // Round 4: the same idea in different families (joint rating, round 2).
  [
    "parabola-symmetry",
    /x-coordinate of (?:its|the) vertex|axis of symmetry|\bf\([−-]?\d+\) = f\([−-]?\d+\)|\bat what other\b|\bsame y-coordinate\b/i,
  ],
  [
    "quadratic-root-relation",
    /\b(?:roots|solutions|zeros)\b[^.?]*\bare r and s\b|\bone solution\b[^.?]*\b(?:greater|less) than the other\b/i,
  ],
  ["rectangle-perimeter", /\bperimeter\b[\s\S]*\brectang|\brectang[\s\S]*\bperimeter\b|\bP = 2/i],
  ["integer-count", /\bhow many (?:different )?(?:positive )?(?:integers|integer values)\b/i],
  // Matches both the selection-time and the delivered wording of the v22 composition rewrite.
  ["composition", /\b[fg]\([fg]\(/],
  // Round 5 (joint rating after round 4): a probability read from a table. Tags for two linear
  // rates and for angle sums were tried and left out: each pulls in a replacement that delivery
  // relabels (Module 1 foundation, easier Module 2 standard), which would move a module's mix.
  [
    "table-probability",
    /\btable\b[\s\S]*\b(?:probability|at random|randomly)\b|\b(?:probability|at random|randomly)\b[\s\S]*\btable\b/i,
  ],
];

/** Word-problem task tags; one tag should appear at most once per sitting. */
export function mathTaskTagsV22(prompt: string): string[] {
  return TASK_TAGS_V22.filter(([, re]) => re.test(prompt)).map(([tag]) => tag);
}

// 1. Remove ", where k is a constant" when k was already declared earlier.
function dropDuplicateConstant(prompt: string): string {
  const re = /,? where ([a-zA-Z]) is an? (?:positive |nonzero |negative )?constant/g;
  let out = prompt;
  let m: RegExpExecArray | null;
  while ((m = re.exec(out))) {
    const letter = m[1]!;
    const before = out.slice(0, m.index);
    const adj = "(?:positive |nonzero |negative )?";
    const declared = new RegExp(
      String.raw`\bFor\s+an?\s+${adj}constant ${letter}\b|\b${letter} is an? ${adj}constant\b`,
      "i",
    );
    if (declared.test(before)) {
      out = before + out.slice(m.index + m[0].length);
      re.lastIndex = before.length;
    }
  }
  return out;
}

// 2. Join a short displayed relation that sits mid-sentence.
const RELATION = /[=<>≤≥]/;
function joinMidSentenceRelation(prompt: string): string {
  if (!prompt.includes("\n")) return prompt;
  const lines = prompt.split("\n");
  for (let i = 1; i < lines.length - 1; i++) {
    const line = lines[i]!.trim();
    const prev = lines[i - 1]!.trim();
    const next = lines[i + 1]!.trim();
    if (!line || !prev || !next || line.length > 40 || !RELATION.test(line)) continue;
    if (/[.?:;]$/.test(prev) || (RELATION.test(prev) && prev.length <= 40)) continue;
    lines.splice(i - 1, 3, `${prev} ${line} ${next}`);
    i = Math.max(0, i - 2);
  }
  return lines.join("\n");
}

// 3. Numeric choices in ascending order.
export function numericValueV22(text: string): number | undefined {
  const t = text.replaceAll(",", "").replaceAll("−", "-").replace(/\s+/g, "");
  let m = /^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(t);
  if (m)
    return m[2] === undefined
      ? Number(m[1])
      : Number(m[2]) === 0
        ? undefined
        : Number(m[1]) / Number(m[2]);
  m = /^(-?)(\d*(?:\.\d+)?)π(?:\/(\d+(?:\.\d+)?))?$/.exec(t);
  if (m) {
    const den = m[3] === undefined ? 1 : Number(m[3]);
    return den === 0
      ? undefined
      : ((m[1] ? -1 : 1) * (m[2] === "" ? 1 : Number(m[2])) * Math.PI) / den;
  }
  m = /^(-?)(\d*)√\(?(\d+)\)?(?:\/(\d+(?:\.\d+)?))?$/.exec(t);
  if (m) {
    const den = m[4] === undefined ? 1 : Number(m[4]);
    return den === 0
      ? undefined
      : ((m[1] ? -1 : 1) * (m[2] === "" ? 1 : Number(m[2])) * Math.sqrt(Number(m[3]))) / den;
  }
  return undefined;
}

function sortChoices(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice" || q.choiceFigures || q.choices.length !== 4) return q;
  const values = q.choices.map(numericValueV22);
  if (values.some((v) => v === undefined || !Number.isFinite(v))) return q;
  const order = q.choices.map((choice, index) => ({ choice, index, value: values[index]! }));
  order.sort((a, b) => a.value - b.value);
  if (order.every((item, i) => item.index === i)) return q;
  return {
    ...q,
    choices: order.map((item) => item.choice),
    answer: String(order.findIndex((item) => item.index === Number(q.answer))),
  };
}

// 4. "A 89-centimeter wire" -> "An 89-centimeter wire" (8, 11 and 18 begin with a vowel sound).
// Round 2 also covers "a 80° angle" and "a 18% solution".
function anBeforeVowelSound(prompt: string): string {
  return prompt.replace(/\b([Aa]) (?=(?:8\d*|11|18)(?:[-\s%°,.]|$))/g, "$1n ");
}

// 5. Notation the SAT never prints: "+ −1", "− −10", "x^5", "… ,".
const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  n: "ⁿ",
};
export function cleanNotationV22(text: string): string {
  return text
    .replace(/\+ −(?=\d)/g, "− ")
    .replace(/− −(?=\d)/g, "+ ")
    .replace(/\^(\d+|n)\b/g, (_, p: string) => [...p].map((c) => SUPERSCRIPT[c] ?? c).join(""))
    .replace(/… ,/g, "…,")
    .replace(/([xy]) [+−] 0(?![\d.,])/g, "$1")
    .replace(/(?<![\d.,])1 pairs\b/g, "1 pair");
}

// 6. "to the nearest tenth" when every choice is a whole number.
function dropNeedlessRounding(q: ExamQuestion, prompt: string): string {
  if (q.input !== "choice" || !/nearest tenth/.test(prompt)) return prompt;
  if (!q.choices.every((c) => Number.isInteger(numericValueV22(c.replace(/°$/, "")))))
    return prompt;
  return prompt.replace(/,? (?:rounded )?to the nearest tenth(?: of a degree)?/, "");
}

export function mathWordingV22(original: ExamQuestion): ExamQuestion {
  if (original.section !== "math") return original;
  // Round 2: shared templates whose answer never changed get v22-only numbers.
  // Round 4: composition, wording and distractor fixes (v22-math-present.ts).
  // Round 5: wording, money format, named distractors and a readable residual (v22-math-round5.ts).
  const q = fixRound5V22(fixPresentationV22(fixConstantAnswersV22(original)));
  const prompt = cleanNotationV22(
    dropNeedlessRounding(
      q,
      anBeforeVowelSound(joinMidSentenceRelation(dropDuplicateConstant(q.prompt))),
    ),
  );
  const explanation = cleanNotationV22(q.explanation);
  const choices = q.input === "choice" ? q.choices.map(cleanNotationV22) : q.choices;
  const changed =
    prompt !== q.prompt ||
    explanation !== q.explanation ||
    choices.some((c, i) => c !== q.choices[i]);
  const base = changed ? { ...q, prompt, explanation, choices } : q;
  // Distractors first, then layout; figures last so they match the final prompt.
  return addFigureV22(fixLayoutV22(sortChoices(fixDistractorsV22(base))));
}
