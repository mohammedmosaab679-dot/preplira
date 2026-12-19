import type { ApBank, ApMcqTemplate } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Precalculus Section I. Three exam units are covered: polynomial and rational functions,
 * exponential and logarithmic functions, trigonometric and polar functions. Templates build their
 * numbers from the seed, compute the key one way and check it a second way; distractors are named
 * mistakes. Written items are conceptual and several share a table stimulus.
 */

// ---------- helpers ----------

const mn = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n: number, d: number) => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  const a = n / g;
  const b = d / g;
  return b === 1 ? mn(a) : `${mn(a)}/${b}`;
};
const piFrac = (n: number, d: number) => {
  if (n === 0) return "0";
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  const a = n / g;
  const b = d / g;
  const num = Math.abs(a) === 1 ? "π" : `${Math.abs(a)}π`;
  return `${a < 0 ? "−" : ""}${num}${b === 1 ? "" : `/${b}`}`;
};
const SUP = ["", "", "²", "³", "⁴", "⁵", "⁶", "⁷"];
const SUB: Record<number, string> = { 2: "₂", 3: "₃", 5: "₅", 10: "₁₀" };
const near = (a: number, b: number, tol = 1e-6) =>
  Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const chk = (a: number, b: number, where: string) => {
  if (!near(a, b)) throw new Error(`${where}: ${a} vs ${b}`);
};
const ev = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
/** "2x³ − 3x + 5" from coefficients, highest degree first. */
function px(c: number[]): string {
  const d = c.length - 1;
  let s = "";
  c.forEach((k, i) => {
    const p = d - i;
    if (!k) return;
    const a = Math.abs(k);
    const body = p === 0 ? `${a}` : `${a === 1 ? "" : a}x${p === 1 ? "" : SUP[p]}`;
    s += s ? (k < 0 ? " − " : " + ") + body : (k < 0 ? "−" : "") + body;
  });
  return s || "0";
}
const fac = (a: number, e = 1) => (a > 0 ? `(x − ${a})` : `(x + ${-a})`) + (e > 1 ? SUP[e] : "");
const lin = (m: number, k: number) => `${m === 1 ? "" : m}x${k === 0 ? "" : k < 0 ? ` − ${-k}` : ` + ${k}`}`;
const sgnTerm = (k: number) => (k < 0 ? `− ${-k}` : `+ ${k}`);

const out = (
  prompt: string,
  answer: string,
  wrong: string[],
  explanation: string,
  passage?: TrackPassage,
) => {
  if (wrong.length !== 3 || new Set([answer, ...wrong].map((s) => s.trim())).size !== 4)
    throw new Error("repeated choice");
  return { prompt, answer, wrong: wrong as [string, string, string], explanation, ...(passage ? { passage } : {}) };
};
const tmpl = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id,
  skill,
  make,
});
const table = (id: string, title: string, caption: string, headers: string[], rows: string[][]): TrackPassage => ({
  id,
  title,
  table: { caption, headers, rows },
});

// exact trig values
const SQ3 = Math.sqrt(3);
const VALS: [number, string][] = [
  [0, "0"],
  [0.5, "1/2"],
  [Math.SQRT1_2, "√2/2"],
  [SQ3 / 2, "√3/2"],
  [1, "1"],
  [SQ3 / 3, "√3/3"],
  [SQ3, "√3"],
].flatMap(([v, s]) => (v === 0 ? [[0, "0"] as [number, string]] : [[v as number, s as string] as [number, string], [-(v as number), `−${s}`] as [number, string]]));
const valName = (v: number) => {
  const hit = VALS.find(([x]) => near(x, v, 1e-9));
  if (!hit) throw new Error(`no exact value for ${v}`);
  return hit[1];
};
/** v = c/2 · √rad for the special angles. */
const halfOf = (v: number): [number, number] => {
  if (near(v, 0, 1e-9)) return [0, 1];
  const s = Math.sign(v);
  const a = Math.abs(v);
  for (const [c, rad] of [[1, 1], [2, 1], [1, 2], [1, 3]] as const)
    if (near(a, (c / 2) * Math.sqrt(rad), 1e-9)) return [s * c, rad];
  throw new Error("no radical form");
};
const radTimes = (rr: number, v: number) => {
  const [c, rad] = halfOf(v);
  const k = (rr * c) / 2;
  chk(k * Math.sqrt(rad), rr * v, "radical coordinate");
  if (k === 0) return "0";
  if (rad === 1) return mn(k);
  return `${k < 0 ? "−" : ""}${Math.abs(k) === 1 ? "" : Math.abs(k)}√${rad}`;
};

// solutions of fn(x) = value on [0, 2π) in multiples of π/12
function solveTrig(fn: (x: number) => number, value: number) {
  const ks: number[] = [];
  for (let k = 0; k < 24; k++) if (near(fn((k * Math.PI) / 12), value, 1e-9)) ks.push(k);
  return ks;
}
const solText = (ks: number[]) => ks.map((k) => `x = ${piFrac(k, 12)}`).join(" and ");

// ---------- Unit 1: polynomial and rational functions ----------

const endBehavior = tmpl("pre-end-behavior", "Polynomial end behavior", (r) => {
  const zs = r.shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 3);
  const es = [r.int(1, 3), r.int(1, 2), r.int(1, 2)];
  const deg = es[0]! + es[1]! + es[2]!;
  const lead = r.pick([-6, -4, -3, -2, 2, 3, 4, 5]);
  const f = (x: number) => lead * zs.reduce((p, z, i) => p * Math.pow(x - z, es[i]!), 1);
  const right = lead > 0 ? "∞" : "−∞";
  const left = deg % 2 === 0 ? right : lead > 0 ? "−∞" : "∞";
  if (Math.sign(f(1e3)) !== (right === "∞" ? 1 : -1) || Math.sign(f(-1e3)) !== (left === "∞" ? 1 : -1))
    throw new Error("end behavior check");
  const say = (l: string, rr: string) => `f(x) → ${l} as x → −∞ and f(x) → ${rr} as x → ∞`;
  const all = [["∞", "∞"], ["∞", "−∞"], ["−∞", "∞"], ["−∞", "−∞"]].filter(([l, rr]) => !(l === left && rr === right));
  return out(
    `The polynomial function f is given by f(x) = ${mn(lead)}${zs.map((z, i) => fac(z, es[i]!)).join("")}. Which of the following describes the end behavior of f?`,
    say(left, right),
    all.map(([l, rr]) => say(l!, rr!)),
    `The degree is ${deg} and the leading coefficient has the sign of ${mn(lead)}, so the right end goes to ${right}; ${deg % 2 === 0 ? "an even degree sends the left end the same way" : "an odd degree sends the left end the opposite way"}.`,
  );
});

const polyAvgRate = tmpl("pre-poly-avg-rate", "Average rate of change of a polynomial", (r) => {
  const a = r.int(1, 3);
  const b = r.int(-4, 4);
  const c = r.int(-6, 6);
  const d = r.int(-5, 5);
  const co = [a, b, c, d];
  const p = r.int(1, 3);
  const q = p + r.int(2, 4);
  const f = (x: number) => ev(co, x);
  const rate = (f(q) - f(p)) / (q - p);
  chk(rate, a * (p * p + p * q + q * q) + b * (p + q) + c, "poly avg rate");
  return out(
    `The function f is defined by f(x) = ${px(co)}. What is the average rate of change of f over the interval ${p} ≤ x ≤ ${q}?`,
    mn(rate),
    [mn(f(q) - f(p)), frac(f(p) + f(q), 2), frac(f(q) - f(p), p + q)],
    `The average rate of change is (f(${q}) − f(${p}))/(${q} − ${p}) = (${f(q)} − (${f(p)}))/${q - p} = ${rate}; leaving off the division by the interval width gives the change in output instead.`,
  );
});

