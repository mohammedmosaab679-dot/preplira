import type { ApBank, ApMcqTemplate } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

const E = "Electric Charges, Fields, and Gauss’s Law";
const V = "Electric Potential";
const C = "Conductors and Capacitors";
const R = "Electric Circuits";
const B = "Magnetic Fields and Electromagnetism";
const I = "Electromagnetic Induction";

type Row = [string, string, string, string, string, string];
const mcq: ApBank["mcq"] = [];
function set(
  id: string,
  skill: string,
  scenario: string,
  rows: Row[],
  table?: TrackPassage["table"],
) {
  const passage = {
    id: "pce-" + id,
    title: "Electricity and magnetism investigation",
    paragraphs: [scenario, "Scenario and data written for Preplira practice."],
    ...(table ? { table } : {}),
  };
  rows.forEach(([prompt, key, a, b, c, explanation], index) => {
    const answer = mcq.length % 4;
    const choices = [a, b, c];
    choices.splice(answer, 0, key);
    mcq.push({
      id: passage.id + "-" + index,
      skill,
      passage,
      prompt,
      choices,
      answer,
      explanation,
    });
  });
}

set(
  "sphere",
  E,
  "An insulating sphere of radius a has positive volume charge density ρ = Cr, where C is constant and r is distance from its center.",
  [
    [
      "Which dependence describes field magnitude for 0 < r < a?",
      "E ∝ r²",
      "E ∝ r",
      "E ∝ 1/r²",
      "E ∝ r³",
      "Enclosed charge grows as r⁴ from integrating 4πCr³ dr; division by spherical area gives r².",
    ],
    [
      "How does the field magnitude just outside the sphere behave as r increases?",
      "It decreases as 1/r².",
      "It decreases as 1/r.",
      "It remains constant outside the surface.",
      "It increases with the volume of the Gaussian sphere.",
      "Outside, the enclosed charge is fixed, so flux conservation yields inverse square scaling rather than inverse radius.",
    ],
    [
      "Which statement about the radial electric field at r = a is correct?",
      "It is continuous across the surface.",
      "It drops to zero.",
      "It jumps upward.",
      "It changes direction.",
      "There is no sheet of surface charge, so the normal field is continuous despite the abrupt change in volume density.",
    ],
  ],
);
set(
  "flux",
  E,
  "A tiny positive bead of charge q is outside an empty closed cylinder near the center of the top circular face.",
  [
    [
      "What is the net electric flux through the cylinder?",
      "Zero",
      "Positive",
      "Negative",
      "Dependent on the distance from the top face",
      "No charge is enclosed, so Gauss’s law gives zero net flux even though the exterior charge produces a field.",
    ],
    [
      "What happens to flux through the top face if the bead approaches along the axis?",
      "It becomes more negative.",
      "It becomes more positive.",
      "It remains zero because the bead is outside.",
      "It remains constant because total flux is zero.",
      "The field enters the outward-facing top face and subtends a greater solid angle as the charge approaches.",
    ],
    [
      "A second bead of charge −q is placed inside the cylinder. What is total flux now?",
      "−q/ε₀",
      "+q/ε₀",
      "0",
      "−2q/ε₀",
      "Only the enclosed negative bead contributes to total flux; the exterior positive bead still contributes zero net flux.",
    ],
  ],
);
set(
  "cylinder",
  E,
  "An infinitely long uniformly positively charged insulating cylinder of radius a is surrounded by a coaxial thin conducting shell of radius b > a with equal negative charge per unit length.",
  [
    [
      "In which region is the field identically zero?",
      "r > b",
      "0 < r < a",
      "a < r < b",
      "All regions outside the insulating cylinder",
      "A Gaussian cylinder beyond b encloses zero charge per unit length, whereas between the objects it encloses positive charge.",
    ],
    [
      "What is the radial dependence of field magnitude between a and b?",
      "1/r",
      "r",
      "1/r²",
      "Constant at all radii in that interval",
      "Cylindrical area is proportional to radius with fixed enclosed charge, giving inverse radius rather than inverse square dependence.",
    ],
    [
      "If the outer shell is removed, how does the field inside the insulator change?",
      "It is unchanged.",
      "It becomes stronger everywhere.",
      "It becomes weaker throughout the insulator.",
      "It changes direction at each point off the cylinder axis.",
      "The symmetric cylindrical shell contributes no interior field, so removal does not alter the field due to the insulator.",
    ],
  ],
);
set(
  "dipole",
  E,
  "A charge +q lies at x = −a and charge −q lies at x = +a. Point P is at x = 0, y = a.",
  [
    [
      "What direction is the net electric field at P?",
      "+x",
      "−x",
      "+y",
      "Downward along the negative y-axis",
      "Vertical components cancel and both horizontal components point toward positive x, so subtracting horizontal components is incorrect.",
    ],
    [
      "What is the net electric potential at P relative to infinity?",
      "Zero",
      "Positive",
      "Negative",
      "Positive because the field points toward the negative charge",
      "Signed scalar potentials from equidistant opposite charges cancel, although their electric fields have a nonzero vector sum.",
    ],
    [
      "A negative test charge is placed at P. What is its initial acceleration direction?",
      "−x",
      "+x",
      "+y",
      "Toward the origin along the y-axis",
      "The force on a negative test charge is opposite the electric field, rather than along the electric field.",
    ],
  ],
);
set(
  "potential",
  V,
  "Potential in a region is V(x) = Ax² − Bx with A and B positive. A positive test charge is confined to the x-axis.",
  [
    [
      "Where is the equilibrium position?",
      "x = B/(2A)",
      "x = B/A",
      "x = 0",
      "x = 2B/A",
      "The field is minus the potential derivative, so it vanishes when 2Ax equals B rather than when V vanishes.",
    ],
    [
      "What type of equilibrium occurs?",
      "Stable, because potential energy has a local minimum.",
      "Unstable, because the field is zero.",
      "Neutral, because the force is conservative.",
      "Unstable, because potential is negative.",
      "For positive charge the potential energy is proportional to V, whose positive curvature gives a restoring force and stable equilibrium.",
    ],
    [
      "What work does the field do as the charge travels from x = 0 to x = B/A?",
      "Zero",
      "Positive",
      "Negative",
      "Equal to the maximum kinetic energy reached along the path",
      "Both endpoints have zero potential, so total electric work vanishes despite nonzero work along intermediate portions.",
    ],
  ],
);
set(
  "planes",
  V,
  "Three equipotential planes perpendicular to x have potentials 12 V at x = 0 cm, 8 V at x = 1 cm, and 4 V at x = 3 cm. Potential varies linearly between adjacent planes.",
  [
    [
      "In which interval is field magnitude larger?",
      "0 to 1 cm",
      "1 to 3 cm",
      "The magnitudes are the same.",
      "Neither interval has a field because each plane is equipotential.",
      "Equal voltage differences span unequal distances, so the potential gradient is larger in the shorter interval.",
    ],
    [
      "A positive bead moves from 12 V to 4 V. What determines the electric work?",
      "Only its charge and endpoint potentials",
      "Its charge and the exact distance traveled",
      "Its speed and time spent crossing each interval",
      "Its mass and the angle of its path through the planes",
      "Electrostatic work equals charge times potential decrease, so path length and transit time do not affect work.",
    ],
    [
      "Which direction does the field point in either interval?",
      "+x",
      "−x",
      "Along the planes in the +y direction",
      "The directions are opposite in the two intervals",
      "Potential decreases as x increases in both intervals, and field points in the direction of decreasing potential.",
    ],
  ],
);
set(
  "rod",
  V,
  "A rod extends from x = 0 to x = L with positive linear density λ(x) = αx. Point P is at x = −L.",
  [
    [
      "Which integral gives potential at P?",
      "kα∫₀ᴸ x/(L+x) dx",
      "kα∫₀ᴸ x/(L+x)² dx",
      "kα∫₀ᴸ 1/(L+x) dx",
      "kα∫₀ᴸ x/(L−x) dx",
      "A segment has charge αx dx and distance L+x; potential uses inverse distance rather than inverse square.",
    ],
    [
      "If the rod is reversed about its midpoint, what happens to potential at P?",
      "It increases because more charge is nearer P.",
      "It decreases because the rod is reversed.",
      "It remains equal since charge is fixed.",
      "It becomes zero because density reverses.",
      "Reversal puts more heavily charged pieces closer to P, increasing paired inverse-distance contributions despite constant total charge.",
    ],
    [
      "What is the rod's total charge?",
      "αL²/2",
      "αL",
      "αL²",
      "αL³/3",
      "Integrating linear charge density αx over length yields αL²/2, rather than endpoint density times total length.",
    ],
  ],
);
set(
  "cavity",
  C,
  "An isolated conducting block of total charge +Q contains a closed empty cavity. A bead of charge +2Q is subsequently fixed inside without touching the walls.",
  [
    [
      "What charge is induced on the inner cavity surface?",
      "−2Q",
      "−Q",
      "+2Q",
      "0 because the bead does not touch the conductor",
      "A Gaussian surface within the metal has zero flux, so enclosed bead and induced inner charge sum to zero.",
    ],
    [
      "What is total charge on the outer surface after insertion?",
      "+3Q",
      "+Q",
      "−Q",
      "+2Q",
      "The conductor retains net +Q, so its outer surface must hold +3Q to balance inner charge −2Q.",
    ],
    [
      "If the bead moves within the cavity, what is true of field in the metal after equilibrium is restored?",
      "It remains zero.",
      "It follows the displacement of the bead.",
      "It is nonzero only near the cavity wall.",
      "It is zero only when the bead is at the cavity center.",
      "Free charges redistribute until field in conducting material vanishes, irrespective of the bead position inside the cavity.",
    ],
  ],
);
set(
  "dielectric",
  C,
  "A parallel-plate capacitor is charged and disconnected. A dielectric of relative permittivity κ > 1 completely fills the gap without changing plate spacing.",
  [
    [
      "How does the potential difference change?",
      "It decreases by a factor κ.",
      "It increases by a factor κ.",
      "It remains equal to the battery voltage.",
      "It decreases by a factor κ².",
      "Charge is fixed after disconnection and capacitance increases by κ, so voltage decreases by the same factor.",
    ],
    [
      "How does the stored energy change?",
      "It decreases.",
      "It increases.",
      "It stays fixed because charge is conserved.",
      "It increases initially and then returns to its original value.",
      "At fixed charge energy Q²/(2C) decreases with increased capacitance; conserved charge does not imply conserved field energy.",
    ],
    [
      "If instead the battery remains attached, which quantity increases by κ?",
      "Free charge on each plate in magnitude",
      "Potential difference",
      "Electric field magnitude",
      "Plate separation",
      "Maintained voltage gives Q = CV, so added capacitance draws additional free charge while voltage and field stay fixed.",
    ],
  ],
);
set(
  "capacitors",
  C,
  "Capacitors C and 3C are initially uncharged, connected in series, and charged by an ideal source of voltage V.",
  [
    [
      "Which capacitor stores more energy?",
      "C",
      "3C",
      "Both store equal energy.",
      "The result depends on source polarity.",
      "Series capacitors have equal charge magnitudes, so energy Q²/(2C) is greater in the smaller capacitor.",
    ],
    [
      "What is voltage across the smaller capacitor?",
      "3V/4",
      "V/4",
      "V/2",
      "V",
      "The smaller capacitor has three times the voltage of the larger because series charges are equal and voltages sum to V.",
    ],
    [
      "The source is removed and capacitors reconnected in parallel with like signs together. What happens to total stored energy?",
      "It decreases.",
      "It increases.",
      "It remains unchanged because total charge is conserved.",
      "It decreases to zero because they discharge through each other.",
      "Redistribution equalizes initially different voltages and dissipates energy; like-sign connection retains nonzero charge and final voltage.",
    ],
  ],
);
set(
  "junction",
  R,
  "A source maintains voltage V between rails. Branch A contains R alone; branch B contains two resistors R in series.",
  [
    [
      "What is the ratio of current in branch A to current in branch B?",
      "2",
      "1/2",
      "1",
      "4",
      "Both branches have the same voltage but branch B has twice the resistance and half the branch A current.",
    ],
    [
      "One resistor in branch B is shorted by an ideal wire. How does source power change?",
      "It increases by a factor 4/3.",
      "It decreases by a factor 3/4.",
      "It doubles because one resistor is removed.",
      "It remains constant because voltage is unchanged.",
      "Total conductance rises from 3/(2R) to 2/R, so fixed-voltage source power increases by a factor of four thirds.",
    ],
    [
      "Which quantities for the resistor in branch A change upon shorting?",
      "None of its current, voltage, or power",
      "Its current only",
      "Its voltage and power but not current",
      "Its current and voltage",
      "Branch A stays directly across the ideal source, so changes in the parallel branch do not alter these quantities.",
    ],
  ],
);
set(
  "rc",
  R,
  "A charged capacitor C with initial voltage V is connected across resistor R at t = 0. No battery is present.",
  [
    [
      "When is capacitor energy one fourth of its initial value?",
      "RC ln 2",
      "RC ln 4",
      "RC/4",
      "RC/2",
      "Energy is proportional to the square of exponentially decaying voltage, so half voltage corresponds to one fourth energy.",
    ],
    [
      "How does current magnitude change during discharge?",
      "It decays exponentially.",
      "It decreases linearly to zero.",
      "It increases as the capacitor loses charge.",
      "It stays constant until the capacitor is discharged.",
      "The current magnitude equals decreasing capacitor voltage divided by fixed resistance, giving exponential decay rather than linear decay.",
    ],
    [
      "A graph of ln(|I|) versus time is linear. What is its slope?",
      "−1/(RC)",
      "−RC",
      "1/(RC)",
      "−V/R",
      "Taking the logarithm of the exponential decay leaves slope −1/(RC); initial current determines only the intercept.",
    ],
  ],
);
set(
  "drift",
  R,
  "A wire of uniform material tapers gradually from area A to A/3. It carries steady current i, with free electron number density n.",
  [
    [
      "How does drift speed at the narrow end compare with the wide end?",
      "Three times as large",
      "One third as large",
      "The same since current is constant",
      "Nine times as large because resistance varies with area squared",
      "Current equals nqAvd, so reduced cross-sectional area requires increased drift speed at fixed current and carrier density.",
    ],
    [
      "How does current density at the narrow end compare with the wide end?",
      "It is tripled.",
      "It is unchanged.",
      "It is divided by three.",
      "It is divided by nine.",
      "The same charge per time crosses every section, and current density is current divided by area.",
    ],
    [
      "How does electric field magnitude vary along the wire?",
      "It is greater where the wire is narrower.",
      "It is the same throughout because the material is uniform.",
      "It is greater where the wire is wider due to greater carrier number.",
      "It is zero everywhere because steady current implies equilibrium.",
      "Local Ohm’s law E = ρJ means higher current density requires stronger field, even for uniform resistivity.",
    ],
  ],
);
set(
  "wire",
  B,
  "A long cylindrical wire of radius a carries steady current I uniformly across its cross section in the +z direction.",
  [
    [
      "Which dependence describes magnetic field magnitude inside the wire?",
      "B ∝ r",
      "B ∝ r²",
      "B ∝ 1/r",
      "B ∝ 1/r²",
      "Enclosed current grows with r² but Ampèrian path length grows with r, yielding a linear interior field.",
    ],
    [
      "At a point on the positive x-axis within the wire, which direction is the field?",
      "+y",
      "−y",
      "+z",
      "Radially outward along +x",
      "The right-hand rule for current toward positive z gives counterclockwise field in the xy-plane, pointing positive y there.",
    ],
    [
      "Where does field magnitude reach its maximum?",
      "At the wire surface",
      "At the center",
      "At infinite distance",
      "At every point throughout the wire interior",
      "Interior field rises linearly and exterior field falls inversely with distance, so the shared surface value is greatest.",
    ],
  ],
);
set(
  "velocity",
  B,
  "A positive particle travels in +x through crossed fields E in +y and B in +z. It passes undeflected at speed u.",
  [
    [
      "What relation between magnitudes holds?",
      "E = uB",
      "E = B/u",
      "E = quB",
      "E = u²B",
      "Electric force points up and magnetic force down with magnitudes qE and quB, which cancel when E = uB.",
    ],
    [
      "A negative particle enters at speed u. What happens?",
      "It travels straight through.",
      "It curves toward +y.",
      "It curves toward −y.",
      "It spirals because only the magnetic force reverses.",
      "Both forces reverse for negative charge, so their equal magnitudes still cancel at the selected speed.",
    ],
    [
      "The original particle enters at speed 2u. What is initial net force?",
      "qE toward −y",
      "qE toward +y",
      "Zero",
      "2qE toward −y",
      "Magnetic force doubles while electric force stays fixed, leaving one electric-force magnitude downward rather than twice that magnitude.",
    ],
  ],
);
set(
  "loop",
  I,
  "A rectangular conducting loop moves rightward at constant speed into a region of uniform field into the page. Its plane is parallel to the page.",
  [
    [
      "What is the induced current direction while it enters?",
      "Counterclockwise",
      "Clockwise",
      "Zero because field is constant in time",
      "Alternating clockwise and counterclockwise as it crosses the boundary",
      "Into-page flux increases, so Lenz’s law gives an out-of-page induced field and a counterclockwise current.",
    ],
    [
      "What is induced current once entirely inside the uniform field and moving steadily?",
      "Zero",
      "The same as during entry",
      "Clockwise with twice its entry magnitude",
      "Counterclockwise with decreasing magnitude",
      "Flux is constant when the area inside the uniform field no longer changes, so motional emfs sum to zero.",
    ],
    [
      "While the loop enters, what is direction of net magnetic force?",
      "Left, opposing motion",
      "Right, parallel to velocity",
      "Upward, perpendicular to motion in the plane",
      "Into the page, along magnetic field",
      "The leading side carries upward current in the into-page field, producing leftward force opposing the flux change.",
    ],
  ],
);
set(
  "inductor",
  I,
  "An ideal inductor L and resistor R are connected in series to a DC source V at t = 0. Initial current is zero.",
  [
    [
      "Immediately after closure, what is inductor voltage magnitude?",
      "V",
      "0",
      "V/2",
      "VR/L",
      "Current cannot jump from zero, so resistor voltage is zero and the inductor sustains the full source voltage.",
    ],
    [
      "How does increasing L alone change the time to reach half the final current?",
      "It lengthens the time because the inductive time constant increases.",
      "It shortens the time because stored energy increases.",
      "It leaves time unchanged.",
      "It changes final current only.",
      "Time constant L/R increases with inductance, while final current remains V/R, independent of inductance.",
    ],
    [
      "What is source power after a sufficiently long time?",
      "V²/R",
      "0",
      "V²/(2R)",
      "V²/L",
      "The inductor has negligible steady-state voltage, leaving current V/R and source power V²/R rather than zero power.",
    ],
  ],
);

