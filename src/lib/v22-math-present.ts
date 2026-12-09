import type { ExamQuestion } from "./exam-bank";

// Realism v22 round 4 (Claude): presentation fixes found by the joint rating. Shared templates stay
// untouched so older versions regenerate exactly; each fix recomputes the key from the delivered
// prompt and leaves the item alone if anything fails to parse or check.

type Option = { value: number; label: string };

// Delivered prompts may break lines between sentences, so a space matches any whitespace.
const match = (re: RegExp, text: string) =>
  new RegExp(re.source.replace(/ /g, String.raw`\s+`), re.flags).exec(text.trim());
const toNum = (s: string | undefined) => Number((s ?? "").replace(/,/g, "").replace(/−/g, "-"));
const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));
function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}
function frac(top: number, bottom: number): Option {
  const d = gcd(top, bottom) * (bottom < 0 ? -1 : 1);
  const [p, q] = [top / d, bottom / d];
  return { value: p / q, label: q === 1 ? signed(p) : `${signed(p)}/${q}` };
}
const int = (n: number): Option => ({ value: n, label: signed(n) });
/** Numeric value of a plain choice such as "−2/3", "1,200" or "0.14". */
const four = (m: RegExpExecArray, from: number) =>
  [0, 1, 2, 3].map((i) => toNum(m[from + i])) as [number, number, number, number];
function choiceValue(text: string): number {
  const [a, b] = text.replace(/,/g, "").replace(/−/g, "-").split("/");
  return b === undefined ? Number(a) : Number(a) / Number(b);
}
function keyValue(q: ExamQuestion): number {
  return q.input === "choice" ? choiceValue(q.choices[Number(q.answer)] ?? "") : toNum(q.answer);
}

/** Key plus exactly three named mistakes; never pads, so no choice is a filler. */
function withChoices(
  q: ExamQuestion,
  correct: Option,
  mistakes: Option[],
  extra: Partial<ExamQuestion>,
): ExamQuestion {
  if (q.input !== "choice") {
    const answer = correct.label.replace("−", "-");
    return {
      ...q,
      ...extra,
      answer,
      ...(q.acceptedAnswers ? { acceptedAnswers: [answer] } : {}),
    };
  }
  const picked: Option[] = [];
  for (const m of mistakes) {
    if (!Number.isFinite(m.value) || same(m.value, correct.value)) continue;
    if (picked.some((p) => same(p.value, m.value))) continue;
    picked.push(m);
    if (picked.length === 3) break;
  }
  if (picked.length < 3) return q;
  const all = [...picked, correct].sort((a, b) => a.value - b.value);
  return { ...q, ...extra, choices: all.map((o) => o.label), answer: String(all.indexOf(correct)) };
}

// 1. "g(f(x)) = f(g(x)) + k for every x" is a contest identity. v22 asks the College Board
// composition question instead: solve g(f(t)) = N for t, from the same two functions.
const ORDER =
  /^Let f\(x\) = \(x \+ (\d+)\)\/(\d+) and g\(x\) = (\d+)x − (\d+)\. For every real number x, g\(f\(x\)\) = f\(g\(x\)\) \+ k, where k is a constant\. What is the value of k\?$/;
