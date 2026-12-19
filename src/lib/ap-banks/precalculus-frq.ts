import type { ApBank, ApFrq, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Precalculus free response. The four question types of the exam are covered twice each:
 * function concepts with a table, modeling a non-periodic context, modeling a periodic context, and
 * symbolic manipulations. Each question has parts A(i), A(ii), B and C worth about six points; all
 * numbers come from the seed and every key is computed in code.
 */

const mn = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
const fm = (x: number, d = 2) => {
  const v = Number(x.toFixed(d));
  return (v < 0 ? "−" : "") + Math.abs(v).toFixed(d);
};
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
  const g = gcd(n, d);
  const a = n / g;
  const b = d / g;
  const num = Math.abs(a) === 1 ? "π" : `${Math.abs(a)}π`;
  return `${a < 0 ? "−" : ""}${num}${b === 1 ? "" : `/${b}`}`;
};
const near = (a: number, b: number, tol = 1e-6) =>
  Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const chk = (a: number, b: number, where: string) => {
  if (!near(a, b)) throw new Error(`${where}: ${a} vs ${b}`);
};
const ev = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
const SUP = ["", "", "²", "³", "⁴"];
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
const sg = (k: number) => (k < 0 ? `− ${-k}` : `+ ${k}`);
const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide,
  sample,
});
type Q = Omit<ApFrq, "id">;
const tmpl = (id: string, skill: string, make: (r: ApRandom) => Q): ApFrqTemplate => ({ id, skill, make });
const tablePassage = (
  id: string,
  title: string,
  caption: string,
  headers: string[],
  rows: string[][],
  intro?: string,
): TrackPassage => ({ id, title, ...(intro ? { intro } : {}), table: { caption, headers, rows } });

function solveTrig(fn: (x: number) => number, value: number) {
  const ks: number[] = [];
  for (let k = 0; k < 24; k++) if (near(fn((k * Math.PI) / 12), value, 1e-9)) ks.push(k);
  return ks;
}

// ---------- Type 1: function concepts with a table ----------

const polyTable = tmpl("pref-poly-table", "Polynomial function concepts", (r) => {
  const a = r.int(1, 3);
  const b = r.int(1, 5);
  const c = r.int(-4, 8);
  const f = (x: number) => a * x ** 3 + b * x + c;
  const xs = [0, 1, 2, 3, 4];
  const arc13 = (f(3) - f(1)) / 2;
  chk(arc13, 13 * a + b, "arc 1..3");
  const arc02 = (f(2) - f(0)) / 2;
  const arc24 = (f(4) - f(2)) / 2;
  const m = r.int(1, 4);
  const k = f(m);
  const g4 = f(3) + 2;
  const gArc = (f(2) + 2 - (f(0) + 2)) / 2;
  chk(gArc, arc02, "shift rate");
  const stimulus = tablePassage(
    `pref-poly-${a}-${b}-${c}`,
    "A polynomial function",
    "Values of the increasing polynomial function f",
    ["x", ...xs.map(String)],
    [["f(x)", ...xs.map((x) => String(f(x)))]],
    "The function f is a polynomial function. Selected values of f are given in the table. The function f is increasing for all x in the table, and the function g is defined by g(x) = f(x − 1) + 2.",
  );
  return {
    skill: "Polynomial function concepts",
    title: "Rates of change from a table",
    stimulus,
    parts: [
      part("A(i)", "Find the average rate of change of f over the interval 1 ≤ x ≤ 3. Show the computation that leads to your answer.",
        [`1 point: the average rate of change is (f(3) − f(1))/(3 − 1) = (${f(3)} − ${f(1)})/2 = ${arc13}, with supporting work.`],
        `The average rate of change over 1 ≤ x ≤ 3 is (${f(3)} − ${f(1)})/(3 − 1) = ${f(3) - f(1)}/2 = ${arc13}.`),
      part("A(ii)", "Compare the average rates of change of f over the intervals 0 ≤ x ≤ 2 and 2 ≤ x ≤ 4. Based on the comparison, is the graph of f concave up or concave down on 0 ≤ x ≤ 4? Justify your answer.",
        [`1 point: computes both rates, ${arc02} on 0 ≤ x ≤ 2 and ${arc24} on 2 ≤ x ≤ 4.`, `1 point: concludes concave up, because the average rates of change over successive equal intervals are increasing (${arc02} < ${arc24}).`],
        `Over 0 ≤ x ≤ 2 the rate is (${f(2)} − ${f(0)})/2 = ${arc02}, and over 2 ≤ x ≤ 4 it is (${f(4)} − ${f(2)})/2 = ${arc24}. The rates increase over equal intervals, so f is concave up.`),
      part("B", `Because f is increasing, f is invertible. Find the value of f⁻¹(${k}). Explain how you know.`,
        [`1 point: f⁻¹(${k}) = ${m}, because f(${m}) = ${k}.`],
        `f⁻¹(${k}) = ${m}, because the table shows f(${m}) = ${k} and an inverse returns the input that produces that output.`),
      part("C", "Find g(4). Then explain why the average rate of change of g over 1 ≤ x ≤ 3 equals the average rate of change of f over 0 ≤ x ≤ 2.",
        [`1 point: g(4) = f(3) + 2 = ${f(3)} + 2 = ${g4}.`, `1 point: g shifts f right 1 and up 2, so the output change over 1 ≤ x ≤ 3 equals the output change of f over 0 ≤ x ≤ 2 and the interval widths are equal; both rates equal ${arc02}.`],
        `g(4) = f(3) + 2 = ${g4}. The graph of g is the graph of f moved right 1 and up 2, so g(3) − g(1) = f(2) − f(0) over an interval of the same width, and both rates are ${arc02}.`),
    ],
  };
});

