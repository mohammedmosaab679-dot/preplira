import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

/**
 * AP Chemistry free response: six long questions (9-10 points) and eleven short questions
 * (4 points), all seeded so the numbers change from test to test. The long questions cover a
 * weak-acid titration, rate data, calorimetry with Hess's law, equilibrium with thermodynamics,
 * electrochemistry and a gas-collection experiment; the short ones cover atomic structure,
 * Lewis structures and shape, intermolecular forces, gases, stoichiometry, buffers, half-life,
 * Hess's law, solubility, spectrophotometry and spontaneity. Every data set is invented.
 */

const SUPS: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).split("").map((c) => SUPS[c] ?? c).join("");
function sci(x: number, d = 2): string {
  if (x === 0) return "0";
  let e = Math.floor(Math.log10(Math.abs(x)));
  let m = x / 10 ** e;
  let ms = m.toFixed(d);
  if (Math.abs(Number(ms)) >= 10) {
    e += 1;
    m /= 10;
    ms = m.toFixed(d);
  }
  const t = String(Number(ms)).replace("-", "−");
  return e === 0 ? t : `${t} × 10${sup(e)}`;
}
function sg(x: number, n = 3): string {
  if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -3 && e < n) return x.toFixed(Math.max(0, n - 1 - e)).replace("-", "−");
  return sci(x, n - 1);
}
function N(x: number, d = 2): string {
  const s = x.toFixed(d);
  if (Number(s) === 0) return s.replace("-", "");
  return s.replace("-", "−");
}
const signed = (x: number, d = 0) => (x > 0 ? `+${N(x, d)}` : N(x, d));
const R = 8.314;
const RL = 0.08206;
const F = 96485;

const SK_QUANT = "Mathematical routines";
const SK_MODEL = "Representing data and phenomena";
const SK_EXPLAIN = "Model analysis and argumentation";
const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({ label, prompt, guide, sample });

const lcm = (a: number, b: number): number => {
  for (let k = Math.max(a, b); ; k += Math.max(a, b)) if (k % a === 0 && k % b === 0) return k;
};

// ------------------------------------------------------------ long 1: weak-acid titration
const ACIDS: [string, number][] = [["acetic acid", 1.8e-5], ["formic acid", 1.8e-4], ["benzoic acid", 6.3e-5], ["propanoic acid", 1.3e-5], ["butanoic acid", 1.5e-5], ["lactic acid", 1.4e-4]];
const titration: ApFrqTemplate = {
  id: "chemf-weak-acid-titration",
  skill: SK_QUANT,
  make: (r) => {
    const [name, ka] = r.pick(ACIDS);
    const c = r.pick([0.100, 0.200]);
    const va = r.pick([20.0, 25.0, 40.0, 50.0]);
    const cb = r.pick([0.100, 0.200, 0.250]);
    const veq = (c * va) / cb;
    const x = Math.sqrt(ka * c);
    const pH0 = -Math.log10(x);
    const pka = -Math.log10(ka);
    const aMinus = (c * va) / (va + veq);
    const kb = 1e-14 / ka;
    const oh = Math.sqrt(kb * aMinus);
    const pHeq = 14 + Math.log10(oh);
    return {
      skill: SK_QUANT,
      title: `Titration of ${name} with sodium hydroxide`,
      intro: `A student titrates ${N(va, 1)} mL of ${sg(c, 3)} M ${name} (Ka = ${sci(ka, 1)} at 25 °C) with ${sg(cb, 3)} M NaOH(aq). Assume that volumes are additive and that the approximation x ≪ initial concentration is valid.`,
      parts: [
        part("(a)", `Calculate the pH of the ${name} solution before any NaOH is added.`, [
          `1 point: writes Ka = x²/(${sg(c, 3)} − x) ≈ x²/${sg(c, 3)}, with x = [H⁺].`,
          `1 point: x = ${sci(x, 2)} M and pH = ${N(pH0, 2)}.`,
        ], `Ka = [H⁺][A⁻]/[HA] ≈ x²/${sg(c, 3)}, so x = √((${sci(ka, 1)})(${sg(c, 3)})) = ${sci(x, 2)} M and pH = −log x = ${N(pH0, 2)}.`),
        part("(b)", "Calculate the volume of NaOH needed to reach the equivalence point.", [
          `1 point: sets moles of acid equal to moles of base, V = (${sg(c, 3)} M)(${N(va, 1)} mL)/(${sg(cb, 3)} M) = ${N(veq, 1)} mL.`,
        ], `At equivalence moles HA = moles OH⁻, so V = (${sg(c, 3)})(${N(va, 1)})/${sg(cb, 3)} = ${N(veq, 1)} mL of NaOH.`),
        part("(c)", `The pH is measured after ${N(veq / 2, 2)} mL of NaOH has been added. Predict this pH and justify your prediction.`, [
          `1 point: pH = pKa = ${N(pka, 2)}.`,
          "1 point: justifies that half of the acid has been converted to A⁻, so [HA] = [A⁻] and the log term in the Henderson–Hasselbalch equation is zero.",
        ], `Half the HA has been converted to A⁻, so [HA] = [A⁻] and pH = pKa + log(1) = pKa = −log(${sci(ka, 1)}) = ${N(pka, 2)}.`),
        part("(d)", "Calculate the pH at the equivalence point.", [
          `1 point: [A⁻] = (${sg(c, 3)})(${N(va, 1)})/(${N(va + veq, 1)}) = ${sg(aMinus, 3)} M after dilution.`,
          `1 point: Kb = Kw/Ka = ${sci(kb, 2)} and [OH⁻] = √(Kb[A⁻]) = ${sci(oh, 2)} M.`,
          `1 point: pOH = ${N(-Math.log10(oh), 2)} and pH = ${N(pHeq, 2)}.`,
        ], `The total volume is ${N(va + veq, 1)} mL, so [A⁻] = ${sg(aMinus, 3)} M. Kb = 1.0 × 10⁻¹⁴/${sci(ka, 1)} = ${sci(kb, 2)}, so [OH⁻] = √((${sci(kb, 2)})(${sg(aMinus, 3)})) = ${sci(oh, 2)} M, giving pOH = ${N(-Math.log10(oh), 2)} and pH = ${N(pHeq, 2)}.`),
        part("(e)", "Phenolphthalein (color change at about pH 8.2–10), bromothymol blue (about 6.0–7.6) and methyl red (about 4.4–6.2) are available. Select the best indicator and justify your choice.", [
          "1 point: selects phenolphthalein.",
          `1 point: justifies using the equivalence-point pH of ${N(pHeq, 2)}, which lies in its color-change range, so the endpoint matches the equivalence volume.`,
        ], `Phenolphthalein is best, because the equivalence-point pH of ${N(pHeq, 2)} falls within its 8.2–10 range, so the color change occurs at the equivalence volume. The other two indicators change color well before equivalence.`),
      ],
    };
  },
};