set(
  "source-data",
  R,
  "A student varies a load resistor connected to a real battery and measures the steady current and terminal potential difference. The battery is well modeled by a constant emf and a fixed internal resistance.",
  [
    [
      "What is the emf inferred from the data?",
      "9.0 V",
      "8.0 V",
      "5.0 V",
      "2.0 V",
      "Extrapolation of V = emf − Ir to zero current gives the intercept of 9 V rather than a loaded voltage.",
    ],
    [
      "What is the internal resistance of the battery?",
      "2.0 Ω",
      "0.50 Ω",
      "4.0 Ω",
      "9.0 Ω",
      "The magnitude of the voltage versus current slope is 2 V/A; the intercept instead represents the source emf.",
    ],
    [
      "At which measured load current is power lost inside the battery greatest?",
      "2.0 A, because internal power scales with current squared.",
      "0.5 A, because terminal voltage is greatest.",
      "1.0 A, because internal resistance is constant.",
      "The same for all four measured currents.",
      "Internal dissipation equals I²r, so the largest measured current produces greatest internal power despite its lower terminal voltage.",
    ],
  ],
  {
    caption: "Battery measurements",
    headers: ["Current (A)", "Terminal voltage (V)"],
    rows: [
      ["0.5", "8.0"],
      ["1.0", "7.0"],
      ["1.5", "6.0"],
      ["2.0", "5.0"],
    ],
  },
);

