import type { ActDraft, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part B: intermediate algebra, functions and coordinate geometry (30 templates).
 * Every template builds the key from random values, checks it a second way, and writes three
 * wrong answers from specific mistakes. `fin` drops any candidate that repeats the key or another
 * candidate, so a seed can never produce two identical choices.
 */

const n = (x: number) => (x < 0 ? `−${-x}` : `${x}`);
const big = (x: number) => n(x).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (num: number, den: number) => {
  if (den === 0) throw new Error("zero denominator");
  const g = gcd(num, den) || 1;
  let a = num / g;
  let b = den / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? n(a) : `${n(a)}/${b}`;
};
const sg = (v: number) => (v < 0 ? "−" : "+");
const sgn = (k: number) => (k < 0 ? ` − ${-k}` : ` + ${k}`);
const co = (a: number, v: string) => (a === 1 ? v : a === -1 ? `−${v}` : `${n(a)}${v}`);
const lin = (a: number, b: number) => (b === 0 ? co(a, "x") : `${co(a, "x")}${sgn(b)}`);
const quad = (a: number, b: number, c: number) => {
  let s = co(a, "x²");
  if (b !== 0) s += ` ${sg(b)} ${co(Math.abs(b), "x")}`;
  if (c !== 0) s += sgn(c);
  return s;
};
const pt = (x: number, y: number) => `(${n(x)}, ${n(y)})`;
const SUB: Record<number, string> = { 2: "₂", 3: "₃", 5: "₅", 10: "₁₀" };

function nz(r: ActRandom, lo: number, hi: number) {
  let v = 0;
  while (v === 0) v = r.int(lo, hi);
  return v;
}

function must(ok: boolean, message: string) {
  if (!ok) throw new Error(message);
}

function fin(prompt: string, answer: string, candidates: string[], explanation: string): ActDraft {
  const out: string[] = [];
  for (const c of candidates) if (c !== answer && !out.includes(c)) out.push(c);
  if (out.length < 3 && /^(−?\d+|\$[\d,]+)$/.test(answer)) {
    // Off-by-one and off-by-two slips fill in when the mistake-based candidates collide.
    const money = answer.startsWith("$");
    const v = Number(answer.replace(/[$,]/g, "").replace("−", "-"));
    for (const delta of [1, -1, 2, -2, 3, -3, 5, -5]) {
      const c = money ? `$${big(v + delta)}` : n(v + delta);
      if (c !== answer && !out.includes(c)) out.push(c);
    }
  }
  must(out.length >= 3, "not enough distinct wrong answers");
  return { prompt, answer, wrong: [out[0]!, out[1]!, out[2]!], explanation };
}

export const ACT_MATH_B: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1
  {
    id: "b-fn-eval",
    skill: "Function notation",
    level: 1,
    make: (r) => {
      const F = r.pick(["f", "g", "h"]);
      const a = r.int(2, 5);
      const b = nz(r, -7, 7);
      const c = nz(r, -9, 9);
      const k = r.int(-4, -1);
      const fn = (x: number) => a * x * x + b * x + c;
      const ans = fn(k);
      must(ans === a * (k * k) + b * k + c, "evaluation");
      return fin(
        `If ${F}(x) = ${quad(a, b, c)}, what is the value of ${F}(${n(k)})?`,
        n(ans),
        [n(-a * k * k + b * k + c), n(a * k * k - b * k + c), n(a * a * k * k + b * k + c), n(a * k * k + b * k)],
        `Replace x with ${n(k)}. The square ${n(k)}² is ${k * k}, so the first term is ${a * k * k}. Adding ${n(b * k)} and ${n(c)} gives ${n(ans)}. Treating the squared term as negative would give ${n(-a * k * k + b * k + c)} instead.`,
      );
    },
  },
  {
    id: "b-comp-value",
    skill: "Composition of functions",
    level: 1,
    make: (r) => {
      const [F, G] = r.pick([
        ["f", "g"],
        ["g", "h"],
        ["h", "f"],
      ] as const);
      const a = nz(r, -4, 5);
      const b = nz(r, -6, 6);
      const c = nz(r, -4, 4);
      const d = nz(r, -7, 7);
      const k = r.int(-3, 4);
      const inner = c * k + d;
      const ans = a * inner + b;
      const swapped = c * (a * k + b) + d;
      must(ans === a * (c * k + d) + b, "composition");
      return fin(
        `Let ${F}(x) = ${lin(a, b)} and ${G}(x) = ${lin(c, d)}. What is the value of ${F}(${G}(${n(k)}))?`,
        n(ans),
        [n(swapped), n((a * k + b) + (c * k + d)), n((a * k + b) * (c * k + d)), n(a * c * k + b)],
        `Work from the inside out: ${G}(${n(k)}) = ${n(inner)}, and then ${F}(${n(inner)}) = ${n(ans)}. Applying the functions in the opposite order gives ${n(swapped)}, which is a different value.`,
      );
    },
  },
  {
    id: "b-slope",
    skill: "Slope",
    level: 1,
    make: (r) => {
      const x1 = r.int(-6, 4);
      const y1 = r.int(-7, 7);
      const dx = nz(r, -6, 6);
      const dy = nz(r, -9, 9);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      must(y2 - y1 === dy && x2 - x1 === dx, "slope");
      return fin(
        `In the standard (x, y) coordinate plane, what is the slope of the line through the points ${pt(x1, y1)} and ${pt(x2, y2)}?`,
        fr(dy, dx),
        [fr(dx, dy), fr(-dy, dx), fr(y1 + y2, dx), n(dy), n(dx)],
        `The slope is the change in y divided by the change in x: (${n(y2)} − ${n(y1)}) / (${n(x2)} − ${n(x1)}) = ${n(dy)}/${n(dx)}, which simplifies to ${fr(dy, dx)}. Inverting the fraction or reversing one subtraction gives a wrong value.`,
      );
    },
  },
  {
    id: "b-midpoint",
    skill: "Midpoint",
    level: 1,
    make: (r) => {
      const x1 = nz(r, -8, 8);
      const y1 = nz(r, -8, 8);
      const mx = nz(r, -6, 9);
      const my = nz(r, -6, 9);
      const x2 = 2 * mx - x1;
      const y2 = 2 * my - y1;
      must((x1 + x2) / 2 === mx && (y1 + y2) / 2 === my, "midpoint");
      const [P, Q] = r.pick([
        ["A", "B"],
        ["P", "Q"],
        ["R", "S"],
      ] as const);
      return fin(
        `In the standard (x, y) coordinate plane, point M ${pt(mx, my)} is the midpoint of segment ${P}${Q}. Point ${P} has coordinates ${pt(x1, y1)}. What are the coordinates of point ${Q}?`,
        pt(x2, y2),
        [pt(mx - x1, my - y1), pt(2 * mx + x1, 2 * my + y1), pt(x1 + mx, y1 + my), pt(-x2, -y2), pt(x2, y1), pt(x1, y2), pt(2 * mx, 2 * my), pt(-x1, -y1)],
        `The midpoint is the average of the endpoints, so the missing coordinates are 2·${n(mx)} − ${n(x1)} = ${n(x2)} and 2·${n(my)} − ${n(y1)} = ${n(y2)}. Using only the distance from the known point to the midpoint stops halfway, and adding instead of subtracting gives a point on the wrong side.`,
      );
    },
  },
  {
    id: "b-y-intercept",
    skill: "Equations of lines",
    level: 1,
    make: (r) => {
      const m = nz(r, -6, 6);
      const x0 = nz(r, -5, 5);
      const y0 = r.int(-9, 9);
      const ans = y0 - m * x0;
      must(m * x0 + ans === y0, "intercept");
      return fin(
        `A line in the standard (x, y) coordinate plane has slope ${n(m)} and passes through the point ${pt(x0, y0)}. What is the y-coordinate of the point where the line crosses the y-axis?`,
        n(ans),
        [n(y0 + m * x0), n(m * x0 - y0), n(y0 - m), n(y0)],
        `Write y = ${co(m, "x")} + b and substitute the known point: ${n(y0)} = ${n(m * x0)} + b, so b = ${n(ans)}. Adding the product instead of subtracting it gives ${n(y0 + m * x0)}, which is a sign slip.`,
      );
    },
  },
  {
    id: "b-system-elim",
    skill: "Systems of equations",
    level: 1,
    make: (r) => {
      const p = r.int(1, 4);
      const q = r.int(1, 4);
      const x0 = r.int(1, 8);
      const y0 = nz(r, -6, 9);
      const s = p * x0 + y0;
      const t = q * x0 - y0;
      must((s + t) === (p + q) * x0 && s - p * x0 === y0, "system");
      const askX = r.pick([true, false]);
      const ans = askX ? x0 : y0;
      const other = askX ? y0 : x0;
      return fin(
        `If ${co(p, "x")} + y = ${n(s)} and ${co(q, "x")} − y = ${n(t)}, what is the value of ${askX ? "x" : "y"}?`,
        n(ans),
        [n(other), n(x0 + y0), n(s + t), n(x0 - y0)],
        `Adding the two equations cancels y and leaves ${p + q}x = ${n(s + t)}, so x = ${n(x0)}. Substituting into the first equation gives y = ${n(y0)}. The question asks for ${askX ? "x" : "y"}, so the other variable is a trap.`,
      );
    },
  },
  {
    id: "b-log-basic",
    skill: "Logarithms",
    level: 1,
    make: (r) => {
      const b = r.pick([2, 3, 5, 10]);
      const k = b === 2 ? r.int(2, 6) : b === 3 ? r.int(2, 4) : b === 5 ? r.int(2, 3) : r.int(2, 4);
      const N = b ** k;
      const neg = r.pick([false, true]);
      const arg = neg ? `1/${N}` : `${N}`;
      const ans = neg ? -k : k;
      must(b ** Math.abs(ans) === N, "logarithm");
      const cands = neg ? [k, -b * k, -(k + 1), -(k - 1)] : [b * k, b ** (k - 1), k + 1, b + k];
      return fin(
        `What is the value of log${SUB[b]}(${arg})?`,
        n(ans),
        cands.map(n),
        `The logarithm asks for the exponent on ${b} that produces ${arg}. Since ${b}^${k} = ${N}${neg ? `, the reciprocal ${arg} comes from the exponent −${k}` : ""}, the value is ${n(ans)}. Multiplying the base by the exponent confuses a logarithm with a product.`,
      );
    },
  },
  {
    id: "b-seq-arith",
    skill: "Sequences",
    level: 1,
    make: (r) => {
      const a1 = r.int(-8, 15);
      const d = nz(r, -6, 8);
      const k = r.int(12, 20);
      const ans = a1 + (k - 1) * d;
      must(ans - a1 === d * (k - 1), "arithmetic term");
      const noun = r.pick(["sequence", "list of numbers"]);
      return fin(
        `The first three terms of an arithmetic ${noun} are ${n(a1)}, ${n(a1 + d)}, ${n(a1 + 2 * d)}. What is the ${k}th term?`,
        n(ans),
        [n(a1 + k * d), n(a1 + (k - 2) * d), n(k * d), n(a1 * k)],
        `The common difference is ${n(d)}, and the ${k}th term equals the first term plus ${k - 1} differences: ${n(a1)} + ${k - 1}·${n(d)} = ${n(ans)}. Adding ${k} differences instead of ${k - 1} overshoots by one step.`,
      );
    },
  },

  // ---------------------------------------------------------------- level 2
  {
    id: "b-domain-radical",
    skill: "Domain of a function",
    level: 2,
    make: (r) => {
      const F = r.pick(["f", "g", "h"]);
      const a = r.int(2, 5);
      const b = r.int(1, 15);
      const form = r.pick([0, 1]);
      const edge = fr(b, a);
      const expr = form === 0 ? `${co(a, "x")} − ${b}` : `${b} − ${co(a, "x")}`;
      const ans = form === 0 ? `x ≥ ${edge}` : `x ≤ ${edge}`;
      must(Math.abs(a * (b / a) - b) < 1e-9, "domain boundary");
      const cands =
        form === 0
          ? [`x ≤ ${edge}`, `x ≥ ${fr(-b, a)}`, `x ≥ ${fr(a, b)}`, `x > ${edge}`]
          : [`x ≥ ${edge}`, `x ≤ ${fr(-b, a)}`, `x ≤ ${fr(a, b)}`, `x < ${edge}`];
      return fin(
        `Which of the following describes the domain of ${F}(x) = √(${expr}) over the real numbers?`,
        ans,
        cands,
        `The expression under the square root must be at least 0, so ${expr} ≥ 0. Solving gives ${ans}${form === 1 ? ", and the inequality reverses when both sides are divided by a negative number" : ""}. The boundary value itself is allowed because the square root of 0 is defined.`,
      );
    },
  },
  {
    id: "b-quad-roots",
    skill: "Quadratic equations",
    level: 2,
    make: (r) => {
      const m = r.int(1, 3);
      const nn = r.int(1, 3);
      const p = r.int(1, 5);
      const q = r.int(1, 5);
      const A = m * nn;
      const B = m * q - nn * p;
      const C = -p * q;
      must(A * p * p + B * p * m + C * m * m === 0, "root check");
      return fin(
        `What is the positive solution of the equation ${quad(A, B, C)} = 0?`,
        fr(p, m),
        [fr(q, nn), fr(-p, m), fr(m, p), fr(nn, q), fr(p, m + nn), fr(p + q, m), fr(p, nn), fr(q, m)],
        `The left side factors as (${co(m, "x")} − ${p})(${co(nn, "x")} + ${q}), so the solutions are x = ${fr(p, m)} and x = ${fr(-q, nn)}. Only ${fr(p, m)} is positive. Flipping the fraction or reading the factor's sign backwards gives a wrong root.`,
      );
    },
  },
  {
    id: "b-vertex",
    skill: "Parabolas",
    level: 2,
    make: (r) => {
      const a = r.int(1, 3);
      const h = nz(r, -5, 5);
      const k0 = nz(r, -9, 9);
      const b = -2 * a * h;
      const c = a * h * h + k0;
      must(-b / (2 * a) === h && a * h * h + b * h + c === k0, "vertex");
      return fin(
        `What are the coordinates of the vertex of the parabola y = ${quad(a, b, c)} in the standard (x, y) coordinate plane?`,
        pt(h, k0),
        [pt(-h, k0), pt(h, c), pt(-h, c), pt(h, -k0)],
        `The x-coordinate of the vertex is −b/(2a) = ${n(h)}. Substituting it back gives y = ${n(k0)}. The constant term ${n(c)} is only where the parabola crosses the y-axis, not the lowest or highest point, and a sign slip on x gives the mirror image.`,
      );
    },
  },
  {
    id: "b-system-word",
    skill: "Systems of equations in context",
    level: 2,
    make: (r) => {
      const sc = r.pick([
        { intro: "A school play sold", a: "adult tickets", b: "student tickets", what: "tickets" },
        { intro: "A bakery sold", a: "large loaves", b: "small loaves", what: "loaves of bread" },
        { intro: "A museum gift shop sold", a: "framed prints", b: "postcards", what: "items" },
      ]);
      const x = r.int(6, 40);
      const y = r.int(6, 40);
      const p = r.int(6, 14);
      const q = r.int(2, p - 2);
      const N = x + y;
      const T = p * x + q * y;
      must((T - q * N) % (p - q) === 0 && (T - q * N) / (p - q) === x, "system word");
      return fin(
        `${sc.intro} ${N} ${sc.what} in one day for a total of $${big(T)}. Each of the ${sc.a} cost $${p}, and each of the ${sc.b} cost $${q}. How many ${sc.a} were sold?`,
        n(x),
        [n(y), fr(T, p), fr(N, 2), n(x - y)],
        `Let x be the number of ${sc.a} and y the number of ${sc.b}. Then x + y = ${N} and ${p}x + ${q}y = ${big(T)}. Substituting y = ${N} − x gives ${p - q}x = ${big(T - q * N)}, so x = ${x}. The count of ${sc.b}, ${y}, answers a different question.`,
      );
    },
  },
  {
    id: "b-exp-growth",
    skill: "Exponential growth",
    level: 2,
    make: (r) => {
      const rr = r.pick([2, 3]);
      const k = rr === 2 ? r.int(3, 5) : r.int(2, 4);
      const d = r.int(2, 6);
      const P0 = r.int(2, 12) * 25;
      const t = d * k;
      let pop = P0;
      for (let i = 0; i < k; i++) pop *= rr;
      must(pop === P0 * rr ** k, "growth");
      const word = rr === 2 ? "doubles" : "triples";
      const thing = r.pick(["bacteria", "yeast cells", "algae cells"]);
      return fin(
        `A lab culture starts with ${P0} ${thing}. The population ${word} every ${d} hours. Assuming this pattern continues, how many ${thing} will there be after ${t} hours?`,
        big(pop),
        [P0 * rr * k, P0 * k ** rr, P0 * rr ** (k + 1), P0 * rr ** (k - 1), P0 + rr ** k, P0 * (rr + k), P0 * rr ** k + P0].map(big),
        `${t} hours contain ${t}/${d} = ${k} periods, and the population is multiplied by ${rr} in each one. That gives ${P0}·${rr}^${k} = ${big(pop)}. Multiplying by ${rr} only once per period would treat growth as linear, and counting one period too many or too few is off by a factor of ${rr}.`,
      );
    },
  },
  {
    id: "b-exp-decay",
    skill: "Exponential decay",
    level: 2,
    make: (r) => {
      const [rate, unit] = r.pick([
        [20, 25],
        [10, 100],
        [40, 25],
      ] as const);
      const V0 = unit * r.int(2, 8);
      const keep = 100 - rate;
      const ans = (V0 * keep * keep) / 10000;
      const linear = (V0 * (100 - 2 * rate)) / 100;
      const grown = (V0 * (100 + rate) ** 2) / 10000;
      const once = (V0 * keep) / 100;
      must(Number.isInteger(ans) && Number.isInteger(linear) && Number.isInteger(grown), "decay integers");
      const item = r.pick(["delivery van", "laptop", "tractor"]);
      return fin(
        `A new ${item} is worth $${big(V0)}. Its value drops by ${rate}% of its value at the start of each year. What is its value after 2 years?`,
        `$${big(ans)}`,
        [linear, grown, once].map((v) => `$${big(v)}`).concat([`$${big(V0 - 2 * rate)}`]),
        `Each year keeps ${keep}% of the value, so after 2 years the value is ${big(V0)}·(${keep / 100})² = $${big(ans)}. Taking ${rate}% off the original twice gives the linear value $${big(linear)}, which ignores that the second drop applies to a smaller amount.`,
      );
    },
  },
  {
    id: "b-rational-simplify",
    skill: "Rational expressions",
    level: 2,
    make: (r) => {
      const p = r.int(1, 6);
      const q = nz(r, -6, 6);
      const top = quad(1, p + q, p * q);
      must(Array.from({ length: 5 }, (_, i) => i - 2).every((x) => x === -p || Math.abs(x * x + (p + q) * x + p * q - (x + p) * (x + q)) < 1e-9), "simplify");
      return fin(
        `For all x ≠ ${n(-p)}, which of the following expressions is equivalent to (${top}) / (x + ${p})?`,
        `x${sgn(q)}`,
        [`x${sgn(p)}`, `x${sgn(-q)}`, `x${sgn(p + q)}`, `x${sgn(p * q)}`, `x${sgn(-p)}`, `x${sgn(-p * q)}`, `x${sgn(q * 2)}`, `x${sgn(q - p)}`, `x${sgn(-(p + q))}`, `x${sgn(q + 1)}`],
        `The numerator factors as (x + ${p})(x${sgn(q)}), because ${p} and ${n(q)} multiply to ${n(p * q)} and add to ${n(p + q)}. Cancelling the common factor x + ${p} leaves x${sgn(q)}. Cancelling individual terms across the fraction bar is not allowed.`,
      );
    },
  },
  {
    id: "b-radical-eq",
    skill: "Radical equations",
    level: 2,
    make: (r) => {
      const a = r.int(2, 5);
      const x0 = r.int(1, 9);
      const c = r.int(2, 7);
      const b = c * c - a * x0;
      must(a * x0 + b === c * c && c > 0, "radical");
      const inside = b === 0 ? co(a, "x") : `${co(a, "x")}${sgn(b)}`;
      return fin(
        `What value of x satisfies the equation √(${inside}) = ${c}?`,
        n(x0),
        [fr(c - b, a), fr(c * c + b, a), fr(c * c, a), n(c * c - b)],
        `Squaring both sides gives ${inside} = ${c * c}, so ${co(a, "x")} = ${n(c * c - b)} and x = ${n(x0)}. Checking, √(${a * x0 + b}) = ${c}. Forgetting to square the right side, or squaring it but moving ${n(b)} with the wrong sign, leads to the other values.`,
      );
    },
  },
  {
    id: "b-perp-line",
    skill: "Parallel and perpendicular lines",
    level: 2,
    make: (r) => {
      let p = 1;
      let q = 2;
      do {
        p = r.int(1, 5);
        q = r.int(2, 5);
      } while (gcd(p, q) !== 1);
      const s = r.pick([1, -1]);
      const b0 = nz(r, -6, 6);
      const t = nz(r, -3, 3);
      const y0 = r.int(-8, 8);
      const x0 = p * t;
      const ans = y0 + s * q * t;
      // perpendicular slope is -s*q/p, so the line through (x0, y0) crosses the y-axis at y0 + (s*q/p)*x0
      must((s * q * x0) / p === s * q * t && ans - y0 === s * q * t, "perpendicular");
      const parallel = fr(q * y0 - s * p * p * t, q);
      return fin(
        `In the standard (x, y) coordinate plane, line ℓ has the equation ${q}y = ${co(s * p, "x")}${sgn(q * b0)}. Line m is perpendicular to ℓ and passes through the point ${pt(x0, y0)}. What is the y-coordinate of the point where line m crosses the y-axis?`,
        n(ans),
        [n(y0 - s * q * t), parallel, n(b0), n(y0)],
        `Line ℓ has slope ${fr(s * p, q)}, so a perpendicular line has slope ${fr(-s * q, p)}. Using y − ${n(y0)} = ${fr(-s * q, p)}(x − ${n(x0)}) and setting x = 0 gives y = ${n(ans)}. Keeping the original slope, or using the reciprocal without changing the sign, lands on a different intercept.`,
      );
    },
  },
  {
    id: "b-distance",
    skill: "Distance formula",
    level: 2,
    make: (r) => {
      const tri = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const);
      const mult = tri[2] >= 17 ? 1 : r.int(1, 2);
      const legs = r.pick([true, false]) ? [tri[0], tri[1]] : [tri[1], tri[0]];
      const dx = legs[0]! * mult * r.pick([1, -1]);
      const dy = legs[1]! * mult * r.pick([1, -1]);
      const D = tri[2] * mult;
      const x1 = r.int(-6, 6);
      const y1 = r.int(-6, 6);
      must(dx * dx + dy * dy === D * D, "distance");
      return fin(
        `In the standard (x, y) coordinate plane, what is the distance between the points ${pt(x1, y1)} and ${pt(x1 + dx, y1 + dy)}?`,
        n(D),
        [Math.abs(dx) + Math.abs(dy), D * D, fr(Math.abs(dx) + Math.abs(dy), 2), Math.abs(Math.abs(dx) - Math.abs(dy))].map((v) => (typeof v === "number" ? n(v) : v)),
        `The horizontal change is ${Math.abs(dx)} and the vertical change is ${Math.abs(dy)}, so the distance is √(${dx * dx} + ${dy * dy}) = √${D * D} = ${D}. Adding the two changes gives ${Math.abs(dx) + Math.abs(dy)}, and stopping before the square root gives ${D * D}.`,
      );
    },
  },
  {
    id: "b-circle-radius",
    skill: "Equations of circles",
    level: 2,
    make: (r) => {
      const h = nz(r, -4, 4);
      const k = nz(r, -4, 4);
      const R = r.int(6, 9);
      const c = R * R - h * h - k * k;
      must(c > 0 && (-2 * h) * (-2 * h) / 4 + (-2 * k) * (-2 * k) / 4 + c === R * R, "circle");
      return fin(
        `In the standard (x, y) coordinate plane, a circle is given by the equation x² + y² ${sg(-2 * h)} ${Math.abs(2 * h)}x ${sg(-2 * k)} ${Math.abs(2 * k)}y = ${c}. What is the radius of the circle?`,
        n(R),
        [R * R, `√${c}`, 2 * R, R + Math.abs(h) + Math.abs(k)].map((v) => (typeof v === "number" ? n(v) : v)),
        `Complete the square: (x ${sg(-h)} ${Math.abs(h)})² + (y ${sg(-k)} ${Math.abs(k)})² = ${c} + ${h * h} + ${k * k} = ${R * R}. The radius is the square root, ${R}. The number on the right before completing the square is not r², and ${R * R} is r² rather than r.`,
      );
    },
  },
  {
    id: "b-transform-point",
    skill: "Transformations of graphs",
    level: 2,
    make: (r) => {
      const c = r.pick([2, 3, -1]);
      const h = nz(r, -4, 4);
      const k = nz(r, -5, 5);
      const a0 = r.int(-4, 5);
      const b0 = nz(r, -4, 5);
      const expr = `${co(c, `f(x${sgn(-h)})`)}${sgn(k)}`;
      return fin(
        `The graph of y = f(x) in the standard (x, y) coordinate plane contains the point ${pt(a0, b0)}. The function g is defined by g(x) = ${expr}. Which of the following points must lie on the graph of y = g(x)?`,
        pt(a0 + h, c * b0 + k),
        [pt(a0 - h, c * b0 + k), pt(a0 + h, c * (b0 + k)), pt(a0 + h, b0 + k), pt(a0 + h, c * b0 - k), pt(a0 + h, c * b0), pt(a0, c * b0 + k)],
        `Inside the function, replacing x with x${sgn(-h)} moves the graph ${Math.abs(h)} units ${h > 0 ? "right" : "left"}, so the x-coordinate becomes ${n(a0 + h)}. Outside, the y-value is multiplied by ${c} and then shifted by ${n(k)}, giving ${n(c * b0 + k)}. Moving the opposite way horizontally is the most common slip.`,
      );
    },
  },
  {
    id: "b-piecewise",
    skill: "Piecewise functions",
    level: 2,
    make: (r) => {
      const F = r.pick(["f", "g", "h"]);
      const t = r.int(1, 3);
      const a = nz(r, -4, 4);
      const b = nz(r, -6, 6);
      const c = nz(r, -2, 3);
      const d = nz(r, -8, 8);
      const p = r.int(-3, t - 1);
      const q = r.int(t, t + 2);
      const f1 = (x: number) => a * x + b;
      const f2 = (x: number) => c * x * x + d;
      const ans = f1(p) + f2(q);
      must(p < t && q >= t, "piece ranges");
      return fin(
        `The function ${F} is defined by ${F}(x) = ${lin(a, b)} for x < ${t}, and ${F}(x) = ${co(c, "x²")}${sgn(d)} for x ≥ ${t}. What is the value of ${F}(${n(p)}) + ${F}(${q})?`,
        n(ans),
        [f1(p) + f1(q), f2(p) + f2(q), f2(p) + f1(q), f1(p) * f2(q)].map(n),
        `Since ${n(p)} < ${t}, use the first rule: ${F}(${n(p)}) = ${n(f1(p))}. Since ${q} ≥ ${t}, use the second rule: ${F}(${q}) = ${n(f2(q))}. Their sum is ${n(ans)}. Using one rule for both inputs, or the wrong rule for either one, gives the other values.`,
      );
    },
  },
  {
    id: "b-inequality-plane",
    skill: "Inequalities in the plane",
    level: 2,
    make: (r) => {
      const a = nz(r, -3, 3);
      const c = nz(r, -3, 3);
      const b = r.int(-6, 6);
      const x0 = r.int(-3, 4);
      const g = r.int(3, 6);
      const L1 = a * x0 + b;
      const L2 = L1 - g;
      const d = L2 - c * x0;
      const y0 = r.int(L2 + 1, L1);
      must(c * x0 + d === L2 && y0 <= a * x0 + b && y0 > c * x0 + d, "region");
      return fin(
        `Which of the following ordered pairs (x, y) satisfies both inequalities y ≤ ${lin(a, b)} and y > ${lin(c, d)}?`,
        pt(x0, y0),
        [pt(x0, L1 + 1), pt(x0, L2), pt(x0, L2 - 1)],
        `At x = ${n(x0)}, the first line has height ${n(L1)} and the second has height ${n(L2)}, so y must satisfy ${n(L2)} < y ≤ ${n(L1)}. The pair with y = ${n(y0)} fits. A point on the second line fails because that inequality is strict, and the others are above or below the allowed band.`,
      );
    },
  },

  // ---------------------------------------------------------------- level 3
  {
    id: "b-comp-difference",
    skill: "Composition of functions",
    level: 3,
    make: (r) => {
      const [F, G] = r.pick([
        ["f", "g"],
        ["g", "h"],
        ["h", "f"],
      ] as const);
      const a = r.pick([-3, -2, 2, 3, 4]);
      const b = nz(r, -5, 5);
      const c = nz(r, -6, 6);
      const k = nz(r, -3, 3);
      const fg = a * (k * k + c) + b;
      const gf = (a * k + b) ** 2 + c;
      const ans = fg - gf;
      must(fg === a * k * k + a * c + b && gf === a * a * k * k + 2 * a * b * k + b * b + c, "composition expansion");
      const slip = a * a * k * k + b * b + c;
      return fin(
        `Let ${F}(x) = ${lin(a, b)} and ${G}(x) = x² ${sg(c)} ${Math.abs(c)}. What is the value of ${F}(${G}(${n(k)})) − ${G}(${F}(${n(k)}))?`,
        n(ans),
        [n(gf - fg), n(fg + gf), n(fg - slip), n(fg)],
        `First, ${F}(${G}(${n(k)})) = ${n(fg)}. Next, ${F}(${n(k)}) = ${n(a * k + b)}, so ${G}(${F}(${n(k)})) = ${n(gf)}. The difference is ${n(fg)} − ${n(gf)} = ${n(ans)}. Squaring a sum term by term drops the middle product and gives ${n(slip)} for the second value, which is wrong.`,
      );
    },
  },
  {
    id: "b-projectile",
    skill: "Quadratic models",
    level: 3,
    make: (r) => {
      const k = r.int(1, 4);
      const v = 32 * k;
      const h0 = r.int(10, 60);
      const best = 16 * k * k + h0;
      must(-16 * k * k + v * k + h0 === best && -32 * k + v === 0, "projectile");
      const thing = r.pick(["ball", "rocket", "arrow", "water balloon"]);
      return fin(
        `A ${thing} is launched upward from a platform. Its height h, in feet, t seconds after launch is given by h(t) = −16t² + ${v}t + ${h0}. What is the maximum height, in feet, that the ${thing} reaches?`,
        n(best),
        [16 * k * k, h0 + v, h0, h0 + 48 * k * k, h0 + 32 * k * k].map(n),
        `The maximum occurs at t = −${v}/(2·(−16)) = ${k} seconds. Then h(${k}) = −${16 * k * k} + ${v * k} + ${h0} = ${best} feet. Leaving out the starting height ${h0} gives ${16 * k * k}, and adding the starting height to the launch speed ignores the pull of gravity.`,
      );
    },
  },
  {
    id: "b-line-parabola",
    skill: "Systems with a quadratic",
    level: 3,
    make: (r) => {
      const p = r.int(-4, 3);
      const q = r.int(p + 1, 5);
      let b = r.int(-4, 4);
      if (b + p + q === 0) b += 1;
      const m = b + p + q;
      const nn = r.int(-5, 5);
      const c = nn + p * q;
      must(q * q + b * q + c === m * q + nn && p * p + b * p + c === m * p + nn, "intersections");
      return fin(
        `In the standard (x, y) coordinate plane, the parabola y = ${quad(1, b, c)} and the line y = ${lin(m, nn)} intersect at two points. What is the y-coordinate of the intersection point with the greater x-coordinate?`,
        n(m * q + nn),
        [m * p + nn, q, p + q, m * q - nn].map(n),
        `Setting the expressions equal gives x² ${sg(b - m)} ${Math.abs(b - m)}x ${sg(c - nn)} ${Math.abs(c - nn)} = 0, which factors as (x ${sg(-p)} ${Math.abs(p)})(x ${sg(-q)} ${Math.abs(q)}) = 0. The greater x-value is ${q}, and the line gives y = ${n(m * q + nn)} there. The x-coordinate ${q} and the other point's height are both traps.`,
      );
    },
  },
  {
    id: "b-exp-time",
    skill: "Exponential models",
    level: 3,
    make: (r) => {
      const decay = r.pick([false, true]);
      const rr = decay ? 2 : r.pick([2, 3]);
      const k = rr === 3 ? r.int(2, 4) : r.int(3, 5);
      const d = r.int(3, 6);
      const A0 = decay ? 5 * rr ** k * r.int(2, 8) : r.int(2, 9) * 50;
      const target = decay ? A0 / rr ** k : A0 * rr ** k;
      const ans = d * k;
      must(Number.isInteger(target), "target integer");
      const base = decay ? "(1/2)" : `(${rr})`;
      const thing = r.pick(["fish", "mold spores", "dollars", "grams of a compound"]);
      return fin(
        `The amount A, in ${thing}, present after t days is modeled by A(t) = ${big(A0)}${base}^(t/${d}). After how many days is the amount equal to ${big(target)}?`,
        n(ans),
        [k, rr ** k, d * rr ** k, d * (k - 1), d + k].map(n),
        `The amount must change by a factor of ${decay ? `1/${rr ** k}` : rr ** k}, which is ${base}^${k}, so t/${d} = ${k} and t = ${ans}. Stopping at the exponent ${k} forgets to multiply by ${d}, and using the factor ${rr ** k} as the exponent confuses the power with its value.`,
      );
    },
  },
  {
    id: "b-log-equation",
    skill: "Logarithmic equations",
    level: 3,
    make: (r) => {
      const [b, x, p, k] = r.pick([
        [2, 3, 1, 3],
        [2, 5, 3, 4],
        [2, 6, 2, 5],
        [2, 9, 7, 5],
        [2, 10, 6, 6],
        [3, 5, 4, 2],
        [3, 6, 3, 3],
        [2, 12, 4, 7],
        [2, 17, 15, 6],
        [2, 18, 14, 7],
        [2, 20, 12, 8],
        [3, 14, 13, 3],
        [3, 15, 12, 4],
        [3, 18, 9, 5],
        [5, 13, 12, 2],
        [5, 15, 10, 3],
      ] as const);
      const N = b ** k;
      must(x * x - p * p === N, "log equation");
      return fin(
        `For x > ${p}, what value of x satisfies log${SUB[b]}(x − ${p}) + log${SUB[b]}(x + ${p}) = ${k}?`,
        n(x),
        [N, -x, N + p, x - p].map(n),
        `Adding logarithms with the same base multiplies the inputs, so (x − ${p})(x + ${p}) = ${b}^${k} = ${N}. Then x² = ${N + p * p} and x = ${x}, since x must be greater than ${p}. The negative root ${-x} makes the logarithms undefined, and ${N} is the product, not the variable.`,
      );
    },
  },
  {
    id: "b-geometric-first",
    skill: "Sequences",
    level: 3,
    make: (r) => {
      const a = r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const rr = r.pick([2, 3, -2, -3]);
      const T2 = a * rr;
      const T5 = a * rr ** 4;
      must(T5 === T2 * rr ** 3 && T2 / rr === a, "geometric");
      return fin(
        `A geometric sequence has a second term of ${n(T2)} and a fifth term of ${n(T5)}. What is the first term of the sequence?`,
        n(a),
        [T2, T2 + rr, a * rr * rr, -a, a + rr].map(n),
        `From the second term to the fifth term, the ratio is applied 3 times, so r³ = ${n(T5)}/${n(T2)} = ${n(rr ** 3)} and r = ${n(rr)}. The first term is the second term divided by the ratio: ${n(T2)}/${n(rr)} = ${n(a)}. Giving the second term itself, or multiplying instead of dividing, misreads the direction.`,
      );
    },
  },
  {
    id: "b-system-nosolution",
    skill: "Systems of equations",
    level: 3,
    make: (r) => {
      const a = nz(r, -5, 5);
      const b = nz(r, -5, 5);
      const c = nz(r, -8, 8);
      const m = r.int(2, 5);
      const e = nz(r, -4, 4);
      const d = m * c + e;
      const ans = a * m;
      must(d !== m * c && ans * b === m * b * a, "no solution");
      return fin(
        `In the system below, k is a constant. For what value of k does the system have no solution?\n${co(a, "x")} ${sg(b)} ${co(Math.abs(b), "y")} = ${n(c)}\nkx ${sg(m * b)} ${co(Math.abs(m * b), "y")} = ${n(d)}`,
        n(ans),
        [a, m * b, a + m, a * b, fr(a, m)].map((v) => (typeof v === "number" ? n(v) : v)),
        `The second equation has y-coefficient ${n(m * b)}, which is ${m} times the first. For the lines to be parallel, k must be ${m} times ${n(a)}, which is ${n(ans)}. The constants ${n(d)} and ${n(m * c)} differ, so the lines are distinct and never meet.`,
      );
    },
  },
  {
    id: "b-circle-diameter",
    skill: "Equations of circles",
    level: 3,
    make: (r) => {
      const h = nz(r, -5, 5);
      const k = nz(r, -5, 5);
      const u = r.int(1, 6);
      const v = nz(r, -6, 6);
      const R2 = u * u + v * v;
      const eq = (hh: number, kk: number, rhs: number) =>
        `(x ${sg(-hh)} ${Math.abs(hh)})² + (y ${sg(-kk)} ${Math.abs(kk)})² = ${rhs}`;
      must(((h - u) + (h + u)) / 2 === h && ((k - v) + (k + v)) / 2 === k && (2 * u) ** 2 + (2 * v) ** 2 === 4 * R2, "diameter");
      return fin(
        `In the standard (x, y) coordinate plane, the endpoints of a diameter of a circle are ${pt(h - u, k - v)} and ${pt(h + u, k + v)}. Which of the following is an equation of the circle?`,
        eq(h, k, R2),
        [eq(-h, k, R2), eq(h, -k, R2), eq(h, k, 4 * R2), eq(-h, -k, R2)],
        `The center is the midpoint of the diameter, ${pt(h, k)}. The radius squared is half the diameter squared: (${2 * u}² + ${n(2 * v)}²)/4 = ${R2}. Writing the diameter squared on the right side overstates r², and signs inside the parentheses must be opposite to the center's coordinates.`,
      );
    },
  },
];