const expTable = tmpl("pref-exp-table", "Exponential function concepts", (r) => {
  const A = r.int(2, 6);
  const b = r.pick([2, 3]);
  const xs = [0, 1, 2, 3, 4];
  const f = (x: number) => A * b ** x;
  const k = r.int(5, 7);
  const V = A * b ** k;
  const arc = (f(4) - f(0)) / 4;
  chk(arc, (A * (b ** 4 - 1)) / 4, "exp arc");
  chk(Math.log(V / A) / Math.log(b), k, "exp solve");
  const stimulus = tablePassage(
    `pref-exp-${A}-${b}`,
    "An exponential function",
    "Values of the function f",
    ["x", ...xs.map(String)],
    [["f(x)", ...xs.map((x) => String(f(x)))]],
    "Selected values of a function f are given in the table. The function f is exponential.",
  );
  return {
    skill: "Exponential function concepts",
    title: "An exponential function from a table",
    stimulus,
    parts: [
      part("A(i)", "Show that the table is consistent with f being an exponential function by using the output values.",
        [`1 point: shows the ratios of consecutive outputs are constant, f(1)/f(0) = f(2)/f(1) = ${b}.`],
        `The ratios f(1)/f(0) = ${f(1)}/${f(0)} = ${b} and f(2)/f(1) = ${f(2)}/${f(1)} = ${b} are equal, so equal input steps multiply the output by the same factor.`),
      part("A(ii)", "Write an expression for f(x) in the form f(x) = a·bˣ.",
        [`1 point: f(x) = ${A} · ${b}ˣ, with a = f(0) = ${A} and b = ${b}.`],
        `With f(0) = ${A} and a constant factor of ${b}, f(x) = ${A} · ${b}ˣ.`),
      part("B", "Find the average rate of change of f over the interval 0 ≤ x ≤ 4.",
        [`1 point: the setup (f(4) − f(0))/(4 − 0) = (${f(4)} − ${f(0)})/4.`, `1 point: the value ${frac(f(4) - f(0), 4)}.`],
        `The average rate of change is (f(4) − f(0))/4 = (${f(4)} − ${f(0)})/4 = ${frac(f(4) - f(0), 4)}.`),
      part("C", `Solve f(x) = ${V} exactly using logarithms.`,
        [`1 point: sets up ${b}ˣ = ${V / A} and writes x = log${b === 2 ? "₂" : "₃"}(${V / A}).`, `1 point: x = ${k}.`],
        `Dividing both sides by ${A} gives ${b}ˣ = ${V / A}, so x = log base ${b} of ${V / A}, which equals ${k}.`),
    ],
  };
});

