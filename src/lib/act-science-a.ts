import type { ActDraft, ActRandom, ActScienceGenerator } from "./act-forms";
import type { TrackPassage } from "./track-questions";

/*
 * ACT Science, part A: biology and ecology. Every generator builds its tables from a small model with
 * noise, writes seven questions from the generated numbers, and throws when the data would make two
 * choices defensible. The wrapper below retries with the same random stream until a build is sound.
 */

type Qn = ActDraft & { skill: string };
type Made = { passage: TrackPassage; questions: Qn[] };
type Tbl = { caption: string; headers: string[]; rows: string[][] };

const ok = (c: boolean, m = "ambiguous data") => {
  if (!c) throw new Error(m);
};
const rd = (x: number, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const fx = (x: number, d = 1) => rd(x, d).toFixed(d);
const sg = (x: number, d = 1) => (x < 0 ? `−${fx(-x, d)}` : fx(x, d));
const noisy = (r: ActRandom, x: number, p: number) => x * (1 + r.int(-p, p) / 100);
const r5 = (x: number) => Math.round(x / 5) * 5;
const inc = (v: number[]) => v.every((x, i) => i === 0 || x > v[i - 1]!);
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const others = <T,>(r: ActRandom, all: readonly T[], keep: T, n = 3) => r.shuffle(all.filter((x) => x !== keep)).slice(0, n);

function q(skill: string, prompt: string, answer: string, wrong: string[], explanation: string): Qn {
  ok(wrong.length === 3, "need three wrong answers");
  ok(new Set([answer, ...wrong].map((s) => s.trim())).size === 4, "repeated choice");
  return { skill, prompt, answer, wrong: wrong as [string, string, string], explanation };
}

function gen(id: string, kind: ActScienceGenerator["kind"], make: (r: ActRandom) => Made): ActScienceGenerator {
  return {
    id,
    kind,
    make: (r) => {
      for (let i = 0; ; i++) {
        try {
          return make(r);
        } catch (e) {
          if (i > 150) throw e;
        }
      }
    },
  };
}

const SHAPES = ["increased only", "decreased only", "increased, then decreased", "decreased, then increased"];
function shapeOf(v: number[]): number {
  const d = v.slice(1).map((x, i) => x - v[i]!);
  if (d.every((x) => x > 0)) return 0;
  if (d.every((x) => x < 0)) return 1;
  let k = d.findIndex((x) => x < 0);
  if (k > 0 && d.slice(0, k).every((x) => x > 0) && d.slice(k).every((x) => x < 0)) return 2;
  k = d.findIndex((x) => x > 0);
  if (k > 0 && d.slice(0, k).every((x) => x < 0) && d.slice(k).every((x) => x > 0)) return 3;
  return -1;
}
function shapeQ(skill: string, prompt: string, v: number[], why: string): Qn {
  const s = shapeOf(v);
  ok(s >= 0, "no clean shape");
  return q(skill, prompt, SHAPES[s]!, SHAPES.filter((_, i) => i !== s), why);
}

/** "between lo and hi" for segment s of an ordered series, with three wrong ranges that cannot overlap it. */
function betweenQ(skill: string, prompt: string, v: number[], s: number, unit: string, why: string, d = 1): Qn {
  const f = (x: number) => fx(x, d);
  const rng = (i: number): [number, number] => [Math.min(v[i]!, v[i + 1]!), Math.max(v[i]!, v[i + 1]!)];
  const [lo, hi] = rng(s);
  const other = v
    .slice(0, -1)
    .map((_, i) => i)
    .find((i) => i !== s && (rng(i)[0] >= hi || rng(i)[1] <= lo));
  ok(other !== undefined, "no disjoint range");
  const [a, b] = rng(other!);
  return q(
    skill,
    prompt,
    `between ${f(lo)} and ${f(hi)} ${unit}`,
    [`less than ${f(Math.min(...v))} ${unit}`, `greater than ${f(Math.max(...v))} ${unit}`, `between ${f(a)} and ${f(b)} ${unit}`],
    why,
  );
}

const tbl = (caption: string, headers: string[], rows: (string | number)[][]): Tbl => ({
  caption,
  headers,
  rows: rows.map((row) => row.map(String)),
});

/* ------------------------------------------------------------------ 1. enzyme activity */

const ENZ = [
  { n: "amylase", src: "human saliva", sub: "starch", dv: "amount of starch broken down in 5 minutes", hd: "Starch broken down in 5 min (mg)", u: "mg" },
  { n: "catalase", src: "liver tissue", sub: "hydrogen peroxide (H₂O₂)", dv: "volume of O₂ gas released in 60 seconds", hd: "O₂ released in 60 s (mL)", u: "mL" },
  { n: "lipase", src: "a pancreatic extract", sub: "milk fat", dv: "amount of fatty acid released in 10 minutes", hd: "Fatty acid released in 10 min (µmol)", u: "µmol" },
  { n: "protease", src: "a fungal culture", sub: "gelatin", dv: "amount of gelatin digested in 30 minutes", hd: "Gelatin digested in 30 min (mg)", u: "mg" },
];

const enzyme = gen("sa-enzyme", "data", (r) => {
  const e = r.pick(ENZ);
  const topt = r.pick([30, 35, 40, 45]);
  const popt = r.pick([5, 6, 7, 8]);
  const temps = [0, 1, 2, 3, 4, 5].map((i) => topt - 30 + i * 10);
  const phs = [-4, -2, 0, 2, 4].map((d) => popt + d);
  const pk = r.int(120, 360) / 10;
  const w = r.int(16, 22);
  const t1 = temps[2]!;
  const gT = (t: number) => Math.exp(-(((t - topt) / (t < topt ? w : w * 0.7)) ** 2));
  const gP = (p: number) => Math.exp(-(((p - popt) / 2.4) ** 2));
  const v1 = temps.map((t) => rd(noisy(r, pk * gT(t), 4)));
  const v2 = phs.map((p) => rd(noisy(r, pk * gT(t1) * gP(p), 4)));
  v2[2] = v1[2]!;
  ok(shapeOf(v1) === 2 && v1.indexOf(Math.max(...v1)) === 3 && v1.every((x) => x >= 0.8), "table 1 shape");
  ok(shapeOf(v2) === 2 && v2.indexOf(Math.max(...v2)) === 2 && v2.every((x) => x >= 0.5), "table 2 shape");
  const u = e.u;
  const val = (x: number) => `${fx(x)} ${u}`;

  const ti = r.int(0, 5);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, what was the ${e.dv} at ${temps[ti]}°C?`,
    val(v1[ti]!),
    others(r, v1, v1[ti]!).map(val),
    `Table 1 lists ${fx(v1[ti]!)} ${u} for ${temps[ti]}°C; the other values belong to different temperatures.`,
  );
  const q2 = q(
    "Experimental design",
    "In Table 2, which of the following was the independent variable?",
    "The pH of the mixture",
    ["The temperature of the mixture", `The ${e.dv} that was measured`, `The kind of ${e.sub} used`],
    `The researchers changed the pH from one trial to the next, and the ${e.dv} was the measured result. Temperature and the substrate were kept the same.`,
  );
  const q3 = shapeQ(
    "Trends",
    `According to Table 2, as the pH increased from ${phs[0]} to ${phs[4]}, the ${e.dv}:`,
    v2,
    `It rose to ${fx(v2[2]!)} ${u} at pH ${popt} and then fell back to ${fx(v2[4]!)} ${u} at pH ${phs[4]}.`,
  );
  const s = r.int(0, 4);
  const q4 = betweenQ(
    "Interpolation",
    `At pH ${popt} and ${temps[s]! + 5}°C, the ${e.dv} would most likely be:`,
    v1,
    s,
    u,
    `${temps[s]! + 5}°C lies between ${temps[s]}°C (${fx(v1[s]!)} ${u}) and ${temps[s]! + 10}°C (${fx(v1[s + 1]!)} ${u}), so the value should fall between those two results.`,
  );
  const q5 = q(
    "Combining tables",
    `Table 2 was run at ${t1}°C. The value for pH ${popt} in Table 2 is the same as the value in Table 1 for which temperature?`,
    `${t1}°C`,
    others(r, temps, t1).map((t) => `${t}°C`),
    `Both trials used ${t1}°C and pH ${popt}, so they must give the same result, ${fx(v1[2]!)} ${u}; no other temperature in Table 1 gives that value.`,
  );
  const q6 = q(
    "Prediction",
    `Based on both tables, which conditions would most likely give the greatest ${e.dv}?`,
    `${topt}°C and pH ${popt}`,
    [`${topt}°C and pH ${phs[0]}`, `${temps[1]}°C and pH ${popt}`, `${temps[4]}°C and pH ${phs[3]}`],
    `The temperature at which the rate peaked was ${topt}°C and the pH at which it peaked was ${popt}; combining the two best settings should give the greatest rate.`,
  );
  const q7 = q(
    "Extrapolation",
    `If the trial in Table 1 were run at ${topt + 30}°C, the ${e.dv} would most likely be:`,
    `less than ${val(v1[5]!)}`,
    [`between ${val(v1[5]!)} and ${val(v1[4]!)}`, `greater than ${val(v1[3]!)}`, `the same as ${val(v1[5]!)}`],
    `Above ${topt}°C the rate dropped at every step, reaching ${fx(v1[5]!)} ${u} at ${topt + 20}°C, so a still higher temperature should give an even lower result.`,
  );
  return {
    passage: {
      id: "sa-enzyme",
      title: "Passage · Data Representation",
      intro: `Researchers studied ${e.n}, an enzyme found in ${e.src} that breaks down ${e.sub}. In each trial the same amounts of enzyme and ${e.sub} were mixed, and the ${e.dv} was measured. Table 1 shows results at pH ${popt} for six temperatures. Table 2 shows results at ${t1}°C for five pH values.`,
      tables: [
        tbl("Table 1 · pH " + popt, ["Temperature (°C)", e.hd], temps.map((t, i) => [t, fx(v1[i]!)])),
        tbl("Table 2 · " + t1 + "°C", ["pH", e.hd], phs.map((p, i) => [p, fx(v2[i]!)])),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 2. plant growth */

const plant = gen("sa-plant", "research", (r) => {
  const pl = r.pick(["bean seedlings", "radish seedlings", "sunflower seedlings", "tomato seedlings", "marigold seedlings"]);
  const gm = r.int(120, 180) / 10;
  const k = r.int(50, 80) / 10;
  const hrs = [4, 8, 12, 16];
  const g1 = hrs.map((h) => rd(noisy(r, gm * (1 - Math.exp(-h / k)), 3)));
  ok(inc(g1), "exp 1 not increasing");
  const base = g1[2]!;
  const concs = [0, 2, 4, 8, 16];
  const g2 = concs.map((c) => (c === 4 ? base : rd(noisy(r, base * Math.exp(-(((Math.log(c + 1) - Math.log(5)) / 1.6) ** 2)), 3))));
  ok(shapeOf(g2) === 2 && g2.indexOf(Math.max(...g2)) === 2, "exp 2 shape");
  const soils = ["Sand", "Loam", "Clay", "Potting mix"];
  const rel = [r.int(55, 75), 100, r.int(70, 90), r.int(105, 125)];
  const g3 = soils.map((_, i) => (i === 1 ? base : rd((base * rel[i]!) / 100)));
  ok(new Set(g3).size === 4, "exp 3 values repeat");
  const cm = (x: number) => `${fx(x)} cm`;

  const hi = r.pick([0, 1, 3]);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, the ${pl} given ${hrs[hi]} hours of light per day gained a mean height of:`,
    cm(g1[hi]!),
    others(r, g1, g1[hi]!).map(cm),
    `Table 1 lists ${fx(g1[hi]!)} cm for ${hrs[hi]} hours of light; the other values belong to different light durations.`,
  );
  const q2 = q(
    "Experimental design",
    "In Experiment 2, which factor was the independent variable?",
    "Fertilizer concentration",
    ["Hours of light per day", "Type of soil", "Mean height gained"],
    "Only the fertilizer concentration changed between groups in Experiment 2; light and soil were held at their usual settings, and height gained was the measured result.",
  );
  const q3 = shapeQ(
    "Trends",
    "According to Table 2, as the fertilizer concentration increased from 0 g/L to 16 g/L, the mean height gained:",
    g2,
    `Growth rose from ${fx(g2[0]!)} cm to a peak of ${fx(base)} cm at 4 g/L and then fell to ${fx(g2[4]!)} cm at 16 g/L.`,
  );
  const q4 = q(
    "Interpretation of data",
    "In Experiment 1, how much more height did the plants given 12 hours of light gain than the plants given 4 hours?",
    cm(g1[2]! - g1[0]!),
    [cm(g1[2]! - g1[1]!), cm(g1[3]! - g1[2]!), cm(g1[3]! - g1[0]!)],
    `Subtract the 4-hour result from the 12-hour result: ${fx(g1[2]!)} − ${fx(g1[0]!)} = ${fx(g1[2]! - g1[0]!)} cm. The other differences compare different pairs of groups.`,
  );
  const q5 = q(
    "Combining experiments",
    "Unless a factor was being tested, plants received 12 hours of light, 4 g/L of fertilizer, and loam soil. Which three groups were therefore grown under identical conditions?",
    "The 12-hour group, the 4 g/L group, and the loam group",
    ["The 16-hour group, the 4 g/L group, and the loam group", "The 12-hour group, the 8 g/L group, and the loam group", "The 12-hour group, the 4 g/L group, and the clay group"],
    `Those three groups each received the standard light, fertilizer, and soil, which is why all three show the same mean height gain of ${fx(base)} cm.`,
  );
  const q6 = betweenQ(
    "Interpolation",
    `If ${pl} had been given 10 hours of light per day, their mean height gained would most likely be:`,
    g1,
    1,
    "cm",
    `10 hours lies between 8 hours (${fx(g1[1]!)} cm) and 12 hours (${fx(g1[2]!)} cm), where growth was rising, so the result should fall between those values.`,
  );
  const q7 = q(
    "Hypothesis testing",
    "A student hypothesized that more fertilizer always produces more growth. Which result in Experiment 2 contradicts this hypothesis?",
    "Plants given 16 g/L grew less than plants given 4 g/L",
    ["Plants given 2 g/L grew more than plants given 0 g/L", "Plants given 4 g/L grew more than plants given 2 g/L", "Plants given 8 g/L grew more than plants given 0 g/L"],
    `At 16 g/L the gain was only ${fx(g2[4]!)} cm, below the ${fx(base)} cm at 4 g/L, so more fertilizer did not always mean more growth; the other comparisons agree with the hypothesis.`,
  );
  return {
    passage: {
      id: "sa-plant",
      title: "Passage · Research Summaries",
      intro: `A class studied how three factors affect the growth of ${pl}. Each group had 12 plants. After 14 days the students recorded the mean height gained. Unless a factor was being tested, plants received 12 hours of light per day, 4 g/L of fertilizer solution, and loam soil.`,
      paragraphs: [
        "Experiment 1: Groups of plants were given 4, 8, 12, or 16 hours of light per day.",
        "Experiment 2: Groups of plants were watered with fertilizer solutions of 0, 2, 4, 8, or 16 g/L.",
        "Experiment 3: Groups of plants were grown in sand, loam, clay, or potting mix.",
      ],
      tables: [
        tbl("Table 1 · Experiment 1", ["Light (hours/day)", "Mean height gained (cm)"], hrs.map((h, i) => [h, fx(g1[i]!)])),
        tbl("Table 2 · Experiment 2", ["Fertilizer (g/L)", "Mean height gained (cm)"], concs.map((c, i) => [c, fx(g2[i]!)])),
        tbl("Table 3 · Experiment 3", ["Soil", "Mean height gained (cm)"], soils.map((s, i) => [s, fx(g3[i]!)])),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 3. photosynthesis and respiration */

const photo = gen("sa-photo", "data", (r) => {
  const I = [0, 50, 100, 200, 400, 800];
  const Ps = r.int(150, 220) / 10;
  const ks = r.int(250, 350);
  const Rs = r.int(15, 25) / 10;
  const Ph = r.int(55, 85) / 10;
  const kh = r.int(70, 110);
  const Rh = r.int(5, 10) / 10;
  const net = (P: number, kk: number, R: number, i: number) => (i === 0 ? rd(-R) : rd(noisy(r, P * (1 - Math.exp(-i / kk)), 2) - R));
  const sun = I.map((i) => net(Ps, ks, Rs, i));
  const shade = I.map((i) => net(Ph, kh, Rh, i));
  ok(inc(sun) && inc(shade), "not increasing");
  ok(sun[5]! - sun[4]! >= 2 && shade[5]! - shade[4]! < 0.6 && shade[5]! + 3 <= sun[5]!, "plateau shapes");
  const rel = { Red: r.int(92, 100), Blue: r.int(85, 97), Yellow: r.int(50, 65), Green: r.int(30, 45) };
  const gross = sun[4]! + Rs;
  const colours = Object.keys(rel) as (keyof typeof rel)[];
  const t2 = colours.map((c) => rd((gross * rel[c]) / 100 - Rs));
  const green = t2[colours.indexOf("Green")]!;
  ok(new Set(t2).size === 4, "colours repeat");
  const u = "µmol CO₂/m²/s";
  const incs = sun.slice(1).map((x, i) => x - sun[i]!);
  const top = Math.max(...incs);
  ok(incs.filter((x) => top - x < 0.4).length === 1, "interval margin");
  const labels = I.slice(0, -1).map((a, i) => `${a} to ${I[i + 1]}`);

  const ii = r.pick([2, 3, 4]);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, what was the net CO₂ uptake of the sun plant at a light intensity of ${I[ii]}?`,
    `${sg(sun[ii]!)} ${u}`,
    [`${sg(sun[ii - 1]!)} ${u}`, `${sg(sun[ii + 1]!)} ${u}`, `${sg(shade[ii]!)} ${u}`],
    `The sun plant column of Table 1 gives ${sg(sun[ii]!)} at an intensity of ${I[ii]}; the other values are for other intensities or for the shade plant.`,
  );
  const q2 = q(
    "Interpretation of data",
    `At a light intensity of 0 the net CO₂ uptake of each plant was negative. This is most likely because, in darkness, the plants:`,
    "released CO₂ by respiration but could not carry out photosynthesis",
    ["took in CO₂ for photosynthesis faster than they released it", "closed their stomata and stopped all gas exchange", "carried out photosynthesis using stored light energy only"],
    `With no light there is no photosynthesis to use CO₂, yet respiration continues to release it, so the net uptake falls below zero (${sg(sun[0]!)} for the sun plant).`,
  );
  const q3 = q(
    "Interpretation of data",
    "According to Table 2, which color of light gave the lowest net CO₂ uptake for the sun plant?",
    "Green",
    others(r, colours, "Green"),
    `Green light gave only ${sg(green)} ${u}, the lowest value in Table 2, because green light is absorbed poorly by chlorophyll.`,
  );
  const bi = incs.indexOf(top);
  const q4 = q(
    "Trends",
    "For the sun plant, the greatest increase in net CO₂ uptake occurred between which two light intensities?",
    labels[bi]!,
    others(r, labels, labels[bi]!),
    `The sun plant's net uptake rose by ${fx(top)} between ${labels[bi]}, which is more than the change across any other pair of neighboring intensities.`,
  );
  const q5 = q(
    "Comparison",
    "Between light intensities of 400 and 800, how did the change in net CO₂ uptake of the shade plant compare with that of the sun plant?",
    "The shade plant's increase was smaller",
    ["The shade plant's increase was larger", "The two plants changed by the same amount", "The shade plant's net uptake decreased"],
    `The shade plant rose by only ${fx(shade[5]! - shade[4]!)}, since it was nearly saturated, while the sun plant rose by ${fx(sun[5]! - sun[4]!)}.`,
  );
  const q6 = q(
    "Combining tables",
    "Table 2 was measured at a light intensity of 400. Compared with white light at 400 (Table 1), the net CO₂ uptake of the sun plant in green light was lower by:",
    `${fx(sun[4]! - green)} ${u}`,
    [`${fx(sun[4]! - t2[colours.indexOf("Yellow")]!)} ${u}`, `${fx(sun[4]! - t2[colours.indexOf("Blue")]!)} ${u}`, `${sg(green)} ${u}`],
    `White light at 400 gave ${sg(sun[4]!)} and green light gave ${sg(green)}, so the difference is ${fx(sun[4]! - green)}; the other answers use a different color or only one value.`,
  );
  const q7 = q(
    "Prediction",
    "If the shade plant were tested at a light intensity of 1,200, its net CO₂ uptake would most likely be:",
    `close to ${fx(shade[5]!)} ${u}, its value at 800`,
    [`about ${fx(shade[5]! * 2)} ${u}, double its value at 800`, `below zero, because respiration would exceed photosynthesis`, `greater than ${fx(sun[5]!)} ${u}, the sun plant's value at 800`],
    `The shade plant's uptake leveled off near ${fx(shade[5]!)} between 400 and 800, so more light should change it very little, and it would stay far below the sun plant.`,
  );
  return {
    passage: {
      id: "sa-photo",
      title: "Passage · Data Representation",
      intro: `Net CO₂ uptake is the CO₂ a leaf absorbs for photosynthesis minus the CO₂ it releases by respiration. A positive value means the leaf absorbs CO₂ overall. Researchers measured the net CO₂ uptake of a sun plant and a shade plant at six light intensities (Table 1). Then they exposed the sun plant to four colors of light, all at an intensity of 400 (Table 2).`,
      tables: [
        tbl("Table 1 · White light", ["Light intensity (µmol photons/m²/s)", "Sun plant (µmol CO₂/m²/s)", "Shade plant (µmol CO₂/m²/s)"], I.map((x, i) => [x, sg(sun[i]!), sg(shade[i]!)])),
        tbl("Table 2 · Sun plant at intensity 400", ["Color of light", "Net CO₂ uptake (µmol CO₂/m²/s)"], colours.map((c, i) => [c, sg(t2[i]!)])),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 4. populations */

const POPS = [
  { a: "Paramecium aurelia", b: "Paramecium caudatum", u: "cells/mL", nut: "Bacterial food (g/L)", what: "nutrient broth" },
  { a: "yeast strain A", b: "yeast strain B", u: "cells/mL (×10⁴)", nut: "Glucose (g/L)", what: "sugar solution" },
  { a: "Daphnia pulex", b: "Daphnia magna", u: "individuals/L", nut: "Algae (g/L)", what: "pond water" },
];

const pop = gen("sa-pop", "research", (r) => {
  const p = r.pick(POPS);
  const K = r.int(40, 70) * 10;
  const N0 = r.int(2, 5) * 5;
  const rr = r.int(55, 75) / 100;
  const days = [0, 2, 4, 6, 8, 10];
  const v1 = days.map((t, i) => (i === 0 ? N0 : r5(noisy(r, K / (1 + ((K - N0) / N0) * Math.exp(-rr * t)), 3))));
  ok(inc(v1) && v1[5]! - v1[4]! < v1[4]! - v1[3]! && v1[5]! >= 0.85 * K, "growth curve");
  const incs = v1.slice(1).map((x, i) => x - v1[i]!);
  const top = Math.max(...incs);
  ok(incs.filter((x) => top - x < 20).length === 1, "interval margin");
  const labels = days.slice(0, -1).map((a, i) => `Day ${a} to day ${days[i + 1]}`);
  const N10 = v1[5]!;
  const nuts = [0.25, 0.5, 1, 2];
  const v2 = nuts.map((n) => (n === 0.5 ? N10 : r5(noisy(r, N10 * (n / 0.5) ** 0.85, 3))));
  ok(inc(v2), "nutrient trend");
  const aAlone = N10;
  const aTog = r5((aAlone * r.int(35, 65)) / 100);
  const bAlone = r5((N10 * r.int(80, 120)) / 100);
  const bTog = r5((bAlone * r.int(55, 85)) / 100);
  const pct = Math.round((1 - aTog / aAlone) * 100);
  const pctB = Math.round((1 - bTog / bAlone) * 100);
  const u = p.u;

  const di = r.pick([2, 3, 4]);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, the population of Species A on day ${days[di]} was:`,
    `${v1[di]} ${u}`,
    [`${v1[di - 1]} ${u}`, `${v1[di + 1]} ${u}`, `${v1[5]} ${u}`],
    `Table 1 gives ${v1[di]} ${u} on day ${days[di]}; the other values are from earlier or later days.`,
  );
  const q2 = q(
    "Interpretation of data",
    "In Experiment 1, the population leveled off between day 8 and day 10. This most likely happened because:",
    "limited nutrients and space kept the culture from supporting more individuals",
    ["the temperature of the culture rose steadily", "the original individuals stopped reproducing at day 2", "the culture received extra nutrients on day 8"],
    `Growth slowed to ${v1[5]! - v1[4]!} ${u} per two days as the population neared its limit, which points to scarce resources rather than any change added to the culture.`,
  );
  const bi = incs.indexOf(top);
  const q3 = q(
    "Trends",
    "In Experiment 1, the population of Species A increased by the greatest amount during which time interval?",
    labels[bi]!,
    others(r, labels, labels[bi]!),
    `The population grew by ${top} ${u} from ${labels[bi]!.toLowerCase()}, more than during any other two-day interval.`,
  );
  const q4 = shapeQ(
    "Trends",
    "According to Table 2, as the amount of nutrient increased, the population of Species A on day 10:",
    v2,
    `It rose from ${v2[0]} ${u} at 0.25 g/L to ${v2[3]} ${u} at 2 g/L, so more nutrient supported a larger population.`,
  );
  const q5 = betweenQ(
    "Interpolation",
    `If the nutrient amount in Experiment 2 had been 1.5 g/L, the population of Species A on day 10 would most likely have been:`,
    v2,
    2,
    u,
    `1.5 g/L lies between 1 g/L (${v2[2]} ${u}) and 2 g/L (${v2[3]} ${u}), and the population rose with nutrient, so the result should fall between those values.`,
    0,
  );
  const q6 = q(
    "Combining tables",
    "The population of Species A on day 10 in Experiment 1 matches one value in Table 2. Which nutrient amount was most likely used in Experiment 1?",
    "0.5 g/L",
    ["0.25 g/L", "1 g/L", "2 g/L"],
    `Experiment 1 ended with ${N10} ${u}, the same number Table 2 lists for 0.5 g/L, so that was the nutrient amount in the Experiment 1 culture.`,
  );
  const q7 = q(
    "Interpretation of data",
    "Compared with Species A grown alone, the population of Species A grown together with Species B was lower by about:",
    `${pct}%`,
    [`${Math.round(((aAlone - aTog) / aTog) * 100)}%`, `${100 - pct}%`, `${pctB}%`],
    `Species A fell from ${aAlone} to ${aTog}, a drop of ${aAlone - aTog}, which is ${pct}% of ${aAlone}; dividing by the smaller number or using Species B gives different percentages.`,
  );
  return {
    passage: {
      id: "sa-pop",
      title: "Passage · Research Summaries",
      intro: `Students studied the growth of two species, Species A (${p.a}) and Species B (${p.b}), in cultures of ${p.what}. Population sizes were measured in ${u}. In every culture, 10 days passed before the final count.`,
      paragraphs: [
        "Experiment 1: Species A was grown alone in a culture with a fixed amount of nutrient (not shown), and its population was counted every 2 days.",
        "Experiment 2: Species A was grown alone in four cultures that differed only in nutrient amount, and the population was counted on day 10.",
        "Experiment 3: Each species was grown alone, and the two species were also grown together, using the same nutrient amount as in Experiment 1. Populations were counted on day 10.",
      ],
      tables: [
        tbl("Table 1 · Experiment 1", ["Day", `Species A (${u})`], days.map((d, i) => [d, v1[i]!])),
        tbl("Table 2 · Experiment 2", [p.nut, `Species A on day 10 (${u})`], nuts.map((n, i) => [n, v2[i]!])),
        tbl("Table 3 · Experiment 3", ["Culture", `Species A (${u})`, `Species B (${u})`], [
          ["Each grown alone", aAlone, bAlone],
          ["Grown together", aTog, bTog],
        ]),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 5. genetics crosses */

const CROSSES = [
  { org: "pea plants", g1: ["tall stems", "short stems"], g2: ["purple flowers", "white flowers"] },
  { org: "fruit flies", g1: ["red eyes", "sepia eyes"], g2: ["normal wings", "vestigial wings"] },
  { org: "corn plants", g1: ["purple kernels", "yellow kernels"], g2: ["smooth kernels", "wrinkled kernels"] },
  { org: "tomato plants", g1: ["tall vines", "dwarf vines"], g2: ["smooth fruit", "fuzzy fruit"] },
];

const cross = gen("sa-cross", "research", (r) => {
  const c = r.pick(CROSSES);
  const [d1, r1] = c.g1 as [string, string];
  const [d2, r2] = c.g2 as [string, string];
  const k1 = r.int(60, 150);
  const D = Math.round(noisy(r, 3 * k1, 5));
  const R = 4 * k1 - D;
  ok(D / R > 2.3 && D / R < 3.8, "exp 1 ratio");
  const k2 = r.int(40, 120);
  const t1 = Math.round(noisy(r, k2, 6));
  const t0 = 2 * k2 - t1;
  ok(t1 / t0 > 0.8 && t1 / t0 < 1.25, "exp 2 ratio");
  const k3 = r.int(25, 50);
  const c3 = [9, 3, 3, 1].map((m) => Math.round(noisy(r, m * k3, 8)));
  const T = sum(c3);
  const lab3 = [`${d1} and ${d2}`, `${d1} and ${r2}`, `${r1} and ${d2}`, `${r1} and ${r2}`];
  ok(c3[0]! / c3[3]! > 7 && c3[0]! / c3[3]! < 11.5, "exp 3 ratio");
  ok(c3[3]! < Math.min(c3[1]!, c3[2]!) - 5, "smallest class");
  const p1 = Math.round(((c3[0]! + c3[1]!) / T) * 100);
  ok(p1 >= 72 && p1 <= 78, "dominant fraction");
  const N = r.pick([800, 1200, 1600]);

  const q1 = q(
    "Interpretation of data",
    `According to Table 1, how many F₂ ${c.org} showed ${r1}?`,
    String(R),
    [String(D), String(D + R), String(D - R)],
    `Table 1 lists ${R} F₂ offspring with ${r1}; ${D} is the number with ${d1}, and ${D + R} is the total.`,
  );
  const q2 = q(
    "Interpretation of data",
    `In Experiment 1, the ratio of F₂ offspring with ${d1} to F₂ offspring with ${r1} was closest to:`,
    "3 : 1",
    ["1 : 1", "2 : 1", "9 : 1"],
    `${D} : ${R} is about ${fx(D / R)} to 1, which rounds to 3 : 1; a 1 : 1 ratio would appear only in a test cross.`,
  );
  const q3 = q(
    "Drawing conclusions",
    `In Experiment 2, ${t1} offspring showed ${d1} and ${t0} showed ${r1}. This result suggests that the F₁ ${c.org} used in the cross were:`,
    "heterozygous for the trait",
    ["homozygous dominant for the trait", "homozygous recessive for the trait", "not carrying either allele"],
    `A test cross gives about equal numbers of both types (${t1} and ${t0}) only if the F₁ parent makes both kinds of gametes, which means it is heterozygous.`,
  );
  const q4 = q(
    "Prediction",
    `If Experiment 1 had produced ${N} F₂ offspring, about how many would be expected to show ${r1}?`,
    String(N / 4),
    [String((N * 3) / 4), String(N / 2), String(Math.round(N / 3))],
    `Experiment 1 gave a 3 : 1 ratio, so one fourth of ${N} offspring, or ${N / 4}, should show the recessive trait.`,
  );
  const mi = c3.indexOf(Math.min(...c3));
  const q5 = q(
    "Interpretation of data",
    "In Experiment 3, which group of F₂ offspring was the smallest?",
    lab3[mi]!,
    lab3.filter((_, i) => i !== mi),
    `The group with ${lab3[mi]} had only ${c3[mi]} offspring, fewer than any other group in Table 3.`,
  );
  const q6 = q(
    "Combining experiments",
    `In Experiment 3, about what percent of all F₂ offspring showed ${d1}? (Compare with Experiment 1.)`,
    "About 75%",
    ["About 56%", "About 50%", "About 25%"],
    `Adding the two groups with ${d1} gives ${c3[0]! + c3[1]!} of ${T} offspring, or ${p1}%, matching the 3 : 1 ratio for this trait found in Experiment 1.`,
  );
  const q7 = q(
    "Drawing conclusions",
    "Which conclusion about the two genes is best supported by Experiment 3?",
    "They are inherited independently of each other",
    ["They are linked and almost always inherited together", "They are controlled by one single gene", `The allele for ${r1} is lost in the F₂ generation`],
    `The four groups appeared in roughly a 9 : 3 : 3 : 1 pattern (${c3.join(", ")}), which is what independent assortment predicts; linked genes would mostly give parental combinations.`,
  );
  return {
    passage: {
      id: "sa-cross",
      title: "Passage · Research Summaries",
      intro: `Students studied the inheritance of two traits in ${c.org}: ${d1} (dominant) versus ${r1} (recessive), and ${d2} (dominant) versus ${r2} (recessive). Parent plants or flies that were true-breeding for both dominant traits were crossed with those true-breeding for both recessive traits. All F₁ offspring showed both dominant traits.`,
      paragraphs: [
        `Experiment 1: F₁ offspring were crossed with each other, and the F₂ offspring were counted for the ${d1} versus ${r1} trait.`,
        `Experiment 2: F₁ offspring were crossed with ${r1} individuals that were homozygous recessive, and the offspring were counted for the same trait.`,
        "Experiment 3: F₁ offspring were crossed with each other again, and the F₂ offspring were counted for both traits at once.",
      ],
      tables: [
        tbl("Table 1 · Experiment 1", ["F₂ offspring", "Number"], [[d1, D], [r1, R]]),
        tbl("Table 2 · Experiment 2", ["Offspring", "Number"], [[d1, t1], [r1, t0]]),
        tbl("Table 3 · Experiment 3", ["F₂ offspring", "Number"], lab3.map((l, i) => [l, c3[i]!])),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 6. microbiology */

const ABX = ["Alvocin", "Brelmycin", "Corvaxin", "Duratin", "Elvomycin", "Fenzacin", "Garnomycin"];

const microbe = gen("sa-microbe", "data", (r) => {
  const abx = r.shuffle(ABX).slice(0, 4);
  const zk = abx.map(() => r.int(6, 26));
  const zl = abx.map(() => r.int(6, 26));
  const both = abx.filter((_, i) => zk[i]! >= 15 && zl[i]! >= 15);
  ok(both.length === 1, "exactly one effective on both");
  ok(zl.filter((x) => x === Math.max(...zl)).length === 1, "unique best on L");
  const z20 = zk[0]!;
  ok(z20 >= 10, "dose baseline");
  const doses = [5, 10, 20, 40, 80];
  const zz = doses.map((d) => (d === 20 ? z20 : Math.round(noisy(r, z20 * (1 + 0.35 * Math.log2(d / 20)), 3))));
  ok(inc(zz) && zz[0]! >= 2, "dose trend");
  const mm = (x: number) => `${x} mm`;

  const i = r.int(0, 3);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, what was the diameter of the zone of inhibition for ${abx[i]} against Strain L?`,
    mm(zl[i]!),
    [mm(zk[i]!), ...others(r, zl, zl[i]!, 2).map(mm)],
    `The Strain L column of Table 1 lists ${zl[i]} mm for ${abx[i]}; ${zk[i]} mm is its zone against Strain K.`,
  );
  const q2 = q(
    "Experimental design",
    "A disk with no antibiotic was included in the experiment. Its main purpose was to:",
    "show that the paper disk alone does not stop bacterial growth",
    ["show that all antibiotics work equally well", "count how many bacteria were on the plate at the start", "make the zones around the other disks larger"],
    "A control disk with no antibiotic gave a zone of 0 mm, so any clear zone around the other disks can be credited to the antibiotic and not to the disk itself.",
  );
  const bl = zl.indexOf(Math.max(...zl));
  const q3 = q(
    "Interpretation of data",
    "Which antibiotic was most effective against Strain L, based on Table 1?",
    abx[bl]!,
    abx.filter((_, j) => j !== bl),
    `${abx[bl]} produced the largest zone against Strain L, ${zl[bl]} mm, and a larger zone of inhibition means stronger activity.`,
  );
  const q4 = shapeQ(
    "Trends",
    `According to Table 2, as the dose of ${abx[0]} increased from 5 µg to 80 µg, the zone of inhibition for Strain K:`,
    zz,
    `The zone grew from ${zz[0]} mm at 5 µg to ${zz[4]} mm at 80 µg without ever shrinking, so the effect rose with dose.`,
  );
  const s = r.pick([1, 2, 3]);
  const q5 = betweenQ(
    "Interpolation",
    `A disk containing ${[0, 0, 15, 30, 60][s + 1] ?? 30} µg of ${abx[0]} was tested on Strain K. The zone of inhibition would most likely be:`,
    zz,
    s,
    "mm",
    `${doses[s]! + (doses[s + 1]! - doses[s]!) / 2} µg lies between ${doses[s]} µg (${zz[s]} mm) and ${doses[s + 1]} µg (${zz[s + 1]} mm), where the zone kept growing.`,
    0,
  );
  const q6 = q(
    "Combining tables",
    `All disks in Table 1 held the same dose. The zone for ${abx[0]} against Strain K in Table 1 matches a result in Table 2. Which dose was most likely on each disk in Table 1?`,
    "20 µg",
    others(r, [5, 10, 40, 80], -1).map((d) => `${d} µg`),
    `Table 1 shows ${z20} mm for ${abx[0]} on Strain K, the same as Table 2 gives at 20 µg, so the Table 1 disks most likely held 20 µg.`,
  );
  const q7 = q(
    "Drawing conclusions",
    "A doctor needs an antibiotic that produces a zone of at least 15 mm against both Strain K and Strain L. Based on Table 1, which antibiotic should be chosen?",
    both[0]!,
    abx.filter((a) => a !== both[0]),
    `Only ${both[0]} reached at least 15 mm against both strains; each other antibiotic fell below 15 mm for at least one strain.`,
  );
  return {
    passage: {
      id: "sa-microbe",
      title: "Passage · Data Representation",
      intro: `Microbiologists tested antibiotics against two bacterial strains. Each strain was spread on its own plate. Paper disks soaked in an antibiotic were placed on the plate, and after 24 hours the clear zone around each disk (the zone of inhibition) was measured. In Table 1, every disk held the same dose of antibiotic. In Table 2, disks with different doses of ${abx[0]} were tested on Strain K.`,
      tables: [
        tbl("Table 1 · Zone of inhibition", ["Disk", "Strain K (mm)", "Strain L (mm)"], [...abx.map((a, j) => [a, zk[j]!, zl[j]!]), ["No antibiotic (control)", 0, 0]]),
        tbl(`Table 2 · ${abx[0]} on Strain K`, ["Dose (µg)", "Zone of inhibition (mm)"], doses.map((d, j) => [d, zz[j]!])),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 7. animal behavior */

type Stim = { n: string; p: string; x: string };
const BEH: { o: string; A: Stim; B: Stim }[] = [
  { o: "pill bugs", A: { n: "moisture", p: "moist side", x: "dry side" }, B: { n: "light", p: "dark side", x: "bright side" } },
  { o: "earthworms", A: { n: "soil moisture", p: "moist side", x: "dry side" }, B: { n: "light", p: "dark side", x: "lighted side" } },
  { o: "flour beetle larvae", A: { n: "light", p: "dark side", x: "lighted side" }, B: { n: "temperature", p: "cooler side", x: "warmer side" } },
  { o: "planarian flatworms", A: { n: "light", p: "dark side", x: "lighted side" }, B: { n: "temperature", p: "cooler side", x: "warmer side" } },
];

const behavior = gen("sa-behavior", "data", (r) => {
  const b = r.pick(BEH);
  const N = r.pick([20, 30, 40]);
  const times = [0, 2, 4, 6, 8, 10];
  const pa = r.int(75, 92) / 100;
  const pb = r.int(65, 90) / 100;
  ok(Math.abs(pa - pb) >= 0.12, "stimuli too close");
  const tau = r.int(25, 40) / 10;
  const curve = (pf: number) => times.map((t) => (t === 0 ? N / 2 : Math.min(N, Math.round(N * (0.5 + (pf - 0.5) * (1 - Math.exp(-t / tau))) + r.int(-1, 1)))));
  const c1 = curve(pa);
  const c2 = curve(pb);
  ok(c1[5]! > 0.7 * N && c2[5]! > 0.65 * N, "weak preference");
  ok(c1.slice(1).every((x, i) => x >= c1[i]!) && c2.slice(1).every((x, i) => x >= c2[i]!), "counts fall");
  const aStronger = c1[5]! > c2[5]!;
  const strong = aStronger ? b.A : b.B;
  const weak = aStronger ? b.B : b.A;
  const sideStrong = Math.round((N * r.int(60, 80)) / 100);
  const sideX = aStronger ? sideStrong : N - sideStrong;
  const sideY = N - sideX;
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  const ti = r.pick([2, 3, 4]);
  const q1 = q(
    "Interpretation of data",
    `According to Table 1, how many ${b.o} were on the ${b.A.p} after ${times[ti]} minutes?`,
    String(c1[ti]!),
    [String(N - c1[ti]!), String(N / 2), String(c1[5]!)],
    `Table 1 lists ${c1[ti]} on the ${b.A.p} at ${times[ti]} minutes; ${N - c1[ti]!} is the count on the other side.`,
  );
  const q2 = q(
    "Interpretation of data",
    `At 10 minutes in Table 1, how many more ${b.o} were on the ${b.A.p} than on the ${b.A.x}?`,
    String(2 * c1[5]! - N),
    [String(c1[5]!), String(N - c1[5]!), String(c1[5]! - N / 2)],
    `${c1[5]} were on the ${b.A.p} and ${N - c1[5]!} on the ${b.A.x}, a difference of ${2 * c1[5]! - N}.`,
  );
  const q3 = q(
    "Drawing conclusions",
    `Table 2 supports which conclusion about the ${b.o}?`,
    `They tended to move toward the ${b.B.p}`,
    [`They tended to move toward the ${b.B.x}`, "They had no preference, because the counts stayed near half", "They moved toward whichever side was closest to where they were released"],
    `The count on the ${b.B.p} rose from ${N / 2} to ${c2[5]} by 10 minutes, so the animals moved toward that side and not randomly.`,
  );
  const pct = Math.round((c2[5]! / N) * 100);
  const q4 = q(
    "Interpretation of data",
    `At 10 minutes in Table 2, about what percent of the ${b.o} were on the ${b.B.p}?`,
    `${pct}%`,
    [`${100 - pct}%`, `${c2[5]}%`, `${Math.round(pct / 2)}%`],
    `${c2[5]} of ${N} is ${pct}%; the other percentages come from the opposite side, the raw count, or a half of the value.`,
  );
  const q5 = q(
    "Comparison",
    `Comparing Tables 1 and 2 at 10 minutes, which stimulus did the ${b.o} respond to more strongly?`,
    cap(strong.n),
    [cap(weak.n), "Both stimuli equally", "It cannot be determined from the tables"],
    `At 10 minutes ${aStronger ? c1[5] : c2[5]} of ${N} chose the ${strong.p} compared with ${aStronger ? c2[5] : c1[5]} of ${N} for the ${weak.p}, so ${strong.n} had the stronger effect.`,
  );
  const q6 = q(
    "Combining experiments",
    `In Table 3, which stimulus appeared to have the greater influence on where the ${b.o} settled?`,
    cap(strong.n),
    [cap(weak.n), "Neither, because the animals were spread evenly", "Both equally"],
    `Most animals (${sideStrong} of ${N}) went to the side with the ${strong.p}, matching the finding from Tables 1 and 2 that ${strong.n} was the stronger stimulus.`,
  );
  const scaled = Math.round((c1[5]! / N) * 60);
  const q7 = q(
    "Prediction",
    `If the Table 1 experiment had used 60 ${b.o} instead of ${N}, about how many would be expected on the ${b.A.p} at 10 minutes?`,
    String(scaled),
    [String(c1[5]!), String(60 - scaled), "30"],
    `${c1[5]} of ${N} is a fraction of ${fx(c1[5]! / N, 2)}, and the same fraction of 60 animals is about ${scaled}.`,
  );
  return {
    passage: {
      id: "sa-behavior",
      title: "Passage · Data Representation",
      intro: `A biologist studied the behavior of ${b.o} in a two-sided choice chamber. In each trial, ${N} ${b.o} were placed in the chamber with half on each side, and the number on each side was counted over 10 minutes. In Table 1 the sides differed in ${b.A.n} only. In Table 2 the sides differed in ${b.B.n} only. In Table 3 both stimuli were varied at once: one side had the ${b.A.p.replace(" side", "")} condition with the ${b.B.x.replace(" side", "")} condition, and the other had the reverse.`,
      tables: [
        tbl("Table 1 · Difference in " + b.A.n, ["Time (min)", `On ${b.A.p}`, `On ${b.A.x}`], times.map((t, i) => [t, c1[i]!, N - c1[i]!])),
        tbl("Table 2 · Difference in " + b.B.n, ["Time (min)", `On ${b.B.p}`, `On ${b.B.x}`], times.map((t, i) => [t, c2[i]!, N - c2[i]!])),
        tbl("Table 3 · Both stimuli at 10 min", ["Side", "Conditions", "Number of animals"], [
          ["Side X", `${b.A.p}, ${b.B.x}`, sideX],
          ["Side Y", `${b.A.x}, ${b.B.p}`, sideY],
        ]),
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
});

/* ------------------------------------------------------------------ 8. conflicting viewpoints */

function breathing(r: ActRandom): Made {
  const b = r.int(10, 14);
  const n = Math.round((b * r.int(17, 23)) / 10);
  const co2 = r.pick([4, 5, 6]);
  const q1 = q(
    "Interpretation of data",
    `In the resting test described in the passage, the breathing rate rose by how many breaths per minute?`,
    String(n - b),
    [String(n), String(b), String(n + b)],
    `The rate went from ${b} to ${n} breaths per minute, a rise of ${n - b}; ${n} is only the final rate.`,
  );
  const q2 = q(
    "Identifying viewpoints",
    "Which student states that signals from moving muscles and joints raise the breathing rate?",
    "Student 3",
    ["Student 1", "Student 2", "All three students"],
    "Only Student 3 argues that nerve signals from working muscles and joints drive breathing; Students 1 and 2 point to chemical changes in the blood.",
  );
  const q3 = q(
    "Comparing viewpoints",
    "Students 1 and 2 would both agree with which statement?",
    "Chemical sensors detect changes in the blood and tell the brain to adjust breathing",
    ["Nerve signals from muscles start the increase before blood chemistry changes", "Blood O₂ is the main signal that controls breathing", "Blood CO₂ has almost no effect on breathing"],
    "Both students say sensors detect blood chemistry, although they disagree about whether CO₂ or O₂ is the main signal; Student 3 is the one who relies on nerve signals.",
  );
  const q4 = q(
    "Predicting from a viewpoint",
    "Student 1 would most likely predict that a resting person who breathes air with extra CO₂ would:",
    "breathe faster",
    ["breathe slower", "show no change in breathing", "breathe faster only if the muscles were moving"],
    "Student 1 says rising CO₂ lowers blood pH and speeds breathing, and this would happen even at rest because it depends on blood chemistry and not on muscle movement.",
  );
  const q5 = q(
    "Evaluating evidence",
    `In the resting test, people breathed air with ${co2}% CO₂ and normal O₂ and their breathing rate rose from ${b} to ${n}. Which students' explanations are supported?`,
    "Student 1 only",
    ["Student 2 only", "Student 3 only", "Students 2 and 3"],
    "The rate rose with extra CO₂ while O₂ and muscle activity stayed normal, which fits Student 1; Student 2 expects no change and Student 3 requires muscle movement.",
  );
  const q6 = q(
    "Evaluating evidence",
    "Which finding would best support Student 3's explanation but not the explanations of Students 1 and 2?",
    "Breathing rate rises within seconds of a person starting to move, before blood CO₂ or O₂ changes",
    ["Breathing rate rises when a resting person breathes air with extra CO₂", "Breathing rate rises when a resting person breathes air low in O₂", "Breathing rate stays high for several minutes after exercise ends"],
    "Only a rise that happens before any blood change points to a nerve signal from the muscles; the other findings can be explained by blood chemistry alone.",
  );
  const q7 = q(
    "Evaluating evidence",
    "Which finding would most weaken Student 2's explanation?",
    "Breathing rate rises during exercise even when extra O₂ keeps blood O₂ high",
    ["Blood O₂ falls during exercise", "Sensors that detect low blood O₂ exist in major arteries", "Resting people at high altitude breathe faster than at sea level"],
    "If breathing still rises when blood O₂ cannot fall, low O₂ cannot be the main cause, which undermines Student 2; the other findings fit Student 2.",
  );
  return {
    passage: {
      id: "sa-viewpoints-breathing",
      title: "Passage · Conflicting Viewpoints",
      intro: "During hard exercise a person's breathing rate rises quickly. Three students offer different explanations for the signal that drives this increase. In one resting test, volunteers breathed air containing extra CO₂ (about " + co2 + "%) and normal O₂, and their breathing rate rose from " + b + " to " + n + " breaths per minute.",
      paragraphs: [
        "Student 1: Breathing is controlled mainly by the CO₂ level in the blood. Rising CO₂ lowers blood pH, and sensors detect this and signal the brainstem to speed up breathing. Blood O₂ must fall very far before it affects breathing.",
        "Student 2: Breathing is controlled mainly by the O₂ level in the blood. Working muscles use O₂ quickly, so blood O₂ falls, and sensors in the arteries detect the drop and speed up breathing. CO₂ has little effect.",
        "Student 3: Breathing is raised mainly by nerve signals sent from moving muscles and joints to the brain. These signals begin as soon as movement starts, before blood chemistry changes. Chemical changes play almost no role.",
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
}

function frogs(r: ActRandom): Made {
  const a = r.int(34, 44);
  const n = a + r.int(6, 14);
  const d = r.int(14, 22);
  const m = a - d;
  const dl = Math.round((d * r.int(75, 92)) / 100);
  const ml = Math.round((m * r.int(10, 25)) / 100);
  const b = a - dl - ml;
  ok(b >= 3 && dl / d - ml / m >= 0.4, "frog numbers");
  const lost = a - b;
  const pct = Math.round((lost / a) * 100);
  const q1 = q(
    "Interpretation of data",
    `According to the passage, how many fewer ponds held tree frogs after ten years than at the start of the study?`,
    String(lost),
    [String(a), String(b), String(n - b)],
    `Ponds with frogs fell from ${a} to ${b}, a loss of ${lost}; ${a} is the starting count and ${n} is the number of ponds surveyed.`,
  );
  const q2 = q(
    "Identifying viewpoints",
    "Which scientist attributes the decline to ponds drying out?",
    "Scientist 3",
    ["Scientist 1", "Scientist 2", "None of the scientists"],
    "Scientist 3 blames drought that dries the ponds, Scientist 1 blames a fungal disease, and Scientist 2 blames pesticide runoff.",
  );
  const q3 = q(
    "Comparing viewpoints",
    "All three scientists would most likely agree that:",
    "the number of ponds holding tree frogs fell during the ten years",
    ["a fungal disease is the main cause of the loss", "pesticides washing off farm fields caused the loss", "drought dried out most of the ponds in the valley"],
    "The survey counts are accepted by everyone; each other statement is the central claim of just one scientist and is rejected or doubted by the others.",
  );
  const q4 = q(
    "Interpretation of data",
    "About what percent of the ponds that held frogs ten years ago had lost them by the end of the study?",
    `${pct}%`,
    [`${Math.round((lost / n) * 100)}%`, `${Math.round((b / a) * 100)}%`, `${Math.round((lost / b) * 100)}%`],
    `${lost} of the original ${a} ponds lost their frogs, which is ${pct}%; using all ${n} ponds or the ${b} remaining ponds gives different percentages.`,
  );
  const q5 = q(
    "Predicting from a viewpoint",
    "Scientist 3 would most likely predict that frogs would be least likely to disappear from ponds that:",
    "keep water through the dry season",
    ["lie far from farm fields", "show no sign of the fungus", "contain the most insects"],
    "Scientist 3 says loss of water is the cause, so ponds that never dry out should keep their frogs; the other conditions relate to the other scientists' ideas.",
  );
  const q6 = q(
    "Evaluating evidence",
    "Which finding would most weaken Scientist 2's explanation?",
    "Frogs vanished at the same rate from ponds near farm fields and ponds far from any field",
    ["Ponds near farm fields lost frogs more often than ponds far from fields", "Pesticide traces were found in water from ponds near farm fields", "Frog eggs failed to hatch in lab water that contained the pesticide"],
    "If farm runoff were the cause, ponds near fields should lose more frogs; equal loss everywhere points elsewhere, while the other findings agree with Scientist 2.",
  );
  const q7 = q(
    "Evaluating evidence",
    `The follow-up counts showed that ${dl} of ${d} ponds that dried out lost their frogs, but only ${ml} of ${m} ponds that never dried out did. Which viewpoint do the counts best support?`,
    "Scientist 3, because ponds that dried out lost frogs far more often",
    ["Scientist 1, because most ponds lost their frogs", "Scientist 2, because ponds in the valley lost their frogs", "None of them, because both groups lost frogs at similar rates"],
    `Ponds that dried out lost frogs ${Math.round((dl / d) * 100)}% of the time and ponds that stayed wet only ${Math.round((ml / m) * 100)}%, which fits drought and not an effect that would be equal everywhere.`,
  );
  return {
    passage: {
      id: "sa-viewpoints-frogs",
      title: "Passage · Conflicting Viewpoints",
      intro: `In a river valley, a survey of ${n} ponds found tree frogs in ${a} of them at the start of a ten-year study and in only ${b} of them at the end. Three scientists give different explanations. A follow-up count of the ${a} ponds that held frogs at the start found that ${dl} of the ${d} that dried out at least once lost their frogs, while ${ml} of the ${m} that never dried out lost theirs.`,
      paragraphs: [
        "Scientist 1: A fungal disease is spreading through the valley. The fungus infects frog skin, spreads easily in cool, wet water, and kills frogs of every age. Ponds closest to infected ponds should lose frogs first.",
        "Scientist 2: Pesticides washing off nearby farm fields are the cause. The chemicals enter pond water, prevent eggs from hatching, and weaken adult frogs, so the harm should be greatest in ponds that receive the most runoff.",
        "Scientist 3: Several dry summers have shortened the time that ponds hold water. Tadpoles need water for several months to grow into frogs, so ponds that dry out early in the season cannot support new generations.",
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
}

function fever(r: ActRandom): Made {
  const d37 = r.pick([20, 24, 30]);
  const d40 = r.pick([40, 48, 60]);
  const more = 120 / d37 - 120 / d40;
  const q1 = q(
    "Interpretation of data",
    "According to the passage, bacteria in the lab test took how many more minutes to double at 40°C than at 37°C?",
    String(d40 - d37),
    [String(d37), String(d40), String(d40 + d37)],
    `Doubling took ${d40} minutes at 40°C and ${d37} minutes at 37°C, so it took ${d40 - d37} minutes longer at the higher temperature.`,
  );
  const q2 = q(
    "Identifying viewpoints",
    "Which scientist argues that fever helps the body fight an infection?",
    "Scientist 1",
    ["Scientist 2", "Both scientists", "Neither scientist"],
    "Scientist 1 says fever slows pathogens and speeds immune cells, while Scientist 2 says fever is only a side effect with no benefit.",
  );
  const q3 = q(
    "Comparing viewpoints",
    "Both scientists would most likely agree that:",
    "body temperature rises during many infections",
    ["fever slows the growth of bacteria", "fever is harmful and should always be treated", "fever is caused only by the bacteria themselves"],
    "Each scientist is explaining the same fact, that infections often bring a fever; they disagree about whether the fever has any useful effect.",
  );
  const q4 = q(
    "Predicting from a viewpoint",
    "Scientist 1 would most likely predict that using medicine to lower a fever during an infection could:",
    "allow some pathogens to multiply faster",
    ["stop immune cells from working at all", "have no effect on how pathogens grow", "kill the pathogens directly"],
    "If fever slows pathogens, removing it should let them multiply faster; Scientist 1 does not claim that immune cells stop working or that medicine kills pathogens.",
  );
  const q5 = q(
    "Evaluating evidence",
    "Which finding would support Scientist 2 but not Scientist 1?",
    "Patients given fever-reducing medicine recovered as quickly as untreated patients",
    ["Bacteria in a lab grew more slowly at 40°C than at 37°C", "Some immune cells move faster at higher temperatures", "Animals unable to raise their temperature were more likely to die of infection"],
    "If lowering fever does not change recovery, fever gives no benefit, which matches Scientist 2; each other finding shows a benefit of fever, as Scientist 1 claims.",
  );
  const q6 = q(
    "Interpretation of data",
    "In a 2-hour (120-minute) period, how many more times would the bacteria double at 37°C than at 40°C?",
    String(more),
    [String(120 / d37), String(120 / d40), String(d40 - d37)],
    `The bacteria double ${120 / d37} times in 120 minutes at 37°C and ${120 / d40} times at 40°C, a difference of ${more}.`,
  );
  const q7 = q(
    "Evaluating evidence",
    "Which finding would most weaken Scientist 1's explanation?",
    "Animals unable to raise their temperature survived infection as often as animals that could",
    ["Some immune cells move faster at 40°C than at 37°C", "Fever begins when immune chemicals reach the brain", "Bacteria in a lab double more slowly at 40°C than at 37°C"],
    "If animals without fever survive just as well, fever offers no benefit, which contradicts Scientist 1; the other findings are consistent with fever being helpful.",
  );
  return {
    passage: {
      id: "sa-viewpoints-fever",
      title: "Passage · Conflicting Viewpoints",
      intro: `Many infections cause a fever, a rise in body temperature of a few degrees. Two scientists disagree about its purpose. In a lab test, a type of bacteria doubled in number every ${d37} minutes at 37°C (normal body temperature) and every ${d40} minutes at 40°C (a fever).`,
      paragraphs: [
        "Scientist 1: Fever is a defense. Higher temperatures slow the growth of many pathogens, and some immune cells move and divide faster when the body is warmer. Fever therefore helps the body clear the infection.",
        "Scientist 2: Fever is a side effect of the chemicals that immune cells release. It does not help the body fight pathogens and only makes the patient uncomfortable. Lowering a fever should not change how quickly the patient recovers.",
      ],
    },
    questions: [q1, q2, q3, q4, q5, q6, q7],
  };
}

const physio = gen("sa-physio", "viewpoints", (r) => r.pick([breathing, frogs, fever])(r));

export const ACT_SCIENCE_A: ActScienceGenerator[] = [enzyme, plant, photo, pop, cross, microbe, behavior, physio];
