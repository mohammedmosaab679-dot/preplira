import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Statistics Section I: 42 multiple-choice questions modelled on the CED skills
 * (selecting a statistical method, data analysis, using probability and simulation,
 * statistical argumentation). Seeded templates carry the computations; written items carry
 * design, bias and interpretation.
 */

// ---------- helpers ----------

/** Fixed-decimal text with a true minus sign and no negative zero. */
function N(x: number, d = 2): string {
  const s = x.toFixed(d);
  if (Number(s) === 0) return s.replace("-", "");
  return s.replace("-", "−");
}

/** Standard normal cumulative probability (power series, accurate well beyond four places). */
function phi(z: number): number {
  let term = z;
  let sum = z;
  for (let n = 1; n < 90; n++) {
    term *= (-z * z) / (2 * n);
    sum += term / (2 * n + 1);
  }
  return 0.5 + sum / Math.sqrt(2 * Math.PI);
}

const choose = (n: number, k: number) => {
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return Math.round(c);
};

type Made = ReturnType<ApMcqTemplate["make"]>;

function made(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Made {
  const all = [answer, ...wrong].map((c) => c.trim());
  if (new Set(all).size !== 4) throw new Error("repeated choice");
  return { prompt, answer, wrong, explanation, ...(passage ? { passage } : {}) };
}

/** Draws again (up to a dozen times) when a random draw makes two choices collide. */
const tpl = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id,
  skill,
  make: (r) => {
    let last: unknown;
    for (let tries = 0; tries < 12; tries++) {
      try {
        return make(r);
      } catch (error) {
        last = error;
      }
    }
    throw last;
  },
});

const SKILL_DATA = "Exploring one-variable data";
const SKILL_NORMAL = "Normal distributions";
const SKILL_REG = "Exploring two-variable data";
const SKILL_PROB = "Probability and random variables";
const SKILL_SAMPLING = "Sampling distributions";
const SKILL_CI = "Confidence intervals";
const SKILL_TEST = "Significance tests";
const SKILL_CHI = "Chi-square tests";

// ---------- shared contexts ----------

const NORMAL_CTX = [
  { what: "The lengths of a species of trout", unit: "cm", mus: [30, 34, 38, 42, 46, 50], sds: [4, 8] },
  { what: "The daily commute times of workers in a city", unit: "minutes", mus: [20, 25, 30, 35, 40, 45], sds: [4, 8, 12] },
  { what: "The scores on a college placement exam", unit: "points", mus: [60, 65, 70, 75, 80], sds: [8, 12, 16] },
  { what: "The weights of packaged boxes of cereal", unit: "grams", mus: [360, 370, 380, 390, 400], sds: [4, 8, 12] },
  { what: "The heights of seedlings after four weeks", unit: "mm", mus: [80, 90, 100, 110, 120], sds: [8, 12, 16] },
  { what: "The monthly rainfall in a coastal region", unit: "mm", mus: [100, 110, 120, 130, 140], sds: [12, 16, 20] },
  { what: "The fuel efficiency of a type of delivery van", unit: "miles per gallon", mus: [18, 20, 22, 24], sds: [4] },
  { what: "The resting heart rates of adult volunteers", unit: "beats per minute", mus: [64, 68, 72, 76], sds: [4, 8] },
];

const QUARTER_Z = [-2.5, -2.25, -2, -1.75, -1.5, -1.25, -1, -0.75, -0.5, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5];

function normalSetup(r: ApRandom) {
  const c = r.pick(NORMAL_CTX);
  const mu = r.pick(c.mus);
  const sd = r.pick(c.sds);
  return { ...c, mu, sd };
}

const LEVELS = [
  { level: 90, z: 1.645 },
  { level: 95, z: 1.96 },
  { level: 99, z: 2.576 },
];

// t* values (upper-tail critical values) for the degrees of freedom used below.
const T95: Record<number, number> = { 8: 2.306, 13: 2.16, 15: 2.131, 18: 2.101, 23: 2.069, 24: 2.064, 28: 2.048, 35: 2.03 };
const T90: Record<number, number> = { 8: 1.86, 13: 1.771, 15: 1.753, 18: 1.734, 23: 1.714, 24: 1.711, 28: 1.701, 35: 1.69 };

// Standard errors that come out exact for a one-proportion procedure: [p, n, SE of p̂ at that p].
const PROP_SE: [number, number, number][] = [
  [0.5, 100, 0.05],
  [0.5, 400, 0.025],
  [0.5, 25, 0.1],
  [0.2, 100, 0.04],
  [0.2, 400, 0.02],
  [0.8, 100, 0.04],
  [0.8, 400, 0.02],
  [0.6, 600, 0.02],
  [0.4, 600, 0.02],
  [0.1, 100, 0.03],
  [0.9, 100, 0.03],
  [0.75, 300, 0.025],
  [0.25, 300, 0.025],
];


// ---------- templates: one-variable data and the normal model ----------

const zScore = tpl("sta-zscore", SKILL_NORMAL, (r) => {
  const c = normalSetup(r);
  const z = r.pick(QUARTER_Z);
  const x = c.mu + z * c.sd;
  const key = (x - c.mu) / c.sd;
  if (Math.abs(key - z) > 1e-9) throw new Error("z mismatch");
  return made(
    `${c.what} are approximately normally distributed with mean ${c.mu} ${c.unit} and standard deviation ${c.sd} ${c.unit}. What is the z-score for a value of ${x} ${c.unit}?`,
    N(z),
    [N(-z), N(x - c.mu), N(x / c.sd)],
    `The z-score is (${x} − ${c.mu}) ÷ ${c.sd} = ${N(z)}, the number of standard deviations the value lies from the mean. Reversing the subtraction flips the sign, and skipping the division leaves the answer in original units.`,
  );
});

const valueFromZ = tpl("sta-value-from-z", SKILL_NORMAL, (r) => {
  const c = normalSetup(r);
  const z = r.pick(QUARTER_Z);
  const x = c.mu + z * c.sd;
  return made(
    `${c.what} have a mean of ${c.mu} ${c.unit} and a standard deviation of ${c.sd} ${c.unit}. A measurement has a z-score of ${N(z)}. What is the measurement?`,
    `${N(x, 0)} ${c.unit}`,
    [`${N(c.mu - z * c.sd, 0)} ${c.unit}`, `${N(z * c.sd, 0)} ${c.unit}`, `${N(c.mu + z, 2)} ${c.unit}`],
    `Solving z = (x − μ) ÷ σ gives x = μ + zσ = ${c.mu} + (${N(z)})(${c.sd}) = ${N(x, 0)} ${c.unit}. Subtracting zσ reverses the direction, and omitting the mean or the standard deviation drops part of the formula.`,
  );
});

const normalTail = tpl("sta-normal-tail", SKILL_NORMAL, (r) => {
  const c = normalSetup(r);
  const upper = r.int(0, 1) === 1;
  const z = r.pick(upper ? QUARTER_Z.filter((v) => v > 0) : QUARTER_Z.filter((v) => v < 0));
  const x = c.mu + z * c.sd;
  const key = upper ? 1 - phi(z) : phi(z);
  const alt = upper ? phi(z) : 1 - phi(z);
  if (Math.abs(key + alt - 1) > 1e-9) throw new Error("complement");
  const four = (v: number) => N(v, 4);
  return made(
    `${c.what} are approximately normal with mean ${c.mu} ${c.unit} and standard deviation ${c.sd} ${c.unit}. What proportion of values are ${upper ? "greater" : "less"} than ${x} ${c.unit}?`,
    four(key),
    [four(alt), four(2 * key), four(0.5 - key)],
    `The z-score is ${N(z)}, and the area ${upper ? "to the right of" : "to the left of"} that z-score is ${four(key)}. Using the other tail gives ${four(alt)}, and doubling the tail area would apply only to a two-sided question.`,
  );
});

const normalBetween = tpl("sta-normal-between", SKILL_NORMAL, (r) => {
  const c = normalSetup(r);
  const z1 = r.pick(QUARTER_Z.filter((v) => v < 1));
  const z2 = r.pick(QUARTER_Z.filter((v) => v > z1 + 0.75));
  const a = c.mu + z1 * c.sd;
  const b = c.mu + z2 * c.sd;
  const key = phi(z2) - phi(z1);
  const four = (v: number) => N(v, 4);
  const mult = phi(z2) * phi(z1);
  return made(
    `${c.what} are approximately normal with mean ${c.mu} ${c.unit} and standard deviation ${c.sd} ${c.unit}. What proportion of values fall between ${N(a, 0)} and ${N(b, 0)} ${c.unit}?`,
    four(key),
    [four(phi(z2)), four(1 - key), four(mult)],
    `The z-scores are ${N(z1)} and ${N(z2)}, so the proportion between them is the larger cumulative area minus the smaller: ${four(phi(z2))} − ${four(phi(z1))} = ${four(key)}. Using only the upper area or multiplying the two areas does not measure the region between the values.`,
  );
});

const fences = tpl("sta-fence", SKILL_DATA, (r) => {
  const q1 = r.int(10, 60);
  const iqr = 2 * r.int(4, 14);
  const q3 = q1 + iqr;
  const what = r.pick(["quiz scores", "waiting times in minutes", "monthly electricity bills in dollars", "weights of parcels in pounds", "ages of museum visitors", "daily step counts in hundreds"]);
  const key = q3 + 1.5 * iqr;
  return made(
    `For a set of ${what}, the first quartile is ${q1} and the third quartile is ${q3}. By the 1.5 × IQR rule, which value is the upper boundary above which an observation is considered an outlier?`,
    N(key, 0),
    [N(q3 + iqr, 0), N(q1 - 1.5 * iqr, 0), N(1.5 * iqr, 0)],
    `The IQR is ${q3} − ${q1} = ${iqr}, and the upper fence is Q3 + 1.5(IQR) = ${q3} + ${1.5 * iqr} = ${N(key, 0)}. Adding only one IQR, computing the lower fence, or reporting 1.5 × IQR alone each misses a step of the rule.`,
  );
});

const linearTransform = tpl("sta-transform", SKILL_DATA, (r) => {
  const a = r.pick([2, 3, 4, 0.5, 1.5, 5]);
  const b = r.pick([5, 8, 10, 12, 15, 20]);
  const m = r.int(40, 90);
  const s = r.pick([4, 6, 8, 10, 12]);
  const my = a * m + b;
  const sy = a * s;
  const story = r.pick([
    `A teacher rescales each exam score x by the rule y = ${a}x + ${b}.`,
    `A lab converts each raw reading x into a reported value with y = ${a}x + ${b}.`,
    `A coach converts each athlete's raw rating x to a team rating using y = ${a}x + ${b}.`,
  ]);
  return made(
    `${story} The original values have mean ${m} and standard deviation ${s}. What are the mean and standard deviation of the new values?`,
    `Mean ${N(my, 1)}, standard deviation ${N(sy, 1)}`,
    [
      `Mean ${N(a * m, 1)}, standard deviation ${N(sy, 1)}`,
      `Mean ${N(my, 1)}, standard deviation ${N(sy + b, 1)}`,
      `Mean ${N(my, 1)}, standard deviation ${N(a * a * s, 1)}`,
    ],
    `Multiplying by ${a} and adding ${b} changes the mean to ${a}(${m}) + ${b} = ${N(my, 1)}, but adding a constant does not change spread, so the standard deviation becomes ${a}(${s}) = ${N(sy, 1)}. The additive constant affects only the center.`,
  );
});