const holeAsymptote = tmpl("pre-hole-asymptote", "Holes and vertical asymptotes", (r) => {
  const [a, b, c] = r.shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 3) as [number, number, number];
  const num = [1, -(a + b), a * b];
  const den = [1, -(a + c), a * c];
  const holeY = frac(a - b, a - c);
  const f = (x: number) => ev(num, x) / ev(den, x);
  chk(f(a + 1e-6), (a - b) / (a - c), "hole value");
  return out(
    `Let f(x) = (${px(num)})/(${px(den)}). Which of the following describes the graph of f?`,
    `A hole at (${a}, ${holeY}) and a vertical asymptote at x = ${c}`,
    [
      `Vertical asymptotes at x = ${a} and x = ${c}, with no hole`,
      `A hole at (${a}, ${frac(a - c, a - b)}) and a vertical asymptote at x = ${c}`,
      `A hole at (${a}, ${holeY}) and a vertical asymptote at x = ${b}`,
    ],
    `The factor x − ${a} cancels, which leaves a hole at x = ${a} with height (${a} − ${b})/(${a} − ${c}) = ${holeY}; only the uncancelled factor x − ${c} produces a vertical asymptote.`,
  );
});

const horizontalAsymptote = tmpl("pre-horizontal-asymptote", "Horizontal asymptotes of rational functions", (r) => {
  const kind = r.pick(["equal", "equal", "below", "above"]);
  const p = r.pick([-6, -4, -3, -2, 2, 3, 5, 6]);
  const q = r.pick([-5, -4, -3, 2, 3, 4, 5]);
  if (kind === "equal" && (Math.abs(p) === Math.abs(q) || p % q === 0 && q === 1)) throw new Error("avoid");
  const lo = (n: number) => [r.int(-5, 5), r.int(-6, 6)].slice(0, n);
  let numC: number[];
  let denC: number[];
  let key: string;
  if (kind === "equal") {
    numC = [p, ...lo(2)];
    denC = [q, ...lo(2)];
    key = `y = ${frac(p, q)}`;
    chk(ev(numC, 1e6) / ev(denC, 1e6), p / q, "horizontal asymptote");
  } else if (kind === "below") {
    numC = [p, ...lo(1)];
    denC = [q, ...lo(2)];
    key = "y = 0";
  } else {
    numC = [p, ...lo(3)];
    denC = [q, ...lo(2)];
    key = "There is no horizontal asymptote";
  }
  const pool = [`y = ${frac(p, q)}`, "y = 0", `y = ${frac(q, p)}`, "There is no horizontal asymptote"];
  return out(
    `The rational function g is defined by g(x) = (${px(numC)})/(${px(denC)}). Which of the following is true about the horizontal asymptote of g?`,
    key,
    pool.filter((s) => s !== key).slice(0, 3),
    kind === "equal"
      ? `The numerator and denominator have equal degree, so the output approaches the ratio of leading coefficients ${p}/${q} = ${frac(p, q)} as x grows without bound.`
      : kind === "below"
        ? "The numerator has lower degree than the denominator, so the outputs shrink toward zero as the input grows large."
        : "The numerator has higher degree than the denominator, so the outputs grow without bound and no horizontal line is approached.",
  );
});

const slantAsymptote = tmpl("pre-slant-asymptote", "Slant asymptotes", (r) => {
  const k = r.pick([-3, -2, -1, 1, 2, 3, 4]);
  const m = r.pick([-4, -3, -2, 2, 3, 5]);
  const rem = r.pick([-5, -3, 2, 4, 6]);
  const num = [1, m - k, -k * m + rem];
  const f = (x: number) => ev(num, x) / (x - k);
  chk(f(1e6) - 1e6, m, "slant asymptote");
  const line = (v: number) => (v === 0 ? "y = x" : `y = x ${sgnTerm(v)}`);
  return out(
    `The graph of f(x) = (${px(num)})/(x ${k < 0 ? "+" : "−"} ${Math.abs(k)}) has a slant asymptote. Which is an equation of that asymptote?`,
    line(m),
    [line(-m), line(m - k), line(m + rem)],
    `Dividing the numerator by x ${k < 0 ? "+" : "−"} ${Math.abs(k)} gives the quotient x ${sgnTerm(m)} with a remainder of ${rem}, and the remainder term vanishes for large x, so the asymptote is ${line(m)}.`,
  );
});

const remainderThm = tmpl("pre-remainder", "Polynomial division and the remainder", (r) => {
  const co = [r.int(1, 3), r.int(-4, 4), r.int(-5, 5), r.int(-6, 6)];
  const k = r.pick([-4, -3, -2, 2, 3, 4]);
  // synthetic division second way
  let acc = 0;
  for (const c of co) acc = acc * k + c;
  const rem = ev(co, k);
  chk(acc, rem, "synthetic division");
  return out(
    `When p(x) = ${px(co)} is divided by x ${k < 0 ? "+" : "−"} ${Math.abs(k)}, what is the remainder?`,
    mn(rem),
    [mn(ev(co, -k)), mn(co[3]!), mn(ev(co, 1))],
    `By the remainder theorem the remainder is p(${k}) = ${rem}. Evaluating at the opposite value, using the constant term alone or adding the coefficients answers a different question.`,
  );
});

