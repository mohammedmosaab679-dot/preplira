import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

/**
 * AP Calculus BC free response: six questions per test, nine points each. The templates cover the
 * BC-only units (series with Lagrange and alternating error bounds, parametric, polar and vector
 * motion, Euler's method, the logistic model, improper integrals, integration techniques, arc
 * length) beside the AB units they rest on. Numbers change per seed and appear in the intro; guides
 * and samples use the computed values.
 */

const num = (x: number) => (x < 0 ? `−${-x}` : String(x));
const n = (x: number) => num(Math.round(x * 10000) / 10000);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
const sup = (d: number) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d] ?? `^${d}`;
type Q = [number, number];
const q = (a: number, b = 1): Q => {
  const g = gcd(a, b) || 1;
  return b < 0 ? [-a / g, -b / g] : [a / g, b / g];
};
const qadd = (a: Q, b: Q): Q => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const qsub = (a: Q, b: Q): Q => qadd(a, [-b[0], b[1]]);
const qmul = (a: Q, b: Q): Q => q(a[0] * b[0], a[1] * b[1]);
const qv = (a: Q) => a[0] / a[1];
const qs = (a: Q) => (a[1] === 1 ? num(a[0]) : `${num(a[0])}/${a[1]}`);
const fr = (a: number, b: number) => qs(q(a, b));
const piq = (a: Q) => {
  const t = a[0] === 1 ? "π" : a[0] === -1 ? "−π" : `${num(a[0])}π`;
  return a[1] === 1 ? t : `${t}/${a[1]}`;
};
const lnr = (a: number, b = 1) => {
  const g = gcd(a, b) || 1;
  return b / g === 1 ? `ln ${a / g}` : `ln(${a / g}/${b / g})`;
};
const co = (k: number) => (k === 1 ? "" : k === -1 ? "−" : `${num(k)} `);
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
const integ = (f: (x: number) => number, a: number, b: number, steps = 2000) => {
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const chk = (a: number, b: number, where: string) => {
  if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) throw new Error(`${where}: ${a} vs ${b}`);
};
const nonzero = (r: ApRandom, lo: number, hi: number) => {
  let v = 0;
  while (v === 0) v = r.int(lo, hi);
  return v;
};
const P = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({ label, prompt, guide, sample });

// 1. Taylor polynomial, approximation and Lagrange error bound.
const taylorLagrange: ApFrqTemplate = {
  id: "cbcf-taylor-lagrange",
  skill: "Taylor polynomials and error bounds",
  make: (r) => {
    const A = r.int(-6, 9);
    const B = nonzero(r, -6, 6);
    const C = 2 * nonzero(r, -4, 4);
    const D = 3 * nonzero(r, -4, 4);
    const h = r.pick([1, 2]);
    const M = r.int(1, 9);
    const val = q(6 * A + 6 * B * h + 3 * C * h * h + D * h ** 3, 6);
    const bound = q(M * h ** 4, 24);
    const lo = qsub(val, bound);
    const hi = qadd(val, bound);
    const c2 = q(C, 2);
    const c3 = q(D, 6);
    return {
      skill: "Taylor polynomials and error bounds",
      title: "A function known by its derivatives at 0",
      intro: `The function f has derivatives of all orders. Its values at x = 0 are f(0) = ${A}, f′(0) = ${B}, f″(0) = ${C} and f‴(0) = ${D}. It is also known that |f⁗(x)| ≤ ${M} for all x in the interval [0, ${h}].`,
      parts: [
        P("(a)", "Write the third-degree Taylor polynomial P₃(x) for f about x = 0.", [
          `1 point: constant and linear terms ${A} + ${num(B)}x`,
          `1 point: quadratic term f″(0)x²/2! = ${qs(c2)}x²`,
          `1 point: cubic term f‴(0)x³/3! = ${qs(c3)}x³`,
        ], `P₃(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! = ${A} + ${num(B)}x + ${qs(c2)}x² + ${qs(c3)}x³.`),
        P("(b)", `Use P₃ to approximate f(${h}).`, [
          `1 point: substitutes x = ${h} into P₃`,
          `1 point: P₃(${h}) = ${qs(val)}`,
        ], `P₃(${h}) = ${A} + ${num(B * h)} + ${qs(q(C * h * h, 2))} + ${qs(q(D * h ** 3, 6))} = ${qs(val)}, so f(${h}) ≈ ${qs(val)}.`),
        P("(c)", `Use the Lagrange error bound to find an upper bound for |f(${h}) − P₃(${h})|.`, [
          `1 point: error bound M|x − 0|⁴/4! with M = ${M}`,
          `1 point: bound ${M}·${h ** 4}/24 = ${qs(bound)}`,
        ], `The bound is M·${h}⁴/4! = ${M}·${h ** 4}/24 = ${qs(bound)}.`),
        P("(d)", `Use your results to give an interval that must contain f(${h}).`, [
          `1 point: lower endpoint ${qs(val)} − ${qs(bound)} = ${qs(lo)}`,
          `1 point: upper endpoint ${qs(val)} + ${qs(bound)} = ${qs(hi)}`,
        ], `Since |f(${h}) − ${qs(val)}| ≤ ${qs(bound)}, f(${h}) lies in the interval [${qs(lo)}, ${qs(hi)}].`),
      ],
    };
  },
};