const combinedMean = tpl("sta-combined-mean", SKILL_DATA, (r) => {
  const pairs: [number, number][] = [[10, 30], [20, 30], [15, 45], [25, 75], [10, 40], [30, 20]];
  const [n1, n2] = r.pick(pairs);
  const m1 = r.int(60, 90);
  let m2 = r.int(60, 90);
  if (m2 === m1) m2 += 3;
  const key = (n1 * m1 + n2 * m2) / (n1 + n2);
  const g = r.pick<[string, string, string]>([
    ["morning section", "afternoon section", "exam scores"],
    ["Team A", "Team B", "completion times in minutes"],
    ["first shift", "second shift", "units produced per hour"],
    ["Plot 1", "Plot 2", "tomato yields in pounds"],
  ]);
  return made(
    `${g[0][0]!.toUpperCase() + g[0].slice(1)} has ${n1} members with a mean of ${m1} for ${g[2]}. ${g[1][0]!.toUpperCase() + g[1].slice(1)} has ${n2} members with a mean of ${m2}. What is the mean for all ${n1 + n2} members combined?`,
    N(key),
    [N((m1 + m2) / 2), N((n2 * m1 + n1 * m2) / (n1 + n2)), N(n1 > n2 ? m1 : m2)],
    `The combined mean is the total divided by the total count: (${n1}·${m1} + ${n2}·${m2}) ÷ ${n1 + n2} = ${N(key)}. Averaging the two means ignores that the groups have different sizes, swapping the weights favors the smaller group, and the mean of the larger group alone ignores the other group.`,
  );
});

// ---------- templates: regression ----------

type Range = [number, number];
const REG_CTX: { x: string; y: string; a: Range; b: Range; x0: Range }[] = [
  { x: "Hours studied", y: "exam score (points)", a: [35, 60], b: [20, 60], x0: [2, 9] },
  { x: "Temperature (°F)", y: "cold-drink sales ($)", a: [-80, -20], b: [30, 70], x0: [60, 95] },
  { x: "Fertilizer (g)", y: "plant height (cm)", a: [8, 20], b: [15, 40], x0: [5, 25] },
  { x: "Age of car (years)", y: "resale value ($1000)", a: [22, 34], b: [-25, -10], x0: [2, 10] },
  { x: "Daily screen time (hours)", y: "sleep (hours)", a: [8, 9], b: [-4, -2], x0: [1, 5] },
  { x: "Altitude (100 m)", y: "boiling point (°C)", a: [98, 100], b: [-4, -2], x0: [2, 30] },
];

function regSetup(r: ApRandom) {
  const c = r.pick(REG_CTX);
  const a = r.int(c.a[0] * 10, c.a[1] * 10) / 10;
  const b = r.int(c.b[0], c.b[1]) / 10;
  const x0 = r.int(c.x0[0], c.x0[1]);
  const n = r.pick([10, 15, 20, 25, 30]) + 0;
  return { ...c, a, b, x0, n };
}

function regOutput(
  c: { x: string; y: string },
  a: number,
  b: number,
  n: number,
  r: ApRandom,
  extra: { rsq?: number } = {},
): { passage: TrackPassage; seA: number; seB: number } {
  const seB = Math.round((Math.abs(b) / r.int(8, 20)) * 1000) / 1000 || 0.01;
  const seA = Math.round((Math.abs(a) / r.int(6, 12)) * 1000) / 1000 || 0.01;
  const rsq = extra.rsq ?? r.int(60, 95);
  const passage: TrackPassage = {
    id: `sta-reg-output-${n}`,
    title: "Computer output",
    intro: `A least-squares regression of ${c.y} on ${c.x.toLowerCase()} for ${n} observations produced this output.`,
    table: {
      caption: `Regression of ${c.y} on ${c.x.toLowerCase()}`,
      headers: ["Predictor", "Coef", "SE Coef", "T", "P"],
      rows: [
        ["Constant", N(a, 3), N(seA, 3), N(a / seA, 2), "0.000"],
        [c.x, N(b, 3), N(seB, 3), N(b / seB, 2), "0.000"],
      ],
    },
    paragraphs: [`S = ${N(r.int(8, 40) / 10, 2)}    R-Sq = ${rsq}.0%    n = ${n}`],
  };
  return { passage, seA, seB };
}

const regPredict = tpl("sta-reg-predict", SKILL_REG, (r) => {
  const c = regSetup(r);
  const { passage } = regOutput(c, c.a, c.b, c.n, r);
  const key = c.a + c.b * c.x0;
  return made(
    `Use the computer output to find the predicted ${c.y} when ${c.x.toLowerCase()} is ${c.x0}.`,
    N(key),
    [N(c.b * c.x0), N(c.a + c.b), N(c.a - c.b * c.x0)],
    `The fitted line is ŷ = ${N(c.a, 3)} + (${N(c.b, 3)})x, so at x = ${c.x0} the prediction is ${N(key)}. Using the slope term alone, predicting at x = 1, or subtracting the slope term each misreads the Coef column.`,
    passage,
  );
});

const regSlopeCI = tpl("sta-reg-slope-ci", SKILL_REG, (r) => {
  const c = regSetup(r);
  const df = r.pick([8, 13, 18, 23, 28]);
  const n = df + 2;
  const { passage, seB, seA } = regOutput(c, c.a, c.b, n, r);
  const t = T95[df]!;
  const lo = c.b - t * seB;
  const hi = c.b + t * seB;
  const iv = (m: number) => `(${N(c.b - m, 3)}, ${N(c.b + m, 3)})`;
  return made(
    `Based on the output, which is a 95% confidence interval for the slope of the population regression line?`,
    iv(t * seB),
    [iv(1.96 * seB), iv(T90[df]! * seB), iv(t * seA)],
    `With n = ${n} there are ${df} degrees of freedom, so t* = ${t} and the interval is ${N(c.b, 3)} ± ${t}(${N(seB, 3)}) = (${N(lo, 3)}, ${N(hi, 3)}). A z critical value, a lower confidence level, or the standard error of the constant would each give the wrong margin.`,
    passage,
  );
});

const regR = tpl("sta-reg-r", SKILL_REG, (r) => {
  const c = regSetup(r);
  const r0 = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
  const rsq = Math.round(r0 * r0 * 100);
  const { passage } = regOutput(c, c.a, c.b, c.n, r, { rsq });
  const key = (c.b < 0 ? -1 : 1) * r0;
  const prompt = r.pick([
    `What is the correlation coefficient r for these data?`,
    `Based on the output, what is the value of the correlation r between ${c.x.toLowerCase()} and ${c.y}?`,
  ]);
  return made(
    prompt,
    N(key),
    [N(-key), N(rsq / 100), N(1 - rsq / 100)],
    `The correlation is the square root of R-Sq, √${N(rsq / 100)} = ${N(r0)}, and it takes the sign of the slope, which is ${c.b < 0 ? "negative" : "positive"}. Reporting R-Sq itself or its complement confuses r with r², and the opposite sign contradicts the slope.`,
    passage,
  );
});

const regResidual = tpl("sta-residual", SKILL_REG, (r) => {
  const c = regSetup(r);
  const dev = r.pick([-4.5, -3.5, -2.5, -1.5, 1.5, 2.5, 3.5, 4.5]);
  const pred = c.a + c.b * c.x0;
  const y = pred + dev;
  return made(
    `The least-squares line for predicting ${c.y} from ${c.x.toLowerCase()} is ŷ = ${N(c.a, 1)} ${c.b < 0 ? "−" : "+"} ${N(Math.abs(c.b), 1)}x. An observation has x = ${c.x0} and y = ${N(y)}. What is its residual?`,
    N(dev),
    [N(-dev), N(pred), N(y - c.b * c.x0)],
    `The predicted value is ${N(pred)}, so the residual is observed minus predicted: ${N(y)} − ${N(pred)} = ${N(dev)}. Subtracting in the other order flips the sign, and omitting the intercept or reporting the prediction does not give a residual.`,
  );
});

const slopeFromR = tpl("sta-slope-from-r", SKILL_REG, (r) => {
  const sx = r.pick([2, 4, 5, 10]);
  const k = r.pick([2, 3, 4, 5]);
  const sy = sx * k;
  const rr = r.pick([0.5, 0.6, 0.8, 0.9, -0.5, -0.6, -0.8, -0.9]);
  const b = (rr * sy) / sx;
  const ctx = r.pick([
    ["weekly practice hours", "free-throw percentage"],
    ["a house's age", "its heating cost"],
    ["a runner's weekly mileage", "10K time in minutes"],
    ["daily rainfall", "umbrella sales"],
  ]);
  return made(
    `For ${ctx[0]} (x) and ${ctx[1]} (y), r = ${N(rr)}, sₓ = ${sx}, and s_y = ${sy}. What is the slope of the least-squares regression line?`,
    N(b),
    [N((rr * sx) / sy), N(rr), N(rr * sy)],
    `The slope is b = r(s_y ÷ sₓ) = ${N(rr)}(${sy} ÷ ${sx}) = ${N(b)}. Inverting the ratio of standard deviations, using r itself, or multiplying by s_y alone each leaves out part of the formula.`,
  );
});

const interceptFromMeans = tpl("sta-intercept", SKILL_REG, (r) => {
  const xbar = r.int(5, 40);
  const b = r.pick([0.5, 1.5, 2, 2.5, 3, -0.5, -1.5, -2]);
  const ybar = r.int(40, 90);
  const a = ybar - b * xbar;
  return made(
    `For a set of data, x̄ = ${xbar}, ȳ = ${ybar}, and the least-squares slope is ${N(b, 1)}. What is the y-intercept of the regression line?`,
    N(a, 1),
    [N(ybar + b * xbar, 1), N(b * xbar - ybar, 1), N(ybar - b, 1)],
    `The least-squares line passes through (x̄, ȳ), so a = ȳ − b·x̄ = ${ybar} − (${N(b, 1)})(${xbar}) = ${N(a, 1)}. Adding the slope term, reversing the subtraction, or ignoring x̄ breaks that requirement.`,
  );
});

// ---------- templates: probability and random variables ----------

const addition = tpl("sta-addition-rule", SKILL_PROB, (r) => {
  const pa = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]);
  const pb = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
  const lo = Math.max(0.05, pa + pb - 1 + 0.05);
  const hi = Math.min(pa, pb) - 0.05;
  if (hi < lo) throw new Error("range");
  const inter = Math.round(r.int(Math.round(lo * 100), Math.round(hi * 100)) / 5) * 5 / 100;
  if (inter < lo - 1e-9 || inter > hi + 1e-9 || inter <= 0) throw new Error("inter");
  const key = pa + pb - inter;
  const ev = r.pick([
    ["a randomly selected student takes Spanish", "takes band"],
    ["a customer buys a drink", "buys a snack"],
    ["a patient has high blood pressure", "has high cholesterol"],
    ["a commuter drives", "uses public transit at least once a week"],
  ]);
  return made(
    `In a population, the probability that ${ev[0]} is ${N(pa)}, the probability that the same person ${ev[1]} is ${N(pb)}, and the probability of both is ${N(inter)}. What is the probability of at least one of the two?`,
    N(key),
    [N(pa + pb), N(pa * pb), N(pa + pb + inter)],
    `By the addition rule, P(A or B) = ${N(pa)} + ${N(pb)} − ${N(inter)} = ${N(key)}. Adding without subtracting the overlap double counts, the product applies only to independent events, and adding the overlap makes the error worse.`,
  );
});

const TABLE_CTX = [
  { who: "students at a school", rows: ["Ninth grade", "Tenth grade"], cols: ["Walk", "Take the bus", "Ride in a car"], title: "How students get to school" },
  { who: "adults surveyed", rows: ["Under 30", "30 or older"], cols: ["Streaming", "Cable", "Neither"], title: "Preferred way to watch television" },
  { who: "patients in a trial", rows: ["Control group", "Treatment group"], cols: ["Improved", "No change", "Worsened"], title: "Patient outcomes" },
  { who: "voters polled", rows: ["Urban", "Rural"], cols: ["Favor", "Oppose", "Undecided"], title: "Opinion on a transit measure" },
  { who: "parts inspected", rows: ["Morning shift", "Evening shift"], cols: ["No defect", "Minor defect", "Major defect"], title: "Inspection result" },
  { who: "garden plots", rows: ["Plot type A", "Plot type B"], cols: ["Low yield", "Medium yield", "High yield"], title: "Harvest yield" },
];

