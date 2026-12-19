import type { ActDraft, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part F: functions, sequences and series, logarithms and exponentials, conics and
 * coordinate geometry (30 templates: 10 easy, 11 medium, 9 hard). Every template builds the key from
 * random values, checks it a second way with `must`, and writes three wrong answers that come from
 * specific mistakes. `fin` drops any candidate that repeats the key or another candidate.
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
const sgn = (k: number) => (k < 0 ? ` − ${-k}` : ` + ${k}`);
const sh = (v: number) => (v < 0 ? `+ ${-v}` : `− ${v}`);
const co = (a: number, v: string) => (a === 1 ? v : a === -1 ? `−${v}` : `${n(a)}${v}`);
const lin = (a: number, b: number) => (b === 0 ? co(a, "x") : `${co(a, "x")}${sgn(b)}`);
const pt = (x: number, y: number) => `(${n(x)}, ${n(y)})`;
const SUB: Record<number, string> = { 2: "₂", 3: "₃", 5: "₅", 10: "₁₀" };
const DIG = "₀₁₂₃₄₅₆₇₈₉";
const sub = (k: number) =>
  String(k)
    .split("")
    .map((d) => DIG[Number(d)])
    .join("");
const SUP: Record<number, string> = { 1: "", 2: "²", 3: "³", 4: "⁴" };
const ord = (k: number) => (k === 1 ? "1st" : k === 2 ? "2nd" : k === 3 ? "3rd" : `${k}th`);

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

const arithSum = (a1: number, d: number, count: number) => {
  let s = 0;
  for (let i = 0; i < count; i++) s += a1 + i * d;
  return s;
};

export const ACT_MATH_F: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1
  {
    id: "f-geo-term",
    skill: "Geometric sequences",
    level: 1,
    make: (r) => {
      const a = r.int(1, 6);
      const q = r.pick([2, 3, -2, -3]);
      const k = r.int(5, 6);
      let t = a;
      for (let i = 1; i < k; i++) t *= q;
      must(t === a * q ** (k - 1), "term");
      return fin(
        `The first three terms of a geometric sequence are ${n(a)}, ${n(a * q)}, and ${n(a * q * q)}. What is the ${ord(k)} term of the sequence?`,
        n(t),
        [n(a * q ** k), n(a + (k - 1) * (a * q - a)), n(a * q * (k - 1)), n(a * q ** (k - 2))],
        `Each term is ${n(q)} times the one before it, so the ${ord(k)} term is ${n(a)} · ${n(q)}^${k - 1} = ${n(t)}. Adding the same gap each time would treat the sequence as arithmetic, which it is not.`,
      );
    },
  },
  {
    id: "f-seq-explicit",
    skill: "Sequences from a formula",
    level: 1,
    make: (r) => {
      const p = r.int(1, 4);
      const q = nz(r, -6, 6);
      const A = (i: number) => p * i * i + q * i;
      const j = r.int(1, 3);
      const k = r.int(j + 2, j + 4);
      const ans = A(k) - A(j);
      must(ans === p * (k * k - j * j) + q * (k - j), "difference");
      const form = `${co(p, "n²")} ${q < 0 ? "−" : "+"} ${Math.abs(q)}n`;
      return fin(
        `A sequence has nth term aₙ = ${form}. What is the value of a${sub(k)} − a${sub(j)}?`,
        n(ans),
        [n(A(j) - A(k)), n(A(k - j)), n(A(k) + A(j)), n(p * (k - j) * (k - j) + q * (k - j))],
        `Compute a${sub(k)} = ${n(A(k))} and a${sub(j)} = ${n(A(j))}, then subtract to get ${n(ans)}. Reversing the order gives ${n(A(j) - A(k))}, and evaluating the formula at ${k - j} finds a different term altogether.`,
      );
    },
  },
  {
    id: "f-log-sum",
    skill: "Logarithm rules",
    level: 1,
    make: (r) => {
      const b = r.pick([2, 3, 5, 10]);
      const top = b === 10 ? 3 : 4;
      let p = r.int(1, top);
      let q = r.int(1, top);
      const plus = r.int(0, 1) === 0;
      if (!plus) {
        while (p === q) q = r.int(1, top);
        if (p < q) [p, q] = [q, p];
      }
      const ans = plus ? p + q : p - q;
      must(b ** ans === (plus ? b ** p * b ** q : b ** p / b ** q), "log check");
      const L = `log${SUB[b]}`;
      return fin(
        `What is the value of ${L} ${b ** p} ${plus ? "+" : "−"} ${L} ${b ** q}?`,
        n(ans),
        plus
          ? [n(p * q), n(b ** (p + q)), n(p + q + 1), n(p + q - 1)]
          : [n(p + q), n(p * q), n(b ** (p - q)), n(p - q + 1)],
        plus
          ? `The sum of two logarithms with the same base is the logarithm of the product. Since ${b ** p} = ${b}^${p} and ${b ** q} = ${b}^${q}, the product is ${b}^${p + q}, so the value is ${p + q}, not the product ${p * q} of the exponents.`
          : `A difference of logarithms with the same base is the logarithm of the quotient. Since ${b ** p} = ${b}^${p} and ${b ** q} = ${b}^${q}, the quotient is ${b}^${p - q}, so the value is ${p - q}.`,
      );
    },
  },
  {
    id: "f-circle-center",
    skill: "Circle equations",
    level: 1,
    make: (r) => {
      const h = nz(r, -8, 8);
      const k = nz(r, -8, 8);
      const R2 = r.pick([9, 16, 25, 36, 49, 64, 81]);
      return fin(
        `A circle in the standard (x, y) coordinate plane has the equation (x ${sh(h)})² + (y ${sh(k)})² = ${R2}. What are the coordinates of the center of the circle?`,
        pt(h, k),
        [pt(-h, -k), pt(h, -k), pt(-h, k), pt(k, h)],
        `In (x − h)² + (y − k)² = r², the center is (h, k). Here x ${sh(h)} means h = ${n(h)} and y ${sh(k)} means k = ${n(k)}, so the center is ${pt(h, k)}. Using the signs as printed gives the opposite point.`,
      );
    },
  },
  {
    id: "f-axis-sym",
    skill: "Parabola axis of symmetry",
    level: 1,
    make: (r) => {
      const a = r.pick([1, 2, 3]);
      const x0 = nz(r, -6, 6);
      const b = -2 * a * x0;
      const c = nz(r, -9, 9);
      must(-b / (2 * a) === x0, "axis");
      const quad = `${co(a, "x²")} ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}`;
      return fin(
        `What is the equation of the axis of symmetry of the parabola y = ${quad} in the standard (x, y) coordinate plane?`,
        `x = ${n(x0)}`,
        [`x = ${n(-x0)}`, `x = ${n(-b)}`, `x = ${n(x0 + 1)}`, `x = ${n(x0 - 1)}`],
        `The axis of symmetry of y = ax² + bx + c is x = −b/(2a). Here that is −(${n(b)})/${2 * a} = ${n(x0)}. Dropping the minus sign gives x = ${n(-x0)}, which is the mirror image of the real axis.`,
      );
    },
  },
  {
    id: "f-reflect-point",
    skill: "Reflections in the plane",
    level: 1,
    make: (r) => {
      const a = nz(r, -8, 8);
      let b = nz(r, -8, 8);
      while (Math.abs(a) === Math.abs(b)) b = nz(r, -8, 8);
      const kind = r.int(0, 3);
      const names = ["the x-axis", "the y-axis", "the line y = x", "the origin"];
      const res = [pt(a, -b), pt(-a, b), pt(b, a), pt(-a, -b)];
      const wrong = res.filter((_, i) => i !== kind);
      must(res[kind] !== wrong[0], "distinct");
      return fin(
        `The point ${pt(a, b)} is reflected across ${names[kind]}. What are the coordinates of the image?`,
        res[kind]!,
        wrong,
        `Reflecting across ${names[kind]} gives ${res[kind]}. Each of the other three images comes from a different reflection, so the line or point has to be matched carefully.`,
      );
    },
  },
  {
    id: "f-inverse-linear",
    skill: "Inverse functions",
    level: 1,
    make: (r) => {
      const a = r.pick([2, 3, 4, 5, -2, -3]);
      const b = nz(r, -9, 9);
      const x0 = nz(r, -6, 6);
      const k = a * x0 + b;
      must((k - b) / a === x0, "inverse");
      return fin(
        `For the function f(x) = ${lin(a, b)}, what is the value of f⁻¹(${n(k)})?`,
        n(x0),
        [fr(k + b, a), n(a * k + b), fr(a, k - b), n(k - b), n(x0 + 1)],
        `The value f⁻¹(${n(k)}) is the input that gives output ${n(k)}. Solving ${lin(a, b)} = ${n(k)} gives x = ${n(x0)}. Evaluating f(${n(k)}) instead finds an output, not the input that was asked for.`,
      );
    },
  },
  {
    id: "f-table-composite",
    skill: "Composite functions from values",
    level: 1,
    make: (r) => {
      const dom = [1, 2, 3];
      const gv = r.shuffle([4, 5, 6, 7, 8, 9]).slice(0, 3);
      const fo = r.shuffle([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 6);
      const g = new Map(dom.map((x, i) => [x, gv[i]!]));
      const keys = [...dom, ...[...gv].sort((x, y) => x - y)];
      const f = new Map(keys.map((x, i) => [x, fo[i]!]));
      const k = r.pick(dom);
      const k2 = dom.filter((x) => x !== k)[r.int(0, 1)]!;
      const ans = f.get(g.get(k)!)!;
      must(ans === fo[keys.indexOf(gv[k - 1]!)], "composite");
      const gl = dom.map((x) => `g(${x}) = ${g.get(x)}`).join(", ");
      const fl = keys.map((x) => `f(${x}) = ${n(f.get(x)!)}`).join(", ");
      return fin(
        `The functions f and g are defined only for the values listed. ${gl}. ${fl}. What is the value of f(g(${k}))?`,
        n(ans),
        [n(f.get(k)!), n(g.get(k)!), n(f.get(g.get(k2)!)!), n(f.get(k)! + g.get(k)!)],
        `First find g(${k}) = ${g.get(k)}, then use that as the input to f: f(${g.get(k)}) = ${n(ans)}. Reading f(${k}) directly skips the inner function and gives a different value.`,
      );
    },
  },
  {
    id: "f-endpoint-midpoint",
    skill: "Midpoint and endpoints",
    level: 1,
    make: (r) => {
      const mx = r.int(-6, 8);
      const my = r.int(-6, 8);
      let ax = r.int(-8, 8);
      const ay = r.int(-8, 8);
      while (ax === mx && ay === my) ax = r.int(-8, 8);
      const bx = 2 * mx - ax;
      const by = 2 * my - ay;
      must((ax + bx) / 2 === mx && (ay + by) / 2 === my, "midpoint");
      must(!(bx === ax && by === ay), "degenerate");
      return fin(
        `The midpoint of line segment AB is ${pt(mx, my)}. Point A is at ${pt(ax, ay)}. What are the coordinates of point B?`,
        pt(bx, by),
        [
          pt(mx - ax, my - ay),
          pt(ax + mx, ay + my),
          pt(2 * mx + ax, 2 * my + ay),
          pt(bx, ay),
          pt(bx + 1, by),
          pt(bx, by - 1),
        ],
        `The midpoint is the average of the endpoints, so each coordinate of B is twice the midpoint coordinate minus the coordinate of A, giving ${pt(bx, by)}. Subtracting the midpoint only once leaves out half of the segment.`,
      );
    },
  },
  {
    id: "f-arith-sum",
    skill: "Sum of an arithmetic series",
    level: 1,
    make: (r) => {
      const cnt = r.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      const a1 = r.int(1, 12);
      const d = r.int(1, 5);
      const an = a1 + (cnt - 1) * d;
      const S = arithSum(a1, d, cnt);
      must(S === (cnt * (a1 + an)) / 2, "sum");
      return fin(
        `An arithmetic sequence has ${cnt} terms. The first term is ${a1} and the last term is ${an}. What is the sum of all ${cnt} terms?`,
        n(S),
        [n(cnt * (a1 + an)), n((cnt / 2) * an), fr(a1 + an, 2), n(S + d)],
        `The sum equals the number of terms times the average of the first and last terms: ${cnt} · (${a1} + ${an})/2 = ${n(S)}. Leaving out the division by 2 doubles the total.`,
      );
    },
  },
  // ---------------------------------------------------------------- level 2
  {
    id: "f-geo-infinite",
    skill: "Infinite geometric series",
    level: 2,
    make: (r) => {
      const s = r.pick([1, -1]);
      const q = r.int(3, 6);
      const p = r.int(1, q - 1);
      const c = r.int(2, 9);
      const a = (q - s * p) * c;
      const total = q * c;
      must(a * q === total * (q - s * p), "series");
      return fin(
        `The first three terms of an infinite geometric series are ${n(a)}, ${fr(a * s * p, q)}, and ${fr(a * p * p, q * q)}. What is the sum of the infinite series?`,
        n(total),
        [fr(a * q, q + s * p), fr(a * (q - s * p), q), fr(a * q, s * p), n(a)],
        `The common ratio is ${fr(s * p, q)}, which has absolute value less than 1, so the sum is a/(1 − r) = ${n(a)}/(1 − (${fr(s * p, q)})) = ${n(total)}. Using 1 + r in the denominator is the error that comes from flipping the sign of r.`,
      );
    },
  },
  {
    id: "f-recursive",
    skill: "Recursive sequences",
    level: 2,
    make: (r) => {
      const m = r.int(2, 3);
      const c = nz(r, -5, 5);
      const a1 = r.int(1, 6);
      const k = r.int(4, 5);
      const t = [0, a1];
      for (let i = 2; i <= k + 1; i++) t.push(m * t[i - 1]! + c);
      const ans = t[k]!;
      let chk = a1;
      for (let i = 1; i < k; i++) chk = m * chk + c;
      must(chk === ans, "iterate");
      return fin(
        `A sequence is defined by a₁ = ${a1} and aₙ₊₁ = ${m}aₙ ${c < 0 ? "−" : "+"} ${Math.abs(c)} for n ≥ 1. What is the value of a${sub(k)}?`,
        n(ans),
        [n(t[k + 1]!), n(t[k - 1]!), n(m ** (k - 1) * a1 + c), n(a1 + (k - 1) * c)],
        `Apply the rule one step at a time: ${t
          .slice(1, k + 1)
          .map(n)
          .join(
            ", ",
          )}. The last of these is a${sub(k)} = ${n(ans)}. Adding the constant only once or stopping a step early produces other values.`,
      );
    },
  },
  {
    id: "f-log-expand",
    skill: "Logarithm properties",
    level: 2,
    make: (r) => {
      const b = r.pick([2, 3, 5]);
      const a = r.int(2, 4);
      const c = r.int(2, 3);
      const p = r.int(2, 6);
      const q = r.int(2, 6);
      const prod = r.int(0, 1) === 0;
      const ans = prod ? a * p + c * q : a * p - c * q;
      const L = `log${SUB[b]}`;
      const expr = prod ? `x${SUP[a]}y${SUP[c]}` : `x${SUP[a]} / y${SUP[c]}`;
      return fin(
        `For positive numbers x and y, ${L} x = ${p} and ${L} y = ${q}. What is the value of ${L} (${expr})?`,
        n(ans),
        [
          n(prod ? a * p - c * q : a * p + c * q),
          n(a * p * c * q),
          n(prod ? p + q : p - q),
          n(prod ? a * p + q : a * p - q),
        ],
        `The power rule moves each exponent in front of its logarithm, and the ${prod ? "product" : "quotient"} rule ${prod ? "adds" : "subtracts"} the results: ${a}(${p}) ${prod ? "+" : "−"} ${c}(${q}) = ${n(ans)}. Ignoring the exponents gives ${n(prod ? p + q : p - q)}.`,
      );
    },
  },
  {
    id: "f-circle-general",
    skill: "Circle equations",
    level: 2,
    make: (r) => {
      const h = nz(r, -6, 6);
      const k = nz(r, -6, 6);
      const R = r.int(2, 7);
      const B = -2 * h;
      const C = -2 * k;
      const D = R * R - h * h - k * k;
      must((-B / 2) ** 2 + (-C / 2) ** 2 + D === R * R, "radius");
      const eq = `x² + y² ${B < 0 ? "−" : "+"} ${Math.abs(B)}x ${C < 0 ? "−" : "+"} ${Math.abs(C)}y = ${n(D)}`;
      return fin(
        `The equation ${eq} describes a circle in the standard (x, y) coordinate plane. What are the coordinates of the center of the circle?`,
        pt(h, k),
        [pt(-h, -k), pt(B, C), pt(2 * h, 2 * k), pt(h, -k)],
        `Complete the square in x and in y: half of ${n(B)} gives ${n(-h)}, so (x ${sh(h)})², and half of ${n(C)} gives ${n(-k)}, so (y ${sh(k)})². The center is ${pt(h, k)}. Using the coefficients with their signs unchanged finds the wrong point.`,
      );
    },
  },
  {
    id: "f-parabola-focus",
    skill: "Parabolas by equation",
    level: 2,
    make: (r) => {
      const p = r.pick([1, -1]) * r.int(1, 6);
      const vertical = r.int(0, 1) === 0;
      const at = (t: number) => (vertical ? pt(0, t) : pt(t, 0));
      const eq = vertical ? `x² = ${n(4 * p)}y` : `y² = ${n(4 * p)}x`;
      return fin(
        `What are the coordinates of the focus of the parabola with equation ${eq} in the standard (x, y) coordinate plane?`,
        at(p),
        [at(4 * p), at(-p), at(2 * p), vertical ? pt(p, 0) : pt(0, p)],
        `A parabola ${vertical ? "x² = 4py" : "y² = 4px"} has its vertex at the origin and its focus ${p} units from the vertex along the axis. Dividing the coefficient ${n(4 * p)} by 4 gives ${n(p)}, so the focus is ${at(p)}. The coefficient itself is 4p, not p.`,
      );
    },
  },
  {
    id: "f-ellipse-axis",
    skill: "Ellipses by equation",
    level: 2,
    make: (r) => {
      const a = r.int(2, 9);
      let b = r.int(2, 9);
      while (b === a) b = r.int(2, 9);
      const major = r.int(0, 1) === 0;
      const big2 = Math.max(a, b);
      const small = Math.min(a, b);
      const ans = major ? 2 * big2 : 2 * small;
      const eq = `x²/${a * a} + y²/${b * b} = 1`;
      return fin(
        `In the standard (x, y) coordinate plane, an ellipse has the equation ${eq}. What is the length of its ${major ? "major" : "minor"} axis?`,
        n(ans),
        [
          n(major ? 2 * small : 2 * big2),
          n(major ? big2 : small),
          n(major ? big2 * big2 : small * small),
          n(major ? big2 + small : 2 * small + 2),
        ],
        `The denominators ${a * a} and ${b * b} are the squares of the semi-axes ${a} and ${b}. The ${major ? "major" : "minor"} axis is twice the ${major ? "larger" : "smaller"} one, which is ${n(ans)}. Reporting a semi-axis or a squared denominator forgets the doubling or the square root.`,
      );
    },
  },
  {
    id: "f-abs-intercepts",
    skill: "Absolute value functions",
    level: 2,
    make: (r) => {
      const a = r.pick([1, 2, 3]);
      const m = r.int(2, 7);
      const h = nz(r, -5, 5);
      const k = -a * m;
      must(a * Math.abs(h + m - h) + k === 0 && a * Math.abs(h - m - h) + k === 0, "zeros");
      const f = `f(x) = ${a === 1 ? "" : a}|x ${sh(h)}| ${k < 0 ? "−" : "+"} ${Math.abs(k)}`;
      return fin(
        `The graph of ${f} crosses the x-axis at two points in the standard (x, y) coordinate plane. What is the distance between those two points?`,
        n(2 * m),
        [n(m), n(a * m), n(2 * Math.abs(h)), n(2 * m + 2), n(2 * a * m)],
        `Setting f(x) = 0 gives |x ${sh(h)}| = ${m}, so the zeros are ${m} units on either side of ${n(h)}. They are ${n(2 * m)} apart. Using the constant ${n(Math.abs(k))} directly ignores the coefficient ${a}.`,
      );
    },
  },
  {
    id: "f-transform-point",
    skill: "Function transformations",
    level: 2,
    make: (r) => {
      const a = r.pick([-1, 2, -2, 3]);
      const h = nz(r, -5, 5);
      const k = nz(r, -6, 6);
      const p = nz(r, -7, 7);
      const q = nz(r, -7, 7);
      const gx = p - h;
      const gy = a * q + k;
      must(a * q + k === gy, "value");
      return fin(
        `The graph of y = f(x) in the standard (x, y) coordinate plane contains the point ${pt(p, q)}. The function g is defined by g(x) = ${co(a, `f(x ${h < 0 ? "−" : "+"} ${Math.abs(h)})`)} ${k < 0 ? "−" : "+"} ${Math.abs(k)}. Which of the following points must lie on the graph of y = g(x)?`,
        pt(gx, gy),
        [
          pt(p + h, gy),
          pt(gx, a * (q + k)),
          pt(gx, q + k),
          pt(gx, a * q - k),
          pt(gx + 1, gy),
          pt(gx, gy + 1),
        ],
        `The input of g that produces f's input ${n(p)} satisfies x ${h < 0 ? "−" : "+"} ${Math.abs(h)} = ${n(p)}, so x = ${n(gx)}. The output is ${n(a)}(${n(q)}) ${sgn(k).trim()} = ${n(gy)}. Shifting the input the wrong way or applying the multiplier before adding gives other points.`,
      );
    },
  },
  {
    id: "f-exp-same-base",
    skill: "Exponential equations",
    level: 2,
    make: (r) => {
      const base = r.pick([2, 3]);
      const [u, v] = r.shuffle([1, 2, 3]).slice(0, 2) as [number, number];
      let found: [number, number, number] | null = null;
      for (let tries = 0; tries < 80 && !found; tries++) {
        const x0 = nz(r, -4, 5);
        const s = nz(r, -3, 3);
        const num = u * s + (u - v) * x0;
        if (num % v !== 0) continue;
        const t = num / v;
        if (t === 0 || Math.abs(t) > 7) continue;
        found = [x0, s, t];
      }
      must(found !== null, "no clean values");
      const [x0, s, t] = found!;
      must(u * (x0 + s) === v * (x0 + t), "equation");
      const B1 = base ** u;
      const B2 = base ** v;
      return fin(
        `What value of x satisfies the equation ${B1}^(x ${s < 0 ? "−" : "+"} ${Math.abs(s)}) = ${B2}^(x ${t < 0 ? "−" : "+"} ${Math.abs(t)})?`,
        n(x0),
        [n(-x0), fr(t - s, u - v), fr(v * t + u * s, u - v), n(x0 + 1), n(x0 - 1)],
        `Write both sides with base ${base}: ${B1} = ${base}^${u} and ${B2} = ${base}^${v}, so ${u}(x ${sgn(s).trim()}) = ${v}(x ${sgn(t).trim()}). Solving gives x = ${n(x0)}. Setting the bases' exponents equal without distributing the multipliers leads to a different value.`,
      );
    },
  },
  {
    id: "f-perp-bisector",
    skill: "Perpendicular bisector",
    level: 2,
    make: (r) => {
      const w = r.int(1, 3);
      const s = nz(r, -3, 3);
      const u = w * s;
      const mx = r.int(-5, 6);
      const my = r.int(-5, 6);
      const A: [number, number] = [mx - u, my - w];
      const B: [number, number] = [mx + u, my + w];
      const m = -s;
      const c = my - m * mx;
      must((B[1] - A[1]) * m === -(B[0] - A[0]) && m * mx + c === my, "perpendicular");
      const eq = (a: number, b: number) => `y = ${lin(a, b)}`;
      return fin(
        `Line segment AB has endpoints A${pt(A[0], A[1])} and B${pt(B[0], B[1])}. Which of the following is an equation of the perpendicular bisector of AB?`,
        eq(m, c),
        [eq(s, my - s * mx), eq(m, A[1] - m * A[0]), eq(m, my), eq(m, c + 2), eq(m, c - 2)],
        `The slope of AB is ${fr(w, u)}, so a perpendicular line has slope ${n(m)}. It must pass through the midpoint ${pt(mx, my)}, which fixes the intercept at ${n(c)}. Using the slope of AB itself, or passing through an endpoint instead of the midpoint, fails one of those conditions.`,
      );
    },
  },
  {
    id: "f-triangle-area",
    skill: "Area from coordinates",
    level: 2,
    make: (r) => {
      const y0 = nz(r, -4, 4);
      const x1 = r.int(-6, 0);
      const base = r.int(2, 6) * 2;
      const x2 = x1 + base;
      const y3 = y0 + nz(r, -7, 7);
      const x3 = r.int(x1, x2);
      const hgt = Math.abs(y3 - y0);
      const area = (base * hgt) / 2;
      const shoe = Math.abs(x1 * (y0 - y3) + x2 * (y3 - y0) + x3 * (y0 - y0)) / 2;
      must(shoe === area, "shoelace");
      return fin(
        `In the standard (x, y) coordinate plane, a triangle has vertices at ${pt(x1, y0)}, ${pt(x2, y0)}, and ${pt(x3, y3)}. What is the area of the triangle, in square coordinate units?`,
        n(area),
        [n(base * hgt), fr(base * Math.abs(y3), 2), fr(base + hgt, 2), n(area + base)],
        `Two vertices share the line y = ${n(y0)}, so the base is ${base} and the height is the vertical distance ${hgt} from the third vertex. The area is ½(${base})(${hgt}) = ${n(area)}. Forgetting the ½ or measuring height from the x-axis gives larger or different values.`,
      );
    },
  },
  // ---------------------------------------------------------------- level 3
  {
    id: "f-arith-two-terms",
    skill: "Arithmetic series from two terms",
    level: 3,
    make: (r) => {
      const d = nz(r, -4, 6);
      const a1 = r.int(-5, 12);
      const pI = r.int(2, 4);
      const qI = r.int(pI + 3, pI + 5);
      const N = r.pick([8, 10, 12, 14]);
      const u = a1 + (pI - 1) * d;
      const v = a1 + (qI - 1) * d;
      must((v - u) % (qI - pI) === 0 && (v - u) / (qI - pI) === d, "difference");
      const S = arithSum(a1, d, N);
      must(S === (N * (2 * a1 + (N - 1) * d)) / 2, "sum");
      return fin(
        `In an arithmetic sequence, the ${ord(pI)} term is ${n(u)} and the ${ord(qI)} term is ${n(v)}. What is the sum of the first ${N} terms of the sequence?`,
        n(S),
        [
          n((N * (2 * u + (N - 1) * d)) / 2),
          n((N * (2 * a1 + (N - 1) * (v - u))) / 2),
          n(arithSum(a1, d, N - 1)),
          n(N * (a1 + a1 + (N - 1) * d)),
        ],
        `The ${qI - pI} steps between the two given terms add ${n(v - u)}, so the common difference is ${n(d)}. Then the first term is ${n(a1)}, and the sum of ${N} terms is ${N}/2 · (2(${n(a1)}) + ${N - 1}(${n(d)})) = ${n(S)}. Starting at the given term instead of the first term is a common slip.`,
      );
    },
  },
  {
    id: "f-geo-two-terms",
    skill: "Geometric sequences from two terms",
    level: 3,
    make: (r) => {
      const ratio = r.pick([2, 3]);
      const a1 = r.int(1, 5);
      const pI = r.int(1, 3);
      const qI = pI + 3;
      const tI = qI + r.int(1, 2);
      const T = (i: number) => a1 * ratio ** (i - 1);
      const u = T(pI);
      const v = T(qI);
      must(v === u * ratio ** 3, "ratio");
      const ans = T(tI);
      const R = v / u;
      return fin(
        `All terms of a geometric sequence are positive. The ${ord(pI)} term is ${big(u)} and the ${ord(qI)} term is ${big(v)}. What is the ${ord(tI)} term?`,
        big(ans),
        [
          big(v * R ** (tI - qI)),
          big(v * ratio ** (tI - qI + 1)),
          big(v + ((tI - qI) * (v - u)) / 3),
          big(v * ratio ** (tI - qI - 1)),
        ],
        `Going from the ${ord(pI)} term to the ${ord(qI)} term multiplies by r³ = ${big(v)}/${big(u)} = ${R}, so r = ${ratio}. The ${ord(tI)} term is ${big(v)} · ${ratio}^${tI - qI} = ${big(ans)}. Using ${R} as the ratio per step, or adding a constant gap, gives other numbers.`,
      );
    },
  },
  {
    id: "f-log-quadratic",
    skill: "Logarithmic equations",
    level: 3,
    make: (r) => {
      const b = r.pick([2, 3]);
      const a = r.int(b === 2 ? 2 : 1, b === 2 ? 4 : 3);
      const c = r.int(0, a - 1);
      const x = b ** a;
      const k = b ** a - b ** c;
      const m = a + c;
      must(x * (x - k) === b ** m && x > k, "log solution");
      const N = b ** m;
      const L = `log${SUB[b]}`;
      return fin(
        `What is the value of x that satisfies ${L} x + ${L} (x − ${k}) = ${m}?`,
        n(x),
        [n(k - x), n(x - k), n(N), n(m)],
        `Combine the logs: ${L} (x(x − ${k})) = ${m}, so x² − ${k}x = ${N}. This factors as (x − ${x})(x ${sgn(x - k).trim()}) = 0, giving x = ${x} or x = ${n(k - x)}. The negative root makes ${L} x undefined, so only x = ${x} works.`,
      );
    },
  },
  {
    id: "f-chord-length",
    skill: "Circles and lines",
    level: 3,
    make: (r) => {
      const [R, d, e] = r.pick([
        [5, 3, 4],
        [5, 4, 3],
        [10, 6, 8],
        [10, 8, 6],
        [13, 5, 12],
        [13, 12, 5],
        [15, 9, 12],
        [17, 8, 15],
        [25, 7, 24],
        [25, 15, 20],
      ] as [number, number, number][]);
      must(d * d + e * e === R * R, "triple");
      const h = r.int(-5, 5);
      const k = r.int(-5, 5);
      const vertical = r.int(0, 1) === 0;
      const side = r.pick([1, -1]);
      const line = vertical ? `x = ${n(h + side * d)}` : `y = ${n(k + side * d)}`;
      return fin(
        `In the standard (x, y) coordinate plane, a circle has the equation (x ${sh(h)})² + (y ${sh(k)})² = ${R * R}. The line ${line} intersects the circle at two points. What is the distance between those two points?`,
        n(2 * e),
        [n(e), n(2 * R), n(2 * d), n(2 * (R - d)), n(R * R - d * d)],
        `The line is ${d} units from the center, and the radius is ${R}. Half of the chord is √(${R}² − ${d}²) = ${e}, so the full chord is ${n(2 * e)}. Stopping at half the chord or using the diameter ignores the right triangle formed by the radius and the distance to the line.`,
      );
    },
  },
  {
    id: "f-ellipse-foci",
    skill: "Ellipses by equation",
    level: 3,
    make: (r) => {
      const [a, b, c] = r.pick([
        [5, 3, 4],
        [5, 4, 3],
        [10, 6, 8],
        [10, 8, 6],
        [13, 12, 5],
        [13, 5, 12],
        [17, 15, 8],
        [15, 12, 9],
        [25, 24, 7],
        [25, 20, 15],
      ] as [number, number, number][]);
      must(a * a - b * b === c * c, "triple");
      const horizontal = r.int(0, 1) === 0;
      const eq = horizontal ? `x²/${a * a} + y²/${b * b} = 1` : `x²/${b * b} + y²/${a * a} = 1`;
      return fin(
        `In the standard (x, y) coordinate plane, an ellipse has the equation ${eq}. What is the distance between the two foci of the ellipse?`,
        n(2 * c),
        [n(c), n(2 * a), n(c * c), n(2 * (a - b))],
        `For an ellipse with semi-axes ${a} and ${b}, the focal distance from the center satisfies c² = ${a}² − ${b}² = ${c * c}, so c = ${c}. The foci are 2c = ${n(2 * c)} apart. The value ${n(c * c)} is c² and ${c} is only half the separation.`,
      );
    },
  },
  {
    id: "f-exp-two-points",
    skill: "Exponential models",
    level: 3,
    make: (r) => {
      const [p, q] = r.pick([
        [2, 1],
        [3, 1],
        [3, 2],
        [4, 3],
        [5, 4],
      ] as [number, number][]);
      const c = r.int(4, 30);
      const A = c * q ** 4;
      const B = c * p * p * q * q;
      const ans = c * p ** 4;
      must((B * p * p) / (q * q) === ans && (A * p * p) / (q * q) === B, "growth");
      const [thing, unit] = r.pick([
        ["bacteria in a culture", "hours"],
        ["fish in a pond", "years"],
        ["views of a video", "days"],
        ["members of an online club", "months"],
      ]) as [string, string];
      return fin(
        `The number of ${thing} grows exponentially. There are ${big(A)} at the start and ${big(B)} after 2 ${unit}. How many will there be after 4 ${unit}?`,
        big(ans),
        [big(2 * B - A), big(2 * B), big((B * p) / q), big(A + B)],
        `Growth over each 2-${unit.slice(0, -1)} period multiplies the amount by ${big(B)}/${big(A)} = ${fr(p * p, q * q)}, so after 4 ${unit} the amount is ${big(B)} · ${fr(p * p, q * q)} = ${big(ans)}. Adding the same increase each period assumes linear growth, which gives a smaller number.`,
      );
    },
  },
  {
    id: "f-transform-vertex",
    skill: "Transformations of parabolas",
    level: 3,
    make: (r) => {
      const a = r.pick([1, 2, 3]);
      const h = nz(r, -6, 6);
      const k = nz(r, -6, 6);
      const overX = r.int(0, 1) === 0;
      const dx = nz(r, -5, 5);
      const dy = nz(r, -5, 5);
      const rx = overX ? h : -h;
      const ry = overX ? -k : k;
      const fx = rx + dx;
      const fy = ry + dy;
      const eq = `y = ${a === 1 ? "" : a}(x ${sh(h)})² ${k < 0 ? "−" : "+"} ${Math.abs(k)}`;
      const mv = `${Math.abs(dx)} unit${Math.abs(dx) === 1 ? "" : "s"} to the ${dx > 0 ? "right" : "left"} and ${Math.abs(dy)} unit${Math.abs(dy) === 1 ? "" : "s"} ${dy > 0 ? "up" : "down"}`;
      const ox = overX ? -h : h;
      const oy = overX ? k : -k;
      return fin(
        `The graph of ${eq} in the standard (x, y) coordinate plane is reflected across the ${overX ? "x" : "y"}-axis and then translated ${mv}. What are the coordinates of the vertex of the resulting graph?`,
        pt(fx, fy),
        [
          pt(h + dx, k + dy),
          pt(ox + dx, oy + dy),
          pt(rx - dx, ry + dy),
          pt(rx + dx, ry - dy),
          pt(h + dx, -k + dy),
        ],
        `The original vertex is ${pt(h, k)}. Reflecting across the ${overX ? "x" : "y"}-axis moves it to ${pt(rx, ry)}, and the translation then gives ${pt(fx, fy)}. The coefficient ${a} only changes the width, not the vertex.`,
      );
    },
  },
  {
    id: "f-rotate-translate",
    skill: "Rotations and translations",
    level: 3,
    make: (r) => {
      let a = nz(r, -7, 7);
      const b = nz(r, -7, 7);
      while (a === b || a === -b) a = nz(r, -7, 7);
      const ccw = r.int(0, 1) === 0;
      const dx = nz(r, -5, 5);
      const dy = nz(r, -5, 5);
      const [rx, ry] = ccw ? [-b, a] : [b, -a];
      const fx = rx + dx;
      const fy = ry + dy;
      const [wx, wy] = ccw ? [b, -a] : [-b, a];
      const mv = `${Math.abs(dx)} unit${Math.abs(dx) === 1 ? "" : "s"} ${dx > 0 ? "right" : "left"} and ${Math.abs(dy)} unit${Math.abs(dy) === 1 ? "" : "s"} ${dy > 0 ? "up" : "down"}`;
      return fin(
        `In the standard (x, y) coordinate plane, point P${pt(a, b)} is rotated 90° ${ccw ? "counterclockwise" : "clockwise"} about the origin, and its image is then moved ${mv}. What are the coordinates of the final image of P?`,
        pt(fx, fy),
        [
          pt(wx + dx, wy + dy),
          pt(rx, ry),
          pt(rx + dy, ry + dx),
          pt(a + dx, b + dy),
          pt(ry + dx, rx + dy),
        ],
        `A 90° ${ccw ? "counterclockwise" : "clockwise"} rotation sends (x, y) to ${ccw ? "(−y, x)" : "(y, −x)"}, so P moves to ${pt(rx, ry)}. Adding the move of ${n(dx)} horizontally and ${n(dy)} vertically gives ${pt(fx, fy)}. Rotating the opposite way gives ${pt(wx + dx, wy + dy)}.`,
      );
    },
  },
  {
    id: "f-sigma-range",
    skill: "Sums of arithmetic terms",
    level: 3,
    make: (r) => {
      const u = r.int(2, 5);
      const v = nz(r, -6, 6);
      const pI = r.int(2, 5);
      const qI = pI + r.int(3, 6);
      let S = 0;
      for (let i = pI; i <= qI; i++) S += u * i + v;
      const cntTerms = qI - pI + 1;
      must(S === (cntTerms * (u * pI + v + u * qI + v)) / 2, "range sum");
      const part = (lo: number, hi: number) => {
        let t = 0;
        for (let i = lo; i <= hi; i++) t += u * i + v;
        return t;
      };
      const term = `${u}k ${v < 0 ? "−" : "+"} ${Math.abs(v)}`;
      return fin(
        `What is the sum of the values of ${term} for every integer k from ${pI} through ${qI}, inclusive?`,
        n(S),
        [n(part(pI + 1, qI)), n(part(pI, qI - 1)), n(part(1, qI)), n(cntTerms * (u * qI + v))],
        `There are ${cntTerms} integers from ${pI} through ${qI}. The sum equals the count times the average of the first value ${n(u * pI + v)} and last value ${n(u * qI + v)}, which is ${n(S)}. Leaving out an end term, or starting from k = 1, changes the total.`,
      );
    },
  },
];
