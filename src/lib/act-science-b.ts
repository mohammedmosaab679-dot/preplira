import type { ActDraft, ActRandom, ActScienceGenerator } from "./act-forms";
import type { TrackPassage } from "./track-questions";

/*
 * ACT Science, part B: chemistry and physics passages. Every table is computed from the real relationship
 * (gas laws, titration, Ohm's law, pendulums, friction, reaction rates, cooling) with realistic rounding,
 * and every question is computed from the generated table values.
 */

type Draft = ActDraft & { skill: string };
type Built = { passage: TrackPassage; questions: Draft[] };

const DATA = "Interpretation of data";
const INV = "Scientific investigation";
const EVAL = "Evaluation of models, inferences, and experimental results";

const need = (ok: boolean, why: string) => {
  if (!ok) throw new Error(why);
};
/** Rounds and trims trailing zeros. */
const num = (x: number, d = 2) => String(Number(x.toFixed(d)));
/** Like num, but always shows at least one decimal place. */
const dec = (x: number, d = 2) => {
  const s = num(x, d);
  return s.includes(".") ? s : `${s}.0`;
};

function three(answer: string, ...pool: string[]): [string, string, string] {
  const out: string[] = [];
  for (const x of pool) if (x !== answer && !out.includes(x)) out.push(x);
  need(out.length >= 3, "not enough distinct wrong choices");
  return [out[0]!, out[1]!, out[2]!];
}

const q = (skill: string, prompt: string, answer: string, wrong: [string, string, string], explanation: string): Draft => ({
  skill,
  prompt,
  answer,
  wrong,
  explanation,
});

/** Builds a generator that retries internally if the data would give two defensible choices. */
function gen(id: string, kind: ActScienceGenerator["kind"], build: (r: ActRandom) => Built): ActScienceGenerator {
  return {
    id,
    kind,
    make: (r) => {
      let last: unknown;
      for (let attempt = 0; attempt < 60; attempt++) {
        try {
          const built = build(r);
          need(built.questions.length >= 7, "too few questions");
          for (const d of built.questions) {
            const all = [d.answer, ...d.wrong].map((c) => c.trim());
            need(new Set(all).size === 4, `repeated choice in ${id}`);
          }
          return built;
        } catch (error) {
          last = error;
        }
      }
      throw last;
    },
  };
}

/* ------------------------------------------------------------------ */
/* 1. Gas laws (data representation)                                    */
/* ------------------------------------------------------------------ */