function fixOrderOfFunctions(q: ExamQuestion): ExamQuestion {
  if (!q.id.includes("v13-order-of-functions")) return q;
  const m = match(ORDER, q.prompt);
  if (!m) return q;
  const [a, b, c, d] = four(m, 1);
  if (![a, b, c, d].every((n) => Number.isInteger(n) && n > 0)) return q;
  // The original key, checked so a changed template is never rewritten blindly.
  if (!same(keyValue(q), (a * (c - 1) - d * (b - 1)) / b)) return q;
  const f = (x: number) => (x + a) / b;
  const g = (x: number) => c * x - d;
  // Round 6: solving for t was one short inverse procedure. v22 asks for f(g(t)), so the student
  // also has to compose in the other order. Needs whole f(t) and f(g(t)); otherwise the round-4 ask.
  for (let t = 1; t <= 4 * b + a; t++) {
    if ((t + a) % b !== 0 || (g(t) + a) % b !== 0) continue;
    const inner = f(t);
    const target = g(inner);
    const key = f(g(t));
    if (inner === t || target <= 0 || g(t) <= 0 || [t, inner, g(t), target].includes(key)) continue;
    const mistakes = [
      { ...int(g(t)), why: `is g(t), before f is applied` },
      { ...int(t), why: `is t itself` },
      { ...int(inner), why: `is f(t), the inner value of g(f(t))` },
    ];
    if (new Set(mistakes.map((o) => o.value)).size !== 3) continue;
    const prompt = `The functions f and g are defined by f(x) = (x + ${a})/${b} and g(x) = ${c}x − ${d}. If g(f(t)) = ${target}, what is the value of f(g(t))?`;
    const explanation = `g(f(t)) = ${c}·f(t) − ${d} = ${target}, so f(t) = ${inner}. Then (t + ${a})/${b} = ${inner}, so t = ${t}. Now g(${t}) = ${g(t)} and f(${g(t)}) = (${g(t)} + ${a})/${b} = ${key}. ${mistakes.map((o) => `${o.label} ${o.why}`).join("; ")}.`;
    const next = withChoices(q, int(key), mistakes, { prompt, explanation });
    if (next !== q) return next;
  }
  // When f(g(t)) is never whole, ask for g(t): t must still be found through both functions.
  for (let t = 1; t <= 4 * b + a; t++) {
    if ((t + a) % b !== 0) continue;
    const inner = f(t);
    const target = g(inner);
    const key = g(t);
    if (inner === t || target <= 0 || key <= 0) continue;
    const mistakes = [
      { ...int(target), why: `is g(f(t)), not g(t)` },
      { ...int(t), why: `is t itself` },
      { ...int(inner), why: `is f(t)` },
    ];
    if (new Set([key, ...mistakes.map((o) => o.value)]).size !== 4) continue;
    const prompt = `The functions f and g are defined by f(x) = (x + ${a})/${b} and g(x) = ${c}x − ${d}. If g(f(t)) = ${target}, what is the value of g(t)?`;
    const explanation = `g(f(t)) = ${c}·f(t) − ${d} = ${target}, so f(t) = ${inner}. Then (t + ${a})/${b} = ${inner}, so t = ${t}, and g(${t}) = ${c}(${t}) − ${d} = ${key}. ${mistakes.map((o) => `${o.label} ${o.why}`).join("; ")}.`;
    const next = withChoices(q, int(key), mistakes, { prompt, explanation });
    if (next !== q) return next;
  }
  for (let t = 1; t <= 4 * b + a; t++) {
    if ((t + a) % b !== 0) continue;
    const inner = f(t);
    const target = g(inner);
    if (inner === t || target <= 0) continue;
    const mistakes = [
      int(inner), // solved g(u) = N for u = f(t) and stopped
      frac(b * target + d - a, c), // reversed the order: solved f(g(t)) = N
      int(inner - a), // ignored the division by b in f
      int(t + a), // stopped at t + a
    ];
    const prompt = `The functions f and g are defined by f(x) = (x + ${a})/${b} and g(x) = ${c}x − ${d}. If g(f(t)) = ${target}, what is the value of t?`;
    const explanation = `g(f(t)) = ${c}·f(t) − ${d} = ${target}, so f(t) = ${inner}. Then (t + ${a})/${b} = ${inner}, so t + ${a} = ${b * inner} and t = ${t}.`;
    const next = withChoices(q, int(t), mistakes, { prompt, explanation });
    if (next !== q) return next;
  }
  return q;
}

// 2a. "the y-intercept ... plus the coefficient": an intercept is a point. Ask for b + c instead.
const INTERCEPT =
  /^The function h is defined by h\(x\) = \((\d+)x − (\d+)\)\(x \+ (\d+)\) − (\d+)x\. What is the y-intercept of the graph of y = h\(x\) plus the coefficient of x in h\(x\)\?$/;
function fixInterceptSum(q: ExamQuestion): ExamQuestion {
  const m = match(INTERCEPT, q.prompt);
  if (!m) return q;
  const [A, B, C, D] = four(m, 1);
  const linear = A * C - B - D;
  const constant = -B * C;
  if (!same(keyValue(q), linear + constant)) return q;
  const prompt = `The function h is defined by h(x) = (${A}x − ${B})(x + ${C}) − ${D}x. When h(x) is written in the form ax² + bx + c, where a, b, and c are constants, what is the value of b + c?`;
  const explanation = `Expanding gives h(x) = ${A}x² ${linear < 0 ? "−" : "+"} ${Math.abs(linear)}x − ${-constant}, so b = ${signed(linear)} and c = ${signed(constant)}. Then b + c = ${signed(linear + constant)}.`;
  return { ...q, prompt, explanation };
}

// 2b. "What is the value of 100b?" is contrived; ask for b, with named mistakes.
const GROWTH =
  /^(A function of the form f\(t\) = [\d,]+\(b\^t\) models a quantity that increases by (\d+)% each year, where b is a positive constant and t is the number of years\.) What is the value of 100b\?$/;
function fixGrowthFactor(q: ExamQuestion): ExamQuestion {
  const m = match(GROWTH, q.prompt);
  if (!m) return q;
  const p = Number(m[2]);
  if (!(p > 0 && p < 100) || !same(keyValue(q), 100 + p)) return q;
  const dec = (n: number): Option => ({ value: n, label: String(Number(n.toFixed(4))) });
  const prompt = `${m[1]!.replace(/\s+/g, " ")} What is the value of b?`;
  const explanation = `An increase of ${p}% each year multiplies the quantity by 1 + ${dec(p / 100).label} = ${dec(1 + p / 100).label}, so b = ${dec(1 + p / 100).label}.`;
  return withChoices(
    q,
    dec(1 + p / 100),
    [
      dec(p / 100), // used the rate, not the growth factor
      dec(1 - p / 100), // treated the increase as a decrease
      int(p), // used the percent itself
    ],
    { prompt, explanation },
  );
}