const touchCross = tmpl("pre-touch-cross", "Zeros and multiplicity", (r) => {
  const [a, b, c, d] = r.shuffle([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 4) as number[];
  const touch = r.pick([true, false]);
  const f = (x: number) => (x - a!) ** 2 * (x - b!) ** 3 * (x - c!) * (x - d!);
  const ask = touch ? a! : b!;
  const eps = 1e-3;
  const sign = Math.sign(f(ask - eps)) * Math.sign(f(ask + eps));
  if ((touch && sign !== 1) || (!touch && sign !== -1)) throw new Error("multiplicity check");
  const pool = [a!, b!, c!, d!].filter((z) => z !== ask);
  return out(
    touch
      ? `The polynomial function f is given by f(x) = ${fac(a!, 2)}${fac(b!, 3)}${fac(c!)}${fac(d!)}. At which value of x does the graph of f touch the x-axis without crossing it?`
      : `The polynomial function f is given by f(x) = ${fac(a!, 2)}${fac(b!, 3)}${fac(c!)}${fac(d!)}. At which value of x does the graph of f cross the x-axis and flatten out as it crosses?`,
    `x = ${ask}`,
    pool.map((z) => `x = ${z}`),
    touch
      ? `The factor (x ${a! < 0 ? "+" : "−"} ${Math.abs(a!)}) is squared, an even multiplicity, so f keeps its sign on both sides of x = ${a} and the graph only touches the axis there.`
      : `The factor (x ${b! < 0 ? "+" : "−"} ${Math.abs(b!)}) is cubed, an odd multiplicity greater than one, so the graph crosses the axis and flattens near x = ${b}.`,
  );
});

const rationalInequality = tmpl("pre-rational-inequality", "Rational inequalities", (r) => {
  const [a, b] = r.shuffle([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 2) as [number, number];
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const pos = r.pick([true, false]);
  const f = (x: number) => (x - a) / (x - b);
  const inside = (lo + hi) / 2;
  if (pos ? f(lo - 1) <= 0 || f(hi + 1) <= 0 || f(inside) >= 0 : f(inside) >= 0 || f(lo - 1) <= 0)
    throw new Error("sign check");
  const outer = `x < ${lo} or x > ${hi}`;
  const mid = `${lo} < x < ${hi}`;
  return out(
    `For which values of x is (x ${a < 0 ? "+" : "−"} ${Math.abs(a)})/(x ${b < 0 ? "+" : "−"} ${Math.abs(b)}) ${pos ? "greater than" : "less than"} 0?`,
    pos ? outer : mid,
    pos ? [mid, `x ≤ ${lo} or x > ${hi}`, `x > ${hi}`] : [outer, `${lo} ≤ x ≤ ${hi}`, `x < ${lo}`],
    pos
      ? `The quotient is positive when numerator and denominator share a sign, which happens left of both critical values ${lo} and ${hi} and right of both; the zero itself gives 0, which is not greater than 0.`
      : `The quotient is negative when numerator and denominator have opposite signs, which happens only between the zero and the vertical asymptote; the asymptote is never in the solution set.`,
  );
});

const complexZeros = tmpl("pre-complex-zeros", "Complex zeros and degree", (r) => {
  const m = r.int(1, 2);
  const k = r.int(2, 3);
  const reals = r.shuffle([-4, -2, 1, 3, 5]).slice(0, m);
  const cx = r.shuffle([[1, 2], [3, -1], [-2, 3], [4, 1], [2, -3]] as [number, number][]).slice(0, k);
  const show = (z: [number, number]) => `${z[0]} ${z[1] < 0 ? "−" : "+"} ${Math.abs(z[1]) === 1 ? "" : Math.abs(z[1])}i`;
  return out(
    `A polynomial function p has real coefficients, and ${[...reals.map(String), ...cx.map(show)].join(", ")} are each zeros of p. What is the least possible degree of p?`,
    String(m + 2 * k),
    [String(m + k), String(2 * (m + k)), String(m + 2 * k - 1)],
    `Real coefficients force each nonreal zero to bring its conjugate, so the ${k} nonreal zeros contribute ${2 * k} zeros and the ${m} real ${m === 1 ? "zero adds" : "zeros add"} ${m}, for a minimum degree of ${m + 2 * k}.`,
  );
});

const finiteDiff = tmpl("pre-finite-differences", "Degree from a table of values", (r) => {
  const deg = r.int(2, 4);
  const co = [r.int(1, 2), ...Array.from({ length: deg }, () => r.int(-4, 4))];
  const xs = [0, 1, 2, 3, 4, 5, 6];
  const ys = xs.map((x) => ev(co, x));
  let cur = ys;
  let level = 0;
  while (new Set(cur).size > 1 && cur.length > 1) {
    cur = cur.slice(1).map((v, i) => v - cur[i]!);
    level++;
  }
  if (level !== deg) throw new Error("difference level");
  const pass = table(
    `pre-fd-${deg}-${ys[1]}-${ys[2]}`,
    "Values of a polynomial",
    "Values of the polynomial function h at equally spaced inputs",
    ["x", ...xs.map(String)],
    [["h(x)", ...ys.map(String)]],
  );
  return out(
    `The table gives values of a polynomial function h at equally spaced inputs, with h(0) = ${ys[0]} and h(6) = ${ys[6]}. Based on the table, what is the least possible degree of h?`,
    String(deg),
    [String(deg - 1), String(deg + 1), String(deg + 2)],
    `Repeated differences of the outputs become constant after ${deg} rounds, and a polynomial of degree n has a constant n-th difference, so the least possible degree is ${deg}.`,
    pass,
  );
});

const inverseVariation = tmpl("pre-reciprocal-rate", "Average rate of change of a rational function", (r) => {
  const p = r.int(1, 3);
  const q = p + r.int(2, 3);
  const m = r.pick([-3, -2, 2, 3, 4]);
  const k = m * p * q;
  const f = (x: number) => k / x;
  const rate = (f(q) - f(p)) / (q - p);
  chk(rate, -m, "reciprocal rate");
  return out(
    `The function f is defined by f(x) = ${mn(k)}/x for x ≠ 0. What is the average rate of change of f over the interval ${p} ≤ x ≤ ${q}?`,
    mn(-m),
    [mn(m), mn(f(q) - f(p)), frac(-k, p + q)],
    `Subtract the outputs, ${k}/${q} − ${k}/${p} = ${f(q) - f(p)}, and divide by the interval width ${q - p} to get ${-m}. Using a sign error or the wrong divisor changes the result.`,
  );
});

const evenOdd = tmpl("pre-even-odd", "Even and odd functions", (r) => {
  const even = r.pick([true, false]);
  const a = r.int(2, 6);
  const v = r.pick([-9, -7, -5, -4, -3, 2, 3, 5, 8]);
  const key = even ? v : -v;
  return out(
    `The function f is ${even ? "even" : "odd"}, and f(${a}) = ${v}. What is the value of f(−${a})?`,
    mn(key),
    [mn(-key), "0", mn(2 * key)],
    even
      ? "An even function satisfies f(−x) = f(x), so reflecting the input across the y-axis leaves the output unchanged."
      : "An odd function satisfies f(−x) = −f(x), so reflecting the input through the origin changes only the sign of the output.",
  );
});

// ---------- Unit 2: exponential and logarithmic functions ----------

const expFromPoints = tmpl("pre-exp-two-points", "Exponential model from two values", (r) => {
  const b = r.pick([2, 3]);
  const c = r.int(3, 20);
  const f2 = c * b ** 2;
  const f5 = c * b ** 5;
  chk(f5 / f2, b ** 3, "ratio");
  const who = r.pick(["a bacteria count", "the value of an investment", "the number of subscribers"]);
  return out(
    `An exponential function f models ${who} after t years, with f(2) = ${f2} and f(5) = ${f5}. Which of the following defines f(t)?`,
    `f(t) = ${c} · ${b}^t`,
    [`f(t) = ${f2} · ${b}^t`, `f(t) = ${c} · ${b ** 3}^t`, `f(t) = ${f2 / b} · ${b}^t`],
    `Going from t = 2 to t = 5 multiplies the output by ${b ** 3} = ${b}³, so the yearly factor is ${b}; backing up two years from f(2) = ${f2} gives an initial value of ${f2}/${b ** 2} = ${c}.`,
  );
});

const logProps = tmpl("pre-log-properties", "Properties of logarithms", (r) => {
  const p = r.int(3, 9) / 10;
  const q = r.int(4, 12) / 10;
  const [a, c] = r.pick([[2, 1], [1, 2], [3, 1], [2, 2], [3, 2], [1, 3], [4, 1]] as [number, number][]);
  const N = 2 ** a * 3 ** c;
  let n = N;
  let e2 = 0;
  let e3 = 0;
  while (n % 2 === 0) {
    n /= 2;
    e2++;
  }
  while (n % 3 === 0) {
    n /= 3;
    e3++;
  }
  chk(e2 * p + e3 * q, a * p + c * q, "log expansion");
  const fix = (x: number) => x.toFixed(2);
  return out(
    `Let b be a positive number not equal to 1 with log_b 2 = ${p} and log_b 3 = ${q}. What is the value of log_b ${N}?`,
    fix(a * p + c * q),
    [fix(a * p * c * q), fix(p + q), fix(c * p + a * q)],
    `Since ${N} = 2^${a} · 3^${c}, the product and power rules give log_b ${N} = ${a}(${p}) + ${c}(${q}) = ${fix(a * p + c * q)}. Multiplying the logarithms or ignoring the exponents misapplies those rules.`,
  );
});

const expEquation = tmpl("pre-exp-equation", "Solving exponential equations", (r) => {
  const b = r.pick([2, 3, 5]);
  const e = r.int(2, b === 5 ? 3 : 5);
  const m = r.pick([2, 3]);
  const x0 = r.int(1, 4);
  const k = e - m * x0;
  if (k === 0) throw new Error("k zero");
  const A = r.pick([2, 3, 4, 7]);
  const V = A * b ** e;
  chk(m * x0 + k, e, "exponent");
  return out(
    `What value of x satisfies ${A} · ${b}^(${lin(m, k)}) = ${V}?`,
    String(x0),
    [frac(e + k, m), String(e - k), frac(e, m)],
    `Dividing both sides by ${A} gives ${b}^(${lin(m, k)}) = ${b ** e}, so ${lin(m, k)} = ${e}; solving this linear equation gives x = ${x0}. Dropping the constant or the coefficient gives the other values.`,
  );
});

const logEquation = tmpl("pre-log-equation", "Solving logarithmic equations", (r) => {
  const b = r.pick([2, 3, 5]);
  const n = r.int(2, b === 2 ? 5 : b === 3 ? 4 : 3);
  const N = b ** n;
  const pairs: [number, number][] = [];
  for (let u = 1; u * u < N; u++) if (N % u === 0) pairs.push([u, N / u]);
  const [u, v] = r.pick(pairs);
  const d = v - u;
  chk(Math.log(v) / Math.log(b) + Math.log(v - d) / Math.log(b), n, "log equation");
  return out(
    `What is the solution of log${SUB[b]}(x) + log${SUB[b]}(x − ${d}) = ${n}?`,
    `x = ${v}`,
    [`x = ${-u}`, `x = ${v} or x = ${-u}`, `x = ${u}`],
    `The product rule gives x(x − ${d}) = ${N}, so x² − ${d}x − ${N} = 0 with roots ${v} and ${-u}. The root ${-u} makes the logarithm arguments negative, so only x = ${v} works.`,
  );
});

const tableModel = tmpl("pre-table-model", "Linear versus exponential models from data", (r) => {
  const exp = r.pick([true, false]);
  const A = r.int(2, 9);
  const b = r.pick([2, 3, 4]);
  const s = r.pick([-6, -4, 3, 5, 7]);
  const vals = [0, 1, 2, 3].map((t) => (exp ? A * b ** t : A + s * t));
  const pass = table(
    `pre-tm-${exp ? "e" : "l"}-${vals[1]}-${vals[3]}`,
    "Data from an experiment",
    "Values of a function f at equally spaced inputs",
    ["t", "0", "1", "2", "3"],
    [["f(t)", ...vals.map(String)]],
  );
  const expForm = (a: number, base: string) => `f(t) = ${a} · ${base}^t`;
  const linForm = (a: number, m: number) => `f(t) = ${a} ${m < 0 ? "−" : "+"} ${Math.abs(m)}t`;
  return exp
    ? out(
        "The table shows values of a function f. Which of the following models the data in the table?",
        expForm(A, String(b)),
        [linForm(A, vals[1]! - A), `f(t) = ${b} · ${A}^t`, `f(t) = ${A} · t^${b}`],
        `Each output is ${b} times the one before it, so the data change by a constant factor and fit an exponential function with initial value ${A} and base ${b}; the output differences are not constant.`,
        pass,
      )
    : out(
        "The table shows values of a function f. Which of the following models the data in the table?",
        linForm(A, s),
        [expForm(A, frac(vals[1]!, A)), `f(t) = ${s} ${sgnTerm(A)}t`, `f(t) = ${A} · ${Math.abs(s)}^t`],
        `Each output differs from the one before it by ${s}, a constant difference, so the data fit a linear function with initial value ${A} and slope ${s}; the ratios of consecutive outputs are not constant.`,
        pass,
      );
});

const semiLog = tmpl("pre-semi-log", "Semi-log reasoning", (r) => {
  const m = r.pick([2, 3, 4, 5, 8]);
  const slope = Math.log10(m);
  const sl = slope.toFixed(3);
  const a = r.int(5, 15) / 10;
  if (Math.abs(Math.pow(10, Number(sl)) - m) / m > 0.005) throw new Error("rounding");
  const ctx = r.pick(["the number of visitors y to a website", "the concentration y of a pollutant", "the count y of cells in a culture"]);
  return out(
    `A scatterplot of log₁₀(y) versus x for ${ctx} follows a linear pattern with least-squares line log₁₀(y) = ${a.toFixed(1)} + ${sl}x. According to the model, by about what factor does y change when x increases by 1?`,
    `It is multiplied by about ${m}`,
    [
      `It is multiplied by about ${(1 + slope).toFixed(2)}`,
      `It increases by about ${sl}`,
      `It is multiplied by about ${Math.pow(10, a).toFixed(2)}`,
    ],
    `The line gives y = 10^${a.toFixed(1)} · (10^${sl})^x, so each unit increase in x multiplies y by 10^${sl} ≈ ${m}; the slope on a log scale is an exponent, not an additive change.`,
  );
});

const halfLife = tmpl("pre-half-life", "Exponential decay and half-life", (r) => {
  const k = r.int(3, 5);
  const h = r.pick([2, 3, 4, 5, 6, 8]);
  const m = r.pick([5, 7, 9, 11, 15]);
  const A0 = m * 2 ** k;
  const amt = A0 * Math.pow(0.5, (k * h) / h);
  chk(amt, m, "half life");
  const what = r.pick(["milligrams of a medication", "grams of a radioactive isotope"]);
  return out(
    `A sample starts with ${A0} ${what} and has a half-life of ${h} hours. According to the exponential decay model, how much remains after ${k * h} hours?`,
    String(m),
    [frac(A0, 2 * k), String(A0 / 2 ** (k - 1)), frac(A0, 2 ** (k + 1))],
    `${k * h} hours is ${k} half-lives, so the amount is ${A0} · (1/2)^${k} = ${m}. Dividing by 2·${k} or by one power of two too few or too many mixes up repeated halving.`,
  );
});

const growthConstant = tmpl("pre-growth-constant", "Exponential modeling with e", (r) => {
  const m = r.pick([2, 3, 4, 5, 10]);
  const T = r.int(3, 12);
  const what = r.pick(["a bacteria population", "an account balance", "the number of users of an app"]);
  const word = m === 2 ? "doubles" : m === 3 ? "triples" : m === 4 ? "quadruples" : `becomes ${m} times as large`;
  const k = Math.log(m) / T;
  chk(Math.exp(k * T), m, "growth constant");
  return out(
    `The quantity Q(t) = Q₀e^(kt) models ${what} after t years, and Q ${word} every ${T} years. Which of the following gives the value of k?`,
    `k = (ln ${m})/${T}`,
    [`k = ${m}/${T}`, `k = ${T}/(ln ${m})`, `k = (ln ${T})/${m}`],
    `Setting Q(${T}) = ${m}Q₀ gives e^(${T}k) = ${m}, and taking natural logarithms gives ${T}k = ln ${m}, so k = (ln ${m})/${T}. The other forms leave out or misplace the logarithm.`,
  );
});

const logIntercept = tmpl("pre-log-intercept", "Logarithmic functions and transformations", (r) => {
  const b = r.pick([2, 3, 5]);
  const kk = r.pick([-1, -2]);
  const h = r.pick([-3, -2, -1, 1, 2, 3, 4]);
  const step = b ** -kk;
  const x0 = h + step;
  chk(Math.log(x0 - h) / Math.log(b) + kk, 0, "log intercept");
  return out(
    `The function g is defined by g(x) = log${SUB[b]}(x ${h < 0 ? "+" : "−"} ${Math.abs(h)}) ${kk < 0 ? "−" : "+"} ${Math.abs(kk)}. What is the x-intercept of the graph of g?`,
    String(x0),
    [String(step), String(h - step), frac(h * step + 1, step)],
    `Setting g(x) = 0 gives log${SUB[b]}(x ${h < 0 ? "+" : "−"} ${Math.abs(h)}) = ${-kk}, so x ${h < 0 ? "+" : "−"} ${Math.abs(h)} = ${b}^${-kk} = ${step} and x = ${x0}. The horizontal shift must be added back.`,
  );
});

const inverseExp = tmpl("pre-inverse-exp", "Inverse of an exponential function", (r) => {
  const b = r.pick([2, 3, 5]);
  const a = r.pick([2, 3, 4]);
  const c = r.pick([-5, -3, -2, 2, 3, 4]);
  const fv = a * b ** 2 + c;
  chk(Math.log((fv - c) / a) / Math.log(b), 2, "inverse");
  const sub = SUB[b]!;
  const minus = (s: number) => `x ${s < 0 ? "+" : "−"} ${Math.abs(s)}`;
  return out(
    `The function f is defined by f(x) = ${a} · ${b}^x ${sgnTerm(c)}. Which of the following defines the inverse function f⁻¹?`,
    `f⁻¹(x) = log${sub}((${minus(c)})/${a})`,
    [
      `f⁻¹(x) = log${sub}(${minus(c)})/${a}`,
      `f⁻¹(x) = log${sub}((${minus(-c)})/${a})`,
      `f⁻¹(x) = (log${sub} x ${sgnTerm(-c)})/${a}`,
    ],
    `Solving y = ${a} · ${b}^x ${sgnTerm(c)} for x means subtracting ${c}, dividing by ${a}, and only then taking log${sub}; the logarithm must apply to the whole quotient.`,
  );
});

const expAvgRate = tmpl("pre-exp-avg-rate", "Average rate of change of an exponential function", (r) => {
  const b = r.pick([2, 3, 4]);
  const j = r.int(1, 4);
  const A = 3 * j;
  const f = (t: number) => A * b ** t;
  const rate = (f(3) - f(0)) / 3;
  chk(rate, (A * (b ** 3 - 1)) / 3, "exp avg rate");
  return out(
    `The function f is defined by f(t) = ${A} · ${b}^t, where t is time in hours. What is the average rate of change of f over the interval 0 ≤ t ≤ 3?`,
    String(rate),
    [String(f(3) - f(0)), String(A * (b - 1)), frac(f(3), 3)],
    `Using f(0) = ${f(0)} and f(3) = ${f(3)}, the average rate of change is (${f(3)} − ${f(0)})/3 = ${rate}. The change in output without dividing, or the rate over the first hour only, answers a different question.`,
  );
});

const logExpand = tmpl("pre-log-expand", "Rewriting logarithmic expressions", (r) => {
  const a = r.pick([2, 3, 5, 7]);
  const m = r.int(2, 4);
  const n = r.int(2, 5);
  const ct = (k: number, s: string) => (k === 1 ? s : `${k} ${s}`);
  return out(
    `Which of the following is equivalent to ln(${a}x${SUP[m]}/y${SUP[n]}) for x > 0 and y > 0?`,
    `ln ${a} + ${ct(m, "ln x")} − ${ct(n, "ln y")}`,
    [`ln ${a} + ${ct(m, "ln x")} + ${ct(n, "ln y")}`, `${m} (ln ${a} + ln x) − ${ct(n, "ln y")}`, `(ln ${a})(${ct(m, "ln x")}) / (${ct(n, "ln y")})`],
    `The product rule splits ln ${a} from ln x${SUP[m]}, the quotient rule subtracts the denominator's logarithm, and the power rule moves each exponent in front of its own logarithm only.`,
  );
});

const expRange = tmpl("pre-exp-range", "Transformations of exponential functions", (r) => {
  const neg = r.pick([true, false]);
  const a = r.pick([2, 3, 5]);
  const b = r.pick([2, 3]);
  const h = r.pick([-2, -1, 1, 2, 3]);
  const k = r.pick([-6, -4, -3, 2, 3, 5]);
  const key = neg ? `y < ${mn(k)}` : `y > ${mn(k)}`;
  return out(
    `The function f is defined by f(x) = ${neg ? "−" : ""}${a} · ${b}^(x ${h < 0 ? "+" : "−"} ${Math.abs(h)}) ${sgnTerm(k)}. Which of the following describes the range of f?`,
    key,
    [neg ? `y > ${mn(k)}` : `y < ${mn(k)}`, "y > 0", "y < 0"],
    `The exponential part ${neg ? "is always negative, so f stays below" : "is always positive, so f stays above"} its horizontal asymptote y = ${k}; the horizontal shift does not change the range, and the vertical shift moves the boundary to ${k}.`,
  );
});

// ---------- Unit 3: trigonometric and polar functions ----------

const ferrisEquation = tmpl("pre-sinusoid-equation", "Sinusoidal modeling", (r) => {
  const T = r.pick([6, 8, 10, 12, 16, 20, 24]);
  const A = r.int(2, 9);
  const D = A + r.int(2, 12);
  const k = T / 2;
  const h = (t: number) => -A * Math.cos((2 * Math.PI * t) / T) + D;
  chk(h(0), D - A, "minimum");
  chk(h(T / 2), D + A, "maximum");
  const form = (amp: number, mid: number, per: string) => `h(t) = −${amp} cos((${per})t) + ${mid}`;
  const where = r.pick(["a rider on a Ferris wheel", "a point on the rim of a water wheel", "a tide gauge"]);
  return out(
    `The height h, in meters, of ${where} at time t minutes starts at its lowest value, ${D - A}, when t = 0, reaches a highest value of ${D + A}, and repeats every ${T} minutes. Which of the following defines h?`,
    form(A, D, `π/${k}`),
    [form(2 * A, D, `π/${k}`), form(A, D + A, `π/${k}`), form(A, D, `π/${T}`)],
    `The amplitude is half the range, ${A}, the midline is the average ${D}, and the period ${T} gives b = 2π/${T} = π/${k}; starting at the minimum calls for a negative cosine.`,
  );
});

const sinusoidFeatures = tmpl("pre-sinusoid-features", "Amplitude, period and midline", (r) => {
  const hh = r.int(2, 6);
  const t1 = r.int(1, 4);
  const t2 = t1 + hh;
  const A = r.int(2, 8);
  const D = A + r.int(1, 9);
  const M = D + A;
  const m = D - A;
  const f = (t: number) => A * Math.cos((Math.PI * (t - t1)) / hh) + D;
  chk(f(t1), M, "max");
  chk(f(t2), m, "min");
  const say = (amp: number, per: number, mid: number) => `amplitude ${amp}, period ${per}, midline y = ${mid}`;
  const what = r.pick(["The temperature", "The depth of water", "The number of daylight hours"]);
  return out(
    `${what} in a model is sinusoidal. Its maximum value of ${M} occurs at t = ${t1}, and the next minimum value of ${m} occurs at t = ${t2}. Which of the following gives the amplitude, period and midline?`,
    say(A, 2 * hh, D),
    [say(2 * A, 2 * hh, D), say(A, hh, D), say(A, 2 * hh, A)],
    `Half of the range ${M} − ${m} is the amplitude ${A}, their average ${D} is the midline, and the distance from a maximum to the next minimum is only half a cycle, so the period is 2(${hh}) = ${2 * hh}.`,
  );
});

const exactTrig = tmpl("pre-exact-trig", "Exact trigonometric values", (r) => {
  const d = r.pick([6, 4, 3]);
  const n = r.int(1, 2 * d - 1);
  if (d * 2 === n * 2) throw new Error("avoid");
  const fname = r.pick(["sin", "cos", "tan"]);
  const th = (n * Math.PI) / d;
  const fn = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[fname]!;
  if (fname === "tan" && near(Math.cos(th), 0, 1e-9)) throw new Error("tan undefined");
  const v = fn(th);
  const key = valName(v);
  const other = fname === "sin" ? Math.cos(th) : fname === "cos" ? Math.sin(th) : 1 / v;
  const cands: number[] = [-v, other, -other];
  if (fname === "tan") cands.push(Math.sin(th));
  const names: string[] = [];
  for (const c of cands) {
    try {
      const nm = valName(c);
      if (nm !== key && !names.includes(nm)) names.push(nm);
    } catch {
      /* skip */
    }
  }
  for (const [, nm] of r.shuffle(VALS)) {
    if (names.length >= 3) break;
    if (nm !== key && !names.includes(nm)) names.push(nm);
  }
  return out(
    `What is the value of ${fname}(${piFrac(n, d)})?`,
    key,
    names.slice(0, 3),
    `The angle ${piFrac(n, d)} has a reference angle with the standard value, and its quadrant fixes the sign of ${fname}, so ${fname}(${piFrac(n, d)}) = ${key}. Flipping the sign or using the other function gives the common wrong values.`,
  );
});

const inverseTrig = tmpl("pre-inverse-trig", "Inverse trigonometric functions", (r) => {
  const d = r.pick([3, 4, 6]);
  const sinKind = r.pick([true, false]);
  const n = sinKind ? r.int(Math.floor(d / 2) + 1, Math.ceil((3 * d) / 2) - 1) : r.int(d + 1, 2 * d - 1);
  if (sinKind && !(n * 2 > d && n * 2 < 3 * d)) throw new Error("range");
  const th = (n * Math.PI) / d;
  const keyN = sinKind ? d - n : 2 * d - n;
  const val = sinKind ? Math.asin(Math.sin(th)) : Math.acos(Math.cos(th));
  chk(val, (keyN * Math.PI) / d, "inverse trig");
  const fname = sinKind ? "sin⁻¹(sin" : "cos⁻¹(cos";
  return out(
    `What is the value of ${fname}(${piFrac(n, d)}))?`,
    piFrac(keyN, d),
    sinKind ? [piFrac(n, d), piFrac(n - d, d), piFrac(2 * d - n, d)] : [piFrac(n, d), piFrac(d - n, d), piFrac(n - d, d)],
    sinKind
      ? `The input ${piFrac(n, d)} lies outside the range of the inverse sine, [−π/2, π/2], so the result is the angle in that range with the same sine, π − ${piFrac(n, d)} = ${piFrac(keyN, d)}.`
      : `The input ${piFrac(n, d)} lies outside the range of the inverse cosine, [0, π], so the result is the angle in that range with the same cosine, 2π − ${piFrac(n, d)} = ${piFrac(keyN, d)}.`,
  );
});

const doubleAngle = tmpl("pre-double-angle", "Trigonometric identities", (r) => {
  const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]] as [number, number, number][]);
  const quad = r.int(1, 4);
  const sa = quad <= 2 ? a : -a;
  const cb = quad === 1 || quad === 4 ? b : -b;
  const th = Math.atan2(sa, cb);
  const roman = ["I", "II", "III", "IV"][quad - 1]!;
  const sinForm = r.pick([true, false]);
  const key = sinForm ? frac(2 * sa * cb, c * c) : frac(c * c - 2 * a * a, c * c);
  chk(sinForm ? Math.sin(2 * th) : Math.cos(2 * th), sinForm ? (2 * sa * cb) / (c * c) : (c * c - 2 * a * a) / (c * c), "double angle");
  return out(
    `Angle θ lies in Quadrant ${roman}, and sin θ = ${frac(sa, c)}. What is the value of ${sinForm ? "sin 2θ" : "cos 2θ"}?`,
    key,
    sinForm
      ? [frac(-2 * sa * cb, c * c), frac(2 * sa, c), frac(sa * cb, c * c)]
      : [frac(2 * a * a - c * c, c * c), frac(b * b, c * c), frac(c - 2 * a, c)],
    sinForm
      ? `The Pythagorean identity gives cos θ = ${frac(cb, c)} in Quadrant ${roman}, so sin 2θ = 2 sin θ cos θ = 2(${frac(sa, c)})(${frac(cb, c)}) = ${key}; the quadrant fixes the sign of cos θ.`
      : `Using cos 2θ = 1 − 2 sin²θ gives 1 − 2(${a * a}/${c * c}) = ${key}; the sign of sin θ does not matter because it is squared.`,
  );
});