function twoWay(r: ApRandom) {
  const c = r.pick(TABLE_CTX);
  const obs = [0, 1].map(() => [0, 1, 2].map(() => r.int(8, 45)));
  const rowT = obs.map((row) => row.reduce((s, v) => s + v, 0));
  const colT = [0, 1, 2].map((j) => obs[0]![j]! + obs[1]![j]!);
  const grand = rowT[0]! + rowT[1]!;
  const passage: TrackPassage = {
    id: `sta-two-way-${grand}`,
    title: c.title,
    table: {
      caption: `${c.title} (${grand} ${c.who})`,
      headers: ["", ...c.cols, "Total"],
      rows: [
        ...[0, 1].map((i) => [c.rows[i]!, ...obs[i]!.map(String), String(rowT[i])]),
        ["Total", ...colT.map(String), String(grand)],
      ],
    },
  };
  return { c, obs, rowT, colT, grand, passage };
}

const conditional = tpl("sta-conditional-table", SKILL_PROB, (r) => {
  const t = twoWay(r);
  const i = r.int(0, 1);
  const j = r.int(0, 2);
  const cell = t.obs[i]![j]!;
  const byRow = r.int(0, 1) === 1;
  const key = byRow ? cell / t.rowT[i]! : cell / t.colT[j]!;
  const swapped = byRow ? cell / t.colT[j]! : cell / t.rowT[i]!;
  const joint = cell / t.grand;
  const marginal = byRow ? t.colT[j]! / t.grand : t.rowT[i]! / t.grand;
  const prompt = byRow
    ? `If one of the ${t.c.who} in the "${t.c.rows[i]}" category is selected at random, what is the probability that the result is "${t.c.cols[j]!.toLowerCase()}"?`
    : `If one of the ${t.c.who} whose result is "${t.c.cols[j]!.toLowerCase()}" is selected at random, what is the probability that the person or item is in the "${t.c.rows[i]}" category?`;
  return made(
    prompt,
    N(key, 3),
    [N(swapped, 3), N(joint, 3), N(marginal, 3)],
    `A conditional probability uses only the group named in the condition as the denominator: ${cell} ÷ ${byRow ? t.rowT[i] : t.colT[j]} = ${N(key, 3)}. Dividing by the other total reverses the condition, and dividing by the grand total gives a joint or marginal probability.`,
    t.passage,
  );
});

const independentRule = tpl("sta-independent", SKILL_PROB, (r) => {
  const pa = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
  const pb = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
  const both = r.int(0, 1) === 1;
  const ev = r.pick([
    ["a randomly chosen item passes the first inspection", "passes the second, independent inspection"],
    ["a seed sprouts in the greenhouse", "a different seed sprouts in the field"],
    ["a call is answered within a minute", "a separate call is answered within a minute"],
  ]);
  if (both) {
    return made(
      `Events A and B are independent, with P(A) = ${N(pa)} and P(B) = ${N(pb)}, where A is "${ev[0]}" and B is "${ev[1]}". What is P(A and B)?`,
      N(pa * pb, 2),
      [N(pa + pb), N(pa + pb - pa * pb), N(Math.min(pa, pb))],
      `For independent events P(A and B) = P(A)·P(B) = ${N(pa)}(${N(pb)}) = ${N(pa * pb)}. The sum ignores the independence rule, the sum minus the product is P(A or B), and the smaller probability alone is not the probability of both.`,
    );
  }
  return made(
    `Events A and B are independent, with P(A) = ${N(pa)} and P(B) = ${N(pb)}, where A is "${ev[0]}" and B is "${ev[1]}". What is P(A or B)?`,
    N(pa + pb - pa * pb),
    [N(pa + pb), N(pa * pb), N(Math.max(pa, pb))],
    `P(A or B) = P(A) + P(B) − P(A and B) = ${N(pa)} + ${N(pb)} − ${N(pa * pb)} = ${N(pa + pb - pa * pb)}. Adding without subtracting the overlap double counts, and the product alone is the probability of both events.`,
  );
});

const expectedValue = tpl("sta-expected-value", SKILL_PROB, (r) => {
  const xs = [0, 1, 2, 3, 4].slice(0, r.int(4, 5));
  const k = xs.length;
  const counts: number[] = xs.map(() => 1);
  for (let left = 20 - k; left > 0; left--) counts[r.int(0, k - 1)]! += 1;
  if (new Set(counts).size < 3) throw new Error("flat");
  const probs = counts.map((c) => c / 20);
  const ex = xs.reduce((s, x, i) => s + x * probs[i]!, 0);
  const ex2 = xs.reduce((s, x, i) => s + x * x * probs[i]!, 0);
  const plain = xs.reduce((s, x) => s + x, 0) / k;
  const modeX = xs[probs.indexOf(Math.max(...probs))]!;
  const story = r.pick([
    ["the number of defective chips in a sample", "X"],
    ["the number of late deliveries in a day", "X"],
    ["the number of goals scored by a team in a game", "X"],
    ["the number of customers who return an item in an hour", "X"],
  ]);
  const passage: TrackPassage = {
    id: `sta-dist-${counts.join("")}`,
    title: "Probability distribution",
    table: { caption: `Distribution of ${story[0]}`, headers: ["x", ...xs.map(String)], rows: [["P(X = x)", ...probs.map((p) => N(p, 2))]] },
  };
  return made(
    `The table gives the probability distribution of X, ${story[0]}. What is the expected value of X?`,
    N(ex),
    [N(plain), N(modeX), N(ex2)],
    `The expected value is Σx·P(x) = ${N(ex)}, which weights each outcome by its probability. The plain average of the listed values ignores the probabilities, the most likely value is the mode, and Σx²·P(x) is the mean of the squares.`,
    passage,
  );
});

const comboSD = tpl("sta-combo-sd", SKILL_PROB, (r) => {
  const triples: [number, number, number][] = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20], [8, 15, 17]];
  const [p, q, h] = r.pick(triples);
  const divA = [1, 2, 3, 4].filter((d) => p % d === 0);
  const divB = [1, 2, 3, 4].filter((d) => q % d === 0);
  const a = r.pick(divA);
  const b = r.pick(divB);
  const sx = p / a;
  const sy = q / b;
  const minus = r.int(0, 1) === 1;
  const st = r.pick([
    ["the time to assemble a part (X) and the time to paint it (Y), in minutes", "total time"],
    ["the weight of the apples in a crate (X) and the weight of the crate (Y), in pounds", "total weight"],
    ["the score on the writing section (X) and on the reading section (Y)", "combined score"],
  ]);
  const wExpr = `${a === 1 ? "" : a}X ${minus ? "−" : "+"} ${b === 1 ? "" : b}Y`;
  const keyV = a * a * sx * sx + b * b * sy * sy;
  if (Math.abs(Math.sqrt(keyV) - h) > 1e-9) throw new Error("triple");
  const sumSD = a * sx + b * sy;
  return made(
    `Independent random variables X and Y represent ${st[0]}. Their standard deviations are σ_X = ${sx} and σ_Y = ${sy}. What is the standard deviation of W = ${wExpr}?`,
    N(h, 0),
    [N(sumSD, 0), N(keyV, 0), N(Math.abs(a * sx - b * sy), 0)],
    `For independent variables the variances add even when the variables are subtracted: Var(W) = ${a * a}(${sx})² + ${b * b}(${sy})² = ${keyV}, so SD(W) = ${N(h, 0)}. Adding or subtracting the standard deviations, or reporting the variance, are the common errors.`,
  );
});

type BinomCtx = { setup: (n: number, p: string) => string; event: (k: number, n: number) => string };
const BINOM_CTX: BinomCtx[] = [
  { setup: (n, p) => `A player attempts ${n} free throws, and each one is made independently with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} free throws are made` },
  { setup: (n, p) => `A technician inspects ${n} parts, and each part is independently defective with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} parts are defective` },
  { setup: (n, p) => `A gardener plants ${n} seeds, and each seed independently germinates with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} seeds germinate` },
  { setup: (n, p) => `A call center places ${n} calls, and each call is independently answered with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} calls are answered` },
  { setup: (n, p) => `A clinic treats ${n} patients, and each patient independently responds to the treatment with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} patients respond` },
  { setup: (n, p) => `A company sends ${n} shipments, and each shipment independently arrives on time with probability ${p}.`, event: (k, n) => `exactly ${k} of the ${n} shipments arrive on time` },
];

const binomialExact = tpl("sta-binomial", SKILL_PROB, (r) => {
  const n = r.int(4, 8);
  const p = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]);
  const k = r.int(1, n - 1);
  const pmf = (j: number) => choose(n, j) * p ** j * (1 - p) ** (n - j);
  let total = 0;
  for (let j = 0; j <= n; j++) total += pmf(j);
  if (Math.abs(total - 1) > 1e-9) throw new Error("pmf");
  const key = pmf(k);
  const atMost = Array.from({ length: k + 1 }, (_, j) => pmf(j)).reduce((s, v) => s + v, 0);
  const atLeast = Array.from({ length: n - k + 1 }, (_, j) => pmf(k + j)).reduce((s, v) => s + v, 0);
  const noC = p ** k * (1 - p) ** (n - k);
  const c = r.pick(BINOM_CTX);
  return made(
    `${c.setup(n, N(p))} What is the probability that ${c.event(k, n)}?`,
    N(key, 4),
    [N(atLeast, 4), N(atMost, 4), N(noC, 4)],
    `This is binomial: P(X = ${k}) = C(${n}, ${k})(${N(p)})^${k}(${N(1 - p)})^${n - k} = ${N(key, 4)}. The tail probabilities add several outcomes, and dropping the binomial coefficient counts only one arrangement of the successes.`,
  );
});

const binomialMeanSd = tpl("sta-binomial-mean-sd", SKILL_PROB, (r) => {
  const opts: [number, number][] = [[100, 0.2], [100, 0.5], [64, 0.5], [48, 0.25], [25, 0.2], [36, 0.5], [225, 0.2], [400, 0.5], [300, 0.25], [400, 0.2]];
  const [n, p] = r.pick(opts);
  const mu = n * p;
  const v = n * p * (1 - p);
  const sd = Math.sqrt(v);
  if (!Number.isInteger(sd * 2)) throw new Error("sd");
  const c = r.pick(BINOM_CTX);
  return made(
    `${c.setup(n, N(p))} Let X be the number of successes. What are the mean and standard deviation of X?`,
    `Mean ${N(mu, 1)}, standard deviation ${N(sd, 1)}`,
    [
      `Mean ${N(mu, 1)}, standard deviation ${N(v, 1)}`,
      `Mean ${N(mu, 1)}, standard deviation ${N(Math.sqrt(mu), 1)}`,
      `Mean ${N(p, 2)}, standard deviation ${N(Math.sqrt(p * (1 - p)), 2)}`,
    ],
    `For a binomial variable the mean is np = ${N(mu, 1)} and the standard deviation is √(np(1 − p)) = √${N(v, 1)} = ${N(sd, 1)}. The variance is not the standard deviation, √(np) leaves out the factor 1 − p, and p alone describes one trial.`,
  );
});

