import type { ExamQuestion } from "./exam-bank";

// Realism v22 round 5 (Claude): wording and distractor fixes from the joint rating after round 4.
// Shared templates stay untouched so older versions regenerate exactly. Each fix reads the
// numbers from the delivered prompt, recomputes the key, and leaves the item alone if anything
// fails to parse or the recomputed key does not match.

/** A choice; `why` names the mistake that leads to a wrong one. */
type Option = { value: number; label: string; why?: string | undefined };

const match = (re: RegExp, text: string) =>
  new RegExp(re.source.replace(/ /g, String.raw`\s+`), re.flags).exec(text.trim());
const toNum = (s: string | undefined) => Number((s ?? "").replace(/,/g, "").replace(/−/g, "-"));
const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}
function choiceValue(text: string): number {
  const t = text.replace(/,/g, "").replace(/−/g, "-");
  const root = /^(\d*)√(\d+)$/.exec(t);
  if (root) return Number(root[1] || 1) * Math.sqrt(Number(root[2]));
  const [a, b] = t.split("/");
  return b === undefined ? Number(a) : Number(a) / Number(b);
}
function keyValue(q: ExamQuestion): number {
  // Typed answers may be fractions such as "295/4".
  return choiceValue(q.input === "choice" ? (q.choices[Number(q.answer)] ?? "") : q.answer);
}
const int = (n: number, why?: string): Option => ({
  value: n,
  label: n < 0 ? `−${-n}` : String(n),
  why,
});

/** The first three valid named mistakes: positive, whole when the key is whole, all different. */
function pickMistakes(correct: Option, mistakes: Option[]): Option[] {
  const picked: Option[] = [];
  for (const m of mistakes) {
    if (!Number.isFinite(m.value) || m.value <= 0 || same(m.value, correct.value)) continue;
    if (Number.isInteger(correct.value) && !m.label.includes("√") && !Number.isInteger(m.value))
      continue;
    if (picked.some((p) => same(p.value, m.value))) continue;
    picked.push(m);
    if (picked.length === 3) break;
  }
  return picked;
}

/** Key plus three named mistakes, sorted by value. `explain` gets the mistakes actually used. */
function withChoices(
  q: ExamQuestion,
  correct: Option,
  mistakes: Option[],
  extra: Partial<ExamQuestion> = {},
  explain?: (picked: Option[]) => string,
): ExamQuestion {
  const picked = pickMistakes(correct, mistakes);
  const choice = q.input === "choice" && picked.length === 3;
  const explanation = explain?.(choice ? picked : []);
  const more = { ...extra, ...(explanation ? { explanation } : {}) };
  if (!choice) return { ...q, ...more };
  const all = [...picked, correct].sort((a, b) => a.value - b.value);
  return { ...q, ...more, choices: all.map((o) => o.label), answer: String(all.indexOf(correct)) };
}
const named = (picked: Option[]) => picked.map((o) => `${o.label} ${o.why}`).join("; ");

/** a√b in simplest form (b square-free), or an integer. */
function radical(n: number): Option {
  let outside = 1,
    inside = n;
  for (let f = 2; f * f <= inside; f++)
    while (inside % (f * f) === 0) {
      inside /= f * f;
      outside *= f;
    }
  const label = inside === 1 ? String(outside) : `${outside === 1 ? "" : outside}√${inside}`;
  return { value: Math.sqrt(n), label };
}

// 1. Money answer shown as a fraction (295/4): dollars are written as decimals (73.75).
const PIES =
  /sold (\d+) pies for \$([\d,]+)\. Each pie cost \$(\d+) before noon and half as much afterward\./;
const dollars = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2));
function fixPieDollars(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("half-price-after-noon")) return q;
  const m = match(PIES, q.prompt);
  if (!m) return q;
  const [n, revenue, p] = [toNum(m[1]), toNum(m[2]), toNum(m[3])];
  const early = (2 * revenue) / p - n,
    late = n - early;
  const key = (p * (2 * early - late)) / 8;
  if (!Number.isInteger(early) || late <= 0 || !same(keyValue(q), key)) return q;
  if (q.input !== "choice") {
    const answer = dollars(key);
    if (answer === q.answer) return q;
    const accepted = new Set([...(q.acceptedAnswers ?? []), q.answer, String(key)]);
    accepted.delete(answer);
    return { ...q, answer, acceptedAnswers: [...accepted] };
  }
  const choices = q.choices.map((c) => dollars(choiceValue(c)));
  return choices.every((c, i) => c === q.choices[i]) ? q : { ...q, choices };
}

// 2. "Ratio 2 to 4" is written in lowest terms, and the filler choice becomes a named mistake.
const PAINT =
  /^A painter has (\d+) liters of green paint made by mixing blue and yellow paint in the ratio (\d+) to (\d+)\. ([^.]+\.) Adding (\d+) liters of pure blue paint then gives equal amounts of blue and yellow\. How many liters were poured away\?$/;