// ------------------------------------------------------------ long 2: rate data
const ORD: [number, number][] = [[1, 1], [2, 1], [1, 2], [2, 0], [0, 2], [1, 0], [0, 1], [2, 2]];
const kinetics: ApFrqTemplate = {
  id: "chemf-rate-data",
  skill: SK_QUANT,
  make: (r) => {
    const [m, n] = r.pick(ORD);
    const sp = r.pick<[string, string]>([["BrO₃⁻", "Br⁻"], ["NO", "H₂"], ["I⁻", "S₂O₈²⁻"], ["CH₃Br", "OH⁻"], ["ClO₂", "OH⁻"], ["NO₂", "CO"]]);
    const [A, B] = sp;
    const a = r.pick([0.10, 0.20, 0.15, 0.30]);
    const b = r.pick([0.10, 0.20, 0.25, 0.40]);
    const f = r.pick([2, 3]);
    const g = r.pick([2, 3]);
    const kMant = r.pick([1.2, 2.0, 3.5, 4.0, 5.0, 7.5]);
    const kExp = r.pick([-5, -4, -3, -2, -1, 0]);
    const k = kMant * 10 ** kExp;
    const rate = (x: number, y: number) => k * x ** m * y ** n;
    const o = m + n;
    const temp = r.pick([298, 313, 330, 350]);
    const exps: [number, number][] = [[a, b], [a * f, b], [a, b * g], [a * f, b * g]];
    const a2 = a * r.pick([0.5, 1.5, 2, 3]);
    const b2 = b * r.pick([0.5, 2, 3]);
    const unit = o === 0 ? "M/s" : o === 1 ? "s⁻¹" : o === 2 ? "M⁻¹ s⁻¹" : o === 3 ? "M⁻² s⁻¹" : "M⁻³ s⁻¹";
    const law = `rate = k${m ? `[${A}]${m > 1 ? sup(m) : ""}` : ""}${n ? `[${B}]${n > 1 ? sup(n) : ""}` : ""}`;
    const r1 = rate(exps[0]![0], exps[0]![1]);
    return {
      skill: SK_QUANT,
      title: `Kinetics of the reaction of ${A} with ${B}`,
      intro: `The initial rate of the reaction ${A} + ${B} → products was measured at ${temp} K for four mixtures. Experiment 1 used [${A}] = ${N(a, 2)} M and [${B}] = ${N(b, 2)} M and gave an initial rate of ${sci(r1, 3)} M/s.`,
      stimulus: {
        id: `chemf-rate-${A}-${B}-${m}${n}-${a}-${b}-${f}${g}-${kMant}${kExp}`,
        title: "Initial-rate data",
        table: {
          caption: `Initial rates at ${temp} K`,
          headers: ["Experiment", `[${A}] (M)`, `[${B}] (M)`, "Initial rate (M/s)"],
          rows: exps.map(([x, y], i) => [String(i + 1), N(x, 3), N(y, 3), sci(rate(x, y), 3)]),
        },
      },
      parts: [
        part("(a)", `Determine the order of the reaction with respect to ${A}. Justify your answer with the data.`, [
          `1 point: compares two experiments in which only [${A}] changes (experiments 1 and 2).`,
          `1 point: concludes the order is ${m}, since the rate changes by a factor of ${f ** m} when [${A}] changes by a factor of ${f}.`,
        ], `In experiments 1 and 2 only [${A}] changes, by a factor of ${f}, and the rate changes by a factor of ${f ** m}. Because ${f}^${m} = ${f ** m}, the reaction is order ${m} in ${A}.`),
        part("(b)", `Determine the order with respect to ${B} and write the rate law.`, [
          `1 point: compares experiments 1 and 3, where only [${B}] changes by a factor of ${g}, and finds the rate changes by ${g ** n}, so the order is ${n}.`,
          `1 point: writes ${law}.`,
        ], `Experiments 1 and 3 change only [${B}] by a factor of ${g} and the rate changes by a factor of ${g ** n}, so the order in ${B} is ${n}. The rate law is ${law}.`),
        part("(c)", "Calculate the value of the rate constant, including units.", [
          `1 point: substitutes experiment data into the rate law, k = rate/${m ? `[${A}]${m > 1 ? sup(m) : ""}` : ""}${n ? `[${B}]${n > 1 ? sup(n) : ""}` : ""} (for example experiment 1).`,
          `1 point: k = ${sci(k, 2)} and units of ${unit}.`,
        ], `Using experiment 1, k = ${sci(r1, 3)}/((${N(a, 2)})^${m}(${N(b, 2)})^${n}) = ${sci(k, 2)} ${unit}, where the units follow from an overall order of ${o}.`),
        part("(d)", `Predict the initial rate for a mixture in which [${A}] = ${N(a2, 3)} M and [${B}] = ${N(b2, 3)} M at ${temp} K.`, [
          `1 point: substitutes the new concentrations and k into the rate law, (${sci(k, 2)})(${N(a2, 3)})^${m}(${N(b2, 3)})^${n}.`,
          `1 point: obtains ${sci(rate(a2, b2), 3)} M/s.`,
        ], `Rate = (${sci(k, 2)})(${N(a2, 3)})^${m}(${N(b2, 3)})^${n} = ${sci(rate(a2, b2), 3)} M/s.`),
        part("(e)", "The experiment is repeated at a higher temperature. Explain, at the particle level, why the rate constant increases.", [
          "1 point: a larger fraction of molecules has kinetic energy at or above the activation energy.",
          "1 point: so a larger fraction of collisions is effective (more frequent collisions also contribute slightly), increasing k.",
        ], "At higher temperature the average kinetic energy rises and a larger fraction of molecules has energy equal to or greater than the activation energy. A greater fraction of collisions therefore leads to reaction, which increases k."),
      ],
    };
  },
};

// ------------------------------------------------------------ long 3: calorimetry and Hess
const CUP: [string, number, number][] = [["NaOH", 40.00, 1], ["CaCl₂", 110.98, 1], ["LiCl", 42.39, 1], ["NH₄NO₃", 80.04, -1], ["KNO₃", 101.1, -1], ["NH₄Cl", 53.49, -1]];
const HESS: { s1: string; s2: string; t: string; c1: number; c2: number }[] = [
  { s1: "N₂(g) + O₂(g) → 2 NO(g)", s2: "2 NO(g) + O₂(g) → 2 NO₂(g)", t: "N₂(g) + 2 O₂(g) → 2 NO₂(g)", c1: 1, c2: 1 },
  { s1: "2 C(s) + O₂(g) → 2 CO(g)", s2: "2 CO(g) + O₂(g) → 2 CO₂(g)", t: "2 C(s) + 2 O₂(g) → 2 CO₂(g)", c1: 1, c2: 1 },
  { s1: "2 H₂(g) + O₂(g) → 2 H₂O(g)", s2: "2 H₂O(g) → 2 H₂O(l)", t: "2 H₂(g) + O₂(g) → 2 H₂O(l)", c1: 1, c2: 1 },
  { s1: "2 SO₂(g) + O₂(g) → 2 SO₃(g)", s2: "SO₃(g) + H₂O(l) → H₂SO₄(l)", t: "2 SO₂(g) + O₂(g) + 2 H₂O(l) → 2 H₂SO₄(l)", c1: 1, c2: 2 },
];
const calorimetry: ApFrqTemplate = {
  id: "chemf-calorimetry-hess",
  skill: SK_QUANT,
  make: (r) => {
    const [salt, M, exo] = r.pick(CUP);
    const m = r.pick([2.00, 4.00, 5.00, 8.00, 10.0]);
    const vol = r.pick([50.0, 75.0, 100.0, 150.0]);
    const dT = r.pick([3.2, 4.4, 5.5, 6.8, 8.0, 9.1]) * exo;
    const sol = vol + m;
    const q = sol * 4.18 * dT;
    const n = m / M;
    const dH = -q / n / 1000;
    const h = r.pick(HESS);
    const d1 = r.pick([-566, -180, -220, 181, 66, -483, -198, -135]);
    const d2 = r.pick([-114, -196, -88, 44, -571, -130, -76, -58]);
    const dT2 = h.c1 * d1 + h.c2 * d2;
    const Tf = 22.0 + dT;
    return {
      skill: SK_QUANT,
      title: `Calorimetry of dissolving ${salt}`,
      intro: `A student places ${N(vol, 1)} g of water at 22.0 °C in an insulated coffee-cup calorimeter, adds ${N(m, 2)} g of ${salt} (molar mass ${M} g/mol), stirs until it dissolves, and records a final temperature of ${N(Tf, 1)} °C. Assume the specific heat of the solution is 4.18 J/(g·°C) and that the heat capacity of the cup is negligible.`,
      parts: [
        part("(a)", "Calculate the thermal energy, in joules, absorbed by the solution.", [
          `1 point: uses a solution mass of ${N(sol, 1)} g and ΔT = ${N(dT, 1)} °C in q = mcΔT.`,
          `1 point: q = ${N(q, 0)} J (positive when the solution warms, negative when it cools).`,
        ], `q = (${N(sol, 1)} g)(4.18 J/(g·°C))(${N(dT, 1)} °C) = ${N(q, 0)} J for the solution.`),
        part("(b)", `Calculate ΔH, in kJ/mol, for dissolving ${salt}.`, [
          `1 point: moles of salt = ${N(m, 2)}/${M} = ${sg(n, 3)} mol, and the energy change of the dissolving process is opposite in sign to q.`,
          `1 point: ΔH = ${N(dH, 1)} kJ/mol, with the correct sign and units.`,
        ], `Moles = ${N(m, 2)}/${M} = ${sg(n, 3)} mol. The dissolving process gains the energy lost by the solution, so ΔH = −(${N(q, 0)} J)/(${sg(n, 3)} mol) = ${N(dH, 1)} kJ/mol.`),
        part("(c)", `The dissolving of ${salt} is ${dH < 0 ? "exothermic" : "endothermic"}. Explain, in terms of bonds and attractions, why the temperature of the solution ${dH < 0 ? "rises" : "falls"}.`, [
          "1 point: relates the energy needed to separate the ions in the lattice and the energy released when the ions are hydrated by water.",
          `1 point: states that ${dH < 0 ? "hydration releases more energy than the lattice separation absorbs" : "the lattice separation absorbs more energy than hydration releases"}, so energy ${dH < 0 ? "is released to" : "is taken from"} the solution.`,
        ], `Dissolving requires energy to overcome the ionic attractions in the solid and releases energy when ion–dipole attractions form with water. Here ${dH < 0 ? "hydration releases more than separation costs, so energy flows into the solution and it warms" : "separation costs more than hydration releases, so energy flows from the solution and it cools"}.`),
        part("(d)", `Use the following data to calculate ΔH for the target reaction ${h.t}. Reaction 1: ${h.s1}, ΔH₁ = ${N(d1, 0)} kJ. Reaction 2: ${h.s2}, ΔH₂ = ${N(d2, 0)} kJ.`, [
          `1 point: combines the reactions correctly (Reaction 1 once and Reaction 2 ${h.c2 === 1 ? "once" : "twice"}).`,
          `1 point: ΔH = ${N(dT2, 0)} kJ.`,
        ], `The target is Reaction 1 plus ${h.c2 === 1 ? "Reaction 2" : "two times Reaction 2"}, so ΔH = (${N(d1, 0)}) + ${h.c2}(${N(d2, 0)}) = ${N(dT2, 0)} kJ.`),
        part("(e)", "The cup actually loses a little thermal energy to the room during the experiment. Explain how this affects the calculated magnitude of ΔH for dissolving.", [
          "1 point: the measured temperature change is smaller in magnitude than it should be.",
          "1 point: so the calculated q and the magnitude of ΔH are too small.",
        ], "Heat exchanged with the room partly cancels the temperature change, so the observed |ΔT| is too small. The calculated q and the magnitude of ΔH therefore come out smaller than the true values."),
      ],
    };
  },
};