// ---------- Type 2: modeling a non-periodic context ----------

const growthModel = tmpl("pref-growth-model", "Exponential modeling", (r) => {
  const a = r.pick([200, 250, 300, 400, 500]);
  const rate = r.pick([1.08, 1.12, 1.15, 1.2]);
  const T = 4;
  const v = Math.round(a * rate ** T);
  const b = Math.pow(v / a, 1 / T);
  const bs = fm(b, 3);
  const P = (t: number) => a * Math.pow(Number(bs), t);
  const t10 = P(10);
  const dbl = Math.log(2) / Math.log(Number(bs));
  chk(P(dbl), 2 * a, "doubling");
  const who = r.pick([
    { what: "number of bacteria, in thousands,", where: "in a culture", unit: "hours" },
    { what: "number of subscribers", where: "to a streaming channel", unit: "months" },
  ]);
  const stimulus = tablePassage(
    `pref-growth-${a}-${v}`,
    "Growth data",
    `The ${who.what} ${who.where} at two times`,
    [`t (${who.unit})`, "0", String(T)],
    [["P(t)", String(a), String(v)]],
    `The ${who.what} ${who.where} is modeled by an exponential function P, where t is the time in ${who.unit} since the first measurement. Two values of P are given in the table.`,
  );
  return {
    skill: "Modeling a non-periodic context",
    title: "An exponential growth model",
    stimulus,
    parts: [
      part("A(i)", `Use the two values in the table to find an exponential model P(t) = a·bᵗ. Round b to three decimal places.`,
        [`1 point: a = P(0) = ${a} and the equation ${a}·b^${T} = ${v}.`, `1 point: b = (${v}/${a})^(1/${T}) ≈ ${bs}, giving P(t) = ${a}(${bs})ᵗ.`],
        `Since P(0) = ${a}, a = ${a}. Then ${a}·b^${T} = ${v}, so b = (${v}/${a})^(1/${T}) ≈ ${bs}, and P(t) = ${a}(${bs})ᵗ.`),
      part("A(ii)", `Interpret the value of b in the context of the situation.`,
        [`1 point: each ${who.unit.slice(0, -1)} the quantity is multiplied by about ${bs}, an increase of about ${fm((Number(bs) - 1) * 100, 1)}% per ${who.unit.slice(0, -1)}.`],
        `The value ${bs} means that for each additional ${who.unit.slice(0, -1)} the quantity is multiplied by about ${bs}, an increase of about ${fm((Number(bs) - 1) * 100, 1)}%.`),
      part("B", `Use your model to estimate P(10). Then give one reason that the model may not be reliable for much larger values of t.`,
        [`1 point: P(10) = ${a}(${bs})¹⁰ ≈ ${fm(t10, 0)}.`, "1 point: a valid limitation, such as that unlimited exponential growth is unrealistic because resources or space become limited."],
        `P(10) = ${a}(${bs})¹⁰ ≈ ${fm(t10, 0)}. The model may fail for large t because real growth is limited by resources, so the quantity cannot keep multiplying forever.`),
      part("C", `According to the model, how long does it take for the quantity to double from its initial value? Give your answer to two decimal places.`,
        [`1 point: sets up ${a}(${bs})ᵗ = ${2 * a}, or (${bs})ᵗ = 2, and takes a logarithm: t = ln 2 / ln(${bs}).`, `1 point: t ≈ ${fm(dbl, 2)} ${who.unit}.`],
        `Solve (${bs})ᵗ = 2 to get t = ln 2 / ln ${bs}, which is about ${fm(dbl, 2)} ${who.unit}.`),
    ],
  };
});