function fixPaintRatio(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("paint-parts")) return q;
  const m = match(PAINT, q.prompt);
  if (!m) return q;
  const [total, p0, q0, add] = [toNum(m[1]), toNum(m[2]), toNum(m[3]), toNum(m[5])];
  const g = gcd(p0, q0),
    [p, r] = [p0 / g, q0 / g];
  if (r <= p) return q;
  const t = add / (r - p),
    left = (p + r) * t,
    removed = total - left;
  if (!(removed > 0) || !same(keyValue(q), removed)) return q;
  const prompt = `A painter has ${total} liters of green paint made by mixing blue and yellow paint in the ratio ${p} to ${r}. ${m[4]} Adding ${add} liters of pure blue paint then gives equal amounts of blue and yellow. How many liters were poured away?`;
  const solve = `The paint left has ${p}t liters of blue and ${r}t liters of yellow. Adding ${add} liters of blue makes them equal, so ${p}t + ${add} = ${r}t and t = ${t}. That leaves ${p + r}(${t}) = ${left} liters, so ${total} − ${left} = ${removed} liters were poured away.`;
  return withChoices(
    q,
    int(removed),
    [
      int(left, "is the paint left, not the paint poured away"),
      int(removed + add, "adds the new blue paint to the amount poured away"),
      int(total - add, "subtracts the added blue paint from the original amount"),
      int(r * t, "is only the yellow paint left"),
    ],
    { prompt },
    (picked) => (picked.length ? `${solve} ${named(picked)}.` : solve),
  );
}

// 3. k was named as a constant before it appeared. v22 uses the College Board identity format.
const SQUARE = /\(x \+ (\d+)\)\(x² \+ bx \+ c\)[^.]*\. The result is x³ \+ (\d+)x \+ k\b/;
function fixMissingSquare(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("missing-square-term")) return q;
  const m = match(SQUARE, q.prompt);
  if (!m) return q;
  const [a, mm] = [toNum(m[1]), toNum(m[2])];
  const c = mm + a * a;
  if (!same(keyValue(q), a * c)) return q;
  const prompt = `(x + ${a})(x² + bx + c) = x³ + ${mm}x + k\nIn the given equation, b, c, and k are constants, and the equation is true for all values of x. What is the value of k?`;
  return { ...q, prompt };
}

// 4. A quotient-and-remainder puzzle reads like a contest item; v22 asks the same linear system
// in a College Board context.
const REMAINDER =
  /^The sum of two positive integers is (\d+)\. When three times the greater integer is divided by the lesser integer, the quotient is (\d+) and the remainder is (\d+)\. What is the lesser integer\?$/;
function fixQuotientRemainder(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("quotient-and-remainder")) return q;
  const m = match(REMAINDER, q.prompt);
  if (!m) return q;
  const [sum, k, extra] = [toNum(m[1]), toNum(m[2]), toNum(m[3])];
  const fewer = (3 * sum - extra) / (k + 3),
    more = sum - fewer;
  if (!Number.isInteger(fewer) || !same(keyValue(q), fewer)) return q;
  const prompt = `A school bought ${sum} tickets in all for a concert and a play. Three times the number of concert tickets is ${extra} more than ${k} times the number of play tickets. How many play tickets did the school buy?`;
  const solve = `Let c be the number of concert tickets and p the number of play tickets. Then c + p = ${sum} and 3c = ${k}p + ${extra}. Substituting c = ${sum} − p gives ${3 * sum} − 3p = ${k}p + ${extra}, so ${k + 3}p = ${3 * sum - extra} and p = ${fewer}.`;
  return withChoices(
    q,
    int(fewer),
    [
      int(more, "is the number of concert tickets"),
      int((3 * sum + extra) / (k + 3), `adds ${extra} instead of subtracting it`),
      int((sum - extra) / (k + 1), "forgets to multiply the concert tickets by 3"),
      int((3 * sum - extra) / k, "drops the 3p term when collecting p"),
      int(sum - extra, `subtracts ${extra} from the total and stops`),
    ],
    { prompt },
    (picked) =>
      `${solve} ${picked.length ? named(picked) : `${more} is the number of concert tickets`}.`,
  );
}

// 5. Hypotenuse: 32/37/40 are near misses, not mistakes. Use adding the legs, subtracting the
// squares, and forgetting the square root.
const HYPOTENUSE =
  /^A right triangle has legs of lengths (\d+) and (\d+)\. What is the length of its hypotenuse\?$/;