// ------------------------------------------------------------ long 4: equilibrium and thermodynamics
const equilibrium: ApFrqTemplate = {
  id: "chemf-equilibrium-thermo",
  skill: SK_QUANT,
  make: (r) => {
    const [x, a] = r.pick<[number, number]>([[0.10, 0.50], [0.20, 0.60], [0.20, 1.00], [0.10, 0.30], [0.30, 1.50], [0.10, 0.60], [0.40, 2.00]]);
    const K = (4 * x * x) / (a - x);
    if (Math.abs(K * 1000 - Math.round(K * 1000)) > 1e-9) throw new Error("not clean");
    const T = r.pick([298, 325, 350, 373, 400]);
    const dH = r.pick([57, 55, 58, 61]);
    const dG = -R * T * Math.log(K) / 1000;
    const nO2 = 2 * x;
    return {
      skill: SK_QUANT,
      title: "Dissociation of dinitrogen tetroxide",
      intro: `Dinitrogen tetroxide dissociates according to N₂O₄(g) ⇌ 2 NO₂(g), for which ΔH° = +${dH} kJ/mol. A rigid vessel at ${T} K is filled with N₂O₄ at an initial concentration of ${N(a, 2)} M and no NO₂. At equilibrium the value of Kc is ${sg(K, 3)}.`,
      parts: [
        part("(a)", "Write the equilibrium-constant expression for Kc.", ["1 point: Kc = [NO₂]²/[N₂O₄]."], "Kc = [NO₂]²/[N₂O₄], with the NO₂ concentration squared because of its coefficient of 2."),
        part("(b)", "Calculate the equilibrium concentration of NO₂.", [
          `1 point: sets up an ICE table with changes of −x for N₂O₄ and +2x for NO₂, giving ${sg(K, 3)} = (2x)²/(${N(a, 2)} − x).`,
          `1 point: solves to get x = ${N(x, 2)} M and [NO₂] = ${N(nO2, 2)} M.`,
        ], `With the changes −x and +2x, ${sg(K, 3)} = (2x)²/(${N(a, 2)} − x). Solving gives x = ${N(x, 2)} M, so [NO₂] = 2x = ${N(nO2, 2)} M and [N₂O₄] = ${N(a - x, 2)} M.`),
        part("(c)", `Calculate ΔG° at ${T} K for the reaction, in kJ/mol.`, [
          `1 point: uses ΔG° = −RT ln K with R = 8.314 J/(mol·K) and T = ${T} K.`,
          `1 point: ΔG° = ${N(dG, 1)} kJ/mol.`,
        ], `ΔG° = −(8.314)(${T}) ln(${sg(K, 3)}) = ${N(dG * 1000, 0)} J/mol = ${N(dG, 1)} kJ/mol.`),
        part("(d)", "Is ΔS° for the dissociation positive or negative? Justify your answer.", [
          "1 point: positive, because one mole of gas becomes two moles of gas, increasing the number of microstates and the disorder.",
        ], "ΔS° is positive because one mole of gas produces two moles of gas, so the products have more dispersed energy and more positional disorder."),
        part("(e)", "The temperature of the equilibrium mixture is increased. Predict what happens to Kc and justify using the sign of ΔH°.", [
          "1 point: Kc increases.",
          "1 point: the dissociation is endothermic, so heat acts as a reactant and the equilibrium shifts toward NO₂, increasing K.",
        ], "Kc increases. The forward reaction is endothermic, so raising the temperature favors the products, and the equilibrium constant, which depends only on temperature, becomes larger."),
        part("(f)", "At constant temperature the volume of the vessel is reduced. Predict the direction of the shift and justify it.", [
          "1 point: right after compression Q is greater than K, so the reaction proceeds in the reverse direction.",
          "1 point: the equilibrium shifts toward N₂O₄, because that direction has fewer moles of gas and relieves the pressure increase.",
        ], "The system shifts toward N₂O₄, the side with fewer gas particles, because compression raises the pressure and the shift partly offsets it; K itself is unchanged."),
      ],
    };
  },
};