const logModel = tmpl("pref-log-model", "Logarithmic modeling", (r) => {
  const a = r.int(12, 40);
  const b = r.int(5, 15);
  const L = (x: number) => a + b * Math.log10(x);
  const k = r.int(4, 5);
  const target = a + k * b;
  const arc1 = (L(100) - L(10)) / 90;
  const arc2 = (L(1000) - L(100)) / 900;
  chk(arc1, b / 90, "log arc");
  const what = r.pick([
    { y: "the perceived loudness level L, in decibels,", x: "the sound intensity x, in units of a reference value" },
    { y: "the score L of a test taker", x: "the number x of hours of practice" },
  ]);
  const stimulus = tablePassage(
    `pref-log-${a}-${b}`,
    "A logarithmic model",
    "Two measured values",
    ["x", "1", "100"],
    [["L(x)", String(L(1)), String(L(100))]],
    `${what.y[0]!.toUpperCase() + what.y.slice(1)} as a function of ${what.x}, is modeled by L(x) = a + b·log₁₀(x). Two measured values of L are shown in the table.`,
  );
  return {
    skill: "Modeling a non-periodic context",
    title: "A logarithmic model",
    stimulus,
    parts: [
      part("A(i)", "Use the table to find the value of a.",
        [`1 point: a = L(1) = ${a}, since log₁₀(1) = 0.`],
        `Because log₁₀(1) = 0, L(1) = a, and the table gives L(1) = ${a}, so a = ${a}.`),
      part("A(ii)", "Use the table to find the value of b.",
        [`1 point: ${a} + b·log₁₀(100) = ${L(100)}, so 2b = ${L(100) - a} and b = ${b}.`],
        `Since log₁₀(100) = 2, ${a} + 2b = ${L(100)}, so 2b = ${L(100) - a} and b = ${b}.`),
      part("B", "Find L(1000). Then compare the average rate of change of L over 10 ≤ x ≤ 100 with the average rate of change over 100 ≤ x ≤ 1000, and explain what the comparison says about the model.",
        [`1 point: L(1000) = ${a} + 3(${b}) = ${L(1000)}.`, `1 point: the rates are ${fm(arc1, 3)} and ${fm(arc2, 3)}; the rate decreases over successive intervals, so L increases at a decreasing rate.`],
        `L(1000) = ${a} + ${b}(3) = ${L(1000)}. The average rate over 10 ≤ x ≤ 100 is ${b}/90 ≈ ${fm(arc1, 3)}, and over 100 ≤ x ≤ 1000 it is ${b}/900 ≈ ${fm(arc2, 3)}, so the model increases at a decreasing rate.`),
      part("C", `For what value of x does the model give L(x) = ${target}?`,
        [`1 point: ${a} + ${b}·log₁₀(x) = ${target}, so log₁₀(x) = ${k}.`, `1 point: x = 10^${k} = ${10 ** k}.`],
        `Set ${a} + ${b}·log₁₀(x) = ${target}, so log₁₀(x) = ${k} and x = 10^${k} = ${10 ** k}.`),
    ],
  };
});

// ---------- Type 3: modeling a periodic context ----------