set(
  "magnetic-data",
  B,
  "A student probes the field of a long straight cylindrical wire outside its surface. The probe records field magnitude plus a uniform ambient field in the same direction. All measurements are on the same radial line.",
  [
    [
      "Which additional measurement best isolates the wire’s contribution?",
      "Record the probe reading with the wire current switched off.",
      "Measure at the same position twice with current on.",
      "Measure the resistance of the probe.",
      "Rotate the probe by an arbitrary angle.",
      "With current off the remaining recorded field is ambient, which can be subtracted; repeated energized readings preserve the offset.",
    ],
    [
      "Which horizontal variable should linearize the recorded field on a plot?",
      "1/r",
      "r",
      "r²",
      "ln(r)",
      "The wire field is proportional to inverse radial distance, and constant ambient field changes only the vertical intercept.",
    ],
    [
      "What ambient field magnitude is supported by extrapolation?",
      "2 μT",
      "4 μT",
      "6 μT",
      "10 μT",
      "The field is 2 μT plus 8 μT·cm divided by radius in centimeters; the intercept is the ambient component.",
    ],
  ],
  {
    caption: "Probe readings",
    headers: ["Radius (cm)", "Recorded field (μT)"],
    rows: [
      ["1", "10"],
      ["2", "6"],
      ["4", "4"],
      ["8", "3"],
    ],
  },
);