// ------------------------------------------------------------ long 5: electrochemistry
const CELLS: { rx: string; name: string; E: number; n: number; M: number }[] = [
  { rx: "Zn²⁺ + 2 e⁻ → Zn", name: "Zn", E: -0.76, n: 2, M: 65.38 },
  { rx: "Cu²⁺ + 2 e⁻ → Cu", name: "Cu", E: 0.34, n: 2, M: 63.55 },
  { rx: "Ag⁺ + e⁻ → Ag", name: "Ag", E: 0.80, n: 1, M: 107.9 },
  { rx: "Ni²⁺ + 2 e⁻ → Ni", name: "Ni", E: -0.25, n: 2, M: 58.69 },
  { rx: "Mg²⁺ + 2 e⁻ → Mg", name: "Mg", E: -2.37, n: 2, M: 24.31 },
  { rx: "Al³⁺ + 3 e⁻ → Al", name: "Al", E: -1.66, n: 3, M: 26.98 },
  { rx: "Pb²⁺ + 2 e⁻ → Pb", name: "Pb", E: -0.13, n: 2, M: 207.2 },
  { rx: "Sn²⁺ + 2 e⁻ → Sn", name: "Sn", E: -0.14, n: 2, M: 118.7 },
];
const electro: ApFrqTemplate = {
  id: "chemf-electrochemistry",
  skill: SK_QUANT,
  make: (r) => {
    const i = r.int(0, CELLS.length - 1);
    let j = r.int(0, CELLS.length - 1);
    if (j === i) j = (j + 1) % CELLS.length;
    const [hi, lo] = CELLS[i]!.E > CELLS[j]!.E ? [CELLS[i]!, CELLS[j]!] : [CELLS[j]!, CELLS[i]!];
    const E = hi.E - lo.E;
    const n = lcm(hi.n, lo.n);
    const dG = (-n * F * E) / 1000;
    const k = r.pick([-3, -2, 1, 2, 3]);
    const En = E - (0.0592 / n) * k;
    const I = r.pick([1.50, 2.00, 2.50, 4.00]);
    const mass = r.pick([0.500, 1.00, 1.50, 2.00, 3.00]);
    const t = (mass / hi.M) * hi.n * F / I;
    return {
      skill: SK_QUANT,
      title: `A ${hi.name}–${lo.name} galvanic cell and its electrolysis`,
      intro: `A galvanic cell is built from a ${lo.name} electrode in 1.00 M ${lo.name} ions and a ${hi.name} electrode in 1.00 M ${hi.name} ions at 25 °C, with a salt bridge. The standard reduction potentials are ${hi.rx}, E° = ${N(hi.E, 2)} V, and ${lo.rx}, E° = ${N(lo.E, 2)} V.`,
      parts: [
        part("(a)", "Identify the anode and the cathode, and state the direction of electron flow in the external wire.", [
          `1 point: the ${hi.name} electrode is the cathode (reduction) and the ${lo.name} electrode is the anode (oxidation).`,
          `1 point: electrons flow from the ${lo.name} electrode to the ${hi.name} electrode.`,
        ], `The half-reaction with the more positive potential is reduced, so ${hi.name} is the cathode and ${lo.name} is the anode. Electrons leave the ${lo.name} electrode and travel through the wire to the ${hi.name} electrode.`),
        part("(b)", "Calculate E°cell.", [`1 point: E°cell = ${N(hi.E, 2)} − (${N(lo.E, 2)}) = ${N(E, 2)} V.`], `E°cell = E°cathode − E°anode = ${N(hi.E, 2)} − (${N(lo.E, 2)}) = ${N(E, 2)} V.`),
        part("(c)", "Calculate ΔG° for the overall cell reaction, in kJ per mole of reaction as balanced with the smallest whole-number electron transfer.", [
          `1 point: determines that n = ${n} electrons are transferred.`,
          `1 point: ΔG° = −nFE° = −(${n})(96,485)(${N(E, 2)}) = ${N(dG, 0)} kJ.`,
        ], `The balanced reaction transfers ${n} electrons, so ΔG° = −(${n})(96,485 C/mol)(${N(E, 2)} V) = ${N(dG * 1000, 0)} J = ${N(dG, 0)} kJ.`),
        part("(d)", `The cell operates with a reaction quotient Q = 10${sup(k)}. Calculate Ecell using E = E° − (0.0592/n) log Q.`, [
          `1 point: substitutes log Q = ${k} and n = ${n}.`,
          `1 point: Ecell = ${N(En, 3)} V.`,
        ], `E = ${N(E, 2)} − (0.0592/${n})(${k}) = ${N(En, 3)} V.`),
        part("(e)", `A solution containing ${hi.name} ions is electrolyzed using a current of ${N(I, 2)} A. How long, in seconds, is needed to deposit ${N(mass, 3)} g of ${hi.name}? (Molar mass ${hi.M} g/mol)`, [
          `1 point: moles of electrons = (${N(mass, 3)}/${hi.M})(${hi.n}) = ${sg((mass / hi.M) * hi.n, 3)} mol, so the charge is ${sg((mass / hi.M) * hi.n * F, 3)} C.`,
          `1 point: t = Q/I = ${sg(t, 3)} s.`,
        ], `The ${N(mass, 3)} g is ${sg(mass / hi.M, 3)} mol of ${hi.name}, which needs ${sg((mass / hi.M) * hi.n, 3)} mol of electrons or ${sg((mass / hi.M) * hi.n * F, 3)} C. Then t = ${sg((mass / hi.M) * hi.n * F, 3)}/${N(I, 2)} = ${sg(t, 3)} s.`),
        part("(f)", "Describe the purpose of the salt bridge in the galvanic cell.", [
          "1 point: ions move through the salt bridge to each half-cell, maintaining charge neutrality so the cell can continue to operate.",
        ], "The salt bridge lets ions flow between the half-cells so that charge does not build up as electrons move through the wire; without it, the current would stop almost immediately."),
      ],
    };
  },
};

// ------------------------------------------------------------ long 6: gas collection
const PVAP: Record<number, number> = { 20: 17.5, 22: 19.8, 25: 23.8, 28: 28.3, 30: 31.8 };
const gasCollection: ApFrqTemplate = {
  id: "chemf-gas-collection",
  skill: SK_QUANT,
  make: (r) => {
    const tc = r.pick([20, 22, 25, 28, 30]);
    const P = r.pick([740, 745, 750, 755, 760, 765]);
    const V = r.pick([120, 150, 180, 210, 240, 260]);
    const pv = PVAP[tc]!;
    const pH2 = (P - pv) / 760;
    const T = tc + 273.15;
    const n = (pH2 * (V / 1000)) / (RL * T);
    const mZn = n * 65.38;
    const mass = Number((mZn / r.pick([0.72, 0.80, 0.85, 0.90, 0.95])).toFixed(2));
    const frac = (mZn / mass) * 100;
    return {
      skill: SK_QUANT,
      title: "Collecting hydrogen over water",
      intro: `A student reacts a ${N(mass, 2)} g sample of impure zinc with excess hydrochloric acid, Zn(s) + 2 HCl(aq) → ZnCl₂(aq) + H₂(g), and collects the gas over water at ${tc} °C. The collected gas has a volume of ${V} mL, and the barometric pressure is ${P} torr. The vapor pressure of water at ${tc} °C is ${pv} torr. Assume the impurities do not produce gas.`,
      parts: [
        part("(a)", "Calculate the partial pressure of H₂(g) in the collection vessel, in atm.", [
          `1 point: subtracts the vapor pressure, ${P} − ${pv} = ${N(P - pv, 1)} torr.`,
          `1 point: converts to atm, ${N(P - pv, 1)}/760 = ${N(pH2, 4)} atm.`,
        ], `The gas is a mixture of H₂ and water vapor, so P(H₂) = ${P} − ${pv} = ${N(P - pv, 1)} torr, or ${N(P - pv, 1)}/760 = ${N(pH2, 4)} atm.`),
        part("(b)", "Calculate the number of moles of H₂ collected.", [
          `1 point: uses n = PV/RT with V = ${N(V / 1000, 3)} L and T = ${N(T, 2)} K.`,
          `1 point: n = ${sci(n, 3)} mol.`,
        ], `n = PV/RT = (${N(pH2, 4)})(${N(V / 1000, 3)})/((0.08206)(${N(T, 2)})) = ${sci(n, 3)} mol H₂.`),
        part("(c)", "Calculate the percent zinc by mass in the sample.", [
          `1 point: the mole ratio is 1:1, so mol Zn = ${sci(n, 3)} and the mass of Zn = ${sg(mZn, 3)} g.`,
          `1 point: percent Zn = ${sg(mZn, 3)}/${N(mass, 2)} × 100 = ${N(frac, 1)}%.`,
        ], `Each mole of Zn gives one mole of H₂, so m(Zn) = (${sci(n, 3)})(65.38) = ${sg(mZn, 3)} g. The sample is (${sg(mZn, 3)}/${N(mass, 2)})(100) = ${N(frac, 1)}% zinc.`),
        part("(d)", "Another student forgets to subtract the water vapor pressure. Explain how this error affects the calculated percent zinc.", [
          "1 point: the calculated pressure of H₂ is too high, so the calculated moles of H₂ are too high.",
          "1 point: so the calculated mass and percent of zinc are too high.",
        ], "Using the total pressure overstates the pressure of hydrogen, so the calculated moles of H₂ are too large. Since moles of zinc equal moles of H₂, the calculated percent zinc comes out too high."),
        part("(e)", "Using the kinetic molecular theory, explain why the gas exerts pressure on the walls of the vessel.", [
          "1 point: gas particles are in constant random motion and collide with the walls, each collision exerting a force; the sum of the forces per unit area is the pressure.",
          "1 point: if the gas is warmed at constant volume, faster particles strike the walls harder and more often, so the pressure rises.",
        ], "The gas particles move randomly and constantly collide with the walls. Each collision transfers momentum, and the net force of many collisions per unit area is the pressure."),
      ],
    };
  },
};

