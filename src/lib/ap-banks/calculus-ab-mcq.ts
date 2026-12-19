import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP Calculus AB, Section I. Items follow the CED's eight units and its task types: limits from
 * tables, derivative rules, implicit and inverse derivatives, related rates, linearization,
 * extrema and concavity, accumulation and the Fundamental Theorem, differential equations and
 * slope fields, and area, volume and average value. All stems, numbers and tables are original.
 */

type Made = ReturnType<ApMcqTemplate["make"]>;
type Written = Omit<TrackQuestion, "id"> & { id: string };

const U1 = "Unit 1: Limits and continuity";
const U2 = "Unit 2: Differentiation, definition and rules";
const U3 = "Unit 3: Composite, implicit and inverse functions";
const U4 = "Unit 4: Contextual applications of differentiation";
const U5 = "Unit 5: Analytical applications of differentiation";
const U6 = "Unit 6: Integration and accumulation of change";
const U7 = "Unit 7: Differential equations";
const U8 = "Unit 8: Applications of integration";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n: number) =>
  (n < 0 ? "⁻" : "") +
  String(Math.abs(n))
    .split("")
    .map((d) => SUP[Number(d)])
    .join("");
const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const fmt = (x: number, dp = 4) => num(Number(x.toFixed(dp)));
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (n: number, d: number) => {
  if (d === 0) throw new Error("zero denominator");
  const g = gcd(n, d) || 1;
  let a = n / g;
  let b = d / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? num(a) : `${num(a)}/${b}`;
};
const fracPi = (n: number, d: number) => {
  const g = gcd(n, d) || 1;
  const a = n / g;
  const b = d / g;
  const top = a === 1 ? "π" : `${a}π`;
  return b === 1 ? top : `${top}/${b}`;
};
const xp = (p: number) => (p === 0 ? "" : p === 1 ? "x" : `x${sup(p)}`);
const term = (c: number, p: number, first: boolean) => {
  const a = Math.abs(c);
  const body = p > 0 && a === 1 ? xp(p) : `${a}${xp(p)}`;
  return (c < 0 ? (first ? "−" : " − ") : first ? "" : " + ") + body;
};
const poly = (ts: [number, number][]) => {
  const t = ts.filter(([c]) => c !== 0);
  return t.length ? t.map(([c, p], i) => term(c, p, i === 0)).join("") : "0";
};
const line = (m: number, b: number) => `y = ${poly([[m, 1], [b, 0]])}`;
const linx = (a: number) => (a === 0 ? "x" : a > 0 ? `(x − ${a})` : `(x + ${-a})`);
const cx = (c: number, v: string) => (c === 1 ? v : c === -1 ? `−${v}` : `${num(c)}${v}`);
const ex = (n: number) => (n < 0 ? `e^(${num(n)})` : `e^${n}`);
const check = (ok: boolean) => {
  if (!ok) throw new Error("second-check failed");
};
const deriv = (f: (x: number) => number, x: number) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
const nonzero = (r: ApRandom, lo: number, hi: number) => {
  let v = 0;
  while (v === 0) v = r.int(lo, hi);
  return v;
};

/** Replaces a repeated numeric distractor with a nearby value in the same format. */
function pad(answer: string, seen: Set<string>): string | null {
  const m = answer.replace(/−/g, "-").match(/^(-?\d+(?:\.(\d+))?)(.*)$/);
  if (!m || m[3]!.startsWith("/") || /^[./\d]/.test(m[3]!)) return null;
  const dp = m[2]?.length ?? 0;
  const step = 10 ** -dp;
  const base = Number(m[1]);
  for (let k = 1; k <= 6; k++) {
    for (const sign of [1, -1]) {
      const cand = `${fmt(base + sign * k * step, dp)}${m[3]}`;
      if (!seen.has(cand)) return cand;
    }
  }
  return null;
}

const template = (id: string, skill: string, fn: (r: ApRandom) => Made): ApMcqTemplate => ({
  id: `cab-${id}`,
  skill,
  make: (r) => {
    const d = fn(r);
    const seen = new Set([d.answer.trim()]);
    const wrong = d.wrong.map((w) => {
      if (!seen.has(w.trim())) {
        seen.add(w.trim());
        return w;
      }
      const padded = pad(d.answer, seen);
      if (!padded) throw new Error(`${id}: repeated choice`);
      seen.add(padded);
      return padded;
    }) as Made["wrong"];
    return { ...d, wrong };
  },
});

const table = (id: string, title: string, caption: string, headers: string[], rows: string[][]): TrackPassage => ({
  id,
  title,
  table: { caption, headers, rows },
});

/** A table of f, f′, g, g′ at x = 1, 2, 3 (or 1 to 4). */
function fgTable(r: ApRandom, count: number, gInDomain: boolean) {
  const xs = Array.from({ length: count }, (_, i) => i + 1);
  const nz = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
  const f = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, count);
  const fp = r.shuffle(nz).slice(0, count);
  const g = gInDomain ? xs.map(() => r.int(1, count)) : r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, count);
  const gp = r.shuffle(nz).slice(0, count);
  const id = `cab-fg-${[...f, ...fp, ...g, ...gp].join("_")}`;
  const passage = table(
    id,
    "Values of f, g and their derivatives",
    "Selected values of the differentiable functions f and g and their derivatives",
    ["x", "f(x)", "f′(x)", "g(x)", "g′(x)"],
    xs.map((x, i) => [String(x), num(f[i]!), num(fp[i]!), num(g[i]!), num(gp[i]!)]),
  );
  return { xs, f, fp, g, gp, passage };
}