set(
  "coil-data",
  I,
  "A coil with negligible self-inductance and fixed area is held perpendicular to a spatially uniform field. Its oriented area normal points upward. A high-resistance voltmeter measures open-circuit emf as the field is varied linearly between recorded points.",
  [
    [
      "During which interval is the average emf magnitude greatest?",
      "2 s to 4 s",
      "0 s to 2 s",
      "4 s to 6 s",
      "The magnitude is identical over all intervals.",
      "The greatest magnitude of field slope is 0.3 T/s from 2 to 4 seconds; the largest field itself is irrelevant.",
    ],
    [
      "What is the relation between emf signs in the first two intervals?",
      "They are opposite.",
      "They are both zero.",
      "They are the same because field stays positive or zero.",
      "The sign cannot change while the coil orientation is fixed.",
      "Field increases during the first interval and decreases in the second, so Faraday’s law reverses emf polarity when the slope reverses.",
    ],
    [
      "If the coil has 20 turns of area 0.10 m² each, what is emf magnitude in the last interval?",
      "0.30 V",
      "0.15 V",
      "0.60 V",
      "0.90 V",
      "The last field slope magnitude is 0.15 T/s, multiplied by 20 turns and 0.10 square meters to yield 0.30 V.",
    ],
  ],
  {
    caption: "Field measurements",
    headers: ["Time (s)", "Upward field (T)"],
    rows: [
      ["0", "0.20"],
      ["2", "0.60"],
      ["4", "0.00"],
      ["6", "0.30"],
    ],
  },
);
// Numerical keys are verified by an independent inverse relation before being emitted.
type Made = ReturnType<ApMcqTemplate["make"]>;
const fmt = (x: number) => String(Number(x.toPrecision(5))).replace("-", "−");
function numeric(
  prompt: string,
  key: number,
  wrong: [number, number, number],
  explanation: string,
  check: boolean,
  unit = "",
): Made {
  const display = (x: number) => fmt(x) + (unit ? " " + unit : "");
  const answers = [key, ...wrong].map(display);
  if (!check || new Set(answers).size !== 4) throw new Error("Invalid numerical family");
  return {
    prompt,
    answer: answers[0]!,
    wrong: [answers[1]!, answers[2]!, answers[3]!],
    explanation,
  };
}
const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
const tpl = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id: "pce-t-" + id,
  skill,
  make,
});