const polarToRect = tmpl("pre-polar-to-rect", "Polar coordinates", (r) => {
  const k = r.pick([1, 2, 4, 5, 7, 8, 10, 11]);
  const rr = r.pick([-8, -6, -4, -2, 2, 4, 6, 8]);
  const th = (k * Math.PI) / 6;
  const x = radTimes(rr, Math.cos(th));
  const y = radTimes(rr, Math.sin(th));
  const nx = radTimes(rr, -Math.cos(th));
  const ny = radTimes(rr, -Math.sin(th));
  return out(
    `A point has polar coordinates (${mn(rr)}, ${piFrac(k, 6)}). What are its rectangular coordinates?`,
    `(${x}, ${y})`,
    [`(${y}, ${x})`, `(${nx}, ${y})`, `(${x}, ${ny})`],
    `Rectangular coordinates are (r cos θ, r sin θ) = (${mn(rr)} cos ${piFrac(k, 6)}, ${mn(rr)} sin ${piFrac(k, 6)}) = (${x}, ${y}); swapping the two or dropping a sign misreads the formulas or a negative r.`,
  );
});

const polarEquation = tmpl("pre-polar-equation", "Polar and rectangular equations", (r) => {
  const a = r.pick([4, 6, 8, 10, 12]);
  const h = a / 2;
  const cos = r.pick([true, false]);
  const sq = (v: string, n: number) => `(${v} − ${n})²`;
  const key = cos ? `${sq("x", h)} + y² = ${h * h}` : `x² + ${sq("y", h)} = ${h * h}`;
  const alt = cos ? `x² + ${sq("y", h)} = ${h * h}` : `${sq("x", h)} + y² = ${h * h}`;
  return out(
    `Which of the following rectangular equations is equivalent to the polar equation r = ${a} ${cos ? "cos" : "sin"} θ?`,
    key,
    [alt, cos ? `${sq("x", a)} + y² = ${a * a}` : `x² + ${sq("y", a)} = ${a * a}`, `x² + y² = ${a}`],
    `Multiplying by r gives r² = ${a}r ${cos ? "cos" : "sin"} θ, so x² + y² = ${a}${cos ? "x" : "y"}; completing the square gives a circle of radius ${h} centered ${cos ? `at (${h}, 0)` : `at (0, ${h})`}.`,
  );
});

