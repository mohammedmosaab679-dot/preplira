import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP Calculus BC, Section I. Items follow the CED's ten units, with weight on the BC-only topics:
 * infinite series (convergence tests, Taylor and Maclaurin series, Lagrange and alternating error
 * bounds, radius and interval of convergence), parametric, polar and vector-valued functions,
 * Euler's method, the logistic model, integration by parts, partial fractions, improper integrals
 * and arc length, together with the AB skills they build on. All stems, numbers and tables are original.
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
const U9 = "Unit 9: Parametric equations, polar coordinates, and vector-valued functions";
const U10 = "Unit 10: Infinite sequences and series";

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
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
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
/** A multiple of π: coefficient n/d, e.g. "3π/4". */
const fracPi = (n: number, d: number) => {
  const g = gcd(n, d) || 1;
  const a = n / g;
  const b = d / g;
  const top = a === 1 ? "π" : a === -1 ? "−π" : `${num(a)}π`;
  return b === 1 ? top : `${top}/${b}`;
};
const lnr = (n: number, d = 1) => {
  const g = gcd(n, d) || 1;
  const a = n / g;
  const b = d / g;
  return b === 1 ? `ln ${a}` : `ln(${a}/${b})`;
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
/** A polynomial in a named variable, coefficients highest power first. */
const polyIn = (cs: number[], v: string) => {
  const deg = cs.length - 1;
  let out = "";
  cs.forEach((c, i) => {
    const d = deg - i;
    if (c === 0) return;
    const a = Math.abs(c);
    const body = d === 0 ? String(a) : `${a === 1 ? "" : a}${v}${d === 1 ? "" : sup(d)}`;
    out += out ? (c < 0 ? " − " : " + ") + body : (c < 0 ? "−" : "") + body;
  });
  return out || "0";
};
const linx = (a: number) => (a === 0 ? "x" : a > 0 ? `(x − ${a})` : `(x + ${-a})`);
const check = (ok: boolean) => {
  if (!ok) throw new Error("second-check failed");
};
const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const nonzero = (r: ApRandom, lo: number, hi: number) => {
  let v = 0;
  while (v === 0) v = r.int(lo, hi);
  return v;
};
const simpson = (f: (x: number) => number, a: number, b: number, steps = 2000) => {
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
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

/** Hyphen-minus before a digit becomes a true minus sign in all visible text. */
const mn = (s: string) => s.replace(/(^|[\s(,=⟨[])-(?=\d)/g, "$1−");

/** A template body may offer more than three wrong answers; the first three distinct ones are used. */
type Cand = Omit<Made, "wrong"> & { wrong: string[] };
const template = (id: string, skill: string, fn: (r: ApRandom) => Cand): ApMcqTemplate => ({
  id: `cbc-${id}`,
  skill,
  make: (r) => {
    const d = fn(r);
    const answer = mn(d.answer);
    const seen = new Set([answer.trim()]);
    const wrong: string[] = [];
    for (const w0 of d.wrong) {
      const w = mn(w0);
      if (wrong.length < 3 && !seen.has(w.trim())) {
        seen.add(w.trim());
        wrong.push(w);
      }
    }
    while (wrong.length < 3) {
      const padded = pad(answer, seen);
      if (!padded) throw new Error(`${id}: repeated choice`);
      seen.add(padded);
      wrong.push(padded);
    }
    return {
      ...d,
      prompt: mn(d.prompt),
      answer,
      wrong: wrong as Made["wrong"],
      explanation: mn(d.explanation),
    };
  },
});

const table = (id: string, title: string, caption: string, headers: string[], rows: string[][]): TrackPassage => ({
  id,
  title,
  table: { caption, headers, rows },
});

/** A coprime pair p < q. */
function coprime(r: ApRandom, qLo: number, qHi: number) {
  for (let i = 0; i < 40; i++) {
    const q = r.int(qLo, qHi);
    const p = r.int(1, q - 1);
    if (gcd(p, q) === 1) return [p, q] as const;
  }
  throw new Error("no coprime pair");
}

/** Values of f and its derivatives at x = 1, 2, 3 for chain-rule items. */
function fgTable(r: ApRandom) {
  const nz = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
  const xs = [1, 2, 3];
  const f = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 3);
  const fp = r.shuffle(nz).slice(0, 3);
  const g = xs.map(() => r.int(1, 3));
  const gp = r.shuffle(nz).slice(0, 3);
  const id = `cbc-fg-${[...f, ...fp, ...g, ...gp].join("_")}`;
  return {
    xs,
    f,
    fp,
    g,
    gp,
    passage: table(
      id,
      "Values of f, g and their derivatives",
      "Selected values of the differentiable functions f and g and their derivatives",
      ["x", "f(x)", "f′(x)", "g(x)", "g′(x)"],
      xs.map((x, i) => [String(x), num(f[i]!), num(fp[i]!), num(g[i]!), num(gp[i]!)]),
    ),
  };
}

const templates: ApMcqTemplate[] = [
  /* ---------------- Unit 10: series ---------------- */
  template("geo-sum", U10, (r) => {
    const a = r.int(2, 9);
    const [p, q] = coprime(r, 3, 8);
    const s = r.pick([1, -1]);
    const rho = s === 1 ? `${p}/${q}` : `−${p}/${q}`;
    let sum = 0;
    for (let n = 0; n < 400; n++) sum += a * (s * (p / q)) ** n;
    check(near(sum, (a * q) / (q - s * p), 1e-6));
    return {
      prompt: `What is the sum of the infinite series ${a} + ${a}(${rho}) + ${a}(${rho})² + ${a}(${rho})³ + ⋯ ?`,
      answer: frac(a * q, q - s * p),
      wrong: [frac(a * q, q + s * p), frac(a * q, s * p), "The series diverges"],
      explanation: `This is geometric with first term ${a} and ratio ${rho}, whose absolute value is less than 1, so the sum is ${a}/(1 − (${rho})) = ${frac(a * q, q - s * p)}. Using 1 + r in the denominator, or dividing by r alone, misapplies the formula.`,
    };
  }),
  template("interval-conv", U10, (r) => {
    const c = r.int(-5, 5);
    const k = r.int(2, 7);
    const v = r.int(0, 3);
    const lo = num(c - k);
    const hi = num(c + k);
    const forms = [`[${lo}, ${hi})`, `[${lo}, ${hi}]`, `(${lo}, ${hi}]`, `(${lo}, ${hi})`];
    const base = `${linx(c)}`;
    const terms = [
      `Σ from n = 0 to ∞ of ${base}^n / (${k}^n (n + 1))`,
      `Σ from n = 1 to ∞ of ${base}^n / (${k}^n · n²)`,
      `Σ from n = 1 to ∞ of (−1)^n ${base}^n / (${k}^n · n)`,
      `Σ from n = 1 to ∞ of n · ${base}^n / ${k}^n`,
    ];
    const why = [
      `At the right endpoint the series is the harmonic series, which diverges; at the left endpoint it alternates and converges.`,
      `At both endpoints the series is a convergent p-series with p = 2 in absolute value.`,
      `At the right endpoint the series is the alternating harmonic series, which converges; at the left endpoint it is the harmonic series, which diverges.`,
      `At both endpoints the terms do not approach 0, so the series diverges at each.`,
    ];
    return {
      prompt: `What is the interval of convergence of ${terms[v]}?`,
      answer: forms[v]!,
      wrong: forms.filter((_, i) => i !== v) as [string, string, string],
      explanation: `The ratio test gives radius of convergence ${k}, so the series converges for ${lo} < x < ${hi}. ${why[v]} Each endpoint has to be tested separately.`,
    };
  }),
  template("coef-exp", U10, (r) => {
    const k = r.int(2, 5);
    const m = r.int(2, 5);
    const j = r.int(0, 2);
    const c = r.pick([1, 1, 2, 3]);
    const N = m + j;
    const f = (x: number) => c * x ** j * Math.exp(k * x);
    const h = 1e-3;
    check(near(f(h), c * Array.from({ length: 12 }, (_, i) => (k * h) ** i / fact(i) * h ** j).reduce((a, b) => a + b, 0)));
    const lead = c === 1 ? "" : `${c}`;
    const fn = j === 0 ? `${lead}e^(${k}x)` : `${lead}${xp(j)}e^(${k}x)`;
    return {
      prompt: `What is the coefficient of x${sup(N)} in the Maclaurin series for f(x) = ${fn}?`,
      answer: frac(c * k ** m, fact(m)),
      wrong: [num(c * k ** m), frac(c * k, fact(m)), frac(c * k ** (m - 1), fact(m - 1)), frac(c * k ** m, m), frac(c * k ** (m + 1), fact(m + 1))],
      explanation: `Since e^(${k}x) = Σ (${k}x)^n/n!, the term in x${sup(m)} is ${k}${sup(m)}x${sup(m)}/${m}!${j ? `, and multiplying by ${xp(j)} shifts it to x${sup(N)}` : ""}${c > 1 ? `, times ${c}` : ""}. That gives ${frac(c * k ** m, fact(m))}. Omitting the factorial or the power of ${k} gives the common wrong values.`,
    };
  }),
  template("coef-known", U10, (r) => {
    const k = r.int(2, 5);
    const kind = r.int(0, 5);
    let fn = "";
    let N = 0;
    let key: [number, number] = [0, 1];
    let wrong: [string, string, string] = ["", "", ""];
    let why = "";
    if (kind === 0) {
      N = r.int(3, 6);
      fn = `ln(1 + ${k}x)`;
      key = [(N % 2 ? 1 : -1) * k ** N, N];
      wrong = [frac(-key[0], N), frac(k ** N, fact(N)), frac(key[0], N * N)];
      why = `Since ln(1 + u) = u − u²/2 + u³/3 − ⋯, the x${sup(N)} term is (−1)^(${N}+1)(${k}x)^${N}/${N}.`;
    } else if (kind === 1) {
      N = r.pick([3, 5, 7]);
      fn = `arctan(${k}x)`;
      const sg = ((N - 1) / 2) % 2 ? -1 : 1;
      key = [sg * k ** N, N];
      wrong = [frac(-key[0], N), frac(sg * k ** N, fact(N)), frac(sg * k ** (N - 1), N - 1)];
      why = `Since arctan u = u − u³/3 + u⁵/5 − ⋯, the x${sup(N)} term is ±(${k}x)^${N}/${N}, with the sign alternating.`;
    } else if (kind === 2) {
      N = r.pick([3, 5]);
      fn = `sin(${k}x)`;
      const sg = ((N - 1) / 2) % 2 ? -1 : 1;
      key = [sg * k ** N, fact(N)];
      wrong = [frac(-key[0], key[1]), frac(sg * k ** N, N), frac(sg * k, fact(N))];
      why = `Since sin u = u − u³/3! + u⁵/5! − ⋯, the x${sup(N)} term is ±(${k}x)^${N}/${N}!.`;
    } else if (kind === 3) {
      N = r.pick([2, 4, 6]);
      fn = `cos(${k}x)`;
      const sg = (N / 2) % 2 ? -1 : 1;
      key = [sg * k ** N, fact(N)];
      wrong = [frac(-key[0], key[1]), frac(sg * k ** N, N), frac(sg * k ** (N - 1), fact(N - 1))];
      why = `Since cos u = 1 − u²/2! + u⁴/4! − ⋯, the x${sup(N)} term is ±(${k}x)^${N}/${N}!.`;
    } else if (kind === 4) {
      N = r.int(3, 6);
      fn = `1/(1 − ${k}x)`;
      key = [k ** N, 1];
      wrong = [frac(k ** N, fact(N)), frac(k ** N, N), num(k)];
      why = `Since 1/(1 − u) = 1 + u + u² + ⋯, the x${sup(N)} term is (${k}x)^${N} with no denominator.`;
    } else {
      const j = r.int(2, 4);
      N = 2 * j;
      fn = `1/(1 + ${k}x²)`;
      key = [(j % 2 ? -1 : 1) * k ** j, 1];
      wrong = [num(-key[0]), num(k ** N), frac(key[0], fact(j))];
      why = `Since 1/(1 + u) = 1 − u + u² − ⋯ with u = ${k}x², the x${sup(N)} term is (−${k})^${j}x${sup(N)}.`;
    }
    return {
      prompt: `What is the coefficient of x${sup(N)} in the Maclaurin series for f(x) = ${fn}?`,
      answer: frac(key[0], key[1]),
      wrong,
      explanation: `${why} Its coefficient is ${frac(key[0], key[1])}. The other values drop a sign, a factorial or a power of ${k}.`,
    };
  }),
  template("deriv-from-taylor", U10, (r) => {
    const a = r.int(-3, 4);
    const p = r.int(2, 9);
    const k = r.int(2, 5);
    const sg = k % 2 ? -1 : 1;
    return {
      prompt: `The Taylor series for a function f about x = ${a} is Σ from n = 0 to ∞ of (−1)^n · ${p} · ${linx(a)}^n / (n + 1). What is f^(${k})(${a})?`,
      answer: frac(sg * p * fact(k), k + 1),
      wrong: [frac(sg * p, k + 1), frac(-sg * p * fact(k), k + 1), frac(sg * p * fact(k + 1), k + 2)],
      explanation: `The coefficient of ${linx(a)}^${k} is f^(${k})(${a})/${k}!, so f^(${k})(${a}) = ${k}! · (−1)^${k} · ${p}/${k + 1} = ${frac(sg * p * fact(k), k + 1)}. Reporting the coefficient itself skips the factorial.`,
    };
  }),
  template("lagrange-bound", U10, (r) => {
    const n = r.int(2, 5);
    const M = r.int(1, 9);
    const d = r.int(2, 4);
    const a = r.int(-2, 3);
    return {
      prompt: `Let f be a function with derivatives of all orders, and let Pₙ be the degree-${n} Taylor polynomial for f about x = ${a}. If |f^(${n + 1})(x)| ≤ ${M} for all x between ${a} and ${a + d}, which of the following is the Lagrange error bound for the approximation of f(${a + d}) by Pₙ(${a + d})?`,
      answer: frac(M * d ** (n + 1), fact(n + 1)),
      wrong: [frac(M * d ** n, fact(n)), frac(M * d ** (n + 1), fact(n)), frac(M * d ** (n + 2), fact(n + 2)), frac(M * d ** (n + 1), (n + 1)), frac(M * d, fact(n + 1))],
      explanation: `The bound is M|x − a|^(n+1)/(n+1)! with M = ${M}, |x − a| = ${d} and n + 1 = ${n + 1}, giving ${M}·${d ** (n + 1)}/${fact(n + 1)} = ${frac(M * d ** (n + 1), fact(n + 1))}. Matching the power and factorial to the wrong order is the usual slip.`,
    };
  }),
  template("alt-error", U10, (r) => {
    const k = r.int(1, 8);
    const p = r.int(1, 3);
    const N = r.int(2, 7);
    const sn = Array.from({ length: 400 }, (_, i) => ((i + 1) % 2 ? 1 : -1) * k / (i + 1) ** p);
    const S = sn.reduce((a, b) => a + b, 0);
    const SN = sn.slice(0, N).reduce((a, b) => a + b, 0);
    check(Math.abs(S - SN) <= k / (N + 1) ** p + 1e-6);
    return {
      prompt: `The alternating series Σ from n = 1 to ∞ of (−1)^(n+1) · ${k} / n${p === 1 ? "" : sup(p)} converges to S. Let S_N denote the sum of the first ${N} terms. By the alternating series error bound, which of the following is the best upper bound for |S − S_N| with N = ${N}?`,
      answer: frac(k, (N + 1) ** p),
      wrong: [frac(k, N ** p), frac(k, (N + 2) ** p), frac(k, p * (N + 1)), frac(k, (N + 1) ** (p + 1)), frac(k * p, N + 1)],
      explanation: `For an alternating series whose terms decrease to 0, the error is at most the magnitude of the first omitted term, which is the (${N} + 1)th term ${k}/${(N + 1) ** p} = ${frac(k, (N + 1) ** p)}. Using the last term kept, or skipping one more, gives the wrong bound.`,
    };
  }),
  template("conv-which", U10, (r) => {
    const c = r.int(1, 14);
    const a = r.int(2, 5);
    const b = a + r.int(1, 4);
    const m = r.int(2, 4);
    const pc = r.pick(["3/2", "2", "5/2", "4/3"]);
    const pd = r.pick(["1/3", "1/2", "2/3", "1"]);
    const good = [
      { t: `Σ from n = 1 to ∞ of 1/n^(${pc})`, w: `The p-series with p = ${pc} > 1 converges.` },
      { t: `Σ from n = 1 to ∞ of n/(n³ + ${c})`, w: `Limit comparison with 1/n² shows it converges.` },
      { t: `Σ from n = 0 to ∞ of (${a}/${b})^n`, w: `A geometric series with ratio ${a}/${b} < 1 converges.` },
      { t: `Σ from n = 1 to ∞ of n${sup(m)}/e^n`, w: `The ratio test gives a limit of 1/e < 1, so it converges.` },
      { t: `Σ from n = 1 to ∞ of (−1)^n/(n + ${c})`, w: `The alternating series test shows it converges because its terms decrease to 0.` },
    ];
    const bad = [
      { t: `Σ from n = 1 to ∞ of 1/√(n + ${c})`, w: `Comparison with 1/√n, a p-series with p = 1/2, shows divergence of 1/√(n + ${c}).` },
      { t: `Σ from n = 1 to ∞ of n/(n + ${c})`, w: `The terms approach 1, not 0, so n/(n + ${c}) diverges.` },
      { t: `Σ from n = 1 to ∞ of 1/(n + ${c})`, w: `Limit comparison with the harmonic series shows 1/(n + ${c}) diverges.` },
      { t: `Σ from n = 0 to ∞ of (${b}/${a})^n`, w: `A geometric series with ratio ${b}/${a} > 1 diverges.` },
      { t: `Σ from n = 1 to ∞ of (−1)^n · n/(n + ${c})`, w: `Its terms do not approach 0, so the alternating series test fails and it diverges.` },
      { t: `Σ from n = 1 to ∞ of 1/n^(${pd})`, w: `The p-series with p = ${pd} ≤ 1 diverges.` },
      { t: `Σ from n = 1 to ∞ of n!/${a}^n`, w: `Its terms grow without bound, so it diverges.` },
    ];
    const g = r.pick(good);
    const bs = r.shuffle(bad).slice(0, 3);
    return {
      prompt: `Let c = ${c}. Which of the following series converges?`,
      answer: g.t,
      wrong: bs.map((x) => x.t) as [string, string, string],
      explanation: `${g.w} Each of the others fails: ${bs.map((x) => x.w).join(" ")}`,
    };
  }),
  template("maclaurin-sum", U10, (r) => {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const k = r.int(1, 6);
      return {
        prompt: `What is the sum of the series Σ from n = 0 to ∞ of ${k}^n / n!?`,
        answer: `e^${k}`,
        wrong: [`e^(−${k})`, `e^${k} − 1`, `1/(1 − ${k})`],
        explanation: `The Maclaurin series e^x = Σ x^n/n! evaluated at x = ${k} sums to e^${k}. Alternating signs would give e^(−${k}), and dropping the n = 0 term would subtract 1.`,
      };
    }
    if (kind === 1) {
      const k = r.int(1, 6);
      return {
        prompt: `What is the sum of the series Σ from n = 0 to ∞ of (−1)^n ${k}^n / n!?`,
        answer: `e^(−${k})`,
        wrong: [`e^${k}`, `1/(1 + ${k})`, `1 − e^${k}`],
        explanation: `With x = −${k}, the series Σ x^n/n! becomes Σ (−1)^n ${k}^n/n!, which sums to e^(−${k}). The unsigned series would give e^${k} instead.`,
      };
    }
    const sinPts: [string, string, string][] = [["π/6", "1/2", ""], ["π/2", "1", ""], ["π/4", "√2/2", ""], ["π/3", "√3/2", ""]];
    const cosPts: [string, string, string][] = [["π/3", "1/2", ""], ["π/2", "0", ""], ["π/4", "√2/2", ""], ["π/6", "√3/2", ""], ["π", "−1", ""]];
    const pool = ["0", "1/2", "√2/2", "√3/2", "1", "−1"];
    if (kind === 2) {
      const [x, v] = r.pick(sinPts);
      const others = r.shuffle(pool.filter((p) => p !== v)).slice(0, 3) as [string, string, string];
      return {
        prompt: `What is the sum of the series Σ from n = 0 to ∞ of (−1)^n (${x})^(2n+1) / (2n + 1)!?`,
        answer: v,
        wrong: others,
        explanation: `This is the Maclaurin series for sin x evaluated at x = ${x}, so the sum is sin(${x}) = ${v}. The cosine values at the same input are the usual wrong answers.`,
      };
    }
    const [x, v] = r.pick(cosPts);
    const others = r.shuffle(pool.filter((p) => p !== v)).slice(0, 3) as [string, string, string];
    return {
      prompt: `What is the sum of the series Σ from n = 0 to ∞ of (−1)^n (${x})^(2n) / (2n)!?`,
      answer: v,
      wrong: others,
      explanation: `This is the Maclaurin series for cos x evaluated at x = ${x}, so the sum is cos(${x}) = ${v}. The sine values at the same input are the usual wrong answers.`,
    };
  }),
  template("taylor-poly-value", U10, (r) => {
    const a = r.int(-3, 4);
    const A = r.int(-6, 9);
    const B = nonzero(r, -6, 6);
    const C = 2 * nonzero(r, -4, 4);
    const D = 3 * nonzero(r, -4, 4);
    const h = r.pick([1, 2]);
    const numr = 6 * A + 6 * B * h + 3 * C * h * h + D * h ** 3;
    return {
      prompt: `The function f has f(${a}) = ${A}, f′(${a}) = ${B}, f″(${a}) = ${C} and f‴(${a}) = ${D}. If P is the third-degree Taylor polynomial for f about x = ${a}, what is P(${a + h})?`,
      answer: frac(numr, 6),
      wrong: [frac(6 * A + 6 * B * h + 6 * C * h * h + 6 * D * h ** 3, 6), frac(6 * A + 6 * B * h + 3 * C * h * h, 6), frac(6 * A + 6 * B * h + 3 * C * h * h + 2 * D * h ** 3, 6)],
      explanation: `P(x) = f(${a}) + f′(${a})(x − ${a}) + f″(${a})(x − ${a})²/2! + f‴(${a})(x − ${a})³/3!, so P(${a + h}) = ${A} + ${B * h} + ${C * h * h}/2 + ${D * h ** 3}/6 = ${frac(numr, 6)}. Leaving out the factorials, or the cubic term, changes the value.`,
    };
  }),
  template("coef-composite", U10, (r) => {
    const k = r.int(2, 4);
    const m = r.int(1, 4);
    const j = r.int(1, 4);
    const N = m + 2 * j;
    return {
      prompt: `What is the coefficient of x${sup(N)} in the Maclaurin series for f(x) = x${sup(m)}e^(${k}x²)?`,
      answer: frac(k ** j, fact(j)),
      wrong: [frac(k ** (2 * j), fact(2 * j)), num(k ** j), frac(k ** j, fact(N))],
      explanation: `Substituting u = ${k}x² into e^u = Σ u^j/j! gives ${k}^j x^(2j)/j!, and multiplying by x${sup(m)} makes the x${sup(N)} term come from j = ${j}, so the coefficient is ${k}${sup(j)}/${j}! = ${frac(k ** j, fact(j))}. Matching the factorial to the full exponent is the common slip.`,
    };
  }),
  template("series-integral-approx", U10, (r) => {
    const kind = r.int(0, 2);
    const k = r.int(1, 5);
    const b = r.int(1, 2);
    if (kind === 0) {
      const v = b - (k * b ** 3) / 3 + (k * k * b ** 5) / 10;
      check(near(v, simpson((x) => 1 - k * x * x + (k * k * x ** 4) / 2, 0, b)));
      return {
        prompt: `The first three nonzero terms of the Maclaurin series for e^(−${k}x²) are used to approximate the integral of e^(−${k}x²) from 0 to ${b}. What is the resulting approximation?`,
        answer: frac(30 * b - 10 * k * b ** 3 + 3 * k * k * b ** 5, 30),
        wrong: [frac(30 * b - 10 * k * b ** 3, 30), frac(30 * b + 10 * k * b ** 3 + 3 * k * k * b ** 5, 30), frac(30 * b - 10 * k * b ** 3 + 6 * k * k * b ** 5, 30)],
        explanation: `The terms are 1 − ${k}x² + ${k * k}x⁴/2. Integrating from 0 to ${b} gives ${b} − ${k}·${b ** 3}/3 + ${k * k}·${b ** 5}/10 = ${frac(30 * b - 10 * k * b ** 3 + 3 * k * k * b ** 5, 30)}. The signs alternate, and the x⁴ term is divided by both 2 and 5.`,
      };
    }
    if (kind === 1) {
      const v = b - (k * k * b ** 3) / 6 + (k ** 4 * b ** 5) / 120;
      check(near(v, simpson((x) => 1 - (k * x) ** 2 / 2 + (k * x) ** 4 / 24, 0, b)));
      return {
        prompt: `The first three nonzero terms of the Maclaurin series for cos(${k}x) are used to approximate the integral of cos(${k}x) from 0 to ${b}. What is the resulting approximation?`,
        answer: frac(120 * b - 20 * k * k * b ** 3 + k ** 4 * b ** 5, 120),
        wrong: [frac(120 * b - 20 * k * k * b ** 3, 120), frac(120 * b + 20 * k * k * b ** 3 + k ** 4 * b ** 5, 120), frac(120 * b - 60 * k * k * b ** 3 + 5 * k ** 4 * b ** 5, 120)],
        explanation: `The terms are 1 − ${k * k}x²/2 + ${k ** 4}x⁴/24. Integrating from 0 to ${b} gives ${b} − ${k * k}·${b ** 3}/6 + ${k ** 4}·${b ** 5}/120 = ${frac(120 * b - 20 * k * k * b ** 3 + k ** 4 * b ** 5, 120)}. Integrating term by term divides by the new exponent, not the old one.`,
      };
    }
    const v = (k * b ** 3) / 3 - (k ** 3 * b ** 7) / 42;
    check(near(v, simpson((x) => k * x * x - (k * x * x) ** 3 / 6, 0, b)));
    return {
      prompt: `The first two nonzero terms of the Maclaurin series for sin(${k}x²) are used to approximate the integral of sin(${k}x²) from 0 to ${b}. What is the resulting approximation?`,
      answer: frac(14 * k * b ** 3 - k ** 3 * b ** 7, 42),
      wrong: [frac(14 * k * b ** 3 + k ** 3 * b ** 7, 42), frac(14 * k * b ** 3 - k ** 3 * b ** 7 * 7, 42), frac(k * b ** 3, 3)],
      explanation: `The terms are ${k}x² − ${k ** 3}x⁶/6. Integrating from 0 to ${b} gives ${k}·${b ** 3}/3 − ${k ** 3}·${b ** 7}/42 = ${frac(14 * k * b ** 3 - k ** 3 * b ** 7, 42)}. Keeping only the first term, or adding the second, gives a different value.`,
    };
  }),
  template("ratio-radius", U10, (r) => {
    const k = r.int(2, 6);
    const m = r.int(2, 5);
    const form = r.int(0, 2);
    if (form === 0) {
      return {
        prompt: `What is the radius of convergence of the power series Σ from n = 0 to ∞ of ${m}^n x^n / ${k}^n?`,
        answer: frac(k, m),
        wrong: [frac(m, k), num(k), "∞"],
        explanation: `The ratio test gives |a(n+1)/a(n)| · |x| = (${m}/${k})|x|, which is less than 1 exactly when |x| < ${frac(k, m)}. Inverting the ratio, or reading only the denominator, gives a wrong radius.`,
      };
    }
    if (form === 1) {
      return {
        prompt: `What is the radius of convergence of the power series Σ from n = 0 to ∞ of ${k}^n x^n / n!?`,
        answer: "∞",
        wrong: [frac(1, k), num(k), "0"],
        explanation: `The ratio test gives ${k}|x|/(n + 1), which tends to 0 for every x, so the series converges for all x and the radius is infinite. The factorial grows faster than any power.`,
      };
    }
    return {
      prompt: `What is the radius of convergence of the power series Σ from n = 1 to ∞ of n! x^n / ${k}^n?`,
      answer: "0",
      wrong: [num(k), frac(1, k), "∞"],
      explanation: `The ratio test gives (n + 1)|x|/${k}, which grows without bound for every x ≠ 0, so the series converges only at x = 0 and the radius is 0. The factorial in the numerator dominates.`,
    };
  }),
];

/* exact rationals for a few items */
type Q = [number, number];
const q = (n: number, d = 1): Q => {
  const g = gcd(n, d) || 1;
  return d < 0 ? [-n / g, -d / g] : [n / g, d / g];
};
const qadd = (a: Q, b: Q): Q => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const qsub = (a: Q, b: Q): Q => qadd(a, [-b[0], b[1]]);
const qs = (a: Q) => frac(a[0], a[1]);
const qv = (a: Q) => a[0] / a[1];
/** "3 ", "−", or "" in front of a log or exponential. */
const co = (n: number) => (n === 1 ? "" : n === -1 ? "−" : `${num(n)} `);
/** Fraction coefficient text for a term: "" for 1, otherwise the fraction (parenthesised when it has a slash). */
const cof = (n: number, d: number) => {
  const f = frac(n, d);
  return f === "1" ? "" : f === "−1" ? "−" : f.includes("/") ? `(${f})` : f;
};

const templates2: ApMcqTemplate[] = [
  /* ---------------- Unit 9: parametric, polar, vector ---------------- */
  template("par-dydx", U9, (r) => {
    const a = nonzero(r, -3, 3);
    let b = r.int(-5, 5);
    const c = nonzero(r, -3, 3);
    const d = r.int(-5, 5);
    const t0 = r.pick([-2, -1, 1, 2, 3]);
    if (2 * a * t0 + b === 0) b += 1;
    const dx = 2 * a * t0 + b;
    const dy = 3 * c * t0 * t0 + d;
    if (dx === 0) throw new Error("vertical");
    const X = (t: number) => a * t * t + b * t;
    const Y = (t: number) => c * t ** 3 + d * t;
    check(near((Y(t0 + 1e-6) - Y(t0 - 1e-6)) / (X(t0 + 1e-6) - X(t0 - 1e-6)), dy / dx, 1e-4));
    return {
      prompt: `A curve in the plane is defined by x(t) = ${polyIn([a, b, 0], "t")} and y(t) = ${polyIn([c, 0, d, 0], "t")}. What is dy/dx at t = ${t0}?`,
      answer: frac(dy, dx),
      wrong: [...(dy !== 0 ? [frac(dx, dy)] : []), num(dy), ...(X(t0) !== 0 ? [frac(Y(t0), X(t0))] : []), num(dx), frac(-dy, dx), frac(dy, 2 * a * t0 || 1)],
      explanation: `For a parametric curve dy/dx = (dy/dt)/(dx/dt). Here dy/dt = ${polyIn([3 * c, 0, d], "t")} = ${dy} and dx/dt = ${polyIn([2 * a, b], "t")} = ${dx} at t = ${t0}, so dy/dx = ${frac(dy, dx)}. Inverting the quotient or using only dy/dt gives the common wrong values.`,
    };
  }),
  template("par-d2", U9, (r) => {
    const a = r.int(1, 4);
    const c = nonzero(r, -4, 4);
    const t0 = r.int(1, 4);
    const p = r.int(-4, 5);
    const s = r.int(-4, 5);
    const key = frac(3 * c, 4 * a * a * t0);
    const dy = (t: number) => (3 * c * t * t) / (2 * a * t);
    check(near((dy(t0 + 1e-6) - dy(t0 - 1e-6)) / 2e-6 / (2 * a * t0), (3 * c) / (4 * a * a * t0), 1e-4));
    return {
      prompt: `A curve is defined by x(t) = ${a === 1 ? "" : a}t² ${p < 0 ? "−" : "+"} ${Math.abs(p)} and y(t) = ${c === 1 ? "" : c === -1 ? "−" : num(c)}t³ ${s < 0 ? "−" : "+"} ${Math.abs(s)}, for t > 0. What is d²y/dx² at t = ${t0}?`,
      answer: key,
      wrong: [frac(3 * c, 2 * a), frac(3 * c * t0, 2 * a), frac(3 * c * t0, a), frac(3 * c, 4 * a * a), frac(6 * c, 4 * a * a * t0)],
      explanation: `Here dy/dx = 3ct²/(2at) = ${frac(3 * c, 2 * a)}t, and d²y/dx² = (d/dt of dy/dx)/(dx/dt) = (${frac(3 * c, 2 * a)})/(${2 * a}t) = ${key} at t = ${t0}. Stopping at d/dt of dy/dx leaves out the division by dx/dt.`,
    };
  }),
  template("par-speed", U9, (r) => {
    for (let i = 0; i < 400; i++) {
      const a = r.int(-3, 3);
      const b = r.int(-6, 6);
      const c = r.int(-3, 3);
      const d = r.int(-6, 6);
      const t0 = r.int(1, 3);
      const vx = 2 * a * t0 + b;
      const vy = 2 * c * t0 + d;
      const h = Math.hypot(vx, vy);
      if (!Number.isInteger(h) || h === 0 || a === 0 || c === 0 || vx === 0 || vy === 0) continue;
      return {
        prompt: `A particle moves in the plane so that its position at time t is (x(t), y(t)) with x(t) = ${polyIn([a, b, 0], "t")} and y(t) = ${polyIn([c, d, 0], "t")}. What is the speed of the particle at t = ${t0}?`,
        answer: num(h),
        wrong: [num(Math.abs(vx) + Math.abs(vy)), num(vx * vx + vy * vy), num(Math.hypot(2 * a, 2 * c) === h ? h + 1 : Math.round(Math.hypot(2 * a, 2 * c)))],
        explanation: `The velocity at t = ${t0} is (${vx}, ${vy}), so the speed is √(${vx * vx} + ${vy * vy}) = ${h}. Adding the components, leaving off the square root, or using the acceleration gives other values.`,
      };
    }
    throw new Error("no clean speed");
  }),
  template("par-horizontal", U9, (r) => {
    const k = r.int(1, 4);
    const m = r.pick([1, 1, 2, 3]);
    const a = r.int(1, 3);
    const b = r.int(-3, 6);
    const c0 = r.int(-5, 5);
    if (2 * a * k + b === 0) throw new Error("both zero");
    const X = (t: number) => a * t * t + b * t + c0;
    return {
      prompt: `A curve is defined by x(t) = ${polyIn([a, b, c0], "t")} and y(t) = ${m === 1 ? "" : m}(t³ − ${3 * k * k}t) for t ≥ 0. At what value of x does the curve have a horizontal tangent line?`,
      answer: num(X(k)),
      wrong: [num(X(-k)), num(2 * a * k + b), num(X(k * k))],
      explanation: `A horizontal tangent needs dy/dt = ${m === 1 ? "" : m}(3t² − ${3 * k * k}) = 0 with dx/dt ≠ 0, so t = ${k} for t ≥ 0. Then x(${k}) = ${X(k)}. The value x′(${k}) is a slope component, and t = −${k} is outside the allowed domain.`,
    };
  }),
  template("arc-length", U9, (r) => {
    const n = r.pick([3, 4, 5]);
    const a = r.int(1, 3);
    const b = a + r.int(1, 3);
    const P = (x: number): Q => q(x ** n, 2 * n);
    const Qf = (x: number): Q => q(1, 2 * (n - 2) * x ** (n - 2));
    const dP = qsub(P(b), P(a));
    const dQ = qsub(Qf(b), Qf(a));
    const key = qsub(dP, dQ);
    const netChange = qadd(dP, dQ);
    const f = (x: number) => x ** n / (2 * n) + x ** (2 - n) / (2 * (n - 2));
    const fp = (x: number) => x ** (n - 1) / 2 - x ** (1 - n) / 2;
    check(near(simpson((x) => Math.sqrt(1 + fp(x) ** 2), a, b), qv(key), 1e-6));
    check(near(f(b) - f(a), qv(netChange), 1e-6));
    const fn = n === 3 ? "x³/6 + 1/(2x)" : n === 4 ? "x⁴/8 + 1/(4x²)" : "x⁵/10 + 1/(6x³)";
    return {
      prompt: `What is the length of the curve y = ${fn} from x = ${a} to x = ${b}?`,
      answer: qs(key),
      wrong: [qs(netChange), qs(dP), qs(q(key[0], key[1] * 2))],
      explanation: `Here f′(x) = x^${n - 1}/2 − x^(−${n - 1})/2, so 1 + (f′)² = (x^${n - 1}/2 + x^(−${n - 1})/2)², and the length is the integral of x^${n - 1}/2 + x^(−${n - 1})/2 from ${a} to ${b}, which is ${qs(key)}. The net change in y is not a length, and half of the correct value comes from dropping a term.`,
    };
  }),
  template("polar-area", U9, (r) => {
    const kind = r.int(0, 4);
    if (kind === 0) {
      const a = r.int(1, 6);
      const n = r.int(2, 5);
      check(near(simpson((t) => 0.5 * (a * Math.sin(n * t)) ** 2, 0, Math.PI / n), (Math.PI * a * a) / (4 * n), 1e-6));
      return {
        prompt: `What is the area of the region enclosed by one petal of the polar curve r = ${a === 1 ? "" : a}sin(${n}θ)?`,
        answer: fracPi(a * a, 4 * n),
        wrong: [fracPi(a * a, 2 * n), fracPi(a * a, n), fracPi(a * a, 4)],
        explanation: `One petal is traced for 0 ≤ θ ≤ π/${n}, and ½∫ (${a}sin ${n}θ)² dθ over that interval equals ${fracPi(a * a, 4 * n)}. Using the full period, or forgetting the factor ½, gives a larger area.`,
      };
    }
    if (kind === 1) {
      const a = r.int(1, 6);
      check(near(simpson((t) => 0.5 * (a * (1 + Math.cos(t))) ** 2, 0, 2 * Math.PI), (3 * Math.PI * a * a) / 2, 1e-6));
      return {
        prompt: `What is the area of the region enclosed by the polar curve r = ${a === 1 ? "" : a}(1 + cos θ)?`,
        answer: fracPi(3 * a * a, 2),
        wrong: [fracPi(3 * a * a, 4), fracPi(3 * a * a, 1), fracPi(a * a, 1)],
        explanation: `The area is ½∫ ${a === 1 ? "" : `${a * a}`}(1 + cos θ)² dθ over 0 to 2π. The cross term integrates to 0, and 1 + cos² integrates to 3π over a full turn, so the area is ${fracPi(3 * a * a, 2)}. Integrating only 0 to π halves it, and dropping the ½ doubles it.`,
      };
    }
    if (kind === 2) {
      const b = r.int(1, 4);
      const a = b + r.int(1, 4);
      check(near(simpson((t) => 0.5 * (a + b * Math.cos(t)) ** 2, 0, 2 * Math.PI), (Math.PI * (2 * a * a + b * b)) / 2, 1e-6));
      return {
        prompt: `What is the area of the region enclosed by the polar curve r = ${a} + ${b === 1 ? "" : b}cos θ?`,
        answer: fracPi(2 * a * a + b * b, 2),
        wrong: [fracPi(2 * a * a + b * b, 4), fracPi(a * a + b * b, 1), fracPi(2 * a * a + b * b, 1)],
        explanation: `The area is ½∫ (${a} + ${b} cos θ)² dθ over 0 to 2π. The cross term integrates to 0, ∫ ${a * a} dθ = ${2 * a * a}π and ∫ ${b * b}cos² θ dθ = ${b * b}π, so the area is ½(${2 * a * a + b * b}π) = ${fracPi(2 * a * a + b * b, 2)}.`,
      };
    }
    if (kind === 3) {
      const k = r.int(1, 4);
      const m = r.int(2, 5);
      return {
        prompt: `Let R be the region bounded by the polar curve r = ${k === 1 ? "" : k}e^θ and the rays θ = 0 and θ = ln ${m}. What is the area of R?`,
        answer: frac(k * k * (m * m - 1), 4),
        wrong: [frac(k * k * (m * m - 1), 2), frac(k * k * (m - 1), 2), frac(k * k * m * m, 4)],
        explanation: `The area is ½∫ ${k * k}e^(2θ) dθ from 0 to ln ${m}, which equals ${k * k}(e^(2 ln ${m}) − 1)/4 = ${k * k}(${m * m} − 1)/4 = ${frac(k * k * (m * m - 1), 4)}. Forgetting the 2 from the exponent or the lower limit changes the value.`,
      };
    }
    const a = r.int(1, 5);
    const b = r.int(1, 4);
    check(near(simpson((t) => 0.5 * ((a + b * Math.cos(t)) ** 2 - a * a), -Math.PI / 2, Math.PI / 2), 2 * a * b + (Math.PI * b * b) / 4, 1e-6));
    return {
      prompt: `What is the area of the region that lies inside the polar curve r = ${a} + ${b === 1 ? "" : b}cos θ and outside the circle r = ${a}?`,
      answer: `${2 * a * b} + ${fracPi(b * b, 4)}`,
      wrong: [`${2 * a * b}`, `${a * b} + ${fracPi(b * b, 4)}`, `${2 * a * b} + ${fracPi(b * b, 2)}`],
      explanation: `The curves cross at θ = ±π/2, and the limaçon is farther out when cos θ > 0. The area is ½∫ ((${a} + ${b} cos θ)² − ${a * a}) dθ from −π/2 to π/2 = ½(${4 * a * b} + ${fracPi(b * b, 2)}) = ${2 * a * b} + ${fracPi(b * b, 4)}.`,
    };
  }),
  template("polar-slope", U9, (r) => {
    const kind = r.int(0, 2);
    const a = r.int(1, 6);
    let b = r.int(1, 6);
    if (kind === 2) b = r.int(1, 4);
    if (kind === 0) {
      return {
        prompt: `For the polar curve r = ${a} + ${b === 1 ? "" : b}sin θ, what is dy/dx at θ = 0?`,
        answer: frac(a, b),
        wrong: [frac(b, a), frac(-a, b), num(a + b)],
        explanation: `With x = r cos θ and y = r sin θ, dy/dθ = r′ sin θ + r cos θ = ${a} at θ = 0 and dx/dθ = r′ cos θ − r sin θ = r′(0) = ${b}. So dy/dx = ${frac(a, b)}. Reversing the quotient is the usual slip.`,
      };
    }
    if (kind === 1) {
      return {
        prompt: `For the polar curve r = ${a} + ${b === 1 ? "" : b}cos θ, what is dy/dx at θ = π/2?`,
        answer: frac(b, a),
        wrong: [frac(a, b), frac(-b, a), "0"],
        explanation: `At θ = π/2, dy/dθ = r′ sin θ + r cos θ = r′ = −${b} and dx/dθ = r′ cos θ − r sin θ = −r = −${a}. So dy/dx = ${frac(b, a)}. A slope of 0 would need dy/dθ = 0, which is not the case.`,
      };
    }
    return {
      prompt: `For the polar curve r = ${b === 1 ? "" : b}θ, what is dy/dx at θ = π?`,
      answer: "π",
      wrong: ["−π", "1/π", "0"],
      explanation: `With r = ${b}θ, at θ = π the derivative dy/dθ = r′ sin θ + r cos θ = −${b}π and dx/dθ = r′ cos θ − r sin θ = −${b}. So dy/dx = π, independent of the constant ${b}. Using the reciprocal or a zero numerator are the usual errors.`,
    };
  }),
  template("vec-accel", U9, (r) => {
    const a = nonzero(r, -3, 3);
    const b = nonzero(r, -4, 4);
    const c = nonzero(r, -2, 2);
    const d = r.int(-5, 5);
    const t0 = r.int(1, 3);
    const ax = 6 * a * t0 + 2 * b;
    const ay = 12 * c * t0 * t0;
    const vx = 3 * a * t0 * t0 + 2 * b * t0;
    const vy = 4 * c * t0 ** 3 + d;
    return {
      prompt: `The position of a particle at time t is r(t) = ⟨${polyIn([a, b, 0, 0], "t")}, ${polyIn([c, 0, 0, d, 0], "t")}⟩. What is the acceleration vector of the particle at t = ${t0}?`,
      answer: `⟨${num(ax)}, ${num(ay)}⟩`,
      wrong: [`⟨${num(vx)}, ${num(vy)}⟩`, `⟨${num(ay)}, ${num(ax)}⟩`, `⟨${num(ax)}, ${num(vy)}⟩`],
      explanation: `Acceleration is the second derivative of position: r″(t) = ⟨${polyIn([6 * a, 2 * b], "t")}, ${polyIn([12 * c, 0, 0], "t")}⟩, which at t = ${t0} is ⟨${ax}, ${ay}⟩. The first derivative is velocity, and mixing a velocity component with an acceleration component is a common slip.`,
    };
  }),
  template("vec-position", U9, (r) => {
    const a = 2 * nonzero(r, -3, 3);
    const b = r.int(-4, 5);
    const c = 3 * nonzero(r, -2, 2);
    const d = r.int(-4, 5);
    const p = r.int(-5, 6);
    const s = r.int(-5, 6);
    const T = r.int(1, 3);
    const X = (a * T * T) / 2 + b * T + p;
    const Y = (c * T ** 3) / 3 + d * T + s;
    return {
      prompt: `A particle moves in the plane with velocity v(t) = ⟨${polyIn([a, b], "t")}, ${polyIn([c, 0, d], "t")}⟩. If the particle is at the point (${p}, ${s}) at time t = 0, what is its position at t = ${T}?`,
      answer: `(${num(X)}, ${num(Y)})`,
      wrong: [`(${num(X - p)}, ${num(Y - s)})`, `(${num(a * T + b)}, ${num(c * T * T + d)})`, `(${num(X + p)}, ${num(Y + s)})`],
      explanation: `The position is the initial position plus the integral of velocity: x(${T}) = ${p} + ∫(${polyIn([a, b], "t")}) dt = ${X} and y(${T}) = ${s} + ∫(${polyIn([c, 0, d], "t")}) dt = ${Y}. Leaving out the starting point, or substituting into v itself, gives different points.`,
    };
  }),
  template("vec-distance", U9, (r) => {
    const k = r.int(1, 4);
    const T = r.int(1, 6);
    const swap = r.pick([true, false]);
    const sp = (t: number) => k * (t * t + 1);
    check(near(simpson((t) => Math.hypot(2 * k * t, k * (t * t - 1)), 0, T), (k * (T ** 3 + 3 * T)) / 3, 1e-6));
    const vx = swap ? `${k === 1 ? "" : k}(t² − 1)` : `${2 * k}t`;
    const vy = swap ? `${2 * k}t` : `${k === 1 ? "" : k}(t² − 1)`;
    void sp;
    return {
      prompt: `A particle moving in the plane has velocity v(t) = ⟨${vx}, ${vy}⟩ for t ≥ 0. What is the total distance traveled by the particle from t = 0 to t = ${T}?`,
      answer: frac(k * (T ** 3 + 3 * T), 3),
      wrong: [frac(k * (T ** 3 - 3 * T), 3), num(k * (T * T + 1)), num(k * T * T)],
      explanation: `The speed is √((${2 * k}t)² + (${k}(t² − 1))²) = ${k}(t² + 1), because the radicand is a perfect square. The distance is ∫ ${k}(t² + 1) dt from 0 to ${T}, which equals ${frac(k * (T ** 3 + 3 * T), 3)}. One component's displacement, or the speed at the end, is not the distance.`,
    };
  }),

  /* ---------------- Unit 7: differential equations ---------------- */
  template("euler", U7, (r) => {
    const kind = r.int(0, 3);
    const h = r.pick([1, 0.5]);
    const n = h === 1 ? r.int(2, 3) : r.int(2, 3);
    const x0 = r.int(0, 2);
    const y0 = r.int(1, 6);
    const a = nonzero(r, -3, 3);
    const b = nonzero(r, -3, 3);
    const defs: [string, (x: number, y: number) => number][] = [
      [`${a === 1 ? "" : a === -1 ? "−" : num(a)}x ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y`, (x, y) => a * x + b * y],
      ["xy", (x, y) => x * y],
      ["y − x²", (x, y) => y - x * x],
      [`x + ${Math.abs(b)}y${b < 0 ? "" : ""}`.replace("+ ", "+ ") , (x, y) => x + Math.abs(b) * y],
    ];
    const [text, fn] = defs[kind]!;
    const run = (steps: number, advanceX = true, fixedSlope = false) => {
      let x = x0;
      let y = y0;
      const s0 = fn(x0, y0);
      for (let i = 0; i < steps; i++) {
        y += h * (fixedSlope ? s0 : fn(x, y));
        if (advanceX) x += h;
      }
      return y;
    };
    const key = run(n);
    if (Math.abs(key) > 5000) throw new Error("too large");
    return {
      prompt: `Let y = f(x) be the solution to the differential equation dy/dx = ${text} with initial condition f(${x0}) = ${y0}. Euler's method with a step size of ${h === 1 ? "1" : "0.5"}, starting at x = ${x0}, is used to approximate f(${x0 + n * h}). What is the approximation?`,
      answer: fmt(key),
      wrong: [fmt(run(n - 1)), fmt(run(n, true, true)), fmt(run(n, false))],
      explanation: `Each step uses y(new) = y(old) + ${h === 1 ? "1" : "0.5"}·(dy/dx at the old point), with x advancing by ${h === 1 ? "1" : "0.5"}; after ${n} steps the estimate is ${fmt(key)}. Stopping a step early, freezing the slope at the first point, or not advancing x each give different estimates.`,
    };
  }),
  template("logistic", U7, (r) => {
    const kind = r.int(0, 2);
    const L = r.int(2, 12);
    const b = r.int(2, 5);
    const a = b * L;
    const eq = `dP/dt = ${a}P − ${b}P²`;
    if (kind === 0) {
      return {
        prompt: `A population P(t) satisfies ${eq}, with P(0) = ${r.int(1, Math.max(1, Math.floor(L / 3)))}. What is lim (t → ∞) of P(t)?`,
        answer: num(L),
        wrong: [num(a), frac(L, 2), num(b), num(2 * L), frac(a, 2)],
        explanation: `The equation factors as dP/dt = ${b}P(${L} − P), so the equilibria are P = 0 and P = ${L}, and a positive solution starting below ${L} increases toward ${L}. The value ${frac(L, 2)} is where growth is fastest, not the limit.`,
      };
    }
    if (kind === 1) {
      return {
        prompt: `A population P(t) satisfies ${eq}. For what value of P is the rate of growth dP/dt greatest?`,
        answer: frac(L, 2),
        wrong: [num(L), frac(a, 2), num(2 * L), num(a), frac(L, 4)],
        explanation: `The right side ${b}P(${L} − P) is a downward parabola in P with zeros at 0 and ${L}, so it is largest at the midpoint P = ${frac(L, 2)}. The carrying capacity ${L} is where the rate is 0.`,
      };
    }
    return {
      prompt: `A population P(t) satisfies ${eq}. What is the greatest possible value of dP/dt?`,
      answer: frac(b * L * L, 4),
      wrong: [frac(b * L * L, 2), num(b * L * L), frac(L * L, 4), frac(b * L, 4), num(a * L)],
      explanation: `The rate ${b}P(${L} − P) peaks at P = ${frac(L, 2)}, where it equals ${b}·(${frac(L, 2)})·(${frac(L, 2)}) = ${frac(b * L * L, 4)}. Using the carrying capacity in place of the midpoint overstates it.`,
    };
  }),
  template("logistic-solution", U7, (r) => {
    const kind = r.int(0, 2);
    const A = r.int(2, 9);
    const k = r.int(2, 5);
    const m = r.int(1, 6);
    const L = m * (1 + A);
    if (kind === 0) {
      return {
        prompt: `A population is modeled by P(t) = ${L}/(1 + ${A}e^(−${k}t)), where t is in years. What is P(0)?`,
        answer: num(m),
        wrong: [num(L), num(L - m), frac(L, A)],
        explanation: `At t = 0 the exponential equals 1, so P(0) = ${L}/(1 + ${A}) = ${m}. The value ${L} is the carrying capacity, reached only as t grows without bound.`,
      };
    }
    if (kind === 1) {
      return {
        prompt: `A population is modeled by P(t) = ${L}/(1 + ${A}e^(−${k}t)), where t is in years. At what time t does the population reach half of its carrying capacity?`,
        answer: `(ln ${A})/${k}`,
        wrong: [`${k} ln ${A}`, `(ln ${A + 1})/${k}`, `(ln 2)/${k}`, `ln ${A}`, `(ln ${A})/${k + 1}`],
        explanation: `Half the carrying capacity means ${L}/(1 + ${A}e^(−${k}t)) = ${L}/2, so ${A}e^(−${k}t) = 1 and t = (ln ${A})/${k}. Multiplying by ${k} instead of dividing mishandles the exponent.`,
      };
    }
    const P1 = r.int(1, L - 1);
    return {
      prompt: `A population P(t) satisfies dP/dt = ${k}P(1 − P/${L}). What is dP/dt when P = ${P1}?`,
      answer: frac(k * P1 * (L - P1), L),
      wrong: [frac(k * P1, L), frac(k * (L - P1), L), num(k * P1 * (L - P1)), num(k * P1), frac(k * P1 * (L - P1), 2 * L)],
      explanation: `Substitute P = ${P1}: dP/dt = ${k}(${P1})(1 − ${P1}/${L}) = ${k}·${P1}·${L - P1}/${L} = ${frac(k * P1 * (L - P1), L)}. The factor 1 − P/${L} has to be evaluated, not dropped.`,
    };
  }),
  template("diffeq-separable", U7, (r) => {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.int(1, 3);
      const m = r.int(2, 4);
      const y0 = r.int(1, 5);
      return {
        prompt: `The function f satisfies dy/dx = ${k === 1 ? "" : k}y with f(0) = ${y0}. What is f(ln ${m})?`,
        answer: num(y0 * m ** k),
        wrong: [num(y0 * m * k), num(y0 * k ** m), num(m ** k), num(y0 * (m + k)), num(y0 * m ** (k + 1))],
        explanation: `Separating gives y = ${y0}e^(${k === 1 ? "" : k}x), so f(ln ${m}) = ${y0}e^(${k} ln ${m}) = ${y0}·${m}^${k} = ${y0 * m ** k}. Multiplying the constants instead of raising ${m} to the power ${k} is the common slip.`,
      };
    }
    if (kind === 1) {
      const k = r.int(1, 4);
      const x1 = r.int(1, 3);
      const y0 = r.int(1, 5);
      const ex = frac(k * x1 * x1, 2);
      return {
        prompt: `The function f satisfies dy/dx = ${k === 1 ? "" : k}xy with f(0) = ${y0}. What is f(${x1})?`,
        answer: `${y0}e^(${ex})`,
        wrong: [`${y0}e^(${k * x1 * x1})`, `${y0}e^(${k * x1})`, `${y0}e^(${frac(k * x1, 2)})`],
        explanation: `Separating gives ln y = ${k}x²/2 + C, so y = ${y0}e^(${k}x²/2) and f(${x1}) = ${y0}e^(${ex}). Forgetting the 1/2 from integrating x, or integrating x to x, changes the exponent.`,
      };
    }
    const k = r.int(1, 4);
    const m = k + r.int(1, 6);
    return {
      prompt: `The function f satisfies dy/dx = ${k === 1 ? "" : k}y² with f(0) = 1/${m}. What is f(1)?`,
      answer: frac(1, m - k),
      wrong: [frac(1, m + k), frac(m, m - k), num(m - k), frac(1, m), frac(k, m - k)],
      explanation: `Separating gives −1/y = ${k}x + C, and f(0) = 1/${m} gives C = −${m}, so y = 1/(${m} − ${k}x) and f(1) = 1/${m - k}. A sign error in the constant gives ${m} + ${k}, and forgetting to invert gives ${m - k}.`,
    };
  }),
  template("diffeq-second", U7, (r) => {
    const kind = r.int(0, 2);
    const a = r.int(-3, 3);
    const b = r.int(-4, 5);
    if (kind === 0) {
      const p = nonzero(r, -3, 4);
      const s = nonzero(r, -3, 3);
      const first = p * a + s * b;
      const key = p + s * first;
      return {
        prompt: `The function y = f(x) satisfies dy/dx = ${p === 1 ? "" : p === -1 ? "−" : num(p)}x ${s < 0 ? "−" : "+"} ${Math.abs(s) === 1 ? "" : Math.abs(s)}y. What is d²y/dx² at the point (${a}, ${b})?`,
        answer: num(key),
        wrong: [num(first), num(p + s * b), num(p + s * s * b)],
        explanation: `Differentiating implicitly, d²y/dx² = ${p} + ${s}·(dy/dx). At (${a}, ${b}) the slope is ${first}, so d²y/dx² = ${p} + ${s}(${first}) = ${key}. The slope itself is the first derivative, not the second.`,
      };
    }
    if (kind === 1) {
      const first = a * b;
      const key = b + a * first;
      return {
        prompt: `The function y = f(x) satisfies dy/dx = xy. What is d²y/dx² at the point (${a}, ${b})?`,
        answer: num(key),
        wrong: [num(first), num(b + first), num(a * b * b)],
        explanation: `By the product rule, d²y/dx² = y + x(dy/dx) = y + x²y. At (${a}, ${b}) this is ${b} + ${a}(${first}) = ${key}. The first derivative is ${first}, and differentiating only one factor drops a term.`,
      };
    }
    const first = b - a * a;
    const key = first - 2 * a;
    return {
      prompt: `The function y = f(x) satisfies dy/dx = y − x². What is d²y/dx² at the point (${a}, ${b})?`,
      answer: num(key),
      wrong: [num(first), num(first + 2 * a), num(first - a)],
      explanation: `Differentiating gives d²y/dx² = dy/dx − 2x. At (${a}, ${b}) the slope is ${b} − ${a * a} = ${first}, so d²y/dx² = ${first} − ${2 * a} = ${key}. Keeping the first derivative, or flipping the sign of 2x, gives other values.`,
    };
  }),

  /* ---------------- Unit 6 and 8: techniques, improper integrals, applications ---------------- */
  template("ibp", U6, (r) => {
    const kind = r.int(0, 2);
    const c = r.pick([1, 1, 2, 3, 4]);
    if (kind === 0) {
      const k = r.int(2, 5);
      const v = c * ((k - 1) * Math.exp(k) + 1) / (k * k);
      check(near(v, simpson((x) => c * x * Math.exp(k * x), 0, 1)));
      const A = (cc: number, e: number) => `${cof(cc, e)}e^${k}`;
      return {
        prompt: `What is the value of ${c === 1 ? "" : `${c} `}∫ from 0 to 1 of x e^(${k}x) dx?`,
        answer: `${A(c * (k - 1), k * k)} + ${frac(c, k * k)}`,
        wrong: [`${A(c * (k + 1), k * k)} − ${frac(c, k * k)}`, `${A(c * (k - 1), k * k)}`, `${A(c * (k - 1), k)} + ${frac(c, k)}`],
        explanation: `Integrating by parts with u = x and dv = e^(${k}x) dx gives [x e^(${k}x)/${k} − e^(${k}x)/${k * k}] from 0 to 1 = e^${k}/${k} − e^${k}/${k * k} + 1/${k * k}${c > 1 ? `, and then the factor ${c}` : ""}, which is ${A(c * (k - 1), k * k)} + ${frac(c, k * k)}. The lower limit contributes the constant term.`,
      };
    }
    if (kind === 1) {
      const n = r.int(1, 5);
      const v = c * (n * Math.E ** (n + 1) + 1) / (n + 1) ** 2;
      check(near(v, simpson((x) => c * x ** n * Math.log(x), 1, Math.E)));
      const A = (cc: number, e: number) => `${cof(cc, e)}e^${n + 1}`;
      return {
        prompt: `What is the value of ${c === 1 ? "" : `${c} `}∫ from 1 to e of x${n === 1 ? "" : sup(n)} ln x dx?`,
        answer: `${A(c * n, (n + 1) ** 2)} + ${frac(c, (n + 1) ** 2)}`,
        wrong: [`${A(c * n, (n + 1) ** 2)} − ${frac(c, (n + 1) ** 2)}`, `${A(c, n + 1)}`, `${A(c * n, n + 1)} + ${frac(c, n + 1)}`],
        explanation: `With u = ln x and dv = x${sup(n)} dx, the integral is [x^${n + 1} ln x/${n + 1} − x^${n + 1}/${(n + 1) ** 2}] from 1 to e = e^${n + 1}/${n + 1} − (e^${n + 1} − 1)/${(n + 1) ** 2}, which is ${A(c * n, (n + 1) ** 2)} + ${frac(c, (n + 1) ** 2)} after multiplying by ${c}. The lower limit adds, not subtracts, the final constant.`,
      };
    }
    const k = r.int(1, 4);
    const v = c * ((k * k - 2 * k + 2) * Math.exp(k) - 2) / k ** 3;
    check(near(v, simpson((x) => c * x * x * Math.exp(k * x), 0, 1)));
    const A = (cc: number, d: number) => `${cof(cc, d)}e^${k}`;
    return {
      prompt: `What is the value of ${c === 1 ? "" : `${c} `}∫ from 0 to 1 of x² e^(${k}x) dx?`,
      answer: `${A(c * (k * k - 2 * k + 2), k ** 3)} − ${frac(2 * c, k ** 3)}`,
      wrong: [`${A(c * (k * k - 2 * k + 2), k ** 3)} + ${frac(2 * c, k ** 3)}`, `${A(c * (k * k + 2 * k + 2), k ** 3)} − ${frac(2 * c, k ** 3)}`, `${A(c, k)} − ${frac(2 * c, k ** 3)}`],
      explanation: `Integrating by parts twice gives [x² e^(${k}x)/${k} − 2x e^(${k}x)/${k * k} + 2e^(${k}x)/${k ** 3}] from 0 to 1 = e^${k}(${k * k} − ${2 * k} + 2)/${k ** 3} − 2/${k ** 3}. The alternating signs in the repeated parts are the usual place to slip.`,
    };
  }),
  template("partial-coef", U6, (r) => {
    const rr = r.int(-4, 4);
    let s = r.int(-4, 4);
    if (s === rr) s += 1;
    const A = nonzero(r, -6, 6);
    const B = nonzero(r, -6, 6);
    const ask = r.pick(["A", "B"]);
    const n1 = A + B;
    const n0 = -(A * s + B * rr);
    const f = (x: number) => (n1 * x + n0) / ((x - rr) * (x - s));
    const g = (x: number) => A / (x - rr) + B / (x - s);
    check(near(f(7.31), g(7.31)));
    const key = ask === "A" ? A : B;
    const other = ask === "A" ? B : A;
    return {
      prompt: `The expression (${polyIn([n1, n0], "x")}) / (${linx(rr)}${linx(s)}) can be written as A/${linx(rr)} + B/${linx(s)}. What is the value of ${ask}?`,
      answer: num(key),
      wrong: [num(other), num(-key), num(A + B)],
      explanation: `Setting x = ${ask === "A" ? rr : s} in ${polyIn([n1, n0], "x")} = A${linx(s)} + B${linx(rr)} leaves one unknown and gives ${ask} = ${key}. Swapping the two constants, or reading off the sum of the coefficients, gives the wrong values.`,
    };
  }),
  template("partial-def", U6, (r) => {
    const m = r.int(1, 4);
    let n = r.int(1, 4);
    if (n === m) n += 1;
    const b = r.int(1, 6);
    const A = nonzero(r, -4, 4);
    const B = nonzero(r, -4, 4);
    const n1 = A + B;
    const n0 = A * n + B * m;
    const f = (x: number) => (n1 * x + n0) / ((x + m) * (x + n));
    const v = A * Math.log((b + m) / m) + B * Math.log((b + n) / n);
    check(near(v, simpson(f, 0, b)));
    const mk = (a1: number, l1: string, b1: number, l2: string) => `${co(a1)}${l1} ${b1 < 0 ? "−" : "+"} ${co(Math.abs(b1))}${l2}`;
    return {
      prompt: `What is the value of ∫ from 0 to ${b} of (${polyIn([n1, n0], "x")}) / ((x + ${m})(x + ${n})) dx?`,
      answer: mk(A, lnr(b + m, m), B, lnr(b + n, n)),
      wrong: [mk(B, lnr(b + m, m), A, lnr(b + n, n)), mk(A, `ln ${b + m}`, B, `ln ${b + n}`), ...(A + B !== 0 ? [`${co(A + B)}${lnr((b + m) * (b + n), m * n)}`] : []), mk(A, lnr(b + m, 1), B, lnr(b + n, 1)), mk(-A, lnr(b + m, m), -B, lnr(b + n, n))],
      explanation: `Partial fractions give ${A}/(x + ${m}) + ${B}/(x + ${n}), so the integral is ${A} ln|x + ${m}| + ${B} ln|x + ${n}| from 0 to ${b}, which is ${mk(A, lnr(b + m, m), B, lnr(b + n, n))}. Swapping the constants, dropping the lower limit, or merging the logs into one coefficient each give a different value.`,
    };
  }),
  template("improper-value", U6, (r) => {
    const kind = r.int(0, 4);
    if (kind === 0) {
      const p = r.int(2, 7);
      const a = r.int(1, 3);
      return {
        prompt: `What is the value of ∫ from ${a} to ∞ of 1/x^${p} dx?`,
        answer: frac(1, (p - 1) * a ** (p - 1)),
        wrong: [frac(1, a ** (p - 1)), frac(-1, (p - 1) * a ** (p - 1)), "The integral diverges", frac(1, (p - 1)), frac(1, p * a ** p)],
        explanation: `An antiderivative is −1/((${p} − 1)x^${p - 1}), which tends to 0 as x → ∞, so the value is 1/(${p - 1}·${a}^${p - 1}) = ${frac(1, (p - 1) * a ** (p - 1))}. Since p > 1 the integral converges, and the lower limit supplies the only nonzero value.`,
      };
    }
    if (kind === 1) {
      const [m, nn] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]);
      return {
        prompt: `What is the value of ∫ from 0 to 1 of 1/x^(${m}/${nn}) dx?`,
        answer: frac(nn, nn - m),
        wrong: [frac(nn - m, nn), "The integral diverges", frac(nn, nn + m), frac(nn, m), "1"],
        explanation: `Because ${m}/${nn} < 1, the improper integral converges, and an antiderivative is x^(${nn - m}/${nn})/(${nn - m}/${nn}); evaluating from 0 to 1 gives ${nn}/${nn - m} = ${frac(nn, nn - m)}. The reciprocal comes from dividing by the exponent instead of multiplying by its reciprocal.`,
      };
    }
    if (kind === 2) {
      const k = r.int(1, 8);
      const m = r.int(1, 5);
      return {
        prompt: `What is the value of ∫ from 0 to ∞ of ${k === 1 ? "" : k}x e^(−${m === 1 ? "" : m}x) dx?`,
        answer: frac(k, m * m),
        wrong: [frac(k, m), frac(k, m ** 3), "The integral diverges", frac(k, 2 * m * m), num(k)],
        explanation: `Integration by parts gives the antiderivative −${k === 1 ? "" : k}(x/${m === 1 ? "" : m} + 1/${m * m})e^(−${m}x), which tends to 0 as x → ∞ and equals −${frac(k, m * m)} at 0, so the integral is ${frac(k, m * m)}. The exponential beats the polynomial factor, so the integral converges.`,
      };
    }
    if (kind === 3) {
      const k = r.int(1, 8);
      const c = r.int(1, 5);
      return {
        prompt: `What is the value of ∫ from 0 to ∞ of ${k === 1 ? "" : k}/(x² + ${c * c}) dx?`,
        answer: fracPi(k, 2 * c),
        wrong: [fracPi(k, c), fracPi(k, 4 * c), "The integral diverges", fracPi(2 * k, c), fracPi(k * c, 2)],
        explanation: `The antiderivative is (${k}/${c}) arctan(x/${c}), which approaches (${k}/${c})(π/2) as x → ∞ and is 0 at x = 0, so the value is ${fracPi(k, 2 * c)}. The arctangent limit is π/2, not π/4 or π.`,
      };
    }
    const [m, nn] = r.pick([[1, 2], [2, 3], [3, 4], [1, 3]]);
    return {
      prompt: `What is the value of ∫ from 1 to ∞ of 1/x^(${m}/${nn}) dx?`,
      answer: "The integral diverges",
      wrong: [frac(nn, nn - m), frac(nn, m), "0", "1", frac(nn, nn + m)],
      explanation: `Because ${m}/${nn} ≤ 1, this p-integral diverges: the antiderivative x^(${nn - m}/${nn})/(${nn - m}/${nn}) grows without bound. Applying the convergent-case formula ${frac(nn, nn - m)} would ignore the upper limit.`,
    };
  }),
  template("improper-converges", U6, (r) => {
    const k = r.int(1, 5);
    const c = r.int(2, 13);
    const pcv = r.pick(["3/2", "2", "3", "5/4"]);
    const pdv = r.pick(["1/2", "2/3", "3/4", "1"]);
    const good = [
      { t: `∫ from 1 to ∞ of 1/x^(${pcv}) dx`, w: `A p-integral with p = ${pcv} > 1 converges at ∞.` },
      { t: `∫ from 0 to ∞ of e^(−${k}x) dx`, w: `The exponential decay makes it converge to 1/${k}.` },
      { t: `∫ from 0 to 1 of 1/x^(${pdv === "1" ? "1/3" : pdv}) dx`, w: `A p-integral near 0 with p < 1 converges.` },
      { t: `∫ from 0 to ∞ of 1/(x² + ${c}) dx`, w: `The integrand behaves like 1/x² for large x, so it converges.` },
    ];
    const bad = [
      { t: `∫ from 1 to ∞ of 1/x^(${pdv}) dx`, w: `The p-integral with p = ${pdv} ≤ 1 diverges at ∞.` },
      { t: `∫ from 0 to 1 of 1/x dx`, w: `The integral of 1/x diverges at 0.` },
      { t: `∫ from 0 to 1 of 1/x^${c} dx`, w: `A p-integral near 0 with p = ${c} ≥ 1 diverges.` },
      { t: `∫ from 2 to ∞ of 1/(x ln x) dx`, w: `Its antiderivative ln(ln x) grows without bound.` },
      { t: `∫ from 0 to ∞ of cos x dx`, w: `sin x oscillates and has no limit.` },
      { t: `∫ from 1 to ∞ of 1/√(x + ${c}) dx`, w: `Comparison with 1/√x shows divergence.` },
      { t: `∫ from 0 to ∞ of e^(${k}x) dx`, w: `The growing exponential has no finite limit.` },
    ];
    const g = r.pick(good);
    const bs = r.shuffle(bad).slice(0, 3);
    return {
      prompt: `Let c = ${c}. Which of the following improper integrals converges?`,
      answer: g.t,
      wrong: bs.map((x) => x.t) as [string, string, string],
      explanation: `${g.w} The others fail: ${bs.map((x) => x.w).join(" ")}`,
    };
  }),
  template("limit-series", U10, (r) => {
    const kind = r.int(0, 6);
    const k = r.int(2, 6);
    const c = r.pick([1, 1, 2, 3]);
    const h = 0.002;
    const mk = (ex: string, key: Q, wr: [string, string, string], why: string, f: (x: number) => number) => {
      const approx = c * f(h);
      if (Math.abs(approx - c * qv(key)) > 0.03 * Math.max(1, Math.abs(c * qv(key)))) throw new Error("limit check");
      return {
        prompt: `What is lim (x → 0) of ${c === 1 ? "" : `${c}·`}${ex}?`,
        answer: qs(q(c * key[0], key[1])),
        wrong: wr.map((w) => w) as [string, string, string],
        explanation: `${why} so the limit is ${qs(q(c * key[0], key[1]))}${c > 1 ? ` after multiplying by ${c}` : ""}. Applying L′Hôpital's Rule repeatedly gives the same value, and the wrong answers come from dropping a factorial or a sign.`,
      };
    };
    const s = (n: number, d: number) => qs(q(c * n, d));
    if (kind === 0)
      return mk(`(e^(${k}x) − 1 − ${k}x)/x²`, q(k * k, 2), [s(k * k, 1), s(k, 2), s(-k * k, 2)], `The series e^u = 1 + u + u²/2 + ⋯ makes the numerator ${k * k}x²/2 + ⋯`, (x) => (Math.exp(k * x) - 1 - k * x) / (x * x));
    if (kind === 1)
      return mk(`(sin(${k}x) − ${k}x)/x³`, q(-(k ** 3), 6), [s(k ** 3, 6), s(-(k ** 3), 3), s(-k, 6)], `The series sin u = u − u³/6 + ⋯ makes the numerator −${k ** 3}x³/6 + ⋯`, (x) => (Math.sin(k * x) - k * x) / x ** 3);
    if (kind === 2)
      return mk(`(1 − cos(${k}x))/x²`, q(k * k, 2), [s(-k * k, 2), s(k * k, 1), s(k, 2)], `The series cos u = 1 − u²/2 + ⋯ makes the numerator ${k * k}x²/2 − ⋯`, (x) => (1 - Math.cos(k * x)) / (x * x));
    if (kind === 3)
      return mk(`(${k}x − ln(1 + ${k}x))/x²`, q(k * k, 2), [s(-k * k, 2), s(k * k, 1), s(k, 2)], `The series ln(1 + u) = u − u²/2 + ⋯ makes the numerator ${k * k}x²/2 − ⋯`, (x) => (k * x - Math.log(1 + k * x)) / (x * x));
    if (kind === 4)
      return mk(`(arctan(${k}x) − ${k}x)/x³`, q(-(k ** 3), 3), [s(k ** 3, 3), s(-(k ** 3), 6), s(-k, 3)], `The series arctan u = u − u³/3 + ⋯ makes the numerator −${k ** 3}x³/3 + ⋯`, (x) => (Math.atan(k * x) - k * x) / x ** 3);
    if (kind === 5)
      return mk(`(e^(${k}x) − e^(−${k}x) − ${2 * k}x)/x³`, q(k ** 3, 3), [s(k ** 3, 6), s(-(k ** 3), 3), s(2 * k ** 3, 3)], `The two exponentials combine to 2(${k}x + ${k ** 3}x³/6 + ⋯), so the numerator is ${k ** 3}x³/3 + ⋯`, (x) => (Math.exp(k * x) - Math.exp(-k * x) - 2 * k * x) / x ** 3);
    return mk(`(cos(${k}x) − 1)/(x sin x)`, q(-k * k, 2), [s(k * k, 2), s(-k * k, 1), s(-k, 2)], `Near 0 the numerator is −${k * k}x²/2 and x sin x ≈ x²`, (x) => (Math.cos(k * x) - 1) / (x * Math.sin(x)));
  }),
  template("inv-trig-integral", U6, (r) => {
    const kind = r.int(0, 2);
    const m = r.int(1, 6);
    const k = r.int(1, 6);
    if (kind === 0)
      return {
        prompt: `What is the value of ∫ from 0 to ${k} of ${m === 1 ? "" : m}/(x² + ${k * k}) dx?`,
        answer: fracPi(m, 4 * k),
        wrong: [fracPi(m, 2 * k), fracPi(m, k), `${frac(m, 2 * k)} ln 2`],
        explanation: `An antiderivative is (${m}/${k}) arctan(x/${k}); at x = ${k} the arctangent is arctan 1 = π/4, so the value is ${fracPi(m, 4 * k)}. The logarithmic form belongs to 1/(x² − ${k * k}), not to a sum of squares.`,
      };
    if (kind === 1)
      return {
        prompt: `What is the value of ∫ from 0 to ${k} of ${m === 1 ? "" : m}/√(${4 * k * k} − x²) dx?`,
        answer: fracPi(m, 6),
        wrong: [fracPi(m, 3), fracPi(m, 4), fracPi(m, 2)],
        explanation: `An antiderivative is ${m === 1 ? "" : m} arcsin(x/${2 * k}); at x = ${k} the argument is 1/2 and arcsin(1/2) = π/6, so the value is ${fracPi(m, 6)}. The upper limit is half of the radius ${2 * k}, so the angle is π/6.`,
      };
    return {
      prompt: `What is the value of ∫ from 0 to ${k * 3} of ${m === 1 ? "" : m}/(x² + ${k * k * 9}) dx?`,
      answer: fracPi(m, 12 * k),
      wrong: [fracPi(m, 6 * k), fracPi(m, 4 * k), fracPi(m, 3 * k)],
      explanation: `An antiderivative is (${m}/${3 * k}) arctan(x/${3 * k}); at x = ${3 * k} the arctangent is π/4, so the value is ${fracPi(m, 12 * k)}. Here the constant is ${3 * k}, so the factor in front is ${m}/${3 * k}.`,
    };
  }),
  template("u-sub-definite", U6, (r) => {
    const kind = r.int(0, 1);
    if (kind === 0) {
      const n = r.int(2, 4);
      const c = r.int(1, 5);
      const a = r.int(1, 3);
      const key = frac((a * a + c) ** (n + 1) - c ** (n + 1), 2 * (n + 1));
      check(near(simpson((x) => x * (x * x + c) ** n, 0, a), ((a * a + c) ** (n + 1) - c ** (n + 1)) / (2 * (n + 1))));
      return {
        prompt: `What is the value of ∫ from 0 to ${a} of x(x² + ${c})${sup(n)} dx?`,
        answer: key,
        wrong: [frac((a * a + c) ** (n + 1) - c ** (n + 1), n + 1), frac((a * a + c) ** (n + 1), 2 * (n + 1)), frac((a * a + c) ** n - c ** n, 2 * n)],
        explanation: `With u = x² + ${c}, du = 2x dx, so the integral is (1/2)∫ u${sup(n)} du from ${c} to ${a * a + c} = (${a * a + c}^${n + 1} − ${c}^${n + 1})/${2 * (n + 1)} = ${key}. The factor 1/2 from du, the new limits and the exponent n + 1 all matter.`,
      };
    }
    const n = r.int(2, 6);
    const m = r.int(1, 6);
    return {
      prompt: `What is the value of ∫ from 0 to π/2 of ${m === 1 ? "" : m}sin${sup(n)}x cos x dx?`,
      answer: frac(m, n + 1),
      wrong: [frac(m, n), frac(m, n + 2), num(m)],
      explanation: `With u = sin x, du = cos x dx, the integral becomes ${m}∫ u${sup(n)} du from 0 to 1 = ${m}/${n + 1}. Using the exponent n in the denominator forgets the power rule's increment.`,
    };
  }),
  template("area-between", U8, (r) => {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const r1 = r.int(-3, 2);
      const r2 = r1 + r.int(2, 5);
      check(near(simpson((x) => (r1 + r2) * x - r1 * r2 - x * x, r1, r2), (r2 - r1) ** 3 / 6));
      return {
        prompt: `What is the area of the region bounded by the graphs of y = x² and y = ${polyIn([r1 + r2, -r1 * r2], "x")}?`,
        answer: frac((r2 - r1) ** 3, 6),
        wrong: [frac((r2 - r1) ** 3, 3), frac((r2 - r1) ** 2, 2), frac(r2 ** 3 - r1 ** 3, 3), frac((r2 - r1) ** 3, 2), frac((r2 - r1) ** 3, 12)],
        explanation: `The graphs meet where x² − ${r1 + r2}x + ${r1 * r2} = 0, at x = ${r1} and x = ${r2}. The line lies above the parabola, so the area is ∫ (line − parabola) dx = (${r2} − ${r1})³/6 = ${frac((r2 - r1) ** 3, 6)}. Integrating the parabola alone is not the area between curves.`,
      };
    }
    if (kind === 1) {
      const k = r.int(2, 7);
      return {
        prompt: `What is the area of the region in the first quadrant bounded by the graphs of y = √x and y = x/${k}?`,
        answer: frac(k ** 3, 6),
        wrong: [frac(2 * k ** 3, 3), frac(k ** 3, 2), frac(k ** 3, 3), frac(k ** 3, 12), frac(k ** 4, 6)],
        explanation: `The graphs meet at x = 0 and x = ${k * k}, and √x is above x/${k} between them. The area is [2x^(3/2)/3 − x²/${2 * k}] from 0 to ${k * k} = ${2 * k ** 3}/3 − ${k ** 3}/2 = ${frac(k ** 3, 6)}. Integrating only √x gives the area under one curve.`,
      };
    }
    const s = r.int(1, 5);
    return {
      prompt: `What is the area of the region in the first quadrant bounded by the graphs of y = ${s * s}x and y = x³?`,
      answer: frac(s ** 4, 4),
      wrong: [frac(s ** 4, 2), frac(s ** 4, 3), frac(s ** 5, 4), frac(s ** 4, 5), frac(s ** 3, 4)],
      explanation: `The graphs meet at x = 0 and x = ${s}, and the line is above the cubic in between. The area is [${s * s}x²/2 − x⁴/4] from 0 to ${s} = ${s ** 4}/2 − ${s ** 4}/4 = ${frac(s ** 4, 4)}. Subtracting in the wrong order, or integrating only the line, changes the value.`,
    };
  }),
  template("volume-solid", U8, (r) => {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.int(1, 4);
      const a = r.int(1, 3);
      return {
        prompt: `Let R be the region in the first quadrant bounded by the graph of y = x${n === 1 ? "" : sup(n)}, the x-axis and the line x = ${a}. What is the volume of the solid generated when R is rotated about the x-axis?`,
        answer: fracPi(a ** (2 * n + 1), 2 * n + 1),
        wrong: [fracPi(a ** (n + 1), n + 1), fracPi(2 * a ** (n + 2), n + 2), fracPi(a ** (2 * n), 2 * n), fracPi(a ** (2 * n + 1), 2 * n), fracPi(a ** (2 * n + 2), 2 * n + 2)],
        explanation: `Disks give V = π∫ (x${sup(n)})² dx from 0 to ${a} = π·${a}^${2 * n + 1}/${2 * n + 1} = ${fracPi(a ** (2 * n + 1), 2 * n + 1)}. Forgetting to square the radius, or using shells for this axis, gives other values.`,
      };
    }
    if (kind === 1) {
      const n = r.int(1, 4);
      const a = r.int(1, 3);
      return {
        prompt: `Let R be the region in the first quadrant bounded by the graph of y = x${n === 1 ? "" : sup(n)}, the x-axis and the line x = ${a}. What is the volume of the solid generated when R is rotated about the y-axis?`,
        answer: fracPi(2 * a ** (n + 2), n + 2),
        wrong: [fracPi(a ** (2 * n + 1), 2 * n + 1), fracPi(2 * a ** (n + 1), n + 1), fracPi(a ** (n + 2), n + 2), fracPi(2 * a ** (n + 2), n + 1), fracPi(2 * a ** (n + 3), n + 3)],
        explanation: `Cylindrical shells give V = 2π∫ x·x${sup(n)} dx from 0 to ${a} = 2π·${a}^${n + 2}/${n + 2} = ${fracPi(2 * a ** (n + 2), n + 2)}. Using disks about the wrong axis, or leaving out the factor x in the shell, changes the value.`,
      };
    }
    const k = r.int(2, 5);
    return {
      prompt: `Let R be the region bounded by the graphs of y = ${k}x and y = x². What is the volume of the solid generated when R is rotated about the x-axis?`,
      answer: fracPi(2 * k ** 5, 15),
      wrong: [fracPi(k ** 5, 15), fracPi(2 * k ** 5, 5), fracPi(k ** 5, 30), fracPi(2 * k ** 4, 15), fracPi(4 * k ** 5, 15)],
      explanation: `The graphs meet at x = 0 and x = ${k}. With washers, V = π∫ ((${k}x)² − (x²)²) dx from 0 to ${k} = π(${k * k}·${k ** 3}/3 − ${k ** 5}/5) = ${fracPi(2 * k ** 5, 15)}. Squaring the difference of the radii is not the same as the difference of the squares.`,
    };
  }),

  /* ---------------- AB skills that BC builds on ---------------- */
  template("chain-table", U3, (r) => {
    const t = fgTable(r);
    const i = r.int(0, 2);
    const gi = t.g[i]! - 1;
    const key = t.fp[gi]! * t.gp[i]!;
    return {
      prompt: `The function h is defined by h(x) = f(g(x)). Using the table, what is h′(${t.xs[i]})?`,
      answer: num(key),
      wrong: [num(t.fp[i]! * t.gp[i]!), num(t.fp[gi]! * t.g[i]!), num(t.f[gi]!)],
      explanation: `By the chain rule h′(${t.xs[i]}) = f′(g(${t.xs[i]}))·g′(${t.xs[i]}) = f′(${t.g[i]})·${t.gp[i]} = ${t.fp[gi]}·${t.gp[i]} = ${key}. Evaluating f′ at x instead of at g(x), or reporting f(g(x)), are the usual slips.`,
      passage: t.passage,
    };
  }),
  template("implicit-slope", U3, (r) => {
    const p = r.int(1, 4);
    const s = r.int(1, 4);
    const qq = nonzero(r, -4, 4);
    const a = r.int(1, 3);
    let b = nonzero(r, -3, 3);
    if (qq * a + 2 * s * b === 0) b += b > 0 ? 1 : -1;
    const num0 = 2 * p * a + qq * b;
    const den0 = qq * a + 2 * s * b;
    if (den0 === 0) throw new Error("vertical tangent");
    const C = p * a * a + qq * a * b + s * b * b;
    return {
      prompt: `The curve ${p === 1 ? "" : p}x² ${qq < 0 ? "−" : "+"} ${Math.abs(qq) === 1 ? "" : Math.abs(qq)}xy + ${s === 1 ? "" : s}y² = ${C} passes through the point (${a}, ${b}). What is dy/dx at this point?`,
      answer: frac(-num0, den0),
      wrong: [frac(num0, den0), frac(den0, -num0 || 1), frac(-num0, 2 * s * b)],
      explanation: `Implicit differentiation gives ${2 * p}x + ${qq}(y + x dy/dx) + ${2 * s}y dy/dx = 0, so dy/dx = −(${2 * p}x + ${qq}y)/(${qq}x + ${2 * s}y). At (${a}, ${b}) this is −${num0}/${den0} = ${frac(-num0, den0)}. Dropping the product-rule term in xy, or the sign, gives the other values.`,
    };
  }),
  template("related-rates", U4, (r) => {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const a = r.int(2, 9);
      const k = r.int(1, 5);
      return {
        prompt: `The radius of a circle is increasing at a rate of ${k} centimeters per second. At what rate, in square centimeters per second, is the area of the circle increasing at the instant the radius is ${a} centimeters?`,
        answer: `${2 * a * k}π`,
        wrong: [`${a * a * k}π`, `${a * k}π`, `${2 * a * k}`],
        explanation: `From A = πr², dA/dt = 2πr dr/dt = 2π(${a})(${k}) = ${2 * a * k}π. Using r² in place of 2r, or dropping π, gives the other values.`,
      };
    }
    if (kind === 1) {
      const a = r.int(2, 7);
      const k = r.int(1, 4);
      return {
        prompt: `The radius of a sphere is increasing at a rate of ${k} centimeters per second. At what rate, in cubic centimeters per second, is the volume of the sphere increasing at the instant the radius is ${a} centimeters?`,
        answer: `${4 * a * a * k}π`,
        wrong: [`${(4 * a ** 3 * k) / 3 === Math.round((4 * a ** 3 * k) / 3) ? `${(4 * a ** 3 * k) / 3}` : `${4 * a ** 3 * k}/3`}π`, `${2 * a * k}π`, `${4 * a * k}π`],
        explanation: `From V = (4/3)πr³, dV/dt = 4πr² dr/dt = 4π(${a * a})(${k}) = ${4 * a * a * k}π. Substituting r into V itself, or differentiating without the chain rule factor dr/dt, gives other values.`,
      };
    }
    if (kind === 2) {
      const [x, y, L] = r.pick([[5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15]]) as [number, number, number];
      const k = r.int(1, 4);
      return {
        prompt: `A ${L}-foot ladder leans against a vertical wall. The bottom of the ladder slides away from the wall at ${k} feet per second. At the instant the bottom is ${x} feet from the wall, at what rate, in feet per second, is the top of the ladder moving down the wall?`,
        answer: frac(x * k, y),
        wrong: [frac(y * k, x), frac(-x * k, y), frac(x * k, L)],
        explanation: `From x² + y² = ${L * L}, x dx/dt + y dy/dt = 0, so dy/dt = −(${x})(${k})/${y}, meaning the top moves down at ${frac(x * k, y)} feet per second. The negative sign is the direction, and swapping x and y inverts the ratio.`,
      };
    }
    const s = r.int(2, 8);
    const k = r.int(1, 4);
    return {
      prompt: `The edge length of a cube is increasing at ${k} centimeters per second. At what rate, in cubic centimeters per second, is the volume of the cube increasing at the instant the edge is ${s} centimeters?`,
      answer: num(3 * s * s * k),
      wrong: [num(s ** 3 * k), num(3 * s * k), num(s * s * k)],
      explanation: `From V = s³, dV/dt = 3s² ds/dt = 3(${s * s})(${k}) = ${3 * s * s * k}. Differentiating without lowering the exponent, or forgetting the factor 3, gives other values.`,
    };
  }),
  template("ftc-derivative", U6, (r) => {
    const x0 = r.int(1, 3);
    const s = x0 * x0 + r.int(1, 5);
    const c = s * s - x0 ** 4;
    const a = r.int(0, 4);
    return {
      prompt: `Let g(x) = ∫ from ${a} to x² of √(t² + ${c}) dt for x > 0. What is g′(${x0})?`,
      answer: num(2 * x0 * s),
      wrong: [num(s), num(2 * x0 * (x0 ** 4 + c)), num(2 * x0 * Math.round(Math.sqrt(x0 * x0 + c)) || 1)],
      explanation: `By the Fundamental Theorem with the chain rule, g′(x) = √((x²)² + ${c})·2x. At x = ${x0} this is √(${x0 ** 4} + ${c})·${2 * x0} = ${s}·${2 * x0} = ${2 * x0 * s}. Leaving out the factor 2x from the upper limit, or the square root, gives the other values.`,
    };
  }),
  template("average-value", U8, (r) => {
    const p = r.int(1, 4);
    const qq = r.int(-5, 5);
    const c = r.int(-4, 6);
    const a = r.int(-2, 1);
    const b = a + r.int(2, 4);
    const F = (x: number): Q => qadd(qadd(q(p * x ** 3, 3), q(qq * x * x, 2)), q(c * x, 1));
    const area = qsub(F(b), F(a));
    const avg = q(area[0], area[1] * (b - a));
    check(near(simpson((x) => p * x * x + qq * x + c, a, b) / (b - a), qv(avg)));
    const f = (x: number) => p * x * x + qq * x + c;
    return {
      prompt: `What is the average value of f(x) = ${polyIn([p, qq, c], "x")} on the closed interval [${a}, ${b}]?`,
      answer: qs(avg),
      wrong: [qs(area), qs(q(f(a) + f(b), 2)), qs(q(f(b) - f(a), b - a))],
      explanation: `The average value is (1/(${b} − ${a}))∫ f(x) dx over [${a}, ${b}]; the integral is ${qs(area)}, so the average is ${qs(avg)}. The integral alone is the net area, and averaging the endpoint values is only a rough estimate.`,
    };
  }),
  template("extremum-test", U5, (r) => {
    const a = r.int(-3, 3);
    let b = r.int(-3, 5);
    if (b === a) b += 2;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const f = (x: number) => 2 * x ** 3 - 3 * (a + b) * x * x + 6 * a * b * x;
    check(f(hi) < f(hi - 0.01) + 1e-9 && f(hi) < f(hi + 0.01) + 1e-9);
    const askMin = r.pick([true, false]);
    return {
      prompt: `Let f(x) = ${polyIn([2, -3 * (a + b), 6 * a * b, 0], "x")}. At what value of x does f have a relative ${askMin ? "minimum" : "maximum"}?`,
      answer: num(askMin ? hi : lo),
      wrong: [num(askMin ? lo : hi), frac(a + b, 2), num(0)],
      explanation: `The derivative is f′(x) = 6(x − ${a})(x − ${b}), which is zero at ${lo} and ${hi}. It is positive, then negative, then positive, so the relative maximum is at x = ${lo} and the relative minimum at x = ${hi}. The point x = ${frac(a + b, 2)} is the inflection point, where f″ = 0.`,
    };
  }),
  template("linearize", U4, (r) => {
    const kind = r.int(0, 1);
    if (kind === 0) {
      const c = r.int(2, 6);
      const d = r.int(1, 5);
      return {
        prompt: `The line tangent to the graph of y = ∛x at x = ${c ** 3} is used to approximate ∛${c ** 3 + d}. What is the approximation?`,
        answer: frac(3 * c ** 3 + d, 3 * c * c),
        wrong: [frac(2 * c * c + d, 2 * c), frac(3 * c ** 4 + d, 3 * c ** 3), frac(3 * c + d, 3), frac(3 * c * c + d, 3 * c), frac(c ** 3 + d, 3 * c)],
        explanation: `For f(x) = x^(1/3), f′(x) = 1/(3x^(2/3)), so f(${c ** 3}) = ${c} and f′(${c ** 3}) = 1/${3 * c * c}. The tangent line gives ${c} + ${d}/${3 * c * c} = ${frac(3 * c ** 3 + d, 3 * c * c)}. Using the square-root derivative, or leaving x^(2/3) unevaluated, gives different values.`,
      };
    }
    const c = r.int(2, 9);
    const d = r.int(1, 6);
    return {
      prompt: `The line tangent to the graph of y = √x at x = ${c * c} is used to approximate √${c * c + d}. What is the approximation?`,
      answer: frac(2 * c * c + d, 2 * c),
      wrong: [frac(c * c + d, c), frac(2 * c ** 3 + d, 2 * c * c), frac(2 * c + d, 2), frac(c * c + 2 * d, 2 * c), frac(c * c + d, 2 * c)],
      explanation: `For f(x) = √x, f′(x) = 1/(2√x), so f(${c * c}) = ${c} and f′(${c * c}) = 1/${2 * c}. The tangent line gives ${c} + ${d}/${2 * c} = ${frac(2 * c * c + d, 2 * c)}. Omitting the 2 in the derivative, or using 1/(2x), changes the value.`,
    };
  }),
  template("trapezoid-table", U6, (r) => {
    const h = r.pick([2, 3, 4, 5]);
    const f = Array.from({ length: 5 }, () => r.int(2, 24));
    const key = frac(h * (f[0]! + 2 * (f[1]! + f[2]! + f[3]!) + f[4]!), 2);
    return {
      prompt: `The table gives values of a continuous function f. Using a trapezoidal sum with four subintervals of equal width, what is the approximation of ∫ from 0 to ${4 * h} of f(x) dx?`,
      answer: key,
      wrong: [num(h * (f[0]! + f[1]! + f[2]! + f[3]!)), num(h * (f[1]! + f[2]! + f[3]! + f[4]!)), frac(h * (f[0]! + f[1]! + f[2]! + f[3]! + f[4]!), 2)],
      explanation: `The trapezoidal sum is (${h}/2)[${f[0]} + 2(${f[1]} + ${f[2]} + ${f[3]}) + ${f[4]}] = ${key}. The left and right sums use only four values, and forgetting to double the interior values undercounts them.`,
      passage: table(`cbc-trap-${h}-${f.join("_")}`, "Values of f", "Selected values of a continuous function f", ["x", ...[0, 1, 2, 3, 4].map((i) => String(i * h))], [["f(x)", ...f.map(String)]]),
    };
  }),
  template("inverse-derivative", U3, (r) => {
    const k = r.int(0, 6);
    const a = k === 0 ? nonzero(r, -2, 3) : r.int(-2, 3);
    const c0 = r.int(-4, 5);
    const b = a ** 3 + k * a + c0;
    const d = 3 * a * a + k;
    if (d === 0) throw new Error("flat");
    return {
      prompt: `Let f(x) = ${k === 0 ? "x³" : `x³ + ${k === 1 ? "" : k}x`}${c0 === 0 ? "" : c0 < 0 ? ` − ${-c0}` : ` + ${c0}`}, which is increasing for all x, and let g be the inverse function of f. What is g′(${b})?`,
      answer: frac(1, d),
      wrong: [num(d), frac(1, 3 * b * b + k), frac(1, 3 * a * a)],
      explanation: `Since f(${a}) = ${b}, g(${b}) = ${a}, and g′(${b}) = 1/f′(${a}) = 1/(3(${a})² + ${k}) = 1/${d}. Evaluating f′ at ${b} instead of at ${a}, or leaving out the reciprocal, gives other values.`,
    };
  }),
];