// ------------------------------------------------------------ short questions
type Ie = { el: string; group: string; ie: [number, number, number]; next: string };
const IES: Ie[] = [
  { el: "sodium", group: "1", ie: [496, 4560, 6910], next: "potassium" },
  { el: "magnesium", group: "2", ie: [738, 1450, 7730], next: "calcium" },
  { el: "aluminum", group: "13", ie: [578, 1820, 2750], next: "gallium" },
  { el: "calcium", group: "2", ie: [590, 1145, 4910], next: "strontium" },
  { el: "potassium", group: "1", ie: [419, 3050, 4420], next: "rubidium" },
  { el: "beryllium", group: "2", ie: [900, 1757, 14850], next: "magnesium" },
  { el: "lithium", group: "1", ie: [520, 7298, 11815], next: "sodium" },
  { el: "boron", group: "13", ie: [801, 2427, 3660], next: "aluminum" },
];
const shortIonization: ApFrqTemplate = {
  id: "chemf-ionization-energy",
  skill: SK_EXPLAIN,
  make: (r) => {
    const x0 = r.pick(IES);
    const d = () => r.int(-9, 9);
    const x = { ...x0, ie: [x0.ie[0] + d(), x0.ie[1] + 4 * d(), x0.ie[2] + 6 * d()] as [number, number, number] };
    const jump = x.group === "1" ? 1 : x.group === "2" ? 2 : 3;
    const label = ["", "first", "second", "third"];
    return {
      skill: SK_EXPLAIN,
      title: `Successive ionization energies of an element from period ${r.pick(["2", "3", "4"])}`,
      intro: `The first three ionization energies of an unknown main-group element X are ${x.ie[0]}, ${x.ie[1]} and ${x.ie[2]} kJ/mol.`,
      parts: [
        part("(a)", "Identify the group of the periodic table to which X belongs. Justify your answer using the ionization energies.", [
          `1 point: X is in group ${x.group} (${jump} valence electron${jump > 1 ? "s" : ""}).`,
          `1 point: justifies using the large increase after the ${label[jump]} ionization energy, which marks removal of an inner-shell electron.`.replace(/after the (first|second|third)/, jump === 3 ? "after the third" : `after the ${label[jump]}`),
        ], `X belongs to group ${x.group}. The ionization energy jumps sharply after the ${label[jump]} value, so ${jump} electron${jump > 1 ? "s are" : " is"} easy to remove (valence) and the next comes from a full inner shell that is held much more strongly.`.replace("so 3 electrons are easy to remove", "so three electrons are easy to remove")),
        part("(b)", `Predict whether ${x.next}, directly below the same group, has a first ionization energy higher or lower than X (when X is in the same group), and explain.`, [
          "1 point: lower.",
          "1 point: its valence electron is in a higher shell, farther from the nucleus and better shielded, so it is held less strongly.",
        ], `The first ionization energy of ${x.next} is lower than that of ${x.el}. Its outermost electron is in a higher energy level, farther from the nucleus and more shielded, so less energy is needed to remove it.`),
      ],
    };
  },
};

const SHAPE_MOLS: { f: string; lp: number; domains: number; shape: string; angle: string; polar: boolean }[] = [
  { f: "NH₃", lp: 1, domains: 4, shape: "trigonal pyramidal", angle: "about 107°", polar: true },
  { f: "H₂O", lp: 2, domains: 4, shape: "bent", angle: "about 104.5°", polar: true },
  { f: "CH₄", lp: 0, domains: 4, shape: "tetrahedral", angle: "109.5°", polar: false },
  { f: "BF₃", lp: 0, domains: 3, shape: "trigonal planar", angle: "120°", polar: false },
  { f: "SO₂", lp: 1, domains: 3, shape: "bent", angle: "slightly less than 120°", polar: true },
  { f: "CO₂", lp: 0, domains: 2, shape: "linear", angle: "180°", polar: false },
  { f: "XeF₄", lp: 2, domains: 6, shape: "square planar", angle: "90°", polar: false },
  { f: "SF₆", lp: 0, domains: 6, shape: "octahedral", angle: "90°", polar: false },
  { f: "PCl₅", lp: 0, domains: 5, shape: "trigonal bipyramidal", angle: "90° and 120°", polar: false },
  { f: "ClF₃", lp: 2, domains: 5, shape: "T-shaped", angle: "slightly less than 90°", polar: true },
  { f: "XeF₂", lp: 3, domains: 5, shape: "linear", angle: "180°", polar: false },
  { f: "BrF₅", lp: 1, domains: 6, shape: "square pyramidal", angle: "slightly less than 90°", polar: true },
];
const shortLewis: ApFrqTemplate = {
  id: "chemf-lewis-vsepr",
  skill: SK_MODEL,
  make: (r) => {
    const [a, b] = r.shuffle(SHAPE_MOLS).slice(0, 2) as [(typeof SHAPE_MOLS)[number], (typeof SHAPE_MOLS)[number]];
    return {
      skill: SK_MODEL,
      title: `Lewis structures and shapes of ${a.f} and ${b.f}`,
      intro: `A student studies the molecules ${a.f} and ${b.f}.`,
      parts: [
        part("(a)", `Draw (or describe) a Lewis structure for ${a.f} and state the number of lone pairs on its central atom.`, [
          `1 point: a Lewis structure with the correct total number of valence electrons and the central atom bonded to the surrounding atoms.`,
          `1 point: states that the central atom has ${a.lp} lone pair${a.lp === 1 ? "" : "s"}.`,
        ], `Counting all valence electrons and placing the central atom in the middle gives a structure in which the central atom has ${a.lp} lone pair${a.lp === 1 ? "" : "s"} and ${a.domains} electron domains in total.`),
        part("(b)", `Predict the molecular geometry of ${a.f} and of ${b.f}, using VSEPR theory.`, [
          `1 point: ${a.f} is ${a.shape}.`,
          `1 point: ${b.f} is ${b.shape}.`,
        ], `${a.f} has ${a.domains} domains with ${a.lp} lone pair${a.lp === 1 ? "" : "s"}, so it is ${a.shape}. ${b.f} has ${b.domains} domains with ${b.lp} lone pair${b.lp === 1 ? "" : "s"}, so it is ${b.shape}.`),
      ],
    };
  },
};

const IMF_SUBS: { f: string; name: string; bp: number; imf: string }[] = [
  { f: "CH₄", name: "methane", bp: -162, imf: "London dispersion forces only" },
  { f: "C₂H₆", name: "ethane", bp: -89, imf: "London dispersion forces only" },
  { f: "C₄H₁₀", name: "butane", bp: -1, imf: "London dispersion forces only" },
  { f: "CH₃OCH₃", name: "dimethyl ether", bp: -24, imf: "dipole–dipole attractions and dispersion forces" },
  { f: "CH₃CH₂OH", name: "ethanol", bp: 78, imf: "hydrogen bonding" },
  { f: "CH₃OH", name: "methanol", bp: 65, imf: "hydrogen bonding" },
  { f: "NH₃", name: "ammonia", bp: -33, imf: "hydrogen bonding" },
  { f: "HCl", name: "hydrogen chloride", bp: -85, imf: "dipole–dipole attractions and dispersion forces" },
  { f: "Ar", name: "argon", bp: -186, imf: "London dispersion forces only" },
  { f: "Kr", name: "krypton", bp: -153, imf: "London dispersion forces only" },
  { f: "H₂S", name: "hydrogen sulfide", bp: -60, imf: "dipole–dipole attractions and dispersion forces" },
  { f: "H₂O", name: "water", bp: 100, imf: "hydrogen bonding" },
];
const shortImf: ApFrqTemplate = {
  id: "chemf-imf-boiling",
  skill: SK_EXPLAIN,
  make: (r) => {
    const [p, q] = r.shuffle(IMF_SUBS).slice(0, 2) as [(typeof IMF_SUBS)[number], (typeof IMF_SUBS)[number]];
    if (p.bp === q.bp) throw new Error("same");
    const hi = p.bp > q.bp ? p : q;
    const lo = hi === p ? q : p;
    return {
      skill: SK_EXPLAIN,
      title: `Boiling points of ${p.name} and ${q.name}`,
      intro: `The normal boiling point of ${p.name} (${p.f}) is ${p.bp} °C, and that of ${q.name} (${q.f}) is ${q.bp} °C.`,
      parts: [
        part("(a)", `Identify the strongest type of intermolecular force acting in liquid ${p.name} and in liquid ${q.name}.`, [
          `1 point: ${p.name}: ${p.imf}.`,
          `1 point: ${q.name}: ${q.imf}.`,
        ], `In ${p.name} the strongest attractions are ${p.imf}; in ${q.name} they are ${q.imf}.`),
        part("(b)", "Explain why one substance has the higher boiling point.", [
          `1 point: identifies ${hi.name} as having the higher boiling point.`,
          `1 point: links the higher boiling point to stronger or more extensive intermolecular attractions (${hi.imf}), which require more energy to overcome than those in ${lo.name} (${lo.imf}).`,
        ], `${hi.name[0]!.toUpperCase()}${hi.name.slice(1)} boils higher because its molecules attract one another more strongly (${hi.imf}) than the molecules of ${lo.name} (${lo.imf}), so more energy is needed to separate them into the gas.`),
      ],
    };
  },
};