const limacon = tmpl("pre-limacon", "Graphs of polar functions", (r) => {
  const kind = r.pick(["cardioid", "inner", "dimple", "convex"]);
  const b = r.int(2, 6);
  const a = kind === "cardioid" ? b : kind === "inner" ? r.int(1, b - 1) : kind === "dimple" ? r.int(b + 1, 2 * b - 1) : r.int(2 * b, 2 * b + 4);
  const classify = (aa: number, bb: number) => (aa === bb ? "cardioid" : aa < bb ? "inner" : aa < 2 * bb ? "dimple" : "convex");
  if (classify(a, b) !== kind) throw new Error("classification");
  const names: Record<string, string> = {
    cardioid: "A cardioid",
    inner: "A limaçon with an inner loop",
    dimple: "A limaçon with a dimple and no inner loop",
    convex: "A convex limaçon with no dimple and no inner loop",
  };
  const trig = r.pick(["cos", "sin"]);
  const why: Record<string, string> = {
    cardioid: `a = b = ${a}, so r reaches 0 exactly once and the graph has a cusp`,
    inner: `a < b makes r negative for some θ, which traces an inner loop`,
    dimple: `b < a < 2b keeps r positive but bends the graph inward near the origin`,
    convex: `a ≥ 2b keeps r positive and the curve bulges outward everywhere`,
  };
  return out(
    `Which of the following best describes the graph of the polar function r = ${a} + ${b} ${trig} θ?`,
    names[kind]!,
    Object.keys(names).filter((k) => k !== kind).map((k) => names[k]!),
    `For r = a + b ${trig} θ with a = ${a} and b = ${b}, ${why[kind]}. Comparing a with b and 2b separates the four limaçon shapes.`,
  );
});

