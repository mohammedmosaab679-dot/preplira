import type { ExamQuestion } from "./exam-bank";

// v22-only rewrite of two shared composition templates whose answer was always 4.
// The shared templates stay untouched so older exam versions regenerate exactly.

const INVERSE_PATTERN =
  /^(.*f\(x\) = \(x − )([\d,]+)(\)² \+ )([\d,]+)( and g\(x\) = )([\d,]+)(x \+ 1\. Two distinct values of t satisfy f\(g\(t\)\) = )([\d,]+)(\..*)$/s;
const VARIANT_PATTERN =
  /^(.*f\(x\) = )([\d,]+)(x − )([\d,]+)( and g\(x\) = x²\. The equation g\(f\(x\)\) = )([\d,]+)( has .*)$/s;

// Delivered prompts break lines between sentences, so a space in a pattern matches any whitespace.
const matchPrompt = (re: RegExp, text: string) =>
  new RegExp(re.source.replace(/ /g, "\\s+"), re.flags).exec(text);
const num = (text: string | undefined) => Number((text ?? "").replace(/,/g, ""));
const fmt = (n: number) => (n >= 1000 ? n.toLocaleString("en-US") : String(n));

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function fraction(top: number, bottom: number) {
  const d = gcd(top, bottom);
  const p = top / d;
  const q = bottom / d;
  return { value: p / q, label: q === 1 ? String(p) : `${p}/${q}` };
}

type Option = { value: number; label: string };

function finish(
  q: ExamQuestion,
  prompt: string,
  answer: number,
  distractors: Option[],
  explanation: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion {
  const next: ExamQuestion = { ...q, ...extra, prompt, explanation };
  if (q.input === "number") {
    next.answer = String(answer);
    if (q.acceptedAnswers) next.acceptedAnswers = [String(answer)];
    return next;
  }
  const correct: Option = { value: answer, label: String(answer) };
  const picked: Option[] = [];
  for (const option of distractors) {
    if (option.value === answer || picked.some((p) => p.value === option.value)) continue;
    picked.push(option);
    if (picked.length === 3) break;
  }
  for (let delta = 1; picked.length < 3; delta++) {
    const value = answer + delta;
    if (!picked.some((p) => p.value === value)) picked.push({ value, label: String(value) });
  }
  const choices = [...picked, correct].sort((x, y) => x.value - y.value);
  next.choices = choices.map((c) => c.label);
  next.answer = String(choices.indexOf(correct));
  return next;
}

function fixComposition(q: ExamQuestion): ExamQuestion {
  if (q.id.includes("inverse-composition")) {
    const m = matchPrompt(INVERSE_PATTERN, q.prompt);
    if (!m) return q;
    const center = num(m[2]);
    const a = num(m[4]);
    const b = num(m[6]);
    if (![center, a, b].every((n) => Number.isInteger(n) && n > 0)) return q;
    const k = 3 + ((a + b) % 4);
    const target = k * b;
    const value = target ** 2 + a;
    const answer = 2 * k;
    const sum = fraction(2 * (center - 1), b);
    const prompt = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${m[6]}${m[7]}${fmt(value)}${m[9]}`;
    const distractors: Option[] = [
      { value: k, label: String(k) },
      { value: 2 * k * b, label: String(2 * k * b) },
      sum,
      { value: k * k, label: String(k * k) },
      { value: 4 * k, label: String(4 * k) },
    ];
    const explanation = `Since f(g(t)) = (${b}t + 1 − ${center})² + ${a} = ${fmt(value)}, we get (${b}t + 1 − ${center})² = ${fmt(target ** 2)}, so ${b}t + 1 − ${center} = ${target} or −${target}. The two values of t differ by 2(${target})/${b} = ${answer}.`;
    return finish(q, prompt, answer, distractors, explanation);
  }

  if (q.id.includes("variant-math-composition")) {
    const m = matchPrompt(VARIANT_PATTERN, q.prompt);
    if (!m) return q;
    const a = num(m[2]);
    const b = num(m[4]);
    if (![a, b].every((n) => Number.isInteger(n) && n > 0)) return q;
    const k = 2 + (b % 4);
    const value = (k * a) ** 2;
    const answer = 2 * k;
    const sum = fraction(2 * b, a);
    const prompt = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${fmt(value)}${m[7]}`;
    const distractors: Option[] = [
      { value: k, label: String(k) },
      { value: 2 * k * a, label: String(2 * k * a) },
      sum,
      { value: k * k, label: String(k * k) },
      { value: 4 * k, label: String(4 * k) },
    ];
    const explanation = `Since g(f(x)) = (${a}x − ${b})² = ${fmt(value)}, we get ${a}x − ${b} = ${k * a} or −${k * a}. The two values of x differ by 2(${k * a})/${a} = ${answer}.`;
    return finish(q, prompt, answer, distractors, explanation);
  }

  return q;
}

const int = (n: number) => ({ value: n, label: String(n) });
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));

