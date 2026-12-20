import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Chemistry Section I: 60 multiple-choice questions across the nine CED units. Seeded
 * templates carry the calculations (numbers from the seed, real constants); written items carry
 * data-table sets and conceptual reasoning. Every data set and experiment is invented.
 */

// ---------- helpers ----------

const SUPS: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};
const sup = (n: number) => String(n).split("").map((c) => SUPS[c] ?? c).join("");
const SUBS = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number) => String(n).split("").map((c) => SUBS[Number(c)] ?? c).join("");

/** Scientific notation text, trimmed to the digits needed (at most d decimals). */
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
  const trimmed = String(Number(ms)).replace("-", "−");
  return e === 0 ? trimmed : `${trimmed} × 10${sup(e)}`;
}

/** n significant figures, plain for ordinary sizes, scientific otherwise. */
function sg(x: number, n = 3): string {
  if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -3 && e < n) return x.toFixed(Math.max(0, n - 1 - e)).replace("-", "−");
  return sci(x, n - 1);
}

/** Fixed decimals with a true minus and no negative zero. */
function N(x: number, d = 2): string {
  const s = x.toFixed(d);
  if (Number(s) === 0) return s.replace("-", "");
  return s.replace("-", "−");
}

const signed = (x: number, d = 0) => (x > 0 ? `+${N(x, d)}` : N(x, d));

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
  if (all.some((c) => /NaN|Infinity|undefined/.test(c))) throw new Error("bad number");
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

const same = (a: number, b: number, tol = 1e-6) => {
  if (Math.abs(a - b) > tol * Math.max(1, Math.abs(a), Math.abs(b))) throw new Error("check mismatch");
};

const R = 8.314; // J/(mol·K)
const RL = 0.08206; // L·atm/(mol·K)
const F = 96485;
const NA = 6.022e23;
const H = 6.626e-34;
const C = 3.0e8;

const U1 = "Atomic structure and properties";
const U2 = "Molecular and ionic compounds";
const U3 = "Intermolecular forces and properties";
const U4 = "Chemical reactions";
const U5 = "Kinetics";
const U6 = "Thermochemistry";
const U7 = "Equilibrium";
const U8 = "Acids and bases";
const U9 = "Applications of thermodynamics";

const passageOf = (
  id: string,
  title: string,
  paragraphs: string[],
  table?: { caption: string; headers: string[]; rows: string[][] },
): TrackPassage => ({ id, title, paragraphs, ...(table ? { table } : {}) });

// ---------- Unit 1: atomic structure ----------

const photonEnergy = tpl("chem-photon-energy", U1, (r) => {
  const lam = r.pick([121, 156, 189, 220, 254, 289, 330, 365, 410, 450, 486, 520, 589, 633, 656, 700]);
  const E = (H * C) / (lam * 1e-9);
  same(E, (H * (C / (lam * 1e-9))));
  const ion = r.pick(["a hydrogen atom emits", "a mercury lamp produces", "a laser emits", "a sodium vapor lamp gives off", "a sample absorbs"]);
  return made(
    `${ion[0]!.toUpperCase()}${ion.slice(1)} light of wavelength ${lam} nm. What is the energy of one photon of this light? (h = 6.626 × 10⁻³⁴ J·s, c = 3.00 × 10⁸ m/s)`,
    `${sci(E, 2)} J`,
    [`${sci(E * 1e-9, 2)} J`, `${sci(E * 1e3, 2)} J`, `${sci(E / 1e3, 2)} J`],
    `Photon energy is E = hc/λ, with the wavelength converted to meters (${lam} nm = ${lam} × 10⁻⁹ m), which gives ${sci(E, 2)} J. Leaving the wavelength in nanometers, or converting with the wrong power of ten, shifts the answer by factors of 10³ or 10⁹.`,
  );
});

const ISOTOPES: [string, number, number][] = [
  ["boron", 10, 11], ["lithium", 6, 7], ["chlorine", 35, 37], ["copper", 63, 65], ["bromine", 79, 81],
  ["gallium", 69, 71], ["rubidium", 85, 87], ["silver", 107, 109], ["antimony", 121, 123], ["europium", 151, 153],
  ["iridium", 191, 193], ["thallium", 203, 205],
];
const averageMass = tpl("chem-average-atomic-mass", U1, (r) => {
  const [name, m1, m2] = r.pick(ISOTOPES);
  const a = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 75, 80, 85, 90]);
  const avg = (m1 * a + m2 * (100 - a)) / 100;
  const rev = (m1 * (100 - a) + m2 * a) / 100;
  same(avg, m2 - (m2 - m1) * (a / 100));
  return made(
    `A sample of ${name} contains two isotopes. The lighter isotope has mass number ${m1} and an abundance of ${a}%; the heavier has mass number ${m2}. Which value is closest to the average atomic mass reported by mass spectrometry?`,
    N(avg, 2),
    [N((m1 + m2) / 2, 2), N(rev, 2), N(avg + (m2 - m1) / 2, 2)],
    `The average atomic mass weights each isotope by its abundance: (${m1})(${a / 100}) + (${m2})(${(100 - a) / 100}) = ${N(avg, 2)}. A simple mean ignores the abundances, and swapping the weights favors the wrong isotope.`,
  );
});

const MOLAR: [string, string, number][] = [
  ["aluminum", "Al", 26.98], ["iron", "Fe", 55.85], ["copper", "Cu", 63.55], ["zinc", "Zn", 65.38],
  ["magnesium", "Mg", 24.31], ["silver", "Ag", 107.9], ["calcium", "Ca", 40.08], ["sulfur", "S", 32.06],
  ["sodium", "Na", 22.99], ["lead", "Pb", 207.2],
];
const atomsInSample = tpl("chem-atoms-in-sample", U1, (r) => {
  const [name, , M] = r.pick(MOLAR);
  const m = r.pick([2.5, 5.0, 8.0, 10.0, 12.5, 20.0, 25.0, 40.0, 0.50, 1.50]);
  const atoms = (m / M) * NA;
  same(atoms, m * (NA / M));
  return made(
    `How many atoms are in a ${m.toFixed(m < 1 || m % 1 ? 2 : 1)} g sample of ${name}? (Molar mass = ${M} g/mol; Avogadro's number = 6.022 × 10²³)`,
    sci(atoms, 2),
    [sci((M / m) * NA, 2), sci(m * M * NA, 2), sci(m / M / NA, 2)],
    `Convert grams to moles by dividing by ${M} g/mol, then multiply by Avogadro's number: (${m}/${M})(6.022 × 10²³) = ${sci(atoms, 2)} atoms. Multiplying by the molar mass, or inverting the ratio, gives values with the wrong size.`,
  );
});

const EMP_ELEMENTS: [string, number][] = [["Fe", 55.85], ["Al", 26.98], ["Cu", 63.55], ["Mg", 24.31], ["Zn", 65.38], ["Ca", 40.08], ["Na", 22.99], ["Pb", 207.2]];
const EMP_PARTNER: [string, number][] = [["O", 16.0], ["S", 32.06], ["Cl", 35.45], ["N", 14.01]];
const empiricalFormula = tpl("chem-empirical-formula", U4, (r) => {
  const [x, mx] = r.pick(EMP_ELEMENTS);
  const [y, my] = r.pick(EMP_PARTNER);
  const a = r.pick([1, 2, 3, 4]);
  const b = r.pick([1, 2, 3, 4, 5]);
  if (a === b || (a % 2 === 0 && b % 2 === 0)) throw new Error("not lowest");
  const gx = a * mx;
  const gy = b * my;
  const total = gx + gy;
  const px = (gx / total) * 100;
  const py = 100 - px;
  const fx = (n: number, m2: number) => `${x}${n > 1 ? sub(n) : ""}${y}${m2 > 1 ? sub(m2) : ""}`;
  same(px / mx / (py / my), a / b, 1e-9);
  return made(
    `Analysis of a binary compound shows ${N(px, 1)}% ${x} and ${N(py, 1)}% ${y} by mass. Using molar masses of ${mx} g/mol for ${x} and ${my} g/mol for ${y}, what is the empirical formula?`,
    fx(a, b),
    [fx(b, a), `${x}${y}`, fx(2 * a, 2 * b)],
    `In a 100 g sample the moles are ${N(px / mx, 3)} for ${x} and ${N(py / my, 3)} for ${y}, a ratio of ${a}:${b}, so the empirical formula is ${fx(a, b)}. Reversing the subscripts, assuming a 1:1 ratio, or doubling the lowest ratio each misreads the mole ratio.`,
  );
});

// ---------- Unit 2: bonding and structure ----------

type Mol = { f: string; shape: string; electron: string; hyb: string; polar: boolean; domains: number; lp: number };
const MOLS: Mol[] = [
  { f: "CH₄", shape: "tetrahedral", electron: "tetrahedral", hyb: "sp³", polar: false, domains: 4, lp: 0 },
  { f: "NH₃", shape: "trigonal pyramidal", electron: "tetrahedral", hyb: "sp³", polar: true, domains: 4, lp: 1 },
  { f: "H₂O", shape: "bent", electron: "tetrahedral", hyb: "sp³", polar: true, domains: 4, lp: 2 },
  { f: "CO₂", shape: "linear", electron: "linear", hyb: "sp", polar: false, domains: 2, lp: 0 },
  { f: "BF₃", shape: "trigonal planar", electron: "trigonal planar", hyb: "sp²", polar: false, domains: 3, lp: 0 },
  { f: "SO₂", shape: "bent", electron: "trigonal planar", hyb: "sp²", polar: true, domains: 3, lp: 1 },
  { f: "XeF₂", shape: "linear", electron: "trigonal bipyramidal", hyb: "sp³d", polar: false, domains: 5, lp: 3 },
  { f: "SF₄", shape: "seesaw", electron: "trigonal bipyramidal", hyb: "sp³d", polar: true, domains: 5, lp: 1 },
  { f: "ClF₃", shape: "T-shaped", electron: "trigonal bipyramidal", hyb: "sp³d", polar: true, domains: 5, lp: 2 },
  { f: "PCl₅", shape: "trigonal bipyramidal", electron: "trigonal bipyramidal", hyb: "sp³d", polar: false, domains: 5, lp: 0 },
  { f: "SF₆", shape: "octahedral", electron: "octahedral", hyb: "sp³d²", polar: false, domains: 6, lp: 0 },
  { f: "XeF₄", shape: "square planar", electron: "octahedral", hyb: "sp³d²", polar: false, domains: 6, lp: 2 },
  { f: "BrF₅", shape: "square pyramidal", electron: "octahedral", hyb: "sp³d²", polar: true, domains: 6, lp: 1 },
  { f: "CCl₄", shape: "tetrahedral", electron: "tetrahedral", hyb: "sp³", polar: false, domains: 4, lp: 0 },
  { f: "CH₃Cl", shape: "tetrahedral", electron: "tetrahedral", hyb: "sp³", polar: true, domains: 4, lp: 0 },
  { f: "SO₃", shape: "trigonal planar", electron: "trigonal planar", hyb: "sp²", polar: false, domains: 3, lp: 0 },
  { f: "ClO₃⁻", shape: "trigonal pyramidal", electron: "tetrahedral", hyb: "sp³", polar: true, domains: 4, lp: 1 },
  { f: "ICl₄⁻", shape: "square planar", electron: "octahedral", hyb: "sp³d²", polar: false, domains: 6, lp: 2 },
  { f: "NO₃⁻", shape: "trigonal planar", electron: "trigonal planar", hyb: "sp²", polar: false, domains: 3, lp: 0 },
  { f: "I₃⁻", shape: "linear", electron: "trigonal bipyramidal", hyb: "sp³d", polar: false, domains: 5, lp: 3 },
];
const SHAPES = ["linear", "bent", "trigonal planar", "trigonal pyramidal", "tetrahedral", "seesaw", "T-shaped", "square planar", "square pyramidal", "trigonal bipyramidal", "octahedral"];
const HYBS = ["sp", "sp²", "sp³", "sp³d", "sp³d²"];

const molShape = tpl("chem-vsepr-shape", U2, (r) => {
  const m = r.pick(MOLS);
  const pool = r.shuffle(SHAPES.filter((s) => s !== m.shape && s !== m.electron));
  const wrong: [string, string, string] = m.electron !== m.shape ? [m.electron, pool[0]!, pool[1]!] : [pool[0]!, pool[1]!, pool[2]!];
  const lead = r.pick(["What is the molecular geometry of", "Which term describes the shape of", "Using VSEPR theory, what is the shape of"]);
  return made(
    `${lead} ${m.f}?`,
    m.shape,
    wrong,
    `${m.f} has ${m.domains} electron domains around the central atom, ${m.lp} of them lone pairs, so the domains are arranged ${m.electron} and the atoms form a ${m.shape} shape. Naming the electron-domain arrangement instead of the atom arrangement is the usual error when lone pairs are present.`,
  );
});

const molHybrid = tpl("chem-hybridization", U2, (r) => {
  const m = r.pick(MOLS);
  const wrong = r.shuffle(HYBS.filter((h) => h !== m.hyb)).slice(0, 3) as [string, string, string];
  return made(
    `Which hybridization is expected for the central atom in ${m.f}?`,
    m.hyb,
    wrong,
    `The central atom of ${m.f} has ${m.domains} electron domains (bonding pairs plus ${m.lp} lone pairs), which requires ${m.hyb} hybrid orbitals. Counting only bonded atoms and ignoring lone pairs gives a lower, incorrect hybridization.`,
  );
});

const molPolar = tpl("chem-polarity", U2, (r) => {
  const m = r.pick(MOLS.filter((x) => !x.f.includes("⁻")));
  const polarKey = "The molecule is polar because its bond dipoles do not cancel in its asymmetric shape.";
  const nonKey = "The molecule is nonpolar because its bond dipoles cancel in its symmetric shape.";
  const w1 = "The molecule is polar because it contains polar covalent bonds, regardless of its shape.";
  const w2 = "The molecule is nonpolar because all of its bonds are nonpolar covalent bonds.";
  const key = m.polar ? polarKey : nonKey;
  const wrong: [string, string, string] = m.polar ? [nonKey, w1, w2] : [polarKey, w1, w2];
  return made(
    `Which statement best describes the polarity of ${m.f}, which has a ${m.shape} molecular geometry?`,
    key,
    wrong,
    m.polar
      ? `${m.f} has a ${m.shape} geometry in which the polar bond dipoles do not cancel, giving a net dipole moment. Bond polarity alone does not decide molecular polarity; the geometry must be considered.`
      : `${m.f} has a ${m.shape} geometry in which the individual bond dipoles cancel, so it has no net dipole moment even though its bonds may be polar. Bond polarity alone does not decide molecular polarity.`,
  );
});

const formalCharge = tpl("chem-formal-charge", U2, (r) => {
  const [el, v] = r.pick<[string, number]>([["nitrogen", 5], ["oxygen", 6], ["sulfur", 6], ["chlorine", 7], ["phosphorus", 5], ["carbon", 4], ["boron", 3], ["iodine", 7]]);
  const b = r.int(1, 4);
  const lp = 4 - b;
  const fc = v - 2 * lp - b;
  same(fc, v - (lp * 2 + b));
  const where = r.pick(["in a polyatomic ion", "in a molecule drawn with the octet rule", "in one resonance structure"]);
  return made(
    `A ${el} atom ${where} has ${lp} lone pair${lp === 1 ? "" : "s"} and forms ${b} bond${b === 1 ? "" : "s"} (a double bond counts as two). What is its formal charge? (${el[0]!.toUpperCase()}${el.slice(1)} has ${v} valence electrons.)`,
    signed(fc),
    [signed(v - lp - b), signed(v - 2 * lp), signed(v - b)],
    `Formal charge = valence electrons − nonbonding electrons − bonds = ${v} − ${2 * lp} − ${b} = ${signed(fc)}. Counting lone pairs as single electrons, or leaving out the bonds, produces a different value.`,
  );
});

const BONDS: Record<string, number> = {
  "H–H": 436, "F–F": 159, "Cl–Cl": 243, "Br–Br": 193, "I–I": 151, "H–F": 567, "H–Cl": 431, "H–Br": 366, "H–I": 299,
};
const BOND_EXTRA = [
  { eq: "N₂(g) + 3 H₂(g) → 2 NH₃(g)", data: "N≡N 945, H–H 436, N–H 391", broken: 945 + 3 * 436, formed: 6 * 391 },
  { eq: "C₂H₄(g) + H₂(g) → C₂H₆(g)", data: "C=C 614, H–H 436, C–C 347, C–H 413", broken: 614 + 436, formed: 347 + 2 * 413 },
  { eq: "2 H₂(g) + O₂(g) → 2 H₂O(g)", data: "H–H 436, O=O 498, O–H 463", broken: 2 * 436 + 498, formed: 4 * 463 },
  { eq: "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)", data: "C–H 413, O=O 498, C=O 799, O–H 463", broken: 4 * 413 + 2 * 498, formed: 2 * 799 + 4 * 463 },
];
const bondEnergy = tpl("chem-bond-energy", U6, (r) => {
  if (r.int(0, 2) === 0) {
    const x = r.pick(BOND_EXTRA);
    const dH = x.broken - x.formed;
    const form = r.int(0, 2);
    if (form === 0)
      return made(
        `Using the average bond energies (kJ/mol) ${x.data}, what is ΔH for ${x.eq}?`,
        `${N(dH, 0)} kJ`,
        [`${N(-dH, 0)} kJ`, `${N(x.broken + x.formed, 0)} kJ`, `${N(x.formed, 0)} kJ`],
        `Energy absorbed to break bonds is ${x.broken} kJ and energy released forming bonds is ${x.formed} kJ, so ΔH = ${x.broken} − ${x.formed} = ${N(dH, 0)} kJ. Reversing the subtraction, adding the two sums, or counting only the bonds formed misapplies bond enthalpies.`,
      );
    if (form === 1)
      return made(
        `Using the average bond energies (kJ/mol) ${x.data}, how much energy must be absorbed to break all of the bonds in the reactants of ${x.eq}?`,
        `${N(x.broken, 0)} kJ`,
        [`${N(x.formed, 0)} kJ`, `${N(dH, 0)} kJ`, `${N(x.broken - x.formed / 2, 0)} kJ`],
        `Every bond in the reactants, counted with the equation's coefficients, must be broken, which totals ${x.broken} kJ. The bonds formed belong to the products, and the net ΔH combines both sums.`,
      );
    return made(
      `Using the average bond energies (kJ/mol) ${x.data}, is ${x.eq} endothermic or exothermic, and what is the magnitude of ΔH?`,
      `${dH < 0 ? "Exothermic" : "Endothermic"}, ${N(Math.abs(dH), 0)} kJ`,
      [`${dH < 0 ? "Endothermic" : "Exothermic"}, ${N(Math.abs(dH), 0)} kJ`, `${dH < 0 ? "Exothermic" : "Endothermic"}, ${N(x.broken + x.formed, 0)} kJ`, `${dH < 0 ? "Endothermic" : "Exothermic"}, ${N(x.formed, 0)} kJ`],
      `Breaking bonds costs ${x.broken} kJ and forming bonds releases ${x.formed} kJ, so ΔH = ${N(dH, 0)} kJ and the reaction is ${dH < 0 ? "exothermic" : "endothermic"}. The sign comes from comparing energy in with energy out.`,
    );
  }
  const x = r.pick(["F", "Cl", "Br", "I"]);
  const xx = BONDS[`${x}–${x}`]!;
  const hx = BONDS[`H–${x}`]!;
  const hh = BONDS["H–H"]!;
  const dH = hh + xx - 2 * hx;
  const per = r.int(0, 1) === 1;
  const table = `H–H ${hh}, ${x}–${x} ${xx}, H–${x} ${hx}`;
  if (per)
    return made(
      `Using the average bond energies (kJ/mol) H–H ${hh}, ${x}–${x} ${xx} and H–${x} ${hx}, what is ΔH for the formation of 1 mol of H${x}(g) from its elements, ½ H₂(g) + ½ ${x}₂(g) → H${x}(g)?`,
      `${N(dH / 2, 1)} kJ`,
      [`${N(-dH / 2, 1)} kJ`, `${N(dH, 1)} kJ`, `${N(hh + xx - hx, 1)} kJ`],
      `Bonds broken (½ mol each of H–H and ${x}–${x}) absorb ${N(hh / 2 + xx / 2, 1)} kJ and one mole of H–${x} bonds formed releases ${hx} kJ, so ΔH = ${N(dH / 2, 1)} kJ. Using the whole-equation value, or reversing the sign, misses that energy is released on bond formation.`,
    );
  return made(
    `Using the average bond energies (kJ/mol) ${table}, what is ΔH for H₂(g) + ${x}₂(g) → 2 H${x}(g)?`,
    `${N(dH, 0)} kJ`,
    [`${N(-dH, 0)} kJ`, `${N(hh + xx - hx, 0)} kJ`, `${N(hh + xx + 2 * hx, 0)} kJ`],
    `ΔH is the energy to break bonds minus the energy released forming bonds: (${hh} + ${xx}) − 2(${hx}) = ${N(dH, 0)} kJ. Reversing the sign, forming only one H–${x} bond, or adding the bonds formed, each break the bookkeeping.`,
  );
});

