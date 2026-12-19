import type { ActDraft, ActRandom, ActScienceGenerator } from "./act-forms";
import type { TrackPassage } from "./track-questions";

/*
 * ACT Science part C: Earth and space science. Eight generators (3 data representation, 3 research
 * summaries, 2 conflicting viewpoints). Values come from simple physical models with realistic ranges
 * (NASA, NOAA and USGS style figures), rounded the way a data table would be. Every make() retries
 * internally if a draw would give two defensible keys or a repeated choice.
 */

type Q = ActDraft & { skill: string };
type Table = { caption: string; headers: string[]; rows: string[][] };

const q = (skill: string, prompt: string, answer: string, wrong: [string, string, string], explanation: string): Q => ({
  skill,
  prompt,
  answer,
  wrong,
  explanation,
});
const dn = (x: number) => String(Math.round(x * 100) / 100);
const n1 = (x: number) => (Math.round(x * 10) / 10).toFixed(1);
const tc = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(t)}°C`;
const tbl = (caption: string, headers: string[], rows: (string | number)[][]): Table => ({
  caption,
  headers,
  rows: rows.map((row) => row.map(String)),
});

function mono(v: number[], dir: 1 | -1) {
  for (let i = 0; i < v.length - 1; i++) if ((v[i + 1]! - v[i]!) * dir <= 0) throw new Error("not monotone");
}

type Tr = "up" | "down" | "peak" | "dip";
const TREND_TEXT: Record<Tr, string> = {
  up: "increased only",
  down: "decreased only",
  peak: "increased and then decreased",
  dip: "decreased and then increased",
};
function trendOf(v: number[]): Tr {
  const s = v.slice(1).map((x, i) => Math.sign(x - v[i]!));
  if (s.includes(0)) throw new Error("flat step");
  const changes = s.slice(1).filter((x, i) => x !== s[i]).length;
  if (s.every((x) => x > 0)) return "up";
  if (s.every((x) => x < 0)) return "down";
  if (changes === 1) return s[0]! > 0 ? "peak" : "dip";
  throw new Error("irregular");
}
function trendQ(skill: string, prompt: string, v: number[], explanation: string): Q {
  const t = trendOf(v);
  const others = (Object.keys(TREND_TEXT) as Tr[]).filter((k) => k !== t).map((k) => TREND_TEXT[k]);
  return q(skill, prompt, TREND_TEXT[t], others as [string, string, string], explanation);
}

/** Reads one row; the wrong choices are the values of the nearest other rows (a misread row). */
function readQ(skill: string, prompt: string, labels: string[], i: number, explanation: string): Q {
  const others = labels
    .map((l, j) => ({ l, j }))
    .filter((o) => o.j !== i)
    .sort((a, b) => Math.abs(a.j - i) - Math.abs(b.j - i) || a.j - b.j)
    .slice(0, 3)
    .map((o) => o.l);
  return q(skill, prompt, labels[i]!, others as [string, string, string], explanation);
}

/** A value that falls between rows i and i+1 of a monotone column (needs rows on both sides). */
function rangeQ(
  skill: string,
  prompt: string,
  vals: number[],
  i: number,
  fmt: (n: number) => string,
  unit: string,
  explanation: string,
): Q {
  if (i < 1 || i + 2 > vals.length - 1) throw new Error("range index");
  const pair = (a: number, b: number) => `between ${fmt(Math.min(a, b))} and ${fmt(Math.max(a, b))}${unit}`;
  return q(
    skill,
    prompt,
    pair(vals[i]!, vals[i + 1]!),
    [pair(vals[i - 1]!, vals[i]!), pair(vals[i + 1]!, vals[i + 2]!), "outside the range of the values listed in the table"],
    explanation,
  );
}

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function safe<T>(fn: () => T): T {
  let last: unknown;
  for (let i = 0; i < 120; i++) {
    try {
      return fn();
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

function gen(
  id: string,
  kind: ActScienceGenerator["kind"],
  build: (r: ActRandom) => { passage: TrackPassage; questions: Q[] },
): ActScienceGenerator {
  return {
    id,
    kind,
    make: (r) =>
      safe(() => {
        const out = build(r);
        if (out.questions.length < 7) throw new Error(`${id}: too few questions`);
        for (const d of out.questions) {
          const all = [d.answer, ...d.wrong].map((c) => c.trim());
          if (new Set(all).size !== 4) throw new Error(`${id}: repeated choice`);
          if (words(d.explanation) < 12) throw new Error(`${id}: short explanation`);
        }
        return out;
      }),
  };
}

/* ------------------------------------------------------------------ */
/* 1. Soil and erosion (data representation)                           */
/* ------------------------------------------------------------------ */

const SOIL_SITES = [
  { place: "a hillside cornfield in Iowa", soil: "silt loam", k: 1.0 },
  { place: "a test farm in the Georgia Piedmont", soil: "clay loam", k: 0.8 },
  { place: "an experimental field in eastern Washington", soil: "silt loam", k: 1.25 },
  { place: "a research field in central Kansas", soil: "sandy loam", k: 0.6 },
];

const SOIL = gen("sc-soil-erosion", "data", (r) => {
  const site = r.pick(SOIL_SITES);
  const rain = r.pick([40, 50, 60, 75]);
  const slopes = r.pick([
    [2, 4, 8, 12, 16],
    [3, 6, 10, 15, 20],
    [2, 5, 9, 14, 18],
  ]);
  const k = site.k * (rain / 50);
  const loss1 = slopes.map((s) => Math.round(14 * k * Math.pow(s, 1.35) * (1 + r.int(-3, 3) / 100)));
  mono(loss1, 1);
  const si = r.pick([2, 3]);
  const S = slopes[si]!;
  const cover = [0, 20, 40, 60, 80];
  const cl = r.pick([45, 55, 65]);
  const loss2 = cover.map((c) => Math.round(loss1[si]! * Math.exp(-c / cl)));
  mono(loss2, -1);

  const passage: TrackPassage = {
    id: "sc-soil-erosion",
    title: "Passage · Data Representation",
    intro: `Soil scientists studied how slope and plant cover affect erosion on ${site.place}. On each ${site.soil} plot, simulated rain (${rain} mm in 1 hour) fell, and the runoff was collected and dried to find the mass of soil lost in kg per hectare (kg/ha). Table 1 shows the results for bare plots with different slopes. Table 2 shows the results for plots with a slope of ${S}° that had different percentages of their surface covered by plants. Each value is the average of 3 plots.`,
    tables: [
      tbl("Table 1 · Bare soil", ["Slope (°)", "Soil loss (kg/ha)"], slopes.map((s, i) => [s, loss1[i]!])),
      tbl(`Table 2 · Slope of ${S}°`, ["Plant cover (%)", "Soil loss (kg/ha)"], cover.map((c, i) => [c, loss2[i]!])),
    ],
  };

  const a = r.int(0, 4);
  const mi = r.pick([1, 2]);
  const mid = (cover[mi]! + cover[mi + 1]!) / 2;
  const p40 = Math.round(((loss2[0]! - loss2[2]!) / loss2[0]!) * 100);
  const dSlope = loss1[si]! - loss1[0]!;
  const dCover = loss2[0]! - loss2[3]!;
  if (dSlope === dCover) throw new Error("tie");
  const coverBigger = dCover > dSlope;
  const bigName = coverBigger ? "Adding 60% plant cover" : "Lowering the slope";
  const smallName = coverBigger ? "Lowering the slope" : "Adding 60% plant cover";
  const big = Math.max(dSlope, dCover);
  const small = Math.min(dSlope, dCover);

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, how much soil was lost from the bare plot with a slope of ${slopes[a]}°?`,
      loss1.map((v) => `${v} kg/ha`),
      a,
      `Table 1 lists ${loss1[a]} kg/ha for the ${slopes[a]}° slope. The neighboring values belong to the slopes just above and below it, so they come from reading the wrong row.`,
    ),
    trendQ(
      "Trends",
      `According to Table 1, as the slope increased from ${slopes[0]}° to ${slopes[4]}°, the soil loss:`,
      loss1,
      "Every step to a steeper slope in Table 1 gives a larger soil loss, so the values rise throughout and never fall back.",
    ),
    q(
      "Control of variables",
      "Which variable was held constant among the plots in Table 2 but varied among the plots in Table 1?",
      "The slope of the plot",
      ["The percentage of plant cover", "The amount of simulated rain", "The type of soil"],
      "The plots in Table 2 all had the same slope while Table 1 changed it. Plant cover was the variable that changed in Table 2, and the rain and soil type stayed the same in both tables.",
    ),
    rangeQ(
      "Interpolation",
      `A plot with a slope of ${S}° had ${mid}% plant cover under the same simulated rain. Its soil loss was most likely:`,
      loss2,
      mi,
      String,
      " kg/ha",
      `A ${mid}% cover lies halfway between the ${cover[mi]}% and ${cover[mi + 1]}% rows of Table 2, and soil loss falls steadily with cover, so the loss is between those two values.`,
    ),
    q(
      "Interpretation of data",
      `In Table 2, by about what percent was soil loss with 40% plant cover lower than soil loss on bare soil?`,
      `${p40}%`,
      [`${100 - p40}%`, `${Math.round(p40 / 2)}%`, `${Math.min(97, p40 + 14)}%`],
      `The drop from ${loss2[0]} to ${loss2[2]} kg/ha is ${loss2[0]! - loss2[2]!} kg/ha, which is about ${p40}% of the bare-soil value. The remaining ${100 - p40}% is the share still lost, not the share saved.`,
    ),
    q(
      "Combining tables",
      `Which change produced the larger decrease in soil loss, and by how much: lowering the slope of a bare plot from ${S}° to ${slopes[0]}° (Table 1), or adding 60% plant cover to the ${S}° slope (Table 2)?`,
      `${bigName}: soil loss fell by ${big} kg/ha`,
      [
        `${smallName}: soil loss fell by ${small} kg/ha`,
        `${smallName}: soil loss fell by ${big} kg/ha`,
        `${bigName}: soil loss fell by ${small} kg/ha`,
      ],
      `Lowering the slope cuts loss by ${dSlope} kg/ha (${loss1[si]} to ${loss1[0]}), while 60% cover cuts it by ${dCover} kg/ha (${loss2[0]} to ${loss2[3]}). The larger of the two decreases is ${big} kg/ha.`,
    ),
    q(
      "Prediction",
      `A plot with a slope of ${S}° and 90% plant cover received the same simulated rain. Its soil loss would most likely be:`,
      `less than ${loss2[4]} kg/ha`,
      [`between ${loss2[4]} and ${loss2[3]} kg/ha`, `about ${loss2[0]} kg/ha`, `more than ${loss2[3]} kg/ha`],
      `Soil loss keeps falling as plant cover grows, so 90% cover should give a loss below the ${loss2[4]} kg/ha seen at 80% cover, not a value between the earlier rows.`,
    ),
    q(
      "Hypothesis evaluation",
      "Which statement best explains why plant cover lowered soil loss in Table 2?",
      "Plants soften the impact of raindrops and slow the water running over the soil",
      [
        "Plants make the slope of the ground steeper",
        "Plants add extra rainfall to the surface of the plot",
        "Plants loosen soil particles so that they stay in place",
      ],
      "Leaves and roots break the force of raindrops and slow runoff, so less soil is carried away. Making the slope steeper would raise loss, as Table 1 shows.",
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 2. Air pressure and temperature with altitude (data representation) */
/* ------------------------------------------------------------------ */

const AIR_SITES = [
  "a coastal weather station in Virginia",
  "a weather station on the Gulf Coast of Texas",
  "a coastal weather station in Oregon",
  "a weather station on the Florida panhandle",
];

const AIR = gen("sc-air-profile", "data", (r) => {
  const place = r.pick(AIR_SITES);
  const T0 = r.pick([4, 10, 16, 22, 27]);
  const season = T0 >= 22 ? "summer" : T0 <= 4 ? "winter" : T0 === 10 ? "spring" : "autumn";
  const P0 = r.int(1003, 1018) / 10;
  const Hs = r.pick([7.2, 7.5, 7.8]);
  const alt = [0, 2, 4, 6, 8, 10];
  const P = alt.map((h) => Math.round(P0 * Math.exp(-h / Hs) * 10) / 10);
  const T = alt.map((h) => Math.round(T0 - 6.5 * h + r.int(-1, 1)));
  mono(P, -1);
  mono(T, -1);
  const drops = T.slice(0, -1).map((t, i) => t - T[i + 1]!);
  const maxDrop = Math.max(...drops);
  if (drops.filter((d) => d === maxDrop).length !== 1) throw new Error("tie");
  const fr = r.pick([2, 3]);
  const idx = P.findIndex((p) => p < P0 / fr);
  if (idx < 1) throw new Error("no row");
  if (Math.abs(P[idx]! / P0 - 1 / fr) < 0.015 || Math.abs(P[idx - 1]! / P0 - 1 / fr) < 0.015) throw new Error("close");
  const mi = r.pick([1, 2, 3]);
  const midAlt = (alt[mi]! + alt[mi + 1]!) / 2;
  const a = r.int(1, 4);
  const rate = (T[0]! - T[5]!) / 10;
  const total = T[0]! - T[5]!;
  const iv = (j: number) => `${alt[j]} km and ${alt[j + 1]} km`;
  const wrongIv = r.shuffle([0, 1, 2, 3, 4].filter((j) => j !== drops.indexOf(maxDrop))).slice(0, 3);

  const passage: TrackPassage = {
    id: "sc-air-profile",
    title: "Passage · Data Representation",
    intro: `A weather balloon carrying a sensor package was released from ${place} on a ${season} day. As the balloon rose, the sensors recorded the air pressure and the air temperature at several altitudes. Table 1 shows the air pressure in kilopascals (kPa) and Table 2 shows the air temperature in degrees Celsius (°C). The air pressure at the ground was ${n1(P0)} kPa.`,
    tables: [
      tbl("Table 1 · Air pressure", ["Altitude (km)", "Air pressure (kPa)"], alt.map((h, i) => [h, n1(P[i]!)])),
      tbl("Table 2 · Air temperature", ["Altitude (km)", "Air temperature (°C)"], alt.map((h, i) => [h, T[i]!.toString().replace("-", "−")])),
    ],
  };

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, what was the air pressure at an altitude of ${alt[a]} km?`,
      P.map((p) => `${n1(p)} kPa`),
      a,
      `Table 1 gives ${n1(P[a]!)} kPa at ${alt[a]} km. The other values are the readings from the altitudes just above and below, which are the usual misreads of this table.`,
    ),
    trendQ(
      "Trends",
      "According to Table 2, as the balloon rose from 0 km to 10 km, the air temperature:",
      T,
      "Each higher altitude in Table 2 has a lower temperature than the one before it, so the temperature fell throughout the climb.",
    ),
    readQ(
      "Combining tables",
      `At the lowest altitude listed at which the air pressure was less than ${fr === 2 ? "one-half" : "one-third"} of its ground value, what was the air temperature?`,
      T.map(tc),
      idx,
      `One-${fr === 2 ? "half" : "third"} of ${n1(P0)} kPa is ${n1(P0 / fr)} kPa. Table 1 first drops below that at ${alt[idx]} km, and Table 2 gives ${tc(T[idx]!)} at that altitude, not the value from the row just below.`,
    ),
    rangeQ(
      "Interpolation",
      `At an altitude of ${midAlt} km, the air pressure was most likely:`,
      P,
      mi,
      n1,
      " kPa",
      `An altitude of ${midAlt} km lies halfway between ${alt[mi]} km and ${alt[mi + 1]} km, and pressure falls steadily, so the reading must be between the two table values.`,
    ),
    q(
      "Interpretation of data",
      "According to Table 2, the air temperature fell by an average of how many degrees Celsius per kilometer between 0 km and 10 km?",
      `${n1(rate)}°C per km`,
      [`${n1(total)}°C per km`, `${n1(total / 5)}°C per km`, `${n1(total / 6)}°C per km`],
      `The total drop is ${total}°C over a climb of 10 km, which is ${n1(rate)}°C per km. Using the total alone, or dividing by the number of rows, gives the wrong rate.`,
    ),
    q(
      "Interpretation of data",
      "Between which two altitudes did the air temperature fall the most?",
      iv(drops.indexOf(maxDrop)),
      wrongIv.map(iv) as [string, string, string],
      `The temperature fell by ${maxDrop}°C between ${iv(drops.indexOf(maxDrop))}, which is a larger drop than in any other 2 km step in Table 2.`,
    ),
    q(
      "Prediction",
      "If the balloon had risen to 12 km, the air pressure there would most likely have been:",
      `less than ${n1(P[5]!)} kPa`,
      [`between ${n1(P[5]!)} and ${n1(P[4]!)} kPa`, `more than ${n1(P[4]!)} kPa`, `exactly ${n1(P[5]!)} kPa`],
      `Pressure fell at every step up to 10 km, so it should keep falling above that height and read below the ${n1(P[5]!)} kPa recorded at 10 km.`,
    ),
    q(
      "Hypothesis evaluation",
      "Which statement best explains why the air pressure in Table 1 decreased with altitude?",
      "There is less air above the balloon pressing down at higher altitudes",
      [
        "The air at higher altitudes is warmer than the air at the ground",
        "The balloon moved farther from the weather station as it rose",
        "Gravity is stronger at higher altitudes",
      ],
      "Air pressure comes from the weight of the air above, and a higher balloon has less air above it. Table 2 shows the air getting colder, not warmer, and gravity weakens slightly with height.",
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 3. Earthquake waves (data representation)                           */
/* ------------------------------------------------------------------ */

const QUAKE = gen("sc-quake-waves", "data", (r) => {
  const vp = r.pick([5.8, 6.0, 6.2, 6.4]);
  const vs = r.pick([3.3, 3.5, 3.7]);
  const dist = r.pick([
    [60, 120, 180, 240, 300],
    [50, 100, 150, 200, 250],
    [80, 160, 240, 320, 400],
  ]);
  const tP = dist.map((d) => Math.round((d / vp) * 10) / 10);
  const tS = dist.map((d) => Math.round((d / vs) * 10) / 10);
  const lag = dist.map((_, i) => Math.round((tS[i]! - tP[i]!) * 10) / 10);
  mono(lag, 1);
  const A0 = r.pick([140, 180, 220]);
  const L = r.pick([90, 110, 130]);
  const amp = dist.map((d) => Math.round(A0 * Math.exp(-d / L)));
  mono(amp, -1);
  if (amp[4]! < 3) throw new Error("too small");
  const dmax = dist[4]!;
  const a = r.int(0, 4);
  const b = r.int(0, 4);
  const mi = r.pick([1, 2]);
  const mid = Math.round(((lag[mi]! + lag[mi + 1]!) / 2) * 10) / 10;
  if (mid <= lag[mi]! || mid >= lag[mi + 1]!) throw new Error("mid");
  const k = r.int(1, 4);
  const vpc = dmax / tP[4]!;
  const vsc = dmax / tS[4]!;

  const passage: TrackPassage = {
    id: "sc-quake-waves",
    title: "Passage · Data Representation",
    intro: `An earthquake sends out P waves and S waves from its starting point underground. Seismographs at five stations in a straight line from the epicenter recorded when each wave arrived and how strongly the ground moved. Table 1 shows the time after the earthquake began at which each wave reached each station. Table 2 shows the peak ground motion that each station recorded for a magnitude 6.0 earthquake. (Values follow typical continental crust.)`,
    tables: [
      tbl(
        "Table 1 · Wave arrival times",
        ["Distance from epicenter (km)", "P wave arrival (s)", "S wave arrival (s)"],
        dist.map((d, i) => [d, n1(tP[i]!), n1(tS[i]!)]),
      ),
      tbl("Table 2 · Magnitude 6.0 earthquake", ["Distance from epicenter (km)", "Peak ground motion (mm)"], dist.map((d, i) => [d, amp[i]!])),
    ],
  };

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, the P wave reached the station ${dist[a]} km from the epicenter after how many seconds?`,
      tP.map((t) => `${n1(t)} s`),
      a,
      `The row for ${dist[a]} km in Table 1 gives a P arrival of ${n1(tP[a]!)} s. The other times belong to stations at other distances.`,
    ),
    q(
      "Interpretation of data",
      "According to Table 1, which wave reached every station first, and why?",
      "The P wave, because it travels faster than the S wave",
      [
        "The S wave, because it travels faster than the P wave",
        "The P wave, because it travels a shorter path than the S wave",
        "The S wave, because it carries more energy than the P wave",
      ],
      "At each distance the P time is smaller than the S time, so the P wave covers the same distance faster. Both waves leave the same point, so path length is not the reason.",
    ),
    trendQ(
      "Trends",
      "According to Table 2, as the distance from the epicenter increased, the peak ground motion:",
      amp,
      "The peak motion drops at every step farther from the epicenter in Table 2, so the shaking weakened with distance and never rose.",
    ),
    q(
      "Interpretation of data",
      `At the station ${dist[b]} km from the epicenter, the S wave arrived how many seconds after the P wave?`,
      `${n1(lag[b]!)} s`,
      [`${n1(tS[b]!)} s`, `${n1(tP[b]!)} s`, `${n1(tS[b]! + tP[b]!)} s`],
      `The gap is the S arrival minus the P arrival: ${n1(tS[b]!)} − ${n1(tP[b]!)} = ${n1(lag[b]!)} s. Quoting a single arrival time, or adding the two, does not give the gap between them.`,
    ),
    rangeQ(
      "Interpolation",
      `A seismograph recorded the S wave arriving ${n1(mid)} s after the P wave. The station was most likely:`,
      dist,
      mi,
      String,
      " km from the epicenter",
      `The gap grows with distance. A gap of ${n1(mid)} s lies between ${n1(lag[mi]!)} s and ${n1(lag[mi + 1]!)} s, which belong to the ${dist[mi]} km and ${dist[mi + 1]} km stations.`,
    ),
    readQ(
      "Combining tables",
      `At one station the S wave arrived ${n1(tS[k]!)} s after the earthquake began. The peak ground motion recorded at that station was most likely:`,
      amp.map((v) => `${v} mm`),
      k,
      `An S arrival of ${n1(tS[k]!)} s matches the ${dist[k]} km row of Table 1, and Table 2 gives ${amp[k]} mm for that same distance.`,
    ),
    q(
      "Interpretation of data",
      `Based on the P wave data for the station ${dmax} km from the epicenter, the average speed of the P wave was about:`,
      `${n1(vpc)} km/s`,
      [`${n1(vsc)} km/s`, `${n1((vpc + vsc) / 2)} km/s`, `${n1(dmax / lag[4]!)} km/s`],
      `Speed is distance over time: ${dmax} km ÷ ${n1(tP[4]!)} s is about ${n1(vpc)} km/s. Using the S arrival time gives the slower S wave speed, and the gap between the waves is not a travel time.`,
    ),
    q(
      "Prediction",
      `A station ${dmax + (dist[1]! - dist[0]!)} km from the epicenter recorded the magnitude 6.0 earthquake. Its peak ground motion would most likely be:`,
      `less than ${amp[4]} mm`,
      [`between ${amp[4]} and ${amp[3]} mm`, `more than ${amp[0]} mm`, `exactly ${amp[4]} mm`],
      `The farthest station in Table 2 recorded ${amp[4]} mm and the motion kept falling with distance, so a station even farther away should record less than that.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 4. Dating rock layers (research summaries)                          */
/* ------------------------------------------------------------------ */

const ROCK = gen("sc-rock-dating", "research", (r) => {
  const H = r.pick([40, 50, 60, 80, 100]);
  const rt = r.int(4, 9);
  const rt2 = rt + r.pick([-3, -2, 2, 3, 4]);
  if (rt2 < 2) throw new Error("rate");
  const pct1 = ["100", "50", "25", "12.5", "6.3"];
  const ages1 = [0, 1, 2, 3, 4].map((m) => m * H);
  const pct2 = [71, 50, 35, 25, 12.5];
  const f2 = [0.5, 1, 1.5, 2, 3];
  const ages2 = f2.map((f) => f * H);
  const depth2 = ages2.map((x) => rt * x);
  const depth3 = [1, 2, 3].map((m) => rt2 * m * H);
  const pct3 = ["50", "25", "12.5"];
  const i1 = r.int(1, 3);
  const i2 = r.int(0, 4);
  const j = r.pick([1, 3, 4]);
  const universe = [H / 2, H, 2 * H, 3 * H, 4 * H];
  const wrongAges = r.shuffle(universe.filter((x) => x !== ages2[j]!)).slice(0, 3);
  const faster = rt2 > rt ? "Site B" : "Site A";
  const d5 = depth2[4]! - depth2[1]!;

  const passage: TrackPassage = {
    id: "sc-rock-dating",
    title: "Passage · Research Summaries",
    intro:
      "Volcanic ash layers are useful for dating sediments because ash contains a radioactive parent isotope that changes into a daughter isotope at a steady rate. Geologists measured the percent of the parent isotope remaining in ash. Depths are measured from the ground surface.",
    paragraphs: [
      "Study 1: Ash samples whose ages were already known were tested for the percent of parent isotope remaining.",
      "Study 2: Five ash layers in a drill core at Site A were tested. Layer 1 lies nearest the surface.",
      "Study 3: Three ash layers in a drill core at Site B were tested in the same way.",
    ],
    tables: [
      tbl("Table 1 · Study 1", ["Age (millions of years)", "Parent isotope remaining (%)"], ages1.map((x, i) => [x, pct1[i]!])),
      tbl(
        "Table 2 · Study 2 (Site A)",
        ["Layer", "Depth (m)", "Parent isotope remaining (%)"],
        pct2.map((p, i) => [i + 1, depth2[i]!, p]),
      ),
      tbl(
        "Table 3 · Study 3 (Site B)",
        ["Layer", "Depth (m)", "Parent isotope remaining (%)"],
        pct3.map((p, i) => [i + 1, depth3[i]!, p]),
      ),
    ],
  };

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 2, what percent of the parent isotope remained in Layer ${i2 + 1}?`,
      pct2.map((p) => `${p}%`),
      i2,
      `Table 2 lists ${pct2[i2]}% for Layer ${i2 + 1}. The other values belong to the layers above and below it.`,
    ),
    readQ(
      "Interpretation of data",
      `According to Study 1, what percent of the parent isotope remained in a sample that was ${ages1[i1]} million years old?`,
      pct1.map((p) => `${p}%`),
      i1,
      `Table 1 pairs ${ages1[i1]} million years with ${pct1[i1]}%. Each added ${H} million years halves the amount that is left.`,
    ),
    q(
      "Experimental design",
      "Study 1 was most likely done to determine:",
      "how the percent of parent isotope left in ash changes as the ash gets older",
      [
        "how quickly sediment piles up at each drill site",
        "how deep each ash layer lies below the surface",
        "which of the two sites has the oldest rock",
      ],
      "Study 1 used samples of known age, so it shows how the remaining percent depends on age. That relationship is what the later studies use to date the layers; it says nothing about deposition rates by itself.",
    ),
    trendQ(
      "Trends",
      "According to Table 2, as the depth below the surface increased, the percent of parent isotope remaining:",
      pct2,
      "Deeper layers in Table 2 have less of the parent isotope left, because they are older and more of it has changed to the daughter isotope.",
    ),
    q(
      "Combining tables",
      `Based on Studies 1 and 2, Layer ${j + 1} is about how old?`,
      `${ages2[j]} million years`,
      wrongAges.map((x) => `${x} million years`) as [string, string, string],
      `Layer ${j + 1} has ${pct2[j]}% of the parent isotope left, and Table 1 pairs ${pct2[j]}% with an age of ${ages2[j]} million years.`,
    ),
    rangeQ(
      "Interpolation",
      "Layer 3 at Site A contains 35% of its parent isotope. Based on Study 1, its age is most likely:",
      ages1,
      1,
      String,
      " million years",
      `A sample with 35% remaining has less than the 50% seen at ${H} million years and more than the 25% seen at ${2 * H} million years, so its age falls between those two ages.`,
    ),
    q(
      "Combining tables",
      "Based on Studies 1 to 3, the sediment at which site built up faster over time?",
      faster,
      [faster === "Site A" ? "Site B" : "Site A", "Equally fast at both sites", "It cannot be determined from the data"],
      `The 50% layer is ${H} million years old at both sites, but it lies ${depth2[1]} m down at Site A and ${depth3[0]} m down at Site B. More sediment in the same time means faster buildup at ${faster}.`,
    ),
    q(
      "Interpretation of data",
      "At Site A, about how many meters of sediment built up per million years between Layer 2 and Layer 5?",
      `${dn(rt)} m per million years`,
      [`${dn(2 * rt)} m per million years`, `${dn((2 * rt) / 3)} m per million years`, `${dn(rt / 2)} m per million years`],
      `The layers are ${d5} m apart and differ in age by ${2 * H} million years (${ages2[4]} − ${ages2[1]}), so the rate is ${d5} ÷ ${2 * H} = ${dn(rt)} m per million years.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 5. Ocean temperature and salinity (research summaries)             */
/* ------------------------------------------------------------------ */

const DENS: Record<number, number> = { 5: 1027.68, 10: 1026.95, 15: 1025.97, 20: 1024.76, 25: 1023.34 };
const rho = (t: number, s: number) => DENS[t]! + 0.78 * (s - 35);

const OCEAN = gen("sc-ocean-density", "research", (r) => {
  const temps = [5, 10, 15, 20, 25];
  const S1 = r.pick([33, 35, 37]);
  const T2 = r.pick([10, 15, 20]);
  const sals = [30, 32, 34, 36, 38];
  const d1 = temps.map((t) => rho(t, S1));
  const d2 = sals.map((s) => rho(T2, s));
  mono(d1, -1);
  mono(d2, 1);
  const f = (x: number) => x.toFixed(2);
  const i1 = r.int(0, 4);
  const mi = r.pick([1, 2]);
  const midS = (sals[mi]! + sals[mi + 1]!) / 2;
  const ri = r.pick([1, 2]);
  const dmid = (d2[ri]! + d2[ri + 1]!) / 2;

  const names = r.shuffle(["North Cove", "Deep Channel", "Outer Shelf"]);
  const combos: [number, number][] = [];
  for (let i = 0; i < 3; i++) combos.push([r.pick(temps), r.int(32, 38)]);
  const dens = combos.map(([t, s]) => rho(t, s));
  const best = [0, 1, 2].filter(
    (i) => [0, 1, 2].every((j) => j === i || (combos[i]![0] < combos[j]![0] && combos[i]![1] > combos[j]![1])),
  );
  if (best.length !== 1) throw new Error("no dominant station");
  const win = best[0]!;
  const sorted = [...dens].sort((x, y) => y - x);
  if (sorted[0]! - sorted[1]! < 0.5) throw new Error("close");

  const passage: TrackPassage = {
    id: "sc-ocean-density",
    title: "Passage · Research Summaries",
    intro:
      "Dense seawater sinks beneath lighter water and helps drive deep ocean currents. Oceanographers measured how the density of seawater depends on its temperature and its salinity (grams of dissolved salt per kilogram of water, written in ‰). Density is given in kilograms per cubic meter (kg/m³).",
    paragraphs: [
      `Study 1: Seawater samples with a salinity of ${S1} ‰ were set to different temperatures, and the density of each was measured.`,
      `Study 2: Seawater samples at ${T2}°C were mixed to different salinities, and the density of each was measured.`,
      "Study 3: Surface water samples were collected at three stations, and the temperature and salinity of each were recorded.",
    ],
    tables: [
      tbl(`Table 1 · Study 1 (salinity ${S1} ‰)`, ["Temperature (°C)", "Density (kg/m³)"], temps.map((t, i) => [t, f(d1[i]!)])),
      tbl(`Table 2 · Study 2 (${T2}°C)`, ["Salinity (‰)", "Density (kg/m³)"], sals.map((s, i) => [s, f(d2[i]!)])),
      tbl("Table 3 · Study 3", ["Station", "Temperature (°C)", "Salinity (‰)"], names.map((n, i) => [n, combos[i]![0], combos[i]![1]])),
    ],
  };

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, what was the density of the sample at ${temps[i1]}°C?`,
      d1.map((x) => `${f(x)} kg/m³`),
      i1,
      `Table 1 gives ${f(d1[i1]!)} kg/m³ at ${temps[i1]}°C. The other values belong to the temperatures just above and below.`,
    ),
    q(
      "Control of variables",
      "Which variable was held constant among the samples in Study 2?",
      "The temperature of the samples",
      ["The salinity of the samples", "The density of the samples", "Both temperature and salinity"],
      `All Study 2 samples were at ${T2}°C while their salinity was changed on purpose. The density was the quantity measured, so it could not be held constant.`,
    ),
    trendQ(
      "Trends",
      "According to Table 1, as the temperature of the seawater increased from 5°C to 25°C, its density:",
      d1,
      "The density in Table 1 is lower at every higher temperature, so warming made the seawater less dense throughout the range.",
    ),
    rangeQ(
      "Interpolation",
      `In Study 2, a sample with a salinity of ${midS} ‰ would most likely have had a density of:`,
      d2,
      mi,
      f,
      " kg/m³",
      `A salinity of ${midS} ‰ lies between ${sals[mi]} ‰ and ${sals[mi + 1]} ‰, and density rises steadily with salt, so the density is between those two table values.`,
    ),
    rangeQ(
      "Interpolation",
      `A sample at ${T2}°C had a density of ${f(dmid)} kg/m³. Its salinity was most likely:`,
      sals,
      ri,
      String,
      " ‰",
      `The density ${f(dmid)} kg/m³ lies between ${f(d2[ri]!)} and ${f(d2[ri + 1]!)} kg/m³ in Table 2, which correspond to salinities of ${sals[ri]} ‰ and ${sals[ri + 1]} ‰.`,
    ),
    q(
      "Prediction",
      `A sample at ${T2}°C with a salinity of 40 ‰ would most likely have a density of:`,
      `greater than ${f(d2[4]!)} kg/m³`,
      [`between ${f(d2[2]!)} and ${f(d2[3]!)} kg/m³`, `less than ${f(d2[0]!)} kg/m³`, `exactly ${f(d2[4]!)} kg/m³`],
      `Density keeps rising with salinity, so a sample saltier than the 38 ‰ sample should be denser than the ${f(d2[4]!)} kg/m³ measured for it.`,
    ),
    q(
      "Combining tables",
      "Based on Studies 1 and 2, the water at which station is the densest and so most likely to sink below the water at the others?",
      names[win]!,
      [...names.filter((_, i) => i !== win), "All three would have about the same density"] as [string, string, string],
      `${names[win]} is both the coldest and the saltiest of the three. Colder water is denser in Study 1 and saltier water is denser in Study 2, so both effects add up.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 6. Planets, orbits and starlight (research summaries)              */
/* ------------------------------------------------------------------ */

const ORBITS = gen("sc-orbits", "research", (r) => {
  const m = r.pick([0.8, 1.0, 1.25]);
  const Lum = r.pick([0.6, 1, 1.5, 2.5]);
  const a = [0.5, 1, 2, 4, 8];
  const per = a.map((x) => Math.round((Math.pow(x, 1.5) / Math.sqrt(m)) * 100) / 100);
  const inten = a.map((x) => Math.round((1361 * Lum) / (x * x)));
  const speed = a.map((x) => Math.round(29.8 * Math.sqrt(m / x) * 10) / 10);
  mono(per, 1);
  mono(inten, -1);
  mono(speed, -1);
  const ratio = inten[1]! / inten[2]!;
  if (ratio < 3.9 || ratio > 4.1) throw new Error("ratio");
  const f2 = (x: number) => x.toFixed(2);
  const i1 = r.int(0, 4);
  const mi = r.pick([1, 2]);
  const mid = Math.round(((per[mi]! + per[mi + 1]!) / 2) * 100) / 100;
  const k = r.int(1, 4);

  const passage: TrackPassage = {
    id: "sc-orbits",
    title: "Passage · Research Summaries",
    intro: `Astronomers studied a star that has ${m === 1 ? "the same mass as" : m < 1 ? "less mass than" : "more mass than"} the Sun and a luminosity (total light output) of ${Lum} times the Sun's. They used a computer model to place test planets in circular orbits at distances measured in astronomical units (AU), where 1 AU is the average distance from Earth to the Sun.`,
    paragraphs: [
      "Study 1: The model gave the orbital period, the time for one full trip around the star, of a planet at each of five distances.",
      "Study 2: The model gave the intensity of starlight, in watts per square meter (W/m²), reaching a planet at each of the same distances.",
      "Study 3: The model gave the average orbital speed, in kilometers per second (km/s), of a planet at each of the same distances.",
    ],
    tables: [
      tbl("Table 1 · Study 1", ["Distance from star (AU)", "Orbital period (years)"], a.map((x, i) => [x, f2(per[i]!)])),
      tbl("Table 2 · Study 2", ["Distance from star (AU)", "Starlight intensity (W/m²)"], a.map((x, i) => [x, inten[i]!])),
      tbl("Table 3 · Study 3", ["Distance from star (AU)", "Orbital speed (km/s)"], a.map((x, i) => [x, n1(speed[i]!)])),
    ],
  };

  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, the orbital period of a planet ${a[i1]} AU from the star was:`,
      per.map((p) => `${f2(p)} years`),
      i1,
      `Table 1 gives ${f2(per[i1]!)} years at ${a[i1]} AU. The other values are the periods at the neighboring distances.`,
    ),
    q(
      "Experimental design",
      "In Study 2, the independent variable (the variable that was changed on purpose) was:",
      "the distance of the planet from the star",
      ["the intensity of the starlight", "the luminosity of the star", "the orbital period of the planet"],
      "The model changed the planet's distance from the star and recorded the intensity that resulted. The star's luminosity was the same in every case, and intensity was the measured result.",
    ),
    trendQ(
      "Trends",
      "According to Table 3, as the distance from the star increased, the orbital speed:",
      speed,
      "Each farther distance in Table 3 has a slower orbital speed, so planets move more slowly the farther they are from the star.",
    ),
    q(
      "Interpretation of data",
      "According to Table 2, when the distance from the star was doubled from 1 AU to 2 AU, the intensity of the starlight became:",
      "about one-fourth as great",
      ["about one-half as great", "about one-eighth as great", "about the same"],
      `Intensity fell from ${inten[1]} to ${inten[2]} W/m², which is a factor of about 4. Light spreads over four times the area when the distance doubles, so halving is not enough.`,
    ),
    rangeQ(
      "Interpolation",
      `A planet orbiting this star has an orbital period of ${f2(mid)} years. Its distance from the star is most likely:`,
      a,
      mi,
      String,
      " AU",
      `A period of ${f2(mid)} years lies between ${f2(per[mi]!)} and ${f2(per[mi + 1]!)} years in Table 1, which belong to distances of ${a[mi]} AU and ${a[mi + 1]} AU.`,
    ),
    readQ(
      "Combining tables",
      `A planet orbiting this star has a period of ${f2(per[k]!)} years. The intensity of starlight at its orbit is most likely:`,
      inten.map((v) => `${v} W/m²`),
      k,
      `A period of ${f2(per[k]!)} years matches the ${a[k]} AU row of Table 1, and Table 2 gives ${inten[k]} W/m² at that same distance.`,
    ),
    rangeQ(
      "Interpolation",
      "A planet orbiting 3 AU from this star would be expected to have an orbital speed of:",
      speed,
      2,
      n1,
      " km/s",
      `A distance of 3 AU lies between 2 AU and 4 AU, where Table 3 lists ${n1(speed[2]!)} and ${n1(speed[3]!)} km/s, and speed falls steadily with distance.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 7. How a lake basin formed (conflicting viewpoints)                */
/* ------------------------------------------------------------------ */

const LAKE_NAMES = ["Tamarack Lake", "Lake Osprey", "Quill Lake", "Kestrel Lake", "Lake Marrow"];

const LAKE = gen("sc-lake-origin", "viewpoints", (r) => {
  const name = r.pick(LAKE_NAMES);
  const D = r.int(30, 70) / 10;
  const depth = r.int(90, 260);
  const rim = r.int(25, 70);
  const ice = r.pick([16, 18, 20]);
  const T = r.pick([ice - 6, ice - 3, ice + 3, ice + 6]);

  const ev1 = {
    imp: "grains of quartz fractured by intense pressure, mixed with rock that had melted and cooled into glass, in a layer under the lake floor",
    vol: "thick layers of volcanic ash and hardened lava under the lake floor, and warm water seeping up through the lake bed",
    gla: "glacial gravel and clay, with no volcanic rock and no crushed or melted rock, under the lake floor",
  };
  const ev2 = {
    imp: "blocks of the same bedrock that lies under the lake, jumbled together and stacked in reverse order, as if flipped over",
    vol: "alternating layers of ash and lava that tilt downward away from the lake",
    gla: "unsorted boulders, sand and clay, including boulders of a rock type found only far to the north",
  };
  const keys = ["imp", "vol", "gla"] as const;
  const who = { imp: "Scientist 1", vol: "Scientist 3", gla: "Scientist 2" };
  const e1 = r.pick(keys);
  const e2 = r.pick(keys.filter((k) => k !== e1));
  const hyp = (k: (typeof keys)[number]) => `${who[k]}'s hypothesis`;
  const allThree = "All three hypotheses are equally supported";
  const others = (k: (typeof keys)[number]) => keys.filter((x) => x !== k).map(hyp);

  const passage: TrackPassage = {
    id: "sc-lake-origin",
    title: "Passage · Conflicting Viewpoints",
    intro: `${name} is a nearly circular lake about ${dn(D)} km across and ${depth} m deep. A ridge of rock, or rim, rises about ${rim} m above the land around it. The region was buried under an ice sheet until about ${ice},000 years ago. Three scientists propose different explanations for how the lake basin formed.`,
    paragraphs: [
      "Scientist 1: The basin is an impact crater. A meteorite struck the ground and blasted out a bowl. The rock that was dug out was thrown outward and piled up around the bowl to make the rim. The rock beneath the floor was crushed and heated by the impact. The lake began to fill afterward.",
      `Scientist 2: The basin formed after the ice sheet melted. A huge block of ice was left buried in glacial gravel as the ice sheet retreated about ${ice},000 years ago. When the block melted, the ground above it collapsed into a bowl that filled with meltwater. The rim is a ring of glacial gravel left around the block.`,
      "Scientist 3: The basin is a volcanic caldera. Magma beneath a volcano drained away, and the ground above it sank into the emptied space. The rim is a ring of ash and lava built up by eruptions before the collapse. The bowl filled with water after the collapse.",
    ],
  };

  const questions: Q[] = [
    q(
      "Comparing viewpoints",
      "Which of the following statements would all three scientists accept?",
      "The basin existed before the lake filled with water",
      [
        "The basin was formed by an event that heated the rock below it",
        `The rim is made of volcanic rock and ash`,
        `The basin formed within the last ${ice},000 years`,
      ],
      "Each scientist describes the basin forming first and the water arriving afterward. Heating and volcanic rock appear in only some accounts, and only Scientist 2 gives a date.",
    ),
    q(
      "Understanding viewpoints",
      "According to Scientist 2, the rim of the lake is made of:",
      "glacial gravel left around a buried block of ice",
      ["rock thrown out of the basin by an impact", "ash and lava from eruptions", "mud deposited on the lake floor"],
      "Scientist 2 says the rim is a ring of glacial gravel around the melted ice block. Thrown-out rock is Scientist 1's explanation, and ash and lava belong to Scientist 3.",
    ),
    q(
      "Comparing viewpoints",
      "Which scientists explain the lake basin as a place where the ground collapsed?",
      "Scientist 2 and Scientist 3 only",
      ["Scientist 1 only", "Scientist 1 and Scientist 3 only", "All three scientists"],
      "Scientist 2 describes ground sinking after the ice melted and Scientist 3 describes ground sinking after the magma drained. Scientist 1 says the bowl was blasted out, not collapsed.",
    ),
    q(
      "Understanding viewpoints",
      "Scientist 1 would most likely predict that the rock directly beneath the lake floor is:",
      "fractured, crushed or melted by a sudden shock",
      [
        "made of layers of volcanic ash and lava",
        "undisturbed layers that were never crushed",
        "made of gravel deposited by flowing ice",
      ],
      "An impact crushes and heats the rock under it, so Scientist 1 expects fractured or melted rock. Volcanic layers fit Scientist 3, and glacial gravel fits Scientist 2.",
    ),
    q(
      "Evaluating evidence",
      `Researchers drilled beneath the floor of ${name} and found ${ev1[e1]}. Which hypothesis does this finding most directly support?`,
      hyp(e1),
      [...others(e1), allThree] as [string, string, string],
      `This evidence matches what ${who[e1]} says to expect, and it does not fit the other two accounts, so it favors that one hypothesis rather than all three equally.`,
    ),
    (() => {
      const contradict = T > ice;
      return q(
        "Evaluating evidence",
        `Suppose the oldest mud on the floor of ${name} were found to be ${T},000 years old. This finding would most directly contradict:`,
        contradict ? "Scientist 2's hypothesis" : "None of the three hypotheses",
        (contradict
          ? ["Scientist 1's hypothesis", "Scientist 3's hypothesis", "None of the three hypotheses"]
          : ["Scientist 1's hypothesis", "Scientist 2's hypothesis", "Scientist 3's hypothesis"]) as [string, string, string],
        contradict
          ? `Scientist 2 says the basin formed after the ice retreated about ${ice},000 years ago, so mud older than that, at ${T},000 years, cannot fit. An impact or a collapse could have happened at any earlier time.`
          : `Mud that is ${T},000 years old is younger than the ${ice},000 years since the ice retreated, so it fits all three accounts. A basin can easily be older than the mud inside it.`,
      );
    })(),
    q(
      "Evaluating evidence",
      "Which finding would most weaken Scientist 2's hypothesis?",
      "The rock beneath the lake floor is solid bedrock, with no glacial gravel anywhere under the lake",
      [
        "The rim contains boulders carried from far to the north by the ice sheet",
        "The oldest mud on the lake floor is younger than the retreat of the ice sheet",
        "The lake is fed by streams that carry meltwater",
      ],
      "Scientist 2 needs a buried ice block that was surrounded by gravel, so solid bedrock with no gravel undercuts the idea. The other findings agree with ice-sheet history.",
    ),
    q(
      "Evaluating evidence",
      `A core taken from the rim of ${name} shows ${ev2[e2]}. This finding most directly supports:`,
      hyp(e2),
      [...others(e2), allThree] as [string, string, string],
      `The core matches what ${who[e2]} predicts for the rim and does not match how the other scientists say the rim formed, so it supports that hypothesis most directly.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 8. Central peaks of craters (conflicting viewpoints)               */
/* ------------------------------------------------------------------ */

const CRATER = gen("sc-crater-peak", "viewpoints", (r) => {
  const supportsRebound = r.int(0, 1) === 0;
  const D = r.pick([
    [24, 38, 52, 76, 110],
    [18, 32, 46, 68, 96],
    [30, 44, 60, 85, 120],
  ]);
  let h: number[];
  if (supportsRebound) {
    h = D.map((d) => Math.round(d * 0.02 * (1 + r.int(-12, 12) / 100) * 10) / 10);
    mono(h, 1);
  } else {
    h = D.map(() => r.int(5, 20) / 10);
    const s = h.slice(1).map((x, i) => Math.sign(x - h[i]!));
    if (!s.includes(1) || !s.includes(-1)) throw new Error("trend");
  }
  const rock = supportsRebound ? "Anorthosite" : "Basalt";
  const k = r.int(0, 4);
  const pct = Math.round((h[k]! / D[k]!) * 1000) / 10;
  if (pct <= 0) throw new Error("zero");
  const dBig = D[4]! + r.pick([40, 50, 60]);

  const passage: TrackPassage = {
    id: "sc-crater-peak",
    title: "Passage · Conflicting Viewpoints",
    intro:
      "Many large craters on the Moon have a mound, called a central peak, in the middle of the crater floor. The dark lunar plains around many craters are made of basalt, a rock formed from cooled lava. The bright lunar highlands are made of anorthosite, a rock found deep in the Moon's crust. Two scientists explain how central peaks form.",
    paragraphs: [
      "Scientist 1: When an object hits the Moon, the rock under the impact point is squeezed downward and then springs back up, like a mattress after someone gets up from it. This rebound pushes a mound of deep crustal rock into the center of the crater. Larger impacts squeeze more rock, so larger craters should have taller peaks made of deep crustal rock.",
      "Scientist 2: A central peak is a small volcano. The impact cracks the crust, and where magma lies below, it rises through the cracks and piles up lava in the center of the crater. Whether a crater has a tall peak depends on how much magma happened to be available, not on the size of the crater, and the peak should be made of lava rock like the nearby plains.",
    ],
    tables: [
      tbl(
        "Table 1 · Five lunar craters measured by an orbiter",
        ["Crater", "Diameter (km)", "Peak height (km)", "Rock type of peak"],
        D.map((d, i) => [`Crater ${i + 1}`, d, n1(h[i]!), rock]),
      ),
    ],
  };

  const up = supportsRebound;
  const questions: Q[] = [
    readQ(
      "Interpretation of data",
      `According to Table 1, how tall was the central peak of the crater that is ${D[k]} km across?`,
      h.map((x) => `${n1(x)} km`),
      k,
      `The row with a diameter of ${D[k]} km lists a peak ${n1(h[k]!)} km tall. The other heights belong to craters of other sizes.`,
    ),
    q(
      "Understanding viewpoints",
      "Scientist 1 would most likely predict that, compared with the central peak of a crater 50 km across, the central peak of a crater 150 km across would be:",
      "taller, because a larger impact squeezes and rebounds more rock",
      [
        "shorter, because a larger impact destroys more of the crust",
        "about the same, because peak height depends only on magma supply",
        "absent, because large craters have no rebound",
      ],
      "Scientist 1 says larger impacts compress more rock and so produce taller peaks. Peak height depending on magma supply is Scientist 2's view.",
    ),
    q(
      "Understanding viewpoints",
      "Scientist 2 would most likely predict that the rock of a central peak is most similar to:",
      "the basalt of the nearby dark plains",
      [
        "the anorthosite found deep in the crust",
        "the rock of a meteorite that struck the Moon",
        "the dust that covers the surface of the Moon",
      ],
      "Scientist 2 says peaks are built of lava, and the plains are basalt formed from cooled lava. Deep crustal anorthosite is what Scientist 1 expects to find in a peak.",
    ),
    q(
      "Interpretation of data",
      "According to Table 1, which statement best describes the relationship between crater diameter and peak height?",
      up ? "Peak height increased as crater diameter increased" : "Peak height showed no steady pattern as crater diameter increased",
      up
        ? ["Peak height decreased as crater diameter increased", "Peak height showed no steady pattern as crater diameter increased", "Peak height was the same for every crater"]
        : ["Peak height increased as crater diameter increased", "Peak height decreased as crater diameter increased", "Peak height was the same for every crater"],
      up
        ? "Each larger crater in Table 1 has a taller peak than the one before it, so the heights rise with diameter without exceptions."
        : "In Table 1 the peak heights rise for some craters and fall for others as the diameter grows, so there is no steady pattern with crater size.",
    ),
    q(
      "Evaluating viewpoints",
      "Which scientist's hypothesis is better supported by the data in Table 1?",
      up ? "Scientist 1's hypothesis" : "Scientist 2's hypothesis",
      [up ? "Scientist 2's hypothesis" : "Scientist 1's hypothesis", "Both are supported equally", "Neither is supported"],
      up
        ? "Taller peaks in larger craters made of deep crustal anorthosite are what Scientist 1 predicts, while Scientist 2 expects lava rock and no link to size."
        : "Peaks made of basalt with heights unrelated to crater size match what Scientist 2 predicts, while Scientist 1 expects deep crustal rock and taller peaks in larger craters.",
    ),
    q(
      "Interpretation of data",
      `The height of the central peak of the ${D[k]} km crater is about what percent of its diameter?`,
      `${n1(pct)}%`,
      [`${n1(pct * 10)}%`, `${n1(pct / 10)}%`, `${n1(D[k]! / h[k]!)}%`],
      `Divide the height by the diameter: ${n1(h[k]!)} ÷ ${D[k]} is about ${n1(pct)}% once the units match. Moving the decimal point, or dividing the other way around, gives the wrong value.`,
    ),
    q(
      "Evaluating evidence",
      "Which finding would most weaken Scientist 1's hypothesis?",
      `The peak of a crater ${dBig} km across is made of lava rock that is much younger than the crater itself`,
      [
        "The rock in many central peaks matches rock from deep in the crust",
        "Craters wider than about 20 km usually have a central peak",
        "Larger craters tend to have taller central peaks",
      ],
      "Scientist 1 says peaks are pushed up from deep crust by rebound, so lava that is younger than the crater points to a volcanic origin instead. The other findings are what rebound predicts.",
    ),
  ];
  return { passage, questions };
});

export const ACT_SCIENCE_C: ActScienceGenerator[] = [SOIL, AIR, QUAKE, ROCK, OCEAN, ORBITS, LAKE, CRATER];