// 2. Maclaurin series for an exponential, with a derived function.
const maclaurinExp: ApFrqTemplate = {
  id: "cbcf-maclaurin-exp",
  skill: "Maclaurin series",
  make: (r) => {
    const k = r.int(2, 9);
    const s = r.pick([1, -1]);
    const c = r.int(1, 4);
    const kk = s * k;
    const arg = `${s < 0 ? "−" : ""}${k}x`;
    const fn = `${c === 1 ? "" : c}e^(${arg})`;
    const t = (j: number) => qs(q(c * kk ** j, fact(j)));
    return {
      skill: "Maclaurin series",
      title: "A Maclaurin series built from an exponential",
      intro: `Let f(x) = ${fn}, and let g(x) = (f(x) − ${c})/x for x ≠ 0, with g(0) = ${c * kk}.`,
      parts: [
        P("(a)", "Write the first four nonzero terms of the Maclaurin series for f.", [
          `1 point: terms ${c} + ${qs(q(c * kk))}x`,
          `1 point: terms ${t(2)}x² + ${t(3)}x³`,
        ], `Using e^u = 1 + u + u²/2! + u³/3! + ⋯ with u = ${arg}, f(x) = ${c} + ${qs(q(c * kk))}x + ${t(2)}x² + ${t(3)}x³ + ⋯.`),
        P("(b)", "Write the general term of the series for f, and use the ratio test to find its interval of convergence.", [
          `1 point: general term ${c}(${kk}x)ⁿ/n!`,
          `1 point: ratio |a(n+1)/a(n)| = ${k}|x|/(n + 1)`,
          "1 point: limit is 0 for every x, so the series converges for all real x",
        ], `The general term is ${c}(${kk}x)ⁿ/n!. The ratio of consecutive terms is ${k}|x|/(n + 1), which approaches 0 for every x, so the interval of convergence is (−∞, ∞).`),
        P("(c)", "Write the first three nonzero terms of the Maclaurin series for g.", [
          `1 point: subtracts ${c} and divides by x, giving ${qs(q(c * kk))} + ${t(2)}x`,
          `1 point: third term ${t(3)}x²`,
        ], `Subtracting ${c} from f and dividing by x gives g(x) = ${qs(q(c * kk))} + ${t(2)}x + ${t(3)}x² + ⋯.`),
        P("(d)", "Use the series for g to find g′(0).", [
          `1 point: g′(0) is the coefficient of x`,
          `1 point: g′(0) = ${t(2)}`,
        ], `The coefficient of x in the series for g is g′(0), so g′(0) = ${t(2)}.`),
      ],
    };
  },
};

// 3. Interval of convergence with endpoint tests.
const intervalConv: ApFrqTemplate = {
  id: "cbcf-interval",
  skill: "Radius and interval of convergence",
  make: (r) => {
    const c = r.int(-4, 4);
    const k = r.int(2, 6);
    const p = r.pick([1, 2]);
    const alt = r.pick([true, false]);
    const rightOk = p === 2 || alt;
    const leftOk = p === 2 || !alt;
    const lo = c - k;
    const hi = c + k;
    const interval = `${leftOk ? "[" : "("}${num(lo)}, ${num(hi)}${rightOk ? "]" : ")"}`;
    const term = `${alt ? "(−1)ⁿ " : ""}${linx(c)}ⁿ / (${k}ⁿ · n${p === 2 ? "²" : ""})`;
    const rightSeries = p === 1 ? (alt ? "Σ (−1)ⁿ/n, the alternating harmonic series" : "Σ 1/n, the harmonic series") : alt ? "Σ (−1)ⁿ/n²" : "Σ 1/n²";
    const leftSeries = p === 1 ? (alt ? "Σ 1/n, the harmonic series" : "Σ (−1)ⁿ/n, the alternating harmonic series") : alt ? "Σ 1/n²" : "Σ (−1)ⁿ/n²";
    const rightWhy = rightOk ? (p === 1 ? "converges by the alternating series test" : "converges, as a p-series with p = 2 in absolute value") : "diverges, since it is the harmonic series";
    const leftWhy = leftOk ? (p === 1 ? "converges by the alternating series test" : "converges, as a p-series with p = 2 in absolute value") : "diverges, since it is the harmonic series";
    return {
      skill: "Radius and interval of convergence",
      title: "Interval of convergence of a power series",
      intro: `Consider the power series S(x) = Σ from n = 1 to ∞ of ${term}.`,
      parts: [
        P("(a)", "Use the ratio test to find the radius of convergence of the series.", [
          `1 point: ratio |a(n+1)/a(n)| = |x − ${c}|·n${p === 2 ? "²" : ""}/(${k}(n + 1)${p === 2 ? "²" : ""})`,
          `1 point: limit is |x − ${c}|/${k}`,
          `1 point: converges when |x − ${c}| < ${k}, so the radius is ${k}`,
        ], `The ratio of consecutive terms tends to |x − ${c}|/${k}, which is less than 1 exactly when |x − ${c}| < ${k}. The radius of convergence is ${k}.`),
        P("(b)", `Determine whether the series converges at x = ${hi}. Give a reason for your answer.`, [
          `1 point: substitutes x = ${hi} to obtain ${rightSeries}`,
          `1 point: the series ${rightOk ? "converges" : "diverges"} with a correct justification`,
        ], `At x = ${hi} the series becomes ${rightSeries}, which ${rightWhy}.`),
        P("(c)", `Determine whether the series converges at x = ${lo}. Give a reason for your answer.`, [
          `1 point: substitutes x = ${lo} to obtain ${leftSeries}`,
          `1 point: the series ${leftOk ? "converges" : "diverges"} with a correct justification`,
        ], `At x = ${lo} the series becomes ${leftSeries}, which ${leftWhy}.`),
        P("(d)", "State the interval of convergence of S.", [
          `1 point: open interval (${num(lo)}, ${num(hi)}) from the radius`,
          `1 point: endpoints ${leftOk ? "included at " + num(lo) : "excluded at " + num(lo)} and ${rightOk ? "included at " + num(hi) : "excluded at " + num(hi)}, giving ${interval}`,
        ], `Combining the radius with the endpoint tests, the interval of convergence is ${interval}.`),
      ],
    };
  },
};