const tideModel = tmpl("pref-tide-model", "Sinusoidal modeling", (r) => {
  const hh = r.pick([3, 6, 9]);
  const t1 = r.int(1, 4);
  const A = r.int(2, 6);
  const D = A + r.int(2, 8);
  const h = (t: number) => A * Math.cos((Math.PI * (t - t1)) / hh) + D;
  const tq = t1 + hh / 3;
  chk(h(tq), D + A / 2, "tide quarter");
  const t2 = t1 + hh;
  const bs = piFrac(1, hh);
  const stimulus: TrackPassage = {
    id: `pref-tide-${hh}-${t1}-${A}-${D}`,
    title: "Water depth at a pier",
    paragraphs: [
      `The depth of the water at the end of a pier, in feet, is modeled by a sinusoidal function h of time t, in hours after 6:00 a.m. The depth is greatest, ${D + A} feet, when t = ${t1}. The next time the depth is least, ${D - A} feet, is when t = ${t2}.`,
    ],
  };
  return {
    skill: "Modeling a periodic context",
    title: "A sinusoidal model of depth",
    stimulus,
    parts: [
      part("A(i)", "Find the amplitude and the midline value of h.",
        [`1 point: amplitude ${A} = (${D + A} − ${D - A})/2 and midline value ${D} = (${D + A} + ${D - A})/2.`],
        `The amplitude is (${D + A} − ${D - A})/2 = ${A} and the midline is at the average, (${D + A} + ${D - A})/2 = ${D} feet.`),
      part("A(ii)", "Find the period of h, in hours.",
        [`1 point: the maximum and the next minimum are half a cycle apart, so the period is 2(${t2} − ${t1}) = ${2 * hh} hours.`],
        `A maximum at t = ${t1} and the next minimum at t = ${t2} are half a period apart, so the period is 2(${hh}) = ${2 * hh} hours.`),
      part("B", "Write an expression for h(t) of the form a·cos(b(t − c)) + d.",
        [`1 point: a = ${A} and d = ${D}.`, `1 point: b = 2π/${2 * hh} = ${bs} and c = ${t1}, so h(t) = ${A} cos((${bs})(t − ${t1})) + ${D}.`],
        `With amplitude ${A}, midline ${D}, period ${2 * hh} so b = ${bs}, and a maximum at t = ${t1}, h(t) = ${A} cos((${bs})(t − ${t1})) + ${D}.`),
      part("C", `After the maximum depth, at what time t is the depth first equal to ${D + A / 2} feet? Use your model.`,
        [`1 point: ${A} cos((${bs})(t − ${t1})) + ${D} = ${D + A / 2} gives cos((${bs})(t − ${t1})) = 1/2, so (${bs})(t − ${t1}) = π/3.`, `1 point: t = ${t1} + ${hh / 3} = ${tq}.`],
        `Solving gives cos((${bs})(t − ${t1})) = 1/2, so (${bs})(t − ${t1}) = π/3, which means t − ${t1} = ${hh / 3} and t = ${tq}.`),
    ],
  };
});

const seasonModel = tmpl("pref-season-model", "Sinusoidal modeling", (r) => {
  const s = r.int(1, 5);
  const A = r.pick([6, 9, 12, 15, 18]);
  const M = r.int(40, 65);
  const D = (t: number) => A * Math.sin((Math.PI / 6) * (t - s)) + M;
  const rate = (D(s + 3) - D(s)) / 3;
  chk(rate, A / 3, "season rate");
  const stimulus: TrackPassage = {
    id: `pref-season-${s}-${A}-${M}`,
    title: "Average monthly temperature",
    paragraphs: [
      `The average temperature in a city, in degrees Fahrenheit, is modeled by D(t) = ${A} sin((π/6)(t − ${s})) + ${M}, where t is the number of months since January 1, for 0 ≤ t ≤ 12.`,
    ],
  };
  return {
    skill: "Modeling a periodic context",
    title: "A sinusoidal temperature model",
    stimulus,
    parts: [
      part("A(i)", "Find the maximum and minimum values of D according to the model.",
        [`1 point: the maximum is ${M} + ${A} = ${M + A} and the minimum is ${M} − ${A} = ${M - A} degrees.`],
        `Since the sine function ranges from −1 to 1, D ranges from ${M} − ${A} = ${M - A} to ${M} + ${A} = ${M + A} degrees.`),
      part("A(ii)", "Find the period of D and interpret it in the context of the situation.",
        [`1 point: the period is 2π/(π/6) = 12 months, so the temperature pattern repeats every year.`],
        `The period is 2π divided by π/6, which is 12 months, so the temperature pattern repeats every year.`),
      part("B", `Find the time t in 0 ≤ t < 12 at which the temperature is equal to the midline value ${M} and is increasing.`,
        [`1 point: sin((π/6)(t − ${s})) = 0, so t − ${s} = 0 or 6, giving t = ${s} or t = ${s + 6}.`, `1 point: chooses t = ${s}, because the sine function is increasing as its input passes 0.`],
        `Setting ${A} sin((π/6)(t − ${s})) + ${M} = ${M} gives t = ${s} or t = ${s + 6}. The temperature is increasing at t = ${s}, where the sine input crosses zero upward.`),
      part("C", `Find the average rate of change of D over ${s} ≤ t ≤ ${s + 3}, and interpret it in context.`,
        [`1 point: D(${s}) = ${M} and D(${s + 3}) = ${M + A}.`, `1 point: the rate is ${A}/3 = ${frac(A, 3)} degrees per month, the average warming rate over those three months.`],
        `D(${s}) = ${M} and D(${s + 3}) = ${M + A}, so the average rate of change is ${A}/3 = ${frac(A, 3)} degrees per month, which is how fast the temperature rises on average over these three months.`),
    ],
  };
});