const GAS = gen("sb-gas", "data", (r) => {
  const gas = r.pick(["helium", "nitrogen", "argon", "neon"]);
  const c = r.pick([0.01, 0.012, 0.016, 0.02]); // litres per kelvin at 100 kPa
  const k = Math.round(30000 * c); // kPa·L at 300 K, the same sample
  const vols = c === 0.01 ? [2, 3, 4, 5, 6] : [2, 3, 4, 6, 8];
  const P = (v: number) => k / v;
  const temps = [200, 250, 300, 350, 400];
  const V = (t: number) => c * t;

  const vi = r.int(1, 3);
  const v = vols[vi]!;
  const mid = V(325);
  const half = V(300) / 2;

  const passage: TrackPassage = {
    id: "sb-gas",
    title: "Passage · Data Representation",
    intro: `A student studied a sample of ${gas} gas in a cylinder with a movable piston. The same sample was used in both experiments, and no gas entered or left the cylinder.`,
    paragraphs: [
      "Experiment 1: The cylinder was kept at 300 K. The piston was moved to several positions, and the volume of the gas and its pressure were recorded.",
      "Experiment 2: The pressure was kept at 100 kPa. The gas was heated or cooled to several absolute temperatures, and its volume was recorded.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1 (300 K)",
        headers: ["Volume (L)", "Pressure (kPa)"],
        rows: vols.map((x) => [dec(x, 1), String(P(x))]),
      },
      {
        caption: "Table 2 · Experiment 2 (100 kPa)",
        headers: ["Temperature (K)", "Volume (L)"],
        rows: temps.map((t) => [String(t), dec(V(t), 1)]),
      },
    ],
  };

  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what was the pressure of the gas when its volume was ${dec(v, 1)} L?`,
      `${P(v)} kPa`,
      three(`${P(v)} kPa`, `${P(vols[vi - 1]!)} kPa`, `${P(vols[vi + 1]!)} kPa`, `${P(vols[0]!)} kPa`, `${P(vols[4]!)} kPa`),
      `Table 1 lists ${P(v)} kPa beside ${dec(v, 1)} L. The neighboring rows give the pressures at different volumes, so reading across the wrong row is the trap here.`,
    ),
    q(
      DATA,
      "In Experiment 1, as the volume of the gas increased, the pressure of the gas:",
      "decreased.",
      ["increased.", "stayed the same.", "increased and then decreased."],
      "Each larger volume in Table 1 is paired with a smaller pressure, so pressure falls steadily as volume rises. The values never rise or level off.",
    ),
    q(
      INV,
      "In Experiment 2, which two quantities were kept constant?",
      "The pressure and the amount of gas",
      ["The temperature and the pressure", "The temperature and the volume", "The volume and the amount of gas"],
      "Experiment 2 fixed the pressure at 100 kPa and used the same sealed sample, so the amount of gas could not change. Temperature was the manipulated variable and volume was measured.",
    ),
    q(
      DATA,
      "Based on Table 2, the volume of the gas at 325 K and 100 kPa would most likely be closest to which of the following?",
      `${dec(mid)} L`,
      three(`${dec(mid)} L`, `${dec(V(300))} L`, `${dec(V(350))} L`, `${dec(V(250))} L`),
      `Table 2 shows the volume rising by an equal amount for every 50 K, so 325 K falls halfway between the rows for 300 K and 350 K, which gives ${dec(mid)} L. Either neighbor alone is only an endpoint of that interval.`,
    ),
    q(
      DATA,
      "Assume the trend in Table 2 continues. At 100 kPa, the volume of the gas at 500 K would most likely be closest to:",
      `${dec(V(500))} L`,
      three(`${dec(V(500))} L`, `${dec(V(400))} L`, `${dec(V(450))} L`, `${dec(V(600))} L`),
      `Volume in Table 2 is proportional to temperature, with about ${num(c, 3)} L added for each kelvin, so 500 K gives ${dec(V(500))} L. Staying at the 400 K value ignores the trend, and a smaller step underestimates it.`,
    ),
    q(
      EVAL,
      `In Experiment 2 the gas had a volume of ${dec(V(300))} L at 300 K. If this sample were compressed at 300 K to a volume of ${dec(half)} L, the pattern in Table 1 suggests its pressure would be closest to:`,
      "200 kPa",
      ["50 kPa", "100 kPa", "400 kPa"],
      "The sample starts at 100 kPa. Table 1 shows that when the volume is cut in half at constant temperature the pressure doubles, so the new pressure is about 200 kPa. Halving the pressure would be the reverse relationship.",
    ),
    q(
      EVAL,
      "For each row of Table 1, the product of the pressure (kPa) and the volume (L) is closest to which of the following?",
      `${k} kPa·L`,
      three(`${k} kPa·L`, `${k / 2} kPa·L`, `${2 * k} kPa·L`, `${k + 100} kPa·L`),
      `Multiplying the two columns in any row gives ${k}, so the product stays constant at fixed temperature. A value that changes from row to row would mean the pressure and volume were not inversely related.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 2. Solubility versus temperature (data representation)               */
/* ------------------------------------------------------------------ */

const SOLUB = gen("sb-solub", "data", (r) => {
  const X = r.pick([
    [14, 32, 64, 110, 169],
    [12, 28, 55, 98, 150],
    [20, 38, 66, 106, 160],
  ]);
  const Y = r.pick([
    [36, 36, 37, 37, 38],
    [40, 41, 42, 44, 46],
    [31, 32, 32, 33, 34],
  ]);
  const Z = r.pick([
    [28, 22, 16, 11, 7],
    [35, 26, 19, 13, 8],
    [24, 19, 15, 12, 9],
  ]);
  const temps = [0, 20, 40, 60, 80];
  const waters = [50, 100, 150, 200];
  const x40 = X[2]!;
  const mass = (w: number) => (x40 * w) / 100;

  const ti = r.int(0, 4);
  const t = temps[ti]!;
  const vals = [X[ti]!, Y[ti]!, Z[ti]!];
  const topVal = Math.max(...vals);
  need(vals.filter((x) => x === topVal).length === 1, "tie for most soluble");
  const names = ["Salt X", "Salt Y", "Salt Z"];
  const best = names[vals.indexOf(topVal)]!;

  const midX = Math.round((X[2]! + X[3]!) / 2);
  const readT = r.pick([1, 3]);
  const crystals = 2 * (X[4]! - X[2]!);

  const passage: TrackPassage = {
    id: "sb-solub",
    title: "Passage · Data Representation",
    intro:
      "Solubility is the greatest mass of a substance that dissolves in 100 g of water at a given temperature. A chemist measured the solubility of three salts, X, Y, and Z, at several temperatures. A second experiment looked at how much of Salt X dissolves in different masses of water.",
    paragraphs: [
      "Experiment 1: For each salt, solid was stirred into 100 g of water at a set temperature until no more would dissolve. The mass that dissolved is the solubility.",
      "Experiment 2: Salt X was added to different masses of water at 40°C. The greatest mass that dissolved was recorded for each.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1 (grams of salt per 100 g of water)",
        headers: ["Temperature (°C)", "Salt X", "Salt Y", "Salt Z"],
        rows: temps.map((tt, i) => [String(tt), String(X[i]), String(Y[i]), String(Z[i])]),
      },
      {
        caption: "Table 2 · Experiment 2 (40°C)",
        headers: ["Mass of water (g)", "Greatest mass of Salt X dissolved (g)"],
        rows: waters.map((w) => [String(w), num(mass(w), 2)]),
      },
    ],
  };

  const readTemp = temps[readT]!;
  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, how many grams of Salt X dissolve in 100 g of water at ${readTemp}°C?`,
      `${X[readT]} g`,
      three(`${X[readT]} g`, `${X[readT - 1]} g`, `${X[readT + 1]} g`, `${Y[readT]} g`, `${Z[readT]} g`),
      `The Salt X column of Table 1 shows ${X[readT]} g at ${readTemp}°C. The values in the other columns belong to different salts, so they are the likely misreadings.`,
    ),
    q(
      DATA,
      `At ${t}°C, which salt is the most soluble?`,
      best,
      three(best, ...names, "All three salts are equally soluble"),
      `At ${t}°C Table 1 gives ${X[ti]} g for X, ${Y[ti]} g for Y, and ${Z[ti]} g for Z, so ${best} has the largest value. Comparing rows from a different temperature would give a different ranking.`,
    ),
    q(
      INV,
      "In Experiment 2, which two things were kept the same in every trial?",
      "The temperature and the identity of the salt",
      ["The mass of water and the temperature", "The mass of water and the identity of the salt", "The mass of salt dissolved and the temperature"],
      "Experiment 2 used Salt X at 40°C every time while the mass of water was the manipulated variable. The mass of salt that dissolved was the measured result, so it could not be held constant.",
    ),
    q(
      DATA,
      "Based on Table 1, the solubility of Salt X at 50°C is most likely closest to:",
      `${midX} g per 100 g of water`,
      three(`${midX} g per 100 g of water`, `${X[1]} g per 100 g of water`, `${X[4]} g per 100 g of water`, `${X[0]} g per 100 g of water`),
      `The solubility of X rises from ${X[2]} g at 40°C to ${X[3]} g at 60°C, so a value at 50°C must lie between them, near ${midX} g. The lower-temperature and higher-temperature entries lie outside that interval.`,
    ),
    q(
      DATA,
      "According to Table 2, how many grams of Salt X would dissolve in 125 g of water at 40°C?",
      `${num(mass(125), 2)} g`,
      three(`${num(mass(125), 2)} g`, `${num(mass(100), 2)} g`, `${num(mass(150), 2)} g`, `${num(mass(200), 2)} g`),
      `The mass that dissolves is proportional to the mass of water, at ${num(x40 / 100, 3)} g of salt per gram of water, so 125 g of water dissolves ${num(mass(125), 2)} g. This falls between the values for 100 g and 150 g of water.`,
    ),
    q(
      EVAL,
      "Based on Table 1, as the temperature of the water increased from 0°C to 80°C, the solubility of Salt Z:",
      "decreased steadily.",
      ["increased steadily.", "stayed nearly constant.", "increased and then decreased."],
      `Every step in the Salt Z column of Table 1 is smaller than the one before, falling from ${Z[0]} g to ${Z[4]} g. Salt X is the one that rises sharply, and Salt Y changes only slightly.`,
    ),
    q(
      EVAL,
      "A saturated solution of Salt X is made using 200 g of water at 80°C and then cooled to 40°C. Using both tables, about how many grams of Salt X would come out of solution as solid?",
      `${crystals} g`,
      three(`${crystals} g`, `${crystals / 2} g`, `${2 * X[4]!} g`, `${2 * x40} g`),
      `With 100 g of water the loss on cooling would be ${X[4]} − ${x40} = ${X[4]! - x40} g. Table 2 shows the amount scales with the mass of water, so doubling the water doubles it to ${crystals} g. Using only 100 g gives half the amount.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 3. Acid-base titration (data representation)                         */
/* ------------------------------------------------------------------ */

const PH = gen("sb-ph", "data", (r) => {
  const acid = r.pick(["hydrochloric acid", "nitric acid"]);
  const base = r.pick(["sodium hydroxide", "potassium hydroxide"]);
  const Va = 20;
  const ca = r.pick([0.1, 0.2]);
  const cb = r.pick([0.1, 0.2, 0.25]);
  const Ve = (Va * ca) / cb;
  const fr = [0, 0.5, 0.9, 1, 1.1, 1.5];
  const volumes = fr.map((f) => f * Ve);
  const phOf = (vb: number) => {
    const nA = Va * ca;
    const nB = vb * cb;
    const vt = Va + vb;
    if (Math.abs(nA - nB) < 1e-9) return 7;
    return nA > nB ? -Math.log10((nA - nB) / vt) : 14 + Math.log10((nB - nA) / vt);
  };
  const ph = volumes.map((vb) => Number(phOf(vb).toFixed(1)));
  for (let i = 1; i < ph.length; i++) need(ph[i]! > ph[i - 1]!, "pH not rising");
  const vol = (i: number) => `${num(volumes[i]!, 1)} mL`;

  const ri = r.pick([1, 2, 4, 5]);
  const passage: TrackPassage = {
    id: "sb-ph",
    title: "Passage · Data Representation",
    intro: `In a titration, a solution of known concentration is added slowly to another until the two have just reacted completely. This point is the equivalence point. Students titrated ${Va}.0 mL of ${num(ca, 3)} M ${acid} with ${num(cb, 3)} M ${base}. Both are strong electrolytes, and the reaction forms a neutral salt and water.`,
    paragraphs: [
      "Experiment 1: The base was added from a buret in portions, and the pH of the mixture was measured after each addition.",
      "Experiment 2: The students looked up two indicators and recorded the color each shows on either side of its change point.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1",
        headers: ["Volume of base added (mL)", "pH of mixture"],
        rows: volumes.map((vb, i) => [num(vb, 1), ph[i]!.toFixed(1)]),
      },
      {
        caption: "Table 2 · Experiment 2",
        headers: ["Indicator", "Color below change point", "Color above change point", "Change point (pH)"],
        rows: [
          ["Methyl orange", "Red", "Yellow", "4.4"],
          ["Phenolphthalein", "Colorless", "Pink", "8.2"],
        ],
      },
    ],
  };

  const diff = (a: number, b: number) => `${(ph[a]! - ph[b]!).toFixed(1)} pH units`;
  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what was the pH of the mixture after ${vol(ri)} of base had been added?`,
      ph[ri]!.toFixed(1),
      three(ph[ri]!.toFixed(1), ...ph.map((p) => p.toFixed(1))),
      `Table 1 pairs ${vol(ri)} with a pH of ${ph[ri]!.toFixed(1)}. The other pH values in the table belong to different volumes of added base.`,
    ),
    q(
      DATA,
      "At which volume of base added does Table 1 show a neutral mixture, with a pH of 7.0?",
      vol(3),
      three(vol(3), vol(2), vol(4), vol(5)),
      `The pH reaches 7.0 only at ${vol(3)}, where the moles of base added exactly equal the moles of acid present. Before that the mixture is acidic, and after it the mixture is basic.`,
    ),
    q(
      DATA,
      "In Experiment 1, the pH of the mixture first rose above the change point of phenolphthalein, so the mixture first turned pink, at which listed volume of base?",
      vol(4),
      three(vol(4), vol(3), vol(2), vol(5)),
      `Phenolphthalein turns pink above pH 8.2. The mixture is only 7.0 at ${vol(3)} but reaches ${ph[4]!.toFixed(1)} at ${vol(4)}, so ${vol(4)} is the first listed volume that makes it pink.`,
    ),
    q(
      EVAL,
      `A student adds ${vol(2)} of base to the acid and then puts a few drops of each indicator into separate samples. Based on Tables 1 and 2, the methyl orange and phenolphthalein would show which colors, respectively?`,
      "Red and colorless",
      ["Yellow and colorless", "Red and pink", "Yellow and pink"],
      `The pH at ${vol(2)} is ${ph[2]!.toFixed(1)}, which is below 4.4, so methyl orange stays red, and it is below 8.2, so phenolphthalein stays colorless. Yellow or pink would require a higher pH.`,
    ),
    q(
      DATA,
      `By how much did the pH rise as the volume of base added increased from ${vol(2)} to ${vol(4)}?`,
      diff(4, 2),
      three(diff(4, 2), diff(2, 1), diff(5, 4), diff(4, 3), diff(1, 0)),
      `The pH rises from ${ph[2]!.toFixed(1)} to ${ph[4]!.toFixed(1)}, a change of ${diff(4, 2)}. This jump near the equivalence point is far larger than the change over any other interval in the table.`,
    ),
    q(
      EVAL,
      `Which statement best explains why the pH of the mixture is ${ph[4]!.toFixed(1)} after ${vol(4)} of base has been added?`,
      "Excess hydroxide ions from the base remain after all the acid has reacted.",
      [
        "Some acid is still unreacted because the base was added too slowly.",
        "The salt that formed reacts with water and makes the mixture basic.",
        "The acid became so diluted that its hydrogen ions are used up.",
      ],
      `${vol(4)} is more than the ${vol(3)} needed to react with all the acid, so the extra base leaves hydroxide ions behind. A strong acid and strong base make a neutral salt, so hydrolysis of the salt does not raise the pH.`,
    ),
    q(
      EVAL,
      `The students repeat Experiment 1 with a base solution twice as concentrated. Using the data in Table 1, the equivalence point would most likely be reached after adding:`,
      `${num(Ve / 2, 1)} mL`,
      three(`${num(Ve / 2, 1)} mL`, `${num(Ve * 2, 1)} mL`, `${num(Ve, 1)} mL`, `${num(Ve / 4, 1)} mL`),
      `Equivalence needs the same number of moles of base as acid. A base twice as concentrated supplies those moles in half the volume, so ${num(Ve / 2, 1)} mL is enough rather than the ${num(Ve, 1)} mL in Table 1.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 4. Ohm's law and circuits (data representation)                      */
/* ------------------------------------------------------------------ */

const CIRCUIT = gen("sb-circuit", "data", (r) => {
  const R = r.pick([4, 5, 8, 10, 20]);
  const partners: Record<number, number[]> = { 4: [12], 5: [20], 8: [24], 10: [15, 40], 20: [30] };
  const Rb = r.pick(partners[R]!);
  const series = R + Rb;
  const parallel = (R * Rb) / (R + Rb);
  need(Number.isInteger(parallel), "parallel not whole");
  const volts = [2, 4, 6, 8, 10];
  const I = (v: number) => v / R;
  const per = r.pick([0.5, 1.5, 2, 2.5]);
  const lengths = [0.5, 1, 2, 3];
  const rw = (l: number) => per * l;
  const metal = r.pick(["nichrome", "constantan", "manganin"]);

  const vi = r.int(1, 3);
  const f3 = (x: number) => dec(x, 3);
  const passage: TrackPassage = {
    id: "sb-circuit",
    title: "Passage · Data Representation",
    intro:
      "Students studied how current, voltage, and resistance are related in simple circuits. They used a variable power supply, an ammeter, and a voltmeter. Resistance (in ohms, Ω) equals the voltage divided by the current.",
    paragraphs: [
      "Experiment 1: Resistor A was connected to the power supply. The potential difference across it was set to several values, and the current through it was measured.",
      `Experiment 2: Wires of different lengths were cut from the same spool of ${metal} wire, which has the same material and cross-sectional area throughout. The resistance of each wire was measured.`,
      "Experiment 3: Resistor A was connected with a second resistor, Resistor B, and the total resistance of the circuit was measured for each arrangement.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1 (Resistor A)",
        headers: ["Potential difference (V)", "Current (A)"],
        rows: volts.map((v) => [String(v), f3(I(v))]),
      },
      {
        caption: "Table 2 · Experiment 2",
        headers: ["Length of wire (m)", "Resistance (Ω)"],
        rows: lengths.map((l) => [dec(l, 1), dec(rw(l), 1)]),
      },
      {
        caption: "Table 3 · Experiment 3",
        headers: ["Circuit", "Total resistance (Ω)"],
        rows: [
          ["Resistor A alone", String(R)],
          ["Resistor B alone", String(Rb)],
          ["A and B in series", String(series)],
          ["A and B in parallel", String(parallel)],
        ],
      },
    ],
  };

  const iA = (v: number) => `${f3(v)} A`;
  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what was the current through Resistor A when the potential difference was ${volts[vi]} V?`,
      iA(I(volts[vi]!)),
      three(iA(I(volts[vi]!)), iA(I(volts[vi - 1]!)), iA(I(volts[vi + 1]!)), iA(I(volts[0]!))),
      `Table 1 lists ${f3(I(volts[vi]!))} A at ${volts[vi]} V. The currents beside the neighboring voltages are the common misreadings.`,
    ),
    q(
      DATA,
      "In Experiment 1, each time the potential difference increased by 2 V, the current:",
      "increased by the same amount.",
      ["increased by a smaller amount each time.", "increased by a larger amount each time.", "decreased by the same amount."],
      `Dividing each voltage by ${R} Ω adds ${f3(2 / R)} A for every 2 V, so the table rises in equal steps. The resistance of Resistor A is the same in every row.`,
    ),
    q(
      DATA,
      "Based on Table 1, the current through Resistor A at a potential difference of 7 V would most likely be closest to:",
      iA(I(7)),
      three(iA(I(7)), iA(I(6)), iA(I(8)), iA(I(10))),
      `The current rises in equal steps, so 7 V lies halfway between the 6 V and 8 V rows and gives ${f3(I(7))} A. Either neighboring entry alone would be too low or too high.`,
    ),
    q(
      INV,
      "In Experiment 2, which two things were the same for all of the wires?",
      "The material and the cross-sectional area",
      ["The length and the material", "The length and the cross-sectional area", "The resistance and the material"],
      "The wires came from one spool, so material and thickness did not change, while the length was deliberately varied. Resistance was the measured result, so it differed from wire to wire.",
    ),
    q(
      DATA,
      "Assume the trend in Table 2 continues. A 5.0 m length of the same wire would have a resistance closest to:",
      `${dec(rw(5), 1)} Ω`,
      three(`${dec(rw(5), 1)} Ω`, `${dec(rw(3), 1)} Ω`, `${dec(rw(4), 1)} Ω`, `${dec(rw(10), 1)} Ω`),
      `Each meter adds ${dec(per, 1)} Ω, since the resistance is proportional to length, so 5.0 m gives ${dec(rw(5), 1)} Ω. Using the 3.0 m value ignores the extra wire.`,
    ),
    q(
      EVAL,
      `Resistor A and Resistor B are connected in series across a 12 V supply. Using Table 1 and Table 3, the current in the circuit would be closest to:`,
      `${f3(12 / series)} A`,
      three(`${f3(12 / series)} A`, `${f3(12 / R)} A`, `${f3(12 / Rb)} A`, `${f3(12 / parallel)} A`),
      `Table 3 gives a total resistance of ${series} Ω in series, and 12 V divided by ${series} Ω is ${f3(12 / series)} A. Using only Resistor A or only Resistor B would leave out part of the circuit.`,
    ),
    q(
      EVAL,
      "Resistor A and Resistor B are instead connected in parallel across the same 12 V supply. The total current drawn from the supply would be closest to:",
      `${f3(12 / parallel)} A`,
      three(`${f3(12 / parallel)} A`, `${f3(12 / series)} A`, `${f3(12 / R)} A`, `${f3(12 / Rb)} A`),
      `The parallel arrangement in Table 3 has a total resistance of ${parallel} Ω, which is less than either resistor alone, so the current is 12 ÷ ${parallel} = ${f3(12 / parallel)} A. That is more than the series current.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 5. Pendulums (research summaries)                                    */
/* ------------------------------------------------------------------ */

const PENDULUM = gen("sb-pendulum", "research", (r) => {
  const lens = r.pick([
    [0.25, 0.5, 1.0, 1.5],
    [0.2, 0.4, 0.8, 1.2],
    [0.3, 0.6, 1.2, 1.8],
  ]);
  const T = (len: number, deg: number) => {
    const th = (deg * Math.PI) / 180;
    return Number((2 * Math.PI * Math.sqrt(len / 9.8) * (1 + (th * th) / 16)).toFixed(2));
  };
  const L3 = lens[2]!;
  const masses = [50, 100, 200, 300];
  const angles = [5, 10, 15, 20, 25];
  const T3 = T(L3, 5);
  const lm = (lens[1]! + lens[2]!) / 2;
  const key = Number(T(lm, 5).toFixed(1));
  const opts = [Number(T(lens[1]!, 5).toFixed(1)), Number(T(lens[2]!, 5).toFixed(1)), Number(T(lens[3]!, 5).toFixed(1))];
  for (const o of opts) need(Math.abs(o - key) >= 0.2, "too close");
  const lStr = (l: number) => `${l.toFixed(2)} m`;
  const ri = r.int(0, 3);
  const bobMass = r.pick([100, 150]);
  const f1 = (x: number) => x.toFixed(1);

  const passage: TrackPassage = {
    id: "sb-pendulum",
    title: "Passage · Research Summaries",
    intro:
      "A simple pendulum is a small bob hanging from a string. The period is the time for one full back-and-forth swing. Students measured the period of a pendulum by timing 20 swings and dividing by 20. All pendulums were released from rest.",
    paragraphs: [
      `Experiment 1: Pendulums of different lengths, each with a ${bobMass} g bob, were released from an angle of 5°.`,
      `Experiment 2: A pendulum ${lStr(L3)} long was used with bobs of different masses, released from an angle of 5°.`,
      `Experiment 3: A pendulum with a ${bobMass} g bob was released from different angles. The string had the same length each time.`,
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1",
        headers: ["Length of string (m)", "Period (s)"],
        rows: lens.map((l) => [l.toFixed(2), T(l, 5).toFixed(2)]),
      },
      {
        caption: "Table 2 · Experiment 2",
        headers: ["Mass of bob (g)", "Period (s)"],
        rows: masses.map((m) => [String(m), T(L3, 5).toFixed(2)]),
      },
      {
        caption: "Table 3 · Experiment 3",
        headers: ["Release angle (°)", "Period (s)"],
        rows: angles.map((a) => [String(a), T(L3, a).toFixed(2)]),
      },
    ],
  };

  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what was the period of the pendulum with a string length of ${lens[ri]!.toFixed(2)} m?`,
      `${T(lens[ri]!, 5).toFixed(2)} s`,
      three(
        `${T(lens[ri]!, 5).toFixed(2)} s`,
        ...lens.map((l) => `${T(l, 5).toFixed(2)} s`),
        ...angles.map((a) => `${T(L3, a).toFixed(2)} s`),
      ),
      `The row of Table 1 for ${lens[ri]!.toFixed(2)} m shows ${T(lens[ri]!, 5).toFixed(2)} s. The other periods in the table go with different string lengths.`,
    ),
    q(
      DATA,
      "In Experiment 1, as the length of the string increased, the period of the pendulum:",
      "increased.",
      ["decreased.", "did not change.", "increased and then decreased."],
      "Every longer string in Table 1 has a longer period than the one before it. The period never levels off or drops.",
    ),
    q(
      DATA,
      "In Experiment 2, as the mass of the bob increased from 50 g to 300 g, the period of the pendulum:",
      "stayed the same.",
      ["increased.", "decreased.", "doubled."],
      `The period in Table 2 is ${T3.toFixed(2)} s for every mass. Because only the mass changed, the data show the bob's mass has no measurable effect on the period.`,
    ),
    q(
      INV,
      "In Experiment 3, which two quantities were kept the same in all of the trials?",
      "The length of the string and the mass of the bob",
      ["The release angle and the length of the string", "The release angle and the mass of the bob", "The period and the length of the string"],
      "Experiment 3 changed only the release angle, so the string length and the bob mass stayed fixed. The period was the measured result and could not be held constant.",
    ),
    q(
      DATA,
      `Based on Table 1, the period of a pendulum with a ${bobMass} g bob and a string ${lm.toFixed(2)} m long, released from 5°, would most likely be closest to:`,
      `${f1(key)} s`,
      three(`${f1(key)} s`, ...opts.map((o) => `${f1(o)} s`)),
      `A length of ${lm.toFixed(2)} m lies between the ${lens[1]!.toFixed(2)} m and ${lens[2]!.toFixed(2)} m rows, so its period must lie between ${T(lens[1]!, 5).toFixed(2)} s and ${T3.toFixed(2)} s, which is near ${f1(key)} s. The other periods fall outside that interval.`,
    ),
    q(
      EVAL,
      "The pendulum in Experiment 2 and Experiment 3 had the same string length as one of the pendulums in Experiment 1. Which string length was it?",
      lStr(L3),
      three(lStr(L3), ...lens.filter((l) => l !== L3).map(lStr)),
      `The period of the pendulum in Experiments 2 and 3 at 5° is ${T3.toFixed(2)} s, and the only row of Table 1 with that period is the ${lStr(L3)} string. Because mass and a small angle do not change the period, the match identifies the length.`,
    ),
    q(
      EVAL,
      `Table 1 includes a pendulum that is 4 times as long as another one (${lens[0]!.toFixed(2)} m and ${L3.toFixed(2)} m). The longer pendulum had a period about how many times that of the shorter one?`,
      "2 times",
      ["4 times", "16 times", "1.4 times"],
      `The periods are ${T(lens[0]!, 5).toFixed(2)} s and ${T3.toFixed(2)} s, a ratio of about 2. Quadrupling the length only doubles the period, so a 4-fold increase would assume the two are directly proportional.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 6. Friction (research summaries)                                     */
/* ------------------------------------------------------------------ */

const SURFACES: [string, number][] = [
  ["waxed wood", 0.1],
  ["polished steel", 0.15],
  ["pine board", 0.3],
  ["carpet", 0.45],
  ["rubber mat", 0.6],
  ["concrete", 0.7],
];

const FRICTION = gen("sb-friction", "research", (r) => {
  const chosen = r.shuffle(SURFACES).slice(0, 4);
  const F1 = (mu: number) => mu * 2 * 9.8;
  const F2 = (mu: number, m: number) => mu * m * 9.8;
  const ang = (mu: number) => Math.round((Math.atan(mu) * 180) / Math.PI);
  const f2 = (x: number) => x.toFixed(2);
  const masses = [1, 2, 3, 4];
  const [s2name, s2mu] = r.pick(chosen);

  const sorted = [...chosen].sort((a, b) => a[1] - b[1]);
  const a2 = ang(sorted[1]![1]);
  const a3 = ang(sorted[2]![1]);
  need(a3 - a2 >= 2, "angles too close");
  const thr = Math.floor((a2 + a3) / 2);
  need(thr > a2 && thr < a3, "threshold");
  const sl = (arr: [string, number][]) => arr.map((s) => s[0]).join(" and ");

  const pick = r.pick(chosen);
  const greatest = sorted[3]!;
  const passage: TrackPassage = {
    id: "sb-friction",
    title: "Passage · Research Summaries",
    intro:
      "Friction is a force that resists the sliding of one surface over another. Students studied friction on a flat board that could be covered with different materials. Weight is mass times 9.8 m/s². All forces are in newtons (N).",
    paragraphs: [
      "Experiment 1: A 2.00 kg wooden block was pulled across four surfaces at a constant speed by a spring scale. The scale reading was recorded for each surface.",
      `Experiment 2: Blocks of different masses were pulled at a constant speed across ${s2name}, and the scale reading was recorded.`,
      "Experiment 3: The same 2.00 kg block was placed on each of the four surfaces, and the surface was slowly tilted. The smallest angle at which the block began to slide was recorded.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1",
        headers: ["Surface", "Pulling force (N)"],
        rows: chosen.map(([n, mu]) => [n, f2(F1(mu))]),
      },
      {
        caption: "Table 2 · Experiment 2",
        headers: ["Mass of block (kg)", "Pulling force (N)"],
        rows: masses.map((m) => [dec(m, 2), f2(F2(s2mu, m))]),
      },
      {
        caption: "Table 3 · Experiment 3",
        headers: ["Surface", "Smallest sliding angle (°)"],
        rows: chosen.map(([n, mu]) => [n, String(ang(mu))]),
      },
    ],
  };

  const names = chosen.map((c) => c[0]);
  const muStr = (m: number) => f2(m);
  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what pulling force was needed to move the block at a constant speed across ${pick[0]}?`,
      `${f2(F1(pick[1]))} N`,
      three(`${f2(F1(pick[1]))} N`, ...chosen.map((c) => `${f2(F1(c[1]))} N`)),
      `Table 1 gives ${f2(F1(pick[1]))} N for ${pick[0]}. The other forces in the column belong to different surfaces.`,
    ),
    q(
      DATA,
      "Based on Table 1, on which surface was the friction force on the block greatest?",
      greatest[0],
      three(greatest[0], ...names),
      `At constant speed the pulling force equals the friction force, and ${greatest[0]} needed the largest pull at ${f2(F1(greatest[1]))} N. The surfaces with smaller readings exert less friction.`,
    ),
    q(
      DATA,
      "In Experiment 2, when the mass of the block was doubled from 1.00 kg to 2.00 kg, the pulling force:",
      "doubled.",
      ["increased by half.", "stayed the same.", "quadrupled."],
      `The force in Table 2 rises from ${f2(F2(s2mu, 1))} N to ${f2(F2(s2mu, 2))} N, which is twice as much. Friction on the same surface is proportional to the weight pressing the surfaces together.`,
    ),
    q(
      INV,
      "In Experiment 1, which two conditions were the same for every trial?",
      "The mass of the block and the speed of the pull",
      ["The surface and the speed of the pull", "The surface and the mass of the block", "The pulling force and the surface"],
      "Only the surface was varied in Experiment 1, so the block's mass and its constant pulling speed stayed fixed. The pulling force was the quantity that was measured, so it differed among the trials.",
    ),
    q(
      DATA,
      `Based on Table 2, the force needed to pull a 2.50 kg block across ${s2name} at constant speed would most likely be closest to:`,
      `${f2(F2(s2mu, 2.5))} N`,
      three(`${f2(F2(s2mu, 2.5))} N`, `${f2(F2(s2mu, 2))} N`, `${f2(F2(s2mu, 3))} N`, `${f2(F2(s2mu, 4))} N`),
      `The force is proportional to mass and 2.50 kg lies halfway between 2.00 kg and 3.00 kg, so the force is halfway between ${f2(F2(s2mu, 2))} N and ${f2(F2(s2mu, 3))} N, or ${f2(F2(s2mu, 2.5))} N. Either neighboring value alone is an endpoint.`,
    ),
    q(
      EVAL,
      `Using Table 1, the coefficient of friction for ${pick[0]} is the pulling force divided by the weight of the 2.00 kg block (mass × 9.8 m/s²). Its value is closest to:`,
      muStr(pick[1]),
      three(muStr(pick[1]), muStr(F1(pick[1]) / 2), muStr(F1(pick[1]) / 9.8), muStr(F1(pick[1]))),
      `The weight of the block is 2.00 × 9.8 = 19.6 N, and ${f2(F1(pick[1]))} N divided by 19.6 N gives ${muStr(pick[1])}. Dividing by the mass alone leaves out the 9.8 m/s² factor.`,
    ),
    q(
      EVAL,
      `A 2.00 kg block is placed on each of the four surfaces, and each surface is tilted to ${thr}°. Based on Table 3, on which surfaces would the block slide?`,
      sl(sorted.slice(0, 2)),
      [sl(sorted.slice(2)), `${sorted[0]![0]} only`, `${sorted[0]![0]}, ${sorted[1]![0]}, and ${sorted[2]![0]}`],
      `A block slides once the tilt reaches its sliding angle. At ${thr}° that is true for the surfaces with angles of ${a2}° or less, which are ${sl(sorted.slice(0, 2))}, but not for those at ${a3}° or more. The others need a steeper tilt.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 7. Reaction rates (research summaries)                               */
/* ------------------------------------------------------------------ */

const RATE = gen("sb-rate", "research", (r) => {
  const k = r.pick([4, 5, 6, 8]); // mL of O₂ per 1% peroxide at 20°C with 0.50 g catalyst
  const cat = r.pick(["manganese dioxide", "powdered yeast", "iron(III) chloride"]);
  const concs = [1, 2, 3, 4];
  const temps = [10, 20, 30, 40];
  const tv = (i: number) => k * Math.pow(2, i); // k, 2k, 4k, 8k
  const masses = [0, 0.25, 0.5, 1];
  const cv = (m: number) => 2 + (2 * k - 2) * (m / 0.5);

  const passage: TrackPassage = {
    id: "sb-rate",
    title: "Passage · Research Summaries",
    intro: `Hydrogen peroxide (H₂O₂) breaks down into water and oxygen gas, and ${cat} speeds up the process without being used up. Students measured the rate of the reaction by collecting the oxygen given off in 60 seconds. The rate is greater when more oxygen is collected.`,
    paragraphs: [
      "Experiment 1: Different concentrations of H₂O₂ solution were mixed with 0.50 g of the catalyst at 20°C.",
      "Experiment 2: A 2% H₂O₂ solution was mixed with 0.50 g of the catalyst at different temperatures.",
      "Experiment 3: A 2% H₂O₂ solution at 20°C was mixed with different masses of the catalyst.",
    ],
    tables: [
      {
        caption: "Table 1 · Experiment 1",
        headers: ["Concentration of H₂O₂ (%)", "Oxygen collected (mL)"],
        rows: concs.map((c) => [String(c), String(k * c)]),
      },
      {
        caption: "Table 2 · Experiment 2",
        headers: ["Temperature (°C)", "Oxygen collected (mL)"],
        rows: temps.map((t, i) => [String(t), String(tv(i))]),
      },
      {
        caption: "Table 3 · Experiment 3",
        headers: ["Mass of catalyst (g)", "Oxygen collected (mL)"],
        rows: masses.map((m) => [dec(m, 2), String(cv(m))]),
      },
    ],
  };

  // Compare three kinds of change for the hardest question.
  const concChange = r.pick([
    { text: "raising the H₂O₂ concentration from 1% to 3% (Experiment 1)", gain: 2 * k },
    { text: "raising the H₂O₂ concentration from 1% to 4% (Experiment 1)", gain: 3 * k },
    { text: "raising the H₂O₂ concentration from 2% to 3% (Experiment 1)", gain: k },
  ]);
  const tempChange = r.pick([
    { text: "raising the temperature from 10°C to 20°C (Experiment 2)", gain: k },
    { text: "raising the temperature from 20°C to 30°C (Experiment 2)", gain: 2 * k },
    { text: "raising the temperature from 30°C to 40°C (Experiment 2)", gain: 4 * k },
  ]);
  const catChange = r.pick([
    { text: "adding 0.25 g of catalyst to the mixture with none (Experiment 3)", gain: cv(0.25) - cv(0) },
    { text: "adding 0.50 g of catalyst to the mixture with none (Experiment 3)", gain: cv(0.5) - cv(0) },
    { text: "raising the catalyst from 0.50 g to 1.00 g (Experiment 3)", gain: cv(1) - cv(0.5) },
  ]);
  const three3 = [concChange, tempChange, catChange];
  const gains = three3.map((c) => c.gain).sort((a, b) => b - a);
  need(gains[0]! - gains[1]! >= 1, "tie for greatest gain");
  const top = three3.find((c) => c.gain === gains[0])!;

  const ci = r.int(0, 3);
  const ml = (x: number) => `${num(x, 2)} mL`;
  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, how much oxygen was collected when the H₂O₂ concentration was ${concs[ci]}%?`,
      ml(k * concs[ci]!),
      three(ml(k * concs[ci]!), ...concs.map((c) => ml(k * c)), ...temps.map((_, i) => ml(tv(i)))),
      `Table 1 lists ${k * concs[ci]!} mL for a ${concs[ci]}% solution. The other volumes in the table belong to different concentrations.`,
    ),
    q(
      DATA,
      "In Experiment 2, as the temperature increased by 10°C each time, the volume of oxygen collected:",
      "increased by a larger amount each time.",
      ["increased by the same amount each time.", "increased by a smaller amount each time.", "stayed nearly the same."],
      `The volumes in Table 2 rise by ${k} mL, then ${2 * k} mL, then ${4 * k} mL, so each 10°C step adds more oxygen than the one before. The increases are not equal.`,
    ),
    q(
      INV,
      "In Experiment 3, which variable did the students manipulate on purpose?",
      "The mass of the catalyst",
      ["The temperature of the mixture", "The concentration of the H₂O₂", "The volume of oxygen collected"],
      "The students changed the catalyst mass from trial to trial while the temperature and concentration stayed fixed. The oxygen collected was the measured result rather than the manipulated variable.",
    ),
    q(
      DATA,
      "Based on Table 1, the volume of oxygen collected with a 2.5% H₂O₂ solution under the same conditions would most likely be closest to:",
      ml(2.5 * k),
      three(ml(2.5 * k), ml(2 * k), ml(3 * k), ml(4 * k)),
      `The volume is proportional to concentration, with ${k} mL for each percent, so 2.5% gives ${num(2.5 * k, 2)} mL. That falls between the values for 2% and 3%.`,
    ),
    q(
      DATA,
      "Assume the pattern in Table 2 continues. The volume of oxygen collected at 50°C would most likely be closest to:",
      ml(16 * k),
      three(ml(16 * k), ml(12 * k), ml(8 * k), ml(32 * k)),
      `The volume doubles with each 10°C rise (${k}, ${2 * k}, ${4 * k}, ${8 * k} mL), so the next value is ${16 * k} mL. Adding another equal step would underestimate the growth, and repeating the last value ignores the trend.`,
    ),
    q(
      EVAL,
      "Using Tables 1 and 2, the volume of oxygen collected from a 4% H₂O₂ solution with 0.50 g of catalyst at 30°C would most likely be closest to:",
      ml(8 * k),
      three(ml(8 * k), ml(4 * k), ml(16 * k), ml(12 * k)),
      `At 20°C a 4% solution gives ${4 * k} mL in Table 1. Table 2 shows that a 10°C rise doubles the volume, so at 30°C the volume is ${8 * k} mL. Ignoring the temperature gives only the 20°C value.`,
    ),
    q(
      EVAL,
      "Which of the following changes increased the volume of oxygen collected by the greatest amount?",
      top.text.replace(/^./, (c) => c.toUpperCase()),
      three(
        top.text.replace(/^./, (c) => c.toUpperCase()),
        ...three3.filter((c) => c !== top).map((c) => c.text.replace(/^./, (x) => x.toUpperCase())),
        "All three changes increased the volume by the same amount",
      ),
      `The gains read from the tables are ${three3.map((c) => c.gain).join(" mL, ")} mL for the three changes, and the largest is ${top.gain} mL. The three changes do not give equal increases.`,
    ),
  ];
  return { passage, questions };
});

/* ------------------------------------------------------------------ */
/* 8. Cooling (conflicting viewpoints)                                  */
/* ------------------------------------------------------------------ */

const COOLING = gen("sb-cooling", "viewpoints", (r) => {
  const T0 = r.pick([80, 85, 90, 95]);
  const Ta = r.int(18, 24);
  const k = r.pick([0.06, 0.08, 0.1]);
  const times = [0, 5, 10, 15, 20];
  const temp = (t: number, kk = k, ta = Ta) => Math.round(ta + (T0 - ta) * Math.exp(-kk * t));
  const col = times.map((t) => temp(t));
  const drops = [col[0]! - col[1]!, col[1]! - col[2]!, col[2]! - col[3]!, col[3]! - col[4]!];
  for (let i = 0; i < 3; i++) need(drops[i]! - drops[i + 1]! >= 2, "drops too similar");

  const areas = [120, 200, 320];
  const names = ["Cup X", "Cup Y", "Cup Z"];
  const at10 = areas.map((a) => temp(10, (k * a) / 200));
  need(at10[0]! - at10[1]! >= 2 && at10[1]! - at10[2]! >= 2, "cups too close");
  need(at10[1] === col[2], "middle cup matches Table 1");
  const coolest = names[2]!;

  const colder = temp(5, k, Ta - 10);
  const dCold = T0 - colder;
  need(dCold - drops[0]! >= 2, "colder room drop");

  const ri = r.pick([1, 2, 3]);
  const passage: TrackPassage = {
    id: "sb-cooling",
    title: "Passage · Conflicting Viewpoints",
    intro:
      "Two students disagree about why a cup of hot water cools down. Each cup holds 250 mL of water and sits uncovered on a table in a room with steady air temperature.",
    paragraphs: [
      "Student A: Heat leaves the water through its exposed surface. The cooling rate depends only on the surface area of the water and the cup, and it stays the same while the water cools. A larger exposed area makes the water cool faster, and the temperature falls by the same amount in every equal time interval.",
      "Student B: Heat leaves the water at a rate that depends on how much hotter the water is than the room. The shape of the cup does not matter. When the water is much hotter than the room it cools quickly, and as the difference shrinks the cooling slows.",
    ],
    tables: [
      {
        caption: `Table 1 · One cup (exposed area ${areas[1]} cm²), room temperature ${Ta}°C`,
        headers: ["Time (min)", "Water temperature (°C)"],
        rows: times.map((t, i) => [String(t), String(col[i])]),
      },
      {
        caption: `Table 2 · Three cups started at ${T0}°C, same room, after 10 min`,
        headers: ["Cup", "Exposed area (cm²)", "Water temperature (°C)"],
        rows: names.map((n, i) => [n, String(areas[i]), String(at10[i])]),
      },
    ],
  };

  const questions: Draft[] = [
    q(
      DATA,
      `According to Table 1, what was the temperature of the water ${times[ri]} minutes after cooling began?`,
      `${col[ri]}°C`,
      three(`${col[ri]}°C`, `${col[ri - 1]}°C`, `${col[ri + 1] ?? col[4]}°C`, `${col[0]}°C`),
      `Table 1 lists ${col[ri]}°C at ${times[ri]} minutes. The temperatures at earlier and later times are the neighboring entries, which are the common misreadings.`,
    ),
    q(
      DATA,
      "According to Table 1, by how many degrees did the water temperature fall during the first 5 minutes?",
      `${drops[0]}°C`,
      three(`${drops[0]}°C`, `${drops[1]}°C`, `${col[1]}°C`, `${col[0]! - col[2]!}°C`),
      `The temperature fell from ${col[0]}°C to ${col[1]}°C in the first 5 minutes, a drop of ${drops[0]}°C. The drop in the next interval was ${drops[1]}°C, which is smaller.`,
    ),
    q(
      EVAL,
      "According to Student A, the temperature drop from 15 minutes to 20 minutes should be:",
      "the same as the drop from 0 minutes to 5 minutes.",
      [
        "smaller than the drop from 0 minutes to 5 minutes.",
        "larger than the drop from 0 minutes to 5 minutes.",
        "zero, because the water has reached room temperature.",
      ],
      "Student A says the cooling rate stays the same as the water cools, so equal time intervals produce equal temperature drops. Student B, not Student A, expects the drops to shrink.",
    ),
    q(
      EVAL,
      "Do the data in Table 1 support Student A, Student B, both, or neither?",
      `They support Student B, since the drops of ${drops.join("°C, ")}°C get smaller.`,
      [
        `They support Student A, since the drops of ${drops.join("°C, ")}°C stay equal.`,
        "They support both students, since the water cooled in every interval.",
        "They support neither student, since the water never reached room temperature.",
      ],
      `The temperature drops fall in each later interval, as Student B expects, and they are not equal, which contradicts Student A. The water cooling at all does not separate the two views.`,
    ),
    q(
      DATA,
      "According to Table 2, which cup cooled the most in 10 minutes?",
      `${coolest} (exposed area ${areas[2]} cm²)`,
      [`${names[1]} (exposed area ${areas[1]} cm²)`, `${names[0]} (exposed area ${areas[0]} cm²)`, "All three cups cooled by the same amount"],
      `Cup Z had the lowest temperature, ${at10[2]}°C, after 10 minutes, so it lost the most heat. It also had the largest exposed area, ${areas[2]} cm². Cup X, with the smallest area, stayed warmest.`,
    ),
    q(
      EVAL,
      `The students repeat the first 5 minutes of the experiment in Table 1 in a room that is 10°C cooler. What would each student predict about the temperature drop in those 5 minutes, compared with the ${drops[0]}°C drop in Table 1?`,
      "Student A: the same drop; Student B: a larger drop",
      ["Student A: a larger drop; Student B: the same drop", "Student A: a larger drop; Student B: a larger drop", "Student A: the same drop; Student B: the same drop"],
      "Student A attributes the rate only to the exposed area, which has not changed, so the drop would stay the same. Student B ties the rate to the gap between water and room, which is now larger, so the drop would be greater.",
    ),
    q(
      EVAL,
      "Which statement about Table 2 is best supported?",
      "It weakens Student B, because the cups started at the same temperature in the same room but cooled by different amounts.",
      [
        "It weakens Student A, because the cup with the smallest area cooled the most.",
        "It supports Student B, because every cup ended at the same water temperature.",
        "It supports Student B, because the temperature difference was different for each cup.",
      ],
      `All three cups began at ${T0}°C in the same ${Ta}°C room, so Student B would expect equal cooling since cup shape does not matter. The cups ended at ${at10.join("°C, ")}°C, with the largest area cooling most, as Student A expects.`,
    ),
  ];
  return { passage, questions };
});

export const ACT_SCIENCE_B: ActScienceGenerator[] = [GAS, SOLUB, PH, CIRCUIT, PENDULUM, FRICTION, RATE, COOLING];