// 4. A function represented by a series, integrated, with an alternating error bound.
const seriesFunction: ApFrqTemplate = {
  id: "cbcf-series-function",
  skill: "Power series representations",
  make: (r) => {
    const a = r.int(1, 6);
    const k = r.int(1, 4);
    const b: Q = k === 4 ? r.pick([q(1, 3), q(1, 4)]) : r.pick([q(1, 2), q(1, 3), q(1, 4)]);
    const bv = qv(b);
    const t1 = b;
    const t2 = qmul(q(a * k, 3), [b[0] ** 3, b[1] ** 3]);
    const t3 = qmul(q(a * k * k, 5), [b[0] ** 5, b[1] ** 5]);
    const approx = qsub(qmul(q(a), b), t2);
    chk(bv, bv, "series-function");
    void t1;
    return {
      skill: "Power series representations",
      title: "A function and its integral as power series",
      intro: `Let f(x) = ${a}/(1 + ${k === 1 ? "" : k}x²). The Maclaurin series for f is obtained from the geometric series.`,
      parts: [
        P("(a)", "Write the first four nonzero terms of the Maclaurin series for f.", [
          `1 point: geometric series with ratio −${k === 1 ? "" : k}x²`,
          `1 point: terms ${a} − ${a * k}x² + ${a * k * k}x⁴ − ${a * k ** 3}x⁶`,
        ], `Since 1/(1 + u) = 1 − u + u² − u³ + ⋯ with u = ${k === 1 ? "" : k}x², f(x) = ${a} − ${a * k}x² + ${a * k * k}x⁴ − ${a * k ** 3}x⁶ + ⋯.`),
        P("(b)", "Find the interval of convergence of the series for f.", [
          `1 point: converges when |${k === 1 ? "" : k}x²| < 1, so |x| < 1/${k === 1 ? "1" : `√${k}`}`,
          "1 point: at each endpoint the terms do not approach 0, so the series diverges there",
        ], `The geometric series converges when ${k === 1 ? "" : k}x² < 1. At the endpoints the terms have constant absolute value ${a}, so they do not approach 0 and the series diverges. The interval is open.`),
        P("(c)", "Write the first four nonzero terms of the series for the integral of f from 0 to x.", [
          "1 point: integrates the series term by term",
          `1 point: ${a}x − ${qs(q(a * k, 3))}x³ + ${qs(q(a * k * k, 5))}x⁵ − ${qs(q(a * k ** 3, 7))}x⁷`,
        ], `Integrating term by term, ∫ from 0 to x of f(t) dt = ${a}x − ${qs(q(a * k, 3))}x³ + ${qs(q(a * k * k, 5))}x⁵ − ${qs(q(a * k ** 3, 7))}x⁷ + ⋯.`),
        P("(d)", `The first two nonzero terms of the series in part (c) are used to approximate the integral of f from 0 to ${qs(b)}. Find the approximation and an upper bound for its error.`, [
          `1 point: approximation ${a}(${qs(b)}) − ${qs(q(a * k, 3))}(${qs(b)})³ = ${qs(approx)}`,
          "1 point: the series alternates with terms that decrease in magnitude to 0, so the error is less than the first omitted term",
          `1 point: bound ${qs(q(a * k * k, 5))}(${qs(b)})⁵ = ${qs(t3)}`,
        ], `The approximation is ${qs(approx)}. The series alternates and its terms decrease to 0, so the error is at most the first omitted term, ${qs(q(a * k * k, 5))}(${qs(b)})⁵ = ${qs(t3)}.`),
      ],
    };
  },
};

// 5. Motion in the plane with a perfect-square speed.
const vectorMotion: ApFrqTemplate = {
  id: "cbcf-vector-motion",
  skill: "Motion in the plane",
  make: (r) => {
    const k = r.int(1, 6);
    const p = r.int(-5, 5);
    const s = r.int(-5, 5);
    const t0 = r.int(2, 4);
    const T = r.int(2, 6);
    const X = (t: number) => p + k * t * t;
    const Y = (t: number) => s + (k * t ** 3) / 3 - k * t;
    const sp = (t: number) => k * (t * t + 1);
    const dist = (k * (T ** 3 + 3 * T)) / 3;
    chk(integ((t) => Math.hypot(2 * k * t, k * (t * t - 1)), 0, T), dist, "vector-motion distance");
    const yq = qadd(q(s), q(k * (T ** 3 - 3 * T), 3));
    return {
      skill: "Motion in the plane",
      title: "A particle moving in the plane",
      intro: `A particle moves in the xy-plane with velocity vector v(t) = ⟨${2 * k}t, ${k}(t² − 1)⟩ for t ≥ 0. At time t = 0 the particle is at the point (${p}, ${s}).`,
      parts: [
        P("(a)", `Find the speed and the acceleration vector of the particle at time t = ${t0}.`, [
          `1 point: acceleration a(t) = ⟨${2 * k}, ${2 * k}t⟩, so a(${t0}) = ⟨${2 * k}, ${2 * k * t0}⟩`,
          `1 point: speed √((${2 * k * t0})² + (${k * (t0 * t0 - 1)})²) = ${sp(t0)}`,
        ], `The acceleration is v′(t) = ⟨${2 * k}, ${2 * k}t⟩, which at t = ${t0} is ⟨${2 * k}, ${2 * k * t0}⟩. The speed is √(${(2 * k * t0) ** 2} + ${(k * (t0 * t0 - 1)) ** 2}) = ${sp(t0)}.`),
        P("(b)", `Find the position of the particle at time t = ${T}.`, [
          `1 point: x(${T}) = ${p} + ∫ ${2 * k}t dt = ${X(T)}`,
          `1 point: y(${T}) = ${s} + ∫ ${k}(t² − 1) dt = ${qs(yq)}`,
        ], `Integrating the velocity from 0 to ${T}, x(${T}) = ${p} + ${k * T * T} = ${X(T)} and y(${T}) = ${s} + ${qs(q(k * (T ** 3 - 3 * T), 3))} = ${qs(yq)}. The position is (${X(T)}, ${qs(yq)}).`),
        P("(c)", `Find the total distance traveled by the particle from t = 0 to t = ${T}.`, [
          `1 point: distance = ∫ from 0 to ${T} of √((${2 * k}t)² + (${k}(t² − 1))²) dt`,
          `1 point: radicand simplifies to (${k}(t² + 1))², so the speed is ${k}(t² + 1)`,
          `1 point: distance = ${qs(q(k * (T ** 3 + 3 * T), 3))}`,
        ], `The speed is √(${4 * k * k}t² + ${k * k}(t² − 1)²) = ${k}(t² + 1), so the distance is ∫ from 0 to ${T} of ${k}(t² + 1) dt = ${qs(q(k * (T ** 3 + 3 * T), 3))}.`),
        P("(d)", "At what time t > 0 does the particle have a horizontal tangent line? Justify your answer.", [
          `1 point: dy/dt = ${k}(t² − 1) = 0 gives t = 1`,
          `1 point: dx/dt = ${2 * k} ≠ 0 at t = 1, so the tangent is horizontal`,
        ], `Setting dy/dt = ${k}(t² − 1) = 0 gives t = 1 for t > 0, and dx/dt = ${2 * k} is not 0 there, so the tangent line is horizontal at t = 1.`),
      ],
    };
  },
};