const geometricProb = tpl("sta-geometric", SKILL_PROB, (r) => {
  const p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4]);
  const k = r.int(2, 5);
  const key = (1 - p) ** (k - 1) * p;
  const off = (1 - p) ** k * p;
  const bin = k * p * (1 - p) ** (k - 1);
  const rev = (1 - p) ** (k - 1);
  const ev = r.pick([
    "a quality inspector tests parts until the first defective one is found",
    "a recruiter calls candidates until the first one accepts",
    "a student retakes a certification quiz until passing",
    "a drone is launched repeatedly until the first successful landing",
  ]);
  return made(
    `In a setting where ${ev}, each independent attempt succeeds with probability ${N(p)}. What is the probability that the first success occurs on attempt number ${k}?`,
    N(key, 4),
    [N(off, 4), N(bin, 4), N(rev, 4)],
    `The first success on attempt ${k} requires ${k - 1} failures and then a success: (${N(1 - p)})^${k - 1}(${N(p)}) = ${N(key, 4)}. Using ${k} failures is off by one, multiplying by ${k} counts the probability of exactly one success in ${k} attempts, which is binomial, and leaving out p forgets the success on the final attempt.`,
  );
});

const geometricMean = tpl("sta-geometric-mean", SKILL_PROB, (r) => {
  const p = r.pick([0.1, 0.2, 0.25, 0.4, 0.125, 0.05]);
  const ev = r.pick([
    ["a gamer opens loot boxes", "box contains a rare item"],
    ["a fisher casts a line", "cast catches a fish"],
    ["a technician tests circuit boards", "board is defective"],
    ["a driver waits at a long red light cycle", "light is green on arrival"],
    ["an applicant submits applications", "application is accepted"],
    ["a researcher contacts households", "household agrees to participate"],
  ]);
  return made(
    `Each time ${ev[0]}, the probability that the ${ev[1]} is ${N(p, 3).replace(/0$/, "")}, independently. About how many attempts are needed on average to get the first success?`,
    N(1 / p, 1).replace(/\.0$/, ""),
    [N((1 - p) / p, 1).replace(/\.0$/, ""), N(1 / (1 - p), 2), N(1 / (p * p), 1).replace(/\.0$/, "")],
    `For a geometric random variable the mean number of attempts is 1 ÷ p = 1 ÷ ${N(p, 3).replace(/0$/, "")} = ${N(1 / p, 1).replace(/\.0$/, "")}. The failures before the first success average (1 − p) ÷ p, which is one fewer attempt, and the other values use the wrong probability or power.`,
  );
});

const atLeastOne = tpl("sta-at-least-one", SKILL_PROB, (r) => {
  const p = r.pick([0.1, 0.2, 0.25]);
  const n = r.int(2, 4);
  const key = 1 - (1 - p) ** n;
  const ev = r.pick<[string, string, string]>([
    ["A tester runs ${n} independent checks on a server", "each check finds a fault", "at least one check finds a fault"],
    ["A farmer plants ${n} independent plots", "each plot is damaged by frost", "at least one plot is damaged by frost"],
    ["A store receives ${n} independent customer surveys", "each survey contains a complaint", "at least one survey contains a complaint"],
    ["A lab runs ${n} independent trials of an experiment", "each trial produces a contaminated sample", "at least one trial produces a contaminated sample"],
  ]);
  return made(
    `${ev[0].replace("${n}", String(n))}, and ${ev[1]} with probability ${N(p)}. What is the probability that ${ev[2]}?`,
    N(key, 4),
    [N(n * p, 4), N((1 - p) ** n, 4), N(p ** n, 4)],
    `The complement of at least one is none, so the probability is 1 − (${N(1 - p)})^${n} = ${N(key, 4)}. Multiplying n by p adds overlapping events, and the other values are the probability of none or of all trials.`,
  );
});

const totalProb = tpl("sta-total-probability", SKILL_PROB, (r) => {
  const prev = r.pick([0.1, 0.2, 0.3, 0.4]);
  const sens = r.pick([0.8, 0.9, 0.95]);
  const fp = r.pick([0.05, 0.1, 0.2]);
  const pos = prev * sens + (1 - prev) * fp;
  const test = r.pick(["a rapid screening test", "an airport scanner", "a quality-control sensor", "a spam filter"]);
  return made(
    `${N(prev * 100, 0)}% of the items in a large lot are faulty. ${test[0]!.toUpperCase() + test.slice(1)} flags a faulty item with probability ${N(sens)} and flags a good item with probability ${N(fp)}. What is the probability that a randomly chosen item is flagged?`,
    N(pos, 4),
    [N(prev * sens, 4), N((sens + fp) / 2, 4), N(prev * sens + fp, 4)],
    `Add the two ways to be flagged: P(faulty)P(flag | faulty) + P(good)P(flag | good) = ${N(prev)}(${N(sens)}) + ${N(1 - prev)}(${N(fp)}) = ${N(pos, 4)}. Using only the first branch, averaging the two rates, or adding the full false-positive rate each ignores the proportions of faulty and good items.`,
  );
});

const bayes = tpl("sta-bayes", SKILL_PROB, (r) => {
  const prev = r.pick([0.05, 0.1, 0.2, 0.3]);
  const sens = r.pick([0.8, 0.9, 0.95]);
  const fp = r.pick([0.05, 0.1, 0.2]);
  const pos = prev * sens + (1 - prev) * fp;
  const key = (prev * sens) / pos;
  const second = (1 - prev) * fp;
  if (Math.abs(prev * sens + second - pos) > 1e-12) throw new Error("tree");
  const thing = r.pick<[string, string]>([
    ["a disease", "a screening test"],
    ["a defective chip", "an automated scanner"],
    ["a counterfeit bill", "a pen test"],
    ["a software bug", "a static analyzer"],
  ]);
  return made(
    `${N(prev * 100, 0)}% of a large group has ${thing[0]}. ${thing[1][0]!.toUpperCase() + thing[1].slice(1)} is positive for ${N(sens * 100, 0)}% of those who have it and for ${N(fp * 100, 0)}% of those who do not. Given a positive result, what is the probability the item truly has ${thing[0]}?`,
    N(key, 3),
    [N(sens, 3), N(prev * sens, 3), N(pos, 3)],
    `By Bayes' rule, P(has it | positive) = ${N(prev * sens, 4)} ÷ ${N(pos, 4)} = ${N(key, 3)}. The sensitivity is the probability of a positive given the condition, the product alone is a joint probability, and the overall probability of a positive result does not condition on having it.`,
  );
});

const COMPARE_CTX = [
  ["Ana", "Ben", "the math final", "the science final", "points"],
  ["Maya", "Jonas", "the 5K race (as speed)", "the swim meet (as speed)", "points"],
  ["Lena", "Omar", "the history exam", "the biology exam", "points"],
  ["Priya", "Theo", "the fall placement test", "the spring placement test", "points"],
];

const compareZ = tpl("sta-compare-z", SKILL_NORMAL, (r) => {
  const c = r.pick(COMPARE_CTX);
  for (let tries = 0; tries < 60; tries++) {
    const z1 = r.pick([0.75, 1, 1.25, 1.5, 1.75, 2]);
    const z2 = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5]);
    if (z2 >= z1) continue;
    const mu1 = r.pick([60, 65, 70, 75]);
    const sd1 = r.pick([4, 8]);
    const mu2 = r.pick([70, 75, 80, 85]);
    const sd2 = r.pick([8, 12, 16]);
    const x1 = mu1 + z1 * sd1;
    const x2 = mu2 + z2 * sd2;
    if (x2 <= x1 + 2) continue;
    return made(
      `${c[0]} scored ${N(x1, 0)} on ${c[2]}, where the mean was ${mu1} and the standard deviation was ${sd1}. ${c[1]} scored ${N(x2, 0)} on ${c[3]}, where the mean was ${mu2} and the standard deviation was ${sd2}. Which student performed better relative to their own group?`,
      `${c[0]}, whose score is ${N(z1)} standard deviations above the mean, compared with ${N(z2)} for ${c[1]}`,
      [
        `${c[1]}, because the raw score of ${N(x2, 0)} is higher than ${N(x1, 0)}`,
        `${c[1]}, because ${c[3]} had the larger standard deviation`,
        `Neither, because scores from different tests cannot be compared`,
      ],
      `Standardizing puts the scores on a common scale: ${c[0]}'s z-score is (${N(x1, 0)} − ${mu1}) ÷ ${sd1} = ${N(z1)} and ${c[1]}'s is (${N(x2, 0)} − ${mu2}) ÷ ${sd2} = ${N(z2)}. A higher raw score alone does not show better relative performance.`,
    );
  }
  throw new Error("no pair");
});

const empirical = tpl("sta-empirical", SKILL_NORMAL, (r) => {
  const cases: [number, number, string][] = [
    [-1, 1, "68%"],
    [-2, 2, "95%"],
    [-3, 3, "99.7%"],
    [0, 2, "47.5%"],
    [-1, 2, "81.5%"],
    [0, 1, "34%"],
    [1, 2, "13.5%"],
    [-2, 1, "81.5%"],
    [-3, 0, "49.85%"],
  ];
  const [lo, hi, pct] = r.pick(cases);
  const c = normalSetup(r);
  const a = c.mu + lo * c.sd;
  const b = c.mu + hi * c.sd;
  const pool = ["68%", "95%", "99.7%", "47.5%", "81.5%", "34%", "13.5%", "16%", "2.5%", "49.85%"].filter((v) => v !== pct);
  const ws = r.shuffle(pool).slice(0, 3) as [string, string, string];
  return made(
    `${c.what} follow a roughly normal distribution with mean ${c.mu} ${c.unit} and standard deviation ${c.sd} ${c.unit}. By the empirical rule, approximately what percent of values lie between ${N(a, 0)} and ${N(b, 0)} ${c.unit}?`,
    pct,
    ws,
    `The region runs from ${N(lo, 0)} to ${N(hi, 0)} standard deviations from the mean, and adding the empirical-rule areas of the bands it covers gives about ${pct}. The other percentages correspond to different intervals.`,
  );
});

// ---------- templates: sampling distributions and inference ----------

const sdOfMean = tpl("sta-sd-xbar", SKILL_SAMPLING, (r) => {
  const m = r.pick([2, 3, 4, 5, 6, 8, 10]);
  const s = r.pick([2, 3, 4, 5, 6, 7, 8, 9]);
  const n = m * m;
  const sigma = s * m;
  const c = r.pick(NORMAL_CTX);
  return made(
    `${c.what} in a population have mean ${r.int(20, 90)} ${c.unit} and standard deviation ${sigma} ${c.unit}. Random samples of size ${n} are taken repeatedly. What is the standard deviation of the sampling distribution of the sample mean?`,
    `${N(s, 2)} ${c.unit}`,
    [`${N(sigma, 2)} ${c.unit}`, `${N(sigma / n, 2)} ${c.unit}`, `${N(sigma * m, 2)} ${c.unit}`],
    `The standard deviation of x̄ is σ ÷ √n = ${sigma} ÷ ${m} = ${N(s, 2)} ${c.unit}. Using σ alone ignores averaging, dividing by n instead of √n shrinks the spread too much, and multiplying by √n makes it larger rather than smaller.`,
  );
});

const sdOfProp = tpl("sta-sd-phat", SKILL_SAMPLING, (r) => {
  const [p, n, se] = r.pick(PROP_SE);
  const pop = r.pick([
    (pct: string) => `Suppose ${pct}% of all voters in a large county support a ballot measure.`,
    (pct: string) => `Suppose ${pct}% of all items from a large production run have a defect.`,
    (pct: string) => `Suppose ${pct}% of all households in a large region recycle.`,
    (pct: string) => `Suppose ${pct}% of all students at a large university commute by car.`,
  ]);
  const key = Math.sqrt((p * (1 - p)) / n);
  if (Math.abs(key - se) > 1e-9) throw new Error("se");
  return made(
    `${pop(N(p * 100, 0))} Random samples of ${n} are taken. What is the standard deviation of the sampling distribution of the sample proportion p̂?`,
    N(se, 3),
    [N((p * (1 - p)) / n, 4), N(Math.sqrt(p * (1 - p)) / n, 4), N(Math.sqrt(p / n), 3)],
    `The standard deviation of p̂ is √(p(1 − p) ÷ n) = √(${N(p)}·${N(1 - p)} ÷ ${n}) = ${N(se, 3)}. The variance leaves out the square root, dividing by n instead of √n over-shrinks it, and √(p ÷ n) drops the 1 − p factor.`,
  );
});