function fixSlope(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("math-slope-") || q.id.includes("variant-math-slope")) return q;
  const m = matchPrompt(
    /^(.*passes through \()([\d,]+), ([\d,]+)(\) and \()([\d,]+), ([\d,]+)(\)\..*)$/s,
    q.prompt,
  );
  if (!m) return q;
  const x1 = num(m[2]);
  const y1 = num(m[3]);
  const x2 = num(m[5]);
  const run = x2 - x1;
  if (!(run > 0)) return q;
  const slope = 1 + (x1 % 5);
  const rise = slope * run;
  const prompt = `${m[1]}${m[2]}, ${m[3]}${m[4]}${m[5]}, ${fmt(y1 + rise)}${m[7]}`;
  const distractors = [fraction(run, rise), int(rise), int(slope + 1), int(slope + run)];
  const explanation = `Slope = change in y / change in x = ${rise}/${run} = ${slope}.`;
  return finish(q, prompt, slope, distractors, explanation);
}

function fixConditionalReversal(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("conditional-reversal")) return q;
  const m = matchPrompt(
    /^(.*?)([\d,]+)( of the respondents ride the bus at least once a week\. Of these riders, )([\d,]+)( buy a monthly pass\. Another )([\d,]+)( respondents buy a monthly pass but ride the bus less than once a week\. If there are )([\d,]+)( respondents in total.*)$/s,
    q.prompt,
  );
  if (!m) return q;
  const riders = num(m[2]);
  const p = num(m[4]);
  const q2 = riders - p;
  if (!(q2 > 0) || num(m[6]) !== p) return q;
  const options = [
    { pct: 10, mult: 10 },
    { pct: 20, mult: 5 },
    { pct: 25, mult: 4 },
    { pct: 50, mult: 2 },
  ];
  const pick = options[(p + 2 * q2) % 4]!;
  const withoutPass = pick.mult * q2;
  const total = withoutPass + 2 * p;
  const prompt = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${m[6]}${m[7]}${fmt(total)}${m[9]}`;
  const pct = pick.pct;
  const distractors = [int(100 - pct), int(2 * pct), int(pct + 25), int(pct + 10)];
  const explanation = `There are ${fmt(total)} − ${2 * p} = ${fmt(withoutPass)} respondents without a monthly pass. Of those, ${riders} − ${p} = ${q2} ride the bus at least once a week. The denominator is the group without a pass, so the percentage is ${q2}/${fmt(withoutPass)} = ${pct}%.`;
  return finish(q, prompt, pct, distractors, explanation);
}

function fixTwoGroupsMedian(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("two-groups-median")) return q;
  const delivered = matchPrompt(
    /^(.*?the value )([\d,]+)( appears )([\d,]+)( times, the value )([\d,]+)( appears [\d,]+ times, and the value )([\d,]+)( appears [\d,]+ times\. Each of the )([\d,]+)( greatest values is then replaced by )([\d,]+)(\..*)$/s,
    q.prompt,
  );
  const original = matchPrompt(
    /^(.*?contains )([\d,]+)( copies of )([\d,]+)(, [\d,]+ copies of )([\d,]+)(, and [\d,]+ copies of )([\d,]+)(\. The greatest .*)$/s,
    q.prompt,
  );
  let a: number;
  let b: number;
  let top: number;
  let build: (middle: number) => string;
  if (delivered) {
    b = num(delivered[2]);
    a = num(delivered[4]);
    top = num(delivered[8]);
    build = (mid) =>
      `${delivered[1]}${delivered[2]}${delivered[3]}${delivered[4]}${delivered[5]}${mid}${delivered[7]}${delivered[8]}${delivered[9]}${delivered[10]}${delivered[11]}${delivered[12]}${delivered[13]}`;
  } else if (original) {
    a = num(original[2]);
    b = num(original[4]);
    top = num(original[8]);
    build = (mid) =>
      `${original[1]}${original[2]}${original[3]}${original[4]}${original[5]}${mid}${original[7]}${original[8]}${original[9]}`;
  } else return q;
  if (top !== b + 20) return q;
  const gap = 3 + ((a + b) % 9);
  const prompt = build(b + gap);
  const distractors = [int(gap + 1), int(20 - gap), int(20), int(gap + 2), int(gap - 1)];
  const explanation = `The median originally falls in the block of ${b + gap}s. After the ${a} greatest values are replaced by ${b - 1}, the set begins with ${a} copies of ${b - 1} and ${a} copies of ${b}, so the median is now ${b}. The median decreases by ${b + gap} − ${b} = ${gap}.`;
  return finish(q, prompt, gap, distractors, explanation);
}

function fixRangeQuadratic(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("variant-math-range-quadratic")) return q;
  const m = matchPrompt(
    /^(.*?h\(t\) = \(t − )([\d,]+)(\)² − )([\d,]+)(, the domain is | for )(−?[\d,]+)( ≤ t ≤ )([\d,]+)(\..*)$/s,
    q.prompt,
  );
  if (!m) return q;
  const a = num(m[2]);
  const b = num(m[4]);
  const far = 4 + ((a + b) % 5);
  const near = far - 2;
  const prompt = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${signed(a - near)}${m[7]}${fmt(a + far)}${m[9]}`;
  const answer = far * far;
  const distractors = [
    int(near * near),
    int(far),
    int(4 * far - 4),
    int((near + far) ** 2),
    int(2 * far),
  ];
  const explanation = `The minimum is at the vertex t = ${a}, where h = −${b}. The farther endpoint, t = ${a + far}, is ${far} units from the vertex, so h rises by ${far}² = ${answer}. The difference between the maximum and minimum is ${answer}.`;
  return finish(q, prompt, answer, distractors, explanation);
}