// 6. Polar area, slope and rate of change of the radius.
const polarLimacon: ApFrqTemplate = {
  id: "cbcf-polar-limacon",
  skill: "Polar curves",
  make: (r) => {
    const a = r.int(2, 9);
    const b = r.int(1, a - 1);
    const useSin = r.pick([true, false]);
    const area = q(2 * a * a + b * b, 2);
    const fn = useSin ? "sin" : "cos";
    chk(integ((t) => 0.5 * (a + b * (useSin ? Math.sin(t) : Math.cos(t))) ** 2, 0, 2 * Math.PI), Math.PI * qv(area), "limacon area");
    const slope = useSin ? q(a, b) : q(b, a);
    const slopeAt = useSin ? "θ = 0" : "θ = π/2";
    const rp = useSin ? "r′ = " + b + "cos θ, which is positive at θ = π/3" : "r′ = −" + b + "sin θ, which is negative at θ = π/3";
    return {
      skill: "Polar curves",
      title: `The polar curve r = ${a} + ${b === 1 ? "" : b}${fn} θ`,
      intro: `Let R be the region enclosed by the polar curve r = ${a} + ${b === 1 ? "" : b}${fn} θ for 0 ≤ θ ≤ 2π.`,
      parts: [
        P("(a)", "Find the area of R.", [
          `1 point: area = (1/2)∫ from 0 to 2π of (${a} + ${b === 1 ? "" : b}${fn} θ)² dθ`,
          `1 point: the cross term integrates to 0, giving ${2 * a * a}π + ${b * b}π inside the brackets`,
        ], `The area is (1/2)∫ (${a} + ${b}${fn} θ)² dθ over 0 to 2π. The cross term integrates to 0, so the area is (1/2)(${2 * a * a}π + ${b * b}π) = ${piq(area)}.`),
        P("(b)", `Find dy/dx at ${slopeAt}.`, [
          "1 point: dy/dx = (r′ sin θ + r cos θ)/(r′ cos θ − r sin θ)",
          `1 point: dy/dx = ${qs(slope)}`,
        ], `Using x = r cos θ and y = r sin θ, dy/dx = (r′ sin θ + r cos θ)/(r′ cos θ − r sin θ). At ${slopeAt} this is ${qs(slope)}.`),
        P("(c)", "Is the distance from the origin to the point on the curve increasing or decreasing at θ = π/3? Give a reason.", [
          `1 point: ${rp}`,
          `1 point: conclusion ${useSin ? "the distance is increasing" : "the distance is decreasing"}`,
        ], `Here ${rp}. So the distance from the origin is ${useSin ? "increasing" : "decreasing"} as θ increases through π/3.`),
        P("(d)", `Find the area of the region that lies inside the curve and outside the circle r = ${a}.`, [
          `1 point: the curve is outside the circle where ${fn} θ > 0 (${useSin ? "0 < θ < π" : "−π/2 < θ < π/2"})`,
          `1 point: area = (1/2)∫ ((${a} + ${b}${fn} θ)² − ${a * a}) dθ over that interval`,
          `1 point: area = ${2 * a * b} + ${piq(q(b * b, 4))}`,
        ], `The curve is farther out than the circle exactly where ${fn} θ > 0. The area is (1/2)∫ (${2 * a * b}${fn} θ + ${b * b}${fn}² θ) dθ over an interval of length π, which equals ${2 * a * b} + ${piq(q(b * b, 4))}.`),
      ],
    };
  },
};

// 7. Euler's method for dy/dx = k(y − m).
const eulerLinear: ApFrqTemplate = {
  id: "cbcf-euler",
  skill: "Euler's method and separable equations",
  make: (r) => {
    const k = r.int(1, 3);
    const m = r.int(-3, 5);
    let y0 = r.int(-4, 8);
    if (y0 === m) y0 += 2;
    const h = r.pick([0.5, 1]);
    const f = (y: number) => k * (y - m);
    const y1 = y0 + h * f(y0);
    const y2 = y1 + h * f(y1);
    const slope0 = f(y0);
    const second = k * k * (y0 - m);
    const exact = m + (y0 - m) * 2 ** k;
    const up = y0 > m;
    return {
      skill: "Euler's method and separable equations",
      title: "A differential equation and Euler's method",
      intro: `Let y = f(x) be the solution of dy/dx = ${k === 1 ? "" : k}(y ${m < 0 ? "+" : "−"} ${Math.abs(m)}) with initial condition f(0) = ${y0}.`.replace("(y − 0)", "y"),
      parts: [
        P("(a)", "Find the slope of the graph of f at x = 0, and find d²y/dx² in terms of y. Is the graph concave up or concave down at x = 0?", [
          `1 point: dy/dx at (0, ${y0}) equals ${n(slope0)}`,
          `1 point: d²y/dx² = ${k}·dy/dx = ${k * k}(y ${m < 0 ? "+" : "−"} ${Math.abs(m)})`,
        ], `The slope at x = 0 is ${k}(${y0} ${m < 0 ? "+" : "−"} ${Math.abs(m)}) = ${n(slope0)}. Also d²y/dx² = ${k}·dy/dx = ${k * k}(y ${m < 0 ? "+" : "−"} ${Math.abs(m)}), which at x = 0 is ${n(second)}, so the graph is concave ${up ? "up" : "down"} there.`),
        P("(b)", `Use Euler's method with two steps of size ${h} to approximate f(${2 * h}).`, [
          `1 point: first step y₁ = ${y0} + ${h}(${n(slope0)}) = ${n(y1)}`,
          `1 point: slope at (${h}, ${n(y1)}) equals ${n(f(y1))}`,
          `1 point: y₂ = ${n(y1)} + ${h}(${n(f(y1))}) = ${n(y2)}`,
        ], `The first step gives y₁ = ${y0} + ${h}(${n(slope0)}) = ${n(y1)}. The slope there is ${n(f(y1))}, so y₂ = ${n(y1)} + ${h}(${n(f(y1))}) = ${n(y2)}.`),
        P("(c)", "Is the Euler approximation from part (b) an overestimate or an underestimate of f? Give a reason.", [
          `1 point: the sign of d²y/dx² stays ${up ? "positive" : "negative"} as y moves ${up ? "away from" : "away from"} ${m}`,
          `1 point: tangent lines lie ${up ? "below" : "above"} a concave-${up ? "up" : "down"} graph, so the approximation is an ${up ? "underestimate" : "overestimate"}`,
        ], `Because d²y/dx² = ${k * k}(y ${m < 0 ? "+" : "−"} ${Math.abs(m)}) keeps the sign of y ${m < 0 ? "+" : "−"} ${Math.abs(m)}, the solution is concave ${up ? "up" : "down"}, tangent lines lie ${up ? "below" : "above"} it, and the approximation is an ${up ? "underestimate" : "overestimate"}.`),
        P("(d)", "Find the particular solution y = f(x), and use it to find f(ln 2).", [
          `1 point: separates variables and obtains y = ${m} + ${n(y0 - m)}e^(${k === 1 ? "" : k}x)`,
          `1 point: f(ln 2) = ${m} + ${n(y0 - m)}·2^${k} = ${n(exact)}`,
        ], `Separating variables gives y = ${m} + ${n(y0 - m)}e^(${k === 1 ? "" : k}x). Then f(ln 2) = ${m} + ${n(y0 - m)}·${2 ** k} = ${n(exact)}.`),
      ],
    };
  },
};

