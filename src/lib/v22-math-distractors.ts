// v22 only: replaces wrong choices that no mistake produces. Shared templates stay untouched.
import type { ExamFigure, ExamQuestion } from "./exam-bank";

const num = (s: string): number => {
  const [a, b] = s.replace(/,/g, "").replace(/−/g, "-").split("/");
  return b === undefined ? Number(a) : Number(a) / Number(b);
};
const show = (v: number) => v.toLocaleString("en-US").replace("-", "−");
const n = (s: string) => num(s.trim());

type Swap = {
  /** Value of the correct answer, recomputed from the item; must match the key. */
  key: number;
  /** Which wrong choice to remove: a value, or the smallest or largest wrong one. */
  drop: number | "min" | "max";
  add: number | undefined;
};

function tableRows(figure: ExamFigure | undefined): [number, number][] | undefined {
  if (figure?.kind !== "table") return undefined;
  return figure.rows.map((r) => [n(String(r.label)), Number(r.values[0])]);
}

function plan(q: ExamQuestion): Swap | undefined {
  const p = q.prompt.replace(/\s+/g, " ");
  const rows = tableRows(q.figure);
  let m: RegExpMatchArray | null;

  // Linear table with x = 0, h, 2h: the change per row used as the change per minute.
  m =
    p.match(/three values of a linear function g, .* after (\d+) minutes\?/) ??
    p.match(/copier prints at a constant rate\. .* printed at (\d+) minutes\?/);
  if (m && rows && rows.length === 3 && rows[0]![0] === 0) {
    const [[, y0], [h, y1]] = rows as [[number, number], [number, number]];
    const t = Number(m[1]);
    return { key: y0 + ((y1 - y0) / h) * t, drop: "max", add: y0 + (y1 - y0) * t };
  }

  // Two-row linear table: the difference of the outputs used as the slope.
  m = p.match(/table gives values of a linear function f\. What is the value of f\(([−-]?\d+)\)/);
  if (m && rows && rows.length === 2) {
    const [[x1, y1], [x2, y2]] = rows as [[number, number], [number, number]];
    const x = n(m[1]!);
    return {
      key: y1 + ((y2 - y1) / (x2 - x1)) * (x - x1),
      drop: "min",
      add: y1 + (y2 - y1) * (x - x1),
    };
  }

  // Median from a frequency table: the number of families is never a number of pets here.
  if (/number of pets owned by each of \d+ families\. What is the median/.test(p) && rows) {
    const total = rows.reduce((s, r) => s + r[1], 0);
    let seen = 0;
    const median = rows.find((r) => (seen += r[1]) >= (total + 1) / 2)?.[0];
    if (median === undefined) return undefined;
    // Another row's value, preferring the most frequent one (the mode).
    const used = q.choices.map(num);
    const add = [...rows].sort((a, b) => b[1] - a[1]).find((r) => !used.includes(r[0]))?.[0];
    return { key: median, drop: total, add };
  }

  // Percent of a total: the total itself cannot be a part of it; use a decimal-place slip.
  m = p.match(/Of the ([\d,]+) cards in a collection, (\d+)% have a blue border/);
  if (m) {
    const total = n(m[1]!);
    const key = (total * Number(m[2])) / 100;
    return { key, drop: total, add: key * 10 < total ? key * 10 : total - key };
  }

  // Sample estimate: replace the raw sample count with the part-to-part ratio.
  m = p.match(
    /random sample of ([\d,]+) students at a school, ([\d,]+) said .* school has ([\d,]+) students/,
  );
  if (m) {
    const [size, yes, all] = [n(m[1]!), n(m[2]!), n(m[3]!)];
    const add = yes < size - yes ? Math.round((all * yes) / (size - yes)) : undefined;
    return { key: (all * yes) / size, drop: yes, add };
  }

  // Subtracting polynomials: the product of the x-coefficients is not a mistake anyone makes.
  m = p.match(/\(5x² \+ (\d+)x − 1\) − \(2x² − (\d+)x [+−] \d+\) is equivalent to .* value of k\?/);
  if (m) {
    const [b, d] = [Number(m[1]), Number(m[2])];
    return { key: b + d, drop: b * d, add: -(b + d) };
  }

  // Percent increase: dividing by the new price is the common slip (only when it is whole).
  m = p.match(/increased from \$([\d,]+) to \$([\d,]+)\. By what percent did the price increase/);
  if (m) {
    const [from, to] = [n(m[1]!), n(m[2]!)];
    const key = ((to - from) / from) * 100;
    const byNew = ((to - from) / to) * 100;
    return { key, drop: key / 2, add: Number.isInteger(byNew) ? byNew : undefined };
  }
  return undefined;
}

/** ASCII hyphen used as a minus sign in a numeric choice. */
function minusSigns(q: ExamQuestion): ExamQuestion {
  if (!q.choices.some((c) => /^-\d/.test(c))) return q;
  return { ...q, choices: q.choices.map((c) => c.replace(/^-(?=\d)/, "−")) };
}

export function fixDistractorsV22(original: ExamQuestion): ExamQuestion {
  if (original.section !== "math" || original.input !== "choice") return original;
  const q = minusSigns(original);
  const swap = plan(q);
  const at = Number(q.answer);
  const correct = q.choices[at];
  if (!swap || swap.add === undefined || correct === undefined || q.choices.length !== 4) return q;
  const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  const values = q.choices.map(num);
  const { add, key, drop } = swap;
  if (values.some(Number.isNaN) || !Number.isFinite(add)) return q;
  if (!same(values[at]!, key) || values.some((v) => same(v, add))) return q;
  const wrong = values.map((v, i) => ({ v, i })).filter((c) => c.i !== at);
  const out =
    typeof drop === "number"
      ? wrong.find((c) => same(c.v, drop))
      : wrong.sort((a, b) => (drop === "min" ? a.v - b.v : b.v - a.v))[0];
  if (!out) return q;
  const choices = q.choices.map((c, i) => (i === out.i ? show(add) : c));
  choices.sort((a, b) => num(a) - num(b));
  return { ...q, choices, answer: String(choices.indexOf(correct)) };
}