const shortGas: ApFrqTemplate = {
  id: "chemf-gas-mixture",
  skill: SK_QUANT,
  make: (r) => {
    const g = r.shuffle(["He", "Ne", "Ar", "N₂", "O₂", "CO₂"]).slice(0, 2) as [string, string];
    const n1 = r.pick([0.20, 0.30, 0.40, 0.50, 0.60, 0.80]);
    const n2 = r.pick([0.10, 0.20, 0.30, 0.40, 0.50, 0.70]);
    const V = r.pick([5.00, 8.00, 10.0, 12.5, 15.0, 20.0]);
    const tc = r.pick([0, 25, 50, 77, 127]);
    const T = tc + 273.15;
    const P = ((n1 + n2) * RL * T) / V;
    const p1 = (n1 / (n1 + n2)) * P;
    return {
      skill: SK_QUANT,
      title: `A mixture of ${g[0]} and ${g[1]}`,
      intro: `A rigid ${N(V, 1)} L container at ${tc} °C holds ${N(n1, 2)} mol of ${g[0]} and ${N(n2, 2)} mol of ${g[1]}. Assume ideal behavior and use R = 0.08206 L·atm/(mol·K).`,
      parts: [
        part("(a)", "Calculate the total pressure in the container.", [
          `1 point: uses PV = nRT with n = ${N(n1 + n2, 2)} mol and T = ${N(T, 2)} K.`,
          `1 point: P = ${N(P, 2)} atm.`,
        ], `P = nRT/V = (${N(n1 + n2, 2)})(0.08206)(${N(T, 2)})/${N(V, 1)} = ${N(P, 2)} atm.`),
        part("(b)", `Calculate the partial pressure of ${g[0]}.`, [`1 point: P(${g[0]}) = (${N(n1, 2)}/${N(n1 + n2, 2)})(${N(P, 2)}) = ${N(p1, 2)} atm.`], `The mole fraction of ${g[0]} is ${N(n1 / (n1 + n2), 3)}, so its partial pressure is ${N(p1, 2)} atm.`),
        part("(c)", "The container is heated at constant volume. Explain, using the kinetic molecular theory, why the pressure increases.", [
          "1 point: the average kinetic energy and speed of the particles increase, so they hit the walls more often and with greater force.",
        ], "A higher temperature raises the average kinetic energy, so the particles move faster and strike the walls more frequently and with more force, which increases the pressure."),
      ],
    };
  },
};