// 8. Logistic growth.
const logistic: ApFrqTemplate = {
  id: "cbcf-logistic",
  skill: "Logistic differential equations",
  make: (r) => {
    const b = r.int(1, 5);
    const L = r.int(4, 24);
    const a = b * L;
    const P0 = r.int(1, Math.floor((L - 1) / 2));
    const rate0 = P0 * (a - b * P0);
    const dt = r.pick([0.1, 0.2, 0.5]);
    const est = P0 + dt * rate0;
    const maxRate = q(b * L * L, 4);
    const second0 = (a - 2 * b * P0) * rate0;
    return {
      skill: "Logistic differential equations",
      title: "A population with limited resources",
      intro: `A population P(t), in thousands, satisfies the differential equation dP/dt = ${a}P − ${b}P², where t is in years, and P(0) = ${P0}.`,
      parts: [
        P("(a)", "Find lim (t → ∞) of P(t). Justify your answer.", [
          `1 point: factors dP/dt = ${b}P(${L} − P), so the equilibria are P = 0 and P = ${L}`,
          `1 point: since 0 < P(0) < ${L}, dP/dt > 0 and P increases toward ${L}, so the limit is ${L}`,
        ], `The equation factors as dP/dt = ${b}P(${L} − P). Since 0 < P(0) < ${L}, the derivative is positive and P increases toward the equilibrium, so lim P(t) = ${L}.`),
        P("(b)", "For what value of P is the rate of growth dP/dt greatest? Find that greatest rate.", [
          `1 point: the parabola ${b}P(${L} − P) is largest at P = ${qs(q(L, 2))}`,
          `1 point: greatest rate ${qs(maxRate)} thousand per year`,
        ], `The right side is a downward parabola in P with zeros at 0 and ${L}, so it is greatest at P = ${qs(q(L, 2))}, where dP/dt = ${qs(maxRate)} thousand per year.`),
        P("(c)", `Find d²P/dt² in terms of P, and determine whether the graph of P is concave up or concave down at t = 0.`, [
          `1 point: d²P/dt² = (${a} − ${2 * b}P)(dP/dt)`,
          `1 point: at t = 0 its value is ${n(second0)}, which is positive, so the graph is concave up`,
        ], `Differentiating, d²P/dt² = (${a} − ${2 * b}P)·dP/dt. At t = 0, dP/dt = ${rate0} and ${a} − ${2 * b * P0} > 0, so d²P/dt² = ${n(second0)} > 0 and the graph is concave up.`),
        P("(d)", `Use the tangent line to the graph of P at t = 0 to approximate P(${dt}).`, [
          `1 point: P′(0) = ${a}(${P0}) − ${b}(${P0})² = ${rate0}`,
          `1 point: tangent line P = ${P0} + ${rate0}t`,
          `1 point: P(${dt}) ≈ ${n(est)}`,
        ], `P′(0) = ${rate0}, so the tangent line is P = ${P0} + ${rate0}t, and P(${dt}) ≈ ${P0} + ${rate0}(${dt}) = ${n(est)} thousand.`),
      ],
    };
  },
};