const templates: ApMcqTemplate[] = [
  /* ---------------- Unit 1 ---------------- */
  template("lim-factor", U1, (r) => {
    const a = r.int(1, 6);
    const p = r.int(-4, 5);
    const q = a * a + p * a;
    const L = 2 * a + p;
    const f = (x: number) => (x * x + p * x - q) / (x - a);
    check(Math.abs(f(a + 1e-6) - L) < 1e-3);
    return {
      prompt: `What is lim (x → ${a}) of (${poly([[1, 2], [p, 1], [-q, 0]])}) / (x − ${a})?`,
      answer: num(L),
      wrong: [num(a + p), num(2 * a - p), "The limit does not exist"],
      explanation: `The numerator factors as (x − ${a})(x + ${a + p}), so after cancelling the common factor the limit is ${a} + ${a + p} = ${L}. Stopping at the 0/0 form does not mean the limit fails to exist.`,
    };
  }),
  template("lim-infinity", U1, (r) => {
    const a = r.int(2, 9);
    let b = r.int(2, 9);
    if (b === a) b = a + 1;
    const n = r.pick([2, 3]);
    const s = r.int(1, 7);
    const t = r.int(1, 7);
    return {
      prompt: `What is lim (x → ∞) of (${poly([[a, n], [-s, 1], [t, 0]])}) / (${poly([[b, n], [t, n - 1], [-s, 0]])})?`,
      answer: frac(a, b),
      wrong: [frac(b, a), "0", "The limit is infinite"],
      explanation: `The numerator and denominator have the same degree ${n}, so the limit is the ratio of leading coefficients, ${a}/${b}, which is ${frac(a, b)}. Lower-degree terms vanish relative to the leading terms.`,
    };
  }),
  template("continuity-constant", U1, (r) => {
    const c = r.int(2, 5);
    const k = r.int(1, 6);
    const d = k * c + 1 - c * c;
    return {
      prompt: `The function f is defined by f(x) = mx + 1 for x < ${c} and f(x) = ${poly([[1, 2], [d, 0]])} for x ≥ ${c}. For what value of m is f continuous at x = ${c}?`,
      answer: num(k),
      wrong: [frac(c * c + d, c), num(2 * c), frac(c * c - d - 1, c)],
      explanation: `Continuity needs the left limit ${c}m + 1 to equal f(${c}) = ${c * c + d}, so m = ${k}. Matching the slopes (m = ${2 * c}) is the requirement for differentiability, not continuity.`,
    };
  }),
  template("limit-from-table", U1, (r) => {
    const a = r.int(2, 7);
    const L = r.int(1, 9);
    const v = L + r.pick([-3, -2, 2, 3, 4]);
    const left = [-0.3, -0.03, -0.003].map((d) => fmt(L + d, 3));
    const right = [0.004, 0.04, 0.4].map((d) => fmt(L + d, 3));
    const xs = [-0.1, -0.01, -0.001, 0, 0.001, 0.01, 0.1].map((d) => fmt(a + d, 3));
    const fs = [...left, num(v), ...right];
    return {
      prompt: `The table gives values of a function f near x = ${a}. Based on the table, what is the most reasonable value of lim (x → ${a}) f(x)?`,
      answer: num(L),
      wrong: [num(v), "The limit does not exist", fmt((L + v) / 2)],
      explanation: `As x approaches ${a} from both sides the values of f approach ${L}, so the limit is ${L}. The value f(${a}) = ${v} is irrelevant to the limit, and averaging it with the nearby values has no basis.`,
      passage: table(`cab-lim-${a}-${L}-${v}`, "Values of f near x = " + a, `Values of f(x) for x near ${a}`, ["x", ...xs], [["f(x)", ...fs]]),
    };
  }),
  template("sine-limit", U1, (r) => {
    const k = r.int(2, 9);
    let m = r.int(2, 9);
    if (m === k) m += 1;
    return {
      prompt: `What is lim (x → 0) of sin(${k}x) / (${m}x)?`,
      answer: frac(k, m),
      wrong: [frac(m, k), "1", "0"],
      explanation: `Since sin(${k}x)/(${k}x) approaches 1, the quotient equals (${k}/${m}) · sin(${k}x)/(${k}x), which approaches ${frac(k, m)}. Inverting the ratio, or using 1 or 0, ignores the coefficients.`,
    };
  }),
  template("vertical-asymptote", U1, (r) => {
    const p = r.int(1, 6);
    let q = r.int(1, 7);
    if (q === p) q += 1;
    const s = r.int(1, 5);
    return {
      prompt: `Which of the following is an equation of a vertical asymptote of the graph of f(x) = (${poly([[1, 2], [s - p, 1], [-p * s, 0]])}) / (${poly([[1, 2], [-(p + q), 1], [p * q, 0]])})?`,
      answer: `x = ${q}`,
      wrong: [`x = ${p}`, `x = ${-s}`, "y = 1"],
      explanation: `Factoring gives f(x) = (x − ${p})(x + ${s}) / ((x − ${p})(x − ${q})). The factor x − ${p} cancels and leaves a hole, so only x = ${q} makes the denominator zero without the numerator. The line y = 1 is a horizontal asymptote.`,
    };
  }),

  /* ---------------- Unit 2 ---------------- */
  template("power-rule-point", U2, (r) => {
    const a = r.int(2, 5);
    const b = nonzero(r, -6, 6);
    const c = nonzero(r, -8, 8);
    const k = r.pick([-2, -1, 1, 2, 3]);
    const f = (x: number) => a * x ** 3 + b * x ** 2 + c * x;
    const key = 3 * a * k * k + 2 * b * k + c;
    check(Math.abs(deriv(f, k) - key) < 1e-3);
    return {
      prompt: `If f(x) = ${poly([[a, 3], [b, 2], [c, 1]])}, what is f′(${k})?`,
      answer: num(key),
      wrong: [num(f(k)), num(3 * a * k * k + 2 * b * k), num(3 * a * k * k + 2 * b + c)],
      explanation: `Here f′(x) = ${poly([[3 * a, 2], [2 * b, 1], [c, 0]])}, and substituting x = ${k} gives ${key}. Evaluating f itself, dropping the constant term from the derivative, or losing a factor of x each give a different number.`,
    };
  }),
  template("product-rule-table", U2, (r) => {
    const t = fgTable(r, 3, false);
    const i = r.int(0, 2);
    const key = t.fp[i]! * t.g[i]! + t.f[i]! * t.gp[i]!;
    return {
      prompt: `The function h is defined by h(x) = f(x) · g(x). Using the table, what is h′(${t.xs[i]})?`,
      answer: num(key),
      wrong: [num(t.fp[i]! * t.gp[i]!), num(t.fp[i]! * t.g[i]! - t.f[i]! * t.gp[i]!), num(t.f[i]! * t.g[i]!)],
      explanation: `By the product rule h′ = f′g + fg′, so h′(${t.xs[i]}) = (${t.fp[i]})(${t.g[i]}) + (${t.f[i]})(${t.gp[i]}) = ${key}. Multiplying the derivatives, subtracting the terms, or giving h itself are the usual slips.`,
      passage: t.passage,
    };
  }),
  template("quotient-rule-table", U2, (r) => {
    const t = fgTable(r, 3, false);
    const i = r.int(0, 2);
    const g = t.g[i]!;
    if (g === 0) throw new Error("zero denominator");
    const f = t.f[i]!;
    const fp = t.fp[i]!;
    const gp = t.gp[i]!;
    return {
      prompt: `The function k is defined by k(x) = f(x) / g(x). Using the table, what is k′(${t.xs[i]})?`,
      answer: frac(fp * g - f * gp, g * g),
      wrong: [frac(f * gp - fp * g, g * g), frac(fp, gp), frac(fp * g + f * gp, g * g)],
      explanation: `The quotient rule gives k′ = (f′g − fg′)/g², so k′(${t.xs[i]}) = ((${fp})(${g}) − (${f})(${gp}))/${g * g} = ${frac(fp * g - f * gp, g * g)}. Reversing the numerator or adding the products changes the sign structure.`,
      passage: t.passage,
    };
  }),
  template("chain-rule-table", U2, (r) => {
    const t = fgTable(r, 4, true);
    const i = r.int(0, 3);
    const gi = t.g[i]! - 1;
    const key = t.fp[gi]! * t.gp[i]!;
    return {
      prompt: `The function k is defined by k(x) = f(g(x)). Using the table, what is k′(${t.xs[i]})?`,
      answer: num(key),
      wrong: [num(t.fp[i]! * t.gp[i]!), num(t.f[gi]! * t.gp[i]!), num(t.fp[gi]! + t.gp[i]!)],
      explanation: `By the chain rule k′(${t.xs[i]}) = f′(g(${t.xs[i]})) · g′(${t.xs[i]}) = f′(${t.g[i]}) · ${t.gp[i]} = ${t.fp[gi]} · ${t.gp[i]} = ${key}. The derivative of f must be read at g(${t.xs[i]}), not at ${t.xs[i]}.`,
      passage: t.passage,
    };
  }),
  template("tangent-line", U2, (r) => {
    let p = 0;
    let q = 0;
    let s = 0;
    let a = 0;
    let m = 0;
    do {
      p = nonzero(r, -3, 3);
      q = r.int(-6, 6);
      s = r.int(-5, 5);
      a = r.pick([-2, -1, 1, 2, 3]);
      m = 2 * p * a + q;
    } while (m === 0);
    const y0 = p * a * a + q * a + s;
    const b = y0 - m * a;
    return {
      prompt: `Which of the following is an equation of the line tangent to the graph of y = ${poly([[p, 2], [q, 1], [s, 0]])} at x = ${a}?`,
      answer: line(m, b),
      wrong: [line(m, y0), line(m, y0 + m * a), `y = ${num(y0)}`],
      explanation: `At x = ${a} the point is (${a}, ${y0}) and the slope is y′(${a}) = ${m}, so y − ${num(y0)} = ${num(m)}(x − ${num(a)}), which simplifies to ${line(m, b)}. Using ${num(y0)} as the intercept, or adding instead of subtracting m·a, misplaces the line.`,
    };
  }),
  template("derivative-definition", U2, (r) => {
    const b = r.int(2, 6);
    const n = r.int(3, 5);
    const key = n * b ** (n - 1);
    return {
      prompt: `What is lim (h → 0) of ((${b} + h)${sup(n)} − ${b ** n}) / h?`,
      answer: num(key),
      wrong: [num(n * b ** n), num(b ** (n - 1)), num(n * b)],
      explanation: `The limit is the derivative of f(x) = x${sup(n)} at x = ${b}, namely ${n}·${b}${sup(n - 1)} = ${key}. Forgetting the exponent as a factor, or failing to lower the power, gives the other values.`,
    };
  }),
  template("differentiable-piecewise", U2, (r) => {
    const c = r.int(3, 14);
    return {
      prompt: `The function f is defined by f(x) = x² for x ≤ ${c} and f(x) = mx + b for x > ${c}. For which values of m and b is f differentiable at x = ${c}?`,
      answer: `m = ${2 * c}, b = ${num(-c * c)}`,
      wrong: [`m = ${2 * c}, b = ${c * c}`, `m = ${c}, b = 0`, `m = ${c * c}, b = ${num(c * c - c * c * c)}`],
      explanation: `Differentiability needs both the slopes and the values to match at x = ${c}: m = 2·${c} = ${2 * c} and ${c * c} = ${2 * c}·${c} + b, so b = ${-c * c}. Taking the slope from f(${c}) or ignoring continuity fails one of the two conditions.`,
    };
  }),
  template("average-rate-table", U2, (r) => {
    const ts = [r.int(0, 2)];
    for (let i = 0; i < 4; i++) ts.push(ts[i]! + r.int(1, 4));
    const s = ts.map(() => r.int(0, 40));
    const i = r.int(0, 2);
    const j = r.int(i + 2, 4);
    if (s[j] === s[i]) s[j] = s[i]! + r.int(1, 5);
    const ds = s[j]! - s[i]!;
    const dt = ts[j]! - ts[i]!;
    return {
      prompt: `A particle moves along a line, and its position s(t), in meters, is given in the table for selected times t in seconds. What is the average velocity of the particle over the interval ${ts[i]} ≤ t ≤ ${ts[j]}?`,
      answer: `${frac(ds, dt)} m/s`,
      wrong: [`${frac(s[j]! + s[i]!, ts[j]! + ts[i]!)} m/s`, `${frac(dt, ds)} m/s`, `${frac(ds, j - i)} m/s`],
      explanation: `Average velocity is the change in position over the change in time: (${s[j]} − ${s[i]})/(${ts[j]} − ${ts[i]}) = ${frac(ds, dt)} m/s. Dividing by the number of table entries instead of the elapsed time is a common error.`,
      passage: table(`cab-pos-${ts.join("_")}-${s.join("_")}`, "Position of a particle", "Position s(t) of a particle moving along a line", ["t (seconds)", ...ts.map(String)], [["s(t) (meters)", ...s.map(String)]]),
    };
  }),

  /* ---------------- Unit 3 ---------------- */
  template("chain-rule-point", U3, (r) => {
    const a = r.pick([2, 3, 4, 5, -2, -3]);
    const k = r.pick([-2, -1, 1, 2, 3]);
    const u = r.pick([1, 2, -1, -2, 3]);
    const b = u - a * k;
    const n = r.pick([3, 4]);
    const f = (x: number) => (a * x + b) ** n;
    const key = n * a * u ** (n - 1);
    check(Math.abs(deriv(f, k) - key) < 1e-2 * Math.max(1, Math.abs(key)));
    return {
      prompt: `If f(x) = (${poly([[a, 1], [b, 0]])})${sup(n)}, what is f′(${k})?`,
      answer: num(key),
      wrong: [num(n * u ** (n - 1)), num(n * a * u ** n), num(a * u ** (n - 1))],
      explanation: `By the chain rule f′(x) = ${n}(${poly([[a, 1], [b, 0]])})${sup(n - 1)} · ${a}, and at x = ${k} the inner expression equals ${u}, giving ${n}·${a}·${num(u ** (n - 1))} = ${key}. Omitting the inner derivative ${a} or the factor ${n} gives the other values.`,
    };
  }),
  template("implicit-slope", U3, (r) => {
    const m = r.int(2, 4);
    const a = nonzero(r, -5, 5);
    const b = nonzero(r, -4, 4);
    const C = a * a + m * b * b;
    return {
      prompt: `The point (${num(a)}, ${num(b)}) lies on the curve x² + ${m}y² = ${C}. What is dy/dx at this point?`,
      answer: frac(-a, m * b),
      wrong: [frac(a, m * b), frac(-a, b), frac(-m * b, a)],
      explanation: `Differentiating implicitly gives 2x + ${2 * m}y · dy/dx = 0, so dy/dx = −x/(${m}y). At (${num(a)}, ${num(b)}) this is ${frac(-a, m * b)}. Dropping the factor ${m}, losing the minus sign, or inverting the ratio each give a different value.`,
    };
  }),
  template("inverse-derivative", U3, (r) => {
    const xs = [1, 2, 3];
    const f = r.shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 3);
    const fp = xs.map(() => nonzero(r, -4, 5));
    const i = r.int(0, 2);
    const b = f[i]!;
    return {
      prompt: `The function f is differentiable and one-to-one, with selected values in the table. If g is the inverse function of f, what is g′(${b})?`,
      answer: frac(1, fp[i]!),
      wrong: [num(fp[i]!), frac(-1, fp[i]!), frac(1, b)],
      explanation: `Since f(${xs[i]}) = ${b}, g(${b}) = ${xs[i]}, and g′(${b}) = 1/f′(g(${b})) = 1/f′(${xs[i]}) = ${frac(1, fp[i]!)}. Using f′ directly, flipping the sign, or taking 1/${b} misapplies the inverse-function rule.`,
      passage: table(`cab-inv-${f.join("_")}-${fp.join("_")}`, "Values of f and f′", "Selected values of f and f′", ["x", "1", "2", "3"], [["f(x)", ...f.map(String)], ["f′(x)", ...fp.map(num)]]),
    };
  }),
  template("derivative-forms", U3, (r) => {
    const k = r.int(2, 5);
    const a = r.int(1, 7);
    const kind = r.pick(["ln", "exp", "sin"] as const);
    const inner = poly([[k, 2], [a, 0]]);
    if (kind === "ln") {
      const f = (x: number) => Math.log(k * x * x + a);
      check(Math.abs(deriv(f, 0.7) - (2 * k * 0.7) / (k * 0.49 + a)) < 1e-6);
      return {
        prompt: `If f(x) = ln(${inner}), then f′(x) =`,
        answer: `${cx(2 * k, "x")} / (${inner})`,
        wrong: [`1 / (${inner})`, `${cx(2 * k, "x")} · ln(${inner})`, `${cx(2 * k, "x")}`],
        explanation: `The derivative of ln u is u′/u. With u = ${inner}, u′ = ${2 * k}x, so f′(x) = ${2 * k}x/(${inner}). Dropping u′ or the denominator, or multiplying by the logarithm, misuses the rule.`,
      };
    }
    const u = `${k}x²`;
    if (kind === "exp") {
      return {
        prompt: `If f(x) = e^(${u}), then f′(x) =`,
        answer: `${2 * k}x · e^(${u})`,
        wrong: [`e^(${u})`, `${u} · e^(${k * 2 - 1}x²)`, `${2 * k}x · e^(${k}x)`],
        explanation: `The derivative of e^u is u′e^u, and with u = ${u} we have u′ = ${2 * k}x, so f′(x) = ${2 * k}x · e^(${u}). Leaving out u′ or lowering the exponent as in a power rule is wrong.`,
      };
    }
    return {
      prompt: `If f(x) = sin(${u}), then f′(x) =`,
      answer: `${2 * k}x · cos(${u})`,
      wrong: [`cos(${u})`, `${2 * k}x · sin(${u})`, `−${2 * k}x · cos(${u})`],
      explanation: `The derivative of sin u is u′ cos u, and with u = ${u} we have u′ = ${2 * k}x, so f′(x) = ${2 * k}x · cos(${u}). Omitting u′, keeping sine, or inserting a minus sign are the common mistakes.`,
    };
  }),
  template("second-derivative", U3, (r) => {
    const a = r.int(1, 4);
    const b = nonzero(r, -5, 5);
    const c = nonzero(r, -6, 6);
    const k = r.pick([-2, -1, 1, 2, 3]);
    const f = (x: number) => a * x ** 4 + b * x ** 3 + c * x;
    const key = 12 * a * k * k + 6 * b * k;
    const h = 1e-3;
    check(Math.abs((f(k + h) - 2 * f(k) + f(k - h)) / (h * h) - key) < 0.5);
    return {
      prompt: `If f(x) = ${poly([[a, 4], [b, 3], [c, 1]])}, what is f″(${k})?`,
      answer: num(key),
      wrong: [num(4 * a * k ** 3 + 3 * b * k * k + c), num(12 * a * k * k + 6 * b), num(24 * a * k + 6 * b)],
      explanation: `Here f″(x) = ${poly([[12 * a, 2], [6 * b, 1]])}, so f″(${k}) = ${key}. The first derivative value, a dropped factor of x, and the third derivative are the distractors.`,
    };
  }),
  template("arctan-derivative", U3, (r) => {
    const k = r.int(2, 13);
    return {
      prompt: `If f(x) = arctan(x/${k}), what is f′(${k})?`,
      answer: frac(1, 2 * k),
      wrong: ["1/2", frac(k, 2), frac(1, k * (1 + k * k))],
      explanation: `The derivative is f′(x) = (1/${k}) / (1 + (x/${k})²). At x = ${k} the denominator is 2, so f′(${k}) = 1/${2 * k}. Leaving out the inner factor 1/${k} gives 1/2, and inverting it gives ${frac(k, 2)}.`,
    };
  }),

  /* ---------------- Unit 4 ---------------- */
  template("related-circle", U4, (r) => {
    const rad = r.int(3, 9);
    const q = r.int(2, 5);
    return {
      prompt: `The radius of a circular oil slick increases at a constant rate of ${q} cm/s. At the instant when the radius is ${rad} cm, how fast is the area of the slick increasing?`,
      answer: `${2 * rad * q}π cm²/s`,
      wrong: [`${rad * q}π cm²/s`, `${rad * rad * q}π cm²/s`, `${2 * q}π cm²/s`],
      explanation: `From A = πr², dA/dt = 2πr · dr/dt = 2π(${rad})(${q}) = ${2 * rad * q}π cm²/s. Omitting the 2 from the power rule, or using r² in place of 2r, changes the value.`,
    };
  }),
  template("related-ladder", U4, (r) => {
    const tri = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
    const [x, y, L] = r.int(0, 1) ? [tri[0]!, tri[1]!, tri[2]!] : [tri[1]!, tri[0]!, tri[2]!];
    const v = r.int(2, 4);
    return {
      prompt: `A ${L}-foot ladder leans against a vertical wall. The bottom of the ladder slides away from the wall at ${v} ft/s. At the instant the bottom is ${x} feet from the wall, how fast is the top of the ladder sliding down the wall?`,
      answer: `${frac(-x * v, y)} ft/s (height decreasing at ${frac(x * v, y)} ft/s)`,
      wrong: [`${frac(x * v, y)} ft/s (height increasing)`, `${frac(-y * v, x)} ft/s (height decreasing at ${frac(y * v, x)} ft/s)`, `${num(-v)} ft/s (height decreasing at ${v} ft/s)`],
      explanation: `With x² + y² = ${L * L}, differentiating gives x·dx/dt + y·dy/dt = 0, and y = ${y} at this instant, so dy/dt = −(${x})(${v})/${y} = ${frac(-x * v, y)} ft/s. The top moves down, and the ratio is x/y, not y/x.`,
    };
  }),
  template("related-sphere", U4, (r) => {
    const rad = r.pick([2, 3, 5, 6]);
    const q = r.int(2, 5);
    return {
      prompt: `Air is pumped into a spherical balloon so that its volume increases at ${4 * rad * rad * q}π cm³/s at the instant its radius is ${rad} cm. At that instant, how fast is the radius increasing?`,
      answer: `${q} cm/s`,
      wrong: [`${rad * q} cm/s`, `${4 * q} cm/s`, `${frac(q, rad)} cm/s`],
      explanation: `From V = (4/3)πr³, dV/dt = 4πr² · dr/dt, so dr/dt = ${4 * rad * rad * q}π / (4π · ${rad * rad}) = ${q} cm/s. Dividing by only 4πr or only r² gives the other values.`,
    };
  }),
  template("linearization-estimate", U4, (r) => {
    const a = r.int(1, 6);
    const p = r.int(3, 12);
    const m = nonzero(r, -5, 5);
    const d = r.pick([0.1, 0.2, 0.3, 0.5]);
    return {
      prompt: `The function f is differentiable with f(${a}) = ${p} and f′(${a}) = ${num(m)}. Using the line tangent to the graph of f at x = ${a}, what is the approximation of f(${fmt(a + d)})?`,
      answer: fmt(p + m * d),
      wrong: [fmt(m * d), fmt(p + m * (a + d)), fmt(p + d / m)],
      explanation: `The tangent line is L(x) = ${p} + (${num(m)})(x − ${a}), so L(${fmt(a + d)}) = ${p} + (${num(m)})(${d}) = ${fmt(p + m * d)}. Leaving out f(${a}), using x in place of the change in x, or dividing by the slope all misapply linearization.`,
    };
  }),
  template("tangent-over-under", U4, (r) => {
    const a = r.int(1, 5);
    const p = r.int(2, 9);
    const m = nonzero(r, -4, 4);
    const d = r.pick([0.2, 0.3, 0.4, 0.5]);
    const up = r.int(0, 1) === 1;
    const cond = up
      ? r.pick(["f″(x) > 0 for all x in the interval", "f′ is increasing on the interval"])
      : r.pick(["f″(x) < 0 for all x in the interval", "f′ is decreasing on the interval"]);
    const up1 = "an underestimate, because the graph of f is concave up and lies above its tangent lines";
    const dn1 = "an overestimate, because the graph of f is concave down and lies below its tangent lines";
    const up2 = "an overestimate, because the graph of f is concave up and lies below its tangent lines";
    const dn2 = "an underestimate, because the graph of f is concave down and lies above its tangent lines";
    return {
      prompt: `The function f satisfies f(${a}) = ${p} and f′(${a}) = ${num(m)}, and ${cond} [${a}, ${fmt(a + d)}]. The tangent line at x = ${a} is used to approximate f(${fmt(a + d)}). Which statement about the approximation is correct?`,
      answer: up ? up1 : dn1,
      wrong: up ? [dn1, up2, dn2] : [up1, dn2, up2],
      explanation: up
        ? "When f is concave up, the graph bends away from the tangent line on the upper side, so the tangent line lies below the graph and the estimate is too small."
        : "When f is concave down, the graph bends below its tangent line, so the tangent line lies above the graph and the estimate is too large.",
    };
  }),
  template("particle-motion", U4, (r) => {
    let A = 0;
    let B = 0;
    let c = 0;
    let v = 0;
    let acc = 0;
    do {
      A = r.int(3, 6);
      B = r.int(-9, 9);
      c = r.int(1, 5);
      v = 3 * c * c - 2 * A * c + B;
      acc = 6 * c - 2 * A;
    } while (v === 0 || acc === 0);
    const right = v > 0;
    const up = v * acc > 0;
    const name = (rt: boolean, sp: boolean) => `moving ${rt ? "right" : "left"} and ${sp ? "speeding up" : "slowing down"}`;
    return {
      prompt: `A particle moves along the x-axis so that its position at time t ≥ 0 is x(t) = ${poly([[1, 3], [-A, 2], [B, 1]]).replace(/x/g, "t")}. At time t = ${c}, the particle is`,
      answer: name(right, up),
      wrong: [name(right, !up), name(!right, up), name(!right, !up)],
      explanation: `Here v(t) = ${poly([[3, 2], [-2 * A, 1], [B, 0]]).replace(/x/g, "t")} gives v(${c}) = ${v}, and a(t) = ${poly([[6, 1], [-2 * A, 0]]).replace(/x/g, "t")} gives a(${c}) = ${acc}. The sign of v sets the direction, and the particle speeds up exactly when v and a share a sign.`,
    };
  }),

  /* ---------------- Unit 5 ---------------- */
  template("critical-point-signs", U5, (r) => {
    const s = r.pick([1, -1]);
    const a = r.int(-3, 2);
    const b = a + r.int(2, 5);
    const X = s > 0 ? "minimum" : "maximum";
    const Y = s > 0 ? "maximum" : "minimum";
    return {
      prompt: `The function f is continuous for all real x, and f′(x) = ${s < 0 ? "−" : ""}${linx(a)}${linx(b)}². Which of the following describes the relative extrema of f?`,
      answer: `A relative ${X} at x = ${a} and no relative extremum at x = ${b}`,
      wrong: [`A relative ${X} at x = ${a} and a relative ${Y} at x = ${b}`, `A relative ${Y} at x = ${a} and a relative ${X} at x = ${b}`, `No relative extremum at x = ${a} and a relative ${Y} at x = ${b}`],
      explanation: `The factor (x − ${b})² never changes sign, so f′ does not change sign at x = ${b} and there is no extremum there. At x = ${a}, f′ goes from ${s > 0 ? "negative to positive" : "positive to negative"}, which gives a relative ${X}.`,
    };
  }),
  template("absolute-extremum", U5, (r) => {
    const m = r.pick([2, 3, 4, 5]);
    const lo = -m - 1;
    const hi = 2 * m + r.int(1, 3);
    const f = (x: number) => x ** 3 - 3 * m * m * x;
    const vals = [lo, -m, m, hi].map(f);
    const key = Math.max(...vals);
    return {
      prompt: `What is the absolute maximum value of f(x) = ${poly([[1, 3], [-3 * m * m, 1]])} on the closed interval [${num(lo)}, ${hi}]?`,
      answer: num(key),
      wrong: [num(2 * m ** 3), num(-2 * m ** 3), num(f(lo))],
      explanation: `The critical points are x = ±${m}, and both endpoints must also be tested. Comparing f(${num(lo)}) = ${f(lo)}, f(${-m}) = ${f(-m)}, f(${m}) = ${f(m)} and f(${hi}) = ${f(hi)} shows the largest value is ${key}. The relative maximum 2·${m}³ and the left endpoint value are tempting but smaller, and the relative minimum is negative.`,
    };
  }),
  template("inflection-point", U5, (r) => {
    const k = nonzero(r, -3, 4);
    const m = r.int(-9, 9);
    const n = r.int(-5, 5);
    return {
      prompt: `At what value of x does the graph of f(x) = ${poly([[1, 3], [-3 * k, 2], [m, 1], [n, 0]])} have a point of inflection?`,
      answer: `x = ${num(k)}`,
      wrong: [`x = ${num(2 * k)}`, `x = ${num(-k)}`, `x = ${num(3 * k)}`],
      explanation: `Here f″(x) = ${poly([[6, 1], [-6 * k, 0]])}, which is zero at x = ${k} and changes sign there. The value ${2 * k} comes from setting only the quadratic part of f′ to zero, which locates a critical point rather than an inflection.`,
    };
  }),
  template("derivative-table-extremum", U5, (r) => {
    const a = r.int(1, 2);
    const b = r.int(4, 5);
    const s0 = r.pick([1, -1]);
    const xs = [0, 1, 2, 3, 4, 5, 6];
    const vals = xs.map((x) => (x === a || x === b ? 0 : (x < a || x > b ? s0 : -s0) * r.int(1, 8)));
    const maxAt = s0 > 0 ? a : b;
    const other = s0 > 0 ? b : a;
    const best = vals.indexOf(Math.max(...vals));
    return {
      prompt: `The function f is differentiable on [0, 6]. The table gives values of f′. At what value of x does f have a relative maximum on the open interval (0, 6)?`,
      answer: `x = ${maxAt}`,
      wrong: [`x = ${other}`, `x = ${best}`, "f has no relative maximum on (0, 6)"],
      explanation: `A relative maximum occurs where f′ changes from positive to negative. Here that happens at x = ${maxAt}. The other zero of f′ is a relative minimum, and the largest value of f′ shows where f is rising fastest, not where it peaks.`,
      passage: table(`cab-fp-${vals.join("_")}`, "Values of f′", "Selected values of f′(x)", ["x", ...xs.map(String)], [["f′(x)", ...vals.map(num)]]),
    };
  }),
  template("mean-value-theorem", U5, (r) => {
    const a = r.int(0, 4);
    const b = a + 2 * r.int(1, 3);
    const k = r.int(-4, 5);
    const w = r.int(-3, 6);
    const f = (x: number) => x * x + k * x + w;
    const slope = (f(b) - f(a)) / (b - a);
    check(slope === a + b + k);
    return {
      prompt: `Let f(x) = ${poly([[1, 2], [k, 1], [w, 0]])}. On the interval [${a}, ${b}], the Mean Value Theorem guarantees a value c with a < c < b such that f′(c) equals the average rate of change of f on the interval. What is c?`,
      answer: num((a + b) / 2),
      wrong: [num(a + b), num((b - a) / 2), num(a + b + k)],
      explanation: `The average rate of change is (f(${b}) − f(${a}))/${b - a} = ${slope}. Setting f′(c) = 2c + ${num(k)} = ${slope} gives c = ${(a + b) / 2}. The value ${slope} is the slope, not the location, and ${a + b} forgets to halve.`,
    };
  }),
  template("optimization-fence", U5, (r) => {
    const m = r.int(1, 14);
    const P = 12 * m;
    return {
      prompt: `A farmer has ${P} feet of fencing to enclose a rectangular pen. One side of the pen lies along a straight barn wall and needs no fence. What is the maximum possible area of the pen?`,
      answer: `${18 * m * m} square feet`,
      wrong: [`${9 * m * m} square feet`, `${16 * m * m} square feet`, `${36 * m * m} square feet`],
      explanation: `With width x, the length is ${P} − 2x, so A = x(${P} − 2x), which is maximized at x = ${P / 4} for an area of ${18 * m * m}. Fencing all four sides gives ${9 * m * m}, and counting the width only once gives ${36 * m * m}.`,
    };
  }),

  /* ---------------- Unit 6 ---------------- */
  template("ftc-chain", U6, (r) => {
    const c = r.pick([2, 3]);
    const ts = [1, 2, 3, 4, 9];
    const f = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5);
    const at = (t: number) => f[ts.indexOf(t)]!;
    return {
      prompt: `Let G(x) = ∫ from 0 to x² of f(t) dt, where f is continuous and selected values of f are given in the table. What is G′(${c})?`,
      answer: num(2 * c * at(c * c)),
      wrong: [num(at(c * c)), num(2 * c * at(c)), num(c * c * at(c * c))],
      explanation: `By the Fundamental Theorem and the chain rule, G′(x) = f(x²) · 2x, so G′(${c}) = ${2 * c} · f(${c * c}) = ${2 * c} · ${at(c * c)} = ${2 * c * at(c * c)}. Skipping the factor 2x, or reading f at ${c} instead of ${c * c}, are the errors to watch for.`,
      passage: table(`cab-ftc-${f.join("_")}`, "Values of f", "Selected values of f(t)", ["t", ...ts.map(String)], [["f(t)", ...f.map(num)]]),
    };
  }),
  template("riemann-table", U6, (r) => {
    const ts = [0];
    for (let i = 0; i < 4; i++) ts.push(ts[i]! + r.pick([1, 2, 3, 4]));
    const R = ts.map(() => r.int(2, 15));
    const method = r.pick(["left", "right", "trapezoidal"] as const);
    let left = 0;
    let right = 0;
    let trap = 0;
    for (let i = 0; i < 4; i++) {
      const w = ts[i + 1]! - ts[i]!;
      left += R[i]! * w;
      right += R[i + 1]! * w;
      trap += ((R[i]! + R[i + 1]!) / 2) * w;
    }
    const by = { left, right, trapezoidal: trap };
    const others = (["left", "right", "trapezoidal"] as const).filter((k) => k !== method).map((k) => by[k]);
    const kind = method === "left" ? "a left Riemann sum" : method === "right" ? "a right Riemann sum" : "a trapezoidal sum";
    return {
      prompt: `Water flows into a tank at a rate R(t), in gallons per minute, for 0 ≤ t ≤ ${ts[4]}. Selected values of R(t) are given in the table. Using ${kind} with the four subintervals determined by the table, what is the approximation of the total gallons that flow into the tank?`,
      answer: fmt(by[method], 2),
      wrong: [fmt(others[0]!, 2), fmt(others[1]!, 2), fmt(R.reduce((s, x) => s + x, 0), 2)],
      explanation: `The subintervals have unequal widths, so each term uses its own width. For this sum, the result is ${fmt(by[method], 2)} gallons. Using a different endpoint rule, or adding the rates without multiplying by widths, gives the other values.`,
      passage: table(`cab-riemann-${ts.join("_")}-${R.join("_")}`, "Flow rate into a tank", "Rate R(t) of water flowing into a tank", ["t (minutes)", ...ts.map(String)], [["R(t) (gallons per minute)", ...R.map(String)]]),
    };
  }),
  template("net-change-areas", U6, (r) => {
    const p = r.int(-3, 8);
    const A1 = r.int(6, 20);
    const A2 = r.int(2, 9);
    return {
      prompt: `The function f is differentiable on [1, 9] with f(1) = ${num(p)}. The graph of f′ lies above the x-axis on [1, 5] and below it on [5, 9]. The region between the graph of f′ and the x-axis has area ${A1} on [1, 5] and area ${A2} on [5, 9]. What is f(9)?`,
      answer: num(p + A1 - A2),
      wrong: [num(p + A1 + A2), num(p - A1 + A2), num(p + A1)],
      explanation: `By the Fundamental Theorem, f(9) = f(1) + ∫ f′ = ${num(p)} + ${A1} − ${A2} = ${p + A1 - A2}. The region below the axis contributes a negative amount, and the second region cannot be ignored.`,
    };
  }),
  template("accumulation-tank", U6, (r) => {
    const V0 = r.int(20, 80);
    const u = r.int(1, 4);
    const b = r.int(3, 12);
    const T = r.int(2, 5);
    const key = V0 + u * T ** 3 - b * T;
    return {
      prompt: `A tank initially holds ${V0} gallons of water. Water enters at the rate ${3 * u}t² gallons per minute and leaves at a constant ${b} gallons per minute, for 0 ≤ t ≤ ${T + 1}. How many gallons are in the tank at t = ${T}?`,
      answer: num(key),
      wrong: [num(u * T ** 3 - b * T), num(V0 + u * T ** 3 + b * T), num(V0 + 3 * u * T * T - b)],
      explanation: `The amount is ${V0} + ∫ from 0 to ${T} of (${3 * u}t² − ${b}) dt = ${V0} + ${u * T ** 3} − ${b * T} = ${key} gallons. Leaving out the starting amount, adding the outflow, or using the rates rather than their integrals gives the other values.`,
    };
  }),
  template("antiderivative-ivp", U6, (r) => {
    const u = r.int(1, 3);
    const w = nonzero(r, -3, 3);
    const z = r.int(-6, 6);
    const a0 = r.pick([1, 2]);
    const b0 = a0 + r.pick([1, 2]);
    const v = r.int(-5, 12);
    const F = (x: number) => u * x ** 3 + w * x * x + z * x;
    const C = v - F(a0);
    return {
      prompt: `The function f satisfies f′(x) = ${poly([[3 * u, 2], [2 * w, 1], [z, 0]])} and f(${a0}) = ${num(v)}. What is f(${b0})?`,
      answer: num(F(b0) + C),
      wrong: [num(F(b0)), num(F(b0) + v), num(3 * u * b0 * b0 + 2 * w * b0 + z + C)],
      explanation: `An antiderivative is ${poly([[u, 3], [w, 2], [z, 1]])} + C, and f(${a0}) = ${v} gives C = ${C}. Then f(${b0}) = ${F(b0)} + ${num(C)} = ${F(b0) + C}. Setting C = 0, using C = ${v}, or substituting into f′ are common errors.`,
    };
  }),
  template("integral-properties", U6, (r) => {
    const A = r.int(-4, 9);
    const B = r.int(-3, 10);
    const k = r.pick([2, 3, 4, -2]);
    const c = nonzero(r, -3, 5);
    return {
      prompt: `The function f is continuous with ∫ from 0 to 3 of f(x) dx = ${num(A)} and ∫ from 3 to 8 of f(x) dx = ${num(B)}. What is ∫ from 0 to 8 of (${cx(k, "f(x)")} ${c < 0 ? "−" : "+"} ${Math.abs(c)}) dx?`,
      answer: num(k * (A + B) + 8 * c),
      wrong: [num(k * (A + B) + c), num(A + B + 8 * c), num(k * (A - B) + 8 * c)],
      explanation: `The two integrals combine to ∫ from 0 to 8 of f = ${A + B}. The constant ${num(c)} integrates over a length of 8 to ${8 * c}, so the total is ${k}(${A + B}) + ${8 * c} = ${k * (A + B) + 8 * c}. The constant needs the full interval length and the factor ${k} applies to the integral of f.`,
    };
  }),

  /* ---------------- Unit 7 ---------------- */
  template("exponential-solution", U7, (r) => {
    const k = r.pick([3, 4, 5, -1, -2, -3]);
    const y0 = r.int(2, 9);
    const T = r.int(2, 3);
    return {
      prompt: `If dy/dx = ${num(k)}y and y(0) = ${y0}, what is y(${T})?`,
      answer: `${y0}${ex(k * T)}`,
      wrong: [`${y0}${ex(k + T)}`, `${y0 * T}${ex(k)}`, num(y0 + k * T)],
      explanation: `Separating variables gives y = Ce^(${num(k)}x), and y(0) = ${y0} gives C = ${y0}. So y(${T}) = ${y0}${ex(k * T)}. Adding instead of multiplying the exponent, or treating the growth as linear, ignores the exponential form.`,
    };
  }),
  template("newton-cooling", U7, (r) => {
    const A = r.int(10, 25);
    const T0 = r.pick([60, 70, 80, 90, 95]);
    const k = r.pick(["0.1", "0.2", "0.3", "0.5"]);
    return {
      prompt: `A cup of liquid at ${T0}°C is placed in a room kept at ${A}°C. The temperature T of the liquid, in °C, satisfies dT/dt = −${k}(T − ${A}) for t ≥ 0, where t is in minutes. Which of the following gives T(t)?`,
      answer: `T = ${A} + ${T0 - A}e^(−${k}t)`,
      wrong: [`T = ${A} + ${T0}e^(−${k}t)`, `T = ${T0 - A}e^(−${k}t)`, `T = ${A} + ${T0 - A}e^(${k}t)`],
      explanation: `Solving gives T − ${A} = Ce^(−${k}t), and T(0) = ${T0} gives C = ${T0 - A}. So T = ${A} + ${T0 - A}e^(−${k}t). Using ${T0} as C ignores the ambient shift, dropping ${A} loses the equilibrium, and a positive exponent would make the liquid hotter.`,
    };
  }),
  template("slope-at-point", U7, (r) => {
    const forms: [string, (x: number, y: number) => number][] = [
      ["x − y", (x, y) => x - y],
      ["xy", (x, y) => x * y],
      ["x² − y", (x, y) => x * x - y],
      ["2x − y²", (x, y) => 2 * x - y * y],
      ["x + y²", (x, y) => x + y * y],
      ["y − x²", (x, y) => y - x * x],
    ];
    const [txt, g] = r.pick(forms);
    const p = nonzero(r, -3, 3);
    const q = nonzero(r, -3, 3);
    const key = g(p, q);
    return {
      prompt: `A slope field is drawn for the differential equation dy/dx = ${txt}. Which of the following is the slope of the line segment drawn at the point (${num(p)}, ${num(q)})?`,
      answer: num(key),
      wrong: [num(g(q, p)), num(-key), num(g(p, -q))],
      explanation: `The segment at (${num(p)}, ${num(q)}) has the slope found by substituting x = ${num(p)} and y = ${num(q)}, which gives ${key}. Swapping the coordinates or changing a sign before substituting gives a different slope.`,
    };
  }),
  template("equilibrium-limit", U7, (r) => {
    const a = r.int(-2, 3);
    const b = a + r.int(2, 5);
    const mode = r.pick(["mid", "above", "below"] as const);
    const y0 = mode === "mid" ? a + r.int(1, b - a - 1) : mode === "above" ? b + r.int(1, 3) : a - r.int(1, 3);
    const lim = mode === "below" ? "−∞" : num(b);
    const pool = [num(a), num(b), num(y0), "−∞"].filter((s) => s !== lim);
    return {
      prompt: `The function y satisfies dy/dx = (y − ${num(a)})(${b} − y) with y(0) = ${num(y0)}. What is lim (x → ∞) y(x)?`,
      answer: lim,
      wrong: [pool[0]!, pool[1]!, pool[2]!],
      explanation: `The equilibrium solutions are y = ${a} and y = ${b}. For ${a} < y < ${b} the slope is positive, and above ${b} it is negative, so solutions move toward ${b}; below ${a} the slope is negative and y decreases without bound. With y(0) = ${y0}, the limit is ${lim}.`,
    };
  }),
  template("separable-circle", U7, (r) => {
    const t = r.pick([
      [5, 3, 4],
      [5, 4, 3],
      [13, 5, 12],
      [13, 12, 5],
      [10, 6, 8],
      [10, 8, 6],
      [17, 8, 15],
      [17, 15, 8],
      [15, 9, 12],
      [15, 12, 9],
      [20, 12, 16],
      [20, 16, 12],
      [25, 7, 24],
      [25, 24, 7],
    ]);
    const [R, x0, y] = [t[0]!, t[1]!, t[2]!];
    return {
      prompt: `The function y satisfies dy/dx = −x/y with y(0) = ${R} and y > 0. What is y(${x0})?`,
      answer: num(y),
      wrong: [num(R - x0), `√${R * R + x0 * x0}`, num(y * y)],
      explanation: `Separating gives y dy = −x dx, so y² = −x² + C, and y(0) = ${R} gives C = ${R * R}. Then y(${x0})² = ${R * R} − ${x0 * x0} = ${y * y}, so y = ${y}. Adding the squares, skipping the square root, or subtracting directly each fail.`,
    };
  }),
  template("euler-two-steps", U7, (r) => {
    const p = r.int(-2, 3);
    const q = r.int(1, 3);
    const y0 = r.int(1, 4);
    const h = 0.5;
    const g = (x: number, y: number) => p * x + q * y;
    const y1 = y0 + h * g(0, y0);
    const y2 = y1 + h * g(0.5, y1);
    const flat = y0 + 2 * h * g(0, y0);
    const z1 = y0 + h * g(0.5, y0);
    const right = z1 + h * g(1, z1);
    return {
      prompt: `The function y satisfies dy/dx = ${p === 0 ? "" : `${poly([[p, 1]])} + `}${cx(q, "y")} with y(0) = ${y0}. Euler's method with two steps of equal size is used to approximate y(1). What is the approximation?`,
      answer: fmt(y2),
      wrong: [fmt(y1), fmt(flat), fmt(right)],
      explanation: `With step size 0.5, y₁ = ${y0} + 0.5·g(0, ${y0}) = ${fmt(y1)}, then y₂ = ${fmt(y1)} + 0.5·g(0.5, ${fmt(y1)}) = ${fmt(y2)}. Stopping after one step, keeping the initial slope for both steps, or reading slopes at the right endpoints each give other values.`,
    };
  }),

  /* ---------------- Unit 8 ---------------- */
  template("area-between", U8, (r) => {
    const k = r.int(2, 13);
    return {
      prompt: `What is the area of the region enclosed by the graphs of y = x² and y = ${k}x?`,
      answer: frac(k ** 3, 6),
      wrong: [frac(k ** 3, 2), frac(k ** 3, 3), frac(-(k ** 3), 6)],
      explanation: `The graphs meet at x = 0 and x = ${k}, and the line is above the parabola between them, so the area is ∫ from 0 to ${k} of (${k}x − x²) dx = ${k}³/2 − ${k}³/3 = ${frac(k ** 3, 6)}. The other values come from using only one curve or reversing the subtraction.`,
    };
  }),
  template("volume-disk", U8, (r) => {
    const k = r.int(1, 3);
    const a = r.int(1, 5);
    return {
      prompt: `The region bounded by the graph of y = ${cx(k, "x²")}, the x-axis, and the line x = ${a} is rotated about the x-axis. What is the volume of the solid?`,
      answer: fracPi(k * k * a ** 5, 5),
      wrong: [fracPi(k * a ** 3, 3), fracPi(k * a ** 4, 2), frac(k * k * a ** 5, 5)],
      explanation: `With disks, V = π ∫ from 0 to ${a} of (${cx(k, "x²")})² dx = π ∫ ${k * k}x⁴ dx = ${fracPi(k * k * a ** 5, 5)}. The radius must be squared before integrating, the disk method (not shells) applies here, and the factor π cannot be dropped.`,
    };
  }),
  template("average-value", U8, (r) => {
    const A = r.int(1, 5);
    const B = nonzero(r, -4, 6);
    const c = r.int(2, 6);
    return {
      prompt: `What is the average value of f(x) = ${poly([[A, 2], [B, 0]])} on the interval [0, ${c}]?`,
      answer: frac(A * c * c + 3 * B, 3),
      wrong: [frac(A * c ** 3 + 3 * B * c, 3), frac(A * c * c + 2 * B, 2), frac(A * c * c, 3)],
      explanation: `The average value is (1/${c}) ∫ from 0 to ${c} of (${poly([[A, 2], [B, 0]])}) dx = (1/${c})(${frac(A * c ** 3 + 3 * B * c, 3)}) = ${frac(A * c * c + 3 * B, 3)}. The integral alone is not an average, and the mean of the endpoint values is a different quantity.`,
    };
  }),
  template("distance-traveled", U8, (r) => {
    const k = r.int(2, 7);
    const T = k + r.pick([1, 2, 3, 4].filter((d) => 2 * d !== k));
    const F = (t: number) => 2 * t ** 3 - 3 * k * t * t;
    const dist = Math.abs(F(k) - F(0)) + Math.abs(F(T) - F(k));
    return {
      prompt: `A particle moves along a line with velocity v(t) = t² − ${k}t meters per second. What is the total distance the particle travels from t = 0 to t = ${T}?`,
      answer: `${frac(dist, 6)} meters`,
      wrong: [`${frac(F(T), 6)} meters`, `${frac(F(T) - F(k), 6)} meters`, `${frac(k ** 3, 6)} meters`],
      explanation: `The velocity is negative on (0, ${k}) and positive afterward, so the distance is |∫ from 0 to ${k} v| + ∫ from ${k} to ${T} v = ${frac(k ** 3, 6)} + ${frac(F(T) - F(k), 6)} = ${frac(dist, 6)} meters. The net displacement ${frac(F(T), 6)} lets the backward motion cancel part of the forward motion.`,
    };
  }),
];