const coulomb = tpl("chem-coulomb-lattice", U2, (r) => {
  const q1 = r.pick([1, 2]);
  const q2 = r.pick([1, 2, 3, 4]);
  const dr = r.pick([1, 2, 0.5, 1.5, 4]);
  const k = ((q2 * 2) / q1) / dr; // compound 2 has charges (q2, -q2) vs compound 1 (q1,-q1) -> q ratio is (q2/q1)^2 for energy ∝ q·q/d
  const ratio = (q2 / q1) ** 2 / dr;
  void k;
  const f = (x: number) => `${Number(x.toFixed(2))} times`;
  const wrongA = (q2 / q1) ** 2;
  const wrongB = (q2 / q1) / dr;
  const wrongC = (q2 / q1) ** 2 / dr ** 2;
  const nameA = r.pick(["NaCl", "KBr", "LiF", "CsI", "RbCl"]);
  const nameB = r.pick(["MgO", "CaS", "SrO", "BaSe", "CaO"]);
  return made(
    `Compound X (like ${nameA}) is built from ions of charge ±${q1} separated by a distance d. Compound Y (like ${nameB}) is built from ions of charge ±${q2} separated by ${dr}d. The lattice energy of Y is about how many times that of X? (Lattice energy is proportional to q₁q₂/d.)`,
    f(ratio),
    [f(wrongA), f(wrongB), f(wrongC)],
    `Lattice energy scales with the product of the charges divided by the separation, so the ratio is (${q2}×${q2})/(${q1}×${q1}) ÷ ${dr} = ${Number(ratio.toFixed(2))}. Using one charge instead of both, or squaring the distance as in the force law, gives the wrong factor.`,
  );
});

// ---------- Unit 3: gases, solutions, spectroscopy ----------

const idealGasPressure = tpl("chem-ideal-gas-pressure", U3, (r) => {
  const n = r.pick([0.250, 0.500, 0.750, 1.00, 1.50, 2.00, 3.00]);
  const tc = r.pick([0, 25, 27, 77, 127, 177, 227]);
  const v = r.pick([5.00, 8.00, 10.0, 12.5, 20.0, 25.0, 40.0]);
  const T = tc + 273.15;
  const P = (n * RL * T) / v;
  same(P * v, n * RL * T);
  const gas = r.pick(["helium", "argon", "nitrogen", "neon", "oxygen", "carbon dioxide"]);
  return made(
    `${sg(n, 3)} mol of ${gas} is held in a rigid ${sg(v, 3)} L container at ${tc} °C. What is the pressure, to the nearest hundredth atm, assuming ideal behavior? (R = 0.08206 L·atm/(mol·K))`,
    `${N(P, 2)} atm`,
    [`${N((n * RL * tc) / v, 2)} atm`, `${N((n * RL * v) / T, 2)} atm`, `${N((n * 8.314 * T) / v, 2)} atm`],
    `Solving PV = nRT with the temperature in kelvin (${N(T, 2)} K) gives P = (${n})(0.08206)(${N(T, 2)})/${v} = ${N(P, 2)} atm. Using Celsius, inverting the volume dependence, or using the J/(mol·K) value of R each give a different number.`,
  );
});

const GASES: [string, number][] = [["methane", 16.04], ["nitrogen", 28.02], ["oxygen", 32.00], ["argon", 39.95], ["carbon dioxide", 44.01], ["sulfur dioxide", 64.07], ["ammonia", 17.03], ["neon", 20.18]];
const gasDensity = tpl("chem-gas-density", U3, (r) => {
  const [g, M] = r.pick(GASES);
  const P = r.pick([0.50, 0.75, 1.00, 1.50, 2.00, 3.00]);
  const tc = r.pick([0, 25, 50, 100, 150, 200]);
  const T = tc + 273.15;
  const d = (P * M) / (RL * T);
  same(d * RL * T, P * M);
  return made(
    `What is the density of ${g} (M = ${M} g/mol) at ${sg(P, 3)} atm and ${tc} °C, treating it as an ideal gas? (R = 0.08206 L·atm/(mol·K))`,
    `${N(d, 2)} g/L`,
    [`${N((M * RL * T) / P, 1)} g/L`, `${N((P * M) / (RL * tc || 1), 2)} g/L`, `${N(P / (M * RL * T), 4)} g/L`],
    `Density is d = PM/(RT) = (${P})(${M})/((0.08206)(${N(T, 2)})) = ${N(d, 2)} g/L. Inverting pressure and temperature, using Celsius, or dividing by the molar mass all break the units of g/L.`,
  );
});

const dalton = tpl("chem-dalton", U3, (r) => {
  const gs = r.shuffle(["He", "Ne", "Ar", "N₂", "O₂", "CO₂"]).slice(0, 3);
  const n = [r.pick([0.40, 0.60, 0.80, 1.20]), r.pick([0.20, 0.40, 0.60, 1.00]), r.pick([0.20, 0.40, 0.80, 1.40])];
  const Pt = r.pick([1.20, 1.50, 2.00, 2.40, 3.00, 4.00, 5.00]);
  const tot = n[0]! + n[1]! + n[2]!;
  const which = r.int(0, 2);
  const p = (n[which]! / tot) * Pt;
  same(p / Pt, n[which]! / tot);
  return made(
    `A rigid vessel holds ${N(n[0]!, 2)} mol ${gs[0]}, ${N(n[1]!, 2)} mol ${gs[1]} and ${N(n[2]!, 2)} mol ${gs[2]} at a total pressure of ${N(Pt, 2)} atm. What is the partial pressure of ${gs[which]}?`,
    `${N(p, 2)} atm`,
    [`${N(n[which]! * Pt, 2)} atm`, `${N((n[which]! / (tot - n[which]!)) * Pt, 2)} atm`, `${N(Pt / 3, 2)} atm`],
    `Dalton's law gives each partial pressure as its mole fraction times the total: (${N(n[which]!, 2)}/${N(tot, 2)})(${N(Pt, 2)}) = ${N(p, 2)} atm. Dividing by the other gases, multiplying by moles directly, or splitting the pressure equally ignores the mole fraction.`,
  );
});

const GRAHAM: [string, number, string, number][] = [
  ["H₂", 2.0, "O₂", 32.0], ["He", 4.0, "SO₂", 64.0], ["CH₄", 16.0, "SO₂", 64.0], ["He", 4.0, "CH₄", 16.0],
];
const graham = tpl("chem-graham", U3, (r) => {
  const [a0, ma0, b0, mb0] = r.pick(GRAHAM);
  const flip = r.int(0, 1) === 1;
  const [a, ma, b, mb] = flip ? [b0, mb0, a0, ma0] : [a0, ma0, b0, mb0];
  const ratio = Math.sqrt(mb / ma);
  const q = r.int(0, 1)
    ? `What is the ratio rate(${a})/rate(${b}) of their effusion rates?`
    : `Which value is rate(${a})/rate(${b}), the relative effusion rate of ${a} compared with ${b}?`;
  const fmt = (x: number) => `${Number(x.toFixed(3))}`;
  return made(
    `At the same temperature, ${a} (M = ${ma} g/mol) and ${b} (M = ${mb} g/mol) effuse through the same pinhole. ${q}`,
    fmt(ratio),
    [fmt(mb / ma), fmt(1 / ratio), fmt(ratio ** 2 / 2)],
    `Graham's law gives rate(${a})/rate(${b}) = √(${mb}/${ma}) = ${fmt(ratio)}, so the lighter gas effuses faster. Using the molar-mass ratio without the square root, or inverting it, misapplies the law.`,
  );
});

const rmsRatio = tpl("chem-rms-speed", U3, (r) => {
  const t1 = r.pick([100, 150, 200, 250, 300, 400]);
  const f = r.pick([2, 3, 1.5, 2.5, 4]);
  const t2 = t1 * f * f;
  const gas = r.pick(["helium", "nitrogen", "argon", "methane", "neon"]);
  return made(
    `A sample of ${gas} gas is heated from ${t1} K to ${t2} K. By what factor does the root-mean-square speed of its molecules increase?`,
    `${f}`,
    [`${f * f}`, `${Number((f * f) / 2)}`, `${Number((1 / f).toFixed(2))}`],
    `The rms speed is proportional to √T, so the factor is √(${t2}/${t1}) = ${f}. Using the temperature ratio itself (${f * f}) confuses speed with kinetic energy, which grows linearly with T.`,
  );
});

const dilution = tpl("chem-dilution", U3, (r) => {
  const m1 = r.pick([0.50, 1.00, 2.00, 3.00, 6.00, 12.0]);
  const v1 = r.pick([5.00, 10.0, 20.0, 25.0, 40.0, 50.0]);
  const v2 = r.pick([100, 125, 200, 250, 500]);
  const m2 = (m1 * v1) / v2;
  const solute = r.pick(["NaCl", "HCl", "KNO₃", "CuSO₄", "NaOH", "KMnO₄"]);
  return made(
    `A ${sg(v1, 3)} mL portion of ${sg(m1, 3)} M ${solute}(aq) is diluted with water to a final volume of ${v2} mL. What is the concentration of the diluted solution?`,
    `${sg(m2, 3)} M`,
    [`${sg((m1 * v2) / v1, 3)} M`, `${sg((m1 * v1) / (v2 - v1), 3)} M`, `${sg(m1 / v2, 3)} M`],
    `Moles of solute stay constant, so M₂ = M₁V₁/V₂ = (${m1})(${v1})/${v2} = ${sg(m2, 3)} M. Inverting the volumes, dividing by only the water added, or ignoring the portion volume each misuse the dilution relationship.`,
  );
});

const SALTS: [string, number][] = [["NaCl", 58.44], ["KNO₃", 101.1], ["CaCl₂", 110.98], ["NaOH", 40.00], ["Na₂CO₃", 105.99], ["MgSO₄", 120.4], ["AgNO₃", 169.9], ["CuSO₄", 159.6]];
const solutionMass = tpl("chem-solution-prep", U3, (r) => {
  const [s, M] = r.pick(SALTS);
  const c = r.pick([0.100, 0.250, 0.500, 1.00, 2.00]);
  const v = r.pick([100, 250, 500, 750, 1000]);
  const m = c * (v / 1000) * M;
  return made(
    `What mass of ${s} (M = ${M} g/mol) is needed to prepare ${v} mL of a ${sg(c, 3)} M solution?`,
    `${sg(m, 3)} g`,
    [`${sg(m * 1000, 3)} g`, `${sg(c * (v / 1000), 3)} g`, `${sg((c * (v / 1000)) / M, 3)} g`],
    `Moles needed = ${c} mol/L × ${v / 1000} L = ${sg(c * (v / 1000), 3)} mol, and mass = moles × ${M} g/mol = ${sg(m, 3)} g. Leaving the volume in mL, stopping at moles, or dividing by the molar mass give the wrong quantity.`,
  );
});

const beer = tpl("chem-beer-lambert", U3, (r) => {
  const eps = r.pick([1.2e4, 2.5e3, 4.0e3, 8.0e3, 1.5e4, 2.0e4, 6.0e2]);
  const b = r.pick([1.00, 2.00, 0.50]);
  const A = r.pick([0.150, 0.240, 0.300, 0.450, 0.600, 0.750, 0.900]);
  const c = A / (eps * b);
  const sp = r.pick(["a permanganate solution", "a copper(II) solution", "a dye solution", "a chromium(VI) solution", "an iodine solution"]);
  return made(
    `${sp[0]!.toUpperCase()}${sp.slice(1)} has a molar absorptivity of ${sci(eps, 1)} L/(mol·cm). In a ${b} cm cell it gives an absorbance of ${A}. What is its concentration?`,
    `${sci(c, 2)} M`,
    [`${sci(A * eps * b, 2)} M`, `${sci((eps * b) / A, 2)} M`, `${sci(A / eps, 2)} M`],
    `Beer's law A = εbc gives c = A/(εb) = ${A}/((${sci(eps, 1)})(${b})) = ${sci(c, 2)} M. Multiplying instead of dividing, inverting the ratio, or leaving out the path length each break the proportionality.`,
  );
});

const HYDRATES: [string, number, number, number][] = [
  ["CuSO₄·5H₂O", 159.6, 5, 0], ["MgSO₄·7H₂O", 120.4, 7, 0], ["CaCl₂·2H₂O", 110.98, 2, 0], ["Na₂CO₃·10H₂O", 105.99, 10, 0], ["BaCl₂·2H₂O", 208.2, 2, 0], ["CoCl₂·6H₂O", 129.8, 6, 0],
];
const hydrate = tpl("chem-hydrate", U4, (r) => {
  const [f, ma, n] = r.pick(HYDRATES);
  const mw = 18.02 * n;
  const mt = ma + mw;
  const m = r.pick([2.00, 5.00, 7.50, 10.0, 12.5, 25.0]);
  const lost = (m * mw) / mt;
  const pct = (mw / mt) * 100;
  same(lost / m * 100, pct);
  if (r.int(0, 1)) {
    return made(
      `What is the percent water by mass in ${f}? (Molar mass of the anhydrous salt = ${ma} g/mol; H₂O = 18.02 g/mol)`,
      `${N(pct, 1)}%`,
      [`${N((mw / ma) * 100, 1)}%`, `${N((18.02 / mt) * 100, 1)}%`, `${N((ma / mt) * 100, 1)}%`],
      `The ${n} water molecules contribute ${N(mw, 2)} g per mole of a ${N(mt, 2)} g/mol hydrate, so the water is ${N(pct, 1)}% by mass. Dividing by the anhydrous mass, counting only one water, or reporting the salt percentage answers a different question.`,
    );
  }
  return made(
    `A ${N(m, 2)} g sample of ${f} is heated until all of its water is driven off. What mass of water is lost? (Molar mass of the anhydrous salt = ${ma} g/mol; H₂O = 18.02 g/mol)`,
    `${N(lost, 2)} g`,
    [`${N((m * mw) / ma, 2)} g`, `${N((m * 18.02) / mt, 2)} g`, `${N(m - lost, 2)} g`],
    `The water fraction is ${N(mw, 2)}/${N(mt, 2)}, so ${N(m, 2)} g loses ${N(lost, 2)} g of water. Using the anhydrous mass in the denominator, counting one water, or reporting the mass of the remaining salt gives a different quantity.`,
  );
});

// ---------- Unit 4: reactions and stoichiometry ----------