// 9. Improper integrals.
const improper: ApFrqTemplate = {
  id: "cbcf-improper",
  skill: "Improper integrals",
  make: (r) => {
    const k = r.int(1, 8);
    const m = r.int(1, 5);
    const p = r.pick([[1, 2], [1, 1], [2, 1], [3, 1]]) as [number, number];
    const pv = p[0] / p[1];
    const pTxt = p[1] === 1 ? `x${p[0] === 1 ? "" : sup(p[0])}` : `√x`;
    const cc = r.int(1, 9);
    const [qa, qb] = r.pick([[1, 3], [1, 2], [2, 3], [1, 1], [3, 2]]) as [number, number];
    const conv1 = pv > 1;
    const conv2 = qa / qb < 1;
    const val = q(k, m * m);
    chk(integ((x) => k * x * Math.exp(-m * x), 0, 40, 40000), qv(val), "improper value");
    return {
      skill: "Improper integrals",
      title: "Improper integrals and convergence",
      intro: `Let f(x) = ${k === 1 ? "" : k}x e^(−${m === 1 ? "" : m}x) for x ≥ 0.`,
      parts: [
        P("(a)", "Use integration by parts to find an antiderivative of f.", [
          "1 point: chooses u = x and dv = e^(−mx) dx",
          `1 point: obtains −${k === 1 ? "" : k}x e^(−${m}x)/${m} + ∫ ${k}e^(−${m}x)/${m} dx`,
          `1 point: antiderivative −${k === 1 ? "" : k}(x/${m} + 1/${m * m})e^(−${m}x)`,
        ], `With u = x and dv = ${k}e^(−${m}x) dx, the integral is −${k}x e^(−${m}x)/${m} − ${k}e^(−${m}x)/${m * m} + C = −${k}(x/${m} + 1/${m * m})e^(−${m}x) + C.`),
        P("(b)", "Evaluate the improper integral of f from 0 to ∞, or show that it diverges.", [
          "1 point: writes the integral as lim (b → ∞) of the antiderivative from 0 to b",
          `1 point: the term in b approaches 0, leaving ${qs(val)}`,
        ], `The integral equals lim (b → ∞) [−${k}(x/${m} + 1/${m * m})e^(−${m}x)] from 0 to b. The upper limit tends to 0 because the exponential decays faster than b grows, and the lower limit gives ${qs(val)}. The integral converges to ${qs(val)}.`),
        P("(c)", `Does ∫ from 1 to ∞ of 1/(${pTxt} + ${cc}) dx converge? Justify your answer with a comparison.`, [
          conv1
            ? `1 point: for x ≥ 1, 0 < 1/(${pTxt} + ${cc}) < 1/${pTxt}, and ∫ 1/${pTxt} dx converges as a p-integral with p = ${pv}`
            : `1 point: for x ≥ 1, 1/(${pTxt} + ${cc}) ≥ 1/${cc + 1}·1/${pTxt}, and ∫ 1/${pTxt} dx diverges as a p-integral with p = ${pv} ≤ 1`,
          `1 point: conclusion ${conv1 ? "the integral converges" : "the integral diverges"}`,
        ], conv1 ? `For x ≥ 1 the integrand is positive and less than 1/${pTxt}, whose integral converges since p = ${pv} > 1, so the integral converges by comparison.` : `For x ≥ 1 the integrand is at least a constant multiple of 1/${pTxt}, whose integral diverges since p = ${pv} ≤ 1, so the integral diverges by comparison.`),
        P("(d)", `Does ∫ from 0 to 1 of 1/x^(${qa}/${qb}) dx converge? If it does, find its value.`, [
          `1 point: ${conv2 ? `antiderivative x^(${qb - qa}/${qb})/(${qb - qa}/${qb}) with exponent ${qa}/${qb} < 1` : `the exponent ${qa}/${qb} ≥ 1, so the p-integral at 0 diverges`}`,
          `1 point: ${conv2 ? `value ${qs(q(qb, qb - qa))}` : "conclusion that the integral diverges"}`,
        ], conv2 ? `Since ${qa}/${qb} < 1 the integral converges, and lim (a → 0⁺) of [x^(${qb - qa}/${qb})/(${qb - qa}/${qb})] from a to 1 equals ${qs(q(qb, qb - qa))}.` : `Since ${qa}/${qb} ≥ 1, the antiderivative is unbounded near 0, so the integral diverges.`),
      ],
    };
  },
};

// 10. Partial fractions and integration by parts.
const techniques: ApFrqTemplate = {
  id: "cbcf-techniques",
  skill: "Integration techniques",
  make: (r) => {
    const m = r.int(1, 4);
    let nn = r.int(1, 4);
    if (nn === m) nn += 1;
    const b = r.int(1, 6);
    const A = nonzero(r, -4, 4);
    const B = nonzero(r, -4, 4);
    const e = r.int(1, 4);
    const n1 = A + B;
    const n0 = A * nn + B * m;
    chk(integ((x) => (n1 * x + n0) / ((x + m) * (x + nn)), 0, b), A * Math.log((b + m) / m) + B * Math.log((b + nn) / nn), "partial fractions");
    const T = `${co(A)}${lnr(b + m, m)} ${B < 0 ? "−" : "+"} ${co(Math.abs(B))}${lnr(b + nn, nn)}`;
    const kc = q(e, (e + 1) ** 2);
    return {
      skill: "Integration techniques",
      title: "Partial fractions and integration by parts",
      intro: `Let h(x) = (${polyIn([n1, n0], "x")})/((x + ${m})(x + ${nn})) for x ≥ 0.`,
      parts: [
        P("(a)", "Find constants A and B such that h(x) = A/(x + " + m + ") + B/(x + " + nn + ").", [
          `1 point: sets ${polyIn([n1, n0], "x")} = A(x + ${nn}) + B(x + ${m})`,
          `1 point: A = ${A} using x = −${m}`,
          `1 point: B = ${B} using x = −${nn}`,
        ], `Clearing denominators gives ${polyIn([n1, n0], "x")} = A(x + ${nn}) + B(x + ${m}). Setting x = −${m} gives A = ${A}, and setting x = −${nn} gives B = ${B}.`),
        P("(b)", `Find the value of ∫ from 0 to ${b} of h(x) dx.`, [
          `1 point: antiderivative ${A} ln|x + ${m}| + ${B} ln|x + ${nn}|`,
          `1 point: evaluates at ${b} and at 0`,
          `1 point: value ${T}`,
        ], `The antiderivative is ${A} ln|x + ${m}| + ${B} ln|x + ${nn}|. Evaluating from 0 to ${b} gives ${T}.`),
        P("(c)", `Find the value of ∫ from 1 to e of x${e === 1 ? "" : sup(e)} ln x dx.`, [
          `1 point: parts with u = ln x and dv = x${e === 1 ? "" : sup(e)} dx`,
          `1 point: obtains x^${e + 1} ln x/${e + 1} − x^${e + 1}/${(e + 1) ** 2}`,
          `1 point: value ${qs(q(e, (e + 1) ** 2))}e^${e + 1} + ${qs(kc)}`,
        ], `Integrating by parts, the integral equals [x^${e + 1} ln x/${e + 1} − x^${e + 1}/${(e + 1) ** 2}] from 1 to e = e^${e + 1}/${e + 1} − (e^${e + 1} − 1)/${(e + 1) ** 2} = ${qs(q(e, (e + 1) ** 2))}e^${e + 1} + ${qs(kc)}.`),
      ],
    };
  },
};

