import type { ExamQuestion } from "./exam-bank";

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
function anBeforeVowelSound(prompt: string): string {
  return prompt.replace(/\b([Aa]) (?=(?:8\d*|11|18)(?:[-\s]|$))/g, "$1n ");
}

export function mathWordingV22(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  const prompt = anBeforeVowelSound(joinMidSentenceRelation(dropDuplicateConstant(q.prompt)));
  const base = prompt === q.prompt ? q : { ...q, prompt };
  return sortChoices(base);
}