type Rxn = { eq: string; a: [string, number, number]; b: [string, number, number]; p: [string, number, number] };
const RXNS: Rxn[] = [
  { eq: "2 Al + 3 Cl₂ → 2 AlCl₃", a: ["Al", 2, 26.98], b: ["Cl₂", 3, 70.90], p: ["AlCl₃", 2, 133.3] },
  { eq: "2 H₂ + O₂ → 2 H₂O", a: ["H₂", 2, 2.016], b: ["O₂", 1, 32.00], p: ["H₂O", 2, 18.02] },
  { eq: "N₂ + 3 H₂ → 2 NH₃", a: ["N₂", 1, 28.02], b: ["H₂", 3, 2.016], p: ["NH₃", 2, 17.03] },
  { eq: "4 Fe + 3 O₂ → 2 Fe₂O₃", a: ["Fe", 4, 55.85], b: ["O₂", 3, 32.00], p: ["Fe₂O₃", 2, 159.7] },
  { eq: "Mg + 2 HCl → MgCl₂ + H₂", a: ["Mg", 1, 24.31], b: ["HCl", 2, 36.46], p: ["MgCl₂", 1, 95.21] },
  { eq: "2 Na + Cl₂ → 2 NaCl", a: ["Na", 2, 22.99], b: ["Cl₂", 1, 70.90], p: ["NaCl", 2, 58.44] },
  { eq: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", a: ["CH₄", 1, 16.04], b: ["O₂", 2, 32.00], p: ["CO₂", 1, 44.01] },
  { eq: "Zn + 2 HCl → ZnCl₂ + H₂", a: ["Zn", 1, 65.38], b: ["HCl", 2, 36.46], p: ["ZnCl₂", 1, 136.3] },
];

function limiting(r: ApRandom) {
  const x = r.pick(RXNS);
  const ma = r.pick([2.00, 4.00, 5.00, 8.00, 10.0, 15.0, 20.0, 25.0, 40.0]);
  const mb = r.pick([3.00, 6.00, 10.0, 12.0, 18.0, 30.0, 50.0, 60.0]);
  const na = ma / x.a[2];
  const nb = mb / x.b[2];
  const aLim = na / x.a[1] < nb / x.b[1];
  const nProd = aLim ? (na / x.a[1]) * x.p[1] : (nb / x.b[1]) * x.p[1];
  const nProdOther = aLim ? (nb / x.b[1]) * x.p[1] : (na / x.a[1]) * x.p[1];
  if (Math.abs(na / x.a[1] - nb / x.b[1]) / Math.min(na / x.a[1], nb / x.b[1]) < 0.15) throw new Error("close");
  return { x, ma, mb, na, nb, aLim, nProd, nProdOther };
}

const limitingYield = tpl("chem-limiting-reactant", U4, (r) => {
  const { x, ma, mb, na, nb, aLim, nProd, nProdOther } = limiting(r);
  const key = nProd * x.p[2];
  same(key, (aLim ? ma / x.a[2] / x.a[1] : mb / x.b[2] / x.b[1]) * x.p[1] * x.p[2]);
  return made(
    `For the reaction ${x.eq}, ${N(ma, 2)} g of ${x.a[0]} (M = ${x.a[2]} g/mol) is mixed with ${N(mb, 2)} g of ${x.b[0]} (M = ${x.b[2]} g/mol). What is the maximum mass of ${x.p[0]} (M = ${x.p[2]} g/mol) that can form?`,
    `${sg(key, 3)} g`,
    [`${sg(nProdOther * x.p[2], 3)} g`, `${sg(nProd * x.p[2] / x.p[1], 3)} g`, `${sg(ma + mb, 3)} g`],
    `Moles of ${x.a[0]} are ${sg(na, 3)} and of ${x.b[0]} are ${sg(nb, 3)}; dividing by the coefficients shows ${aLim ? x.a[0] : x.b[0]} runs out first, so ${sg(nProd, 3)} mol of ${x.p[0]} forms, or ${sg(key, 3)} g. Using the excess reactant, dropping the product coefficient, or adding the reactant masses overstates or misstates the yield.`,
  );
});

const excessLeft = tpl("chem-excess-remaining", U4, (r) => {
  const { x, ma, mb, na, nb, aLim } = limiting(r);
  const [exName, exM, exMol, exCoef, limMol, limCoef] = aLim
    ? [x.b[0], x.b[2], nb, x.b[1], na, x.a[1]]
    : [x.a[0], x.a[2], na, x.a[1], nb, x.b[1]];
  const used = (limMol / limCoef) * exCoef;
  const left = (exMol - used) * exM;
  const wrongBadRatio = (exMol - limMol) * exM;
  return made(
    `For the reaction ${x.eq}, ${N(ma, 2)} g of ${x.a[0]} (M = ${x.a[2]} g/mol) reacts completely with ${N(mb, 2)} g of ${x.b[0]} (M = ${x.b[2]} g/mol) as far as the limiting reactant allows. What mass of the excess reactant remains?`,
    `${sg(left, 3)} g`,
    [`${sg(wrongBadRatio, 3)} g`, `${sg(Math.abs(exMol - (limMol * limCoef) / exCoef) * exM, 3)} g`, `${sg(used * exM, 3)} g`],
    `${aLim ? x.a[0] : x.b[0]} limits the reaction; it consumes ${sg(used, 3)} mol of ${exName} by the mole ratio, leaving ${sg(exMol - used, 3)} mol or ${sg(left, 3)} g. Subtracting moles of the limiting reactant directly ignores the coefficients, and reporting the amount consumed answers the opposite question.`,
  );
});

const percentYield = tpl("chem-percent-yield", U4, (r) => {
  const x = r.pick(RXNS);
  const m = r.pick([5.00, 8.00, 10.0, 12.0, 15.0, 20.0, 25.0, 40.0]);
  const theo = (m / x.a[2] / x.a[1]) * x.p[1] * x.p[2];
  const frac = r.pick([0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90]);
  const act = Number((theo * frac).toPrecision(3));
  const pct = (act / theo) * 100;
  return made(
    `In ${x.eq}, a chemist starts with ${N(m, 2)} g of ${x.a[0]} (M = ${x.a[2]} g/mol) and an excess of ${x.b[0]}, and isolates ${sg(act, 3)} g of ${x.p[0]} (M = ${x.p[2]} g/mol). What is the percent yield?`,
    `${N(pct, 1)}%`,
    [`${N((theo / act) * 100, 1)}%`, `${N((act / ((m / x.a[2]) * x.p[2])) * 100, 1)}%`, `${N((act / m) * 100, 1)}%`],
    `The theoretical yield is (${N(m, 2)}/${x.a[2]})(${x.p[1]}/${x.a[1]})(${x.p[2]}) = ${sg(theo, 3)} g, so the percent yield is ${sg(act, 3)}/${sg(theo, 3)} × 100 = ${N(pct, 1)}%. Inverting the ratio, skipping the mole ratio, or dividing by the starting mass each misstate the comparison.`,
  );
});

const TITR: [string, string, number][] = [
  ["HCl", "NaOH", 1], ["HNO₃", "KOH", 1], ["H₂SO₄", "NaOH", 2], ["H₂C₂O₄", "NaOH", 2], ["CH₃COOH", "NaOH", 1], ["HCl", "Ba(OH)₂", 0.5],
];
const titrationConc = tpl("chem-titration-concentration", U4, (r) => {
  const [acid, base, ratio] = r.pick(TITR);
  const va = r.pick([10.00, 20.00, 25.00, 50.00]);
  const mb = r.pick([0.100, 0.150, 0.200, 0.250, 0.500]);
  const vb = r.pick([12.5, 15.0, 18.4, 20.0, 22.5, 30.0, 32.5, 40.0]);
  const ma = (mb * vb * (1 / ratio ** 1) * ratio * ratio) / va; // moles base × (acid per base)
  const acidPerBase = 1 / ratio;
  const key = ((mb * vb) / 1000) * acidPerBase / (va / 1000);
  same(key, (mb * vb * acidPerBase) / va);
  void ma;
  return made(
    `A ${N(va, 2)} mL sample of ${acid}(aq) is titrated to its equivalence point with ${sg(mb, 3)} M ${base}(aq), requiring ${N(vb, 1)} mL. What is the molarity of the ${acid}?`,
    `${sg(key, 3)} M`,
    [`${sg((mb * vb) / va, 3)} M`, `${sg((mb * vb) / va / acidPerBase, 3)} M`, `${sg((mb * va) / vb, 3)} M`],
    `At equivalence, moles ${base} used = ${sg((mb * vb) / 1000, 3)} mol, and the mole ratio gives ${sg(((mb * vb) / 1000) * acidPerBase, 3)} mol ${acid} in ${N(va, 2)} mL, or ${sg(key, 3)} M. Ignoring the stoichiometric ratio, applying it backward, or swapping the volumes gives a wrong molarity.`,
  );
});

const GASRXN: { eq: string; name: string; M: number; coef: number }[] = [
  { eq: "2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)", name: "KClO₃", M: 122.55, coef: 1.5 },
  { eq: "2 H₂O₂(aq) → 2 H₂O(l) + O₂(g)", name: "H₂O₂", M: 34.01, coef: 0.5 },
  { eq: "2 Ag₂O(s) → 4 Ag(s) + O₂(g)", name: "Ag₂O", M: 231.7, coef: 0.5 },
  { eq: "CaCO₃(s) → CaO(s) + CO₂(g)", name: "CaCO₃", M: 100.09, coef: 1 },
  { eq: "Zn(s) + 2 HCl(aq) → ZnCl₂(aq) + H₂(g)", name: "Zn", M: 65.38, coef: 1 },
];
const gasStoich = tpl("chem-gas-stoichiometry", U4, (r) => {
  const x = r.pick(GASRXN);
  const m = r.pick([2.00, 5.00, 10.0, 15.0, 20.0, 30.0, 50.0]);
  const tc = r.pick([0, 25, 27, 100, 127]);
  const P = r.pick([0.80, 1.00, 1.20, 2.00]);
  const T = tc + 273.15;
  const n = (m / x.M) * x.coef;
  const V = (n * RL * T) / P;
  if (x.coef === 1 && r.int(0, 1)) throw new Error("vary");
  return made(
    `The reaction ${x.eq} is carried out on ${N(m, 2)} g of ${x.name} (M = ${x.M} g/mol). What volume of gas forms at ${tc} °C and ${N(P, 2)} atm? (R = 0.08206 L·atm/(mol·K))`,
    `${sg(V, 3)} L`,
    [`${sg(((m / x.M) * RL * T) / P, 3)} L`, `${sg((n * RL * tc) / P || n, 3)} L`, `${sg((n * RL * T * P), 3)} L`],
    `Moles of gas = (${N(m, 2)}/${x.M}) × ${x.coef} = ${sg(n, 3)} mol, and V = nRT/P = ${sg(V, 3)} L at ${N(T, 2)} K. Dropping the mole ratio, using Celsius temperature, or multiplying by pressure instead of dividing each give the wrong volume.`,
  );
});

const OX: [string, string, number][] = [
  ["KMnO₄", "manganese", 7], ["MnO₂", "manganese", 4], ["K₂Cr₂O₇", "chromium", 6], ["CrCl₃", "chromium", 3], ["H₂SO₄", "sulfur", 6],
  ["Na₂S₂O₃", "sulfur", 2], ["SO₃²⁻", "sulfur", 4], ["HClO₄", "chlorine", 7], ["ClO₃⁻", "chlorine", 5], ["NaClO", "chlorine", 1],
  ["HNO₃", "nitrogen", 5], ["NO₂", "nitrogen", 4], ["NH₄⁺", "nitrogen", -3], ["N₂H₄", "nitrogen", -2], ["H₂O₂", "oxygen", -1],
  ["CO₃²⁻", "carbon", 4], ["C₂H₆", "carbon", -3], ["PO₄³⁻", "phosphorus", 5], ["IO₃⁻", "iodine", 5], ["VO₂⁺", "vanadium", 5],
];
const oxidationNumber = tpl("chem-oxidation-number", U4, (r) => {
  const [f, el, v] = r.pick(OX);
  const cand = [-v, v - 1, v + 1, v + 2, v - 2].filter((x) => x !== v && Math.abs(x) <= 8);
  const w = r.shuffle(cand).slice(0, 3) as [number, number, number];
  return made(
    `What is the oxidation number of ${el} in ${f}?`,
    signed(v),
    [signed(w[0]), signed(w[1]), signed(w[2])],
    `Assigning the usual oxidation numbers to the other atoms and requiring the total to equal the charge on ${f} gives ${signed(v)} for ${el}. Using the ion's charge directly or the wrong sign for the more electronegative atoms leads to the other values.`,
  );
});

const PERCENT_COMP: [string, string, number, number, number][] = [
  ["Fe₂O₃", "iron", 2 * 55.85, 159.7, 55.85], ["Al₂O₃", "aluminum", 2 * 26.98, 101.96, 26.98], ["CaCO₃", "calcium", 40.08, 100.09, 40.08],
  ["NH₄NO₃", "nitrogen", 2 * 14.01, 80.05, 14.01], ["Ca₃(PO₄)₂", "phosphorus", 2 * 30.97, 310.2, 30.97], ["(NH₄)₂SO₄", "nitrogen", 28.02, 132.14, 14.01],
  ["Na₂CO₃", "sodium", 45.98, 105.99, 22.99], ["C₆H₁₂O₆", "carbon", 72.06, 180.16, 12.01], ["MgSO₄", "magnesium", 24.31, 120.4, 24.31],
];
const percentComposition = tpl("chem-percent-composition", U4, (r) => {
  const [f, el, mass, M, atom] = r.pick(PERCENT_COMP);
  const key = (mass / M) * 100;
  const sampleMass = r.pick([25.0, 40.0, 50.0, 80.0, 100.0, 250.0]);
  const got = (key / 100) * sampleMass;
  return made(
    `A ${N(sampleMass, 1)} g sample of pure ${f} (M = ${M} g/mol) contains what mass of ${el}? (Atomic mass of ${el} = ${atom} g/mol)`,
    `${sg(got, 3)} g`,
    [`${sg((atom / M) * sampleMass, 3)} g`, `${sg(sampleMass - got, 3)} g`, `${sg((M / mass) * sampleMass, 3)} g`],
    `The mass fraction of ${el} is ${N(mass, 2)}/${M} = ${N(key / 100, 3)}, so the sample holds ${sg(got, 3)} g of it. Counting a single atom when the formula has more, subtracting from the whole sample, or inverting the fraction each address a different quantity.`,
  );
});

// ---------- Unit 5: kinetics ----------

const ORDERS: [number, number][] = [[1, 1], [1, 0], [0, 1], [2, 1], [1, 2], [2, 0], [0, 2], [2, 2], [0, 0], [1, 1]];
const rateUnits = (o: number) => (o === 0 ? "M/s" : o === 1 ? "s⁻¹" : o === 2 ? "M⁻¹ s⁻¹" : "M⁻² s⁻¹");
function rateData(r: ApRandom) {
  const [m, n] = r.pick(ORDERS);
  const a = r.pick([0.10, 0.20, 0.15, 0.30]);
  const b = r.pick([0.10, 0.20, 0.25, 0.40]);
  const kMant = r.pick([1, 2, 3, 4, 5, 6, 8]);
  const kExp = r.pick([-5, -4, -3, -2, -1]);
  const k = kMant * 10 ** kExp;
  const f = r.pick([2, 3]);
  const g = r.pick([2, 3]);
  const rate = (A: number, B: number) => k * A ** m * B ** n;
  const rows = [
    [a, b],
    [a * f, b],
    [a, b * g],
    [a * f, b * g],
  ];
  const tableRows = rows.map(([A, B], i) => [String(i + 1), N(A!, 2), N(B!, 2), sci(rate(A!, B!), 3)]);
  const species = r.pick([["A", "B"], ["NO", "O₂"], ["X", "Y"], ["BrO₃⁻", "Br⁻"], ["I⁻", "S₂O₈²⁻"]]);
  const temp = r.pick([298, 310, 325, 350, 400]);
  const passage = passageOf(
    `chem-rates-${species[0]}-${a}-${b}-${m}${n}-${kMant}-${f}${g}`,
    "Initial-rate data",
    [
      `The initial rate of the reaction ${species[0]} + ${species[1]} → products was measured at ${temp} K. Experiment 1 used [${species[0]}] = ${N(a, 2)} M and [${species[1]}] = ${N(b, 2)} M, and in later experiments one or both concentrations were multiplied by ${f} and ${g}.`,
    ],
    {
      caption: "Initial rates at constant temperature",
      headers: ["Experiment", `[${species[0]}] (M)`, `[${species[1]}] (M)`, "Initial rate (M/s)"],
      rows: tableRows,
    },
  );
  return { m, n, k, a, b, species, rate, passage, f, g };
}
const lawText = (A: string, B: string, m: number, n: number) =>
  `rate = k${m ? `[${A}]${m > 1 ? sup(m) : ""}` : ""}${n ? `[${B}]${n > 1 ? sup(n) : ""}` : ""}`.replace("rate = k", m || n ? "rate = k" : "rate = k");

const rateLaw = tpl("chem-rate-law-table", U5, (r) => {
  const d = rateData(r);
  const [A, B] = d.species as [string, string];
  const cand: [number, number][] = [[d.n, d.m], [d.m + 1, d.n], [d.m, d.n + 1], [Math.max(0, d.m - 1), d.n], [d.m, Math.max(0, d.n - 1)], [1, 1], [2, 1], [1, 2]];
  const seen = new Set([`${d.m}${d.n}`]);
  const wrong: string[] = [];
  for (const [x, y] of r.shuffle(cand)) {
    const key = `${x}${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    wrong.push(lawText(A, B, x, y));
    if (wrong.length === 3) break;
  }
  if (wrong.length < 3) throw new Error("few");
  return made(
    `Based on the initial-rate data for the reaction of ${A} and ${B}, which rate law is consistent with the data?`,
    lawText(A, B, d.m, d.n),
    wrong as [string, string, string],
    `Comparing experiments that change one concentration at a time shows the rate depends on [${A}] to order ${d.m} and on [${B}] to order ${d.n}, so ${lawText(A, B, d.m, d.n)}. Swapping the orders, or adding one to an exponent after seeing a tripled or doubled rate, misreads the rate ratios.`,
    d.passage,
  );
});

const rateConstant = tpl("chem-rate-constant", U5, (r) => {
  const d = rateData(r);
  const [A, B] = d.species as [string, string];
  const o = d.m + d.n;
  const unit = rateUnits(o);
  const wrongUnits = ["M/s", "s⁻¹", "M⁻¹ s⁻¹", "M⁻² s⁻¹"].filter((u) => u !== unit);
  const kStr = sci(d.k, 2);
  const w2 = d.k * d.a * d.b;
  return made(
    `For the reaction of ${A} and ${B}, the rate law is ${lawText(A, B, d.m, d.n)}. Using experiment 1 (the first row of data), what is the value of the rate constant k with its units?`,
    `${kStr} ${unit}`,
    [`${kStr} ${wrongUnits[0]}`, `${sci(d.rate(d.a, d.b), 2)} ${unit}`, `${sci(w2, 2)} ${wrongUnits[1]}`],
    `Dividing the experiment 1 rate by ${d.m ? `[${A}]${d.m > 1 ? sup(d.m) : ""}` : ""}${d.n ? `[${B}]${d.n > 1 ? sup(d.n) : ""}` : ""} gives k = ${kStr}, and a reaction of overall order ${o} has units of ${unit}. The rate itself is not k, and the units of k always change with overall order.`,
    d.passage,
  );
});

const halfLifeFraction = tpl("chem-half-life-fraction", U5, (r) => {
  const t = r.pick([5.0, 8.0, 12.0, 15.0, 20.0, 30.0, 45.0, 60.0]);
  const unit = r.pick(["s", "min", "h", "days"]);
  const n = r.int(2, 5);
  const c0 = r.pick([0.800, 1.20, 1.60, 2.40, 0.640]);
  const sp = r.pick(["N₂O₅", "SO₂Cl₂", "an organic peroxide", "azomethane", "hydrogen peroxide", "a radioactive tracer"]);
  const c = c0 / 2 ** n;
  return made(
    `The decomposition of ${sp} is first order with a half-life of ${t} ${unit}. If the initial concentration is ${sg(c0, 3)} M, what is the concentration after ${t * n} ${unit}?`,
    `${sg(c, 3)} M`,
    [`${sg(c0 / n, 3)} M`, `${sg(c0 / 2 ** (n - 1), 3)} M`, `${sg(c0 - c0 * (n / (n + 1)) / 2, 3)} M`],
    `The elapsed time is ${n} half-lives, so the concentration is halved ${n} times: ${sg(c0, 3)}/${2 ** n} = ${sg(c, 3)} M. Dividing by the number of half-lives, or halving one time too few, treats a first-order decay as linear.`,
  );
});

const halfLifeFromK = tpl("chem-half-life-k", U5, (r) => {
  const k = r.pick([2.0e-3, 5.0e-4, 1.2e-2, 3.0e-5, 8.0e-3, 4.5e-4, 7.5e-2, 1.5e-3, 6.0e-6]);
  const unit = r.pick(["s⁻¹", "min⁻¹"]);
  const t = Math.log(2) / k;
  const tt = unit === "s⁻¹" ? "s" : "min";
  return made(
    `A first-order reaction has a rate constant k = ${sci(k, 1)} ${unit}. What is the half-life? (ln 2 = 0.693)`,
    `${sci(0.693 / k, 2)} ${tt}`,
    [`${sci(1 / k, 2)} ${tt}`, `${sci(k / 0.693, 2)} ${tt}`, `${sci(0.693 * k, 2)} ${tt}`],
    `For a first-order process t½ = 0.693/k = 0.693/(${sci(k, 1)}) = ${sci(0.693 / k, 2)} ${tt}. Using 1/k (the second-order form), inverting the fraction, or multiplying by k each give a wrong time.`,
  );
});

const secondOrderHalf = tpl("chem-second-order-half", U5, (r) => {
  const k = r.pick([0.020, 0.050, 0.10, 0.25, 0.50, 0.040, 0.80]);
  const a0 = r.pick([0.10, 0.20, 0.25, 0.40, 0.50, 1.00, 0.80]);
  const t = 1 / (k * a0);
  const sp = r.pick(["NO₂", "HI", "C₄H₆", "an organic dimerization", "ClO"]);
  return made(
    `The decomposition of ${sp} is second order in the reactant with k = ${sg(k, 2)} M⁻¹ s⁻¹. If [reactant]₀ = ${sg(a0, 2)} M, what is the half-life?`,
    `${sg(t, 3)} s`,
    [`${sg(0.693 / k, 3)} s`, `${sg(1 / k, 3)} s`, `${sg(a0 / (2 * k), 3)} s`],
    `For second order, t½ = 1/(k[A]₀) = 1/((${sg(k, 2)})(${sg(a0, 2)})) = ${sg(t, 3)} s. The half-life depends on the starting concentration here, so the first-order expression 0.693/k and the zero-order expression do not apply.`,
  );
});

const arrheniusSlope = tpl("chem-arrhenius-slope", U5, (r) => {
  const slope = -r.pick([3000, 4000, 5000, 6000, 7500, 9000, 10000, 12000, 15000]);
  const Ea = (-slope * R) / 1000;
  const sp = r.pick(["the isomerization of a cyclic ether", "the decomposition of an alkyl halide", "the hydrolysis of an ester", "a gas-phase radical recombination", "the racemization of an amino acid"]);
  return made(
    `A student measures the rate constant of ${sp} at several temperatures and plots ln k versus 1/T (T in K). The best-fit line has a slope of ${sci(slope, 2)} K. What is the activation energy? (R = 8.314 J/(mol·K))`,
    `${N(Ea, 1)} kJ/mol`,
    [`${N(Ea * 1000, 0)} kJ/mol`, `${N(-slope / 1000, 1)} kJ/mol`, `${N(slope / R, 0)} kJ/mol`],
    `The Arrhenius plot has slope −Eₐ/R, so Eₐ = −(${sci(slope, 2)})(8.314)/1000 = ${N(Ea, 1)} kJ/mol. Forgetting the factor of 1000 for kilojoules, leaving out R, or dividing by R instead of multiplying changes the value.`,
  );
});

const linearPlot = tpl("chem-integrated-plots", U5, (r) => {
  const order = r.int(0, 2);
  const a0 = r.pick([0.800, 1.00, 1.20, 1.60, 2.00]);
  const dt = r.pick([50, 100, 150, 200, 25]);
  const k = order === 0 ? a0 / (4 * dt) : order === 1 ? Math.log(2) / dt : 1 / (a0 * dt);
  const conc = [0, 1, 2, 3, 4].map((i) => {
    const t = i * dt;
    return order === 0 ? Math.max(a0 - k * t, 0) : order === 1 ? a0 * Math.exp(-k * t) : 1 / (1 / a0 + k * t);
  });
  const rows = conc.map((c, i) => [String(i * dt), N(c, 3)]);
  const sp = r.pick(["A", "X", "a dye", "a peroxide", "an organic halide"]);
  const passage = passageOf(
    `chem-plot-${order}-${a0}-${dt}`,
    "Concentration versus time",
    [`The concentration of ${sp} was followed in a closed vessel at constant temperature. It started at ${N(a0, 3)} M, and readings were taken every ${dt} s.`],
    { caption: "Concentration of the reactant", headers: ["Time (s)", "Concentration (M)"], rows },
  );
  const labels = ["[A] versus t", "ln[A] versus t", "1/[A] versus t"];
  const orderName = ["zero", "first", "second"];
  const key = labels[order]!;
  const wrong = [...labels.filter((_, i) => i !== order), "[A] versus 1/t"] as [string, string, string];
  return made(
    `The data in the table were collected for ${sp}. Which plot of the data would give a straight line, and what is the order of the reaction?`,
    `${key}; ${orderName[order]} order`,
    [`${wrong[0]}; ${orderName[labels.indexOf(wrong[0]!)]} order`, `${wrong[1]}; ${orderName[labels.indexOf(wrong[1]!)]} order`, `${wrong[2]}; first order`],
    order === 0
      ? `The concentration falls by the same amount in each equal time interval, which is the signature of a zero-order reaction, so [A] versus t is linear. A constant half-life would instead indicate first order.`
      : order === 1
        ? `The concentration halves every ${dt} s, a constant half-life that identifies first-order kinetics, so ln[A] versus t is linear. A constant decrease per interval would indicate zero order.`
        : `Each successive half-life is twice as long as the one before, which identifies second-order kinetics, so 1/[A] versus t is linear. A constant half-life would indicate first order.`,
    passage,
  );
});

// ---------- Unit 6: thermochemistry ----------

const CUP: [string, number, number][] = [
  ["NaOH", 40.00, -1], ["CaCl₂", 110.98, -1], ["LiCl", 42.39, -1], ["NH₄NO₃", 80.04, 1], ["KNO₃", 101.1, 1], ["NH₄Cl", 53.49, 1],
];
const coffeeCup = tpl("chem-coffee-cup", U6, (r) => {
  const [s, M, endo] = r.pick(CUP);
  const m = r.pick([2.00, 4.00, 5.00, 8.00, 10.0, 12.0]);
  const vol = r.pick([50.0, 75.0, 100.0, 150.0, 200.0]);
  const dT = r.pick([3.0, 4.2, 5.5, 6.0, 7.5, 8.0, 9.4]) * (endo === 1 ? -1 : 1);
  const q = (vol + m) * 4.18 * dT;
  const n = m / M;
  const dH = (-q / n) / 1000;
  const dirWord = dT > 0 ? "rises" : "falls";
  return made(
    `In a coffee-cup calorimeter, ${N(m, 2)} g of ${s} (M = ${M} g/mol) dissolves in ${N(vol, 1)} mL of water and the temperature ${dirWord} by ${N(Math.abs(dT), 1)} °C. Assuming a solution heat capacity of 4.18 J/(g·°C) and a solution mass of ${N(vol + m, 1)} g, what is ΔH for dissolving 1 mol of ${s}?`,
    `${N(dH, 1)} kJ/mol`,
    [`${N(-dH, 1)} kJ/mol`, `${N(dH * 1000, 0)} kJ/mol`, `${N((-(vol * 4.18 * dT)) / m / 1000, 1)} kJ/mol`],
    `The heat absorbed by the solution is q = (${N(vol + m, 1)})(4.18)(${N(dT, 1)}) = ${N(q, 0)} J, and the dissolving process has the opposite sign: ΔH = −q/n = ${N(dH, 1)} kJ/mol. A temperature ${dirWord === "rises" ? "rise" : "drop"} fixes the sign, and dividing by grams instead of moles or leaving the answer in joules gives other values.`,
  );
});

const neutralization = tpl("chem-neutralization", U6, (r) => {
  const c = r.pick([0.500, 1.00, 2.00]);
  const v = r.pick([25.0, 40.0, 50.0, 75.0, 100.0]);
  const dT = r.pick([3.2, 3.5, 4.1, 5.0, 6.3, 6.8, 7.0, 13.7]);
  const q = 2 * v * 4.18 * dT;
  const n = (c * v) / 1000;
  const dH = -q / n / 1000;
  return made(
    `${N(v, 1)} mL of ${sg(c, 3)} M HCl is mixed with ${N(v, 1)} mL of ${sg(c, 3)} M NaOH in a coffee-cup calorimeter, and the temperature rises by ${N(dT, 1)} °C. Taking the solution to have a density of 1.00 g/mL and a specific heat of 4.18 J/(g·°C), what is ΔH per mole of water formed?`,
    `${N(dH, 1)} kJ/mol`,
    [`${N(dH / 2, 1)} kJ/mol`, `${N(-dH, 1)} kJ/mol`, `${N(dH * 2, 1)} kJ/mol`],
    `The ${N(2 * v, 1)} g of solution absorbs q = (${N(2 * v, 1)})(4.18)(${N(dT, 1)}) = ${N(q, 0)} J while ${sg(n, 3)} mol of water forms, so ΔH = −${N(q / 1000, 3)} kJ ÷ ${sg(n, 3)} mol = ${N(dH, 1)} kJ/mol. Using only one solution's mass, flipping the sign, or doubling the moles gives a wrong molar value.`,
  );
});

const hessFamilies = [
  { s1: "N₂(g) + O₂(g) → 2 NO(g)", s2: "2 NO(g) + O₂(g) → 2 NO₂(g)", t: [["N₂(g) + 2 O₂(g) → 2 NO₂(g)", 1, 1], ["½ N₂(g) + O₂(g) → NO₂(g)", 0.5, 0.5], ["2 NO₂(g) → N₂(g) + 2 O₂(g)", -1, -1]] as [string, number, number][] },
  { s1: "2 C(s) + O₂(g) → 2 CO(g)", s2: "2 CO(g) + O₂(g) → 2 CO₂(g)", t: [["2 C(s) + 2 O₂(g) → 2 CO₂(g)", 1, 1], ["C(s) + O₂(g) → CO₂(g)", 0.5, 0.5], ["2 CO₂(g) → 2 C(s) + 2 O₂(g)", -1, -1]] as [string, number, number][] },
  { s1: "2 H₂(g) + O₂(g) → 2 H₂O(g)", s2: "2 H₂O(g) → 2 H₂O(l)", t: [["2 H₂(g) + O₂(g) → 2 H₂O(l)", 1, 1], ["H₂(g) + ½ O₂(g) → H₂O(l)", 0.5, 0.5], ["2 H₂O(l) → 2 H₂(g) + O₂(g)", -1, -1]] as [string, number, number][] },
  { s1: "2 SO₂(g) + O₂(g) → 2 SO₃(g)", s2: "SO₃(g) + H₂O(l) → H₂SO₄(l)", t: [["2 SO₂(g) + O₂(g) + 2 H₂O(l) → 2 H₂SO₄(l)", 1, 2], ["SO₂(g) + ½ O₂(g) + H₂O(l) → H₂SO₄(l)", 0.5, 1], ["2 H₂SO₄(l) → 2 SO₂(g) + O₂(g) + 2 H₂O(l)", -1, -2]] as [string, number, number][] },
];
const hess = tpl("chem-hess-law", U6, (r) => {
  const fam = r.pick(hessFamilies);
  const d1 = r.pick([-566, -180, -220, 181, 66, -483, -198, -135, 90, -91]);
  const d2 = r.pick([-114, -196, -88, 44, -571, -130, -76, -58, 25, -42]);
  const [target, c1, c2] = r.pick(fam.t);
  const key = c1 * d1 + c2 * d2;
  const sd = (x: number) => `${N(x, 0)} kJ`;
  const wrongs = [d1 + d2, c1 * d1 - c2 * d2, -key];
  const passage = passageOf(
    `chem-hess-${d1}-${d2}`,
    "Thermochemical equations",
    [`Reaction 1: ${fam.s1}  ΔH₁ = ${N(d1, 0)} kJ`, `Reaction 2: ${fam.s2}  ΔH₂ = ${N(d2, 0)} kJ`],
  );
  return made(
    `Using Reaction 1 and Reaction 2, what is ΔH for ${target}?`,
    sd(key),
    [sd(wrongs[0]!), sd(wrongs[1]!), sd(wrongs[2]!)],
    `Multiplying or reversing each given equation to build the target gives ΔH = ${c1}(${N(d1, 0)}) + ${c2}(${N(d2, 0)}) = ${sd(key)}, since reversing an equation changes the sign of ΔH and scaling an equation scales ΔH. Simply adding the two values ignores the coefficient and direction of the target.`,
    passage,
  );
});

const HF: Record<string, number> = {
  "CH₄": -74.8, "C₂H₄": 52.3, "C₂H₆": -84.7, "C₃H₈": -103.8, "CO₂": -393.5, "H₂O(l)": -285.8, "H₂O(g)": -241.8, "NH₃": -46.1, "NO": 90.3, "NO₂": 33.2,
  "SO₂": -296.8, "SO₃": -395.7, "CO": -110.5, "Fe₂O₃": -824.2, "Al₂O₃": -1675.7, "CaO": -635.1, "CaCO₃": -1206.9, "N₂O₄": 9.2, "O₂": 0,
};
type FRx = { eq: string; r: [string, number][]; p: [string, number][]; fuel?: [string, number] };
const FRXS: FRx[] = [
  { eq: "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)", r: [["CH₄", 1], ["O₂", 2]], p: [["CO₂", 1], ["H₂O(l)", 2]], fuel: ["CH₄", 16.04] },
  { eq: "C₂H₄(g) + 3 O₂(g) → 2 CO₂(g) + 2 H₂O(l)", r: [["C₂H₄", 1], ["O₂", 3]], p: [["CO₂", 2], ["H₂O(l)", 2]], fuel: ["C₂H₄", 28.05] },
  { eq: "C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)", r: [["C₃H₈", 1], ["O₂", 5]], p: [["CO₂", 3], ["H₂O(l)", 4]], fuel: ["C₃H₈", 44.10] },
  { eq: "2 SO₂(g) + O₂(g) → 2 SO₃(g)", r: [["SO₂", 2], ["O₂", 1]], p: [["SO₃", 2]] },
  { eq: "CaCO₃(s) → CaO(s) + CO₂(g)", r: [["CaCO₃", 1]], p: [["CaO", 1], ["CO₂", 1]] },
  { eq: "4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)", r: [["NH₃", 4], ["O₂", 5]], p: [["NO", 4], ["H₂O(g)", 6]] },
  { eq: "2 NO(g) + O₂(g) → 2 NO₂(g)", r: [["NO", 2], ["O₂", 1]], p: [["NO₂", 2]] },
  { eq: "Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g)", r: [["Fe₂O₃", 1], ["CO", 3]], p: [["CO₂", 3], ["Fe", 2]] },
  { eq: "N₂O₄(g) → 2 NO₂(g)", r: [["N₂O₄", 1]], p: [["NO₂", 2]] },
];
const hfOf = (s: string) => (s === "Fe" ? 0 : HF[s]!);
const formationEnthalpy = tpl("chem-enthalpy-formation", U6, (r) => {
  const x = r.pick(FRXS);
  const sum = (l: [string, number][]) => l.reduce((t, [s, c]) => t + c * hfOf(s), 0);
  const dH = sum(x.p) - sum(x.r);
  const all = x.p.concat(x.r);
  const names = all.filter(([s]) => s !== "O₂" && s !== "Fe");
  const data = names.map(([s]) => `${s} ${hfOf(s)}`).join(", ");
  const noCoef = x.p.reduce((t, [s]) => t + hfOf(s), 0) - x.r.reduce((t, [s]) => t + hfOf(s), 0);
  const addAll = sum(x.p) + sum(x.r);
  if (r.int(0, 1)) {
    const rev = x.p.map(([s, c]) => `${c > 1 ? c + " " : ""}${s}`).join(" + ");
    const back = x.r.map(([s, c]) => `${c > 1 ? c + " " : ""}${s}`).join(" + ");
    return made(
      `Using standard enthalpies of formation (kJ/mol) ${data}, what is ΔH° for the reverse of the reaction ${x.eq}, that is, ${rev} → ${back}? (ΔHf° of O₂(g) and Fe(s) is zero.)`,
      `${N(-dH, 1)} kJ`,
      [`${N(dH, 1)} kJ`, `${N(-noCoef, 1)} kJ`, `${N(addAll, 1)} kJ`],
      `The forward reaction has ΔH° = ${N(dH, 1)} kJ from products minus reactants, and reversing an equation changes the sign of ΔH, giving ${N(-dH, 1)} kJ. Leaving the sign unchanged or ignoring coefficients are the common errors.`,
    );
  }
  return made(
    `Using standard enthalpies of formation (kJ/mol) ${data}, what is ΔH° for ${x.eq}? (ΔHf° of O₂(g) and Fe(s) is zero.)`,
    `${N(dH, 1)} kJ`,
    [`${N(-dH, 1)} kJ`, `${N(noCoef, 1)} kJ`, `${N(addAll, 1)} kJ`],
    `ΔH° = Σ n ΔHf°(products) − Σ n ΔHf°(reactants) = (${N(sum(x.p), 1)}) − (${N(sum(x.r), 1)}) = ${N(dH, 1)} kJ. Reversing products and reactants flips the sign, ignoring coefficients changes the sum, and adding instead of subtracting mixes up the formula.`,
  );
});

const combustionHeat = tpl("chem-combustion-heat", U6, (r) => {
  const x = r.pick(FRXS.filter((f) => f.fuel));
  const sum = (l: [string, number][]) => l.reduce((t, [s, c]) => t + c * hfOf(s), 0);
  const dH = sum(x.p) - sum(x.r);
  const [fuel, M] = x.fuel!;
  const m = r.pick([2.00, 4.00, 5.00, 8.00, 10.0, 16.0, 25.0]);
  const q = (m / M) * -dH;
  return made(
    `The combustion ${x.eq} has ΔH° = ${N(dH, 1)} kJ per mole of ${fuel} burned. How much heat is released when ${N(m, 2)} g of ${fuel} (M = ${M} g/mol) burns completely?`,
    `${sg(q, 3)} kJ`,
    [`${sg(m * -dH, 3)} kJ`, `${sg((M / m) * -dH, 3)} kJ`, `${sg(-q, 3)} kJ absorbed`],
    `Moles burned = ${N(m, 2)}/${M} = ${sg(m / M, 3)} mol, and the heat released is ${sg(m / M, 3)} × ${N(-dH, 1)} = ${sg(q, 3)} kJ. Multiplying by grams, inverting the mole ratio, or calling the heat absorbed mixes up units or direction.`,
  );
});

const heatingCurve = tpl("chem-heating-curve", U6, (r) => {
  const m = r.pick([10.0, 20.0, 25.0, 40.0, 50.0, 100.0]);
  const t1 = -r.pick([5, 10, 15, 20, 30]);
  const t2 = r.pick([10, 20, 25, 40, 60, 80]);
  const q = (m * 2.09 * (0 - t1) + m * 334 + m * 4.18 * t2) / 1000;
  const noMelt = (m * 2.09 * (0 - t1) + m * 4.18 * t2) / 1000;
  const wrongC = (m * 4.18 * (0 - t1) + m * 334 + m * 4.18 * t2) / 1000;
  const noHeat = (m * 334) / 1000;
  return made(
    `How much heat is needed to convert ${N(m, 1)} g of ice at ${N(t1, 0)} °C into liquid water at ${t2} °C? (c of ice = 2.09 J/(g·°C), c of water = 4.18 J/(g·°C), ΔHfus = 334 J/g)`,
    `${sg(q, 3)} kJ`,
    [`${sg(noMelt, 3)} kJ`, `${sg(wrongC, 3)} kJ`, `${sg(noHeat, 3)} kJ`],
    `Total heat = warming the ice (${N(m * 2.09 * -t1 / 1000, 2)} kJ) + melting (${N((m * 334) / 1000, 2)} kJ) + warming the water (${N((m * 4.18 * t2) / 1000, 2)} kJ) = ${sg(q, 3)} kJ. Skipping the phase change, using the heat capacity of liquid water for the ice, or counting only melting leaves out part of the path.`,
  );
});

const metalCalorimetry = tpl("chem-metal-specific-heat", U6, (r) => {
  const mm = r.pick([25.0, 40.0, 50.0, 60.0, 75.0]);
  const mw = r.pick([50.0, 75.0, 100.0, 125.0, 150.0]);
  const tm = r.pick([95.0, 99.0, 100.0]);
  const tw = r.pick([20.0, 22.0, 24.0, 25.0]);
  const tf = tw + r.pick([2.4, 3.0, 3.6, 4.0, 5.2, 6.0]);
  const c = (mw * 4.18 * (tf - tw)) / (mm * (tm - tf));
  const metal = r.pick(["a copper alloy", "an unknown metal", "a lead sample", "a zinc sample", "a nickel bar"]);
  return made(
    `A ${N(mm, 1)} g piece of ${metal} at ${N(tm, 1)} °C is dropped into ${N(mw, 1)} g of water at ${N(tw, 1)} °C in an insulated cup. The final temperature is ${N(tf, 1)} °C. What is the specific heat of the metal? (c of water = 4.18 J/(g·°C); ignore the cup)`,
    `${N(c, 3)} J/(g·°C)`,
    [`${N((mm * 4.18 * (tf - tw)) / (mw * (tm - tf)), 3)} J/(g·°C)`, `${N((mw * 4.18 * (tf - tw)) / (mm * (tm - tw)), 3)} J/(g·°C)`, `${N((mw * 4.18) / mm, 3)} J/(g·°C)`],
    `Heat lost by the metal equals heat gained by the water: (${mm})(c)(${N(tm - tf, 1)}) = (${mw})(4.18)(${N(tf - tw, 1)}), so c = ${N(c, 3)} J/(g·°C). Swapping the masses, using the metal's change from the water's starting temperature, or ignoring the temperature changes each distort the balance.`,
  );
});

// ---------- Unit 7: equilibrium ----------

type Eq = { eq: string; r: [string, number][]; p: [string, number][]; dH: number; gasDn: number };
const EQS: Eq[] = [
  { eq: "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)", r: [["N₂", 1], ["H₂", 3]], p: [["NH₃", 2]], dH: -92, gasDn: -2 },
  { eq: "2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)", r: [["SO₂", 2], ["O₂", 1]], p: [["SO₃", 2]], dH: -198, gasDn: -1 },
  { eq: "H₂(g) + I₂(g) ⇌ 2 HI(g)", r: [["H₂", 1], ["I₂", 1]], p: [["HI", 2]], dH: -9, gasDn: 0 },
  { eq: "N₂O₄(g) ⇌ 2 NO₂(g)", r: [["N₂O₄", 1]], p: [["NO₂", 2]], dH: 57, gasDn: 1 },
  { eq: "PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", r: [["PCl₅", 1]], p: [["PCl₃", 1], ["Cl₂", 1]], dH: 87, gasDn: 1 },
  { eq: "2 NO(g) + O₂(g) ⇌ 2 NO₂(g)", r: [["NO", 2], ["O₂", 1]], p: [["NO₂", 2]], dH: -114, gasDn: -1 },
  { eq: "CO(g) + 2 H₂(g) ⇌ CH₃OH(g)", r: [["CO", 1], ["H₂", 2]], p: [["CH₃OH", 1]], dH: -91, gasDn: -2 },
  { eq: "CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)", r: [["CO", 1], ["H₂O", 1]], p: [["CO₂", 1], ["H₂", 1]], dH: -41, gasDn: 0 },
  { eq: "2 NH₃(g) ⇌ N₂(g) + 3 H₂(g)", r: [["NH₃", 2]], p: [["N₂", 1], ["H₂", 3]], dH: 92, gasDn: 2 },
  { eq: "CH₄(g) + H₂O(g) ⇌ CO(g) + 3 H₂(g)", r: [["CH₄", 1], ["H₂O", 1]], p: [["CO", 1], ["H₂", 3]], dH: 206, gasDn: 2 },
];
const expo = (x: number) => (x === 1 ? "" : sup(x));
const kexpr = (e: Eq, sym = "K") => `${sym}`;
void kexpr;
const quotient = (e: Eq, v: Record<string, number>) =>
  e.p.reduce((t, [s, c]) => t * v[s]! ** c, 1) / e.r.reduce((t, [s, c]) => t * v[s]! ** c, 1);
const conc = (r: ApRandom, e: Eq) => {
  const v: Record<string, number> = {};
  for (const [s] of [...e.r, ...e.p]) v[s] = r.pick([0.10, 0.20, 0.25, 0.40, 0.50, 0.80, 1.0, 1.5, 2.0]);
  return v;
};
const showConc = (e: Eq, v: Record<string, number>, unit: string) =>
  [...e.r, ...e.p].map(([s]) => `[${s}] = ${N(v[s]!, 2)} ${unit}`).join(", ");

const kcValue = tpl("chem-kc-value", U7, (r) => {
  const e = r.pick(EQS);
  const v = conc(r, e);
  const K = quotient(e, v);
  const inv = 1 / K;
  const noExp = e.p.reduce((t, [s]) => t * v[s]!, 1) / e.r.reduce((t, [s]) => t * v[s]!, 1);
  const sum = e.p.reduce((t, [s, c]) => t + c * v[s]!, 0) / e.r.reduce((t, [s, c]) => t + c * v[s]!, 0);
  return made(
    `At equilibrium at a fixed temperature, the reaction ${e.eq} has ${showConc(e, v, "M")}. What is the value of Kc?`,
    sg(K, 3),
    [sg(inv, 3), sg(noExp, 3), sg(sum, 3)],
    `Kc is the product of equilibrium concentrations raised to their coefficients divided by the reactants raised to theirs, which here gives ${sg(K, 3)}. Writing the reciprocal, leaving off the exponents, or adding concentrations does not follow the equilibrium expression.`,
  );
});

const qDirection = tpl("chem-q-direction", U7, (r) => {
  const e = r.pick(EQS);
  const v = conc(r, e);
  const Q = quotient(e, v);
  const K = Number((Q * r.pick([0.2, 0.25, 0.1, 5, 4, 10])).toPrecision(2));
  const ratio = Q / K;
  if (ratio > 0.5 && ratio < 2) throw new Error("close");
  const fwd = Q < K;
  const A = "The reaction proceeds in the forward direction, because Q < K.";
  const B = "The reaction proceeds in the reverse direction, because Q > K.";
  const C2 = "The reaction proceeds in the forward direction, because Q > K.";
  const D = "The reaction proceeds in the reverse direction, because Q < K.";
  return made(
    `For ${e.eq}, K = ${sg(K, 2)} at the temperature of the experiment. A mixture is prepared with ${showConc(e, v, "M")}. Which statement is correct?`,
    fwd ? A : B,
    fwd ? [B, C2, D] : [A, C2, D],
    `The reaction quotient is Q = ${sg(Q, 3)}, which is ${fwd ? "smaller" : "larger"} than K = ${sg(K, 2)}, so the system shifts ${fwd ? "toward the products" : "toward the reactants"} until Q equals K. Pairing a direction with the wrong inequality reverses the logic of Q versus K.`,
  );
});

const kpValue = tpl("chem-kp-value", U7, (r) => {
  const e = r.pick(EQS);
  const v: Record<string, number> = {};
  for (const [s] of [...e.r, ...e.p]) v[s] = r.pick([0.10, 0.20, 0.40, 0.50, 0.80, 1.0, 2.0, 4.0]);
  const Kp = quotient(e, v);
  const noExp = e.p.reduce((t, [s]) => t * v[s]!, 1) / e.r.reduce((t, [s]) => t * v[s]!, 1);
  return made(
    `At 500 K the reaction ${e.eq} is at equilibrium with partial pressures ${[...e.r, ...e.p].map(([s]) => `P(${s}) = ${N(v[s]!, 2)} atm`).join(", ")}. What is Kp?`,
    sg(Kp, 3),
    [sg(1 / Kp, 3), sg(noExp, 3), sg(Kp * RL * 500, 3)],
    `Kp uses equilibrium partial pressures raised to the coefficients, products over reactants, and equals ${sg(Kp, 3)} here. Inverting the expression, dropping exponents, or multiplying by RT applies the wrong relationship.`,
  );
});

const iceDecomp = tpl("chem-ice-decomposition", U7, (r) => {
  const x = r.pick([0.05, 0.10, 0.20, 0.30, 0.40]);
  const a = r.pick([0.50, 1.00, 0.80, 0.60, 2.00]);
  if (a <= x * 1.5) throw new Error("small");
  const K = (x * x) / (a - x);
  if (Math.abs(K * 1000 - Math.round(K * 1000)) > 1e-9) throw new Error("not clean");
  const sp = r.pick([["PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", "PCl₃"], ["SO₂Cl₂(g) ⇌ SO₂(g) + Cl₂(g)", "Cl₂"], ["COCl₂(g) ⇌ CO(g) + Cl₂(g)", "CO"]]);
  return made(
    `A rigid container holds ${N(a, 2)} M of the reactant only, and the system ${sp[0]} comes to equilibrium with K = ${sg(K, 3)}. What is the equilibrium concentration of ${sp[1]}?`,
    `${N(x, 2)} M`,
    [`${N(a - x, 2)} M`, `${N(2 * x, 2)} M`, `${N(Math.sqrt(K), 2)} M`],
    `Setting up the ICE table gives x²/(${N(a, 2)} − x) = ${sg(K, 3)}, and x = ${N(x, 2)} M satisfies it, so each product is ${N(x, 2)} M. The reactant remainder, double the change, or √K each misreport a different table entry.`,
  );
});

const iceDimer = tpl("chem-ice-equal-initial", U7, (r) => {
  const [rr, a] = r.pick<[number, number]>([[4, 0.60], [2, 0.40], [1, 0.30], [0.5, 0.50], [3, 0.50], [2, 0.80], [1, 0.60], [4, 0.30], [3, 1.00], [0.5, 1.00]]);
  const K = rr * rr;
  const x = (rr * a) / (2 + rr);
  const ef = 2 * x;
  const sp = r.pick([["H₂(g) + I₂(g) ⇌ 2 HI(g)", "HI"], ["H₂(g) + Br₂(g) ⇌ 2 HBr(g)", "HBr"], ["N₂(g) + O₂(g) ⇌ 2 NO(g)", "NO"]]);
  same((ef * ef) / ((a - x) * (a - x)), K, 1e-9);
  return made(
    `A rigid vessel initially holds ${N(a, 2)} M of each reactant and no product. For ${sp[0]}, K = ${sg(K, 3)} at the temperature used. What is the equilibrium concentration of ${sp[1]}?`,
    `${N(ef, 2)} M`,
    [`${N(x, 2)} M`, `${N(a - x, 2)} M`, `${N(a * 2, 2)} M`],
    `With changes of −x for each reactant and +2x for the product, K = (2x)²/(${N(a, 2)} − x)² = ${sg(K, 3)}, giving x = ${N(x, 2)} M and [${sp[1]}] = 2x = ${N(ef, 2)} M. Reporting x itself, the reactant concentration, or the total starting amount skips the stoichiometric factor of two.`,
  );
});

const KSP: [string, number, string][] = [
  ["AgCl", 1, "MX"], ["BaSO₄", 1, "MX"], ["CaCO₃", 1, "MX"], ["PbI₂", 4, "MX₂"], ["CaF₂", 4, "MX₂"], ["Mg(OH)₂", 4, "MX₂"], ["Ag₂CrO₄", 4, "M₂X"], ["Al(OH)₃", 27, "MX₃"], ["Ca₃(PO₄)₂", 108, "M₃X₂"],
];
const kspFromS = tpl("chem-ksp-from-solubility", U7, (r) => {
  const [salt, factor, kind] = r.pick(KSP);
  const exp = kind === "MX" ? 2 : kind === "M₃X₂" ? 5 : kind === "MX₃" ? 4 : 3;
  const s = r.pick([1.0, 1.4, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0]) * 10 ** r.pick([-3, -4, -5, -6]);
  const ksp = factor * s ** exp;
  const wrong1 = s ** exp;
  const wrong2 = s * factor;
  const wrong3 = s ** 2;
  return made(
    `The molar solubility of ${salt} in pure water at 25 °C is ${sci(s, 1)} mol/L. What is Ksp for ${salt}?`,
    sci(ksp, 2),
    [sci(wrong1, 2), sci(wrong2, 2), sci(wrong3, 2)],
    `Dissolving ${salt} gives ion concentrations that are multiples of the solubility s, so Ksp = ${factor === 1 ? "" : `${factor}`}s^${exp} = ${sci(ksp, 2)}. Skipping the stoichiometric factor, multiplying instead of exponentiating, or squaring regardless of the formula each misbuild the expression.`,
  );
});

const solFromKsp = tpl("chem-solubility-from-ksp", U7, (r) => {
  const [salt, factor, kind] = r.pick(KSP.filter(([, , k]) => k !== "M₃X₂"));
  const exp = kind === "MX" ? 2 : kind === "MX₃" ? 4 : 3;
  const s = r.pick([1.0, 2.0, 3.0, 5.0]) * 10 ** r.pick([-3, -4, -5]);
  const ksp = Number((factor * s ** exp).toPrecision(3));
  const key = (ksp / factor) ** (1 / exp);
  const wrongA = ksp ** (1 / exp);
  const wrongB = Math.sqrt(ksp / factor);
  const wrongC = ksp / factor;
  return made(
    `${salt} has Ksp = ${sci(ksp, 2)} at 25 °C. What is its molar solubility in pure water?`,
    `${sci(key, 2)} M`,
    [`${sci(wrongA, 2)} M`, `${sci(wrongB, 2)} M`, `${sci(wrongC, 2)} M`],
    `With Ksp = ${factor === 1 ? "" : `${factor}`}s^${exp}, s = (Ksp/${factor})^(1/${exp}) = ${sci(key, 2)} M. Using the root of Ksp alone, a square root for every salt type, or no root at all misapplies the stoichiometry.`,
  );
});

const precipitate = tpl("chem-precipitation-q", U7, (r) => {
  const [salt, ksp, ncat, nan, cat, an] = r.pick<[string, number, number, number, string, string]>([
    ["AgCl", 1.8e-10, 1, 1, "Ag⁺", "Cl⁻"], ["BaSO₄", 1.1e-10, 1, 1, "Ba²⁺", "SO₄²⁻"], ["PbI₂", 7.1e-9, 1, 2, "Pb²⁺", "I⁻"], ["CaF₂", 3.9e-11, 1, 2, "Ca²⁺", "F⁻"],
  ]);
  const grid = [1, 2, 5].flatMap((m) => [-5, -4, -3, -2].map((e) => m * 10 ** e));
  const c1 = r.pick(grid);
  const c2 = r.pick(grid);
  const Q = (c1 / 2) ** ncat * (c2 / 2) ** nan;
  const trap = c1 ** ncat * c2 ** nan;
  const ppt = Q > ksp * 4;
  const none = Q < ksp / 4 && trap > ksp * 1.5;
  if (!ppt && !none) throw new Error("not decisive");
  const A = "Yes; Q is greater than Ksp after the solutions are mixed and diluted.";
  const B = "No; Q is less than Ksp after the solutions are mixed and diluted.";
  const C2 = ppt ? "No; a precipitate forms only when Q equals Ksp exactly." : "Yes; the concentrations before mixing give a value of Q greater than Ksp.";
  const D = ppt ? "No; both ions come from soluble starting solutions, so no combination can precipitate." : "Yes; a precipitate forms whenever two ionic solutions are mixed.";
  return made(
    `Equal volumes of ${sci(c1, 1)} M ${cat} solution and ${sci(c2, 1)} M ${an} solution are mixed at 25 °C. Ksp for ${salt} is ${sci(ksp, 2)}. Does a precipitate form?`,
    ppt ? A : B,
    ppt ? [B, C2, D] : [A, C2, D],
    `Mixing equal volumes halves each concentration, so Q = ${sci(Q, 2)} compared with Ksp = ${sci(ksp, 2)}, and ${ppt ? "Q exceeds Ksp so a precipitate forms" : "Q is below Ksp so no precipitate forms"}. Using the concentrations before mixing is the common dilution error.`,
  );
});

const PERT = [
  { t: "Adding more of a reactant", eff: () => 1 },
  { t: "Removing some of the product as it forms", eff: () => 1 },
  { t: "Adding more of the product", eff: () => -1 },
  { t: "Adding a catalyst", eff: () => 0 },
  { t: "Adding argon gas at constant volume", eff: () => 0 },
  { t: "Increasing the temperature", eff: (e: Eq) => (e.dH > 0 ? 1 : -1) },
  { t: "Decreasing the temperature", eff: (e: Eq) => (e.dH > 0 ? -1 : 1) },
  { t: "Compressing the mixture into a smaller volume", eff: (e: Eq) => (e.gasDn < 0 ? 1 : e.gasDn > 0 ? -1 : 0) },
  { t: "Expanding the mixture into a larger volume", eff: (e: Eq) => (e.gasDn > 0 ? 1 : e.gasDn < 0 ? -1 : 0) },
];
const leChatelier = tpl("chem-le-chatelier", U7, (r) => {
  const e = r.pick(EQS);
  const useReactant = r.int(0, 1) === 1;
  const target = useReactant ? r.pick(e.r)[0] : r.pick(e.p)[0];
  const sgn = useReactant ? -1 : 1;
  const pos = PERT.filter((p) => p.eff(e) === sgn);
  const neg = PERT.filter((p) => p.eff(e) !== sgn);
  if (pos.length === 0) throw new Error("none");
  const key = r.pick(pos).t;
  const wrong = r.shuffle(neg).slice(0, 3).map((p) => p.t);
  const heat = e.dH > 0 ? "endothermic" : "exothermic";
  return made(
    `The reaction ${e.eq} is ${heat} (ΔH = ${signed(e.dH)} kJ). Which change, applied to the system at equilibrium, ${useReactant ? "decreases" : "increases"} the amount of ${target} at the new equilibrium?`,
    key,
    wrong as [string, string, string],
    `For this ${heat} reaction with ${e.gasDn === 0 ? "no change" : e.gasDn < 0 ? "fewer moles of gas on the product side" : "more moles of gas on the product side"}, the stated change shifts the equilibrium toward the products, while a catalyst or an inert gas at constant volume does not move the position. The other changes shift toward reactants or leave it unchanged.`,
  );
});

// ---------- Unit 8: acids and bases ----------

const STRONG: [string, number, boolean][] = [["HCl", 1, true], ["HNO₃", 1, true], ["HBr", 1, true], ["NaOH", 1, false], ["KOH", 1, false], ["Ba(OH)₂", 2, false], ["Ca(OH)₂", 2, false], ["HClO₄", 1, true]];
const strongPh = tpl("chem-strong-ph", U8, (r) => {
  const [s, n, acid] = r.pick(STRONG);
  const c = r.pick([1, 2, 5, 4, 8, 3]) * 10 ** r.pick([-4, -3, -2, -1]);
  const h = acid ? c * n : 1e-14 / (c * n);
  const pH = -Math.log10(h);
  const wrong1 = acid ? 14 - pH : 14 - pH;
  const wrong2 = acid ? -Math.log10(c * 2) : -Math.log10(c);
  const wrong3 = acid ? pH + 0.3 : 14 + Math.log10(c);
  const kind = acid ? "acid" : "base";
  return made(
    `What is the pH of a ${sci(c, 1)} M ${s} solution at 25 °C? (${s} is a strong ${kind}${n === 2 ? " that releases two hydroxide ions per formula unit" : ""}.)`,
    N(pH, 2),
    [N(wrong1, 2), N(acid ? wrong2 : wrong2, 2), N(wrong3, 2)],
    acid
      ? `Complete ionization gives [H⁺] = ${sci(c, 1)} M, so pH = −log(${sci(c, 1)}) = ${N(pH, 2)}. Reporting the pOH, or adjusting for a hydroxide count that does not apply, gives another value.`
      : `Complete dissociation gives [OH⁻] = ${sci(c * n, 2)} M, so pOH = ${N(-Math.log10(c * n), 2)} and pH = 14 − pOH = ${N(pH, 2)}. Reporting the pOH as the pH, or missing a factor from the formula, changes the result.`,
  );
});

const WA: [string, number][] = [["acetic acid", 1.8e-5], ["hydrofluoric acid", 6.8e-4], ["formic acid", 1.8e-4], ["benzoic acid", 6.3e-5], ["nitrous acid", 4.5e-4], ["hypochlorous acid", 3.0e-8], ["propanoic acid", 1.3e-5]];
const weakAcidPh = tpl("chem-weak-acid-ph", U8, (r) => {
  const [a, ka] = r.pick(WA);
  const c = r.pick([0.050, 0.10, 0.20, 0.50, 1.0, 0.010]);
  const x = Math.sqrt(ka * c);
  const pH = -Math.log10(x);
  return made(
    `What is the pH of a ${sg(c, 2)} M solution of ${a} (Ka = ${sci(ka, 1)})? Assume x is small compared with the initial concentration.`,
    N(pH, 2),
    [N(-Math.log10(c), 2), N(-Math.log10(ka), 2), N(-Math.log10(ka * c), 2)],
    `With Ka = x²/(${sg(c, 2)}), [H⁺] = √(Ka·C) = ${sci(x, 2)} M, so pH = ${N(pH, 2)}. Treating the acid as strong, setting pH equal to pKa, or using Ka·C without the square root gives the other values.`,
  );
});

const WB: [string, number][] = [["ammonia", 1.8e-5], ["methylamine", 4.4e-4], ["ethylamine", 5.6e-4], ["pyridine", 1.7e-9], ["hydrazine", 1.3e-6]];
const weakBasePh = tpl("chem-weak-base-ph", U8, (r) => {
  const [b, kb] = r.pick(WB);
  const c = r.pick([0.050, 0.10, 0.20, 0.50, 1.0, 0.010]);
  const x = Math.sqrt(kb * c);
  const pOH = -Math.log10(x);
  const pH = 14 - pOH;
  return made(
    `What is the pH of a ${sg(c, 2)} M solution of ${b} (Kb = ${sci(kb, 1)}) at 25 °C? Assume the extent of ionization is small.`,
    N(pH, 2),
    [N(pOH, 2), N(14 + Math.log10(c), 2), N(-Math.log10(c), 2)],
    `The hydroxide concentration is √(Kb·C) = ${sci(x, 2)} M, so pOH = ${N(pOH, 2)} and pH = 14 − pOH = ${N(pH, 2)}. Reporting the pOH, treating the base as strong, or reading the concentration as an acid concentration each ignore the weak-base setup.`,
  );
});

const KA_MORE: [string, number][] = [...WA, ["lactic acid", 1.4e-4], ["chloroacetic acid", 1.4e-3], ["hydrocyanic acid", 6.2e-10], ["phenol", 1.3e-10], ["butanoic acid", 1.5e-5], ["hypobromous acid", 2.3e-9], ["trichloroacetic acid", 0.22]];
const kaKb = tpl("chem-ka-kb", U8, (r) => {
  if (r.int(0, 2) === 0) {
    const [b, kb] = r.pick(WB);
    const ka = 1e-14 / kb;
    return made(
      `What is Ka for the conjugate acid of ${b} (Kb = ${sci(kb, 1)}) at 25 °C?`,
      sci(ka, 2),
      [sci(1 / kb, 2), sci(kb * 1e-14, 2), sci(Math.sqrt(1e-14 * kb), 2)],
      `Ka·Kb = Kw = 1.0 × 10⁻¹⁴ for a conjugate pair, so Ka = 1.0 × 10⁻¹⁴/${sci(kb, 1)} = ${sci(ka, 2)}. A reciprocal, a product with Kw, or a square root misuses the relationship.`,
    );
  }
  const [a, ka] = r.pick(KA_MORE.filter(([, k]) => k < 0.1));
  const kb = 1e-14 / ka;
  return made(
    `What is Kb for the conjugate base of ${a} (Ka = ${sci(ka, 1)}) at 25 °C?`,
    sci(kb, 2),
    [sci(1 / ka, 2), sci(ka * 1e-14, 2), sci(Math.sqrt(1e-14 * ka), 2)],
    `Conjugate acid-base pairs obey Ka·Kb = Kw = 1.0 × 10⁻¹⁴, so Kb = 1.0 × 10⁻¹⁴/${sci(ka, 1)} = ${sci(kb, 2)}. Taking a reciprocal, multiplying by Kw, or using a square root misuses the relationship.`,
  );
});

const BUF: [string, number][] = [["acetic acid / acetate", 4.74], ["formic acid / formate", 3.74], ["benzoic acid / benzoate", 4.20], ["hypochlorous acid / hypochlorite", 7.46], ["ammonium / ammonia", 9.25], ["hydrofluoric acid / fluoride", 3.17]];
const buffer = tpl("chem-henderson", U8, (r) => {
  const [pair, pka] = r.pick(BUF);
  const [nb, na] = r.pick<[number, number]>([[0.20, 0.10], [0.10, 0.20], [0.40, 0.10], [0.10, 0.40], [0.30, 0.15], [0.05, 0.20], [0.50, 0.10], [0.10, 0.50], [0.60, 0.20], [0.25, 0.50]]);
  const pH = pka + Math.log10(nb / na);
  const [conjB, conjA] = pair.includes("ammonium") ? ["ammonia", "ammonium"] : [pair.split(" / ")[1]!, pair.split(" / ")[0]!];
  return made(
    `A buffer is made from ${N(nb, 2)} mol of ${conjB} and ${N(na, 2)} mol of ${conjA} in 1.00 L of solution. The pKa of the weak acid is ${N(pka, 2)}. What is the pH of the buffer?`,
    N(pH, 2),
    [N(pka - Math.log10(nb / na), 2), N(pka, 2), N(14 - pH, 2)],
    `The Henderson–Hasselbalch equation gives pH = pKa + log([base]/[acid]) = ${N(pka, 2)} + log(${N(nb, 2)}/${N(na, 2)}) = ${N(pH, 2)}. Inverting the ratio, reporting pKa alone, or reporting pOH are the usual slips.`,
  );
});

const bufferAcid = tpl("chem-buffer-addition", U8, (r) => {
  const [pair, pka] = r.pick(BUF.slice(0, 3));
  const nb = r.pick([0.20, 0.30, 0.40, 0.50]);
  const na = r.pick([0.20, 0.30, 0.40, 0.50]);
  const add = r.pick([0.020, 0.040, 0.050, 0.060, 0.100]);
  if (nb - add <= 0.05) throw new Error("exhausted");
  const pH = pka + Math.log10((nb - add) / (na + add));
  const [conjB, conjA] = [pair.split(" / ")[1]!, pair.split(" / ")[0]!];
  const before = pka + Math.log10(nb / na);
  return made(
    `A buffer contains ${N(nb, 2)} mol of ${conjB} and ${N(na, 2)} mol of ${conjA} (pKa = ${N(pka, 2)}) in 1.00 L. What is the pH after ${N(add, 3)} mol of HCl is added, with no change in volume?`,
    N(pH, 2),
    [N(before, 2), N(pka + Math.log10((nb + add) / (na - add)), 2), N(pka + Math.log10((nb - add) / na), 2)],
    `Strong acid converts ${N(add, 3)} mol of the conjugate base into the weak acid, giving ${N(nb - add, 3)} mol base and ${N(na + add, 3)} mol acid, so pH = ${N(pka, 2)} + log(${N(nb - add, 3)}/${N(na + add, 3)}) = ${N(pH, 2)}. Leaving the pH unchanged, reversing the stoichiometry, or ignoring the acid formed gives a different value.`,
  );
});

const titrationVolume = tpl("chem-titration-equivalence", U8, (r) => {
  const ca = r.pick([0.050, 0.100, 0.150, 0.200, 0.250]);
  const va = r.pick([20.0, 25.0, 30.0, 40.0, 50.0]);
  const cb = r.pick([0.100, 0.200, 0.250, 0.400, 0.500]);
  const veq = (ca * va) / cb;
  const acid = r.pick(["HCl", "HNO₃", "CH₃COOH", "HCOOH", "HBr"]);
  return made(
    `A ${N(va, 1)} mL sample of ${sg(ca, 3)} M ${acid} is titrated with ${sg(cb, 3)} M NaOH. What volume of NaOH is needed to reach the equivalence point?`,
    `${N(veq, 1)} mL`,
    [`${N((cb * va) / ca, 1)} mL`, `${N(va + veq, 1)} mL`, `${N(ca * cb * va, 1)} mL`],
    `Equivalence requires equal moles of acid and base, so V = (${sg(ca, 3)})(${N(va, 1)})/${sg(cb, 3)} = ${N(veq, 1)} mL. Inverting the concentrations, adding the sample volume, or multiplying all three values misses the mole balance.`,
  );
});

const halfEquivalence = tpl("chem-half-equivalence", U8, (r) => {
  const pH = r.pick([3.12, 3.74, 4.20, 4.74, 4.87, 5.05, 6.35, 7.46]);
  const ka = 10 ** -pH;
  const sp = r.pick(["a monoprotic weak acid HA", "an unknown weak acid", "a weak organic acid", "a newly synthesized weak acid"]);
  return made(
    `${sp[0]!.toUpperCase()}${sp.slice(1)} is titrated with NaOH. The pH measured after exactly half of the volume needed for equivalence has been added is ${N(pH, 2)}. What is Ka of the acid?`,
    sci(ka, 2),
    [sci(1e-14 / ka, 2), sci(ka * ka, 2), sci(Math.sqrt(ka), 2)],
    `At the half-equivalence point [HA] = [A⁻], so pH = pKa and Ka = 10^−${N(pH, 2)} = ${sci(ka, 2)}. Using Kw/Ka, the pOH, or a square root misidentifies which quantity the half-equivalence pH gives.`,
  );
});

const equivalencePh = tpl("chem-weak-acid-equivalence-ph", U8, (r) => {
  const [a, ka] = r.pick(WA.slice(0, 5));
  const c = r.pick([0.10, 0.20, 0.050]);
  const cSalt = c / 2;
  const kb = 1e-14 / ka;
  const pH = 14 + Math.log10(Math.sqrt(kb * cSalt));
  return made(
    `${N(25, 0)} mL of ${sg(c, 2)} M ${a} (Ka = ${sci(ka, 1)}) is titrated with an equal-concentration NaOH solution to the equivalence point. The conjugate base is at ${sg(cSalt, 2)} M. What is the pH at equivalence?`,
    N(pH, 2),
    ["7.00", N(-0.5 * Math.log10(ka) + 0, 2), N(14 - pH, 2)],
    `At equivalence only the conjugate base remains, so [OH⁻] = √(Kb·C) = √((${sci(kb, 2)})(${sg(cSalt, 2)})), giving pOH ≈ ${N(14 - pH, 2)} and pH = ${N(pH, 2)}. A weak-acid titration ends above 7 because the conjugate base hydrolyzes water, and reporting pOH instead confuses the scales.`,
  );
});

const percentIon = tpl("chem-percent-ionization", U8, (r) => {
  const [a, ka] = r.pick(WA.slice(0, 5));
  const c = r.pick([0.010, 0.050, 0.10, 0.50, 1.0]);
  const x = Math.sqrt(ka * c);
  const pct = (x / c) * 100;
  return made(
    `A ${sg(c, 2)} M solution of ${a} (Ka = ${sci(ka, 1)}) ionizes only slightly. What percent of the acid is ionized?`,
    `${sg(pct, 3)}%`,
    [`${sg(x * 100, 3)}%`, `${sg((ka / c) * 100, 3)}%`, `${sg(Math.sqrt(ka) * 100, 3)}%`],
    `The ionized concentration is x = √(Ka·C) = ${sci(x, 2)} M, and percent ionization is x/C × 100 = ${sg(pct, 3)}%. Reporting x itself as a percentage, or using Ka/C, forgets one step of the calculation.`,
  );
});

// ---------- Unit 9: thermodynamics and electrochemistry ----------

const gibbs = tpl("chem-delta-g", U9, (r) => {
  const dH = r.pick([-120, -92, -58, -41, 35, 57, 90, 150, 180, 206]);
  const dS = r.pick([-200, -150, -100, -45, 30, 85, 120, 175, 250]);
  const T = r.pick([298, 350, 400, 500, 600, 800]);
  const dG = dH - (T * dS) / 1000;
  const rxn = r.pick(["the decomposition of a metal carbonate", "the formation of a gaseous hydrocarbon", "the dissolving of a salt", "an isomerization in the gas phase", "a metal-oxide reduction"]);
  return made(
    `For ${rxn}, ΔH° = ${signed(dH)} kJ/mol and ΔS° = ${signed(dS)} J/(mol·K). What is ΔG° at ${T} K?`,
    `${N(dG, 1)} kJ/mol`,
    [`${N(dH - T * dS, 0)} kJ/mol`, `${N(dH + (T * dS) / 1000, 1)} kJ/mol`, `${N(((dH * 1000 - T * dS) / 1000) / 1000, 3)} kJ/mol`],
    `ΔG° = ΔH° − TΔS° = ${dH} − (${T})(${dS}/1000) = ${N(dG, 1)} kJ/mol, with ΔS converted from J to kJ. Leaving ΔS in joules, adding the entropy term, or converting twice puts the answer far from the right size.`,
  );
});

const spontClass = tpl("chem-spontaneity-sign", U9, (r) => {
  const dH = r.pick([-80, -40, 25, 60, 110]);
  const dS = r.pick([-120, -60, 45, 95, 160]);
  const cases: Record<string, string> = {
    "Spontaneous at all temperatures": "−+",
    "Spontaneous only at low temperatures": "−−",
    "Spontaneous only at high temperatures": "++",
    "Nonspontaneous at all temperatures": "+−",
  };
  const code = `${dH < 0 ? "−" : "+"}${dS < 0 ? "−" : "+"}`;
  const key = Object.entries(cases).find(([, v]) => v === code)![0];
  const wrong = Object.keys(cases).filter((k) => k !== key) as [string, string, string];
  const extra = dH < 0 && dS < 0 ? `T < ${N((dH * 1000) / dS, 0)} K` : dH > 0 && dS > 0 ? `T > ${N((dH * 1000) / dS, 0)} K` : "";
  return made(
    `A reaction has ΔH° = ${signed(dH)} kJ/mol and ΔS° = ${signed(dS)} J/(mol·K). Which statement about its spontaneity is correct?`,
    key,
    wrong,
    `Since ΔG° = ΔH° − TΔS°, a ${dH < 0 ? "negative" : "positive"} ΔH° with a ${dS < 0 ? "negative" : "positive"} ΔS° gives the stated behavior${extra ? ` (the switch occurs near ${extra})` : ""}. Each sign combination fixes how ΔG° changes with temperature.`,
  );
});

const lnK = tpl("chem-lnk-from-dg", U9, (r) => {
  const dG = r.pick([-40, -30, -20, -10, -5, 5, 10, 20, 30, 50]);
  const T = r.pick([298, 350, 400, 500]);
  const lk = (-dG * 1000) / (R * T);
  return made(
    `A reaction has ΔG° = ${signed(dG)} kJ/mol at ${T} K. What is the value of ln K at this temperature? (R = 8.314 J/(mol·K))`,
    N(lk, 2),
    [N(-lk, 2), N((-dG) / (R * T), 4), N(lk / 2.303, 2)],
    `Using ΔG° = −RT ln K, ln K = −(${dG * 1000})/((8.314)(${T})) = ${N(lk, 2)}. Flipping the sign, leaving ΔG° in kilojoules, or converting to a base-10 logarithm gives a different number.`,
  );
});

const entropyBank: [string, boolean][] = [
  ["2 H₂O(l) → 2 H₂(g) + O₂(g)", true], ["N₂(g) + 3 H₂(g) → 2 NH₃(g)", false], ["CaCO₃(s) → CaO(s) + CO₂(g)", true], ["Ag⁺(aq) + Cl⁻(aq) → AgCl(s)", false],
  ["H₂O(l) → H₂O(g)", true], ["2 NO₂(g) → N₂O₄(g)", false], ["NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)", true], ["CO₂(g) → CO₂(s)", false],
  ["C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)", true], ["2 SO₂(g) + O₂(g) → 2 SO₃(g)", false],
  ["2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)", true], ["H₂O(g) → H₂O(l)", false], ["2 H₂(g) + O₂(g) → 2 H₂O(l)", false], ["NaCl(s) → Na⁺(aq) + Cl⁻(aq)", true], ["I₂(s) → I₂(g)", true], ["Mg(s) + Cl₂(g) → MgCl₂(s)", false],
];
const entropySign = tpl("chem-entropy-sign", U9, (r) => {
  const [rxn, pos] = r.pick(entropyBank);
  const alt = r.pick(["Increase", "Decrease"]);
  void alt;
  const key = pos ? "ΔS° > 0, because the products have more freedom of motion than the reactants." : "ΔS° < 0, because the products have less freedom of motion than the reactants.";
  const wrong: [string, string, string] = pos
    ? ["ΔS° < 0, because the products have less freedom of motion than the reactants.", "ΔS° = 0, because the number of atoms is conserved.", "ΔS° < 0, because the reaction is endothermic."]
    : ["ΔS° > 0, because the products have more freedom of motion than the reactants.", "ΔS° = 0, because the number of atoms is conserved.", "ΔS° > 0, because the reaction is exothermic."];
  return made(
    `What is the sign of ΔS° for ${rxn}?`,
    key,
    wrong,
    pos
      ? `The change creates more gas, more particles or a more dispersed state, so entropy increases. Conservation of atoms does not make the entropy change zero.`
      : `The change reduces the number of gas particles or forms a more ordered phase, so entropy decreases. The enthalpy of the reaction does not set the sign of ΔS°.`,
  );
});

const REDUCT: [string, string, number, number][] = [
  ["Zn²⁺ + 2 e⁻ → Zn", "Zn", -0.76, 2], ["Cu²⁺ + 2 e⁻ → Cu", "Cu", 0.34, 2], ["Ag⁺ + e⁻ → Ag", "Ag", 0.80, 1], ["Ni²⁺ + 2 e⁻ → Ni", "Ni", -0.25, 2],
  ["Mg²⁺ + 2 e⁻ → Mg", "Mg", -2.37, 2], ["Al³⁺ + 3 e⁻ → Al", "Al", -1.66, 3], ["Pb²⁺ + 2 e⁻ → Pb", "Pb", -0.13, 2], ["Fe³⁺ + e⁻ → Fe²⁺", "Fe²⁺", 0.77, 1],
  ["Sn²⁺ + 2 e⁻ → Sn", "Sn", -0.14, 2], ["Cr³⁺ + 3 e⁻ → Cr", "Cr", -0.74, 3],
];
function cellPair(r: ApRandom) {
  const i = r.int(0, REDUCT.length - 1);
  let j = r.int(0, REDUCT.length - 1);
  if (j === i) j = (j + 1) % REDUCT.length;
  const [hi, lo] = REDUCT[i]![2] > REDUCT[j]![2] ? [REDUCT[i]!, REDUCT[j]!] : [REDUCT[j]!, REDUCT[i]!];
  return { hi, lo, E: hi[2] - lo[2] };
}
const cellPassage = (hi: (typeof REDUCT)[number], lo: (typeof REDUCT)[number]) =>
  passageOf(`chem-cell-${hi[1]}-${lo[1]}`, "Standard reduction potentials", [`A galvanic cell is built from a ${hi[1]} half-cell and a ${lo[1]} half-cell, each with 1.00 M ions at 25 °C.`], {
    caption: "Standard reduction potentials",
    headers: ["Half-reaction", "E° (V)"],
    rows: [[hi[0], N(hi[2], 2)], [lo[0], N(lo[2], 2)]],
  });
const cellPotential = tpl("chem-cell-potential", U9, (r) => {
  const { hi, lo, E } = cellPair(r);
  return made(
    `Using the half-reaction data, what is E°cell for the galvanic cell made from these two half-cells?`,
    `${N(E, 2)} V`,
    [`${N(hi[2] + lo[2], 2)} V`, `${N(-E, 2)} V`, `${N(E * hi[3] * lo[3], 2)} V`],
    `The cell potential is E°cathode − E°anode = ${N(hi[2], 2)} − (${N(lo[2], 2)}) = ${N(E, 2)} V, with the more positive half-reaction as the reduction. Adding the potentials, reversing the order, or scaling by electron numbers mishandles an intensive quantity.`,
    cellPassage(hi, lo),
  );
});

const lcm = (a: number, b: number): number => {
  for (let k = Math.max(a, b); ; k += Math.max(a, b)) if (k % a === 0 && k % b === 0) return k;
};
const deltaGFromE = tpl("chem-delta-g-from-e", U9, (r) => {
  const { hi, lo, E } = cellPair(r);
  const n = lcm(hi[3], lo[3]);
  const dG = (-n * F * E) / 1000;
  return made(
    `For the cell built from these half-cells, what is ΔG° for the balanced cell reaction (electrons transferred = ${n})? (F = 96,485 C/mol)`,
    `${N(dG, 0)} kJ`,
    [`${N(-dG, 0)} kJ`, `${N((-F * E) / 1000, 0)} kJ`, `${N(dG * 1000, 0)} kJ`],
    `E°cell = ${N(E, 2)} V and ${n} electrons are transferred, so ΔG° = −nFE° = −(${n})(96,485)(${N(E, 2)})/1000 = ${N(dG, 0)} kJ. Dropping the electron count, flipping the sign, or leaving the answer in joules changes the result.`,
    cellPassage(hi, lo),
  );
});

const nernst = tpl("chem-nernst", U9, (r) => {
  const { hi, lo, E } = cellPair(r);
  const n = lcm(hi[3], lo[3]);
  const k = r.pick([-3, -2, -1, 1, 2, 3]);
  const En = E - (0.0592 / n) * k;
  return made(
    `At 25 °C the cell made from these half-cells (n = ${n}) operates with a reaction quotient Q = 10${sup(k)}. Using E = E° − (0.0592/n) log Q, what is Ecell?`,
    `${N(En, 3)} V`,
    [`${N(E + (0.0592 / n) * k, 3)} V`, `${N(E - 0.0592 * k, 3)} V`, `${N(E, 3)} V`],
    `With log Q = ${k}, E = ${N(E, 2)} − (0.0592/${n})(${k}) = ${N(En, 3)} V. A Q greater than 1 lowers the potential and a Q less than 1 raises it; ignoring n, flipping the sign, or using E° ignores part of the Nernst equation.`,
    cellPassage(hi, lo),
  );
});

const ELECTRO: [string, number, number][] = [["silver", 1, 107.9], ["copper", 2, 63.55], ["nickel", 2, 58.69], ["zinc", 2, 65.38], ["aluminum", 3, 26.98], ["chromium", 3, 52.00]];
const electrolysis = tpl("chem-electrolysis-mass", U9, (r) => {
  const [metal, n, M] = r.pick(ELECTRO);
  const I = r.pick([1.00, 2.00, 4.00, 5.00]);
  const t = 965 * r.pick([1, 2, 3, 5, 10, 15, 20]) / (I >= 4 ? 2 : 1);
  const molE = (I * t) / F;
  const m = (molE / n) * M;
  return made(
    `A current of ${N(I, 2)} A passes through a molten ${metal} salt (${metal} ions carry a ${n}+ charge) for ${t} s. What mass of ${metal} is deposited? (F = 96,485 C/mol)`,
    `${sg(m, 3)} g`,
    [`${sg(molE * M, 3)} g`, `${sg(m * n * n, 3)} g`, `${sg(m / 1000, 3)} g`],
    `Charge = ${N(I, 2)} × ${t} = ${sg(I * t, 4)} C, which is ${sg(molE, 3)} mol of electrons; dividing by ${n} electrons per ion gives the moles of metal, and multiplying by ${M} g/mol gives ${sg(m, 3)} g. Skipping the electrons-per-ion factor, applying it twice, or leaving out F gives the wrong mass.`,
  );
});

// ---------- written items ----------

type Written = ApBank["mcq"][number];
let writtenCount = 0;
const PAD: Record<string, string> = {"pes-3p-lower":" and is shielded more strongly by the inner electrons","pes-neighbor":", because chlorine has a smaller nuclear charge than sulfur","nocl-mech":", so the observed second-order dependence on NO could not arise","tit-species":", even after most of it has reacted with the added hydroxide","tit-ph7":" in solution because the equivalence volume was overshot","tit-indicator":", the range of the initial acidic region of the curve","cup-sign":" by 4.4 °C when the salt dissolved","cup-error":" because heat from the room adds to the cooling","cup-scale":", because twice as much salt dissolves in the same water","zncu-bridge":" through the solution so that current can flow through the cell","bp-ethanol":", which allow its molecules to stack together more tightly in the liquid","bp-propane":" because its oxygen atom holds a partial negative charge that attracts nearby hydrogens","bp-propanal":" attached to the carbon next to the oxygen","ms-nonint":" that vary from one atom of the element to the next in a way the periodic table averages","cal-lambda":", so no other wavelength could be used to make the measurement"};
/** One written item; the key sits in a position that rotates so no slot is favored. */
function W(
  id: string,
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Written {
  const at = (writtenCount++ * 3 + 1) % 4;
  const choices = [...wrong];
  const extra = PAD[id];
  if (extra) choices[0] = choices[0]!.replace(/\.$/, `${extra}.`);
  choices.splice(at, 0, key);
  return { id: `chem-${id}`, skill, prompt, choices, answer: at, explanation, ...(passage ? { passage } : {}) };
}

// --- set: photoelectron spectrum ---
const pesPassage = passageOf(
  "chem-set-pes-x",
  "Photoelectron spectrum of element X",
  ["A photoelectron spectrum was recorded for a neutral gaseous atom of element X. The table lists each peak, with its binding energy and the relative number of electrons it represents."],
  {
    caption: "Photoelectron spectrum data for element X",
    headers: ["Peak", "Binding energy (MJ/mol)", "Relative number of electrons"],
    rows: [["1", "239", "2"], ["2", "22.7", "2"], ["3", "18.5", "6"], ["4", "2.72", "2"], ["5", "1.50", "4"]],
  },
);
const SET_PES = [
  W("pes-identity", U1, "Which element is X?", "Sulfur", ["Chlorine", "Phosphorus", "Argon"], "The peaks account for 2 + 2 + 6 + 2 + 4 = 16 electrons, so the neutral atom has atomic number 16, which is sulfur. The ground-state configuration 1s² 2s² 2p⁶ 3s² 3p⁴ matches the peak heights.", pesPassage),
  W("pes-3s", U1, "Which subshell produces peak 4?", "3s", ["2p", "3p", "2s"], "Peak 4 holds two electrons at a much lower binding energy than the 2p peak, so it comes from the valence 3s subshell. Outer electrons are held less tightly than inner-shell electrons.", pesPassage),
  W("pes-3p-lower", U1, "Why is the binding energy of peak 5 lower than that of peak 4?", "A 3p electron is, on average, farther from the nucleus and more shielded than a 3s electron, so it is held less strongly.", ["A 3p electron is closer to the nucleus than a 3s electron, so it is easier to remove.", "The 3p subshell contains more electrons, so each electron has a greater nuclear charge.", "The 3p electrons are attracted by a different nuclear charge than the 3s electrons."], "Within the same shell, s electrons penetrate closer to the nucleus than p electrons, so p electrons feel a smaller effective nuclear charge and need less energy to remove.", pesPassage),
  W("pes-neighbor", U1, "A spectrum of a neutral atom of chlorine would differ from this one by which feature?", "The last peak would represent five electrons, and every peak would sit at a somewhat higher binding energy.", ["The last peak would represent three electrons, and every peak would sit at a lower binding energy.", "There would be one more peak, because chlorine has an additional subshell.", "The peaks would be in the same positions, because both atoms are in period 3."], "Chlorine has one more proton and one more 3p electron than sulfur, so the 3p peak holds five electrons while the larger nuclear charge raises every binding energy.", pesPassage),
];

// --- set: initial-rate experiment ---
const nocl = passageOf(
  "chem-set-nocl",
  "Rate of the reaction of nitric oxide with chlorine",
  ["The reaction 2 NO(g) + Cl₂(g) → 2 NOCl(g) was studied at 263 K by measuring the initial rate for several mixtures of reactants."],
  {
    caption: "Initial rates for 2 NO + Cl₂ → 2 NOCl",
    headers: ["Experiment", "[NO] (M)", "[Cl₂] (M)", "Initial rate (M/s)"],
    rows: [["1", "0.10", "0.10", "2.0 × 10⁻³"], ["2", "0.20", "0.10", "8.0 × 10⁻³"], ["3", "0.10", "0.20", "4.0 × 10⁻³"], ["4", "0.30", "0.10", "1.8 × 10⁻²"]],
  },
);
const SET_NOCL = [
  W("nocl-law", U5, "What is the rate law for the reaction?", "rate = k[NO]²[Cl₂]", ["rate = k[NO][Cl₂]", "rate = k[NO]²[Cl₂]²", "rate = k[NO][Cl₂]²"], "Doubling [NO] quadruples the rate, so the reaction is second order in NO, while doubling [Cl₂] only doubles the rate, so it is first order in Cl₂.", nocl),
  W("nocl-k", U5, "What is the value of the rate constant, including units?", "2.0 M⁻² s⁻¹", ["2.0 M⁻¹ s⁻¹", "2.0 × 10⁻³ M⁻² s⁻¹", "2.0 s⁻¹"], "Using experiment 1, k = rate/([NO]²[Cl₂]) = (2.0 × 10⁻³)/((0.10)²(0.10)) = 2.0, and a reaction of overall third order has units of M⁻² s⁻¹.", nocl),
  W("nocl-mech", U5, "A student proposes a mechanism in which NO and Cl₂ rapidly form NOCl₂ in a reversible step, and NOCl₂ then reacts slowly with a second NO to form two NOCl. Is this mechanism consistent with the rate law?", "Yes; the slow step gives rate = k[NOCl₂][NO], and the fast equilibrium makes [NOCl₂] proportional to [NO][Cl₂], which produces the observed law.", ["No; the slow step contains only one reactant molecule of Cl₂, so the rate would be independent of [NO].", "Yes, but only if the first step is the slow step.", "No; an intermediate cannot appear in any rate law."], "The slow step controls the rate, and the intermediate is replaced using the fast equilibrium, which gives a rate proportional to [NO]²[Cl₂]. Intermediates cannot remain in the final rate law, but they can be eliminated this way.", nocl),
];

// --- set: weak-acid titration ---
const titrationData = passageOf(
  "chem-set-hatitration",
  "Titration of a weak acid with sodium hydroxide",
  ["A 25.0 mL sample of 0.100 M HA, a monoprotic weak acid, was titrated with 0.100 M NaOH. The pH was recorded after each addition of base."],
  {
    caption: "pH during the titration of HA",
    headers: ["Volume of NaOH added (mL)", "pH"],
    rows: [["0.0", "2.87"], ["10.0", "4.56"], ["12.5", "4.74"], ["20.0", "5.34"], ["25.0", "8.72"], ["30.0", "11.96"]],
  },
);
const SET_TITRATION = [
  W("tit-pka", U8, "What is the approximate Ka of HA?", "1.8 × 10⁻⁵", ["1.3 × 10⁻³", "5.6 × 10⁻¹⁰", "1.9 × 10⁻⁹"], "The pH at half of the equivalence volume (12.5 mL) equals pKa, so pKa = 4.74 and Ka = 10^−4.74 = 1.8 × 10⁻⁵. The starting pH alone would not give Ka without an equilibrium calculation.", titrationData),
  W("tit-species", U8, "Which species is present in the greatest amount at the 20.0 mL point?", "A⁻, because the added base has converted most of the HA to its conjugate base.", ["HA, because the acid is weak and mostly un-ionized in any mixture.", "OH⁻, because the added base has not yet reacted.", "H₃O⁺, because the pH is still below 7."], "At 20.0 mL, 2.00 mmol of NaOH has converted 2.00 of the original 2.50 mmol of HA to A⁻, leaving 0.50 mmol HA, so the conjugate base dominates in the buffer region.", titrationData),
  W("tit-ph7", U8, "Why is the pH at the equivalence point (25.0 mL) greater than 7?", "The conjugate base A⁻ reacts with water to produce OH⁻, so the solution at equivalence is basic.", ["The excess NaOH has not yet been consumed, so hydroxide ions remain.", "The Na⁺ ions hydrolyze water and raise the pH.", "At equivalence the moles of HA equal the moles of A⁻, so pH = pKa."], "At equivalence all the HA has become A⁻, a weak base that hydrolyzes to produce hydroxide ions. A strong acid–strong base titration, not this one, ends at pH 7.", titrationData),
  W("tit-indicator", U8, "Which indicator is best for this titration?", "Phenolphthalein, which changes color between about pH 8 and 10, matching the steep rise at equivalence.", ["Methyl orange, which changes color between about pH 3 and 4.5.", "Bromothymol blue, which changes color between about pH 6 and 7.6.", "Methyl red, which changes color between about pH 4.4 and 6.2."], "The steep portion of the curve passes through pH 8.72, so an indicator whose transition range lies near 8 to 10 marks the endpoint at the right volume.", titrationData),
];

// --- set: coffee-cup calorimetry ---
const cupData = passageOf(
  "chem-set-nh4no3",
  "Dissolving ammonium nitrate in a calorimeter",
  ["A student dissolved solid ammonium nitrate in water in an insulated polystyrene cup and recorded the temperature."],
  {
    caption: "Calorimetry data",
    headers: ["Quantity", "Value"],
    rows: [["Mass of NH₄NO₃", "8.00 g"], ["Mass of water", "100.0 g"], ["Initial temperature", "24.8 °C"], ["Lowest temperature reached", "20.4 °C"]],
  },
);
const SET_CUP = [
  W("cup-sign", U6, "Which conclusion about the dissolving process is best supported by the data?", "The process is endothermic, because the solution lost thermal energy to the dissolving salt.", ["The process is exothermic, because the solution temperature changed.", "The process is endothermic, because the surroundings gained thermal energy.", "The enthalpy change cannot be determined without the specific heat of the salt."], "The temperature of the solution fell, so energy flowed from the water into the dissolving salt, and ΔH for dissolving is positive. Calculation of q only needs the solution's mass and heat capacity.", cupData),
  W("cup-error", U6, "Some heat from the room leaks into the cup during the measurement. How does this affect the calculated magnitude of ΔH for dissolving?", "The measured temperature drop is smaller than the true drop, so the calculated magnitude of ΔH is too small.", ["The measured temperature drop is larger than the true drop, so the calculated magnitude is too large.", "The calculated magnitude is unaffected because the leak is the same in every trial.", "The calculated magnitude is too small because the salt absorbs less heat from the room."], "Heat entering from the room partly offsets the cooling, so the observed ΔT understates the real change and q and ΔH come out smaller in magnitude.", cupData),
  W("cup-scale", U6, "The student repeats the experiment with 16.00 g of NH₄NO₃ in the same 100.0 g of water. Which change is expected?", "The temperature drop is roughly doubled while ΔH per mole of NH₄NO₃ stays about the same.", ["The temperature drop is unchanged and ΔH per mole doubles.", "The temperature drop is roughly doubled and ΔH per mole doubles.", "The temperature drop is halved and ΔH per mole is halved."], "Doubling the moles dissolved roughly doubles the heat absorbed and the temperature change, while the molar enthalpy is a property of the process and does not change.", cupData),
];

// --- set: equilibrium concentration data ---
const n2o4 = passageOf(
  "chem-set-n2o4",
  "Dimerization of nitrogen dioxide",
  ["A sealed 1.00 L flask at constant temperature initially held only NO₂(g). The dimerization 2 NO₂(g) ⇌ N₂O₄(g) is exothermic, and the concentrations were recorded over time."],
  {
    caption: "Concentrations as a function of time",
    headers: ["Time (s)", "[NO₂] (M)", "[N₂O₄] (M)"],
    rows: [["0", "0.200", "0.000"], ["20", "0.140", "0.030"], ["40", "0.110", "0.045"], ["60", "0.100", "0.050"], ["80", "0.100", "0.050"]],
  },
);
const SET_N2O4 = [
  W("n2o4-k", U7, "What is the value of Kc at this temperature?", "5.0", ["0.20", "0.50", "2.0"], "Kc = [N₂O₄]/[NO₂]² = 0.050/(0.100)² = 5.0, using the concentrations after they stop changing. Using the first power of [NO₂] ignores the coefficient of 2.", n2o4),
  W("n2o4-q", U7, "At 40 s, how does Q compare with K, and in which direction does the reaction proceed?", "Q ≈ 3.7, which is less than K, so the reaction proceeds toward N₂O₄.", ["Q ≈ 3.7, which is less than K, so the reaction proceeds toward NO₂.", "Q ≈ 5.0, which equals K, so the system is at equilibrium.", "Q ≈ 0.27, which is less than K, so the reaction proceeds toward NO₂."], "At 40 s, Q = 0.045/(0.110)² ≈ 3.7, below K = 5.0, so net change continues toward more product until Q reaches K at about 60 s.", n2o4),
  W("n2o4-temp", U7, "The equilibrium mixture is heated to a higher temperature. What happens to K and to the amount of N₂O₄?", "K decreases and the amount of N₂O₄ decreases, because the forward reaction is exothermic.", ["K increases and the amount of N₂O₄ increases, because heat speeds up the forward reaction.", "K is unchanged and the amount of N₂O₄ decreases, because only the position of equilibrium changes.", "K decreases and the amount of N₂O₄ increases, because the system opposes the added heat."], "For an exothermic forward reaction, raising the temperature favors the endothermic reverse reaction, which lowers K and the amount of N₂O₄. K depends on temperature alone.", n2o4),
];

// --- set: galvanic cell ---
const znCu = passageOf(
  "chem-set-zncu",
  "A zinc–copper galvanic cell",
  ["A galvanic cell is made from a zinc electrode in 1.00 M Zn²⁺(aq) and a copper electrode in 1.00 M Cu²⁺(aq), joined by a wire and a salt bridge. At 25 °C the initial cell potential is 1.10 V. After several hours the zinc electrode has lost mass and the copper electrode has gained mass."],
);
const SET_ZNCU = [
  W("zncu-anode", U9, "Which statement correctly identifies the anode and the direction of electron flow?", "Zinc is the anode, and electrons flow through the wire from zinc to copper.", ["Copper is the anode, and electrons flow through the wire from copper to zinc.", "Zinc is the cathode, and electrons flow through the wire from zinc to copper.", "Zinc is the anode, and electrons flow through the salt bridge to copper."], "Zinc loses mass because it is oxidized, so it is the anode, and the electrons it releases travel through the external wire to the copper cathode. The salt bridge carries ions, not electrons.", znCu),
  W("zncu-bridge", U9, "What is the role of the salt bridge?", "It supplies ions to each half-cell so charge stays balanced as the cell operates.", ["It carries electrons from the anode to the cathode.", "It speeds up the reaction by acting as a catalyst.", "It prevents the zinc from reacting with the copper ions at all."], "Without ion flow, positive charge would build up in the anode compartment and negative charge in the cathode compartment, stopping the current. Electrons move only through the external wire.", znCu),
  W("zncu-nernst", U9, "The Cu²⁺ concentration is lowered to 0.010 M while the other conditions stay the same. How does the cell potential change?", "It decreases below 1.10 V, because Q for the cell reaction becomes larger.", ["It increases above 1.10 V, because there are fewer copper ions to block electron transfer.", "It stays at 1.10 V, because standard potentials do not depend on concentration.", "It increases above 1.10 V, because Q for the cell reaction becomes smaller."], "Lowering [Cu²⁺] raises Q = [Zn²⁺]/[Cu²⁺], and the Nernst equation E = E° − (0.0592/n) log Q gives a smaller potential. The standard value applies only at 1.00 M.", znCu),
];

// --- set: boiling points ---
const boiling = passageOf(
  "chem-set-boiling",
  "Boiling points of four small molecules",
  ["The table gives molar mass and normal boiling point for four substances."],
  {
    caption: "Molar masses and boiling points",
    headers: ["Substance", "Molar mass (g/mol)", "Normal boiling point (°C)"],
    rows: [["Propane, CH₃CH₂CH₃", "44", "−42"], ["Dimethyl ether, CH₃OCH₃", "46", "−24"], ["Ethanol, CH₃CH₂OH", "46", "78"], ["Propanal, CH₃CH₂CHO", "58", "49"]],
  },
);
const SET_BOILING = [
  W("bp-ethanol", U3, "Why does ethanol boil much higher than dimethyl ether even though both have the same molar mass and formula?", "Ethanol molecules form hydrogen bonds with one another, which are much stronger than the dipole–dipole attractions between dimethyl ether molecules.", ["Ethanol has stronger London dispersion forces because its atoms are arranged differently.", "Ethanol molecules are ionic and held together by electrostatic attraction.", "Ethanol has a larger molar mass, so its dispersion forces are much stronger."], "Ethanol has an O–H bond that donates a hydrogen bond, whereas dimethyl ether has no hydrogen on oxygen. The isomers have equal mass, so dispersion forces cannot explain the 100 °C gap.", boiling),
  W("bp-propane", U3, "Why does dimethyl ether boil higher than propane, which has nearly the same molar mass?", "Dimethyl ether is polar and has dipole–dipole attractions, while propane has only dispersion forces.", ["Dimethyl ether forms hydrogen bonds, which propane cannot.", "Propane has more electrons, so its dispersion forces are weaker.", "Dimethyl ether has covalent bonds, while propane has ionic bonds."], "The C–O–C bonds give dimethyl ether a net dipole, adding dipole–dipole attraction to the dispersion forces both molecules share, which raises the boiling point.", boiling),
  W("bp-propanal", U3, "Propanal has a higher boiling point than propane. Which factor accounts for most of the difference?", "Propanal is polar because of its carbonyl group, giving it dipole–dipole attractions in addition to dispersion forces.", ["Propanal forms hydrogen bonds with itself through its carbonyl hydrogen.", "Propanal has covalent network bonding in the liquid state.", "Propanal has weaker intermolecular forces, which raises its vapor pressure."], "The polar carbonyl group adds dipole–dipole attraction, and propanal also has a somewhat greater molar mass, but it lacks a hydrogen bonded to oxygen, so it does not form hydrogen bonds.", boiling),
];

// --- set: unknown element mass spectrum ---
const massSpec = passageOf(
  "chem-set-massspec",
  "Mass spectrum of a gaseous metal",
  ["A mass spectrometer analyzed a sample of a pure gaseous element and recorded three peaks."],
  {
    caption: "Mass spectrum data",
    headers: ["Mass-to-charge ratio (m/z)", "Relative abundance (%)"],
    rows: [["24", "78.99"], ["25", "10.00"], ["26", "11.01"]],
  },
);
const SET_MASS = [
  W("ms-avg", U1, "What is the average atomic mass of the element, to the nearest 0.1?", "24.3", ["25.0", "24.0", "26.0"], "The weighted average is 24(0.7899) + 25(0.1000) + 26(0.1101) ≈ 24.3. A simple mean of 24, 25 and 26 would ignore the abundances and give 25.", massSpec),
  W("ms-neutrons", U1, "The element has atomic number 12. How many neutrons are in an atom of the heaviest isotope?", "14", ["12", "13", "26"], "The heaviest isotope has mass number 26, and neutrons = 26 − 12 = 14. The mass number counts both protons and neutrons.", massSpec),
  W("ms-nonint", U1, "Why is the average atomic mass reported on the periodic table not a whole number?", "It is a weighted average of isotopes with different masses and natural abundances.", ["Neutrons have fractional masses.", "Electrons contribute a large fraction of the mass.", "Atoms of an element have varying numbers of protons."], "Because natural samples mix isotopes in fixed proportions, the average falls between whole mass numbers. Electrons contribute almost nothing and protons are fixed for an element.", massSpec),
];

// --- set: standard-state thermodynamic data ---
const thermoTable = passageOf(
  "chem-set-thermo",
  "Thermodynamic data for three gas-phase reactions at 298 K",
  ["Values of ΔH° and ΔS° at 298 K are given for three reactions. Assume both values are independent of temperature."],
  {
    caption: "ΔH° and ΔS° at 298 K",
    headers: ["Reaction", "ΔH° (kJ/mol)", "ΔS° (J/(mol·K))"],
    rows: [["1", "−90", "+130"], ["2", "−60", "−180"], ["3", "+120", "+240"]],
  },
);
const SET_THERMO = [
  W("th-always", U9, "Which reaction is spontaneous at every temperature?", "Reaction 1", ["Reaction 2", "Reaction 3", "None of the reactions"], "Reaction 1 is exothermic with an entropy increase, so ΔG = ΔH − TΔS is negative at every temperature. Reaction 2 and 3 each have one unfavorable term that wins at some temperature.", thermoTable),
  W("th-switch", U9, "Above what temperature does Reaction 3 become spontaneous?", "500 K", ["0.5 K", "2.0 K", "250 K"], "Setting ΔG = 0 gives T = ΔH/ΔS = 120,000 J ÷ 240 J/K = 500 K, and above that temperature the −TΔS term outweighs the positive ΔH. Forgetting to convert kilojoules to joules gives 0.5 K.", thermoTable),
  W("th-lowT", U9, "Reaction 2 is spontaneous under which condition?", "Only at low temperatures", ["At all temperatures", "Only at high temperatures", "At no temperature"], "With ΔH negative and ΔS negative, ΔG is negative only when the −TΔS term is small enough, which happens at low temperature; above ΔH/ΔS ≈ 333 K the reaction becomes nonspontaneous.", thermoTable),
];

// --- set: spectrophotometry ---
const calCurve = passageOf(
  "chem-set-calcurve",
  "A calibration curve for a colored solution",
  ["A student measured the absorbance at 540 nm of five standard solutions of a colored complex, using a 1.00 cm cell."],
  {
    caption: "Absorbance of standards",
    headers: ["Concentration (× 10⁻⁴ M)", "Absorbance"],
    rows: [["0.50", "0.10"], ["1.00", "0.20"], ["1.50", "0.30"], ["2.00", "0.40"], ["2.50", "0.50"]],
  },
);
const SET_CAL = [
  W("cal-conc", U3, "An unknown solution has an absorbance of 0.36 at the same wavelength. What is its concentration?", "1.8 × 10⁻⁴ M", ["3.6 × 10⁻⁴ M", "1.4 × 10⁻⁴ M", "0.36 × 10⁻⁴ M"], "The data follow A = εbc with ε ≈ 2.0 × 10³ L/(mol·cm), so c = 0.36/(2.0 × 10³) = 1.8 × 10⁻⁴ M. The absorbance is not itself a concentration.", calCurve),
  W("cal-lambda", U3, "Why is the measurement made at the wavelength of maximum absorbance?", "Absorbance changes the most per unit concentration there, giving the greatest sensitivity and the best linearity.", ["The solution only absorbs light at that one wavelength.", "The absorbance there is independent of concentration.", "The cell can only transmit that wavelength."], "At the absorption maximum the slope of the calibration line is largest, so small concentration differences produce larger signal changes and the plot follows Beer's law more closely.", calCurve),
  W("cal-slope", U3, "Which quantity does the slope of a plot of absorbance versus concentration represent for a 1.00 cm cell?", "The molar absorptivity ε in L/(mol·cm)", ["The path length in centimeters", "The wavelength of maximum absorbance", "The reciprocal of the concentration"], "Because A = εbc, a plot of A against c has slope εb, which equals ε when b = 1.00 cm. The path length is held constant rather than measured by the slope.", calCurve),
];

// --- set: solubility ---
const kspTable = passageOf(
  "chem-set-ksp",
  "Solubility products at 25 °C",
  ["The table lists Ksp for three sparingly soluble salts."],
  {
    caption: "Ksp values",
    headers: ["Salt", "Ksp"],
    rows: [["AgCl", "1.8 × 10⁻¹⁰"], ["AgBr", "5.4 × 10⁻¹³"], ["Ag₂CrO₄", "1.1 × 10⁻¹²"]],
  },
);
const SET_KSP = [
  W("ksp-order", U7, "Which salt has the greatest molar solubility in pure water?", "Ag₂CrO₄", ["AgCl", "AgBr", "All three have the same solubility"], "AgCl has s = √(1.8 × 10⁻¹⁰) ≈ 1.3 × 10⁻⁵ M, but Ag₂CrO₄ has s = ∛(Ksp/4) ≈ 6.5 × 10⁻⁵ M, larger despite a smaller Ksp, because its formula has different stoichiometry.", kspTable),
  W("ksp-common", U7, "How does the molar solubility of AgCl in 0.10 M NaCl compare with that in pure water?", "It is lower, because the common ion Cl⁻ shifts the dissolution equilibrium toward the solid.", ["It is higher, because Na⁺ attracts the chloride ions.", "It is unchanged, because NaCl does not contain silver.", "It is higher, because the ionic strength increases the Ksp."], "Added chloride raises the ion product, so the equilibrium shifts toward solid AgCl and less silver chloride dissolves, as Le Chatelier's principle predicts.", kspTable),
];

// ---- singles ----
const SINGLES: Written[] = [
  W("ie-trend", U1, "Which element has the highest first ionization energy?", "Fluorine", ["Lithium", "Oxygen", "Neon-adjacent sodium"].map((x) => (x === "Neon-adjacent sodium" ? "Sodium" : x)) as [string, string, string], "First ionization energy generally rises across a period as effective nuclear charge increases and atomic radius shrinks, and fluorine has the smallest radius and a large nuclear charge among these.".replace("among these", "among the choices")),
  W("ie-exception", U1, "The first ionization energy of oxygen is lower than that of nitrogen. Which explanation is best?", "Removing an electron from oxygen relieves the repulsion between paired electrons in a 2p orbital.", ["Oxygen has a larger atomic radius than nitrogen.", "Oxygen has fewer protons than nitrogen.", "Oxygen's 2p electrons are in a different shell from nitrogen's."], "Nitrogen has three unpaired 2p electrons, while oxygen has one paired set whose mutual repulsion makes that electron easier to remove, a known exception to the general trend.") ,
  W("radius", U1, "Why is the radius of the Na⁺ ion smaller than the radius of the Na atom?", "The ion has lost its outer shell, and its remaining electrons feel a greater effective nuclear charge.", ["The ion has more protons than the atom.", "The ion has gained electrons that compress the nucleus.", "The ion's electrons occupy lower subshells than those of the atom."], "Sodium loses its single 3s electron, leaving the smaller n = 2 shell, with the same nuclear charge pulling fewer electrons more strongly."),
  W("config", U1, "Which ground-state electron configuration corresponds to the Fe³⁺ ion?", "[Ar] 3d⁵", ["[Ar] 4s² 3d³", "[Ar] 4s² 3d⁶", "[Ar] 3d⁶"], "Iron is [Ar] 4s² 3d⁶, and the 4s electrons leave first when forming cations, followed by one 3d electron, giving [Ar] 3d⁵."),
  W("resonance", U2, "Which statement correctly describes the carbonate ion, CO₃²⁻?", "All three C–O bonds are equivalent, with a bond length between that of a single and a double bond.", ["One C–O bond is a double bond and two are single bonds, with different lengths.", "All three C–O bonds are triple bonds.", "The carbon atom has an expanded octet with five bonds."], "Three equivalent resonance structures place the double bond at each oxygen in turn, so the real ion has three identical bonds of intermediate length."),
  W("sigma-pi", U2, "How many sigma bonds and pi bonds are in a molecule of ethyne, HC≡CH?", "3 sigma and 2 pi", ["2 sigma and 3 pi", "5 sigma and 0 pi", "3 sigma and 1 pi"], "Each C–H bond and the first C–C bond are sigma bonds, and the triple bond adds two pi bonds, giving 3 sigma and 2 pi."),
  W("bond-length", U2, "Which compares the carbon–carbon bond lengths in ethane, ethene and ethyne correctly?", "Ethane > ethene > ethyne", ["Ethyne > ethene > ethane", "Ethene > ethane > ethyne", "All three are the same length"], "More shared electron pairs pull the nuclei closer, so the single bond is longest and the triple bond is shortest, and bond energy rises in the opposite order."),
  W("metal-alloy", U2, "Which property of metals is best explained by delocalized valence electrons?", "High electrical conductivity", ["High volatility", "Brittleness when struck", "Low melting points for all metals"], "Mobile valence electrons carry charge through the metallic lattice, which explains conductivity and malleability. Brittle ionic solids lack that mobility."),
  W("ionic-solid", U2, "An ionic solid does not conduct electricity, but the molten salt does. Why?", "Ions are fixed in the lattice in the solid but are free to move in the liquid.", ["Electrons are delocalized only in the liquid.", "The liquid contains neutral molecules that carry charge.", "The solid has no ions, but the liquid does."], "Conduction requires mobile charge carriers; melting frees the ions from their lattice positions while the solid holds them in place."),
  W("solubility-like", U3, "Which solvent is most likely to dissolve a large amount of NaCl?", "Water, because ion–dipole attractions compensate for the energy to separate the ions.", ["Hexane, because it has strong dispersion forces.", "Carbon tetrachloride, because it is nonpolar and large.", "Liquid mercury, because it is metallic."], "Water's polar molecules surround and stabilize Na⁺ and Cl⁻, while nonpolar solvents cannot offset the lattice energy."),
  W("kmt-temp", U3, "How do the molecules of a gas change when its temperature increases at constant volume?", "Their average kinetic energy increases and the pressure increases.", ["Their average kinetic energy is unchanged but they collide more often.", "Their average speed is unchanged but their mass increases.", "Their pressure decreases because the molecules spread out."], "Temperature is proportional to average kinetic energy, and faster molecules hit the walls more often and harder, which raises the pressure in a rigid container."),
  W("real-gas", U3, "Under which condition does a real gas deviate most from ideal behavior?", "High pressure and low temperature", ["Low pressure and high temperature", "Low pressure and low temperature", "High pressure and high temperature"], "At high pressure the molecular volume becomes significant and at low temperature intermolecular attractions matter, both of which the ideal-gas model ignores."),
  W("net-ionic", U4, "Which net ionic equation describes mixing aqueous Pb(NO₃)₂ with aqueous KI?", "Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)", ["Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)", "K⁺(aq) + NO₃⁻(aq) → KNO₃(s)", "Pb²⁺(aq) + I⁻(aq) → PbI(s)"], "Lead(II) iodide is the insoluble product, and the nitrate and potassium ions are spectators that appear on both sides and cancel in the net ionic equation."),
  W("redox-agent", U4, "In the reaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), which species is the reducing agent?", "Zn(s), because it loses electrons.", ["Cu²⁺(aq), because it loses electrons.", "Zn²⁺(aq), because it gains electrons.", "Cu(s), because it forms a solid."], "The reducing agent is the species oxidized, and zinc goes from oxidation number 0 to +2 while the copper ion is reduced."),
  W("catalyst", U5, "How does a catalyst increase the rate of a reaction at constant temperature?", "It provides a pathway with a lower activation energy without being consumed.", ["It raises the average kinetic energy of the molecules.", "It increases the equilibrium constant for the forward reaction.", "It changes ΔH of the reaction to a more negative value."], "A catalyst lowers the barrier, so a larger fraction of collisions are effective; it does not change ΔH or K."),
  W("collision-temp", U5, "Why does a small temperature increase cause a large increase in reaction rate?", "A greater fraction of collisions have energy at or above the activation energy.", ["The activation energy decreases as the temperature rises.", "The average kinetic energy remains unchanged but the molecules collide more often.", "The concentrations of the reactants increase."], "The Boltzmann distribution has a long high-energy tail, so a modest temperature increase greatly raises the fraction of molecules able to react."),
  W("rds", U5, "In a multistep mechanism, which statement about the rate-determining step is correct?", "It is the slowest elementary step and controls the rate law.", ["It is the elementary step with the lowest activation energy.", "It must be the first elementary step.", "It always contains the catalyst."], "The slowest step acts as the bottleneck, and the overall rate law follows the reactants of that step, adjusted for any preceding fast equilibria."),
  W("energy-diagram", U6, "A reaction's potential-energy diagram shows products at a higher energy than the reactants. What is true of the reaction?", "It is endothermic, with a positive ΔH.", ["It is exothermic, with a negative ΔH.", "It is endothermic, with a negative ΔH.", "It has a negative activation energy."], "When products lie above the reactants, energy was absorbed from the surroundings, so ΔH is positive; the activation energy is always positive."),
  W("bonds-sign", U6, "Which statement about bond energies is correct?", "Breaking bonds absorbs energy and forming bonds releases energy.", ["Breaking bonds releases energy and forming bonds absorbs energy.", "Both breaking and forming bonds absorb energy.", "Breaking and forming bonds both release energy."], "Atoms must be pulled apart against their attraction, which costs energy, and forming a bond lowers the potential energy of the system, releasing it."),
  W("k-magnitude", U7, "A reaction at 298 K has K much greater than 1. What does this imply about the equilibrium mixture?", "Products are favored at equilibrium, and ΔG° is negative.", ["Reactants are favored at equilibrium, and ΔG° is negative.", "Products are favored at equilibrium, and ΔG° is positive.", "The reaction must reach equilibrium very quickly."], "ΔG° = −RT ln K, so a large K gives a negative ΔG° and a mixture rich in products; K says nothing about how fast equilibrium is reached."),
  W("buffer-role", U8, "Which mixture would make an effective buffer?", "0.20 M CH₃COOH and 0.20 M CH₃COONa", ["0.20 M HCl and 0.20 M NaCl", "0.20 M CH₃COOH and 0.20 M HCl", "0.20 M NaOH and 0.20 M NaCl"], "A buffer needs a weak acid and its conjugate base in comparable amounts so that added acid or base can be neutralized without large pH changes."),
  W("acid-strength", U8, "HA has Ka = 1 × 10⁻³ and HB has Ka = 1 × 10⁻⁷. Which statement is correct for equimolar solutions?", "HA is the stronger acid, and the conjugate base A⁻ is weaker than B⁻.", ["HB is the stronger acid, and the conjugate base B⁻ is weaker than A⁻.", "HA is the stronger acid, and the conjugate base A⁻ is stronger than B⁻.", "The two acids have the same strength because they are both weak."], "A larger Ka means more complete ionization, and the stronger the acid, the weaker its conjugate base, because Ka·Kb = Kw."),
  W("polyprotic", U8, "In the titration of a diprotic acid H₂A with NaOH, why are there two distinct equivalence points?", "The two protons are removed in separate steps with different Ka values.", ["The acid reacts with water and base at the same time.", "Sodium ions form a precipitate after the first proton.", "The indicator changes color twice."], "The first proton comes off far more easily than the second, so the second Ka is much smaller and the neutralization occurs in two resolved stages."),
  W("galvanic-electrolytic", U9, "What distinguishes an electrolytic cell from a galvanic cell?", "An electrolytic cell uses an external source to drive a nonspontaneous reaction.", ["An electrolytic cell has no anode.", "A galvanic cell requires an external power source.", "An electrolytic cell produces electrical energy spontaneously."], "In electrolysis an applied voltage forces electrons through a reaction with E°cell < 0, whereas a galvanic cell harnesses a spontaneous reaction to do work."),
  W("dg-equilibrium", U9, "At equilibrium, what is the value of ΔG for a reaction at constant temperature and pressure?", "ΔG = 0", ["ΔG = ΔG°", "ΔG = −RT ln K", "ΔG < 0"], "At equilibrium Q = K, so ΔG = ΔG° + RT ln Q = ΔG° + RT ln K = 0. The standard ΔG° is only zero when K = 1."),
  W("conc-cell", U9, "A cell has Ag electrodes in AgNO₃ solutions of 0.010 M and 1.0 M joined by a salt bridge. In which direction do electrons flow?", "From the 0.010 M half-cell to the 1.0 M half-cell, because the concentrations equalize.", ["From the 1.0 M half-cell to the 0.010 M half-cell, because concentrated solutions are oxidized.", "There is no flow, because both electrodes are silver.", "From the 0.010 M half-cell to the 1.0 M half-cell, because silver ions are produced at the 1.0 M electrode."], "The reaction proceeds to equalize concentrations, so silver is oxidized in the dilute half-cell and reduced in the concentrated one, and electrons travel through the wire accordingly."),
];

const WRITTEN: Written[] = [
  ...SET_PES, ...SET_NOCL, ...SET_TITRATION, ...SET_CUP, ...SET_N2O4, ...SET_ZNCU, ...SET_BOILING, ...SET_MASS,
  ...SET_THERMO, ...SET_CAL, ...SET_KSP, ...SINGLES,
];

export const CHEMISTRY_MCQ: Partial<ApBank> = {
  mcq: WRITTEN,
  mcqTemplates: [
    photonEnergy, averageMass, atomsInSample, empiricalFormula, molShape, molHybrid, molPolar, formalCharge, bondEnergy, coulomb,
    idealGasPressure, gasDensity, dalton, graham, rmsRatio, dilution, solutionMass, beer, hydrate,
    limitingYield, excessLeft, percentYield, titrationConc, gasStoich, oxidationNumber, percentComposition,
    rateLaw, rateConstant, halfLifeFraction, halfLifeFromK, secondOrderHalf, arrheniusSlope, linearPlot,
    coffeeCup, neutralization, hess, formationEnthalpy, combustionHeat, heatingCurve, metalCalorimetry,
    kcValue, qDirection, kpValue, iceDecomp, iceDimer, kspFromS, solFromKsp, precipitate, leChatelier,
    strongPh, weakAcidPh, weakBasePh, kaKb, buffer, bufferAcid, titrationVolume, halfEquivalence, equivalencePh, percentIon,
    gibbs, spontClass, lnK, entropySign, cellPotential, deltaGFromE, nernst, electrolysis,
  ],
};