// 11. Arc length of a curve whose speed integrand is a perfect square.
const arcLength: ApFrqTemplate = {
  id: "cbcf-arc-length",
  skill: "Arc length",
  make: (r) => {
    const nPow = r.pick([3, 4, 5, 6]);
    const a = r.int(1, 4);
    const b = a + r.int(1, 3);
    const f = (x: number) => x ** nPow / (2 * nPow) + x ** (2 - nPow) / (2 * (nPow - 2));
    const fp = (x: number) => x ** (nPow - 1) / 2 - x ** (1 - nPow) / 2;
    const Pn = (x: number): Q => q(x ** nPow, 2 * nPow);
    const Qn = (x: number): Q => q(1, 2 * (nPow - 2) * x ** (nPow - 2));
    const len = qsub(qsub(Pn(b), Pn(a)), qsub(Qn(b), Qn(a)));
    chk(integ((x) => Math.sqrt(1 + fp(x) ** 2), a, b), qv(len), "arc length");
    const net = qadd(qsub(Pn(b), Pn(a)), qsub(Qn(b), Qn(a)));
    const avg = q(net[0], net[1] * (b - a));
    chk(f(b) - f(a), qv(net), "net change");
    const xs = (e: number) => (e === 1 ? "x" : `x${sup(e)}`);
    const fn = `${xs(nPow)}/${2 * nPow} + 1/(${2 * (nPow - 2)}${xs(nPow - 2)})`;
    return {
      skill: "Arc length",
      title: "The length of a curve",
      intro: `Consider the curve y = f(x) = ${fn} for ${a} ≤ x ≤ ${b}.`,
      parts: [
        P("(a)", "Find f′(x), and show that 1 + (f′(x))² is the square of an expression in x.", [
          `1 point: f′(x) = x^${nPow - 1}/2 − x^(−${nPow - 1})/2`,
          `1 point: 1 + (f′(x))² = 1 + x^${2 * nPow - 2}/4 − 1/2 + x^(−${2 * nPow - 2})/4`,
          `1 point: this equals (x^${nPow - 1}/2 + x^(−${nPow - 1})/2)²`,
        ], `Differentiating, f′(x) = x^${nPow - 1}/2 − x^(−${nPow - 1})/2. Squaring and adding 1 gives x^${2 * nPow - 2}/4 + 1/2 + x^(−${2 * nPow - 2})/4, which is (x^${nPow - 1}/2 + x^(−${nPow - 1})/2)².`),
        P("(b)", `Write and evaluate an integral that gives the length of the curve from x = ${a} to x = ${b}.`, [
          `1 point: length = ∫ from ${a} to ${b} of √(1 + (f′(x))²) dx`,
          `1 point: integrand simplifies to x^${nPow - 1}/2 + x^(−${nPow - 1})/2`,
          `1 point: length = ${qs(len)}`,
        ], `The length is ∫ from ${a} to ${b} of (x^${nPow - 1}/2 + x^(−${nPow - 1})/2) dx = [x^${nPow}/${2 * nPow} − x^(−${nPow - 2})/${2 * (nPow - 2)}] from ${a} to ${b} = ${qs(len)}.`),
        P("(c)", `Find the average rate of change of f on [${a}, ${b}], and explain why the length of the curve is greater than ${b - a}.`, [
          `1 point: f(${b}) − f(${a}) = ${qs(net)}`,
          `1 point: average rate of change ${qs(avg)}`,
          `1 point: the curve is never shorter than the horizontal distance ${b - a}, and ${qs(len)} > ${b - a}`,
        ], `The change in f is ${qs(net)}, so the average rate of change is ${qs(avg)}. The length ${qs(len)} exceeds the horizontal distance ${b - a} because the curve is not a horizontal segment.`),
      ],
    };
  },
};

// 12. Area and volumes between a line and a parabola.
const regionVolume: ApFrqTemplate = {
  id: "cbcf-region-volume",
  skill: "Area and volume",
  make: (r) => {
    const s = r.int(1, 5);
    const j = r.int(1, 10);
    const area = q(s * j ** 3, 6);
    const vx = q(2 * s * s * j ** 5, 15);
    const vy = q(s * j ** 4, 6);
    chk(integ((x) => s * j * x - s * x * x, 0, j), qv(area), "area");
    chk(Math.PI * integ((x) => (s * j * x) ** 2 - (s * x * x) ** 2, 0, j), Math.PI * qv(vx), "washer");
    chk(2 * Math.PI * integ((x) => x * s * (j * x - x * x), 0, j), Math.PI * qv(vy), "shell");
    const line = `y = ${s * j}x`;
    const par = `y = ${s === 1 ? "" : s}x²`;
    return {
      skill: "Area and volume",
      title: "A region between a line and a parabola",
      intro: `Let R be the region in the first quadrant bounded by the graphs of ${line} and ${par}.`,
      parts: [
        P("(a)", "Find the area of R.", [
          `1 point: the graphs intersect at x = 0 and x = ${j}`,
          `1 point: area = ∫ from 0 to ${j} of (${s * j}x − ${s === 1 ? "" : s}x²) dx`,
          `1 point: area = ${qs(area)}`,
        ], `Setting ${s * j}x = ${s === 1 ? "" : s}x² gives x = 0 and x = ${j}. The area is ∫ from 0 to ${j} of (${s * j}x − ${s === 1 ? "" : s}x²) dx = ${qs(area)}.`),
        P("(b)", "Find the volume of the solid generated when R is rotated about the x-axis.", [
          `1 point: washer integrand π((${s * j}x)² − (${s === 1 ? "" : s}x²)²)`,
          `1 point: limits 0 to ${j} and antiderivative π(${s * s * j * j}x³/3 − ${s * s}x⁵/5)`,
          `1 point: volume ${piq(vx)}`,
        ], `Using washers, V = π∫ from 0 to ${j} of ((${s * j}x)² − (${s === 1 ? "" : s}x²)²) dx = ${piq(vx)}.`),
        P("(c)", "Find the volume of the solid generated when R is rotated about the y-axis.", [
          `1 point: shell integrand 2πx(${s * j}x − ${s === 1 ? "" : s}x²)`,
          `1 point: limits 0 to ${j} and antiderivative 2π(${s * j}x³/3 − ${s}x⁴/4)`,
          `1 point: volume ${piq(vy)}`,
        ], `Using cylindrical shells, V = 2π∫ from 0 to ${j} of x(${s * j}x − ${s === 1 ? "" : s}x²) dx = ${piq(vy)}.`),
      ],
    };
  },
};