function fixHypotenuse(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice") return q;
  const m = match(HYPOTENUSE, q.prompt);
  if (!m) return q;
  const [a, b] = [toNum(m[1]), toNum(m[2])];
  const c = Math.sqrt(a * a + b * b);
  if (!Number.isInteger(c) || !same(keyValue(q), c) || a === b) return q;
  const diff = { ...radical(Math.abs(b * b - a * a)), why: "subtracts the squares of the legs" };
  // Round 6: a radical among whole choices stood out. When the legs add to a perfect square, use
  // the root of their sum (the legs added without being squared) instead.
  const rootSum = Math.sqrt(a + b);
  const unsquared = Number.isInteger(rootSum)
    ? [int(rootSum, `takes the square root of ${a} + ${b} without squaring the legs`)]
    : [];
  const solve = `By the Pythagorean theorem, c² = ${a}² + ${b}² = ${a * a + b * b}, so c = ${c}.`;
  return withChoices(
    q,
    int(c),
    [
      int(a + b, "adds the legs"),
      int(c * c, "forgets to take the square root"),
      ...unsquared,
      diff,
    ],
    {},
    (picked) => (picked.length === 3 ? `${solve} ${named(picked)}.` : q.explanation),
  );
}

// 6. Rectangle area: add the perimeter (58) and the sum of the sides instead of off-by-one areas.
const RECTANGLE =
  /^A rectangle is (\d+) meters wide and (\d+) meters long\. What is the area, in square meters\?$/;
function fixRectangleArea(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice") return q;
  const m = match(RECTANGLE, q.prompt);
  if (!m) return q;
  const [w, l] = [toNum(m[1]), toNum(m[2])];
  if (!same(keyValue(q), w * l)) return q;
  const solve = `The area is width times length: ${w} × ${l} = ${w * l} square meters.`;
  // Round 6: the figure restated the prose. Now only the figure gives the side lengths.
  const prompt =
    "The figure shows a rectangle with its side lengths in meters. What is the area of the rectangle, in square meters?";
  const figure: ExamQuestion["figure"] = { kind: "rectangle", length: String(l), width: String(w) };
  return withChoices(
    q,
    int(w * l),
    [
      int(2 * (w + l), "is the perimeter"),
      int(w + l, "adds the width and the length"),
      int(2 * w * l, "doubles the area"),
    ],
    { prompt, figure },
    (picked) => (picked.length === 3 ? `${solve} ${named(picked)}.` : q.explanation),
  );
}

// 7. Residual: the prompt gave the plotted height, so the scatterplot did no work. v22 asks the
// student to read it: the point sits on a gridline (every 5 units) and the prompt omits it.
const RESIDUAL =
  /For the data point (whose [^,]+? is ([\d.]+)|that represents (?:an? )?[a-z ]*?([\d.]+) [a-z ]+?), the actual ([a-z ]+?) is ([\d.]+)\. What is the actual ([a-z ]+?) minus the ([a-z ]+?) predicted by the line of best fit\?$/;
function fixResidualReading(q: ExamQuestion): ExamQuestion {
  if (q.input !== "number" || q.figure?.kind !== "scatter" || q.figure.yStep) return q;
  const m = match(RESIDUAL, q.prompt);
  if (!m) return q;
  const fig = q.figure;
  const x = toNum(m[2] ?? m[3]),
    y = toNum(m[5]);
  const at = fig.points.findIndex(([px, py]) => px === x && py === y);
  if (at < 0 || fig.points.filter(([px]) => px === x).length !== 1) return q;
  const predicted = fig.slope * x + fig.intercept;
  if (!same(keyValue(q), y - predicted)) return q;
  const step = 5,
    near = Math.round(y / step) * step;
  const read = [near, near + step, near - step].find(
    (v) => v > 0 && !same(v, predicted) && Math.abs(v - y) <= step,
  );
  if (read === undefined) return q;
  const residual = Number((read - predicted).toFixed(2));
  const points = fig.points.map(([px, py], i) => [px, i === at ? read : py] as [number, number]);
  const prompt = q.prompt
    .trim()
    .replace(
      new RegExp(RESIDUAL.source.replace(/ /g, String.raw`\s+`)),
      (_all, point: string, _a, _b, ys: string) =>
        `For the data point ${point}, what is the actual ${ys} minus the ${ys} predicted by the line of best fit?`,
    );
  if (prompt === q.prompt.trim()) return q;
  const explanation = `The graph shows the point at x = ${x} with an actual value of ${read}. The line predicts ${fig.slope}(${x}) + ${fig.intercept} = ${predicted}, so the difference is ${read} − ${predicted} = ${residual}.`;
  return {
    ...q,
    prompt,
    explanation,
    answer: String(residual),
    ...(q.acceptedAnswers ? { acceptedAnswers: [String(residual)] } : {}),
    figure: { ...fig, points, yStep: step },
  };
}

const FIXES = [
  fixPieDollars,
  fixPaintRatio,
  fixMissingSquare,
  fixQuotientRemainder,
  fixHypotenuse,
  fixRectangleArea,
  fixResidualReading,
];

export function fixRound5V22(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  for (const fix of FIXES) {
    const next = fix(q);
    if (next !== q) return next;
  }
  return q;
}