const sdDiff = tpl("sta-sd-diff", SKILL_SAMPLING, (r) => {
  const triples: [number, number, number][] = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
  const [p, q, h] = r.pick(triples);
  const ms = [2, 3, 4, 5];
  const m1 = r.pick(ms);
  const m2 = r.pick(ms);
  const s1 = p * m1;
  const s2 = q * m2;
  const n1 = m1 * m1;
  const n2 = m2 * m2;
  if (Math.abs(Math.sqrt((s1 * s1) / n1 + (s2 * s2) / n2) - h) > 1e-9) throw new Error("diff");
  const st = r.pick([
    ["lifetimes (in hours) of two battery brands", "brand A", "brand B"],
    ["commute times (in minutes) on two bus routes", "route 1", "route 2"],
    ["test scores under two teaching methods", "method 1", "method 2"],
  ]);
  return made(
    `For ${st[0]}, independent random samples are taken: ${n1} observations from ${st[1]} (population standard deviation ${s1}) and ${n2} observations from ${st[2]} (population standard deviation ${s2}). What is the standard deviation of the sampling distribution of the difference x̄₁ − x̄₂?`,
    N(h, 0),
    [N(p + q, 0), N(h * h, 0), N(q, 0)],
    `Variances of independent sample means add: ${s1}² ÷ ${n1} + ${s2}² ÷ ${n2} = ${p * p} + ${q * q} = ${h * h}, so the standard deviation is ${N(h, 0)}. Adding the two standard errors skips the square root of the sum, and the other values use only part of the information.`,
  );
});

const PROP_CTX = [
  ["customers", "who renewed their subscription"],
  ["voters", "who favor a new park"],
  ["items", "that are defective"],
  ["students", "who ride the bus to school"],
  ["patients", "who report relief"],
  ["households", "that recycle"],
];

const zInterval = tpl("sta-z-interval", SKILL_CI, (r) => {
  const [p, n, se] = r.pick(PROP_SE);
  const lv = r.pick(LEVELS);
  const others = LEVELS.filter((l) => l.level !== lv.level);
  const m = lv.z * se;
  const iv = (mm: number) => `(${N(p - mm, 3)}, ${N(p + mm, 3)})`;
  const g = r.pick(PROP_CTX);
  return made(
    `In a random sample of ${n} ${g[0]}, the sample proportion ${g[1]} is ${N(p, 3)}. Assuming the conditions are met, which interval is a ${lv.level}% confidence interval for the population proportion?`,
    iv(m),
    [iv(others[0]!.z * se), iv(others[1]!.z * se), iv(lv.z * se * se)],
    `The interval is p̂ ± z*√(p̂(1 − p̂) ÷ n) = ${N(p, 3)} ± ${lv.z}(${N(se, 3)}) = ${iv(m)}. A critical value from a different confidence level changes the width, and using the variance instead of the standard error makes the margin far too small.`,
  );
});

const tInterval = tpl("sta-t-interval", SKILL_CI, (r) => {
  const n = r.pick([9, 16, 25, 36]);
  const df = n - 1;
  const rootN = Math.sqrt(n);
  const se = r.pick([1.5, 2, 2.5, 3, 4]);
  const s = se * rootN;
  const xbar = r.int(20, 80);
  const level = r.pick([90, 95]);
  const t = (level === 95 ? T95 : T90)[df]!;
  const tOther = (level === 95 ? T90 : T95)[df]!;
  const z = level === 95 ? 1.96 : 1.645;
  const iv = (m: number) => `(${N(xbar - m, 2)}, ${N(xbar + m, 2)})`;
  const what = r.pick([
    `The lifetimes (in hours) of ${n} randomly selected batteries`,
    `The weights (in grams) of ${n} randomly selected eggs`,
    `The reaction times (in seconds) of ${n} randomly selected drivers`,
    `The nicotine contents (in mg) of ${n} randomly selected cigarettes`,
  ]);
  return made(
    `${what} have mean ${xbar} and standard deviation ${N(s, 2)}, and the distribution of the population is approximately normal. Which interval is a ${level}% confidence interval for the population mean?`,
    iv(t * se),
    [iv(z * se), iv((t * s) / n), iv(tOther * se)],
    `With ${df} degrees of freedom, t* = ${t}, so the interval is ${xbar} ± ${t}(${N(s, 2)} ÷ √${n}) = ${iv(t * se)}. A z critical value is too small for a small sample, dividing by n instead of √n shrinks the margin, and a t* from the other confidence level is for a different interval.`,
  );
});

const sampleSize = tpl("sta-sample-size", SKILL_CI, (r) => {
  const m = r.pick([0.05, 0.04, 0.03, 0.025, 0.02, 0.01]);
  const z = 1.96;
  const raw = (z / (2 * m)) ** 2;
  const key = Math.ceil(raw);
  const who = r.pick(["a pollster", "a nonprofit", "a health department", "a campus newspaper"]);
  const noSquare = Math.ceil(z / (2 * m));
  const noHalf = Math.ceil((z / m) ** 2);
  return made(
    `${who[0]!.toUpperCase() + who.slice(1)} wants a 95% confidence interval for a population proportion with a margin of error no larger than ${N(m, 3).replace(/0$/, "")}. With no prior estimate of the proportion, what is the smallest sample size that guarantees this?`,
    `${key}`,
    [`${key - 1}`, `${noSquare}`, `${noHalf}`],
    `With p̂ = 0.5 as the conservative value, n ≥ (1.96 ÷ (2 × ${N(m, 3).replace(/0$/, "")}))² = ${N(raw, 2)}, and the sample size must be rounded up to ${key}. Rounding down would not meet the margin, forgetting the square gives a tiny n, and omitting p̂(1 − p̂) = 0.25 gives four times too many.`,
  );
});

const zStatProp = tpl("sta-z-statistic", SKILL_TEST, (r) => {
  const [p0, n, se] = r.pick(PROP_SE);
  const d = r.pick([-2.5, -2, -1.5, 1.5, 2, 2.5, 3]);
  const phat = p0 + d * se;
  if (phat <= 0.02 || phat >= 0.98) throw new Error("phat");
  const sePhat = Math.sqrt((phat * (1 - phat)) / n);
  const seNoN = Math.sqrt(p0 * (1 - p0));
  const g = r.pick(PROP_CTX);
  return made(
    `In a random sample of ${n} ${g[0]}, the sample proportion ${g[1]} is ${N(phat, 3)}. To test H₀: p = ${N(p0)} against Hₐ: p ≠ ${N(p0)}, what is the value of the one-proportion z statistic?`,
    N(d),
    [N((phat - p0) / sePhat), N(phat - p0, 3), N((phat - p0) / seNoN)],
    `The standard error under H₀ uses p₀: √(${N(p0)}·${N(1 - p0)} ÷ ${n}) = ${N(se, 3)}, so z = (${N(phat, 3)} − ${N(p0)}) ÷ ${N(se, 3)} = ${N(d)}. Using p̂ in the standard error, skipping the division, or leaving out n each gives a different value.`,
  );
});

const tStat = tpl("sta-t-statistic", SKILL_TEST, (r) => {
  const n = r.pick([9, 16, 25, 36, 49]);
  const rootN = Math.sqrt(n);
  const se = r.pick([1, 1.5, 2, 2.5, 3]);
  const s = se * rootN;
  const d = r.pick([-3, -2.5, -2, 2, 2.5, 3]);
  const mu0 = r.int(20, 80);
  const xbar = mu0 + d * se;
  const what = r.pick(["the lifespan in months of a part", "the time in minutes to complete a task", "the cost in dollars of a monthly plan", "the weight in grams of a product"]);
  return made(
    `A random sample of ${n} measurements of ${what} has x̄ = ${N(xbar, 2)} and s = ${N(s, 2)}. To test H₀: μ = ${mu0}, what is the value of the t statistic?`,
    N(d),
    [N((xbar - mu0) / s), N((xbar - mu0) / (s / n)), N((xbar - mu0) / (s * rootN))],
    `The t statistic is (x̄ − μ₀) ÷ (s ÷ √n) = (${N(xbar, 2)} − ${mu0}) ÷ (${N(s, 2)} ÷ ${rootN}) = ${N(d)}. Dividing by s alone, dividing by s ÷ n, or dividing by s√n each uses the wrong standard error.`,
  );
});

const CLAIMS = [
  { h0: "the mean wait time is 12 minutes", ha: "the mean wait time is different from 12 minutes" },
  { h0: "the proportion of defective bolts is 0.03", ha: "the proportion of defective bolts is greater than 0.03" },
  { h0: "the mean battery life is 20 hours", ha: "the mean battery life is less than 20 hours" },
  { h0: "the two teaching methods have equal mean scores", ha: "the two teaching methods have different mean scores" },
  { h0: "the proportion of voters who favor the measure is 0.5", ha: "the proportion of voters who favor the measure is greater than 0.5" },
  { h0: "the mean seedling height is 15 cm", ha: "the mean seedling height is greater than 15 cm" },
];

const pValueConclusion = tpl("sta-p-conclusion", SKILL_TEST, (r) => {
  const c = r.pick(CLAIMS);
  const alpha = r.pick([0.01, 0.05, 0.1]);
  const p = r.pick([0.003, 0.008, 0.012, 0.021, 0.034, 0.047, 0.062, 0.083, 0.12, 0.2, 0.31]);
  if (p === alpha) throw new Error("tie");
  const reject = p < alpha;
  const rej = `Reject H₀; there is convincing evidence that ${c.ha}.`;
  const fail = `Fail to reject H₀; there is not convincing evidence that ${c.ha}.`;
  return made(
    `A significance test of H₀: ${c.h0} against Hₐ: ${c.ha} yields a p-value of ${N(p, 3)}. Using a significance level of α = ${N(alpha, 2)}, which is the appropriate conclusion?`,
    reject ? rej : fail,
    [
      reject ? fail : rej,
      `${reject ? "Reject" : "Fail to reject"} H₀; this proves that ${reject ? c.ha : c.h0}.`,
      `${reject ? "Reject" : "Fail to reject"} H₀; the probability that H₀ is true is ${N(p, 3)}.`,
    ],
    `Because ${N(p, 3)} is ${reject ? "less" : "greater"} than ${N(alpha, 2)}, ${reject ? "the data are unlikely enough under H₀ to reject it" : "the data are not unlikely enough under H₀ to reject it"}, and the conclusion is stated as evidence in context. A test never proves a hypothesis, and the p-value is not the probability that H₀ is true.`,
  );
});

const pooled = tpl("sta-pooled", SKILL_TEST, (r) => {
  const [n1, n2] = r.pick([[100, 400], [200, 300], [150, 350], [125, 375], [300, 200]] as [number, number][]);
  const x1 = Math.round(r.pick([0.2, 0.3, 0.4, 0.5]) * n1);
  const x2 = Math.round(r.pick([0.35, 0.45, 0.55, 0.65]) * n2);
  const key = (x1 + x2) / (n1 + n2);
  const p1 = x1 / n1;
  const p2 = x2 / n2;
  const trait = r.pick(["defective", "in favor of the measure", "satisfied with the service", "late to class", "diagnosed with the condition"]);
  return made(
    `To test H₀: p₁ = p₂ with two independent random samples, a researcher finds that ${x1} of the ${n1} units in the first sample and ${x2} of the ${n2} units in the second sample are ${trait}. What is the pooled sample proportion used in the standard error?`,
    N(key, 3),
    [N((p1 + p2) / 2, 3), N(Math.abs(p1 - p2), 3), N((x1 + x2) / Math.max(n1, n2), 3)],
    `Under H₀ the groups share one proportion, estimated by total successes over total trials: (${x1} + ${x2}) ÷ (${n1} + ${n2}) = ${N(key, 3)}. Averaging the two sample proportions ignores the unequal sizes, and the difference is the statistic being tested, not the pooled value.`,
  );
});