// 2c. The rescaled exponential model never said what t is.
const UNITS =
  /When time is measured in units of (\d+) hours, the model is Q = ([\d,]+) · k\^t(?:, where k is a constant)?\./;
function fixTimeUnits(q: ExamQuestion): ExamQuestion {
  const m = match(UNITS, q.prompt);
  if (!m) return q;
  const prompt = q.prompt.replace(
    new RegExp(UNITS.source.replace(/ /g, String.raw`\s+`)),
    `The same quantity is also modeled by Q = ${m[2]} · k^t, where t is the number of ${m[1]}-hour periods and k is a constant.`,
  );
  return prompt === q.prompt ? q : { ...q, prompt };
}

// 3a. Cube from surface area: a filler such as 37 (added when s² = 6s) becomes the side length.
const CUBE =
  /^The total surface area of a cube is ([\d,]+) square inches\. What is the volume of the cube, in cubic inches\?$/;
function fixCubeChoices(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice") return q;
  const m = match(CUBE, q.prompt);
  if (!m) return q;
  const s = Math.sqrt(toNum(m[1]) / 6);
  if (!Number.isInteger(s) || !same(keyValue(q), s ** 3)) return q;
  const natural = [s * s, 6 * s, 2 * s ** 3, s, 3 * s * s];
  const values = q.choices.map(choiceValue);
  const spare = [s, 3 * s * s].filter((v) => !values.some((x) => same(x, v)));
  let changed = false;
  const choices = q.choices.map((c, i) => {
    if (i === Number(q.answer) || natural.some((v) => same(v, values[i]!))) return c;
    const add = spare.shift();
    if (add === undefined) return c;
    changed = true;
    return String(add);
  });
  if (!changed) return q;
  const key = q.choices[Number(q.answer)]!;
  choices.sort((a, b) => choiceValue(a) - choiceValue(b));
  return { ...q, choices, answer: String(choices.indexOf(key)) };
}

// 3b. Linked 30-60-90 triangle: 6s² is no mistake; the longer leg (altitude × √3) is.
const LINKED =
  /^An equilateral triangle has side length (\d+)√3\. Its altitude is also the shorter leg of a second right triangle whose acute angles measure 30° and 60°\. What is the hypotenuse length of the second triangle\?$/;
function fixLinkedChoices(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice") return q;
  const m = match(LINKED, q.prompt);
  if (!m || Number(m[1]) % 2 !== 0) return q;
  const s = Number(m[1]) / 2;
  if (!same(keyValue(q), 6 * s)) return q;
  const at = q.choices.findIndex(
    (c, i) => i !== Number(q.answer) && same(choiceValue(c), 6 * s * s),
  );
  if (at < 0) return q;
  // sortChoices in v22-math.ts reorders the radical afterwards.
  return { ...q, choices: q.choices.map((c, i) => (i === at ? `${3 * s}√3` : c)) };
}

// 3c. Line through the midpoint: midpoint y + 3 is no mistake; the segment's own slope is.
const MIDPOINT =
  /^A line (?:with x-intercept \((−?\d+), 0\) passes|in the xy-plane passes through \((−?\d+), 0\) and) through the midpoint of the segment with endpoints \((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)\. What is the slope of the line\?$/;
function fixMidpointChoices(q: ExamQuestion): ExamQuestion {
  if (q.input !== "choice") return q;
  const m = match(MIDPOINT, q.prompt);
  if (!m) return q;
  const p = toNum(m[1] ?? m[2]);
  const [x1, y1, x2, y2] = four(m, 3);
  const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
  if (same(mx, p) || x1 === x2 || !same(keyValue(q), my / (mx - p))) return q;
  const values = q.choices.map(choiceValue);
  const at = values.findIndex((v, i) => i !== Number(q.answer) && same(v, my + 3));
  if (at < 0) return q;
  const options = [frac(y2 - y1, x2 - x1), int(my)].filter(
    (o) => !values.some((v) => same(v, o.value)),
  );
  const add = options[0];
  if (!add) return q;
  const key = q.choices[Number(q.answer)]!;
  const choices = q.choices.map((c, i) => (i === at ? add.label : c));
  choices.sort((a, b) => choiceValue(a) - choiceValue(b));
  return { ...q, choices, answer: String(choices.indexOf(key)) };
}

const FIXES = [
  fixOrderOfFunctions,
  fixInterceptSum,
  fixGrowthFactor,
  fixTimeUnits,
  fixCubeChoices,
  fixLinkedChoices,
  fixMidpointChoices,
];

export function fixPresentationV22(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  for (const fix of FIXES) {
    const next = fix(q);
    if (next !== q) return next;
  }
  return q;
}
