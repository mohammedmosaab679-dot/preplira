import type { ApBank, ApFrq, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

/**
 * AP Statistics free response. Each question has four parts and is scored in points the way the
 * real rubric scores a question (E/P/I components written out as points). All data are invented
 * and seeded; every key, interval and probability below is computed in code.
 */

// ---------- numerics ----------

const fm = (x: number, d = 2) => {
  const v = Number(x.toFixed(d));
  return (v < 0 ? "−" : "") + Math.abs(v).toFixed(d);
};
const pv = (p: number) => (p < 0.0005 ? "< 0.001" : p.toFixed(3));

function lg(z: number) {
  const c = [
    76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155,
    0.1208650973866179e-2, -0.5395239384953e-5,
  ];
  let y = z;
  let tmp = z + 5.5;
  tmp -= (z + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (const k of c) ser += k / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / z);
}
function normCdf(z: number) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erf = 1 - poly * Math.exp(-x * x);
  return z >= 0 ? 0.5 + erf / 2 : 0.5 - erf / 2;
}
const zTail = (z: number) => 1 - normCdf(Math.abs(z));
function tTail(t: number, df: number) {
  const a = Math.abs(t);
  const n = 2000;
  const h = a / n;
  const c = Math.exp(lg((df + 1) / 2) - lg(df / 2)) / Math.sqrt(df * Math.PI);
  const f = (x: number) => c * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
  let s = f(0) + f(a);
  for (let i = 1; i < n; i++) s += f(i * h) * (i % 2 ? 4 : 2);
  return Math.max(0, 0.5 - (s * h) / 3);
}
function tCrit(conf: number, df: number) {
  const target = (1 - conf) / 2;
  let lo = 0;
  let hi = 40;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (tTail(mid, df) > target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
function chiTail(x: number, df: number) {
  const a = df / 2;
  const hx = x / 2;
  let term = 1 / a;
  let sum = term;
  for (let n = 1; n < 400; n++) {
    term *= hx / (a + n);
    sum += term;
  }
  return Math.max(0, 1 - sum * Math.exp(-hx + a * Math.log(hx) - lg(a)));
}
const Z_STAR: Record<number, number> = { 0.9: 1.645, 0.95: 1.96, 0.99: 2.576 };
function choose(n: number, k: number) {
  let v = 1;
  for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i;
  return v;
}
const binom = (n: number, k: number, p: number) => choose(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
const L = ["(a)", "(b)", "(c)", "(d)"];
const part = (i: number, prompt: string, guide: string[], sample: string): ApFrqPart => ({
  label: L[i]!,
  prompt,
  guide,
  sample,
});
const pct = (x: number, d = 1) => `${fm(x * 100, d)}%`;

type Q = Omit<ApFrq, "id">;
const tmpl = (id: string, skill: string, make: (r: ApRandom) => Q): ApFrqTemplate => ({ id, skill, make });

// ---------- 1. regression computer output ----------

const REG_CTX = [
  { x: "hours of tutoring per month", xu: "hours", y: "final exam score", yu: "points", xr: [2, 14], a: [40, 52], b: [200, 340], s: [28, 55], who: "students in a large school district" },
  { x: "age of the car", xu: "years", y: "resale price", yu: "thousand dollars", xr: [1, 10], a: [28, 36], b: [-240, -140], s: [9, 20], who: "used cars of one model sold at auctions" },
  { x: "daily high temperature", xu: "degrees F", y: "cones sold at a shop", yu: "cones", xr: [60, 95], a: [-60, -30], b: [250, 450], s: [120, 260], who: "summer days at one ice cream shop" },
  { x: "seasonal rainfall", xu: "inches", y: "crop yield", yu: "bushels per acre", xr: [12, 40], a: [20, 40], b: [200, 350], s: [40, 90], who: "farms in one county" },
];

const regOutput = tmpl("staf-regression-output", "Regression analysis", (r) => {
  const c = r.pick(REG_CTX);
  const n = r.int(12, 22);
  const df = n - 2;
  const b = r.int(c.b[0]!, c.b[1]!) / 100;
  const a = r.int(c.a[0]!, c.a[1]!) + r.int(0, 9) / 10;
  const se = Number((Math.abs(b) / r.int(6, 12)).toFixed(3));
  const t = b / se;
  const rsq = (t * t) / (t * t + df);
  const sres = r.int(c.s[0]!, c.s[1]!) / 10;
  const sea = Number((Math.abs(a) / (r.int(12, 18) / 10)).toFixed(2));
  const ta = a / sea;
  const pa = 2 * tTail(ta, df);
  const x0 = r.int(c.xr[0]! + 1, c.xr[1]! - 1);
  const pred = a + b * x0;
  const obs = Number((pred + r.pick([-1, 1]) * (r.int(8, 22) / 10) * sres).toFixed(1));
  const resid = obs - pred;
  const ts = tCrit(0.95, df);
  const lo = b - ts * se;
  const hi = b + ts * se;
  const dir = b > 0 ? "increases" : "decreases";
  const eq = `ŷ = ${fm(a, 1)} ${b < 0 ? "−" : "+"} ${fm(Math.abs(b), 2)}x`;
  const stimulus = {
    id: "staf-regout",
    title: "Linear regression output",
    intro: `A researcher studied ${n} observations of ${c.who}. Let x be the ${c.x} (${c.xu}) and y the ${c.y} (${c.yu}). Plots of the data showed a linear pattern with no outliers, and the residual plot showed no pattern.`,
    table: {
      caption: `Regression of ${c.y} on ${c.x}`,
      headers: ["Predictor", "Coef", "SE Coef", "T", "P"],
      rows: [
        ["Constant", fm(a, 2), fm(sea, 2), fm(ta, 2), pa < 0.0005 ? "< 0.001" : fm(pa, 3)],
        ["x", fm(b, 2), fm(se, 3), fm(t, 2), "< 0.001"],
      ],
    },
    paragraphs: [`S = ${fm(sres, 1)}    R-Sq = ${fm(rsq * 100, 1)}%    n = ${n}`],
  };
  return {
    skill: "Regression analysis",
    title: `${c.y[0]!.toUpperCase()}${c.y.slice(1)} and ${c.x}`,
    stimulus,
    parts: [
      part(0, `Interpret the slope of the least-squares regression line in the context of the study.`,
        [`1 point: states that for each one-unit increase in the ${c.x} (x, in ${c.xu}) the predicted ${c.y} ${dir} by about ${fm(Math.abs(b), 2)} ${c.yu}, using "predicted" or "on average" and the context.`],
        `For each one-unit increase in the ${c.x}, the predicted ${c.y} ${dir} by about ${fm(Math.abs(b), 2)} ${c.yu} on average.`),
      part(1, `A ${c.who.split(" ")[0]!} observation has x = ${x0} and an actual ${c.y} of ${fm(obs, 1)}. Calculate the predicted value and the residual for this observation.`,
        [`1 point: predicted value ŷ = ${fm(a, 2)} ${b < 0 ? "−" : "+"} ${fm(Math.abs(b), 2)}(${x0}) = ${fm(pred, 2)}.`, `1 point: residual = actual − predicted = ${fm(obs, 1)} − ${fm(pred, 2)} = ${fm(resid, 2)}, with the sign kept.`],
        `The regression line is ${eq}. At x = ${x0} the prediction is ${fm(pred, 2)}. The observed value is ${fm(obs, 1)}, so the residual is ${fm(obs, 1)} − ${fm(pred, 2)} = ${fm(resid, 2)} ${c.yu}.`),
      part(2, `Interpret the value of R-Sq in the context of the study.`,
        [`1 point: about ${fm(rsq * 100, 1)}% of the variation in ${c.y} is explained by (or accounted for by) the linear relationship with ${c.x}.`],
        `About ${fm(rsq * 100, 1)}% of the variation in ${c.y} is accounted for by the linear regression on ${c.x}.`),
      part(3, `Construct and interpret a 95% confidence interval for the slope of the population regression line. (The conditions for inference have been checked.)`,
        [`1 point: identifies the t procedure for a slope with df = ${df} and t* ≈ ${fm(ts, 3)}.`, `1 point: correct interval b ± t*·SE = ${fm(b, 2)} ± ${fm(ts, 3)}(${fm(se, 3)}) = (${fm(lo, 3)}, ${fm(hi, 3)}).`, `1 point: interprets in context: 95% confident that the true mean change in ${c.y} per one-unit increase in ${c.x} is between ${fm(lo, 3)} and ${fm(hi, 3)} ${c.yu}.`],
        `With df = ${df}, t* = ${fm(ts, 3)}. The interval is ${fm(b, 2)} ± ${fm(ts, 3)}(${fm(se, 3)}), which is (${fm(lo, 3)}, ${fm(hi, 3)}). We are 95% confident that the true mean change in ${c.y} for each one-unit increase in ${c.x} is between ${fm(lo, 3)} and ${fm(hi, 3)} ${c.yu}.`),
    ],
  };
});

// ---------- 2. regression from summary statistics ----------

const SUM_CTX = [
  { x: "weekly hours of sleep", y: "reaction time", yu: "milliseconds", s: -1, xm: [48, 56], xs: [3, 6], ym: [280, 340], ys: [18, 40], who: "adult volunteers in a sleep study" },
  { x: "height of a player", y: "points per game", yu: "points", s: 1, xm: [72, 78], xs: [2, 4], ym: [10, 16], ys: [3, 6], who: "players in a college league" },
  { x: "daily minutes of screen time", y: "hours of sleep per night", yu: "hours", s: -1, xm: [150, 240], xs: [30, 70], ym: [6, 8], ys: [1, 2], who: "teenagers surveyed at several schools" },
  { x: "number of practice problems done", y: "quiz score", yu: "points", s: 1, xm: [30, 50], xs: [8, 16], ym: [70, 82], ys: [6, 12], who: "students in a statistics course" },
];

const regSummary = tmpl("staf-regression-summary", "Exploring two-variable data", (r) => {
  const c = r.pick(SUM_CTX);
  const n = r.int(20, 60);
  const xm = r.int(c.xm[0]!, c.xm[1]!);
  const xs = r.int(c.xs[0]! * 10, c.xs[1]! * 10) / 10;
  const ym = r.int(c.ym[0]! * 10, c.ym[1]! * 10) / 10;
  const ys = r.int(c.ys[0]! * 10, c.ys[1]! * 10) / 10;
  const rr = c.s * r.pick([0.55, 0.65, 0.72, 0.8, 0.86, 0.9]);
  const b = Number(((rr * ys) / xs).toFixed(3));
  const a = Number((ym - b * xm).toFixed(2));
  const lo = xm - 2 * xs;
  const hi = xm + 2 * xs;
  const outside = r.pick([true, false]);
  const x0 = outside ? Math.round(hi + xs * 1.5) : Math.round(xm + (r.pick([-1, 1]) * xs) / 2);
  const pred = a + b * x0;
  const dirw = b > 0 ? "positive" : "negative";
  const stimulus = {
    id: "staf-regsum",
    title: "Summary statistics",
    intro: `Data were collected on ${n} individuals (${c.who}). The variable x is the ${c.x}; y is the ${c.y} (${c.yu}). The scatterplot showed a linear pattern.`,
    table: {
      caption: "Summary statistics",
      headers: ["Variable", "Mean", "Standard deviation"],
      rows: [["x", fm(xm, 1), fm(xs, 1)], ["y", fm(ym, 1), fm(ys, 1)], ["Correlation r", fm(rr, 2), "—"]],
    },
    paragraphs: [`The smallest and largest x values in the data were ${fm(lo, 0)} and ${fm(hi, 0)}.`],
  };
  return {
    skill: "Exploring two-variable data",
    title: `Predicting ${c.y} from ${c.x}`,
    stimulus,
    parts: [
      part(0, `Use the summary statistics to find the equation of the least-squares regression line for predicting y from x.`,
        [`1 point: slope b = r·(s_y / s_x) = ${fm(rr, 2)}(${fm(ys, 1)} / ${fm(xs, 1)}) ≈ ${fm(b, 3)}.`, `1 point: intercept a = ȳ − b·x̄ = ${fm(ym, 1)} − (${fm(b, 3)})(${fm(xm, 1)}) ≈ ${fm(a, 2)}, and the equation ŷ = ${fm(a, 2)} + ${fm(b, 3)}x written with x and ŷ.`],
        `The slope is ${fm(rr, 2)}(${fm(ys, 1)}/${fm(xs, 1)}) = ${fm(b, 3)}. The intercept is ${fm(ym, 1)} − (${fm(b, 3)})(${fm(xm, 1)}) = ${fm(a, 2)}. So ŷ = ${fm(a, 2)} + (${fm(b, 3)})x.`),
      part(1, `Interpret the slope in context and describe the direction of the association.`,
        [`1 point: for each one-unit increase in the ${c.x}, the predicted ${c.y} changes by ${fm(b, 3)} ${c.yu} (a ${dirw} association).`],
        `The association is ${dirw}: each one-unit increase in the ${c.x} is associated with a predicted change of ${fm(b, 3)} ${c.yu} in ${c.y}.`),
      part(2, `Predict the ${c.y} for an individual with x = ${x0}. Comment on whether you trust the prediction.`,
        [`1 point: prediction ŷ = ${fm(a, 2)} + (${fm(b, 3)})(${x0}) ≈ ${fm(pred, 2)}.`, outside ? `1 point: notes that x = ${x0} is beyond the x values in the data (${fm(lo, 0)} to ${fm(hi, 0)}), so this is extrapolation and may be unreliable.` : `1 point: notes that x = ${x0} lies within the x values in the data (${fm(lo, 0)} to ${fm(hi, 0)}), so this is interpolation and the prediction is reasonable.`],
        `The prediction is ŷ = ${fm(a, 2)} + (${fm(b, 3)})(${x0}) = ${fm(pred, 2)}. ${outside ? `Because ${x0} is outside the observed x values, this extrapolation may be unreliable.` : `Because ${x0} is inside the observed x values, interpolation makes this prediction reasonable.`}`),
      part(3, `One more individual is added whose x value is far above the others and whose y value is far from the line. Describe how this point is likely to change r and the slope, and explain why.`,
        [`1 point: states that the slope changes (pulled toward the new point) and that |r| will probably decrease because the point does not follow the pattern.`, `1 point: explains that a point with an extreme x value has high leverage and, being far from the line, is influential, so it pulls the line and adds scatter around it.`],
        `The new point has high leverage and lies far from the pattern, so it is influential: the line will be pulled toward it and the slope will change, and the correlation will weaken (|r| decreases) because the points fit a line less closely.`),
    ],
  };
});

// ---------- 3. one-variable data ----------

const ONE_CTX = [
  { v: "commute time", u: "minutes", A: "Route A", B: "Route B", adds: "a new traffic light that adds" },
  { v: "time to finish a puzzle", u: "minutes", A: "the morning group", B: "the afternoon group", adds: "a rule change that adds a penalty of" },
  { v: "waiting time at a clinic", u: "minutes", A: "Clinic A", B: "Clinic B", adds: "a new check-in step that adds" },
];

const oneVar = tmpl("staf-one-variable", "Exploring one-variable data", (r) => {
  const c = r.pick(ONE_CTX);
  const med = r.int(24, 40);
  const h1 = r.int(3, 5);
  const h2 = r.int(5, 8);
  const q1 = med - h1;
  const q3 = med + h2;
  const iqr = q3 - q1;
  const fenceHi = q3 + 1.5 * iqr;
  const outlier = r.pick([true, false]);
  const max = outlier ? Math.ceil(fenceHi) + r.int(2, 9) : Math.floor(fenceHi) - r.int(1, 3);
  const min = q1 - r.int(4, 8);
  const meanA = med + r.int(1, 3) + r.pick([0, 0.5]);
  const sdA = r.int(55, 90) / 10;
  const medB = med + r.int(-5, 6);
  const g = r.int(2, 3);
  const q1B = medB - g;
  const q3B = medB + g;
  const minB = q1B - r.int(3, 5);
  const maxB = q3B + r.int(3, 5);
  const meanB = medB + r.pick([-0.5, 0, 0.5]);
  const sdB = r.int(30, 45) / 10;
  const add = r.int(3, 8);
  const tA = Math.round(meanA + (r.int(10, 25) / 10) * sdA);
  let tB = Math.round(meanB + (r.int(10, 25) / 10) * sdB);
  const zA = (tA - meanA) / sdA;
  let zB = (tB - meanB) / sdB;
  if (Math.abs(zA - zB) < 0.25) {
    tB += 2;
    zB = (tB - meanB) / sdB;
  }
  const lower = q1 - 1.5 * iqr;
  const iqrB = q3B - q1B;
  const stimulus = {
    id: "staf-onevar",
    title: `${c.v[0]!.toUpperCase()}${c.v.slice(1)} for two groups`,
    intro: `Researchers recorded the ${c.v} (${c.u}) for random samples from ${c.A} and ${c.B}.`,
    table: {
      caption: `Summary of ${c.v} (${c.u})`,
      headers: ["Statistic", c.A, c.B],
      rows: [
        ["Minimum", String(min), String(minB)],
        ["First quartile", String(q1), String(q1B)],
        ["Median", String(med), String(medB)],
        ["Third quartile", String(q3), String(q3B)],
        ["Maximum", String(max), String(maxB)],
        ["Mean", fm(meanA, 1), fm(meanB, 1)],
        ["Standard deviation", fm(sdA, 1), fm(sdB, 1)],
      ],
    },
  };
  return {
    skill: "Exploring one-variable data",
    title: `Comparing ${c.v} for two groups`,
    stimulus,
    parts: [
      part(0, `Use the 1.5 × IQR rule to determine whether the maximum value for ${c.A} is an outlier. Show your work.`,
        [`1 point: IQR = ${q3} − ${q1} = ${iqr} and upper fence Q3 + 1.5(IQR) = ${q3} + ${fm(1.5 * iqr, 1)} = ${fm(fenceHi, 1)}.`, `1 point: compares ${max} with the fence and concludes the maximum ${outlier ? "is an outlier because it is above the fence" : "is not an outlier because it is below the fence"}.`],
        `IQR = ${iqr}, so the upper fence is ${q3} + 1.5(${iqr}) = ${fm(fenceHi, 1)}. The maximum ${max} is ${outlier ? "above" : "below"} that value, so it ${outlier ? "is" : "is not"} an outlier.`),
      part(1, `Compare the distributions of ${c.v} for the two groups in terms of center and spread. Use the statistics in the table.`,
        [`1 point: compares center with numbers (median ${med} for ${c.A} vs ${medB} for ${c.B}; the typical value is ${med > medB ? "higher" : med < medB ? "lower" : "about the same"} for ${c.A}).`, `1 point: compares spread with numbers (IQR ${iqr} vs ${iqrB}; standard deviation ${fm(sdA, 1)} vs ${fm(sdB, 1)}), noting that ${c.A} is more variable. May also note that ${c.A} is right-skewed because its mean ${fm(meanA, 1)} exceeds its median ${med}.`],
        `The median for ${c.A} is ${med} versus ${medB} for ${c.B}. The spread is larger for ${c.A} (IQR ${iqr}, SD ${fm(sdA, 1)}) than for ${c.B} (IQR ${iqrB}, SD ${fm(sdB, 1)}). Its mean is above its median, which suggests right skew.`),
      part(2, `Suppose ${c.adds} ${add} ${c.u} to every value for ${c.A}. Find the new mean, standard deviation and IQR for ${c.A}.`,
        [`1 point: new mean ${fm(meanA, 1)} + ${add} = ${fm(meanA + add, 1)}.`, `1 point: the standard deviation stays ${fm(sdA, 1)} and the IQR stays ${iqr}, because adding a constant shifts the data without changing spread.`],
        `The new mean is ${fm(meanA, 1)} + ${add} = ${fm(meanA + add, 1)}. Adding a constant does not change spread, so the standard deviation is still ${fm(sdA, 1)} and the IQR is still ${iqr}.`),
      part(3, `A value of ${tA} ${c.u} was observed for ${c.A} and a value of ${tB} ${c.u} for ${c.B}. Calculate the z-score for each and say which observation is longer relative to its own group.`,
        [`1 point: z-scores z = (value − mean)/SD: (${tA} − ${fm(meanA, 1)})/${fm(sdA, 1)} = ${fm(zA, 2)} and (${tB} − ${fm(meanB, 1)})/${fm(sdB, 1)} = ${fm(zB, 2)}.`, `1 point: concludes the ${zA > zB ? c.A : c.B} observation is relatively longer because its z-score is larger (more standard deviations above its group mean).`],
        `The z-scores are ${fm(zA, 2)} for ${c.A} and ${fm(zB, 2)} for ${c.B}. The ${zA > zB ? c.A : c.B} value has the larger z-score, so it is longer relative to its own group.`),
    ],
  };
});

// ---------- 4. stratified sampling ----------

const STRATA_CTX = [
  { pop: "students at Lincoln High School", noun: "students", strata: ["freshmen", "sophomores", "juniors", "seniors"], goal: "a proposed change to the school start time" },
  { pop: "employees at a regional company", noun: "employees", strata: ["manufacturing", "sales", "engineering", "administration"], goal: "a new remote-work policy" },
  { pop: "residents of a retirement community", noun: "residents", strata: ["Building A", "Building B", "Building C", "Building D"], goal: "changes to the dining hall menu" },
];
const BIAS = [
  { plan: (n: number) => `post an online survey link and use the first ${n} people who respond`, bias: "voluntary response bias", why: "people with strong opinions are more likely to respond, so the sample would overrepresent them" },
  { plan: (n: number) => `survey the first ${n} people who walk through the main entrance on Monday morning`, bias: "convenience sampling (undercoverage) bias", why: "people who do not arrive then have no chance of being chosen and may hold different opinions" },
];

const stratified = tmpl("staf-stratified-sampling", "Collecting data", (r) => {
  const c = r.pick(STRATA_CTX);
  const shares = r.pick([[20, 25, 30, 25], [10, 30, 35, 25], [15, 25, 35, 25], [20, 20, 30, 30], [30, 20, 25, 25], [25, 35, 25, 15]]);
  const N = 100 * r.int(8, 15);
  const n = 20 * r.int(2, 5);
  const sizes = shares.map((s) => (s * N) / 100);
  const alloc = shares.map((s) => (s * n) / 100);
  const b = r.pick(BIAS);
  const k = r.int(0, 3);
  const stimulus = {
    id: "staf-strata",
    title: "Sampling plan",
    intro: `A researcher wants to estimate the proportion of the ${N.toLocaleString("en-US")} ${c.noun} (${c.pop}) who favor ${c.goal}. The population is divided into four groups, and the researcher plans to select a sample of ${n} ${c.noun}.`,
    table: { caption: "Population by group", headers: ["Group", ...c.strata], rows: [["Number of " + c.noun, ...sizes.map(String)]] },
  };
  return {
    skill: "Collecting data",
    title: "Designing a stratified sample",
    stimulus,
    parts: [
      part(0, `The researcher decides to use a stratified random sample with proportional allocation. Determine how many ${c.noun} should be selected from each group.`,
        [`1 point: uses proportional allocation, sample size × group share (for example ${n} × ${sizes[0]}/${N}).`, `1 point: correct allocation ${alloc.join(", ")} (total ${n}).`],
        `Each group gets ${n} times its share of the population: ${c.strata.map((s, i) => `${s} ${alloc[i]}`).join(", ")}. These total ${n}.`),
      part(1, `Describe a method for randomly selecting the ${alloc[k]} ${c.noun} from the ${c.strata[k]} group.`,
        [`1 point: lists or numbers all ${sizes[k]} members of the ${c.strata[k]} group.`, `1 point: uses a random mechanism (random number generator or table) to select ${alloc[k]} different labels without replacement, ignoring repeats.`],
        `Number the ${sizes[k]} members of ${c.strata[k]} from 1 to ${sizes[k]}. Use a random number generator to pick ${alloc[k]} different numbers, skipping repeats, and select those members.`),
      part(2, `A different researcher proposes to ${b.plan(n)}. Identify the main type of bias in this plan and explain how it could affect the results.`,
        [`1 point: identifies ${b.bias}.`, `1 point: explains in context that ${b.why}.`],
        `This plan has ${b.bias}: ${b.why}, so the sample would not represent all ${c.noun}.`),
      part(3, `Give one advantage of the stratified random sample over a simple random sample of ${n} ${c.noun}.`,
        [`1 point: states that stratifying guarantees every group is represented in the right proportion and, if the groups differ in opinion, gives a more precise estimate (less variability) than a simple random sample.`],
        `A stratified sample guarantees each group appears in proportion to its size, which reduces variability in the estimate when the groups have different opinions.`),
    ],
  };
});

// ---------- 5. experimental design ----------

const EXP_CTX = [
  { u: "plots of land", t: ["Fertilizer A", "Fertilizer B", "Fertilizer C"], bv: "soil type", bl: ["clay", "sandy", "loam"], resp: "corn yield (bushels per plot)", tn: "fertilizers", pop: "farms in the region" },
  { u: "volunteers with high blood pressure", t: ["Diet plan 1", "Diet plan 2"], bv: "age group", bl: ["under 40", "40 to 59", "60 and over"], resp: "drop in systolic blood pressure after 8 weeks", tn: "diet plans", pop: "adults with high blood pressure" },
  { u: "classrooms", t: ["Method X", "Method Y", "Method Z"], bv: "grade level", bl: ["grade 3", "grade 4", "grade 5"], resp: "mean reading score at the end of the term", tn: "reading methods", pop: "elementary classrooms in the district" },
];

const experiment = tmpl("staf-experiment-design", "Collecting data", (r) => {
  const c = r.pick(EXP_CTX);
  const k = c.t.length;
  const per = c.bl.map(() => k * r.int(2, 4));
  const total = per.reduce((s, v) => s + v, 0);
  const j = r.int(0, 2);
  const stimulus = {
    id: "staf-exp",
    title: "Planning an experiment",
    intro: `A research team will compare ${k} ${c.tn} (${c.t.join(", ")}) using ${total} ${c.u}. The response variable is the ${c.resp}. The team knows that ${c.bv} is strongly related to the response.`,
    table: { caption: `Available ${c.u} by ${c.bv}`, headers: [c.bv[0]!.toUpperCase() + c.bv.slice(1), ...c.bl], rows: [["Number of " + c.u, ...per.map(String)]] },
  };
  return {
    skill: "Collecting data",
    title: "Randomized block design",
    stimulus,
    parts: [
      part(0, `Describe a randomized block design for this experiment, including how the ${c.u} are assigned to treatments.`,
        [`1 point: uses ${c.bv} to form blocks (${c.bl.join(", ")}).`, `1 point: within each block, randomly assigns the ${c.u} to the ${k} treatments in equal numbers (for example ${per[j]! / k} of the ${per[j]} ${c.bl[j]} ${c.u} to each treatment) using a random mechanism.`],
        `Form blocks by ${c.bv}. Within each block, randomly assign equal numbers of ${c.u} to each treatment; for example, label the ${per[j]} ${c.bl[j]} ${c.u} 1 to ${per[j]}, use a random number generator to pick ${per[j]! / k} for each of ${c.t.join(", ")}, and repeat in the other blocks.`),
      part(1, `Explain the purpose of blocking on ${c.bv} in this experiment.`,
        [`1 point: blocking removes the variability in the ${c.resp} that is due to ${c.bv}, so treatments are compared within similar ${c.u} and differences between treatments are easier to detect.`],
        `Blocking on ${c.bv} separates out the variation in ${c.resp} caused by ${c.bv}, so treatments are compared among similar ${c.u}, which makes real treatment differences easier to see.`),
      part(2, `Explain why random assignment within each block is important.`,
        [`1 point: random assignment makes the treatment groups similar in other variables (known and unknown) and prevents bias, so differences in the response can be attributed to the treatments rather than confounding variables.`],
        `Random assignment spreads other variables, including ones not measured, evenly across the treatment groups, so confounding is avoided and any difference in the response can be attributed to the treatments.`),
      part(3, `Suppose the results show a difference in the response among the ${c.tn} that is too large to attribute to chance. What type of conclusion is justified, and to what group may it be generalized?`,
        [`1 point: concludes that the treatments caused the difference, because of random assignment in an experiment.`, `1 point: generalization is limited to ${c.u} like those in the experiment, because the ${c.u} were not randomly selected from the ${c.pop} (random selection would be needed to generalize).`],
        `Because treatments were randomly assigned, we can conclude the ${c.tn} caused the difference. The ${c.u} were not randomly selected from the ${c.pop}, so the conclusion applies only to ${c.u} like these.`),
    ],
  };
});

// ---------- 6. discrete random variable ----------

const RV_CTX = [
  { game: "a carnival game", noun: "prize", unit: "dollars" },
  { game: "an arcade claw game", noun: "payout", unit: "dollars" },
  { game: "a raffle booth", noun: "prize", unit: "dollars" },
];

const randomVariable = tmpl("staf-random-variable", "Probability and random variables", (r) => {
  const c = r.pick(RV_CTX);
  const vals = r.pick([[0, 2, 5, 10], [0, 1, 4, 9], [0, 3, 6, 12], [0, 2, 6, 15], [0, 5, 10, 20]]);
  const p0 = r.int(40, 58);
  const p1 = r.int(15, 28);
  const p2 = r.int(8, 14);
  const p3 = 100 - p0 - p1 - p2;
  const pr = [p0, p1, p2, p3].map((v) => v / 100);
  const miss = r.int(1, 3);
  const cost = r.int(1, 3);
  const mean = vals.reduce((s, v, i) => s + v * pr[i]!, 0);
  const varr = vals.reduce((s, v, i) => s + (v - mean) ** 2 * pr[i]!, 0);
  const sd = Math.sqrt(varr);
  const net = mean - cost;
  const stimulus = {
    id: "staf-rv",
    title: "Probability distribution",
    intro: `In ${c.game}, a player pays $${cost} to play once. Let X be the ${c.noun} (in ${c.unit}) the player wins on one play. The probability distribution of X is shown; one probability is missing.`,
    table: {
      caption: `Distribution of X (${c.unit})`,
      headers: ["x", ...vals.map(String)],
      rows: [["P(X = x)", ...pr.map((p, i) => (i === miss ? "?" : fm(p, 2)))]],
    },
  };
  const e2 = fm(2 * mean, 2);
  const sd2 = Math.sqrt(2) * sd;
  return {
    skill: "Probability and random variables",
    title: `Expected ${c.noun} in ${c.game}`,
    stimulus,
    parts: [
      part(0, `Find the missing probability in the table.`,
        [`1 point: ${fm(pr[miss]!, 2)}, found by subtracting the other probabilities from 1.`],
        `The probabilities must sum to 1, so the missing value is 1 minus the other three, which is ${fm(pr[miss]!, 2)}.`),
      part(1, `Calculate the mean and standard deviation of X.`,
        [`1 point: mean μ_X = Σ x·P(x) = ${fm(mean, 2)}.`, `1 point: standard deviation σ_X = √Σ(x − μ)²·P(x) = √${fm(varr, 4)} ≈ ${fm(sd, 3)}.`],
        `The mean is Σ x·P(x) = ${fm(mean, 2)}. The variance is Σ(x − ${fm(mean, 2)})²·P(x) = ${fm(varr, 4)}, so the standard deviation is about ${fm(sd, 3)} ${c.unit}.`),
      part(2, `Let Y = X − ${cost} be the player's net gain. Find the mean and standard deviation of Y, and interpret the mean in context.`,
        [`1 point: μ_Y = ${fm(mean, 2)} − ${cost} = ${fm(net, 2)} and σ_Y = σ_X ≈ ${fm(sd, 3)} (subtracting a constant does not change spread).`, `1 point: interprets: in the long run a player ${net < 0 ? "loses" : "gains"} about $${fm(Math.abs(net), 2)} per play on average.`],
        `The mean of Y is ${fm(mean, 2)} − ${cost} = ${fm(net, 2)} and the standard deviation stays ${fm(sd, 3)}. In the long run, a player ${net < 0 ? "loses" : "gains"} about $${fm(Math.abs(net), 2)} per play on average.`),
      part(3, `A player plays twice. Assuming the plays are independent, find the mean and standard deviation of the total ${c.noun} won in the two plays.`,
        [`1 point: mean of the total = 2(${fm(mean, 2)}) = ${e2}.`, `1 point: standard deviation = √(σ² + σ²) = √(2·${fm(varr, 4)}) ≈ ${fm(sd2, 3)}, using independence (variances add).`],
        `The mean total is 2(${fm(mean, 2)}) = ${e2}. Because the plays are independent, variances add, so the standard deviation is √(2 × ${fm(varr, 4)}) ≈ ${fm(sd2, 3)}.`),
    ],
  };
});

// ---------- 7. binomial ----------

const BIN_CTX = [
  { sc: "a basketball player attempts free throws", s: "makes the shot", p: [0.6, 0.65, 0.7, 0.75, 0.8], ev: "free throws made", who: "player" },
  { sc: "a seed company plants seeds from a large lot", s: "germinates", p: [0.8, 0.85, 0.9], ev: "seeds that germinate", who: "seed" },
  { sc: "an assembly line produces circuit boards", s: "passes inspection", p: [0.7, 0.75, 0.85, 0.9], ev: "boards that pass inspection", who: "board" },
];

const binomialFrq = tmpl("staf-binomial", "Probability and random variables", (r) => {
  const c = r.pick(BIN_CTX);
  const p = r.pick(c.p);
  const n = r.int(12, 18);
  const mu = n * p;
  const sd = Math.sqrt(n * p * (1 - p));
  const k = Math.round(mu) + r.int(-1, 0);
  const m = Math.min(n, Math.round(mu) + r.int(1, 2));
  const pk = binom(n, k, p);
  let atLeast = 0;
  for (let i = m; i <= n; i++) atLeast += binom(n, i, p);
  const below = 1 - atLeast;
  return {
    skill: "Probability and random variables",
    title: "Counting successes",
    intro: `Consider ${c.sc}. Each independent trial ${c.s.replace(/s$/, "s")} with probability ${p}. A sample of ${n} trials is observed, and X is the number of ${c.ev}.`,
    parts: [
      part(0, `Explain why X can be modeled with a binomial distribution, and give its parameters.`,
        [`1 point: gives the binomial conditions in context (two outcomes per trial: success or failure; fixed number of trials n = ${n}; trials independent; the same probability ${p} on every trial).`, `1 point: states n = ${n} and p = ${p}.`],
        `Each trial has two outcomes, there are a fixed ${n} trials, the trials are independent, and the chance of success stays ${p}, so X is binomial with n = ${n} and p = ${p}.`),
      part(1, `Write an expression and calculate the probability that exactly ${k} of the ${n} trials are successes.`,
        [`1 point: correct expression P(X = ${k}) = C(${n}, ${k})(${p})^${k}(${fm(1 - p, 2)})^${n - k}.`, `1 point: correct value ≈ ${fm(pk, 4)}.`],
        `P(X = ${k}) = C(${n}, ${k})(${p})^${k}(${fm(1 - p, 2)})^${n - k} ≈ ${fm(pk, 4)}.`),
      part(2, `Find the mean and standard deviation of X and interpret the mean.`,
        [`1 point: mean np = ${n}(${p}) = ${fm(mu, 2)} and standard deviation √(np(1 − p)) = √(${n}(${p})(${fm(1 - p, 2)})) ≈ ${fm(sd, 3)}.`, `1 point: interprets: over many samples of ${n} trials, the number of successes averages about ${fm(mu, 2)}.`],
        `The mean is ${n}(${p}) = ${fm(mu, 2)} and the standard deviation is √(${n}(${p})(${fm(1 - p, 2)})) ≈ ${fm(sd, 3)}. In the long run samples of ${n} trials average about ${fm(mu, 2)} successes.`),
      part(3, `Calculate the probability that at least ${m} of the ${n} trials are successes, and show how you got it.`,
        [`1 point: sets up P(X ≥ ${m}) = 1 − P(X ≤ ${m - 1}) or the sum of P(X = x) for x = ${m} to ${n}.`, `1 point: correct value ≈ ${fm(atLeast, 4)}.`],
        `P(X ≥ ${m}) = 1 − P(X ≤ ${m - 1}) = 1 − ${fm(below, 4)} = ${fm(atLeast, 4)}.`),
    ],
  };
});

// ---------- 8. two-way table probability ----------

const TWO_CTX = [
  { rows: ["Juniors", "Seniors"], cols: ["Bus", "Car", "Walk"], what: "usual way of getting to school", n: "students" },
  { rows: ["Urban", "Rural"], cols: ["Support", "Oppose", "Undecided"], what: "opinion on a proposed library bond", n: "voters" },
  { rows: ["Online shoppers", "In-store shoppers"], cols: ["Rarely", "Sometimes", "Often"], what: "how often they return purchases", n: "shoppers" },
];

const twoWay = tmpl("staf-two-way-probability", "Probability and random variables", (r) => {
  const c = r.pick(TWO_CTX);
  let t: number[][] = [];
  for (let tries = 0; tries < 50; tries++) {
    t = [0, 1].map(() => [0, 1, 2].map(() => r.int(14, 60)));
    const N = t.flat().reduce((s, v) => s + v, 0);
    const col0 = t[0]![0]! + t[1]![0]!;
    if (t[0]![0]! * N !== col0 * (t[0]![0]! + t[0]![1]! + t[0]![2]!)) break;
  }
  const rowT = t.map((row) => row.reduce((s, v) => s + v, 0));
  const colT = [0, 1, 2].map((j) => t[0]![j]! + t[1]![j]!);
  const N = rowT[0]! + rowT[1]!;
  const j = r.int(0, 2);
  const pRow = rowT[0]! / N;
  const pCond = t[0]![j]! / rowT[0]!;
  const pCol = colT[j]! / N;
  const cell = t[0]![j]!;
  const two = (cell * (cell - 1)) / (N * (N - 1));
  const notJ = (rowT[1]! - t[1]![j]!) / (N - colT[j]!);
  const stimulus = {
    id: "staf-twoway",
    title: "Two-way table",
    intro: `A survey of ${N} ${c.n} recorded each person's group and ${c.what}.`,
    table: {
      caption: "Counts",
      headers: ["", ...c.cols, "Total"],
      rows: [[c.rows[0]!, ...t[0]!.map(String), String(rowT[0])], [c.rows[1]!, ...t[1]!.map(String), String(rowT[1])], ["Total", ...colT.map(String), String(N)]],
    },
  };
  const ind = Math.abs(pCond - pCol) < 1e-9;
  return {
    skill: "Probability and random variables",
    title: "Conditional probability and independence",
    stimulus,
    parts: [
      part(0, `If one person from the survey is selected at random, find the probability that the person is in the "${c.rows[0]}" group, and the probability the person is in the "${c.rows[0]}" group given a response of "${c.cols[j]}".`,
        [`1 point: P(${c.rows[0]}) = ${rowT[0]}/${N} ≈ ${fm(pRow, 4)}.`, `1 point: P(${c.rows[0]} | ${c.cols[j]}) = ${cell}/${colT[j]} ≈ ${fm(cell / colT[j]!, 4)}, using the column total as the denominator.`],
        `P(${c.rows[0]}) = ${rowT[0]}/${N} ≈ ${fm(pRow, 4)}. Given "${c.cols[j]}", the denominator is the ${colT[j]} people in that column, so the probability is ${cell}/${colT[j]} ≈ ${fm(cell / colT[j]!, 4)}.`),
      part(1, `Are the events "${c.rows[0]}" and a response of "${c.cols[j]}" independent? Justify your answer with probabilities.`,
        [`1 point: computes P(${c.cols[j]} | ${c.rows[0]}) = ${cell}/${rowT[0]} ≈ ${fm(pCond, 4)} and P(${c.cols[j]}) = ${colT[j]}/${N} ≈ ${fm(pCol, 4)}.`, `1 point: concludes the events ${ind ? "are independent because the two probabilities are equal" : "are not independent because the two probabilities are not equal"}.`],
        `P(${c.cols[j]} | ${c.rows[0]}) = ${fm(pCond, 4)} while P(${c.cols[j]}) = ${fm(pCol, 4)}. These ${ind ? "are equal, so the events are independent" : "are not equal, so the events are not independent"}.`),
      part(2, `Two different people are selected at random from the survey (without replacement). Find the probability that both are in the "${c.rows[0]}" group and gave a response of "${c.cols[j]}".`,
        [`1 point: setup (${cell}/${N})(${cell - 1}/${N - 1}), adjusting the second factor for no replacement.`, `1 point: correct value ≈ ${fm(two, 4)}.`],
        `The first person qualifies with probability ${cell}/${N}; then ${cell - 1} of ${N - 1} remain, so the probability is (${cell}/${N})(${cell - 1}/${N - 1}) ≈ ${fm(two, 4)}.`),
      part(3, `Given that a selected person did not respond "${c.cols[j]}", find the probability the person is in the "${c.rows[1]}" group.`,
        [`1 point: ${rowT[1]! - t[1]![j]!}/${N - colT[j]!} ≈ ${fm(notJ, 4)}, with the people who did not respond "${c.cols[j]}" as the denominator.`],
        `${N - colT[j]!} people did not respond "${c.cols[j]}", and ${rowT[1]! - t[1]![j]!} of them are in the "${c.rows[1]}" group, so the probability is about ${fm(notJ, 4)}.`),
    ],
  };
});

// ---------- 9. one-proportion z-test ----------

const OP_CTX = [
  { pop: "adult residents of a large city", does: "support a proposed bike-lane program", pn: "residents", claim: "A city council member claims that", p0: [0.4, 0.5, 0.6] },
  { pop: "phones produced by a factory", does: "have a screen defect", pn: "phones", claim: "The factory manager claims that", p0: [0.05, 0.08, 0.1] },
  { pop: "high school students in a state", does: "own a car", pn: "students", claim: "A state report claims that", p0: [0.2, 0.3, 0.35] },
];
const ALT = [
  { s: "greater than", sym: ">", tail: 1 },
  { s: "less than", sym: "<", tail: -1 },
  { s: "different from", sym: "≠", tail: 0 },
];

const oneProp = tmpl("staf-one-proportion-test", "Inference for proportions", (r) => {
  const c = r.pick(OP_CTX);
  const alt = r.pick(ALT);
  let out: Q | null = null;
  for (let tries = 0; tries < 60 && !out; tries++) {
    const p0 = r.pick(c.p0);
    const n = r.int(25, 60) * 10 * (p0 < 0.15 ? 2 : 1);
    const z0 = r.pick([-1, 1]) * (r.int(12, 31) / 10);
    const x = Math.round(n * (p0 + z0 * Math.sqrt((p0 * (1 - p0)) / n)));
    const ph = x / n;
    const z = (ph - p0) / Math.sqrt((p0 * (1 - p0)) / n);
    const pval = alt.tail === 0 ? 2 * zTail(z) : alt.tail === 1 ? 1 - normCdf(z) : normCdf(z);
    if (Math.abs(pval - 0.05) < 0.012) continue;
    const rej = pval < 0.05;
    const e1 = n * p0;
    const e2 = n * (1 - p0);
    out = {
      skill: "Inference for proportions",
      title: "Testing a claim about a proportion",
      intro: `${c.claim} the proportion of all ${c.pop} who ${c.does} is ${p0}. A random sample of ${n} ${c.pn} is taken, and ${x} of them ${c.does}. A researcher suspects that the true proportion is ${alt.s} ${p0}. Use a significance level of α = 0.05.`,
      parts: [
        part(0, `State the hypotheses and define the parameter. (State step)`,
          [`1 point: defines p as the true proportion of all ${c.pop} who ${c.does}.`, `1 point: H₀: p = ${p0} and Hₐ: p ${alt.sym} ${p0}.`],
          `Let p be the true proportion of all ${c.pop} who ${c.does}. H₀: p = ${p0}; Hₐ: p ${alt.sym} ${p0}.`),
        part(1, `Identify the appropriate procedure and check the conditions. (Plan step)`,
          [`1 point: names a one-sample z-test for a proportion.`, `1 point: checks the conditions: random sample; 10% condition (the sample is less than 10% of the population); and large counts np₀ = ${fm(e1, 1)} ≥ 10 and n(1 − p₀) = ${fm(e2, 1)} ≥ 10.`],
          `Use a one-sample z-test for a proportion. The sample is random and less than 10% of the population, and np₀ = ${fm(e1, 1)} and n(1 − p₀) = ${fm(e2, 1)} are both at least 10.`),
        part(2, `Calculate the test statistic and the P-value. (Do step)`,
          [`1 point: p̂ = ${x}/${n} = ${fm(ph, 4)} and z = (p̂ − p₀)/√(p₀(1 − p₀)/n) = ${fm(z, 2)}.`, `1 point: P-value ≈ ${pv(pval)}${alt.tail === 0 ? " (two-sided)" : ""}.`],
          `p̂ = ${fm(ph, 4)}, so z = (${fm(ph, 4)} − ${p0})/√(${p0}(${fm(1 - p0, 2)})/${n}) = ${fm(z, 2)}. The P-value is about ${pv(pval)}.`),
        part(3, `State a conclusion in context. (Conclude step)`,
          [`1 point: compares the P-value ${pv(pval)} with α = 0.05 and ${rej ? "rejects H₀" : "fails to reject H₀"}.`, `1 point: concludes in context that there ${rej ? "is convincing" : "is not convincing"} evidence that the true proportion of ${c.pop} who ${c.does} is ${alt.s} ${p0}.`],
          `Since ${pv(pval)} is ${rej ? "less" : "greater"} than 0.05, we ${rej ? "reject" : "fail to reject"} H₀. There ${rej ? "is" : "is not"} convincing evidence that the true proportion of ${c.pop} who ${c.does} is ${alt.s} ${p0}.`),
      ],
    };
  }
  return out!;
});

// ---------- 10. two-proportion z-test ----------

const TP_CTX = [
  { g1: "students who used a new study app", g2: "students who did not", what: "passed the unit exam", design: "Students were randomly assigned", n: "students" },
  { g1: "patients given the new nasal spray", g2: "patients given a placebo spray", what: "reported fewer symptoms after one week", design: "Patients were randomly assigned", n: "patients" },
  { g1: "customers shown the redesigned checkout page", g2: "customers shown the original page", what: "completed a purchase", design: "Customers were randomly assigned", n: "customers" },
];

const twoProp = tmpl("staf-two-proportion-test", "Inference for proportions", (r) => {
  const c = r.pick(TP_CTX);
  let out: Q | null = null;
  for (let tries = 0; tries < 80 && !out; tries++) {
    const n1 = r.int(90, 200);
    const n2 = r.int(90, 200);
    const base = r.int(35, 60) / 100;
    const x1 = Math.round(n1 * (base + r.int(2, 12) / 100));
    const x2 = Math.round(n2 * base);
    const p1 = x1 / n1;
    const p2 = x2 / n2;
    const pc = (x1 + x2) / (n1 + n2);
    const se = Math.sqrt(pc * (1 - pc) * (1 / n1 + 1 / n2));
    const z = (p1 - p2) / se;
    const pval = 1 - normCdf(z);
    if (Math.abs(pval - 0.05) < 0.012) continue;
    const rej = pval < 0.05;
    out = {
      skill: "Inference for proportions",
      title: "Comparing two proportions",
      intro: `${c.design} to two groups. Of ${n1} ${c.g1}, ${x1} ${c.what}. Of ${n2} ${c.g2}, ${x2} ${c.what}. Is there convincing evidence that the true proportion that ${c.what} is greater for the first group than for the second? Use α = 0.05.`,
      parts: [
        part(0, `State the hypotheses and define the parameters. (State step)`,
          [`1 point: defines p₁ and p₂ as the true proportions that ${c.what} for ${c.g1} and ${c.g2}.`, `1 point: H₀: p₁ − p₂ = 0 and Hₐ: p₁ − p₂ > 0.`],
          `Let p₁ and p₂ be the true proportions that ${c.what} for ${c.g1} and ${c.g2}. H₀: p₁ − p₂ = 0; Hₐ: p₁ − p₂ > 0.`),
        part(1, `Name the procedure and check its conditions. (Plan step)`,
          [`1 point: names a two-sample z-test for a difference in proportions.`, `1 point: checks conditions: random assignment (independent groups); 10% condition if sampling; and large counts using the pooled proportion ${fm(pc, 3)}: ${fm(n1 * pc, 1)}, ${fm(n1 * (1 - pc), 1)}, ${fm(n2 * pc, 1)} and ${fm(n2 * (1 - pc), 1)} are all at least 10.`],
          `Use a two-sample z-test for p₁ − p₂. The groups were randomly assigned, and with the pooled proportion ${fm(pc, 3)} all four expected counts (${fm(n1 * pc, 1)}, ${fm(n1 * (1 - pc), 1)}, ${fm(n2 * pc, 1)}, ${fm(n2 * (1 - pc), 1)}) are at least 10.`),
        part(2, `Calculate the test statistic and P-value. (Do step)`,
          [`1 point: p̂₁ = ${fm(p1, 4)}, p̂₂ = ${fm(p2, 4)}, pooled p̂ = ${fm(pc, 4)}, and z = ${fm(z, 2)}.`, `1 point: P-value ≈ ${pv(pval)}.`],
          `p̂₁ = ${x1}/${n1} = ${fm(p1, 4)}, p̂₂ = ${x2}/${n2} = ${fm(p2, 4)}, and the pooled proportion is ${fm(pc, 4)}. Then z = ${fm(z, 2)}, and the one-sided P-value is about ${pv(pval)}.`),
        part(3, `State a conclusion in context. (Conclude step)`,
          [`1 point: compares the P-value ${pv(pval)} with α = 0.05 and ${rej ? "rejects H₀" : "fails to reject H₀"}.`, `1 point: states in context that there ${rej ? "is" : "is not"} convincing evidence that the true proportion that ${c.what} is greater for ${c.g1} than for ${c.g2}${rej ? ", and because of random assignment the difference can be attributed to the treatment" : ""}.`],
          `The P-value ${pv(pval)} is ${rej ? "less" : "greater"} than 0.05, so we ${rej ? "reject" : "fail to reject"} H₀. There ${rej ? "is" : "is not"} convincing evidence that the true proportion that ${c.what} is greater for ${c.g1} than for ${c.g2}.`),
      ],
    };
  }
  return out!;
});

// ---------- 11. paired t-test ----------

const PAIR_CTX = [
  { who: "runners", m: "time to run 1 mile (seconds)", cond: "a 6-week training program", base: [380, 460], eff: [4, 18], better: "improved (time decreased)" },
  { who: "typists", m: "words typed in 5 minutes", cond: "a new keyboard layout", base: [200, 260], eff: [-14, -3], better: "improved (more words typed)" },
];

const pairedT = tmpl("staf-paired-t-test", "Inference for means", (r) => {
  const c = r.pick(PAIR_CTX);
  const lowerBetter = c.eff[0]! > 0;
  let out: Q | null = null;
  for (let tries = 0; tries < 80 && !out; tries++) {
    const n = r.int(8, 11);
    const before = Array.from({ length: n }, () => r.int(c.base[0]!, c.base[1]!));
    const d = Array.from({ length: n }, () => r.int(c.eff[0]! - 6, c.eff[1]! + 6) * (lowerBetter ? 1 : -1));
    // d = improvement in the favorable direction (before − after for lower-is-better, after − before otherwise)
    const dMean = d.reduce((s, v) => s + v, 0) / n;
    const sd = Math.sqrt(d.reduce((s, v) => s + (v - dMean) ** 2, 0) / (n - 1));
    if (sd < 1) continue;
    const t = dMean / (sd / Math.sqrt(n));
    const df = n - 1;
    const p1 = t > 0 ? tTail(t, df) : 1 - tTail(t, df);
    if (Math.abs(p1 - 0.05) < 0.012) continue;
    const after = before.map((b, i) => (lowerBetter ? b - d[i]! : b + d[i]!));
    const rej = p1 < 0.05;
    const dn = lowerBetter ? "before − after" : "after − before";
    out = {
      skill: "Inference for means",
      title: "A paired design",
      stimulus: {
        id: "staf-paired",
        title: "Paired data",
        intro: `A coach measured the ${c.m} of ${n} ${c.who} before and after ${c.cond}. The differences (${dn}) are in the last column. A dotplot of the differences shows no strong skewness or outliers, and the ${c.who} were randomly selected from a large club.`,
        table: {
          caption: c.m,
          headers: ["Subject", "Before", "After", `Difference (${dn})`],
          rows: before.map((b, i) => [String(i + 1), String(b), String(after[i]), String(d[i])]),
        },
      },
      parts: [
        part(0, `State the hypotheses to test whether the mean ${lowerBetter ? "decrease" : "increase"} in the measurement is positive, and define the parameter. (State step)`,
          [`1 point: defines μ_d as the true mean difference (${dn}) for all ${c.who} from this club.`, `1 point: H₀: μ_d = 0 and Hₐ: μ_d > 0.`],
          `Let μ_d be the true mean difference (${dn}) for all such ${c.who}. H₀: μ_d = 0; Hₐ: μ_d > 0.`),
        part(1, `Name the procedure and check its conditions. (Plan step)`,
          [`1 point: names a paired (one-sample) t-test for a mean difference.`, `1 point: checks conditions: random selection of ${c.who}; the differences show no strong skewness or outliers (needed because n = ${n} < 30); 10% condition holds.`],
          `Use a paired t-test for the mean difference. The ${c.who} were randomly selected, and the dotplot of differences shows no strong skewness or outliers, which is needed because n = ${n} is under 30.`),
        part(2, `Calculate the test statistic and the P-value. (Do step)`,
          [`1 point: mean difference ${fm(dMean, 3)} and standard deviation of differences ${fm(sd, 3)}.`, `1 point: t = ${fm(dMean, 3)}/(${fm(sd, 3)}/√${n}) = ${fm(t, 2)} with df = ${df}, and P-value ≈ ${pv(p1)}.`],
          `The differences have mean ${fm(dMean, 3)} and standard deviation ${fm(sd, 3)}. So t = ${fm(dMean, 3)}/(${fm(sd, 3)}/√${n}) = ${fm(t, 2)} with df = ${df}, giving a P-value of about ${pv(p1)}.`),
        part(3, `Using α = 0.05, state a conclusion in context. (Conclude step)`,
          [`1 point: compares the P-value ${pv(p1)} with 0.05 and ${rej ? "rejects H₀" : "fails to reject H₀"}.`, `1 point: concludes in context that there ${rej ? "is" : "is not"} convincing evidence that the mean ${c.m} ${c.better} for ${c.who} like these after ${c.cond}.`],
          `The P-value ${pv(p1)} is ${rej ? "below" : "above"} 0.05, so we ${rej ? "reject" : "fail to reject"} H₀. There ${rej ? "is" : "is not"} convincing evidence that the mean ${c.m} ${c.better} after ${c.cond}.`),
      ],
    };
  }
  return out!;
});

// ---------- 12. two-sample t interval ----------

const TS_CTX = [
  { g1: "Brand X batteries", g2: "Brand Y batteries", m: "battery life (hours)", base: [18, 30], sd: [20, 40], design: "Random samples of each brand were tested", unit: "hours" },
  { g1: "students taught with the flipped method", g2: "students taught with the traditional method", m: "score on the final exam (points)", base: [68, 80], sd: [60, 100], design: "Students were randomly assigned to the two methods", unit: "points" },
  { g1: "plants given nutrient mix 1", g2: "plants given nutrient mix 2", m: "height after 6 weeks (cm)", base: [30, 45], sd: [30, 60], design: "Plants were randomly assigned to the two mixes", unit: "cm" },
];

const twoT = tmpl("staf-two-sample-t-interval", "Inference for means", (r) => {
  const c = r.pick(TS_CTX);
  const conf = r.pick([0.9, 0.95, 0.99]);
  const n1 = r.int(14, 30);
  const n2 = r.int(14, 30);
  const m1 = r.int(c.base[0]! * 10, c.base[1]! * 10) / 10;
  const m2 = m1 - r.int(-30, 40) / 10;
  const s1 = r.int(c.sd[0]!, c.sd[1]!) / 10;
  const s2 = r.int(c.sd[0]!, c.sd[1]!) / 10;
  const v1 = (s1 * s1) / n1;
  const v2 = (s2 * s2) / n2;
  const se = Math.sqrt(v1 + v2);
  const df = Math.floor(((v1 + v2) ** 2) / ((v1 * v1) / (n1 - 1) + (v2 * v2) / (n2 - 1)));
  const ts = tCrit(conf, df);
  const diff = m1 - m2;
  const lo = diff - ts * se;
  const hi = diff + ts * se;
  const zero = lo <= 0 && hi >= 0;
  const cl = Math.round(conf * 100);
  const stimulus = {
    id: "staf-twot",
    title: "Summary statistics for two groups",
    intro: `${c.design}. Both distributions of ${c.m} were roughly symmetric with no outliers.`,
    table: {
      caption: c.m,
      headers: ["Group", "n", "Mean", "Standard deviation"],
      rows: [[c.g1, String(n1), fm(m1, 1), fm(s1, 1)], [c.g2, String(n2), fm(m2, 1), fm(s2, 1)]],
    },
  };
  return {
    skill: "Inference for means",
    title: "Estimating a difference in means",
    stimulus,
    parts: [
      part(0, `Identify the parameter and the confidence level for a ${cl}% interval estimating the difference between the groups' mean ${c.m}. (State step)`,
        [`1 point: defines μ₁ − μ₂ as the true difference in mean ${c.m} between ${c.g1} and ${c.g2}, at ${cl}% confidence.`],
        `The parameter is μ₁ − μ₂, the true difference in mean ${c.m} for ${c.g1} and ${c.g2}, and we estimate it with ${cl}% confidence.`),
      part(1, `Name the procedure and verify its conditions. (Plan step)`,
        [`1 point: names a two-sample t-interval for a difference in means.`, `1 point: checks conditions: ${c.design.toLowerCase().includes("assigned") ? "random assignment" : "independent random samples"}; the data show no strong skewness or outliers (needed since sample sizes are below 30); 10% condition.`],
        `Use a two-sample t-interval. ${c.design}, the groups are independent, and the distributions show no strong skewness or outliers, which matters because the sample sizes are small.`),
      part(2, `Construct the ${cl}% confidence interval. Use df = ${df} for the t critical value. (Do step)`,
        [`1 point: standard error √(${fm(s1, 1)}²/${n1} + ${fm(s2, 1)}²/${n2}) = ${fm(se, 3)} and t* ≈ ${fm(ts, 3)} for df = ${df}.`, `1 point: interval (${fm(m1, 1)} − ${fm(m2, 1)}) ± ${fm(ts, 3)}(${fm(se, 3)}) = (${fm(lo, 2)}, ${fm(hi, 2)}).`],
        `The standard error is √(${fm(s1, 1)}²/${n1} + ${fm(s2, 1)}²/${n2}) = ${fm(se, 3)}, and t* = ${fm(ts, 3)} with df = ${df}. The interval is ${fm(diff, 1)} ± ${fm(ts, 3)}(${fm(se, 3)}) = (${fm(lo, 2)}, ${fm(hi, 2)}).`),
      part(3, `Interpret the interval and say what it suggests about the two groups. (Conclude step)`,
        [`1 point: interprets: we are ${cl}% confident that the true difference in mean ${c.m} (${c.g1} minus ${c.g2}) is between ${fm(lo, 2)} and ${fm(hi, 2)} ${c.unit}.`, `1 point: ${zero ? "since 0 is in the interval, a difference of 0 is plausible and the data do not provide convincing evidence of a difference in means" : `since the interval is entirely ${lo > 0 ? "positive" : "negative"}, there is convincing evidence that the mean is ${lo > 0 ? "higher" : "lower"} for ${c.g1}`}.`],
        `We are ${cl}% confident that the true difference in mean ${c.m} (${c.g1} minus ${c.g2}) is between ${fm(lo, 2)} and ${fm(hi, 2)} ${c.unit}. ${zero ? "Because 0 is in the interval, the data do not give convincing evidence that the means differ." : `Because the interval is entirely ${lo > 0 ? "positive" : "negative"}, there is convincing evidence that the mean is ${lo > 0 ? "higher" : "lower"} for ${c.g1}.`}`),
    ],
  };
});

// ---------- 13. chi-square ----------

const CH_CTX = [
  { rows: ["Online", "Hybrid", "In person"], cols: ["Passed", "Failed", "Withdrew"], v: "course outcome", g: "course format", pop: "students in a college statistics course" },
  { rows: ["Region 1", "Region 2", "Region 3"], cols: ["Prefers plan A", "Prefers plan B", "No preference"], v: "plan preference", g: "region", pop: "customers of a utility company" },
  { rows: ["Under 30", "30 and over"], cols: ["Rarely", "Sometimes", "Often"], v: "frequency of streaming music", g: "age group", pop: "adults in a city" },
];

const chiSq = tmpl("staf-chi-square", "Inference for categorical data", (r) => {
  const c = r.pick(CH_CTX);
  const homog = r.pick([true, false]);
  const R = c.rows.length;
  let out: Q | null = null;
  for (let tries = 0; tries < 80 && !out; tries++) {
    const shares = [r.int(20, 50), r.int(20, 50), 0];
    shares[2] = 100 - shares[0]! - shares[1]!;
    if (shares[2]! < 10) continue;
    const obs = c.rows.map(() => {
      const tot = r.int(70, 150);
      const a = Math.round((tot * (shares[0]! + r.int(-12, 12))) / 100);
      const b = Math.round((tot * (shares[1]! + r.int(-12, 12))) / 100);
      return [Math.max(5, a), Math.max(5, b), Math.max(5, tot - a - b)];
    });
    const rowT = obs.map((o) => o[0]! + o[1]! + o[2]!);
    const colT = [0, 1, 2].map((j) => obs.reduce((s, o) => s + o[j]!, 0));
    const N = rowT.reduce((s, v) => s + v, 0);
    const exp = obs.map((_, i) => [0, 1, 2].map((j) => (rowT[i]! * colT[j]!) / N));
    if (exp.flat().some((e) => e < 5)) continue;
    const comp = obs.map((o, i) => o.map((v, j) => (v - exp[i]![j]!) ** 2 / exp[i]![j]!));
    const chi = comp.flat().reduce((s, v) => s + v, 0);
    const df = (R - 1) * 2;
    const pval = chiTail(chi, df);
    if (Math.abs(pval - 0.05) < 0.015) continue;
    const rej = pval < 0.05;
    let bi = 0;
    let bj = 0;
    comp.forEach((row, i) => row.forEach((v, j) => { if (v > comp[bi]![bj]!) { bi = i; bj = j; } }));
    const minE = Math.min(...exp.flat());
    out = {
      skill: "Inference for categorical data",
      title: homog ? "Chi-square test for homogeneity" : "Chi-square test for independence",
      stimulus: {
        id: "staf-chisq",
        title: "Observed counts",
        intro: homog
          ? `Independent random samples of ${c.pop} were taken from each ${c.g}, and each person's ${c.v} was recorded.`
          : `One random sample of ${N} ${c.pop} was taken, and each person was classified by ${c.g} and ${c.v}.`,
        table: {
          caption: `${c.g[0]!.toUpperCase()}${c.g.slice(1)} and ${c.v}`,
          headers: [c.g[0]!.toUpperCase() + c.g.slice(1), ...c.cols, "Total"],
          rows: [...c.rows.map((nm, i) => [nm, ...obs[i]!.map(String), String(rowT[i])]), ["Total", ...colT.map(String), String(N)]],
        },
      },
      parts: [
        part(0, `State the null and alternative hypotheses in context. (State step)`,
          [homog ? `1 point: H₀: the distribution of ${c.v} is the same for every ${c.g}.` : `1 point: H₀: ${c.g} and ${c.v} are independent in the population.`, homog ? `1 point: Hₐ: the distribution of ${c.v} is not the same for every ${c.g} (at least one differs).` : `1 point: Hₐ: ${c.g} and ${c.v} are associated (not independent).`],
          homog ? `H₀: the distribution of ${c.v} is the same for all ${R} groups. Hₐ: at least one group has a different distribution.` : `H₀: ${c.g} and ${c.v} are independent in the population. Hₐ: they are associated.`),
        part(1, `Name the test and verify the conditions. (Plan step)`,
          [`1 point: names a chi-square test for ${homog ? "homogeneity" : "independence"}.`, `1 point: checks conditions: random sample(s); 10% condition; all expected counts at least 5 (the smallest expected count is ${fm(minE, 2)}).`],
          `Use a chi-square test for ${homog ? "homogeneity" : "independence"}. The data come from random sampling, the samples are less than 10% of the populations, and every expected count is at least 5; the smallest is ${fm(minE, 2)}.`),
        part(2, `Calculate the test statistic, degrees of freedom and P-value. (Do step)`,
          [`1 point: χ² = Σ(O − E)²/E ≈ ${fm(chi, 2)} with df = (${R} − 1)(3 − 1) = ${df}.`, `1 point: P-value ≈ ${pv(pval)}.`],
          `Expected counts are (row total)(column total)/${N}. Then χ² = Σ(O − E)²/E = ${fm(chi, 2)} with df = ${df}, and the P-value is about ${pv(pval)}.`),
        part(3, `Using α = 0.05, state a conclusion in context and identify which cell contributes most to the statistic. (Conclude step)`,
          [`1 point: ${rej ? "rejects H₀ since the P-value is below 0.05 and states there is convincing evidence" : "fails to reject H₀ since the P-value is above 0.05 and states there is not convincing evidence"} ${homog ? `that the distribution of ${c.v} differs among the groups` : `of an association between ${c.g} and ${c.v}`}.`, `1 point: identifies the largest component: "${c.rows[bi]}" and "${c.cols[bj]}" (observed ${obs[bi]![bj]} vs expected ${fm(exp[bi]![bj]!, 1)}, component ${fm(comp[bi]![bj]!, 2)}).`],
          `Since ${pv(pval)} is ${rej ? "below" : "above"} 0.05, we ${rej ? "reject" : "fail to reject"} H₀: there ${rej ? "is" : "is not"} convincing evidence ${homog ? `that the distribution of ${c.v} differs among the groups` : `of an association between ${c.g} and ${c.v}`}. The largest component is for "${c.rows[bi]}" and "${c.cols[bj]}" (observed ${obs[bi]![bj]}, expected ${fm(exp[bi]![bj]!, 1)}).`),
      ],
    };
  }
  return out!;
});

// ---------- 14. investigative: randomization test ----------

const SIM_CTX = [
  { g1: "the new sleep-schedule group", g2: "the usual-schedule group", s: "improved their focus score", what: "sleep schedule" },
  { g1: "the group that used the study planner", g2: "the group that did not", s: "raised their grade", what: "planner" },
  { g1: "the group given the new stretching routine", g2: "the control group", s: "reported less soreness", what: "stretching routine" },
];

const simTest = tmpl("staf-investigative-simulation", "Investigative task", (r) => {
  const c = r.pick(SIM_CTX);
  let out: Q | null = null;
  for (let tries = 0; tries < 60 && !out; tries++) {
    const n = r.int(10, 14);
    const S = r.int(Math.round(n * 0.9), Math.round(n * 1.3));
    const x1 = Math.min(n, Math.ceil(S / 2) + r.int(2, 4));
    const x2 = S - x1;
    if (x2 < 0) continue;
    const pool = Array.from({ length: 2 * n }, (_, i) => (i < S ? 1 : 0));
    const hist = new Map<number, number>();
    const trials = 1000;
    for (let t = 0; t < trials; t++) {
      const sh = r.shuffle(pool);
      let k = 0;
      for (let i = 0; i < n; i++) k += sh[i]!;
      hist.set(k, (hist.get(k) ?? 0) + 1);
    }
    const keys = [...hist.keys()].sort((a, b) => a - b);
    const cnt = keys.filter((k) => k >= x1).reduce((s, k) => s + hist.get(k)!, 0);
    const pEst = cnt / trials;
    if (Math.abs(pEst - 0.05) < 0.02 || cnt === 0) continue;
    const d = x1 / n - x2 / n;
    const rej = pEst < 0.05;
    out = {
      skill: "Investigative task",
      title: "Using simulation to judge a difference",
      stimulus: {
        id: "staf-sim",
        title: "Randomized experiment and simulation",
        intro: `${2 * n} volunteers were randomly assigned, ${n} to each of two groups, to test a ${c.what}. In ${c.g1}, ${x1} of ${n} ${c.s}; in ${c.g2}, ${x2} of ${n} ${c.s}. To judge whether such a difference could happen by chance, a student pooled all ${2 * n} outcomes (${S} successes and ${2 * n - S} failures), shuffled them, dealt ${n} to the first group, and recorded the number of successes in the first group. This was repeated ${trials} times.`,
        table: {
          caption: `Simulated number of successes in the first group (${trials} trials)`,
          headers: ["Successes in first group", "Difference in proportions", "Number of trials"],
          rows: keys.map((k) => [String(k), fm((2 * k - S) / n, 3), String(hist.get(k))]),
        },
      },
      parts: [
        part(0, `Calculate the observed difference in the proportion of successes between ${c.g1} and ${c.g2}.`,
          [`1 point: ${x1}/${n} − ${x2}/${n} = ${fm(d, 3)}.`],
          `The observed difference is ${x1}/${n} − ${x2}/${n} = ${fm(d, 3)}.`),
        part(1, `The simulation assumes that the ${c.what} has no effect on the outcome. Explain how the shuffling of the ${2 * n} outcomes models that assumption, and what one simulated trial represents.`,
          [`1 point: shuffling and dealing the outcomes at random mimics random assignment when the outcome of each person does not depend on group (no effect), since the ${S} successes are fixed.`, `1 point: each trial is one possible result of the experiment, the number of successes the first group would get by chance alone if the null hypothesis were true.`],
          `If the ${c.what} has no effect, each volunteer's outcome would be the same in either group, so only the random assignment determines who is in which group. Shuffling the fixed ${S} successes mimics that, and each trial shows a result due to chance alone.`),
        part(2, `Use the simulation results to estimate the probability of a result at least as extreme as the one observed, assuming no effect.`,
          [`1 point: counts the trials with ${x1} or more successes in the first group: ${cnt}.`, `1 point: estimated probability ${cnt}/${trials} = ${fm(pEst, 3)}.`],
          `Add the trials with ${x1} or more successes in the first group. That is ${cnt} trials, so the estimated probability is ${cnt}/${trials} = ${fm(pEst, 3)}.`),
        part(3, `At the 0.05 level, state a conclusion in context. Is a cause-and-effect conclusion appropriate? Explain.`,
          [`1 point: since ${fm(pEst, 3)} is ${rej ? "below" : "above"} 0.05, the result ${rej ? "is unlikely to happen by chance alone, so there is convincing evidence that the " + c.what + " increases the chance of success" : "could plausibly happen by chance alone, so there is not convincing evidence of an effect of the " + c.what}.`, `1 point: because the volunteers were randomly assigned, ${rej ? "a cause-and-effect conclusion is appropriate, but only for volunteers like these since they were not randomly selected from a larger population" : "a cause-and-effect claim is not supported here, since the difference may be due to chance; with random assignment a significant result would support causation only for volunteers like these"}.`],
          `Because ${fm(pEst, 3)} is ${rej ? "below" : "above"} 0.05, ${rej ? "chance alone is an unlikely explanation, so there is convincing evidence that the " + c.what + " helps" : "chance alone could explain the difference, so there is not convincing evidence the " + c.what + " has an effect"}. Random assignment allows a causal conclusion if the result is significant, but only for volunteers like those studied.`),
      ],
    };
  }
  return out!;
});

// ---------- 15. investigative: plus-four interval ----------

const PF_CTX = [
  { pop: "patients treated with a new procedure", s: "had a complication", n: "patients" },
  { pop: "bolts made by a new machine", s: "were cracked", n: "bolts" },
  { pop: "apps released by a small studio", s: "crashed on launch", n: "apps" },
];

const plusFour = tmpl("staf-investigative-plus-four", "Investigative task", (r) => {
  const c = r.pick(PF_CTX);
  const n = r.int(20, 36);
  const x = r.int(1, 3);
  const ph = x / n;
  const se = Math.sqrt((ph * (1 - ph)) / n);
  const lo = ph - 1.96 * se;
  const hi = ph + 1.96 * se;
  const n4 = n + 4;
  const pt = (x + 2) / n4;
  const se4 = Math.sqrt((pt * (1 - pt)) / n4);
  const lo4 = pt - 1.96 * se4;
  const hi4 = pt + 1.96 * se4;
  const nb = n * 10;
  const xb = x * 10;
  const phb = xb / nb;
  const ptb = (xb + 2) / (nb + 4);
  return {
    skill: "Investigative task",
    title: "An adjusted confidence interval",
    intro: `A random sample of ${n} ${c.pop} found that ${x} ${c.s}. The usual 95% one-proportion z-interval is p̂ ± 1.96√(p̂(1 − p̂)/n). Statisticians have proposed an adjusted interval: add 2 successes and 2 failures to the data, so p̃ = (x + 2)/(n + 4), and use p̃ ± 1.96√(p̃(1 − p̃)/(n + 4)).`,
    parts: [
      part(0, `Calculate the usual 95% interval. Explain why the large-counts condition for this interval is not met and what is wrong with the interval you found.`,
        [`1 point: p̂ = ${x}/${n} = ${fm(ph, 4)} and the interval ${fm(ph, 4)} ± 1.96(${fm(se, 4)}) = (${fm(lo, 4)}, ${fm(hi, 4)}).`, `1 point: np̂ = ${x} (and n(1 − p̂) is large) so the count of successes is below 10, the large-counts condition fails; and the interval's lower endpoint ${lo < 0 ? "is negative, which is impossible for a proportion" : "is unreliable because the sampling distribution is skewed"}.`],
        `p̂ = ${fm(ph, 4)}, so the interval is ${fm(ph, 4)} ± 1.96(${fm(se, 4)}) = (${fm(lo, 4)}, ${fm(hi, 4)}). Only ${x} successes were observed, fewer than 10, so the large-counts condition fails and the normal model is not trustworthy${lo < 0 ? "; the negative lower endpoint shows the problem" : ""}.`),
      part(1, `Calculate the adjusted interval.`,
        [`1 point: p̃ = ${x + 2}/${n4} = ${fm(pt, 4)}.`, `1 point: interval ${fm(pt, 4)} ± 1.96√(${fm(pt, 4)}(${fm(1 - pt, 4)})/${n4}) = (${fm(lo4, 4)}, ${fm(hi4, 4)}).`],
        `p̃ = (${x} + 2)/(${n} + 4) = ${fm(pt, 4)}. The standard error is √(${fm(pt, 4)}(${fm(1 - pt, 4)})/${n4}) = ${fm(se4, 4)}, so the interval is (${fm(lo4, 4)}, ${fm(hi4, 4)}).`),
      part(2, `Compare the two intervals. Explain why the adjusted interval is the better choice when p̂ is close to 0 and the sample is small.`,
        [`1 point: compares centers and widths: the adjusted center ${fm(pt, 4)} is ${pt > ph ? "larger" : "smaller"} than p̂ = ${fm(ph, 4)}, and the widths are ${fm(hi - lo, 4)} (usual) and ${fm(hi4 - lo4, 4)} (adjusted).`, `1 point: explains that adding successes and failures pulls the estimate toward 0.5, giving a positive lower endpoint and a more realistic standard error, so the interval captures p in about 95% of samples where the usual one captures it less often.`],
        `The adjusted interval is centered at ${fm(pt, 4)} rather than ${fm(ph, 4)} and has widths ${fm(hi4 - lo4, 4)} versus ${fm(hi - lo, 4)}. Pulling the estimate toward 0.5 avoids a lower endpoint below 0 and a standard error that is too small, so the adjusted interval captures the true proportion more often.`),
      part(3, `Now suppose a sample ten times as large (n = ${nb}) has x = ${xb} ${c.s}. Find the difference between p̃ and p̂, and explain what happens to the effect of the adjustment as the sample size grows.`,
        [`1 point: p̃ = ${xb + 2}/${nb + 4} = ${fm(ptb, 4)} and p̂ = ${fm(phb, 4)}, a difference of ${fm(Math.abs(ptb - phb), 4)}.`, `1 point: explains that the two added successes and failures matter less as n grows, so p̃ gets closer to p̂ and the two intervals become nearly the same.`],
        `For n = ${nb}, p̃ = ${xb + 2}/${nb + 4} = ${fm(ptb, 4)} while p̂ = ${fm(phb, 4)}, only ${fm(Math.abs(ptb - phb), 4)} apart. The four added values are a small part of a large sample, so the two intervals become almost identical.`),
    ],
  };
});

export const STATISTICS_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    regOutput,
    regSummary,
    oneVar,
    stratified,
    experiment,
    randomVariable,
    binomialFrq,
    twoWay,
    oneProp,
    twoProp,
    pairedT,
    twoT,
    chiSq,
    simTest,
    plusFour,
  ],
};