const expectedCount = tpl("sta-expected-count", SKILL_CHI, (r) => {
  const t = twoWay(r);
  const i = r.int(0, 1);
  const j = r.int(0, 2);
  const e = (t.rowT[i]! * t.colT[j]!) / t.grand;
  const rowSum = [0, 1, 2].reduce((s, jj) => s + (t.rowT[i]! * t.colT[jj]!) / t.grand, 0);
  if (Math.abs(rowSum - t.rowT[i]!) > 1e-9) throw new Error("expected rows");
  return made(
    `A chi-square test for independence is performed on the table. Assuming the two variables are independent, what is the expected count for the cell in the "${t.c.rows[i]}" row and the "${t.c.cols[j]}" column?`,
    N(e, 2),
    [N(t.obs[i]![j]!, 2), N(t.rowT[i]! * t.colT[j]!, 2), N(t.grand / 6, 2)],
    `The expected count is (row total × column total) ÷ grand total = (${t.rowT[i]} × ${t.colT[j]}) ÷ ${t.grand} = ${N(e, 2)}. The observed count is a different quantity, the product alone is not divided by the grand total, and dividing the grand total equally ignores the margins.`,
    t.passage,
  );
});

const gofStat = tpl("sta-chi-gof", SKILL_CHI, (r) => {
  const setups: [number, number][] = [[100, 4], [120, 4], [60, 3], [200, 5], [80, 4]];
  const [n, k] = r.pick(setups);
  const e = n / k;
  const devsPool = [[5, -5, 0, 0], [10, -5, -5, 0], [-10, 5, 5, 0], [5, 5, -5, -5], [10, -10, 0, 0], [5, 10, -5, -10]];
  const base = r.pick(devsPool);
  const ds = Array.from({ length: k }, (_, i) => base[i % 4]!);
  const adj = ds.reduce((s, v) => s + v, 0);
  if (adj !== 0) ds[k - 1] = ds[k - 1]! - adj;
  const chi = ds.reduce((s, d) => s + (d * d) / e, 0);
  const counts = ds.map((d) => e + d);
  const sumAbs = ds.reduce((s, d) => s + Math.abs(d), 0) / e;
  const sumSq = ds.reduce((s, d) => s + d * d, 0);
  const what = r.pick(["the color of each candy in a bag", "the weekday on which each defect was found", "the face that lands up on a spinner", "the flavor chosen in a taste test"]);
  return made(
    `A random sample of ${n} observations is sorted by ${what} into ${k} categories. The null hypothesis says all categories are equally likely. The observed counts are ${counts.join(", ")}. What is the value of the chi-square statistic?`,
    N(chi, 2),
    [N(sumAbs, 2), N(sumSq, 2), N(sumSq / n, 2)],
    `Each category has expected count ${N(e, 0)}, and χ² = Σ(O − E)² ÷ E = ${N(chi, 2)}. Adding the absolute deviations, using the squared deviations without dividing by the expected count, or dividing by n instead of E gives a different number.`,
  );
});

const chiDf = tpl("sta-chi-df", SKILL_CHI, (r) => {
  const gof = r.int(0, 1) === 1;
  const a = r.int(2, 5);
  const b = r.int(3, 6);
  const topic = r.pick(["preferred transportation", "favorite subject", "type of pet owned", "city of residence", "favorite genre"]);
  if (gof) {
    return made(
      `A chi-square goodness-of-fit test is used to see whether ${topic} is equally distributed across ${a + 2} categories. How many degrees of freedom does the test have?`,
      `${a + 1}`,
      [`${a + 2}`, `${a}`, `${2 * (a + 2)}`],
      `For a goodness-of-fit test the degrees of freedom are the number of categories minus 1, so ${a + 2} − 1 = ${a + 1}. Using the number of categories ignores the constraint that the counts sum to n.`,
    );
  }
  return made(
    `A chi-square test for independence is performed on a two-way table with ${a} rows (groups) and ${b} columns (${topic}). How many degrees of freedom does the test have?`,
    `${(a - 1) * (b - 1)}`,
    [`${a * b - 1}`, `${a * b}`, `${a + b - 2 + 1}`],
    `For a two-way table the degrees of freedom are (rows − 1)(columns − 1) = (${a} − 1)(${b} − 1) = ${(a - 1) * (b - 1)}. Subtracting one from the product, using the cell count, or adding the dimensions instead of multiplying gives the wrong value.`,
  );
});

// Keep only the templates that cannot produce a repeated choice for any parameter combination.
export const STATISTICS_TEMPLATES: ApMcqTemplate[] = [
  zScore,
  valueFromZ,
  normalTail,
  normalBetween,
  fences,
  linearTransform,
  combinedMean,
  regPredict,
  regSlopeCI,
  regR,
  regResidual,
  slopeFromR,
  interceptFromMeans,
  addition,
  conditional,
  independentRule,
  expectedValue,
  comboSD,
  binomialExact,
  binomialMeanSd,
  geometricProb,
  geometricMean,
  atLeastOne,
  totalProb,
  bayes,
  compareZ,
  empirical,
  sdOfMean,
  sdOfProp,
  sdDiff,
  zInterval,
  tInterval,
  sampleSize,
  zStatProp,
  tStat,
  pValueConclusion,
  pooled,
  expectedCount,
  gofStat,
  chiDf,
];

// ---------- written items ----------

type Written = Pick<ApBank, "mcq">["mcq"][number];