// ---------- Type 4: symbolic manipulations ----------

const expLogSymbolic = tmpl("pref-exp-log-symbolic", "Exponential and logarithmic manipulation", (r) => {
  const b = r.pick([2, 3]);
  const e = r.int(3, 5);
  const m = r.pick([2, 3]);
  const x0 = r.int(1, 3);
  const k = e - m * x0;
  const A = r.pick([2, 3, 5]);
  const V = A * b ** e;
  const n = r.int(2, 3);
  const N = b ** n;
  const pairs: [number, number][] = [];
  for (let u = 1; u * u < N; u++) if (N % u === 0) pairs.push([u, N / u]);
  const [u, v] = r.pick(pairs);
  const d = v - u;
  const ca = r.pick([2, 3, 4]);
  const cc = r.pick([-5, -3, 2, 4]);
  const sub = b === 2 ? "₂" : "₃";
  const lin = `${m}x ${sg(k)}`;
  chk(Math.log(v) / Math.log(b) + Math.log(v - d) / Math.log(b), n, "log eq");
  return {
    skill: "Symbolic manipulations",
    title: "Exponential and logarithmic equations",
    parts: [
      part("A(i)", `Solve ${A}·${b}^(${lin}) = ${V}. First rewrite the equation so that each side is a power of ${b}, and write the resulting equation in x.`,
        [`1 point: divides by ${A} to get ${b}^(${lin}) = ${b ** e} = ${b}^${e}, and equates exponents: ${lin} = ${e}.`],
        `Dividing by ${A} gives ${b}^(${lin}) = ${b ** e}, which is ${b}^${e}, so the exponents are equal: ${lin} = ${e}.`),
      part("A(ii)", "Find the solution of the equation in part A(i).",
        [`1 point: x = ${x0}.`],
        `Solving ${lin} = ${e} gives ${m}x = ${e - k}, so x = ${x0}.`),
      part("B", `Solve log${sub}(x) + log${sub}(x − ${d}) = ${n}. Justify why any solution you reject is not valid.`,
        [`1 point: combines to x(x − ${d}) = ${N} and solves x² − ${d}x − ${N} = 0, giving x = ${v} or x = ${mn(-u)}.`, `1 point: rejects x = ${mn(-u)} because the logarithm of a negative number is not defined, so x = ${v}.`],
        `The sum of logarithms is log${sub}(x(x − ${d})), so x(x − ${d}) = ${N} and (x − ${v})(x + ${u}) = 0. The value ${mn(-u)} makes the arguments negative, so the only solution is x = ${v}.`),
      part("C", `The function f is defined by f(x) = ${ca}·${b}ˣ ${sg(cc)}. Find an expression for the inverse function f⁻¹(x).`,
        [`1 point: sets y = ${ca}·${b}ˣ ${sg(cc)} and isolates the exponential, ${b}ˣ = (y ${sg(-cc)})/${ca}.`, `1 point: f⁻¹(x) = log${sub}((x ${sg(-cc)})/${ca}).`],
        `Writing y = ${ca}·${b}ˣ ${sg(cc)} and solving gives ${b}ˣ = (y ${sg(-cc)})/${ca}, so x = log${sub}((y ${sg(-cc)})/${ca}), and f⁻¹(x) = log${sub}((x ${sg(-cc)})/${ca}).`),
    ],
  };
});