/* ---------------- Written conceptual and stimulus items ---------------- */

const valueTable: TrackPassage = {
  id: "cab-w-values",
  title: "Selected values of a function",
  intro: "The function f is continuous on [0, 6] and differentiable on (0, 6). Selected values are shown.",
  table: { caption: "Selected values of f(x)", headers: ["x", "0", "2", "4", "6"], rows: [["f(x)", "−3", "1", "5", "−2"]] },
};

const graphOfDerivative: TrackPassage = {
  id: "cab-w-fprime-graph",
  title: "The graph of f′",
  paragraphs: [
    "The graph of f′, the derivative of a continuous function f, is described on the interval [−4, 6]. It lies above the x-axis on (−4, −1), crosses the x-axis at x = −1, lies below the x-axis on (−1, 3), crosses the x-axis at x = 3, and lies above the x-axis on (3, 6). The graph of f′ is decreasing on (−4, 1) and increasing on (1, 6).",
  ],
};

const written: Written[] = [
  {
    id: "cab-ivt-sign",
    skill: U1,
    prompt: "Based on the table, which of the following statements must be true?",
    choices: [
      "f(x) = 0 for at least one x in (0, 2).",
      "f′(x) = 0 for at least one value of x in the interval (0, 2).",
      "f(x) = 0 for exactly one value of x in the interval (0, 6).",
      "f has a relative maximum at x = 4, where f takes its greatest tabulated value.",
    ],
    answer: 0,
    explanation:
      "Because f is continuous and f(0) = −3 is negative while f(2) = 1 is positive, the Intermediate Value Theorem guarantees a zero between them. The table does not guarantee that f′ vanishes there, and the sign changes again between 4 and 6, so there is more than one zero.",
    passage: valueTable,
  },
  {
    id: "cab-mvt-table",
    skill: U5,
    prompt: "Which of the following must be true on the interval [2, 4]?",
    choices: [
      "f′(c) = 2 for some c in (2, 4).",
      "f′(c) = 0 for at least one value of c in (2, 4).",
      "f′(c) = 4 for at least one value of c in (2, 4).",
      "f′(3) = 2, because 3 is the midpoint of the interval (2, 4).",
    ],
    answer: 0,
    explanation:
      "The average rate of change on [2, 4] is (5 − 1)/(4 − 2) = 2, and the Mean Value Theorem guarantees a point where f′ equals it. The theorem does not say where, so f′(3) need not be 2, and nothing forces a zero or a value of 4.",
    passage: valueTable,
  },
  {
    id: "cab-trapezoid-table",
    skill: U6,
    prompt: "Using a trapezoidal sum with the three subintervals of equal width given by the table, what is the approximation of ∫ from 0 to 6 of f(x) dx?",
    choices: ["7", "6", "8", "1"],
    answer: 0,
    explanation:
      "Each subinterval has width 2, so the sum is 2·(−3 + 1)/2 + 2·(1 + 5)/2 + 2·(5 + (−2))/2 = −2 + 6 + 3 = 7. The left sum would give 6, the right sum 8, and adding values without widths gives 1.",
    passage: valueTable,
  },
  {
    id: "cab-fprime-max",
    skill: U5,
    prompt: "At what value of x does f have a relative maximum on the open interval (−4, 6)?",
    choices: ["x = −1", "x = −4", "x = 1", "x = 3"],
    answer: 0,
    explanation:
      "A relative maximum occurs where f′ changes from positive to negative, which happens at x = −1. At x = 3 the sign changes from negative to positive, giving a relative minimum, and x = 1 is where f′ stops decreasing, not where it changes sign.",
    passage: graphOfDerivative,
  },
  {
    id: "cab-fprime-inflection",
    skill: U5,
    prompt: "Which of the following identifies a point of inflection of the graph of f, with the correct reason?",
    choices: [
      "x = 1, because f′ changes from decreasing to increasing there",
      "x = −1, because f′ changes from positive to negative and f is concave down",
      "x = 3, because f′ changes from negative to positive at that point",
      "There is no point of inflection, because f′ is zero at two points",
    ],
    answer: 0,
    explanation:
      "Points of inflection occur where the concavity of f changes, that is, where f′ switches between increasing and decreasing. This happens at x = 1. The sign changes of f′ at −1 and 3 locate extrema, not inflection points.",
    passage: graphOfDerivative,
  },
  {
    id: "cab-fprime-concavity",
    skill: U5,
    prompt: "On the interval (3, 6), which of the following is true about the graph of f?",
    choices: [
      "It is increasing and concave up.",
      "It is increasing and concave down.",
      "It is decreasing and concave up.",
      "It is decreasing and concave down.",
    ],
    answer: 0,
    explanation:
      "On (3, 6) the graph of f′ is above the x-axis, so f is increasing, and f′ is increasing there, so f″ is positive and f is concave up. The other descriptions pair the wrong sign of f′ or f″ with this interval.",
    passage: graphOfDerivative,
  },
  {
    id: "cab-corner",
    skill: U2,
    prompt: "Let f(x) = |x − 2|. Which of the following statements about f at x = 2 is true?",
    choices: [
      "f is continuous at x = 2, but f′(2) does not exist.",
      "f is differentiable at x = 2 because every continuous function is differentiable.",
      "f is not continuous at x = 2, because the graph of f has a corner there.",
      "f′(2) = 0 because f has a minimum at x = 2.",
    ],
    answer: 0,
    explanation:
      "The absolute value function is continuous everywhere, but at x = 2 its left-hand derivative is −1 and its right-hand derivative is 1, so no derivative exists. A minimum yields a zero derivative only where the function is differentiable.",
  },
  {
    id: "cab-sum-ordering",
    skill: U6,
    prompt:
      "The function f is positive, increasing, and concave up on [a, b]. Let L, R, and T be the left Riemann sum, right Riemann sum, and trapezoidal sum with the same n subintervals, and let I be the exact value of the integral. Which ordering is correct?",
    choices: ["L < I < T < R", "L < T < I < R", "R < T < I < L", "L < I < R < T"],
    answer: 0,
    explanation:
      "Because f is increasing, left rectangles lie below the graph and right rectangles above, so L < I < R. Because f is concave up, each trapezoid lies above the graph, so T exceeds I, and T is the average of L and R, so T < R.",
  },
  {
    id: "cab-critical-horizontal",
    skill: U5,
    prompt: "The function f is differentiable for all x, and f′(c) = 0. Which of the following must be true?",
    choices: [
      "The line tangent to the graph of f at x = c is horizontal.",
      "f has a relative extremum at x = c, because the slope is zero.",
      "f″(c) = 0, because f′ is zero at c.",
      "f has a point of inflection at x = c.",
    ],
    answer: 0,
    explanation:
      "A zero derivative means the tangent line has slope zero, so it is horizontal. The function f(x) = x³ shows that f′(0) = 0 does not guarantee an extremum, and neither f″(c) = 0 nor an inflection point follows from f′(c) = 0 alone.",
  },
  {
    id: "cab-ftc-value",
    skill: U6,
    prompt: "Let g(x) = ∫ from 1 to x of √(t³ + 8) dt for x ≥ 1. What is g′(2)?",
    choices: ["4", "0", "3", "8"],
    answer: 0,
    explanation:
      "By the Fundamental Theorem of Calculus, g′(x) = √(x³ + 8), so g′(2) = √16 = 4. The value 0 is g(1), the value 3 comes from reading the integrand at the lower limit, and 8 is the integrand with t = 0.",
  },
  {
    id: "cab-slope-field-words",
    skill: U7,
    prompt:
      "A slope field is drawn for the differential equation dy/dx = x(y − 1). Which of the following describes the horizontal segments of the slope field?",
    choices: [
      "Segments are horizontal along both the y-axis and the line y = 1.",
      "Segments are horizontal only at the point (0, 1).",
      "Segments are horizontal along the line x = 1 and along the line y = 0, because each factor is zero there.",
      "There are no horizontal segments, because the slope depends on both x and y.",
    ],
    answer: 0,
    explanation:
      "A segment is horizontal when dy/dx = x(y − 1) = 0, which happens when x = 0 or y = 1. That gives the whole y-axis and the whole line y = 1, not only their intersection. The other lines would need factors that this equation does not contain.",
  },
  {
    id: "cab-average-value-theorem",
    skill: U8,
    prompt:
      "The function f is continuous on [1, 5], and ∫ from 1 to 5 of f(x) dx = 12. Which of the following must be true?",
    choices: [
      "There is a value c in [1, 5] such that f(c) = 3.",
      "There is a value c in [1, 5] such that f(c) = 12.",
      "There is a value c in (1, 5) such that f′(c) = 3.",
      "f(x) = 3 for all x in [1, 5].",
    ],
    answer: 0,
    explanation:
      "The average value of f on [1, 5] is 12/4 = 3, and the Mean Value Theorem for Integrals guarantees that a continuous function attains its average value at some point. Nothing says f is constant or that its derivative equals 3.",
  },
];

export const CALCULUS_AB_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: written,
  mcqTemplates: templates,
};