/** Builds a written item with the key placed by a stable hash of the id. */
function w(
  id: string,
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Written {
  const at = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 4;
  const choices = [...wrong];
  choices.splice(at, 0, key);
  return { id, skill, prompt, choices, answer: at, explanation, ...(passage ? { passage } : {}) };
}

const SK_COLLECT = "Collecting data";
const SK_DESIGN = "Experimental design";
const SK_INTERP = "Statistical argumentation";
const SK_METHOD = "Selecting a statistical method";

const REG_PASSAGE: TrackPassage = {
  id: "sta-passage-training",
  title: "Training hours and 5K time",
  intro: "A coach recorded the weekly training hours and the 5K race time (in minutes) of 20 runners and fit a least-squares line. The computer output is shown.",
  table: {
    caption: "Regression of 5K time (minutes) on weekly training hours",
    headers: ["Predictor", "Coef", "SE Coef", "T", "P"],
    rows: [
      ["Constant", "38.600", "1.920", "20.10", "0.000"],
      ["Hours", "−1.450", "0.221", "−6.56", "0.000"],
    ],
  },
  paragraphs: ["S = 1.87    R-Sq = 70.5%    n = 20"],
};

const RESID_PASSAGE: TrackPassage = {
  id: "sta-passage-resid",
  title: "Residuals from a linear fit",
  intro: "A least-squares line was fit to nine data points. The residuals, listed in order of the explanatory variable x, are shown.",
  table: {
    caption: "Residuals (observed − predicted)",
    headers: ["x", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    rows: [["Residual", "3.1", "1.8", "0.4", "−1.2", "−2.5", "−1.9", "−0.3", "1.7", "3.4"]],
  },
};

const FIVE_PASSAGE: TrackPassage = {
  id: "sta-passage-fivenum",
  title: "Hospital wait times",
  intro: "Summary statistics for the waiting times (in minutes) of 60 emergency-room patients.",
  table: {
    caption: "Waiting time (minutes), n = 60",
    headers: ["Minimum", "Q1", "Median", "Q3", "Maximum", "Mean"],
    rows: [["12", "18", "22", "41", "98", "31.4"]],
  },
};

const WRITTEN: Written[] = [
  w(
    "sta-voluntary",
    SK_COLLECT,
    "A radio station asks listeners to call in and vote on whether the city should build a new stadium. Of the 2,400 callers, 78% oppose the stadium. Which statement best describes the main weakness of this survey?",
    "Only people who chose to call are included, and people with strong opinions are most likely to respond, so the sample may not represent all residents.",
    [
      "The sample of 2,400 is too small, because a poll needs at least 10% of the city's residents.",
      "The poll is biased because the station should have used a stratified random sample.",
      "The poll is an experiment, so no conclusion about the opinions of residents can be drawn.",
    ],
    "A voluntary response sample over-represents people with strong feelings, so the 78% cannot be generalized to all residents no matter how many people call. A large sample does not repair bias.",
  ),
  w(
    "sta-stratified",
    SK_COLLECT,
    "A school has 1,800 students in four grade levels. The principal separates the students by grade level and then selects a simple random sample of 25 students from each grade to complete a survey. What type of sample is this?",
    "A stratified random sample, because the population was divided into groups and a random sample was taken from every group.",
    [
      "A cluster sample, because the students were first divided into groups by grade and every group was then included in the survey.",
      "A simple random sample, because every student in the school has some chance of being chosen.",
      "A systematic sample, because the same number of students was chosen from each group.",
    ],
    "In stratified sampling the groups are formed first and a random sample is drawn from every group. In a cluster sample only some groups are chosen, and a simple random sample would not guarantee students from each grade.",
  ),
  w(
    "sta-cluster",
    SK_COLLECT,
    "A researcher studying recycling habits has a list of the 40 blocks in a town. She randomly selects 6 blocks and interviews every household on those blocks. Which type of sample is this?",
    "A cluster sample, because entire randomly chosen groups were surveyed.",
    [
      "A stratified sample, because the town was divided into blocks.",
      "A simple random sample, because the blocks were selected at random.",
      "A systematic sample, because the same number of blocks was chosen without replacement.",
    ],
    "Cluster sampling randomly selects whole groups and surveys everyone in them. Stratified sampling would take a random sample from every block, and a simple random sample would select households individually.",
  ),
  w(
    "sta-systematic",
    SK_COLLECT,
    "An inspector selects one of the first 15 items on an assembly line at random and then tests every 15th item after it. Is this a simple random sample of the items produced?",
    "No, because not every group of the same size has an equal chance of being chosen, even though each item has the same chance of selection.",
    [
      "Yes, because the starting point was chosen at random and every item then has the same chance of being selected, which is what simple random sampling requires.",
      "No, because the starting point was chosen randomly instead of being fixed.",
      "Yes, because choosing a random start makes every sample of the same size equally likely.",
    ],
    "A simple random sample requires every possible group of the chosen size to be equally likely. In this plan neighboring items can never both be selected, so many groups are impossible, which makes the sample systematic.",
  ),
  w(
    "sta-undercoverage",
    SK_COLLECT,
    "A pollster picks a random sample of phone numbers from the printed phone directory to estimate the percent of a town's residents who support a new library tax. What is the most serious source of bias?",
    "Undercoverage, because residents without a listed landline have no chance of being selected.",
    [
      "Nonresponse bias, because some of the people who are picked will refuse to answer or will not be at home when the call comes.",
      "Voluntary response bias, because the people who answer choose to take part.",
      "Response bias, because the question about taxes is always worded unfairly.",
    ],
    "The directory leaves out some residents entirely, so part of the population cannot be sampled. Other problems may also occur, but the exclusion of whole groups from the sampling frame is undercoverage.",
  ),
  w(
    "sta-nonresponse",
    SK_COLLECT,
    "A university mails a survey about campus parking to a random sample of 1,000 students, and 180 questionnaires are returned. Which is the greatest concern about using the 180 responses to describe all students?",
    "The students who returned the survey may differ systematically from those who did not, which can bias the estimate.",
    [
      "The sample is too small, because a random sample of 1,000 students cannot represent a university whose enrollment is much larger.",
      "Mailing the survey is an experiment that requires random assignment.",
      "Because the original sample was random, the 180 responses must also be random.",
    ],
    "Nonresponse bias occurs when the people who answer differ from those who do not. A random original sample does not protect against this once most selected students fail to respond.",
  ),
  w(
    "sta-observational",
    SK_INTERP,
    "Researchers record the diets and heart-disease histories of 5,000 adults and find that those who eat nuts daily have a much lower rate of heart disease. Which conclusion is justified?",
    "Eating nuts daily is associated with lower heart-disease rates, but cause and effect cannot be concluded because other lifestyle differences may explain the association.",
    [
      "Eating nuts daily reduces the risk of heart disease, because the sample was large.",
      "There is no association, because an observational study cannot detect associations.",
      "Eating nuts daily causes lower rates of heart disease, provided the 5,000 adults were randomly selected.",
    ],
    "Random selection allows generalizing to a population, but only random assignment of treatments supports a causal claim. In an observational study, differences in exercise or income could produce the pattern.",
  ),
  w(
    "sta-block-design",
    SK_DESIGN,
    "An agronomist wants to compare three fertilizers using 24 plots. The northern half of the field is shaded and the southern half is sunny, and sunlight strongly affects yield. Which design is best?",
    "A randomized block design with shade and sun as blocks, randomly assigning the three fertilizers to plots within each block.",
    [
      "A completely randomized design that assigns the fertilizers to all 24 plots at random, which guarantees the same sunlight in every group.",
      "Assigning one fertilizer to every sunny plot and another to every shaded plot.",
      "Applying all three fertilizers to every plot so no random assignment is needed.",
    ],
    "Blocking on sunlight compares fertilizers under similar conditions and removes sunlight differences from the comparison. Complete randomization does not guarantee balance, and giving each fertilizer to a single block confounds the two.",
  ),
  w(
    "sta-block-purpose",
    SK_DESIGN,
    "In an experiment, subjects are grouped by age range before the treatments are randomly assigned within each group. What is the main purpose of grouping the subjects this way?",
    "To reduce the variability in the response that is due to age, which makes differences between treatments easier to detect.",
    [
      "To ensure that no subject knows which treatment he or she received.",
      "To remove the need for random assignment, because the subjects within each age group are already similar enough to compare directly.",
      "To allow the results to be generalized to people of all ages.",
    ],
    "Blocking separates a known source of variation, here age, so that treatments are compared among similar subjects. It does not replace random assignment, and it does not by itself justify generalizing.",
  ),
  w(
    "sta-matched-pairs",
    SK_DESIGN,
    "Each of 20 runners completes two time trials, one wearing shoe A and one wearing shoe B, with the order of the shoes decided by a coin flip. What is the main advantage of this design over randomly splitting the runners into two groups of 10?",
    "Each runner serves as his or her own control, so differences in fitness between runners do not add variability to the comparison of shoes.",
    [
      "It makes the experiment double-blind, because a runner cannot tell which shoe is being worn and the timekeeper does not know either.",
      "It doubles the number of observations in the experiment and so, by using each runner twice, makes the conclusion apply to a much wider population of runners.",
      "It guarantees that the order in which the shoes are worn has no effect on the times.",
    ],
    "In a matched-pairs design the comparison is made within each subject, which removes between-subject variability. The coin flip addresses order effects but does not guarantee they vanish.",
  ),
  w(
    "sta-random-assignment",
    SK_DESIGN,
    "What is the primary purpose of randomly assigning subjects to treatment groups in an experiment?",
    "To tend to balance both known and unknown lurking variables across the groups, so differences in the response can be attributed to the treatments.",
    [
      "To ensure that the results can be generalized to the entire population of people who might later use the treatment, however the subjects were selected.",
      "To make sure every subject receives exactly the same treatment.",
      "To eliminate the need for a control group or comparison.",
    ],
    "Random assignment creates groups that are similar before treatment, which supports a cause-and-effect conclusion. Generalizing to a population depends on random selection instead.",
  ),
  w(
    "sta-double-blind",
    SK_DESIGN,
    "In a double-blind clinical trial of a new medication, which statement is true?",
    "Neither the subjects nor the people measuring the outcomes know who received the treatment, so expectations cannot influence the results.",
    [
      "Neither the subjects nor the researchers know the identities of the volunteers, so personal information cannot influence the results of the study.",
      "The subjects know their group, but the data analysts do not.",
      "All subjects receive the medication, but at two different dose levels.",
    ],
    "Double blinding prevents the expectations of subjects and evaluators from affecting reported or measured outcomes. It concerns knowledge of the assigned treatment, not anonymity or dosage.",
  ),
  w(
    "sta-ci-interpretation",
    SK_INTERP,
    "A 95% confidence interval for the proportion of voters in a county who support a ballot measure is (0.46, 0.54). Which is a correct interpretation?",
    "We are 95% confident that the proportion of all voters in the county who support the measure is between 0.46 and 0.54.",
    [
      "There is a 95% probability that the sample proportion lies between 0.46 and 0.54.",
      "Ninety-five percent of the voters in the county support the measure with a probability between 0.46 and 0.54.",
      "If another sample is taken, there is a 95% chance that its sample proportion falls between 0.46 and 0.54.",
    ],
    "A confidence interval is an estimate of a population parameter, not a statement about future sample statistics or about the sample proportion, which is known exactly.",
  ),
  w(
    "sta-ci-level",
    SK_INTERP,
    "What does it mean to say that a confidence interval was constructed with a 95% confidence level?",
    "The method used to build the interval captures the true parameter in about 95% of all random samples.",
    [
      "About 95% of the observations in the sample lie within the interval.",
      "The probability that the true parameter lies in this particular interval is 0.95, because the interval was built from a random sample.",
      "The sample statistic is within 5% of the true parameter in every random sample.",
    ],
    "The confidence level describes the long-run success rate of the procedure. Once the interval is computed, the parameter is either inside it or not, so 0.95 is not a probability for one interval.",
  ),
  w(
    "sta-ci-width",
    SK_INTERP,
    "A 95% confidence interval for a population proportion is calculated from a random sample of 100 observations. Which change would reduce the width of the interval to about half of its current value?",
    "Taking a new random sample of 400 observations and keeping the same confidence level.",
    [
      "Taking a new random sample of 200 observations and keeping the same confidence level.",
      "Increasing the confidence level from 95% to 99% with the same sample.",
      "Decreasing the confidence level from 95% to 90% with the same sample.",
    ],
    "The margin of error is proportional to 1 ÷ √n, so halving it requires four times the sample size. Doubling n shrinks the width by only about 29%, and a higher confidence level widens it.",
  ),
  w(
    "sta-margin-error",
    SK_INTERP,
    "A poll reports that 54% of a random sample favor a proposal, with a margin of error of 3 percentage points. What does the margin of error account for?",
    "Variability in the sample proportion caused by random sampling, but not bias from the design of the survey or the wording of questions.",
    [
      "All sources of error in the survey, including undercoverage, nonresponse, and the wording of the questions asked of the people in the sample.",
      "The probability that the poll's conclusion is wrong.",
      "The difference between the proportion who say they favor it and the proportion who actually will vote for it.",
    ],
    "The margin of error measures only sampling variability. Bias from undercoverage, nonresponse, or poor wording is not included, so a small margin of error does not guarantee an accurate estimate.",
  ),
  w(
    "sta-type1",
    SK_INTERP,
    "A manufacturer tests H₀: the defect rate is 2% against Hₐ: the defect rate is greater than 2%. Which describes a Type I error in this context?",
    "Concluding that the defect rate is greater than 2% when the true rate is 2%.",
    [
      "Concluding that the defect rate is 2% when the true rate is greater than 2%.",
      "Selecting a sample with more defective items than the population has.",
      "Concluding that the defect rate is greater than 2% when the true rate is less than 2%.",
    ],
    "A Type I error rejects a true null hypothesis. Here that means claiming the defect rate exceeds 2% when it does not, which would send the manufacturer to fix a problem that is not there.",
  ),
  w(
    "sta-type2",
    SK_INTERP,
    "Researchers test H₀: a new drug has the same recovery rate as the standard drug against Hₐ: the new drug has a higher recovery rate. Which is a consequence of a Type II error?",
    "The researchers fail to find evidence that the new drug is better, although it truly has a higher recovery rate.",
    [
      "The researchers conclude that the new drug is better, although its recovery rate is the same as the standard drug.",
      "The researchers use too small a significance level, so the test is invalid.",
      "The researchers conclude that the two drugs are equally effective with certainty.",
    ],
    "A Type II error fails to reject a false null hypothesis, so a real improvement goes undetected. It is not the same as concluding with certainty that the drugs are equal.",
  ),
  w(
    "sta-power",
    SK_INTERP,
    "Which change would increase the power of a significance test, other things being equal?",
    "Increasing the sample size, which reduces the standard error and makes a true difference easier to detect.",
    [
      "Decreasing the significance level from 0.05 to 0.01, which makes it harder to reject a null hypothesis that is actually false.",
      "Using a true parameter value that is closer to the null hypothesis value.",
      "Using data with a larger population standard deviation.",
    ],
    "Power rises with a larger sample, a larger gap between the true value and the null value, a larger α, or less variability. The other changes each make the test less able to detect a real effect.",
  ),
  w(
    "sta-p-value",
    SK_INTERP,
    "A significance test of H₀: μ = 50 gives a p-value of 0.03. Which is a correct interpretation of the p-value?",
    "If the true mean were 50, the probability of getting a sample result at least this extreme by chance alone is 0.03.",
    [
      "The probability that the null hypothesis is true is 0.03, because the p-value measures how likely the claim is given the data.",
      "The sample mean differs from 50 by 3% of the standard deviation.",
      "There is a 97% probability that the alternative hypothesis is true.",
    ],
    "A p-value is a probability calculated assuming the null hypothesis is true. It is not the probability that the null hypothesis, or its alternative, is true.",
  ),
  w(
    "sta-conditions",
    SK_METHOD,
    "A researcher plans a one-proportion z-test of H₀: p = 0.05 using a random sample of 120 items from a very large lot. Which condition for the test is not met?",
    "The expected number of successes, 120(0.05) = 6, is less than 10, so the sampling distribution of p̂ may not be approximately normal.",
    [
      "The sample was not random, so the observations cannot be treated as independent and the usual standard error formula does not apply here.",
      "The sample size is more than 10% of the population, so the observations are not independent.",
      "The population standard deviation is unknown, so a t procedure must be used instead.",
    ],
    "The large-counts condition requires np₀ ≥ 10 and n(1 − p₀) ≥ 10, and np₀ is only 6 here. The sample is stated to be random and small compared with the lot, and proportion tests use no population standard deviation.",
  ),
  w(
    "sta-reg-slope-interp",
    SK_INTERP,
    "Based on the output, which is the correct interpretation of the slope?",
    "For each additional hour of weekly training, the predicted 5K time decreases by about 1.45 minutes.",
    [
      "For each additional minute of 5K time, the predicted weekly training decreases by 1.45 hours.",
      "Each additional hour of training causes a runner's 5K time to drop by exactly 1.45 minutes.",
      "Runners who do not train at all will have a 5K time of 1.45 minutes.",
    ],
    "The slope is the predicted change in the response for a one-unit increase in the explanatory variable, and this is an association rather than an exact causal effect. The intercept, not the slope, predicts the time at zero training hours.",
    REG_PASSAGE,
  ),
  w(
    "sta-reg-r2",
    SK_INTERP,
    "Which statement correctly interprets the R-Sq value in the output?",
    "About 70.5% of the variation in 5K times is accounted for by the linear relationship with weekly training hours.",
    [
      "About 70.5% of the 20 runners in the study have 5K times that fall exactly on the fitted regression line, while the rest do not.",
      "A runner's 5K time will be predicted correctly 70.5% of the time.",
      "The 5K time changes by 70.5% for each hour of weekly training.",
    ],
    "The coefficient of determination is the proportion of variability in the response explained by the model using the explanatory variable. It does not describe individual predictions or percent changes.",
    REG_PASSAGE,
  ),
  w(
    "sta-reg-r",
    SK_INTERP,
    "What is the correlation coefficient r for the relationship between weekly training hours and 5K time?",
    "r ≈ −0.84",
    ["r ≈ 0.84", "r ≈ −0.71", "r ≈ −0.50"],
    "The correlation is the square root of R-Sq, √0.705 ≈ 0.84, and it carries the negative sign of the slope. The value 0.71 is R-Sq itself rather than its square root, and the positive value contradicts the negative slope.",
    REG_PASSAGE,
  ),
  w(
    "sta-reg-test",
    SK_INTERP,
    "A test of H₀: β = 0 against Hₐ: β ≠ 0 for the slope is based on the output. Which is the appropriate conclusion?",
    "The p-value of about 0.000 is very small, so there is convincing evidence of a linear relationship between weekly training hours and 5K time in the population.",
    [
      "The p-value is very small, so weekly training hours cause a runner's 5K time to decrease, since the relationship is so strong in the sample.",
      "The t statistic is negative, so there is no evidence of a linear relationship.",
      "The p-value is very small, so the true slope of the population regression line is exactly −1.450 minutes per hour of weekly training.",
    ],
    "A tiny p-value gives convincing evidence that the true slope is not zero. The negative sign of t reflects the direction, and an observational study does not establish cause, nor does the test give the exact slope.",
    REG_PASSAGE,
  ),
  w(
    "sta-resid-pattern",
    SK_METHOD,
    "Based on the pattern of the residuals, what should the analyst conclude?",
    "A linear model is not appropriate because the residuals show a curved pattern, suggesting that a nonlinear model would fit better.",
    [
      "A linear model is appropriate because the residuals sum to approximately zero.",
      "A linear model is appropriate because some residuals are positive and some are negative.",
      "The data contain an outlier at x = 9, so that point should be removed before fitting.",
    ],
    "Residuals that fall from positive to negative and back to positive form a curve rather than a random scatter. This indicates the relationship is not linear, even though least-squares residuals always sum to about zero.",
    RESID_PASSAGE,
  ),
  w(
    "sta-resid-meaning",
    SK_INTERP,
    "At x = 5 the residual is −2.5. Which statement is correct?",
    "The observed value at x = 5 is 2.5 units below the value predicted by the line.",
    [
      "The predicted value at x = 5 is 2.5 units below the observed value, because a residual is predicted minus observed.",
      "The line passes 2.5 units from the origin at x = 5.",
      "The observed value at x = 5 is 2.5 percent less than the predicted value.",
    ],
    "A residual is observed minus predicted, so a negative residual means the point lies below the line. It is measured in the units of the response variable, not as a percent.",
    RESID_PASSAGE,
  ),
  w(
    "sta-influential",
    SK_METHOD,
    "Fourteen data points show a strong positive linear pattern. A fifteenth point is added with an x-value much larger than the others and a y-value far below the line formed by the first fourteen. How does this point affect the analysis?",
    "The correlation becomes weaker and the slope decreases, because the point has high leverage and a large residual.",
    [
      "The correlation and slope are unchanged, because a single point among fifteen cannot noticeably affect a least-squares line.",
      "The correlation becomes stronger, because the x-values now cover a wider range.",
      "Only the intercept changes, because the new point has the largest x-value.",
    ],
    "A point far from the others in the x-direction has high leverage, and when it also lies far from the line it pulls the line toward itself. That lowers the slope and weakens the correlation.",
  ),
  w(
    "sta-shape",
    SK_INTERP,
    "Based on the summary statistics, which description of the distribution of waiting times is most reasonable?",
    "Skewed to the right, because the mean is greater than the median and the upper quartile is far above the median.",
    [
      "Skewed to the left, because the minimum is closer to the median than the maximum is, so the long tail must be on the left.",
      "Approximately symmetric, because the mean and median are within ten minutes of each other.",
      "Approximately normal, because the median lies between the quartiles.",
    ],
    "A mean above the median and a long upper tail indicate right skew. The median is always between the quartiles, so that fact does not suggest normality.",
    FIVE_PASSAGE,
  ),
  w(
    "sta-outlier",
    SK_METHOD,
    "Is the maximum waiting time of 98 minutes an outlier by the 1.5 × IQR rule?",
    "Yes, because 98 is greater than Q3 + 1.5(IQR) = 41 + 34.5 = 75.5.",
    [
      "No, because 98 is less than Q3 + 3(IQR) = 41 + 69 = 110.",
      "No, because 98 is within 1.5 IQR of the median.",
      "Yes, because 98 is more than twice the mean of 31.4.",
    ],
    "The IQR is 41 − 18 = 23, so the upper fence is 41 + 1.5(23) = 75.5, and any value above it is flagged. Three IQRs is the cutoff for an extreme outlier, and the mean is not used in the rule.",
    FIVE_PASSAGE,
  ),
  w(
    "sta-center-spread",
    SK_METHOD,
    "Which pair of summary statistics is most appropriate for describing the center and spread of these waiting times?",
    "The median and the IQR, because the distribution is skewed and has an outlier.",
    [
      "The mean and the standard deviation, because they use every value in the data.",
      "The median and the standard deviation, because the median is resistant.",
      "The mean and the IQR, because the mean is the center of the quartiles.",
    ],
    "For a skewed distribution with outliers the median and IQR are resistant, so they are the better pair. The mean and standard deviation are pulled toward the long tail.",
    FIVE_PASSAGE,
  ),
  w(
    "sta-lurking",
    SK_INTERP,
    "In a large city, months with higher ice cream sales also tend to have more drowning deaths, and the correlation is 0.9. Which is the best explanation?",
    "A lurking variable, such as hot weather, may be increasing both ice cream sales and swimming activity.",
    [
      "Ice cream causes drowning, because a correlation of 0.9 is close enough to 1 to show that one variable produces the other.",
      "Drownings cause an increase in ice cream sales, because the correlation is positive.",
      "The correlation is an error, because ice cream sales and drownings cannot be associated.",
    ],
    "A strong correlation does not establish causation, and a third variable such as temperature can drive both. Neither variable needs to affect the other for them to be associated.",
  ),
  w(
    "sta-paired-method",
    SK_METHOD,
    "Systolic blood pressure is measured for 25 patients before and after an exercise program. Which procedure is appropriate to determine whether the program lowers blood pressure on average?",
    "A matched-pairs t procedure applied to the 25 differences between the before and after measurements.",
    [
      "A two-sample t test comparing the mean of the before measurements with the mean of the after measurements.",
      "A chi-square test for independence between the before and after measurements.",
      "A one-proportion z test of the proportion of patients whose blood pressure changed.",
    ],
    "The two measurements come from the same patients, so the data are paired and the analysis uses the differences. Treating them as independent samples ignores the pairing and the variability between patients.",
  ),
  w(
    "sta-two-prop-method",
    SK_METHOD,
    "A company takes an independent random sample of 150 items from machine A and 200 items from machine B and records whether each item is defective. Which procedure should be used to determine whether the defect rates differ?",
    "A two-sample z test for the difference between two proportions.",
    [
      "A two-sample t test for the difference between two means.",
      "A matched-pairs t test on the differences within each pair of items.",
      "A chi-square goodness-of-fit test with one expected count for each machine.",
    ],
    "Each item is classified as defective or not, and the two samples are independent, so the comparison is between two proportions. A t procedure needs quantitative data, and the samples are not paired.",
  ),
  w(
    "sta-chi-type",
    SK_METHOD,
    "A random sample of 300 adults is classified by age group and by the social media platform they use most. Which test is appropriate to determine whether there is an association between age group and platform?",
    "A chi-square test for independence.",
    [
      "A chi-square goodness-of-fit test.",
      "A two-sample t test for a difference in means.",
      "A chi-square test for homogeneity of proportions across several independent samples.",
    ],
    "One random sample is classified on two categorical variables, which calls for a test for independence. Homogeneity applies when separate samples are taken from several populations, and a t test needs quantitative data.",
  ),
  w(
    "sta-clt",
    SK_INTERP,
    "A population is strongly skewed to the right with mean 50 and standard deviation 20. Random samples of size 50 are taken repeatedly. Which describes the sampling distribution of the sample mean?",
    "Approximately normal with mean 50 and standard deviation 20 ÷ √50 ≈ 2.83.",
    [
      "Skewed to the right with mean 50 and standard deviation 20.",
      "Approximately normal with mean 50 and standard deviation 20.",
      "Approximately normal with mean 50 and standard deviation 20 ÷ 50 = 0.4.",
    ],
    "By the central limit theorem, means of samples of size 50 are approximately normal even when the population is skewed, and their standard deviation is σ ÷ √n. Dividing by n instead of √n overstates the shrinking of the spread.",
  ),
  w(
    "sta-hypotheses",
    SK_METHOD,
    "A manager claims that the mean delivery time is less than 30 minutes. A sample of 40 deliveries is taken to test this claim. Which are the correct hypotheses?",
    "H₀: μ = 30 minutes; Hₐ: μ < 30 minutes, where μ is the true mean delivery time.",
    [
      "H₀: x̄ = 30 minutes; Hₐ: x̄ < 30 minutes.",
      "H₀: μ < 30 minutes; Hₐ: μ = 30 minutes.",
      "H₀: μ = 30 minutes; Hₐ: μ ≠ 30 minutes.",
    ],
    "Hypotheses are stated about a population parameter, with the null hypothesis as the equality and the alternative matching the claim being tested. Sample statistics do not belong in hypotheses.",
  ),
  w(
    "sta-parameter",
    SK_COLLECT,
    "In a random sample of 200 students at a school, 62% report that they own a car. Which of the following is a parameter?",
    "The proportion of all students at the school who own a car.",
    [
      "The 62% of the sample who report owning a car.",
      "The sample size of 200 students.",
      "The standard deviation of the number of cars owned in the sample.",
    ],
    "A parameter describes a population, and a statistic describes a sample. The proportion of every student at the school is the unknown population value that the sample proportion estimates.",
  ),
  w(
    "sta-bias-variability",
    SK_INTERP,
    "The sampling distribution of a statistic is centered at 40 with very little spread, while the population parameter being estimated is 50. How should the statistic be described?",
    "It is biased but has low variability.",
    [
      "It is unbiased and has low variability.",
      "It is unbiased but has high variability.",
      "It is biased and has high variability.",
    ],
    "A statistic is unbiased when its sampling distribution is centered at the parameter, and here it is centered at 40 rather than 50. The small spread indicates low variability, so repeated estimates cluster tightly around the wrong value.",
  ),
  w(
    "sta-binomial-setting",
    SK_METHOD,
    "Which situation can be modeled with a binomial distribution?",
    "The number of defective bulbs in a random sample of 15 from a very large shipment in which 4% of the bulbs are defective.",
    [
      "The number of rolls of a fair die needed to get the first six.",
      "The number of hearts in a hand of five cards dealt from a standard deck without replacement.",
      "The heights of 15 students chosen at random from a school.",
    ],
    "A binomial setting has a fixed number of independent trials, two outcomes, and the same success probability. Waiting for the first success is geometric, cards dealt from a small deck are not independent, and heights are not counts.",
  ),
];

export const STATISTICS_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: WRITTEN,
  mcqTemplates: STATISTICS_TEMPLATES,
};