const LIM: { eq: string; a: [string, number, number]; b: [string, number, number]; p: [string, number, number] }[] = [
  { eq: "2 Al + 3 Cl₂ → 2 AlCl₃", a: ["Al", 2, 26.98], b: ["Cl₂", 3, 70.90], p: ["AlCl₃", 2, 133.3] },
  { eq: "N₂ + 3 H₂ → 2 NH₃", a: ["N₂", 1, 28.02], b: ["H₂", 3, 2.016], p: ["NH₃", 2, 17.03] },
  { eq: "4 Fe + 3 O₂ → 2 Fe₂O₃", a: ["Fe", 4, 55.85], b: ["O₂", 3, 32.00], p: ["Fe₂O₃", 2, 159.7] },
  { eq: "2 Na + Cl₂ → 2 NaCl", a: ["Na", 2, 22.99], b: ["Cl₂", 1, 70.90], p: ["NaCl", 2, 58.44] },
  { eq: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", a: ["CH₄", 1, 16.04], b: ["O₂", 2, 32.00], p: ["CO₂", 1, 44.01] },
];
const shortStoich: ApFrqTemplate = {
  id: "chemf-limiting-yield",
  skill: SK_QUANT,
  make: (r) => {
    const x = r.pick(LIM);
    const ma = r.pick([4.00, 5.00, 8.00, 10.0, 15.0, 20.0]);
    const mb = r.pick([3.00, 6.00, 10.0, 12.0, 20.0, 30.0]);
    const na = ma / x.a[2];
    const nb = mb / x.b[2];
    const ra = na / x.a[1];
    const rb = nb / x.b[1];
    if (Math.abs(ra - rb) / Math.min(ra, rb) < 0.15) throw new Error("close");
    const lim = ra < rb ? x.a : x.b;
    const theo = Math.min(ra, rb) * x.p[1] * x.p[2];
    const actual = Number((theo * r.pick([0.62, 0.70, 0.78, 0.85, 0.91])).toPrecision(3));
    return {
      skill: SK_QUANT,
      title: `Limiting reactant in ${x.eq}`,
      intro: `A chemist allows ${N(ma, 2)} g of ${x.a[0]} (M = ${x.a[2]} g/mol) to react with ${N(mb, 2)} g of ${x.b[0]} (M = ${x.b[2]} g/mol) according to ${x.eq}. The product ${x.p[0]} has a molar mass of ${x.p[2]} g/mol, and ${sg(actual, 3)} g of it is collected.`,
      parts: [
        part("(a)", "Calculate the number of moles of each reactant.", [`1 point: ${sg(na, 3)} mol ${x.a[0]} and ${sg(nb, 3)} mol ${x.b[0]}.`], `Moles ${x.a[0]} = ${N(ma, 2)}/${x.a[2]} = ${sg(na, 3)} mol and moles ${x.b[0]} = ${N(mb, 2)}/${x.b[2]} = ${sg(nb, 3)} mol.`),
        part("(b)", "Identify the limiting reactant and justify your answer.", [`1 point: ${lim[0]} is limiting, because the mole-to-coefficient ratios are ${sg(ra, 3)} for ${x.a[0]} and ${sg(rb, 3)} for ${x.b[0]} and the smaller one runs out first.`], `${lim[0]} is the limiting reactant: dividing moles by coefficients gives ${sg(ra, 3)} for ${x.a[0]} and ${sg(rb, 3)} for ${x.b[0]}, and the smaller value is used up first.`),
        part("(c)", "Calculate the theoretical yield of the product, in grams.", [`1 point: ${sg(Math.min(ra, rb) * x.p[1], 3)} mol ${x.p[0]}, or ${sg(theo, 3)} g.`], `The limiting amount gives ${sg(Math.min(ra, rb), 3)} × ${x.p[1]} = ${sg(Math.min(ra, rb) * x.p[1], 3)} mol of ${x.p[0]}, which is ${sg(theo, 3)} g.`),
        part("(d)", "Calculate the percent yield.", [`1 point: (${sg(actual, 3)}/${sg(theo, 3)}) × 100 = ${N((actual / theo) * 100, 1)}%.`], `Percent yield = ${sg(actual, 3)}/${sg(theo, 3)} × 100 = ${N((actual / theo) * 100, 1)}%.`),
      ],
    };
  },
};

const BUF: [string, string, string, number][] = [["acetic acid", "acetate", "sodium acetate", 4.74], ["formic acid", "formate", "sodium formate", 3.74], ["benzoic acid", "benzoate", "sodium benzoate", 4.20], ["hypochlorous acid", "hypochlorite", "sodium hypochlorite", 7.46]];
const shortBuffer: ApFrqTemplate = {
  id: "chemf-buffer",
  skill: SK_QUANT,
  make: (r) => {
    const [acid, base, salt, pka] = r.pick(BUF);
    const na = r.pick([0.20, 0.30, 0.40, 0.50]);
    const nb = r.pick([0.10, 0.20, 0.40, 0.50, 0.60]);
    const add = r.pick([0.020, 0.040, 0.050]);
    if (nb + 0 <= add) throw new Error("small");
    const pH = pka + Math.log10(nb / na);
    const pH2 = pka + Math.log10((nb - add) / (na + add));
    return {
      skill: SK_QUANT,
      title: `A ${acid}/${base} buffer`,
      intro: `A buffer is prepared by dissolving ${N(na, 2)} mol of ${acid} and ${N(nb, 2)} mol of ${salt} in water to make 1.00 L of solution. The pKa of ${acid} is ${N(pka, 2)}.`,
      parts: [
        part("(a)", "Calculate the pH of the buffer.", [
          "1 point: uses pH = pKa + log([A⁻]/[HA]).",
          `1 point: pH = ${N(pka, 2)} + log(${N(nb, 2)}/${N(na, 2)}) = ${N(pH, 2)}.`,
        ], `pH = pKa + log([base]/[acid]) = ${N(pka, 2)} + log(${N(nb, 2)}/${N(na, 2)}) = ${N(pH, 2)}.`),
        part("(b)", `Then ${N(add, 3)} mol of HCl is added with no volume change. Calculate the new pH.`, [
          `1 point: HCl converts ${N(add, 3)} mol of ${base} to ${acid}, giving ${N(nb - add, 3)} mol base and ${N(na + add, 3)} mol acid.`,
          `1 point: new pH = ${N(pH2, 2)}.`,
        ], `The strong acid reacts with ${base}, leaving ${N(nb - add, 3)} mol of base and ${N(na + add, 3)} mol of acid, so pH = ${N(pka, 2)} + log(${N(nb - add, 3)}/${N(na + add, 3)}) = ${N(pH2, 2)}.`),
      ],
    };
  },
};

const shortHalfLife: ApFrqTemplate = {
  id: "chemf-first-order",
  skill: SK_QUANT,
  make: (r) => {
    const t = r.pick([12, 15, 20, 30, 40, 50, 75, 100]);
    const unit = r.pick(["min", "s", "h"]);
    const n = r.int(2, 5);
    const c0 = r.pick([0.80, 1.20, 1.60, 2.40, 0.640]);
    const k = Math.log(2) / t;
    const tt = t * n;
    const sp = r.pick(["N₂O₅", "an organic peroxide", "SO₂Cl₂", "a drug in the bloodstream", "azomethane"]);
    return {
      skill: SK_QUANT,
      title: `First-order decay of ${sp}`,
      intro: `The decomposition of ${sp} is first order, with a half-life of ${t} ${unit} at a certain temperature. The initial concentration is ${sg(c0, 3)} M.`,
      parts: [
        part("(a)", "Calculate the rate constant.", [`1 point: k = 0.693/${t} ${unit} = ${sci(k, 2)} ${unit}⁻¹.`], `For a first-order reaction k = 0.693/t½ = 0.693/${t} ${unit} = ${sci(k, 2)} ${unit}⁻¹.`),
        part("(b)", `Calculate the concentration remaining after ${tt} ${unit}.`, [`1 point: ${n} half-lives have passed, so the concentration is ${sg(c0, 3)}/${2 ** n} = ${sg(c0 / 2 ** n, 3)} M.`], `${tt} ${unit} is ${n} half-lives, so the concentration is halved ${n} times: ${sg(c0, 3)}/${2 ** n} = ${sg(c0 / 2 ** n, 3)} M.`),
        part("(c)", "State which plot of the kinetic data gives a straight line for a first-order reaction and what the slope represents.", [
          "1 point: ln[A] versus time gives a straight line.",
          "1 point: the slope equals −k.",
        ], "A plot of ln[A] against time is linear for a first-order reaction, and its slope is −k, the negative of the rate constant."),
      ],
    };
  },
};

const shortHess: ApFrqTemplate = {
  id: "chemf-hess-short",
  skill: SK_QUANT,
  make: (r) => {
    const h = r.pick(HESS);
    const d1 = r.pick([-566, -180, -220, 181, 66, -483, -198, -135, 90, -91]);
    const d2 = r.pick([-114, -196, -88, 44, -571, -130, -76, -58, 25, -42]);
    const dT = h.c1 * d1 + h.c2 * d2;
    const mol = r.pick([0.50, 2.0, 3.0, 0.25, 1.5]);
    return {
      skill: SK_QUANT,
      title: "Using Hess's law",
      intro: `Reaction 1: ${h.s1}, ΔH₁ = ${N(d1, 0)} kJ. Reaction 2: ${h.s2}, ΔH₂ = ${N(d2, 0)} kJ. The target reaction is ${h.t}.`,
      parts: [
        part("(a)", "Calculate ΔH for the target reaction.", [
          `1 point: adds Reaction 1 and ${h.c2 === 1 ? "Reaction 2" : "twice Reaction 2"}, so ΔH = ${h.c1}(${N(d1, 0)}) + ${h.c2}(${N(d2, 0)}).`,
          `1 point: ΔH = ${N(dT, 0)} kJ.`,
        ], `The target equals Reaction 1 plus ${h.c2 === 1 ? "Reaction 2" : "two times Reaction 2"}, so ΔH = (${N(d1, 0)}) + ${h.c2}(${N(d2, 0)}) = ${N(dT, 0)} kJ.`),
        part("(b)", `Is the target reaction exothermic or endothermic? How much energy is transferred when ${N(mol, 2)} mol of reaction occurs as written?`, [
          `1 point: ${dT < 0 ? "exothermic" : "endothermic"}, because ΔH is ${dT < 0 ? "negative" : "positive"}.`,
          `1 point: ${sg(Math.abs(dT * mol), 3)} kJ ${dT < 0 ? "released" : "absorbed"}.`,
        ], `With ΔH = ${N(dT, 0)} kJ the reaction is ${dT < 0 ? "exothermic" : "endothermic"}, and ${N(mol, 2)} mol of reaction ${dT < 0 ? "releases" : "absorbs"} (${N(mol, 2)})(${N(Math.abs(dT), 0)}) = ${sg(Math.abs(dT * mol), 3)} kJ.`),
      ],
    };
  },
};

const KSPS: [string, number, number, number, string, string][] = [
  ["AgCl", 1.8e-10, 1, 1, "Ag⁺", "Cl⁻"], ["BaSO₄", 1.1e-10, 1, 1, "Ba²⁺", "SO₄²⁻"], ["PbI₂", 7.1e-9, 1, 2, "Pb²⁺", "I⁻"], ["CaF₂", 3.9e-11, 1, 2, "Ca²⁺", "F⁻"],
];
const shortKsp: ApFrqTemplate = {
  id: "chemf-ksp",
  skill: SK_QUANT,
  make: (r) => {
    const [salt, ksp, , nan, cat, an] = r.pick(KSPS);
    const s = Math.cbrt(ksp / 4);
    const sOne = Math.sqrt(ksp);
    const sol = nan === 2 ? s : sOne;
    const c1 = r.pick([1e-5, 2e-5, 5e-5, 1e-4, 2e-4, 5e-4, 1e-3, 4e-3]);
    const c2 = r.pick([1e-5, 2e-5, 5e-5, 1e-4, 2e-4, 5e-4, 1e-3, 4e-3]);
    const Q = (c1 / 2) * (c2 / 2) ** nan;
    return {
      skill: SK_QUANT,
      title: `Solubility of ${salt}`,
      intro: `At 25 °C the solubility product constant of ${salt} is ${sci(ksp, 2)}.`,
      parts: [
        part("(a)", `Write the Ksp expression for ${salt} and calculate its molar solubility in pure water.`, [
          `1 point: Ksp = [${cat}]${nan === 2 ? `[${an}]²` : `[${an}]`}.`,
          `1 point: solubility = ${sci(sol, 2)} M.`,
        ], `Ksp = [${cat}]${nan === 2 ? `[${an}]²` : `[${an}]`}. ${nan === 2 ? `With [${cat}] = s and [${an}] = 2s, Ksp = 4s³, so s = (${sci(ksp, 2)}/4)^(1/3) = ${sci(sol, 2)} M.` : `With both ions at s, Ksp = s², so s = √(${sci(ksp, 2)}) = ${sci(sol, 2)} M.`}`),
        part("(b)", `Equal volumes of ${sci(c1, 1)} M ${cat} solution and ${sci(c2, 1)} M ${an} solution are mixed. Determine, by calculation, whether a precipitate of ${salt} forms.`, [
          `1 point: halves each concentration on mixing and calculates Q = ${sci(Q, 2)}.`,
          `1 point: compares Q with Ksp and concludes that a precipitate ${Q > ksp ? "forms" : "does not form"}.`,
        ], `After mixing, [${cat}] = ${sci(c1 / 2, 2)} M and [${an}] = ${sci(c2 / 2, 2)} M, so Q = ${sci(Q, 2)}. Since Q is ${Q > ksp ? "greater" : "less"} than Ksp = ${sci(ksp, 2)}, a precipitate ${Q > ksp ? "forms" : "does not form"}.`),
      ],
    };
  },
};

const shortBeer: ApFrqTemplate = {
  id: "chemf-spectrophotometry",
  skill: SK_QUANT,
  make: (r) => {
    const eps = r.pick([1.2e4, 2.5e3, 4.0e3, 8.0e3, 1.5e4, 2.0e4, 6.0e2]);
    const b = r.pick([1.00, 2.00]);
    const A = r.pick([0.150, 0.240, 0.300, 0.360, 0.450, 0.600]);
    const dil = r.pick([2, 5, 10, 20]);
    const c = A / (eps * b);
    const dye = r.pick(["a copper(II) complex", "a permanganate solution", "a dye", "a chromium complex"]);
    return {
      skill: SK_QUANT,
      title: `Spectrophotometric analysis of ${dye}`,
      intro: `A student measures the absorbance of a ${dye} diluted by a factor of ${dil} from a stock solution. The molar absorptivity is ${sci(eps, 1)} L/(mol·cm), the cell length is ${N(b, 2)} cm, and the diluted sample has an absorbance of ${N(A, 3)}.`,
      parts: [
        part("(a)", "Calculate the concentration of the diluted solution.", [
          "1 point: uses A = εbc.",
          `1 point: c = ${sci(c, 2)} M.`,
        ], `c = A/(εb) = ${N(A, 3)}/((${sci(eps, 1)})(${N(b, 2)})) = ${sci(c, 2)} M.`),
        part("(b)", "Calculate the concentration of the original stock solution.", [`1 point: multiplies by the dilution factor, ${sci(c, 2)} × ${dil} = ${sci(c * dil, 2)} M.`], `The stock is ${dil} times as concentrated as the diluted sample, so [stock] = ${sci(c, 2)} × ${dil} = ${sci(c * dil, 2)} M.`),
        part("(c)", "A trace of undissolved solid makes the sample cloudy. Explain how this affects the measured absorbance and the calculated concentration.", [
          "1 point: the solid scatters light, so the measured absorbance is too high and the calculated concentration is too high.",
        ], "Suspended particles scatter some of the light, so less light reaches the detector and the instrument reports an absorbance that is too high; the calculated concentration is therefore too high."),
      ],
    };
  },
};

const shortSpontaneity: ApFrqTemplate = {
  id: "chemf-spontaneity",
  skill: SK_QUANT,
  make: (r) => {
    const dH = r.pick([-120, -92, -58, 35, 57, 90, 150, 180]);
    const dS = r.pick([-200, -150, -100, 30, 85, 120, 175, 250]);
    const T = r.pick([298, 350, 400, 500, 600]);
    const dG = dH - (T * dS) / 1000;
    const swit = (dH * 1000) / dS;
    const rxn = r.pick(["a decomposition reaction", "the dissolving of a salt", "a metal-oxide reduction", "a gas-phase synthesis", "an ionic precipitation"]);
    const behavior = dH < 0 && dS > 0 ? "spontaneous at all temperatures" : dH > 0 && dS < 0 ? "nonspontaneous at all temperatures" : dH < 0 ? `spontaneous only below ${N(swit, 0)} K` : `spontaneous only above ${N(swit, 0)} K`;
    return {
      skill: SK_QUANT,
      title: `Spontaneity of ${rxn}`,
      intro: `For ${rxn}, ΔH° = ${signed(dH)} kJ/mol and ΔS° = ${signed(dS)} J/(mol·K). Assume both values are independent of temperature.`,
      parts: [
        part("(a)", `Calculate ΔG° at ${T} K and state whether the reaction is spontaneous at that temperature.`, [
          `1 point: ΔG° = ${dH} − (${T})(${dS}/1000) = ${N(dG, 1)} kJ/mol, converting ΔS° to kJ.`,
          `1 point: ${dG < 0 ? "spontaneous" : "nonspontaneous"}, because ΔG° is ${dG < 0 ? "negative" : "positive"}.`,
        ], `ΔG° = ΔH° − TΔS° = ${dH} − (${T})(${dS}/1000) = ${N(dG, 1)} kJ/mol, so the reaction is ${dG < 0 ? "spontaneous" : "nonspontaneous"} at ${T} K.`),
        part("(b)", "Describe how the spontaneity of the reaction depends on temperature, and give any temperature at which it changes.", [
          `1 point: the reaction is ${behavior}${dH * dS > 0 ? `, with the switch at T = ΔH°/ΔS° = ${N(swit, 0)} K` : ""}.`,
          "1 point: justifies by the signs of ΔH° and ΔS° in ΔG° = ΔH° − TΔS°.",
        ], `With ΔH° ${dH < 0 ? "negative" : "positive"} and ΔS° ${dS < 0 ? "negative" : "positive"}, ΔG° = ΔH° − TΔS° makes the reaction ${behavior}${dH * dS > 0 ? `, since ΔG° = 0 at T = ΔH°/ΔS° = ${N(swit, 0)} K` : ""}.`),
      ],
    };
  },
};

const shortIsotopes: ApFrqTemplate = {
  id: "chemf-isotopes",
  skill: SK_QUANT,
  make: (r) => {
    const [el, m1, m2, z] = r.pick<[string, number, number, number]>([["boron", 10, 11, 5], ["chlorine", 35, 37, 17], ["copper", 63, 65, 29], ["bromine", 79, 81, 35], ["gallium", 69, 71, 31], ["silver", 107, 109, 47], ["lithium", 6, 7, 3], ["rubidium", 85, 87, 37]]);
    const a = r.pick([20, 25, 30, 35, 40, 60, 65, 70, 75, 80]);
    const avg = (m1 * a + m2 * (100 - a)) / 100;
    return {
      skill: SK_QUANT,
      title: `Isotopes of ${el}`,
      intro: `A mass spectrum of a sample of ${el} (atomic number ${z}) shows two peaks: mass number ${m1} with ${a}% abundance and mass number ${m2} with ${100 - a}% abundance.`,
      parts: [
        part("(a)", "Calculate the average atomic mass of the element.", [`1 point: (${m1})(${a / 100}) + (${m2})(${(100 - a) / 100}) = ${N(avg, 2)}.`], `Average mass = (${m1})(${a / 100}) + (${m2})(${(100 - a) / 100}) = ${N(avg, 2)} amu.`),
        part("(b)", "State the number of protons, neutrons and electrons in a neutral atom of each isotope.", [
          `1 point: the ${m1} isotope has ${z} protons, ${m1 - z} neutrons and ${z} electrons.`,
          `1 point: the ${m2} isotope has ${z} protons, ${m2 - z} neutrons and ${z} electrons.`,
        ], `Both isotopes have ${z} protons and ${z} electrons. The ${m1} isotope has ${m1 - z} neutrons and the ${m2} isotope has ${m2 - z} neutrons.`),
        part("(c)", "Explain why the average atomic mass is not a whole number.", ["1 point: it is a weighted average of the masses of isotopes in their natural abundances."], "The average atomic mass weights each isotope's mass by its natural abundance, so it lies between the isotope masses rather than at a whole number."),
      ],
    };
  },
};

export const CHEMISTRY_FRQ: Partial<ApBank> = {
  frq: [],
  frqTemplates: [
    titration, kinetics, calorimetry, equilibrium, electro, gasCollection,
    shortIonization, shortLewis, shortImf, shortGas, shortStoich, shortBuffer, shortHalfLife, shortHess, shortKsp, shortBeer, shortSpontaneity, shortIsotopes,
  ],
};
void (null as unknown as ApRandom);