/* ---------------- written items ---------------- */

/** One written item. The first choice is the key; the engine shuffles the order for each test. */
const w = (
  id: string,
  skill: string,
  prompt: string,
  choices: [string, string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Written => ({ id: `cbc-${id}`, skill, prompt, choices, answer: 0, explanation, ...(passage ? { passage } : {}) });

const psSeries: TrackPassage = {
  id: "cbc-ps-group-a",
  title: "A power series",
  paragraphs: [
    "The function S is defined by the power series S(x) = Σ from n = 1 to ∞ of (x − 2)^n / (n · 3^n) for every x at which the series converges.",
  ],
};
const eulerTable: TrackPassage = {
  id: "cbc-euler-group-a",
  title: "Euler's method",
  intro:
    "Let y = f(x) be the solution of dy/dx = x + y with f(0) = 1. The table shows Euler's method with step size 0.5 starting at x = 0.",
  table: {
    caption: "Euler approximations to f(x)",
    headers: ["x", "0", "0.5", "1", "1.5"],
    rows: [["Approximation of f(x)", "1", "1.5", "2.5", "?"]],
  },
};
const velTable: TrackPassage = {
  id: "cbc-vel-group-a",
  title: "Velocity components of a particle",
  intro:
    "A particle moves in the xy-plane. The table gives the components of its velocity at selected times t, in seconds.",
  table: {
    caption: "Velocity components, in meters per second",
    headers: ["t", "0", "1", "2", "3"],
    rows: [
      ["dx/dt", "3", "4", "6", "6"],
      ["dy/dt", "4", "−2", "8", "0"],
    ],
  },
};

const written: Written[] = [
  /* ---- Unit 10: series ---- */
  w("nth-term-must", U10, "If the series Σ a_n converges, which of the following must be true?", ["lim (n → ∞) a_n = 0", "Σ |a_n| converges", "a_n is decreasing for every n", "a_n > 0 for every n"],
    "A convergent series has terms that approach 0, because the terms are differences of consecutive partial sums, which have the same limit. The series Σ (−1)^n/n converges although Σ |a_n| diverges and its terms are not all positive."),
  w("nth-term-diverge", U10, "Which of the following can be concluded about the series Σ from n = 1 to ∞ of n/(2n + 1)?", ["It diverges, because its terms approach 1/2 rather than 0.", "It converges to 1/2, because its terms approach 1/2.", "It converges by the ratio test, because the ratio of terms approaches 1.", "No conclusion can be drawn from the terms."],
    "The terms n/(2n + 1) approach 1/2, not 0, so the nth term test shows the series diverges. A limit of the terms is not the sum of the series, and a ratio limit of 1 would be inconclusive, not convergent."),
  w("ratio-inconclusive", U10, "A series Σ a_n has positive terms, and lim (n → ∞) a(n+1)/a(n) = 1. Which of the following can be concluded?", ["The ratio test is inconclusive.", "The series converges.", "The series diverges.", "The series converges conditionally."],
    "When the ratio limit equals 1 the ratio test gives no information; both Σ 1/n, which diverges, and Σ 1/n², which converges, have this limit. Conditional convergence needs terms of mixed signs."),
  w("cond-conv", U10, "Which of the following series converges conditionally?", ["Σ from n = 1 to ∞ of (−1)^n/√n", "Σ from n = 1 to ∞ of (−1)^n/n²", "Σ from n = 1 to ∞ of (−1)^n n/(n + 1)", "Σ from n = 1 to ∞ of 1/n²"],
    "The first series alternates with decreasing terms that approach 0, so it converges, but Σ 1/√n is a p-series with p = 1/2 and diverges. The second converges absolutely, the third has terms that do not approach 0, and the fourth has no alternating signs."),
  w("abs-conv", U10, "What is true of the series Σ from n = 1 to ∞ of (−1)^n n/(n³ + 1)?", ["It converges absolutely.", "It converges conditionally but not absolutely.", "It diverges, because its terms alternate in sign.", "It diverges, because n/(n³ + 1) is not decreasing."],
    "The absolute terms n/(n³ + 1) behave like 1/n², and limit comparison with the convergent p-series Σ 1/n² shows Σ |a_n| converges, so the series converges absolutely. Alternation alone does not cause divergence."),
  w("integral-test-lnln", U10, "Which of the following describes the series Σ from n = 2 to ∞ of 1/(n ln n)?", ["It diverges, because the integral of 1/(x ln x) is ln(ln x), which is unbounded.", "It converges, because its terms approach 0.", "It converges, because 1/(n ln n) < 1/n for n ≥ 3.", "It converges by the alternating series test."],
    "The integral test applies to the positive, decreasing function 1/(x ln x), and ∫ from 2 to ∞ of 1/(x ln x) dx = lim ln(ln b) − ln(ln 2), which is infinite, so the series diverges. Terms that approach 0 do not guarantee convergence, and comparison with a divergent series proves nothing."),
  w("limit-comparison", U10, "Which of the following statements about Σ from n = 1 to ∞ of (2n + 1)/(n³ + 5) is true?", ["It converges, by limit comparison with Σ 1/n².", "It diverges, by limit comparison with Σ 1/n.", "It converges, by direct comparison with Σ 1/n.", "It diverges, because the ratio of consecutive terms approaches 1."],
    "The terms behave like 2n/n³ = 2/n², and the limit of the quotient with 1/n² is 2, so by limit comparison the series converges with the p-series for p = 2. A ratio limit of 1 is inconclusive, and a series smaller than a divergent one can still converge."),
  w("alt-test-conditions", U10, "Which conditions on b_n > 0 are enough to show that Σ from n = 1 to ∞ of (−1)^n b_n converges?", ["b_n is decreasing and lim b_n = 0.", "b_n is increasing and lim b_n = 0.", "Σ b_n converges and b_n is increasing.", "lim b(n+1)/b(n) < 1 and b_n is increasing."],
    "The alternating series test requires the magnitudes to decrease and approach 0. Increasing terms cannot approach 0 while staying positive, so the other conditions are contradictory or insufficient."),
  w("alt-error-leibniz", U10, "Let S₄ be the sum of the first four terms of the convergent alternating series 1 − 1/3 + 1/5 − 1/7 + 1/9 − ⋯. Which of the following is an upper bound for the error |S − S₄|, where S is the sum of the series?", ["1/9", "1/7", "1/11", "1/8"],
    "For an alternating series with decreasing terms, the error after four terms is smaller than the first omitted term, which is 1/9. The last term used, 1/7, and a later term, 1/11, are not the bound."),
  w("lagrange-exp", U10, "Let P₃ be the third-degree Maclaurin polynomial for e^x. Using the fact that e^0.5 < 2, which of the following is the best Lagrange error bound for |e^0.5 − P₃(0.5)|?", ["1/192", "1/24", "1/1920", "1/8"],
    "The fourth derivative of e^x is e^x, which is less than 2 on [0, 0.5], so the bound is 2(0.5)⁴/4! = 2/(16·24) = 1/192. Using the third power and 3! gives 1/24, and using the fifth gives 1/1920."),
  w("lagrange-cos", U10, "Let P₃ be the third-degree Maclaurin polynomial for cos x. Which of the following is the best Lagrange error bound for |cos 1 − P₃(1)|?", ["1/24", "1/6", "1/120", "1/2"],
    "Every derivative of cos x is bounded by 1 in absolute value, so the bound for degree 3 is 1·1⁴/4! = 1/24. The values 1/6 and 1/120 come from the wrong factorial, and 1/2 from the wrong power and factorial."),
  w("maclaurin-sin", U10, "What are the first three nonzero terms of the Maclaurin series for sin x?", ["x − x³/6 + x⁵/120", "x − x³/3 + x⁵/5", "x + x³/6 + x⁵/120", "1 − x²/2 + x⁴/24"],
    "Since sin x = x − x³/3! + x⁵/5! − ⋯ the first three nonzero terms are x − x³/6 + x⁵/120. The version with denominators 3 and 5 is the arctangent series, and the fourth is the series for cos x."),
  w("maclaurin-ex2", U10, "Which of the following is the Maclaurin series for e^(x²) through the x⁴ term?", ["1 + x² + x⁴/2", "1 + x + x²/2", "1 + x² + x⁴/24", "x² + x⁴/2 + x⁶/6"],
    "Replacing x by x² in 1 + x + x²/2! + ⋯ gives 1 + x² + x⁴/2. The series 1 + x + x²/2 is the one for e^x, dividing by 4! is a factorial slip, and dropping the 1 omits the constant term."),
  w("taylor-ln", U10, "Which of the following is the third-degree Taylor polynomial for ln x about x = 1?", ["(x − 1) − (x − 1)²/2 + (x − 1)³/3", "(x − 1) + (x − 1)²/2 + (x − 1)³/3", "1 + (x − 1) − (x − 1)²/2", "(x − 1) − (x − 1)²/2 + (x − 1)³/6"],
    "The derivatives of ln x at 1 are 0, 1, −1 and 2, so the polynomial is (x − 1) − (x − 1)²/2! + 2(x − 1)³/3! = (x − 1) − (x − 1)²/2 + (x − 1)³/3. Dividing the third term by 6 forgets that f‴(1) = 2."),
  w("taylor-sqrt", U10, "What is the second-degree Taylor polynomial for f(x) = √x about x = 4?", ["2 + (x − 4)/4 − (x − 4)²/64", "2 + (x − 4)/2 − (x − 4)²/8", "2 + (x − 4)/4 − (x − 4)²/32", "2 + (x − 4)/4 + (x − 4)²/64"],
    "Here f(4) = 2, f′(4) = 1/(2√4) = 1/4 and f″(4) = −1/(4·4^(3/2)) = −1/32, so the coefficient of (x − 4)² is −1/64. Forgetting to divide by 2! gives −1/32, and the sign must be negative."),
  w("radius-endpoint-logic", U10, "The power series Σ c_n (x − 2)^n has radius of convergence 3 and converges at x = 5. Which of the following must be true?", ["The series converges absolutely at x = 4.", "The series converges at x = −1.", "The series diverges at x = −1.", "The series converges for every real x."],
    "The series converges absolutely for |x − 2| < 3, and x = 4 satisfies |4 − 2| = 2 < 3. Behavior at the other endpoint x = −1 is not determined by the behavior at x = 5."),
  w("term-by-term-derivative", U10, "Let g(x) = Σ from n = 1 to ∞ of xⁿ/n for |x| < 1. Which of the following is a power series for g′(x)?", ["Σ from n = 0 to ∞ of xⁿ", "Σ from n = 1 to ∞ of x^(n−1)/n", "Σ from n = 1 to ∞ of n·x^(n−1)", "Σ from n = 1 to ∞ of x^(n+1)/(n(n + 1))"],
    "Differentiating term by term gives Σ n·x^(n−1)/n = Σ x^(n−1), which after reindexing is Σ from n = 0 of xⁿ, the geometric series for 1/(1 − x). The other choices apply the wrong operation to the terms."),
  w("series-x-over-1px2", U10, "Which of the following is the Maclaurin series for f(x) = x/(1 + x²)?", ["Σ from n = 0 to ∞ of (−1)^n x^(2n+1)", "Σ from n = 0 to ∞ of x^(2n+1)", "Σ from n = 0 to ∞ of (−1)^n x^(2n)", "Σ from n = 0 to ∞ of (−1)^n x^(n+1)"],
    "Writing 1/(1 + x²) = Σ (−x²)^n = Σ (−1)^n x^(2n) and multiplying by x gives Σ (−1)^n x^(2n+1). Without the alternating sign the series would belong to x/(1 − x²)."),
  w("series-ln-1px2", U10, "Which of the following is the Maclaurin series for ln(1 + x²) through the x⁶ term?", ["x² − x⁴/2 + x⁶/3", "x² − x⁴/2! + x⁶/3!", "x² + x⁴/2 + x⁶/3", "x − x²/2 + x³/3"],
    "Substituting x² for u in ln(1 + u) = u − u²/2 + u³/3 − ⋯ gives x² − x⁴/2 + x⁶/3. The denominators are 2 and 3, not factorials, and the signs must alternate."),
  w("radius-factorial", U10, "What is the set of x for which the series Σ from n = 0 to ∞ of n!·xⁿ converges?", ["Only x = 0", "All real x", "−1 < x < 1", "−1 ≤ x ≤ 1"],
    "The ratio of consecutive terms is (n + 1)|x|, which grows without bound for every x ≠ 0, so the series converges only at its center. The factorial dominates every geometric factor."),
  w("sum-exp-minus-one", U10, "What is the sum of the series Σ from n = 1 to ∞ of 1/n!?", ["e − 1", "e", "e + 1", "1/(e − 1)"],
    "The series Σ from n = 0 of 1/n! sums to e, and removing the n = 0 term, which is 1, leaves e − 1. Starting the sum at n = 1 matters."),
  w("geo-start-two", U10, "What is the sum of the series Σ from n = 2 to ∞ of (1/3)ⁿ?", ["1/6", "3/2", "1/2", "1/9"],
    "The first term is (1/3)² = 1/9 and the ratio is 1/3, so the sum is (1/9)/(1 − 1/3) = 1/6. The values 3/2 and 1/2 are the sums when the index starts at 0 and at 1."),
  w("telescoping", U10, "What is the sum of the series Σ from n = 1 to ∞ of 1/(n(n + 1))?", ["1", "1/2", "2", "The series diverges."],
    "Since 1/(n(n + 1)) = 1/n − 1/(n + 1), the partial sum S_N = 1 − 1/(N + 1), which approaches 1. The series is a telescoping sum, not the divergent harmonic series."),
  w("taylor-p2-coeffs", U10, "A function f has f(0) = 2, f′(0) = −1 and f″(0) = 6. What is the second-degree Maclaurin polynomial for f?", ["2 − x + 3x²", "2 − x + 6x²", "2 + x + 3x²", "2 − x + 3x²/2"],
    "The polynomial is f(0) + f′(0)x + f″(0)x²/2!, which is 2 − x + 3x². Using 6 without dividing by 2 overstates the quadratic term."),
  w("taylor-cubic-coeff", U10, "A function g has g(1) = 4, g′(1) = 3, g″(1) = −2 and g‴(1) = 12. In the third-degree Taylor polynomial for g about x = 1, what is the coefficient of (x − 1)³?", ["2", "12", "6", "1/2"],
    "The coefficient is g‴(1)/3! = 12/6 = 2. Using the derivative value itself, or dividing by 3 or 24, gives the other numbers."),
  w("radius-sub-x2", U10, "The power series Σ a_n xⁿ has radius of convergence 4. What is the radius of convergence of Σ a_n x^(2n)?", ["2", "4", "16", "1/2"],
    "The new series converges when x² is inside the original radius, that is |x²| < 4, so |x| < 2. Squaring the radius would apply the substitution the wrong way."),
  w("radius-derivative", U10, "The power series Σ a_n (x − 1)ⁿ has radius of convergence 3. What is the radius of convergence of Σ n·a_n (x − 1)^(n−1)?", ["3", "1", "9", "∞"],
    "Differentiating a power series term by term does not change its radius of convergence, although convergence at the endpoints may change. The radius stays 3."),
  w("p-series-values", U10, "For which values of p does Σ from n = 1 to ∞ of 1/n^p converge?", ["p > 1", "p ≥ 1", "p > 0", "p < 1"],
    "By the integral test the p-series converges when ∫ from 1 to ∞ of x^(−p) dx converges, which happens exactly for p > 1. At p = 1 it is the harmonic series, which diverges."),
  w("ps-radius", U10, "What is the radius of convergence of S?", ["3", "1", "2", "∞"],
    "The ratio test gives |x − 2|·n/(3(n + 1)) → |x − 2|/3, so the series converges when |x − 2| < 3 and the radius is 3. The center, 2, is not the radius.", psSeries),
  w("ps-interval", U10, "What is the interval of convergence of S?", ["[−1, 5)", "(−1, 5)", "(−1, 5]", "[−1, 5]"],
    "The radius is 3, so the open interval is (−1, 5). At x = 5 the series is Σ 1/n, which diverges, and at x = −1 it is Σ (−1)^n/n, which converges by the alternating series test, so the interval is [−1, 5).", psSeries),
  w("ps-derivative", U10, "Which of the following is a closed form for S′(x) for x in the interval of convergence?", ["1/(5 − x)", "1/(x − 5)", "3/(5 − x)", "1/(1 − x)"],
    "Differentiating term by term gives Σ (x − 2)^(n−1)/3^n, a geometric series with first term 1/3 and ratio (x − 2)/3, so its sum is (1/3)/(1 − (x − 2)/3) = 1/(5 − x).", psSeries),

  /* ---- Unit 9: parametric, polar, vector ---- */
  w("par-horizontal-t", U9, "A curve is defined by x(t) = t³ − 3t and y(t) = t². At which value of t does the curve have a horizontal tangent line?", ["t = 0", "t = 1", "t = −1", "t = 0 and t = 1"],
    "A horizontal tangent needs dy/dt = 2t = 0 with dx/dt ≠ 0. That gives t = 0, where dx/dt = −3. At t = ±1 we have dx/dt = 0, so the tangent there is not horizontal."),
  w("par-vertical-t", U9, "A curve is defined by x(t) = t² − 4t and y(t) = t³ − 3t. At which value of t does the curve have a vertical tangent line?", ["t = 2", "t = 1", "t = 0", "t = 4"],
    "A vertical tangent needs dx/dt = 2t − 4 = 0 with dy/dt ≠ 0. That gives t = 2, where dy/dt = 3(4) − 3 = 9. The values t = 1 and t = −1 make dy/dt zero instead."),
  w("par-arc-setup", U9, "Which of the following gives the length of the curve x = t², y = t³ for 0 ≤ t ≤ 1?", ["∫ from 0 to 1 of √(4t² + 9t⁴) dt", "∫ from 0 to 1 of √(2t + 3t²) dt", "∫ from 0 to 1 of (2t + 3t²) dt", "∫ from 0 to 1 of √(t² + t³) dt"],
    "The length is ∫ √((dx/dt)² + (dy/dt)²) dt with dx/dt = 2t and dy/dt = 3t², giving √(4t² + 9t⁴). Using the derivatives without squaring, or the functions themselves, does not measure arc length."),
  w("par-speed-def", U9, "A particle moves along a curve with position (x(t), y(t)). Which expression gives the speed of the particle at time t?", ["√((dx/dt)² + (dy/dt)²)", "dy/dx", "dx/dt + dy/dt", "√(x(t)² + y(t)²)"],
    "Speed is the magnitude of the velocity vector, √((dx/dt)² + (dy/dt)²). The slope dy/dx describes direction, and the distance from the origin uses position, not velocity."),
  w("vec-position-integrate", U9, "A particle moves in the plane with velocity v(t) = ⟨2t, 3⟩ and position (1, 2) at time t = 0. What is its position at t = 2?", ["(5, 8)", "(4, 6)", "(5, 6)", "(4, 8)"],
    "Integrating gives x(t) = t² + 1 and y(t) = 3t + 2, so the position at t = 2 is (5, 8). Omitting the initial position, in one or both coordinates, gives the other points."),
  w("vec-circle-perp", U9, "A particle moves so that its position at time t is r(t) = ⟨cos t, sin t⟩. Which of the following is true?", ["The acceleration is perpendicular to the velocity at every time.", "The acceleration is parallel to the velocity at every time.", "The speed of the particle is increasing.", "The acceleration of the particle is zero."],
    "Here v = ⟨−sin t, cos t⟩ and a = ⟨−cos t, −sin t⟩, whose dot product is 0, and the speed is constantly 1. The acceleration points toward the center and is never zero."),
  w("vec-speed-dot", U9, "A particle has velocity v(t) = ⟨t² − 1, t⟩ and acceleration a(t) = ⟨2t, 1⟩. At t = 1, is the speed of the particle increasing or decreasing?", ["Increasing, because v · a > 0.", "Decreasing, because v · a < 0.", "Increasing, because the acceleration is positive.", "Neither, because the velocity has a zero component."],
    "At t = 1, v = ⟨0, 1⟩ and a = ⟨2, 1⟩, so v · a = 1 > 0, which means the speed is increasing. A zero component of velocity does not make the speed constant."),
  w("polar-area-setup", U9, "Which of the following gives the area of the region enclosed by the polar curve r = 2 + 2cos θ?", ["(1/2)∫ from 0 to 2π of (2 + 2cos θ)² dθ", "∫ from 0 to 2π of (2 + 2cos θ)² dθ", "(1/2)∫ from 0 to π of (2 + 2cos θ)² dθ", "(1/2)∫ from 0 to 2π of (2 + 2cos θ) dθ"],
    "The area enclosed by a polar curve is (1/2)∫ r² dθ over one full trace, which for this cardioid is 0 to 2π. Omitting the factor 1/2, using half of the trace, or not squaring r gives the others."),
  w("polar-between-setup", U9, "The polar curves r = 3cos θ and r = 1 + cos θ intersect at θ = ±π/3. Which of the following gives the area of the region inside r = 3cos θ and outside r = 1 + cos θ?", ["(1/2)∫ from −π/3 to π/3 of (9cos²θ − (1 + cos θ)²) dθ", "(1/2)∫ from −π/3 to π/3 of (3cos θ − (1 + cos θ))² dθ", "(1/2)∫ from −π/3 to π/3 of ((1 + cos θ)² − 9cos²θ) dθ", "(1/2)∫ from 0 to π/3 of (9cos²θ − (1 + cos θ)²) dθ"],
    "On −π/3 < θ < π/3 the circle is farther from the origin, so the area is (1/2)∫ (outer² − inner²) dθ. Squaring the difference of the radii is not the difference of the squares, and swapping them or using half the interval changes the region."),
  w("polar-circle", U9, "Which of the following describes the graph of the polar curve r = 4 sin θ?", ["A circle of radius 2 centered at (0, 2)", "A circle of radius 4 centered at (0, 4)", "A circle of radius 2 centered at (2, 0)", "A horizontal line"],
    "Multiplying by r gives r² = 4r sin θ, so x² + y² = 4y, which is x² + (y − 2)² = 4, a circle of radius 2 centered at (0, 2). The sine form puts the center on the y-axis."),
  w("polar-petals", U9, "How many petals does the graph of the polar curve r = 2cos(3θ) have?", ["3", "6", "2", "9"],
    "A rose r = a cos(nθ) has n petals when n is odd and 2n petals when n is even. Here n = 3 is odd, so there are 3 petals."),
  w("polar-r-prime", U9, "For the polar curve r = 4 + 2sin θ, what does dr/dθ = 2cos θ tell us at θ = π?", ["The distance from the origin is decreasing as θ increases through π.", "The curve has a horizontal tangent line at θ = π.", "The curve passes through the origin at θ = π.", "The distance from the origin is increasing as θ increases through π."],
    "At θ = π, dr/dθ = 2cos π = −2 < 0, so the point moves closer to the origin as θ increases. A negative dr/dθ is not itself a slope of the tangent line."),
  w("par-d2", U9, "A curve is defined by x(t) = t³ and y(t) = t² for t > 0. What is d²y/dx² at t = 1?", ["−2/9", "2/9", "−2/3", "2/3"],
    "Here dy/dx = 2t/(3t²) = 2/(3t), whose derivative with respect to t is −2/(3t²). Dividing by dx/dt = 3t² gives −2/(9t⁴), which is −2/9 at t = 1."),
  w("vec-limit", U9, "What is lim (t → 0) of the vector ⟨(sin t)/t, (1 − cos t)/t⟩?", ["⟨1, 0⟩", "⟨1, 1⟩", "⟨0, 0⟩", "⟨1, 1/2⟩"],
    "The first component approaches 1 and the second, (1 − cos t)/t ≈ t/2, approaches 0. The limit of a vector function is taken one component at a time."),
  w("tbl-speed", U9, "What is the speed of the particle at t = 2 seconds?", ["10 m/s", "14 m/s", "8 m/s", "√14 m/s"],
    "At t = 2 the velocity components are 6 and 8, so the speed is √(36 + 64) = 10. Adding the components, or using only one, gives a different number.", velTable),
  w("tbl-slope", U9, "What is the value of dy/dx at t = 1?", ["−1/2", "−2", "2", "1/2"],
    "The slope is (dy/dt)/(dx/dt) = −2/4 = −1/2. Inverting the quotient, or dropping the sign, gives the other values.", velTable),
  w("tbl-horizontal", U9, "At t = 3, which of the following is true about the tangent line to the path of the particle?", ["It is horizontal.", "It is vertical.", "Its slope is undefined.", "Its slope is 1."],
    "At t = 3 the particle has dy/dt = 0 and dx/dt = 6 ≠ 0, so dy/dx = 0 and the tangent line is horizontal. A vertical tangent would need dx/dt = 0 with dy/dt ≠ 0.", velTable),

  /* ---- Unit 7: differential equations ---- */
  w("logistic-rate-position", U7, "A population P satisfies dP/dt = 0.2P(1 − P/500). Which of the following is true when P = 100?", ["P is increasing and its graph is concave up.", "P is increasing and its graph is concave down.", "P is decreasing and its graph is concave up.", "P is at an equilibrium."],
    "Since 0 < P < 250, dP/dt > 0, and the growth rate is itself increasing until P reaches 250, so the graph is concave up. Concavity changes only at P = 250, and P = 100 is not an equilibrium."),
  w("logistic-capacity", U7, "A population satisfies dP/dt = 3P − 0.01P². What is the carrying capacity of the population?", ["300", "3", "100", "0.01"],
    "The right side factors as 0.01P(300 − P), so the nonzero equilibrium is P = 300. The coefficient 3 is the initial growth constant."),
  w("logistic-inflection", U7, "A population P satisfies a logistic differential equation with carrying capacity K. At which value of P does the graph of P have a point of inflection?", ["K/2", "K", "K/4", "0"],
    "The growth rate is greatest at P = K/2, so P′ stops increasing and starts decreasing there, which is an inflection point. At P = K the solution levels off."),
  w("stable-equilibrium", U7, "For the differential equation dy/dx = y(2 − y), which of the following is true?", ["y = 2 is a stable equilibrium and y = 0 is unstable.", "y = 0 is a stable equilibrium and y = 2 is unstable.", "Both y = 0 and y = 2 are stable equilibria.", "Both y = 0 and y = 2 are unstable equilibria."],
    "For 0 < y < 2 the slope is positive and for y > 2 it is negative, so solutions are drawn toward y = 2. Just below 0 the slope is negative, so solutions move away from y = 0."),
  w("euler-concavity", U7, "Euler's method is used to approximate f(b), where f is the solution of a differential equation. If the graph of f is concave down on the interval, how does the approximation compare with f(b)?", ["It is greater than f(b).", "It is less than f(b).", "It equals f(b).", "It cannot be compared with f(b)."],
    "Each Euler step follows a tangent line, and tangent lines lie above a concave-down graph, so the approximation overestimates. The error accumulates because each step starts from an already high value."),
  w("sep-2y-over-x", U7, "What is the general solution of dy/dx = 2y/x for x > 0?", ["y = Cx²", "y = x² + C", "y = Ce^(2x)", "y = 2 ln x + C"],
    "Separating gives dy/y = 2 dx/x, so ln|y| = 2 ln x + C₁ and y = Cx². Adding a constant to x² would not satisfy the equation."),
  w("sep-exp-y2", U7, "The function f satisfies dy/dx = e^(−x)y² with f(0) = 1. What is f(x)?", ["e^x", "e^(−x)", "1 − e^(−x)", "1/(1 + e^(−x))"],
    "Separating gives dy/y² = e^(−x) dx, so −1/y = −e^(−x) + C, and f(0) = 1 gives C = 0. Therefore y = e^x. Checking, y′ = e^x = e^(−x)(e^x)²."),
  w("half-life", U7, "A quantity Q satisfies dQ/dt = −0.3Q, where t is in years. How long does it take for half of the quantity to remain?", ["(ln 2)/0.3 years", "0.3 ln 2 years", "ln 2 years", "(ln 0.5)/0.3 years"],
    "The solution is Q = Q₀e^(−0.3t), and Q = Q₀/2 when e^(−0.3t) = 1/2, so t = (ln 2)/0.3. The expression with ln 0.5 would be negative."),
  w("euler-value", U7, "What is the value of the missing entry in the table, the Euler approximation of f(1.5)?", ["4.25", "3.25", "3.5", "5"],
    "At x = 1 the slope is 1 + 2.5 = 3.5, so the next value is 2.5 + 0.5(3.5) = 4.25. The other numbers come from using the previous point's slope or the step size incorrectly.", eulerTable),
  w("euler-under", U7, "How does the Euler approximation for f(1.5) compare with the actual value f(1.5)?", ["It is less, because the solution is concave up for x ≥ 0.", "It is greater, because the solution is concave up for x ≥ 0.", "It is less, because dy/dx is decreasing.", "It is equal, because the step size is small."],
    "Differentiating gives y″ = 1 + y′ = 1 + x + y, which is positive here, so tangent lines lie below the graph and each step underestimates. The step size does not remove this bias.", eulerTable),
  w("euler-first-step", U7, "What does Euler's method with step size 0.5 give for f(1) in this table?", ["2.5", "2", "3", "2.25"],
    "From (0.5, 1.5) the slope is 0.5 + 1.5 = 2, so f(1) ≈ 1.5 + 0.5(2) = 2.5. This is the table entry for x = 1.", eulerTable),

  /* ---- Units 6 and 8: techniques ---- */
  w("ibp-choice", U6, "To evaluate ∫ x ln x dx by integration by parts, which choice of u and dv is best?", ["u = ln x and dv = x dx", "u = x and dv = ln x dx", "u = x ln x and dv = dx", "u = 1/x and dv = x² dx"],
    "Choosing u = ln x makes du = dx/x simpler and dv = x dx easy to integrate, while ln x has no elementary antiderivative to use as dv. The other choices lead to harder integrals."),
  w("pf-repeated", U6, "Which of the following is the form of the partial fraction decomposition of (3x + 5)/((x − 1)(x + 2)²)?", ["A/(x − 1) + B/(x + 2) + C/(x + 2)²", "A/(x − 1) + B/(x + 2)²", "A/(x − 1) + (Bx + C)/(x + 2)²", "A/(x − 1) + B/(x + 2) + C/(x + 2)³"],
    "A repeated linear factor (x + 2)² needs one term for each power up to 2, with constant numerators. A linear numerator would be needed only for an irreducible quadratic factor."),
  w("improper-p", U6, "For which values of p does ∫ from 1 to ∞ of 1/x^p dx converge?", ["p > 1", "p ≥ 1", "p < 1", "p > 0"],
    "For p ≠ 1 the integral is lim (b^(1−p) − 1)/(1 − p), which is finite only when 1 − p < 0. For p = 1 the integral is lim ln b, which diverges."),
  w("comparison-integral", U6, "Which of the following is true about ∫ from 1 to ∞ of 1/(x² + x) dx?", ["It converges, because 0 < 1/(x² + x) < 1/x² for x ≥ 1.", "It diverges, because 1/(x² + x) approaches 0.", "It diverges, because 1/(x² + x) > 1/x for x ≥ 1.", "It converges, because the integrand is decreasing."],
    "On [1, ∞) we have 0 < 1/(x² + x) < 1/x², and ∫ 1/x² converges, so the integral converges by comparison. A decreasing integrand is not enough, since 1/x is decreasing yet diverges."),
  w("arc-formula", U8, "Which of the following gives the length of the graph of y = f(x) from x = a to x = b, where f′ is continuous?", ["∫ from a to b of √(1 + (f′(x))²) dx", "∫ from a to b of (1 + f′(x)) dx", "∫ from a to b of √(1 + f′(x)) dx", "∫ from a to b of (f′(x))² dx"],
    "Small pieces of the curve have length √(dx² + dy²) = √(1 + (dy/dx)²) dx, and summing them gives the integral with the square root of 1 plus the squared derivative. The other expressions drop the square or the root."),
  w("ibp-twice", U6, "Which of the following describes a method for evaluating ∫ x² sin x dx?", ["Integrate by parts twice, using u = x² and then u = x.", "Integrate by parts once, using u = sin x.", "Use the substitution u = x².", "Use partial fractions."],
    "Each integration by parts with u = x² lowers the power of x by one, so two applications leave an integral of sin x or cos x. Substituting u = x² leaves a leftover factor of x."),
  w("improper-unbounded", U6, "Which of the following is true about ∫ from 0 to 2 of 1/(x − 1)² dx?", ["It diverges, because the integrand is unbounded at x = 1 and the pieces on each side diverge.", "It converges to −2, by the Fundamental Theorem of Calculus.", "It converges to 2, because the integrand is positive.", "It converges to 0 by symmetry about x = 1."],
    "The integrand is not defined at x = 1, so the integral is improper there, and ∫ from 0 to 1 of 1/(x − 1)² diverges. Applying the antiderivative −1/(x − 1) across the discontinuity wrongly gives −2, a negative value for a positive integrand."),
  w("lhopital-ln", U6, "What is lim (x → ∞) of (ln x)/x?", ["0", "1", "∞", "1/e"],
    "Both numerator and denominator approach infinity, and L′Hôpital's Rule gives lim (1/x)/1 = 0. The logarithm grows more slowly than any positive power of x."),
  w("x-ln-x", U6, "What is lim (x → 0⁺) of x ln x?", ["0", "−∞", "−1", "1"],
    "Writing x ln x = (ln x)/(1/x), which has the form −∞/∞, L′Hôpital's Rule gives lim (1/x)/(−1/x²) = lim (−x) = 0. The power x overpowers the logarithm."),
  w("improper-ln-x2", U6, "What is the value of ∫ from 1 to ∞ of (ln x)/x² dx?", ["1", "0", "e", "The integral diverges."],
    "Integration by parts gives the antiderivative −(ln x + 1)/x, which tends to 0 as x → ∞ and equals −1 at x = 1, so the integral is 0 − (−1) = 1. The factor 1/x² makes the integral converge."),
  w("pf-log-form", U6, "Which of the following is an antiderivative of 1/(x² − 1) for x > 1?", ["(1/2) ln((x − 1)/(x + 1))", "ln(x² − 1)", "(1/2) ln(x² − 1)", "(1/2) ln((x + 1)/(x − 1))"],
    "Since 1/(x² − 1) = (1/2)[1/(x − 1) − 1/(x + 1)], integrating gives (1/2)[ln(x − 1) − ln(x + 1)] = (1/2) ln((x − 1)/(x + 1)). Reversing the quotient reverses the sign."),

  /* ---- Units 1 to 8: core skills ---- */
  w("ivt", U1, "The function f is continuous on [1, 5] with f(1) = −2 and f(5) = 6. Which of the following must be true?", ["f(c) = 0 for some c in (1, 5).", "f′(c) = 0 for some c in (1, 5).", "f(c) = 8 for some c in (1, 5).", "f has an absolute maximum at x = 5."],
    "The Intermediate Value Theorem guarantees every value between −2 and 6 is attained, including 0. Nothing is said about derivatives, about the value 8, or about where the maximum occurs."),
  w("mvt", U5, "The function f is differentiable on [2, 6] with f(2) = 3 and f(6) = 11. Which of the following must be true?", ["f′(c) = 2 for some c in (2, 6).", "f(c) = 2 for some c in (2, 6).", "f′(c) = 8 for some c in (2, 6).", "f′(c) = 0 for some c in (2, 6)."],
    "By the Mean Value Theorem there is a c with f′(c) = (11 − 3)/(6 − 2) = 2. The number 8 is the change in f, not the average rate."),
  w("derivative-definition", U2, "Which of the following is equal to lim (h → 0) of (f(3 + h) − f(3))/h, assuming the limit exists?", ["f′(3)", "f(3)", "f″(3)", "(f(3 + h) − f(3))"],
    "This limit of difference quotients is the definition of the derivative of f at x = 3. It measures the instantaneous rate of change, not the value of the function."),
  w("riemann-decreasing", U6, "Let f be a positive, decreasing function on [a, b]. Which of the following is true about a left Riemann sum L and a right Riemann sum R with the same number of subintervals, and the integral I?", ["R < I < L", "L < I < R", "I < R < L", "R < L < I"],
    "On a decreasing function each left rectangle reaches the left height, which is the largest on its subinterval, so L overestimates, and R underestimates. Hence R < I < L."),
  w("ftc-local-max", U6, "Let g(x) = ∫ from 0 to x of f(t) dt, where f is continuous. Which of the following guarantees that g has a relative maximum at x = c?", ["f(c) = 0 and f changes from positive to negative at c.", "f(c) = 0 and f is increasing at c.", "f(c) > 0 and f is decreasing at c.", "f′(c) = 0 and f′ changes from positive to negative at c."],
    "Since g′ = f, g has a relative maximum where its derivative f changes from positive to negative. The conditions on f′ describe a maximum of f, not of g."),
  w("second-derivative-test", U5, "The function f is twice differentiable with f′(c) = 0 and f″(c) < 0. Which of the following is true?", ["f has a relative maximum at x = c.", "f has a relative minimum at x = c.", "f has a point of inflection at x = c.", "f is not continuous at x = c."],
    "A zero derivative with negative second derivative means the graph is concave down at a horizontal tangent, so there is a relative maximum. A minimum would need f″(c) > 0."),
  w("abs-value-diff", U2, "Let f(x) = |x − 2|. Which of the following is true about f at x = 2?", ["f is continuous but not differentiable.", "f is differentiable but not continuous.", "f is both continuous and differentiable.", "f is neither continuous nor differentiable."],
    "The graph is a continuous V with a corner at x = 2, where the left and right slopes are −1 and 1. A corner prevents differentiability but not continuity."),
  w("extreme-value", U5, "Which of the following is a sufficient condition for a function f to have an absolute maximum on an interval?", ["f is continuous on a closed interval.", "f is differentiable on an open interval.", "f is increasing on its domain.", "f has a critical point in the interval."],
    "The Extreme Value Theorem guarantees both an absolute maximum and minimum for a continuous function on a closed, bounded interval. Differentiability on an open interval does not prevent the function from growing without bound."),
  w("squeeze-sin", U1, "What is lim (x → 0) of x² sin(1/x)?", ["0", "1", "The limit does not exist.", "∞"],
    "Since −1 ≤ sin(1/x) ≤ 1, we have −x² ≤ x² sin(1/x) ≤ x², and both bounds approach 0, so the Squeeze Theorem gives 0. The oscillation of the sine is damped by x²."),
  w("accumulation-meaning", U6, "Water flows into a tank at a rate R(t) gallons per hour, where t is measured in hours. What does ∫ from 0 to 6 of R(t) dt represent?", ["The amount of water that flows into the tank during the first 6 hours", "The rate at which water enters at t = 6", "The amount of water in the tank at t = 6", "The average rate of flow during the first 6 hours"],
    "The integral of a rate over an interval gives the total change in the accumulated quantity, here gallons entering. It is not the amount in the tank unless the starting amount is zero, and an average rate would divide by 6."),
  w("slope-field-zero", U7, "A slope field is drawn for dy/dx = x − y. What is the slope of the segment at the point (1, 1)?", ["0", "1", "2", "−1"],
    "At (1, 1), dy/dx = 1 − 1 = 0, so the segment is horizontal. The slope depends on the difference, not the sum, of the coordinates."),
  w("speed-decreasing", U4, "A particle moves along a line with velocity v(t) and acceleration a(t). At time t = 3, v(3) = 4 and a(3) = −2. Which of the following is true?", ["The speed of the particle is decreasing.", "The speed of the particle is increasing.", "The particle is moving to the left.", "The particle is at rest."],
    "Velocity and acceleration have opposite signs, so the speed is decreasing even though the particle still moves right at velocity 4."),
  w("abs-max-cubic", U5, "What is the absolute maximum value of f(x) = x³ − 3x on the closed interval [−2, 2]?", ["2", "0", "−2", "4"],
    "The critical points are x = ±1 with f(−1) = 2 and f(1) = −2, and the endpoints give f(−2) = −2 and f(2) = 2. The largest value is 2."),
  w("antiderivative-chain", U6, "Which of the following is an antiderivative of 2x e^(x²)?", ["e^(x²)", "x² e^(x²)", "2e^(x²)", "e^(x²)/(2x)"],
    "With u = x², du = 2x dx, so the integral of 2x e^(x²) dx equals ∫ e^u du = e^(x²) + C. Differentiating e^(x²) by the chain rule gives 2x e^(x²) as a check."),
  w("integral-additivity", U6, "If ∫ from 1 to 3 of f(x) dx = 5 and ∫ from 1 to 5 of f(x) dx = 2, what is ∫ from 3 to 5 of f(x) dx?", ["−3", "3", "7", "−7"],
    "The integrals add over adjacent intervals, so ∫ from 3 to 5 = ∫ from 1 to 5 − ∫ from 1 to 3 = 2 − 5 = −3. Reversing the subtraction gives 3."),
  w("area-between-setup", U8, "Which of the following gives the area of the region enclosed by the graphs of y = x and y = x²?", ["∫ from 0 to 1 of (x − x²) dx", "∫ from 0 to 1 of (x² − x) dx", "∫ from 0 to 1 of x² dx − ∫ from 0 to 1 of x dx", "∫ from 0 to 2 of (x − x²) dx"],
    "The graphs meet at x = 0 and x = 1, and the line y = x is above the parabola in between. The area is the integral of top minus bottom. Reversing the order would give a negative value."),
  w("disk-setup", U8, "Which of the following gives the volume of the solid generated when the region under y = √x from x = 0 to x = 4 is rotated about the x-axis?", ["π ∫ from 0 to 4 of x dx", "π ∫ from 0 to 4 of √x dx", "π ∫ from 0 to 4 of x² dx", "2π ∫ from 0 to 4 of x√x dx"],
    "Disks of radius √x have area π(√x)² = πx, so the volume is π∫ x dx. Forgetting to square the radius, or using shells for this axis, gives the other expressions."),
  w("ftc-chain", U6, "Let F(x) = ∫ from 1 to x of e^(t²) dt. What is F′(x)?", ["e^(x²)", "2x e^(x²)", "e^(x²) − e", "e^(x²)/(2x)"],
    "By the first Fundamental Theorem of Calculus, the derivative of ∫ from 1 to x of g(t) dt is g(x), so F′(x) = e^(x²). No chain rule factor appears because the upper limit is x."),
  w("limit-poly-quot", U1, "What is lim (x → 2) of (x³ − 8)/(x − 2)?", ["12", "0", "8", "The limit does not exist."],
    "Factoring gives (x − 2)(x² + 2x + 4)/(x − 2) = x² + 2x + 4, which approaches 12. The 0/0 form is not a sign that the limit fails."),
  w("tangent-line-linear", U4, "The function f is differentiable with f(3) = 5 and f′(3) = −2. Using the tangent line at x = 3, what is the approximation for f(3.1)?", ["4.8", "5.2", "−0.2", "4.2"],
    "The tangent line is y = 5 − 2(x − 3), so at x = 3.1 it gives 5 − 0.2 = 4.8. A positive change would come from using the wrong sign for the slope."),
];

export const CALCULUS_BC_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: written,
  mcqTemplates: [...templates, ...templates2],
};