function fixRatioLinear(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("variant-math-ratio-linear")) return q;
  const delivered = matchPrompt(
    /^(Machine A has already processed )([\d,]+)( parts and processes )([\d,]+)( more each minute\. Machine B has already processed )([\d,]+)( parts and processes )([\d,]+)( more each minute\..*)$/s,
    q.prompt,
  );
  const original = matchPrompt(
    /^(Machine A already processed )([\d,]+)( parts and processes )([\d,]+)( more per minute\..*?B instead starts with )([\d,]+)( parts and processes )([\d,]+)( more per minute\?.*)$/s,
    q.prompt,
  );
  const m = delivered ?? original;
  if (!m) return q;
  const a = num(m[2]);
  const b = num(m[4]);
  if (num(m[8]) !== b) return q;
  const k = 1 + ((a + b) % 6);
  const start = 2 * a + k * b;
  const prompt = `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${fmt(start)}${m[7]}${m[8]}${m[9]}`;
  const distractors = [int(k + 1), int(2 * k), int(k * b), int(k + 2), int(k - 1)];
  const explanation = `Set ${fmt(start)} + ${b}t = 2(${a} + ${b}t). The right side is ${fmt(2 * a)} + ${2 * b}t, so subtracting ${fmt(2 * a)} + ${b}t from both sides gives ${fmt(k * b)} = ${b}t, and t = ${k}.`;
  return finish(q, prompt, k, distractors, explanation);
}