const firstTime = tmpl("pre-first-time", "Solving trigonometric models", (r) => {
  const T = r.pick([12, 24, 36, 48]);
  const A = r.pick([4, 6, 8, 10]);
  const D = A + r.int(3, 15);
  const c = r.pick([-0.5, 0, 0.5]);
  const H = D + c * A;
  const frac0 = c === -0.5 ? 1 / 6 : c === 0 ? 1 / 4 : 1 / 3;
  const t = T * frac0;
  const h = (x: number) => -A * Math.cos((2 * Math.PI * x) / T) + D;
  chk(h(t), H, "first time");
  if (!(h(t + 1e-4) > h(t - 1e-4))) throw new Error("not rising");
  return out(
    `A rider's height h, in meters, on a wheel after t minutes is h(t) = −${A} cos((π/${T / 2})t) + ${D}. What is the first time t > 0 at which the height is ${H} meters?`,
    String(t),
    [String(T - t), String(t / 2), String(t + T / 4)],
    `Setting −${A} cos((π/${T / 2})t) + ${D} = ${H} gives cos((π/${T / 2})t) = ${-c}, whose first positive solution has (π/${T / 2})t = ${c === -0.5 ? "π/3" : c === 0 ? "π/2" : "2π/3"}, so t = ${t}; the later crossing in the cycle is ${T - t}.`,
  );
});

const trigEquation = tmpl("pre-trig-equation", "Solving trigonometric equations", (r) => {
  const fname = r.pick(["sin", "cos"]);
  const fn = fname === "sin" ? Math.sin : Math.cos;
  const other = fname === "sin" ? Math.cos : Math.sin;
  const [val, text] = r.pick([
    [0.5, "2 F x = 1"],
    [-0.5, "2 F x = −1"],
    [Math.SQRT1_2, "√2 F x = 1"],
    [-Math.SQRT1_2, "√2 F x = −1"],
    [SQ3 / 2, "2 F x = √3"],
    [-SQ3 / 2, "2 F x = −√3"],
  ] as [number, string][]);
  const ks = solveTrig(fn, val);
  if (ks.length !== 2) throw new Error("two solutions");
  const kOther = solveTrig(other, val);
  const kNeg = solveTrig(fn, -val);
  return out(
    `What are all solutions of ${text.replace("F", fname)} on the interval 0 ≤ x < 2π?`,
    solText(ks),
    [solText(kOther), solText(kNeg), `x = ${piFrac(ks[0]!, 12)}`],
    `Dividing gives ${fname} x = ${valName(val)}, and the unit circle has exactly two angles in one turn with that ${fname} value, ${piFrac(ks[0]!, 12)} and ${piFrac(ks[1]!, 12)}; naming only one, or the other function's angles, misses them.`,
  );
});