const mcqTemplates = [
  tpl("superposition", E, (r) => {
    const q = r.int(2, 15),
      d = r.int(2, 12),
      n = r.int(2, 7);
    const a = q * (1 - 1 / (n * n));
    return numeric(
      `Two charges +${q}Q lie at x = 0 and x = ${(n + 1) * d} cm. At x = ${d} cm, find the net x-component of field in units of kQ/d², where d = ${d} cm.`,
      a,
      [q * (1 + 1 / (n * n)), q * (1 - 1 / n), -a],
      "Both charges repel a positive test charge in opposite directions and their field magnitudes follow inverse square scaling.",
      close(a * n * n, q * (n * n - 1)),
    );
  }),
  tpl("density", E, (r) => {
    const p = r.int(1, 4),
      a = r.int(2, 10),
      c = r.int(2, 12);
    const ans = (c * a ** (p + 1)) / (p + 1);
    return numeric(
      `An insulating strip extends from 0 to ${a} m with linear density λ(x) = ${c}x${["", "¹", "²", "³", "⁴"][p]} in SI units. Calculate total charge.`,
      ans,
      [c * a ** (p + 1), (c * a ** (p + 1)) / (p + 2), ans / 2],
      "Integrating charge density over length gives the power raised by one and divided by the new exponent.",
      close(ans * (p + 1), c * a ** (p + 1)),
      "C",
    );
  }),
  tpl("gauss-sphere", E, (r) => {
    const q = r.int(2, 14),
      n = r.int(2, 10),
      a = r.int(3, 12);
    const ans = q / n ** 3;
    return numeric(
      `A uniformly charged solid sphere has radius ${a} cm and total charge ${q} nC. How much charge is enclosed by a concentric Gaussian surface of radius R/${n}?`,
      ans,
      [q / n ** 2, q / n, q * n],
      "Uniform volume density gives enclosed charge proportional to radius cubed, whereas radius squared would describe an area ratio.",
      close(ans * n ** 3, q),
      "nC",
    );
  }),
  tpl("shell", E, (r) => {
    const q = r.int(2, 13),
      n = r.int(2, 9),
      f = r.int(2, 8);
    const ans = q / n ** 2;
    return numeric(
      `An isolated conducting spherical shell of radius R = ${f} cm has charge ${q}Q. Determine field magnitude at distance ${n}R from its center in units of kQ/R².`,
      ans,
      [q / n, q, q * n],
      "The exterior field follows the point-charge solution from Gauss’s law, whose magnitude decreases with distance squared.",
      close(ans * n * n, q),
    );
  }),
  tpl("flux", E, (r) => {
    const a = r.int(2, 12),
      b = r.int(2, 12),
      e = r.int(2, 18);
    const ans = (a * b * e) / 2;
    return numeric(
      `A rectangular surface ${a} m by ${b} m is in a uniform field of magnitude ${e} N/C at 60° to its outward normal. Calculate flux through the surface.`,
      ans,
      [a * b * e, (a * b * e * Math.sqrt(3)) / 2, -ans],
      "Flux is the dot product EA cos θ using the angle to the normal rather than the plane.",
      close(ans * 2, a * b * e),
      "N·m²/C",
    );
  }),
  tpl("cylinder-density", E, (r) => {
    const q = r.int(2, 15),
      n = r.int(2, 9),
      a = r.int(2, 12);
    const ans = q / n;
    return numeric(
      `A long uniform insulating cylinder of radius a = ${a} cm carries linear charge density ${q}λ. At r = a/${n}, determine field magnitude in units of λ/(2πε₀a).`,
      ans,
      [q / n ** 2, q * n, q],
      "The enclosed charge scales as radius squared and Gaussian area as radius, making the interior electric field linear.",
      close(ans / n, q / n ** 2),
    );
  }),
  tpl("potential-integral", V, (r) => {
    const a = r.int(2, 15),
      d = r.int(2, 10),
      b = r.int(1, 8);
    const ans = (-a * d * d) / 2 - b * d;
    return numeric(
      `Field along x is Eₓ = ${a}x + ${b} in SI units. Find V(${d} m) − V(0).`,
      ans,
      [-ans, -a * d * d - b * d, -b * d],
      "Potential difference is the negative integral of field; the linear term integrates to a quadratic divided by two.",
      close(-2 * ans, d * (a * d + 2 * b)),
      "V",
    );
  }),
  tpl("work", V, (r) => {
    const q = r.int(2, 14),
      a = r.int(5, 20),
      b = r.int(1, 4);
    const ans = q * (a - b);
    return numeric(
      `A bead of charge +${q} μC moves from a point at ${a} V to one at ${b} V. Calculate the electric field’s work.`,
      ans,
      [-ans, q * (a + b), q * a],
      "Electric work is the negative change of potential energy, using voltage difference rather than the starting voltage alone.",
      close(ans / q + b, a),
      "μJ",
    );
  }),
  tpl("potential-point", V, (r) => {
    const a = r.int(2, 12),
      b = r.int(2, 12),
      q = r.int(2, 13);
    const ans = q / (a + b);
    return numeric(
      `A charge +${q}Q sits at x = −${a} m. What is potential at x = ${b} m in units of kQ/m?`,
      ans,
      [q / (a + b) ** 2, (q / (a + b)) * 2, -ans],
      "Potential falls as inverse distance; separation is the sum of distances on opposite sides of the origin.",
      close(ans * (a + b), q),
    );
  }),
  tpl("particle-energy", V, (r) => {
    const v = r.int(2, 18),
      n = r.int(2, 9),
      u = r.int(2, 10);
    const ans = u * u + n * v;
    return numeric(
      `A negative particle has initial kinetic energy ${u * u} eV and charge −${n}e. It moves through a potential increase of ${v} V. Find final kinetic energy.`,
      ans,
      [u * u - n * v, u * u, u * u + v],
      "Negative charge loses potential energy when voltage rises, gaining kinetic energy equal to charge magnitude times voltage increase.",
      close(ans - u * u, n * v),
      "eV",
    );
  }),
  tpl("cap-series", C, (r) => {
    const c = r.int(2, 15),
      n = r.int(2, 9),
      v = r.int(2, 15);
    const ans = (v * n) / (n + 1);
    return numeric(
      `Capacitors of ${c} μF and ${n * c} μF are in series across ${v} V. What is voltage across the smaller capacitor?`,
      ans,
      [v / (n + 1), v / n, v],
      "Equal series charges mean voltage is inversely proportional to capacitance; the smaller capacitor has greater share of source voltage.",
      close(c * ans, n * c * (v - ans)),
      "V",
    );
  }),
  tpl("cap-energy", C, (r) => {
    const c = r.int(2, 15),
      v = r.int(2, 12),
      n = r.int(3, 8);
    const ans = (c * v * v) / (2 * n);
    return numeric(
      `A ${c} μF capacitor charged to ${v} V is disconnected. Its plate spacing is reduced to one ${n}th while area remains constant. Find final stored energy.`,
      ans,
      [(c * v * v * n) / 2, (c * v * v) / 2, (c * v * v) / n],
      "Reducing spacing increases capacitance by the stated factor, so fixed-charge stored energy falls inversely with increased capacitance.",
      close(2 * ans * c * n, (c * v) ** 2),
      "μJ",
    );
  }),
  tpl("share", C, (r) => {
    const c = r.int(2, 15),
      n = r.int(2, 9),
      v = r.int(2, 18);
    const ans = v / (1 + n);
    return numeric(
      `An isolated ${c} μF capacitor at ${v} V is connected in parallel to an initially uncharged ${n * c} μF capacitor. Find final common voltage.`,
      ans,
      [v / n, v, (v * n) / (1 + n)],
      "Total charge is conserved and new effective capacitance is the sum, rather than the series combination, of capacitances.",
      close(ans * (1 + n) * c, c * v),
      "V",
    );
  }),
  tpl("dielectric-energy", C, (r) => {
    const c = r.int(2, 15),
      v = r.int(2, 12),
      k = r.int(3, 9);
    const ans = ((k - 1) * c * v * v) / 2;
    return numeric(
      `A ${c} μF capacitor remains connected to a ${v} V battery as a dielectric of κ = ${k} fills its gap. Calculate the increase in stored electric energy.`,
      ans,
      [(k * c * v * v) / 2, -ans, (k - 1) * c * v * v],
      "Voltage remains fixed, so energy change is one half the capacitance increase times voltage squared, rather than final energy.",
      close((2 * ans) / v ** 2, c * k - c),
      "μJ",
    );
  }),
  tpl("resistivity", R, (r) => {
    const l = r.int(2, 12),
      n = r.int(2, 8),
      a = r.int(2, 12);
    const ans = l * n * n;
    return numeric(
      `A wire of radius ${a} mm and resistance ${l} Ω is replaced by a wire of equal length and material but radius smaller by factor ${n}. Find resistance.`,
      ans,
      [l * n, l / n ** 2, l],
      "Resistance is inversely proportional to cross-sectional area at fixed length; area depends on the square of radius.",
      close(ans / n ** 2, l),
      "Ω",
    );
  }),
  tpl("parallel-series", R, (r) => {
    const a = r.int(2, 15),
      n = r.int(2, 8),
      s = r.int(2, 12);
    const ans = s + (a * n) / (n + 1);
    return numeric(
      `A ${s} Ω resistor is in series with a parallel pair of ${a} Ω and ${a * n} Ω. Find effective resistance.`,
      ans,
      [s + a * (1 + n), s + a / (n + 1), s + a * n],
      "The parallel pair contributes the reciprocal of summed conductances, then series resistance is added directly to that value.",
      close(1 / (ans - s), 1 / a + 1 / (a * n)),
      "Ω",
    );
  }),
  tpl("terminal", R, (r) => {
    const a = r.int(2, 12),
      n = r.int(2, 9),
      e = r.int(4, 24);
    const ans = (e * n) / (n + 1);
    return numeric(
      `A source of emf ${e} V and internal resistance ${a} Ω supplies a load of ${n * a} Ω. Find terminal voltage under load.`,
      ans,
      [e / (n + 1), e, e * n],
      "Internal and external resistances carry the same current; terminal voltage is emf minus the internal voltage drop.",
      close(ans + (ans / (n * a)) * a, e),
      "V",
    );
  }),
  tpl("rc-current", R, (r) => {
    const i = r.int(2, 20),
      n = r.int(3, 6),
      c = r.int(2, 12);
    const ans = i / 2 ** n;
    return numeric(
      `A capacitor of ${c} μF discharges through a resistor with initial current ${i} mA. Find current magnitude after ${n} intervals of RC ln 2.`,
      ans,
      [i / n, i / 2 ** (n - 1), i * 2 ** n],
      "Current halves over each stated interval, making repeated exponential decay distinct from division by the number of intervals.",
      close(ans * 2 ** n, i),
      "mA",
    );
  }),
  tpl("junction-power", R, (r) => {
    const v = r.int(3, 18),
      a = r.int(2, 12),
      n = r.int(2, 9);
    const ans = (v * v) / (n * a);
    return numeric(
      `An ideal ${v} V battery feeds parallel resistors ${a} Ω and ${n * a} Ω. Find power dissipated by the larger resistor.`,
      ans,
      [(v * v) / a, (v * v) / (a * (1 + n)), v / (n * a)],
      "The larger resistor sees full source voltage, so power is voltage squared divided by its own resistance.",
      close(ans * n * a, v * v),
      "W",
    );
  }),
  tpl("charge-current", R, (r) => {
    const a = r.int(2, 12),
      b = r.int(2, 10),
      t = r.int(2, 9);
    const ans = a * t + (b * t * t) / 2;
    return numeric(
      `Current is I(t) = ${a} + ${b}t amperes. Find charge flowing during the first ${t} seconds.`,
      ans,
      [(a + b * t) * t, a * t, -ans],
      "Charge is the integral of current; using final current throughout would overestimate the area under the graph.",
      close(2 * ans, t * (2 * a + b * t)),
      "C",
    );
  }),
  tpl("magnetic-force", B, (r) => {
    const q = r.int(2, 15),
      v = r.int(3, 12),
      b = r.int(2, 9);
    const ans = (q * v * b) / 2;
    return numeric(
      `A ${q} μC particle travels at ${v} m/s through a ${b} T field at 30° to its direction. Find force magnitude.`,
      ans,
      [q * v * b, (q * v * b * Math.sqrt(3)) / 2, (q * b) / 2],
      "The cross product gives qvB sin θ, so the angle to the field requires sine rather than cosine.",
      close(2 * ans, q * v * b),
      "μN",
    );
  }),
  tpl("orbit", B, (r) => {
    const m = r.int(2, 15),
      n = r.int(2, 9),
      b = r.int(2, 10);
    const ans = n / b;
    return numeric(
      `A particle of mass ${m}m₀, charge q and speed v travels perpendicular to field B with orbit radius R. Speed is multiplied by ${n} and field by ${b}. Find new radius in units of R.`,
      ans,
      [n * b, n, 1 / (n * b)],
      "Magnetic force provides centripetal acceleration, so radius scales directly with speed and inversely with field; mass remains constant.",
      close(ans * b, n),
    );
  }),
  tpl("wire-pair", B, (r) => {
    const a = r.int(2, 12),
      n = r.int(2, 9),
      d = r.int(2, 10);
    const ans = a * (1 + n);
    return numeric(
      `Two long wires separated by d = ${d} cm carry opposite currents of ${a} A and ${a * n} A. At their midpoint find magnetic field magnitude in units of μ₀ A/(πd).`,
      ans,
      [a * (n - 1), a * (1 + n) * 2, a * n],
      "At the midpoint opposite currents produce fields in the same direction, each at distance d/2, so magnitudes add.",
      close(ans - a, a * n),
    );
  }),
  tpl("ampere", B, (r) => {
    const a = r.int(2, 12),
      n = r.int(2, 8),
      q = r.int(2, 15);
    const ans = q / n;
    return numeric(
      `A long wire of radius a = ${a} mm carries uniform current ${q} A. At r = a/${n}, find field magnitude in units of μ₀ A/(2πa).`,
      ans,
      [q * n, q / n ** 2, q],
      "Enclosed current is I/n² but path radius is a/n, so the interior magnetic field varies linearly with radius.",
      close(ans / n, q / n ** 2),
    );
  }),
  tpl("solenoid", B, (r) => {
    const n = r.int(100, 900),
      l = r.int(2, 10),
      i = r.int(2, 12);
    const ans = (n * i) / l;
    return numeric(
      `A long air-core solenoid has ${n} turns over ${l} m and carries ${i} A. Determine interior field in units of μ₀ A/m.`,
      ans,
      [n * i * l, n / l, n * i],
      "The interior field is μ₀ times turns per unit length times current, so total turns alone are insufficient.",
      close(ans * l, n * i),
    );
  }),
  tpl("faraday-ramp", I, (r) => {
    const n = r.int(2, 18),
      a = r.int(2, 12),
      b = r.int(2, 10);
    const ans = n * a * b;
    return numeric(
      `A ${n}-turn coil of area ${a} cm² has its normal along a field increasing at ${b} T/s. Find emf magnitude in units of 10⁻⁴ V.`,
      ans,
      [a * b, ans * n, -ans],
      "Faraday’s law gives turns times area times field rate; omitting either turns or rate underestimates the emf.",
      close(ans / n / a, b),
    );
  }),
  tpl("motional", I, (r) => {
    const b = r.int(2, 12),
      l = r.int(2, 10),
      v = r.int(2, 15);
    const ans = b * l * v;
    return numeric(
      `A ${l} cm conducting bar moves at ${v} m/s perpendicular to its length and a ${b} T field. Field is also perpendicular to the bar. Find voltage magnitude between ends in units of 0.01 V.`,
      ans,
      [b * l, ans / 100, ans * 100],
      "Motional emf equals BLv for mutually perpendicular field, length and velocity; all factors contribute to charge separation.",
      close(ans / (b * v), l),
    );
  }),
  tpl("flux-polynomial", I, (r) => {
    const a = r.int(2, 12),
      b = r.int(2, 10),
      t = r.int(3, 9);
    const ans = 2 * a * t + b;
    return numeric(
      `Magnetic flux through one turn varies as Φ = ${a}t² + ${b}t Wb. Find induced emf magnitude at t = ${t} s.`,
      ans,
      [a * t * t + b * t, a * t + b, b],
      "Induced emf magnitude is the derivative of flux, requiring differentiation of both terms instead of evaluating flux itself.",
      close(ans - b, 2 * a * t),
      "V",
    );
  }),
  tpl("inductor-energy", I, (r) => {
    const l = r.int(2, 12),
      i = r.int(2, 15),
      n = r.int(2, 7);
    const ans = (l * i * i * n * n) / 2;
    return numeric(
      `Current in a ${l} mH inductor initially equals ${i} A. It increases by a factor of ${n}. Find final magnetic energy.`,
      ans,
      [(l * i * i * n) / 2, (l * i * i) / 2, l * i * i * n * n],
      "Inductive energy is half of inductance times current squared; scaling current multiplies energy by the square of that factor.",
      close((2 * ans) / l, (i * n) ** 2),
      "mJ",
    );
  }),
  tpl("rl", I, (r) => {
    const v = r.int(2, 18),
      a = r.int(2, 12),
      n = r.int(2, 6);
    const ans = (v / a) * (1 - 1 / 2 ** n);
    return numeric(
      `A series RL circuit with resistance ${a} Ω is connected to ${v} V from zero current. Find current after ${n} intervals of (L/R) ln 2.`,
      ans,
      [v / a / 2 ** n, v / a, (v / a) * (1 - 1 / 2 ** (n - 1))],
      "Current rises toward V/R as remaining difference halves each interval; the decaying fraction alone describes the difference.",
      close((v / a - ans) * 2 ** n, v / a),
      "A",
    );
  }),
  tpl("nonuniform-slab", E, (r) => {
    const d = r.int(2, 10),
      p = r.int(2, 14),
      x = r.int(3, 9);
    const ans = (p * x * x) / 2;
    return numeric(
      `An infinite slab extends from z = −${d * x} cm to +${d * x} cm with density ρ(z) = α|z|, where α = ${p}α₀. Find field magnitude at z = ${x} cm in units of α₀(1 cm)²/ε₀.`,
      ans,
      [p * x * x, (p * x) / 2, (p * x * x) / 4],
      "A symmetric Gaussian pillbox gives twice the half-slab charge and twice the face flux; integrating density gives the factor one half.",
      close(2 * ans, p * x * x),
    );
  }),
  tpl("charge-arc", E, (r) => {
    const q = r.int(2, 14),
      a = r.int(2, 12),
      n = r.pick([3, 4, 6]);
    const angle = Math.PI / n;
    const ans = (q * Math.sin(angle)) / angle;
    return numeric(
      `A uniformly charged arc of radius R = ${a} cm has total positive charge ${q}Q and spans angles −π/${n} to +π/${n} about the positive x-axis. Find field magnitude at center in units of kQ/R².`,
      ans,
      [q, q * Math.sin(angle), q / angle],
      "Transverse components cancel, while averaging cosine over the symmetric arc gives sin θ/θ rather than treating all charges as collinear.",
      close(ans * angle, q * Math.sin(angle)),
    );
  }),
  tpl("radial-integral", V, (r) => {
    const a = r.int(2, 12),
      n = r.int(3, 9),
      q = r.int(2, 15);
    const ans = q * (1 - 1 / n);
    return numeric(
      `An isolated sphere of radius a = ${a} cm creates exterior radial field E = ${q}kQ/r². Find V(a) − V(${n}a) in units of kQ/a.`,
      ans,
      [q * (1 - 1 / n ** 2), -ans, q / n],
      "Integrating inverse-square radial field over distance gives a difference of inverse radii, unlike subtracting the field magnitudes.",
      close(ans + q / n, q),
    );
  }),
  tpl("pair-energy", V, (r) => {
    const q = r.int(2, 12),
      n = r.int(3, 9),
      a = r.int(2, 10);
    const ans = q * (1 - 1 / n);
    return numeric(
      `Two isolated positive charges Q and ${q}Q are released from rest at separation a = ${a} cm. At separation ${n}a, what is their total kinetic energy in units of kQ²/a?`,
      ans,
      [q / n, q, q * (1 - 1 / n ** 2)],
      "The decrease in pair potential energy equals total kinetic energy; residual energy remains and scales inversely with separation.",
      close(ans + q / n, q),
    );
  }),
  tpl("stacked-dielectrics", C, (r) => {
    const c = r.int(2, 14),
      n = r.int(2, 9),
      k = r.int(2, 8);
    const ans = c / (1 - 1 / n + 1 / (n * k));
    return numeric(
      `A parallel plate capacitor has vacuum capacitance ${c} μF. A dielectric with relative permittivity ${k} fills 1/${n} of gap thickness and the entire plate area. Find new capacitance, neglecting fringing.`,
      ans,
      [c * (1 - 1 / n + k / n), c * k, c],
      "Layers along the field act as series capacitors, so thickness-per-permittivity contributions add instead of their individual capacitances.",
      close(c / ans, 1 - 1 / n + 1 / (n * k)),
      "μF",
    );
  }),
  tpl("parallel-energy-loss", C, (r) => {
    const c = r.int(2, 12),
      v = r.int(3, 18),
      k = r.int(2, 8);
    const ans = (c * v * v * k) / (2 * (1 + k));
    return numeric(
      `A ${c} μF capacitor charged to ${v} V is isolated and connected in parallel with an uncharged ${k * c} μF capacitor. Find energy dissipated during equilibration.`,
      ans,
      [(c * v * v) / (2 * (1 + k)), (c * v * v) / 2, (c * v * v * k) / (1 + k)],
      "Charge conservation sets common voltage; energy dissipated is initial minus final stored energy rather than final energy itself.",
      close(ans + (c * v * v) / (2 * (1 + k)), (c * v * v) / 2),
      "μJ",
    );
  }),
  tpl("opposed-sources", R, (r) => {
    const a = r.int(2, 12),
      e = r.int(2, 10),
      n = r.int(3, 9);
    const ans = (e * (n - 1)) / (3 * a);
    return numeric(
      `A single loop contains resistors ${a} Ω and ${2 * a} Ω and opposing ideal sources of emf ${n * e} V and ${e} V. Find current magnitude.`,
      ans,
      [(e * (n + 1)) / (3 * a), (e * (n - 1)) / a, (e * n) / (3 * a)],
      "Kirchhoff’s loop rule subtracts opposed source emfs and adds both series resistances; adding emfs predicts too much current.",
      close(ans * 3 * a + e, n * e),
      "A",
    );
  }),
  tpl("rc-heat", R, (r) => {
    const c = r.int(2, 15),
      v = r.int(3, 12),
      n = r.int(2, 7);
    const ans = ((c * v * v) / 2) * (1 - 1 / 2 ** (2 * n));
    return numeric(
      `A ${c} μF capacitor at ${v} V discharges through a resistor. How much energy has dissipated after ${n} intervals of RC ln 2?`,
      ans,
      [(c * v * v) / 2 / 2 ** (2 * n), ((c * v * v) / 2) * (1 - 1 / 2 ** n), (c * v * v) / 2],
      "Voltage halves each interval but stored energy quarters; dissipated energy is the difference between initial and remaining capacitor energy.",
      close(ans + (c * v * v) / 2 / 2 ** (2 * n), (c * v * v) / 2),
      "μJ",
    );
  }),
  tpl("variable-current-density", B, (r) => {
    const a = r.int(2, 12),
      n = r.int(2, 8),
      q = r.int(2, 14);
    const ans = q / n ** 2;
    return numeric(
      `A long wire of radius a = ${a} mm carries current ${q} A with current density proportional to radial distance. Find field magnitude at r = a/${n} in units of μ₀ A/(2πa).`,
      ans,
      [q / n, q / n ** 3, q * n],
      "Integrating current density over annuli gives enclosed current proportional to radius cubed; division by path radius leaves quadratic dependence.",
      close(ans / n, q / n ** 3),
    );
  }),
  tpl("selector-analyzer", B, (r) => {
    const e = r.int(2, 15),
      n = r.int(3, 9),
      b = r.int(2, 12);
    const ans = e / n ** 2;
    return numeric(
      `A velocity selector uses E = ${e}E₀ and B = ${n}B₀. Selected ions then enter a magnetic analyzer of field ${n}B₀ perpendicular to their motion. Ion mass is ${b}m₀ and charge magnitude q; express radius in units of (${b}m₀E₀)/(qB₀²).`,
      ans,
      [e / n, e, e * n],
      "The selector gives speed E/B; the analyzer radius is mv/(qB), so two magnetic-field factors appear in the denominator.",
      close(ans * n * n, e),
    );
  }),
  tpl("rail-power", I, (r) => {
    const b = r.int(2, 8),
      l = r.int(2, 9),
      v = r.int(2, 10),
      res = r.int(3, 12);
    const ans = (b * l * v) ** 2 / res;
    return numeric(
      `A conducting bar of length ${l} m slides at ${v} m/s on frictionless conducting rails in a perpendicular ${b} T field. Total resistance is ${res} Ω. Find external mechanical power needed to maintain speed.`,
      ans,
      [(b * l * v) ** 2 * res, ans / res, ans * res],
      "Mechanical power equals Joule heating (BLv)²/R at constant speed, rather than multiplying the squared emf by resistance or dividing by resistance twice.",
      close(ans * res, (b * l * v) ** 2),
      "W",
    );
  }),
  tpl("rotating-coil", I, (r) => {
    const a = r.int(2, 12),
      b = r.int(2, 10),
      w = r.int(2, 9);
    const ans = (a * b * w) / 2;
    return numeric(
      `A single-turn coil of area ${a} m² rotates at ${w} rad/s about an axis in its plane perpendicular to a uniform ${b} T field. When its area normal makes 30° with field, find emf magnitude.`,
      ans,
      [a * b * w, (a * b * w * Math.sqrt(3)) / 2, (a * b) / 2],
      "Flux is BA cos θ, but differentiating the rotating angle gives emf BAω sin θ; flux magnitude itself is not emf.",
      close(2 * ans, a * b * w),
      "V",
    );
  }),
];

export const PHYSICS_C_ELECTRICITY_AND_MAGNETISM_MCQ: Partial<ApBank> = { mcq, mcqTemplates };