function fixExponentialCrossing(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("variant-math-exponential-crossing")) return q;
  const m = matchPrompt(
    /^(The functions f and g are defined by f\(t\) = )([\d,]+)( · 4ᵗ and g\(t\) = )([\d,]+)( · 2ᵗ \+ [\d,]+\. For what value of t does f\(t\) = g\(t\) − [\d,]+\?.*)$/s,
    q.prompt,
  );
  if (!m) return q;
  const a = num(m[2]);
  const b = /\+ ([\d,]+)\./.exec(q.prompt)?.[1];
  const k = 1 + ((a + num(b)) % 5);
  const coefficient = 2 ** k * a;
  const prompt = `${m[1]}${m[2]}${m[3]}${fmt(coefficient)}${m[5]}`;
  const distractors = [int(2 ** k), int(k + 1), int(2 * k), int(k - 1), int(k + 2)];
  const explanation = `After subtracting the constant, ${a} · 4ᵗ = ${fmt(coefficient)} · 2ᵗ. Dividing both sides by ${a} · 2ᵗ gives 2ᵗ = ${2 ** k}, so t = ${k}.`;
  return finish(q, prompt, k, distractors, explanation);
}

function fixDiscriminant(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("discriminant-count")) return q;
  const m = matchPrompt(/^(.*?x² \+ )([\d,]+)(x \+ )([\d,]+)( = 0.*)$/s, q.prompt);
  if (!m) return q;
  const b = num(m[2]);
  const c = num(m[4]);
  if (b % 2 !== 0 || (b + c) % 3 !== 0) return q;
  const one = q.input === "number" ? -1 : q.choices.indexOf("1");
  if (q.input !== "number" && one < 0) return q;
  const newC = (b * b) / 4;
  const prompt = `${m[1]}${m[2]}${m[3]}${newC}${m[5]}`;
  const explanation = `The discriminant is ${b}² − 4(${newC}) = 0, so there is 1 solution.`;
  return {
    ...q,
    prompt,
    explanation,
    answer: q.input === "number" ? "1" : String(one),
    ...(q.acceptedAnswers ? { acceptedAnswers: ["1"] } : {}),
  };
}

function fixFrequencyMedian(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("satfam~v11-frequency-median")) return q;
  const m = matchPrompt(
    /^(.*each of )([\d,]+)( families\. What is the median number of pets\?.*)$/s,
    q.prompt,
  );
  const fig = q.figure;
  if (!m || !fig || fig.kind !== "table" || fig.rows.length !== 4) return q;
  const n = num(m[2]);
  if (n % 2 !== 1 || n < 9) return q;
  const s = (n - 1) / 2;
  const median = 1 + (s % 4);
  const before = median - 1;
  const after = 4 - median;
  const lo = before ? Math.max(before, Math.floor(((s - 1) * before) / 3)) : 0;
  const hi = after ? Math.max(after, Math.floor(((s - 1) * after) / 3)) : 0;
  const split = (total: number, parts: number) =>
    Array.from(
      { length: parts },
      (_, i) => Math.floor(total / parts) + (i < total % parts ? 1 : 0),
    );
  const freq = [...split(lo, before), n - lo - hi, ...split(hi, after)];
  if (freq.some((f) => f < 1)) return q;
  const rows = fig.rows.map((row, i) => ({ ...row, values: [freq[i]!] }));
  const cumulative = freq.slice(0, median).reduce((x, y) => x + y, 0);
  const distractors = [
    fraction(5, 2),
    int(n),
    int(median + 1),
    int(median - 1),
    int(median + 2),
  ].filter((o) => o.value >= 1 && (o.value <= 4 || o.value === n || o.label.includes("/")));
  const mid = (n + 1) / 2;
  const nth = `${mid}${mid % 100 >= 11 && mid % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][mid % 10] ?? "th")}`;
  const explanation = `The middle of ${n} values is the ${nth} value. The first ${median} row${median > 1 ? "s total" : " totals"} ${cumulative} families, which reaches the ${nth} value, so the median is ${median}.`;
  return finish(q, `${m[1]}${m[2]}${m[3]}`, median, distractors, explanation, {
    figure: { ...fig, rows },
  });
}

const FIXES = [
  fixComposition,
  fixSlope,
  fixConditionalReversal,
  fixTwoGroupsMedian,
  fixFrequencyMedian,
  fixRangeQuadratic,
  fixRatioLinear,
  fixExponentialCrossing,
  fixDiscriminant,
];

export function fixConstantAnswersV22(q: ExamQuestion): ExamQuestion {
  for (const fix of FIXES) {
    const next = fix(q);
    if (next !== q) return next;
  }
  return q;
}

export const fixCompositionV22 = fixConstantAnswersV22;