const phaseShift = tmpl("pre-phase-shift", "Phase shift of a sinusoidal function", (r) => {
  const b = r.pick([2, 3, 4]);
  const q = r.pick([2, 3, 4, 6]);
  const p = r.int(1, 3);
  const right = r.pick([true, false]);
  const hs = (right ? 1 : -1) * p; // shift = hs·π/q (positive means right)
  const c = (-b * hs); // inside: b x + c·π/q
  const a = r.int(2, 5);
  const d = r.pick([-3, -1, 1, 2, 4]);
  const inside = `${b}x ${c < 0 ? "−" : "+"} ${piFrac(Math.abs(c), q)}`;
  const dirOf = (neg: boolean) => (neg ? "to the left" : "to the right");
  const say = (n: number, left: boolean) => `${piFrac(n, q)} units ${dirOf(left)}`;
  return out(
    `The function f is defined by f(x) = ${a} sin(${inside}) ${sgnTerm(d)}. Compared with the graph of y = ${a} sin(${b}x) ${sgnTerm(d)}, the graph of f is shifted by which of the following?`,
    say(Math.abs(hs), !right),
    [say(Math.abs(hs), right), say(Math.abs(c), !right), say(Math.abs(c), right)],
    `Factoring the input gives sin(${b}(x ${right ? "−" : "+"} ${piFrac(Math.abs(hs), q)})), so the shift is ${piFrac(Math.abs(hs), q)} ${dirOf(!right)}; the full constant ${piFrac(Math.abs(c), q)} must first be divided by the frequency ${b}.`,
  );
});

const concavity = tmpl("pre-trig-concavity", "Rates of change of sinusoidal functions", (r) => {
  const useSin = r.pick([true, false]);
  const a = r.pick([-3, -2, 2, 3, 4]);
  const d = r.pick([-2, 1, 2, 5]);
  const k = r.int(0, 3);
  const lo = (k * Math.PI) / 2;
  const mid = lo + Math.PI / 4;
  const f = (x: number) => a * (useSin ? Math.sin(x) : Math.cos(x)) + d;
  const dx = 1e-3;
  const slope = (f(mid + dx) - f(mid - dx)) / (2 * dx);
  const curv = (f(mid + dx) - 2 * f(mid) + f(mid - dx)) / (dx * dx);
  const slopeSym = useSin ? a * Math.cos(mid) : -a * Math.sin(mid);
  const curvSym = useSin ? -a * Math.sin(mid) : -a * Math.cos(mid);
  if (Math.sign(slope) !== Math.sign(slopeSym) || Math.sign(curv) !== Math.sign(curvSym)) throw new Error("sign check");
  const say = (up: boolean, conc: boolean) => `f is ${up ? "increasing" : "decreasing"} and concave ${conc ? "up" : "down"}`;
  const inc = slope > 0;
  const cu = curv > 0;
  const all: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
  return out(
    `The function f is defined by f(x) = ${mn(a)} ${useSin ? "sin" : "cos"} x ${sgnTerm(d)}. Which of the following describes f on the interval (${piFrac(k, 2)}, ${piFrac(k + 1, 2)})?`,
    say(inc, cu),
    all.filter(([u, c]) => !(u === inc && c === cu)).map(([u, c]) => say(u, c)),
    `On this interval the sign of the derivative shows whether f is increasing or decreasing, and the sign of the second derivative shows the concavity; here f is ${inc ? "increasing" : "decreasing"} and concave ${cu ? "up" : "down"}.`,
  );
});

export const PRECALCULUS_TEMPLATES: ApMcqTemplate[] = [
  endBehavior,
  polyAvgRate,
  holeAsymptote,
  horizontalAsymptote,
  slantAsymptote,
  remainderThm,
  touchCross,
  rationalInequality,
  complexZeros,
  finiteDiff,
  inverseVariation,
  evenOdd,
  expFromPoints,
  logProps,
  expEquation,
  logEquation,
  tableModel,
  semiLog,
  halfLife,
  growthConstant,
  logIntercept,
  inverseExp,
  expAvgRate,
  logExpand,
  expRange,
  ferrisEquation,
  sinusoidFeatures,
  exactTrig,
  inverseTrig,
  doubleAngle,
  polarToRect,
  polarEquation,
  limacon,
  firstTime,
  trigEquation,
  phaseShift,
  concavity,
];

// ---------- written conceptual items ----------

const compTable = table(
  "pre-composition-table",
  "Two functions given by tables",
  "Values of the one-to-one functions f and g",
  ["x", "1", "2", "3", "4", "5"],
  [
    ["f(x)", "3", "5", "1", "2", "4"],
    ["g(x)", "2", "4", "5", "1", "3"],
  ],
);

const growthTable = table(
  "pre-growth-table",
  "Population data",
  "Population P of a colony, in thousands, at equally spaced times",
  ["t (weeks)", "0", "2", "4", "6", "8"],
  [["P(t)", "160", "240", "360", "540", "810"]],
);

type Written = ApBank["mcq"][number];
const w = (
  id: string,
  skill: string,
  prompt: string,
  choices: string[],
  answer: number,
  explanation: string,
  passage?: TrackPassage,
): Written => ({ id: `pre-${id}`, skill, prompt, choices, answer, explanation, ...(passage ? { passage } : {}) });