const polyTrigSymbolic = tmpl("pref-poly-trig-symbolic", "Polynomial and trigonometric manipulation", (r) => {
  const [k, u, v] = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3) as [number, number, number];
  const w = r.pick([5, -5, 6, -6]);
  const co = [1, -(k + u + v), k * u + k * v + u * v, -k * u * v];
  const p = (x: number) => ev(co, x);
  chk(p(k), 0, "factor");
  const quad = [1, -(u + v), u * v];
  const fn = r.pick(["sin", "cos"]);
  const f = fn === "sin" ? Math.sin : Math.cos;
  const c2 = r.pick([1, -1, 0]);
  const s1 = solveTrig(f, 0.5);
  const s2 = solveTrig(f, c2);
  const sols = [...s1, ...s2].sort((x, y) => x - y);
  const eqc = [2, -(1 + 2 * c2), c2];
  const txt = `2 ${fn}²x ${sg(eqc[1]!)} ${fn} x ${sg(eqc[2]!)}`.replace(/ \+ 0$/, "");
  const solTxt = sols.map((q) => piFrac(q, 12)).join(", ");
  const factored = `(2 ${fn} x − 1)(${fn} x ${c2 === 0 ? "" : sg(-c2)})`.replace(" )", ")");
  return {
    skill: "Symbolic manipulations",
    title: "Polynomial and trigonometric equations",
    intro: `The polynomial function p is defined by p(x) = ${px(co)}.`,
    parts: [
      part("A(i)", `Find the remainder when p(x) is divided by x ${w < 0 ? "+" : "−"} ${Math.abs(w)}.`,
        [`1 point: the remainder is p(${w}) = ${p(w)}, with supporting work such as synthetic division.`],
        `By the remainder theorem the remainder is p(${w}) = ${p(w)}.`),
      part("A(ii)", `Show that x ${k < 0 ? "+" : "−"} ${Math.abs(k)} is a factor of p(x).`,
        [`1 point: shows p(${k}) = 0 (or a remainder of 0 in division), so x ${k < 0 ? "+" : "−"} ${Math.abs(k)} is a factor.`],
        `Evaluating gives p(${k}) = 0, so the remainder on division by x ${k < 0 ? "+" : "−"} ${Math.abs(k)} is zero and it is a factor.`),
      part("B", "Find all zeros of p. Show the quotient that remains after dividing out the known factor.",
        [`1 point: the quotient is ${px(quad)}.`, `1 point: the zeros are ${[k, u, v].sort((x, y) => x - y).join(", ")}.`],
        `Dividing p(x) by x ${k < 0 ? "+" : "−"} ${Math.abs(k)} leaves ${px(quad)}, which factors as (x ${sg(-u)})(x ${sg(-v)}), so the zeros are ${[k, u, v].sort((x, y) => x - y).join(", ")}.`),
      part("C", `Find all solutions of ${txt} = 0 on the interval 0 ≤ x < 2π.`,
        [`1 point: factors the equation as ${factored} = 0, so ${fn} x = 1/2 or ${fn} x = ${c2}.`, `1 point: the solutions are x = ${solTxt}.`],
        `Factoring gives ${factored} = 0, so ${fn} x = 1/2 or ${fn} x = ${c2}, and on 0 ≤ x < 2π the solutions are x = ${solTxt}.`),
    ],
  };
});

export const PRECALCULUS_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [polyTable, expTable, growthModel, logModel, tideModel, seasonModel, expLogSymbolic, polyTrigSymbolic],
};