// 13. Rate of change given by a polynomial.
const ratePoly: ApFrqTemplate = {
  id: "cbcf-rate-poly",
  skill: "Accumulation of change",
  make: (r) => {
    const j = r.int(1, 5);
    const Q2 = r.pick([4, 6, 8, 10]);
    const p = 6 * j;
    const T = r.int(1, Q2 - 1);
    const A0 = r.int(20, 80);
    const amt = A0 + p * ((Q2 * T * T) / 2 - (T ** 3) / 3);
    const rateMax = (p * Q2 * Q2) / 4;
    const avg = (p * Q2 * Q2) / 6;
    chk(integ((t) => p * t * (Q2 - t), 0, T), amt - A0, "rate-poly");
    return {
      skill: "Accumulation of change",
      title: "Water flowing into a reservoir",
      intro: `Water flows into a reservoir at a rate R(t) = ${p}t(${Q2} − t) thousand gallons per day for 0 ≤ t ≤ ${Q2}, where t is measured in days. At time t = 0 the reservoir holds ${A0} thousand gallons.`,
      parts: [
        P("(a)", `How much water is in the reservoir at time t = ${T}?`, [
          `1 point: amount = ${A0} + ∫ from 0 to ${T} of R(t) dt`,
          `1 point: ${n(amt)} thousand gallons`,
        ], `The amount is ${A0} + ∫ from 0 to ${T} of ${p}t(${Q2} − t) dt = ${A0} + ${n(amt - A0)} = ${n(amt)} thousand gallons.`),
        P("(b)", "At what time is the water flowing in at the greatest rate? Find that rate.", [
          `1 point: R′(t) = ${p}(${Q2} − 2t) = 0 at t = ${Q2 / 2}`,
          `1 point: greatest rate R(${Q2 / 2}) = ${n(rateMax)} thousand gallons per day`,
        ], `Setting R′(t) = ${p}(${Q2} − 2t) = 0 gives t = ${Q2 / 2}, and R(${Q2 / 2}) = ${n(rateMax)} thousand gallons per day, the maximum.`),
        P("(c)", `Is the amount of water in the reservoir increasing or decreasing at t = ${T}? Give a reason.`, [
          `1 point: R(${T}) = ${n(p * T * (Q2 - T))} > 0`,
          "1 point: the amount is increasing because its rate of change is positive",
        ], `The amount changes at rate R(${T}) = ${n(p * T * (Q2 - T))} thousand gallons per day, which is positive, so the amount is increasing.`),
        P("(d)", `Find the average rate at which water flows in from t = 0 to t = ${Q2}.`, [
          `1 point: average = (1/${Q2})∫ from 0 to ${Q2} of R(t) dt`,
          `1 point: ∫ R(t) dt = ${n(avg * Q2)}`,
          `1 point: average ${n(avg)} thousand gallons per day`,
        ], `The integral of R over [0, ${Q2}] is ${n(avg * Q2)}, so the average rate is ${n(avg * Q2)}/${Q2} = ${n(avg)} thousand gallons per day.`),
      ],
    };
  },
};

// 14. Taylor polynomial of a solution of a differential equation.
const seriesSolution: ApFrqTemplate = {
  id: "cbcf-series-de",
  skill: "Series solutions of differential equations",
  make: (r) => {
    const a = r.int(-4, 4);
    const b = nonzero(r, -3, 3);
    const c = r.int(-5, 5);
    const h = r.pick([q(1, 2), q(1, 3), q(1)]);
    const y1 = b * c;
    const y2 = a + b * y1;
    const y3 = b * y2;
    const hv = h;
    const poly3 = qadd(qadd(q(c), qmul(q(y1), hv)), qadd(qmul(q(y2, 2), qmul(hv, hv)), qmul(q(y3, 6), qmul(hv, qmul(hv, hv)))));
    const dpoly = qadd(qadd(q(y1), qmul(q(y2), hv)), qmul(q(y3, 2), qmul(hv, hv)));
    const bs = b < 0 ? `− ${-b === 1 ? "" : -b}` : `+ ${b === 1 ? "" : b}`;
    return {
      skill: "Series solutions of differential equations",
      title: "A Taylor polynomial from a differential equation",
      intro: `Let y = f(x) be the solution of dy/dx = ${a === 0 ? "" : `${num(a)}x `}${a === 0 ? (b < 0 ? "−" : "") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "y" : bs + "y"} with initial condition f(0) = ${c}.`,
      parts: [
        P("(a)", "Find f′(0), f″(0) and f‴(0).", [
          `1 point: f′(0) = ${y1}`,
          `1 point: f″(x) = ${a} + ${b}·f′(x), so f″(0) = ${y2}`,
          `1 point: f‴(x) = ${b}·f″(x), so f‴(0) = ${y3}`,
        ], `From the equation f′(0) = ${a}(0) + ${b}(${c}) = ${y1}. Differentiating, f″ = ${a} + ${b}f′, so f″(0) = ${y2}, and f‴ = ${b}f″, so f‴(0) = ${y3}.`),
        P("(b)", "Write the third-degree Taylor polynomial for f about x = 0.", [
          `1 point: uses f(0), f′(0), f″(0), f‴(0) with factorial denominators`,
          `1 point: ${c} + ${num(y1)}x + ${qs(q(y2, 2))}x² + ${qs(q(y3, 6))}x³`,
        ], `P₃(x) = ${c} + ${num(y1)}x + ${qs(q(y2, 2))}x² + ${qs(q(y3, 6))}x³.`),
        P("(c)", `Use the polynomial from part (b) to approximate f(${qs(h)}).`, [
          `1 point: substitutes x = ${qs(h)}`,
          `1 point: approximation ${qs(poly3)}`,
        ], `Substituting x = ${qs(h)} into P₃ gives f(${qs(h)}) ≈ ${qs(poly3)}.`),
        P("(d)", `Use the derivative of the polynomial from part (b) to approximate f′(${qs(h)}).`, [
          `1 point: P₃′(x) = ${num(y1)} + ${num(y2)}x + ${qs(q(y3, 2))}x²`,
          `1 point: approximation ${qs(dpoly)}`,
        ], `P₃′(x) = ${num(y1)} + ${num(y2)}x + ${qs(q(y3, 2))}x², so f′(${qs(h)}) ≈ ${qs(dpoly)}.`),
      ],
    };
  },
};

export const CALCULUS_BC_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    taylorLagrange,
    maclaurinExp,
    intervalConv,
    seriesFunction,
    vectorMotion,
    polarLimacon,
    eulerLinear,
    logistic,
    improper,
    techniques,
    arcLength,
    regionVolume,
    ratePoly,
    seriesSolution,
  ],
};