const WRITTEN: Written[] = [
  w("comp-gf", "Composition of functions", "Based on the table, what is the value of g(f(3))?", ["2", "4", "1", "5"], 0,
    "Reading the table, f(3) = 1 and then g(1) = 2, so the inner function is evaluated first; reversing the order gives f(g(3)) = f(5) = 4 instead.", compTable),
  w("comp-inverse", "Inverse functions", "Based on the table, what is the value of f⁻¹(5)?", ["2", "4", "1/5", "3"], 0,
    "The inverse returns the input whose output is 5, and f(2) = 5, so f⁻¹(5) = 2; evaluating f(5) = 4 or taking a reciprocal confuses an inverse with other operations.", compTable),
  w("comp-inverse-comp", "Inverse functions", "Based on the table, what is the value of g⁻¹(f(4))?", ["1", "4", "2", "5"], 0,
    "Here f(4) = 2, and the input of g that produces 2 is found from g(1) = 2, so g⁻¹(2) = 1; reading g(2) = 4 evaluates g instead of undoing it.", compTable),
  w("growth-type", "Selecting a function type from data", "Which of the following best describes how the population changes, according to the table?",
    ["It changes by a constant factor each two weeks, so an exponential model fits.", "It changes by a constant amount each two weeks, so a linear model fits.", "It changes at a decreasing rate, so a logarithmic model fits.", "It changes by increasing amounts that grow by a constant, so a quadratic model fits."], 0,
    "Each value is 1.5 times the previous one, a constant ratio, while the differences 80, 120, 180, 270 are not constant, which rules out linear and points to exponential growth.", growthTable),
  w("growth-predict", "Exponential modeling", "If the pattern in the table continues, which is the best prediction of the population at t = 10 weeks, in thousands?", ["1215", "1080", "945", "1350"], 0,
    "The ratio of consecutive values is 1.5, so the next value is 810 · 1.5 = 1215; adding the last difference of 270 instead treats the growth as linear.", growthTable),
  w("growth-compare", "Comparing growth rates", "For large positive x, which of the following functions eventually has the greatest values?",
    ["g(x) = 1.1^x", "f(x) = x¹⁰", "h(x) = 1000x", "k(x) = ln(x⁵⁰)"], 0,
    "Every exponential function with base greater than 1 eventually outgrows every polynomial and every logarithmic function, even though x¹⁰ is larger for moderate inputs."),
  w("log-concavity", "Logarithmic function behavior", "For the function f(x) = ln x with x > 0, which statement is true?",
    ["f is increasing and its graph is concave down.", "f is increasing and its graph is concave up.", "f is decreasing and its graph is concave down.", "f is increasing at an increasing rate."], 0,
    "The natural logarithm always increases, but each additional unit of input adds less to the output than the one before, so the rate of change decreases and the graph is concave down."),
  w("period-change", "Transformations of sinusoidal functions", "Which transformation of the graph of y = sin x produces a sinusoidal graph with a period of 4π?",
    ["y = sin(x/2)", "y = sin(2x)", "y = 2 sin x", "y = sin x + 2"], 0,
    "The period of y = sin(bx) is 2π/|b|, so a period of 4π requires b = 1/2; changing the amplitude or the midline leaves the period unchanged."),
  w("negative-r", "Polar coordinates", "In which quadrant is the point with polar coordinates (−3, π/4) located?",
    ["Quadrant III", "Quadrant I", "Quadrant II", "Quadrant IV"], 0,
    "A negative r reflects the point through the origin from the terminal ray of the angle, so the point (−3, π/4) is in the opposite quadrant to the ray at π/4 and lies in Quadrant III."),
  w("asymptote-sign", "Rational function behavior", "The rational function r has a vertical asymptote at x = 2. As x approaches 2 from the left, r(x) decreases without bound, and as x approaches 2 from the right, r(x) increases without bound. Which could define r?",
    ["r(x) = 3/(x − 2)", "r(x) = −3/(x − 2)", "r(x) = 3/(x − 2)²", "r(x) = −3/(x − 2)²"], 0,
    "For 3/(x − 2) the denominator is negative just left of 2 and positive just right of it, giving the required opposite signs; a squared denominator would give the same sign on both sides."),
  w("inverse-reflection", "Inverse functions", "Which of the following is true about the graphs of f(x) = 3^x and g(x) = log₃ x?",
    ["Each graph is the reflection of the other across the line y = x.", "Each graph is the reflection of the other across the x-axis.", "Each graph is the reflection of the other across the y-axis.", "The two graphs are the same graph shifted vertically."], 0,
    "The two functions are inverses, and the graphs of a function and its inverse swap inputs and outputs, so they are mirror images across the line y = x."),
  w("log-scale", "Logarithmic scales", "On a logarithmic scale, each increase of 1 on the scale corresponds to a tenfold increase in the measured amplitude. How many times greater is the amplitude of a reading of 7 than that of a reading of 5?",
    ["100", "2", "20", "10"], 0,
    "A difference of 2 on the scale means two tenfold increases, so the amplitude ratio is 10² = 100; treating the scale as linear would give a ratio near 2 instead."),
  w("cos-midline", "Interpreting sinusoidal models", "The function h(t) = 5 cos((π/6)(t − 2)) + 12 models the depth of water, in feet, at a harbor t hours after midnight. What does the value 12 represent in this context?",
    ["The average of the highest and lowest depths", "The greatest depth reached", "The depth at midnight", "The number of hours in one cycle"], 0,
    "In a sinusoidal model the added constant is the midline, which lies halfway between the maximum and minimum values, so it is their average rather than the maximum."),
  w("transform-compress", "Function transformations", "The graph of g is obtained from the graph of f by the rule g(x) = f(2x) − 3. Which describes the transformation?",
    ["A horizontal compression by a factor of 1/2 followed by a vertical shift down 3", "A horizontal stretch by a factor of 2 followed by a vertical shift down 3", "A vertical stretch by a factor of 2 followed by a horizontal shift left 3", "A horizontal compression by a factor of 1/2 followed by a horizontal shift right 3"], 0,
    "Replacing x by 2x makes every input needed half as large, which compresses the graph horizontally by a factor of 1/2, and subtracting 3 outside the function moves the graph down 3."),
  w("hole-vs-va", "Rational function behavior", "Let f(x) = (x − 3)/(x² − 9). Which statement about the graph of f is true?",
    ["The graph has a hole at x = 3 and a vertical asymptote at x = −3.", "The graph has vertical asymptotes at x = 3 and x = −3.", "The graph has a hole at x = −3 and a vertical asymptote at x = 3.", "The graph has holes at both x = 3 and x = −3."], 0,
    "After factoring, the factor x − 3 cancels, which leaves a hole at x = 3, while the uncancelled factor x + 3 in the denominator makes x = −3 a vertical asymptote."),
  w("turning-points", "Polynomial function behavior", "A polynomial function p has degree 5 and a positive leading coefficient. Which statement must be true?",
    ["The graph has at most 4 turning points and p(x) → −∞ as x → −∞.", "The graph has exactly 4 turning points and p(x) → ∞ as x → −∞.", "The graph has at most 5 turning points and p(x) → ∞ as x → −∞.", "The graph has at most 4 turning points and p(x) → ∞ as x → −∞."], 0,
    "A polynomial of degree n has at most n − 1 turning points, and an odd degree with a positive leading coefficient falls on the far left and rises on the far right."),
  w("linear-vs-exp", "Comparing linear and exponential models", "Account A has a balance A(t) = 1000 + 150t dollars, and account B has a balance B(t) = 1000(1.05)^t dollars, where t is in years. Which statement is true for sufficiently large t?",
    ["B(t) > A(t), because exponential growth eventually outpaces linear growth.", "A(t) > B(t), because 150 is greater than 5.", "A(t) = B(t), because both accounts start at 1000.", "B(t) < A(t), because 1.05 is less than 150."], 0,
    "Both start at 1000 and A leads at first, but a function that multiplies by a constant factor each year eventually exceeds any function that adds a constant amount."),
  w("log-domain", "Domain of logarithmic functions", "What is the domain of f(x) = ln(x − 1) + 4?",
    ["x > 1", "x > 5", "x ≥ 1", "All real numbers"], 0,
    "The argument of a logarithm must be positive, so x − 1 > 0, which means x > 1; the added 4 shifts the graph vertically and has no effect on the domain."),
  w("deg-to-rad", "Radian measure", "What is the radian measure of an angle of 150°?",
    ["5π/6", "2π/3", "5π/3", "150π"], 0,
    "Multiplying by π/180 gives 150π/180, which reduces to 5π/6; the other values come from dividing by the wrong factor or leaving the degree measure unconverted."),
  w("tan-identity", "Trigonometric identities", "Which expression is equivalent to 1 + tan²θ for all θ where both expressions are defined?",
    ["sec²θ", "cot²θ", "sin²θ", "csc²θ"], 0,
    "Dividing the identity sin²θ + cos²θ = 1 by cos²θ gives tan²θ + 1 = sec²θ, and the other options do not follow from that identity."),
  w("period-eval", "Periodic functions", "The function f is periodic with a period of 8, and f(3) = 5. What is f(27)?",
    ["5", "3", "8", "27"], 0,
    "Because 27 − 3 = 24 is exactly three periods, f(27) = f(3) = 5; the input values 3 and 27 are not themselves outputs."),
  w("arcsin-range", "Inverse trigonometric functions", "What is the range of the function y = sin⁻¹(x)?",
    ["−π/2 ≤ y ≤ π/2", "0 ≤ y ≤ π", "−1 ≤ y ≤ 1", "−π ≤ y ≤ π"], 0,
    "The inverse sine returns angles between −π/2 and π/2 so that it is a function; the interval from 0 to π belongs to the inverse cosine, and −1 to 1 is its domain."),
  w("rates-pattern", "Rates of change", "The average rates of change of a function f over three consecutive intervals of equal width are −4, −2 and −1. Which statement is consistent with these rates?",
    ["f is decreasing and its graph is concave up.", "f is increasing and its graph is concave down.", "f is decreasing and its graph is concave down.", "f is increasing and its graph is concave up."], 0,
    "The rates are negative, so f is decreasing, and they are increasing toward zero over equal intervals, which means the graph is concave up."),
  w("rose-petals", "Polar function graphs", "How many petals does the graph of the polar function r = 3 sin(2θ) have?",
    ["4", "2", "6", "8"], 0,
    "A rose curve r = a sin(nθ) has 2n petals when n is even, so n = 2 gives 4 petals; the odd-n rule of n petals does not apply here."),
  w("log-product", "Properties of logarithms", "For x > 0 and y > 0, which expression is equivalent to log₂(8x) − log₂(y)?",
    ["3 + log₂(x/y)", "3 + log₂(x) · log₂(y)", "log₂(8x − y)", "(3 + log₂ x)/log₂ y"], 0,
    "The product rule gives log₂ 8 + log₂ x = 3 + log₂ x, and subtracting log₂ y combines into log₂(x/y); a difference of logarithms is never the logarithm of a difference."),
];

export const PRECALCULUS_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: WRITTEN,
  mcqTemplates: PRECALCULUS_TEMPLATES,
};
