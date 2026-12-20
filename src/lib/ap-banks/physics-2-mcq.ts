import type { ApBank, ApMcqTemplate } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

const T = "Thermodynamics";
const E = "Electric Force, Field, and Potential";
const C = "Electric Circuits";
const M = "Magnetism and Electromagnetism";
const G = "Geometric Optics";
const W = "Waves, Sound, and Physical Optics";
const Q = "Modern Physics";
const fmt = (n: number) => String(Number(n.toPrecision(5))).replace("-", "−");
const n = (
  prompt: string,
  key: number,
  check: number,
  wrong: [number, number, number],
  unit: string,
  explanation: string,
) => {
  if (Math.abs(key - check) > 1e-8 * Math.max(1, Math.abs(key)))
    throw new Error("Key check failed");
  const display = (x: number) => (fmt(x) + " " + unit).trim();
  return {
    prompt,
    answer: display(key),
    wrong: wrong.map(display) as [string, string, string],
    explanation,
  };
};
const t = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id: "p2-t-" + id,
  skill,
  make,
});

const mcqTemplates: ApMcqTemplate[] = [
  t("cycle", T, (r) => {
    const p = r.int(80, 160),
      dp = r.int(20, 60),
      v = r.int(2, 12),
      dv = r.int(2, 8);
    return n(
      `A gas executes a clockwise rectangular cycle on a P–V diagram between ${p} and ${p + dp} kPa and between ${v} and ${v + dv} L. What net work does the gas do?`,
      dp * dv,
      (p + dp) * dv - p * dv,
      [p * dv, (p + dp) * dv, -dp * dv],
      "J",
      "Expansion occurs at higher pressure than compression. Subtract the compression work from expansion work to obtain the positive enclosed area.",
    );
  }),
  t("mix", T, (r) => {
    const temp = r.int(8, 28),
      d = r.int(30, 65),
      m = r.int(2, 10);
    return n(
      `In an insulated vessel, ${m} kg of water at ${temp} °C mixes with ${2 * m} kg of water at ${temp + d} °C. Neglect vessel heat capacity. Find the equilibrium temperature.`,
      temp + (2 * d) / 3,
      (m * temp + 2 * m * (temp + d)) / (3 * m),
      [temp + d / 2, temp + d / 3, temp + d],
      "°C",
      "Energy lost by warmer water equals energy gained by cooler water. Different masses require a weighted average rather than a simple average.",
    );
  }),
  t("piston", T, (r) => {
    const p = r.int(90, 220),
      dv = r.int(2, 8),
      u = r.int(100, 500);
    return n(
      `A sealed gas expands isobarically by ${dv} L at ${p} kPa. Its internal energy rises by ${u} J. What is the signed energy transfer by heating, positive for energy entering the gas?`,
      u + p * dv,
      u - -p * dv,
      [u, -p * dv, -(u + p * dv)],
      "J",
      "Incoming heat accounts for both increased internal energy and expansion work done by the gas. Each kPa·L equals one joule.",
    );
  }),
  t("molecules", T, (r) => {
    const temp = r.int(180, 310),
      f = r.int(2, 5),
      m = r.int(2, 12);
    return n(
      `Gas A has molecular mass ${m} u at ${temp} K. Gas B has molecular mass ${f * m} u at ${2 * f * temp} K. What is the ratio of rms speeds vB/vA?`,
      Math.sqrt(2),
      Math.sqrt((2 * f * temp) / (f * m) / (temp / m)),
      [2, 2 * f, 1 / Math.sqrt(2)],
      "",
      "Mean translational kinetic energy is proportional to absolute temperature, while rms speed scales as the square root of temperature divided by mass.",
    );
  }),
  t("engine", T, (r) => {
    const hot = r.int(60, 90) * 10,
      cold = r.int(20, 29) * 10,
      heat = r.int(10, 40) * 50;
    return n(
      `A reversible cyclic engine absorbs ${heat} J each cycle from a ${hot} K reservoir and rejects heat to a ${cold} K reservoir. How much work does it deliver per cycle?`,
      heat * (1 - cold / hot),
      heat - (heat * cold) / hot,
      [(heat * cold) / hot, heat, (heat * hot) / cold],
      "J",
      "A reversible engine rejects the fraction TC/TH of input heat. Work is the remainder, rather than the energy rejected to the cold reservoir.",
    );
  }),
  t("null", E, (r) => {
    const a = r.int(2, 20),
      d = r.int(6, 30);
    return n(
      `Positive point charges +${a} nC and +${4 * a} nC are ${d} cm apart. At what distance from the smaller charge between them is the electric field zero?`,
      d / 3,
      (d * Math.sqrt(a)) / (Math.sqrt(a) + Math.sqrt(4 * a)),
      [d / 2, (2 * d) / 3, d / 5],
      "cm",
      "The oppositely directed fields must match in magnitude. The larger charge must be twice as far away because field varies inversely with squared distance.",
    );
  }),
  t("potential", E, (r) => {
    const q = r.int(2, 18),
      v = r.int(12, 90);
    return n(
      `A particle of charge −${q} nC moves from ${v} V to −${2 * v} V. What is the change in electric potential energy?`,
      3 * q * v,
      -q * (-2 * v - v),
      [-3 * q * v, q * v, 2 * q * v],
      "nJ",
      "Potential energy changes by charge times final minus initial potential. Both charge and potential change are negative, giving a positive energy change.",
    );
  }),
  t("plates", E, (r) => {
    const v = r.int(20, 100),
      d = r.int(2, 15),
      q = r.int(2, 10);
    return n(
      `Parallel plates separated by ${d} mm are maintained at ${v} V potential difference. A +${q} nC particle is released far from their edges. Find the force magnitude.`,
      (q * v) / d,
      (q * (v / (d / 1000))) / 1000,
      [q * v * d, v / (2 * d), (q * v) / (2 * d)],
      "µN",
      "Uniform field magnitude is voltage divided by separation in meters. Force is charge times field; multiplying by distance would invert the field relation.",
    );
  }),
  t("isolated-cap", E, (r) => {
    const c = r.int(2, 12),
      v = r.int(5, 30),
      f = r.int(3, 6);
    return n(
      `A ${c} µF parallel-plate capacitor is charged to ${v} V and disconnected. Plate separation increases by a factor of ${f}. Neglect fringing. Find its final stored energy.`,
      (f * c * v * v) / 2,
      (c * v) ** 2 / ((2 * c) / f),
      [(c * v * v) / 2, (c * v * v) / (2 * f), (f * f * c * v * v) / 2],
      "µJ",
      "Charge stays fixed after disconnection. Reducing capacitance increases energy according to Q²/(2C), so the separating agent supplies additional stored energy.",
    );
  }),
  t("superposition", E, (r) => {
    const q = r.int(2, 15),
      d = r.int(2, 20),
      f = r.int(2, 5);
    return n(
      `Charges +${q} nC and +${f * q} nC are located ${d} cm from point P along perpendicular directions. What magnitude of net force acts on a +1 nC test charge at P? Use k = 9 × 10⁹ N·m²/C².`,
      (90 * q * Math.sqrt(1 + f * f)) / d ** 2,
      Math.hypot((90 * q) / d ** 2, (90 * f * q) / d ** 2),
      [(90 * q * (1 + f)) / d ** 2, (90 * q * (f - 1)) / d ** 2, (90 * q * f) / d ** 2],
      "µN",
      "The forces are perpendicular, so their magnitudes combine by the Pythagorean theorem. Scalar addition would apply only to forces in the same direction.",
    );
  }),
  t("branch-power", C, (r) => {
    const x = r.int(2, 17),
      v = r.int(6, 36);
    return n(
      `An ideal ${v} V battery drives a ${x} Ω resistor in series with two ${2 * x} Ω resistors in parallel. Find the power dissipated in either parallel resistor.`,
      (v * v) / (8 * x),
      (v / (4 * x)) ** 2 * 2 * x,
      [(v * v) / (2 * x), (v * v) / (4 * x), (v * v) / (16 * x)],
      "W",
      "The parallel pair has equivalent resistance equal to the series resistor. Half the battery voltage spans each parallel branch, giving power V²/R.",
    );
  }),
  t("battery", C, (r) => {
    const emf = r.int(6, 30),
      x = r.int(1, 12);
    return n(
      `A battery with emf ${emf} V and internal resistance ${x} Ω has a load that changes from ${3 * x} Ω to ${x} Ω. Find the ratio of final to initial load power.`,
      4 / 3,
      ((emf / (2 * x)) ** 2 * x) / ((emf / (4 * x)) ** 2 * 3 * x),
      [4, 1 / 3, 3 / 4],
      "",
      "Total resistance halves, doubling current, but load resistance falls to one third. The power therefore changes by a factor of four thirds.",
    );
  }),
  t("wire", C, (r) => {
    const base = r.int(2, 22),
      f = r.int(2, 8),
      length = r.int(2, 15);
    return n(
      `A ${length} m wire has resistance ${base} Ω. A wire of the same material is ${f * length} m long and has ${f} times the original radius. Find its resistance.`,
      base / f,
      (base * f) / f ** 2,
      [base * f, base, base / f ** 2],
      "Ω",
      "Resistance scales as length divided by area. Increasing radius by a factor increases cross-sectional area by the square of that factor.",
    );
  }),
  t("series-cap", C, (r) => {
    const c = r.int(2, 18),
      v = r.int(4, 32),
      f = r.int(3, 7);
    return n(
      `Initially uncharged capacitors of ${c} µF and ${f * c} µF are connected in series across a ${v} V battery. After a long time, find the voltage across the smaller capacitor.`,
      (f * v) / (f + 1),
      (((c * f) / (f + 1)) * v) / c,
      [v / (f + 1), v / 2, v],
      "V",
      "Series capacitors gain equal charge magnitudes; the smaller capacitance has the larger voltage. Both voltage drops must sum to the battery voltage.",
    );
  }),
  t("junction", C, (r) => {
    const v = r.int(8, 35),
      x = r.int(2, 12),
      f = r.int(2, 6);
    return n(
      `A junction is connected by a ${x} Ω resistor to a node at ${v} V, and by a ${f * x} Ω resistor to ground. No other wire is attached to the junction. Find its potential relative to ground.`,
      (v * f) / (1 + f),
      (v / (x + f * x)) * f * x,
      [v / (1 + f), v / 2, v],
      "V",
      "Equal current flows through both resistors because charge cannot accumulate at the junction. The greater resistance has the greater potential drop.",
    );
  }),
  t("orbit", M, (r) => {
    const m = r.int(2, 18),
      v = r.int(4, 24),
      b = r.int(2, 10);
    return n(
      `A particle of mass ${m} × 10⁻²⁶ kg and charge magnitude 2 × 10⁻¹⁹ C moves at ${v} × 10⁵ m/s perpendicular to a uniform ${b} T magnetic field. Find its orbit radius.`,
      (m * v) / (2 * b),
      ((m * 1e-26 * v * 1e5) / (2e-19 * b)) * 100,
      [(m * v) / b, (m * v) / (4 * b), (m * v * b) / 2],
      "cm",
      "Magnetic force supplies centripetal acceleration, so radius is mv/(qB). The field changes velocity direction without changing the particle's kinetic energy.",
    );
  }),
  t("selector", M, (r) => {
    const e = r.int(20, 95),
      b = r.int(2, 20),
      q = r.int(2, 15);
    return n(
      `A +${q} nC particle enters crossed fields E = ${e} kN/C and B = ${b} mT. Its velocity is perpendicular to both, and the electric and magnetic forces oppose. Find its undeflected speed.`,
      e / b,
      (q * e) / (q * b),
      [e * b, e / (2 * b), (2 * e) / b],
      "× 10⁶ m/s",
      "Balancing qE and qvB cancels the particle charge. The speed equals electric field divided by magnetic field, after converting metric prefixes.",
    );
  }),
  t("induction", M, (r) => {
    const turns = r.int(10, 80),
      a = r.int(2, 20),
      rate = r.int(2, 12);
    return n(
      `A ${turns}-turn coil has area ${a} cm² per turn. A uniform magnetic field perpendicular to the coil decreases at ${rate} T/s. Find the magnitude of induced emf.`,
      (turns * a * rate) / 10,
      turns * a * 1e-4 * rate * 1000,
      [(a * rate) / 10, turns * a * rate, (turns * a * rate) / 1000],
      "mV",
      "Faraday's law uses the rate of change of total flux linkage. Multiply the area and field change rate by the turn count.",
    );
  }),
  t("wire-force", M, (r) => {
    const i = r.int(2, 18),
      l = r.int(4, 24),
      b = r.int(2, 20);
    return n(
      `A ${l} cm straight wire carries ${i} A in a uniform ${b} mT field at 30° to the wire. Find the magnetic force magnitude.`,
      (i * l * b) / 200,
      ((((i * l) / 100) * b) / 1000) * 0.5 * 1000,
      [(i * l * b) / 100, (i * l * b * Math.sqrt(3)) / 200, (i * l * b) / 400],
      "mN",
      "Only the field component perpendicular to the wire contributes. Magnetic force is ILB sin 30°, rather than ILB cos 30°.",
    );
  }),
  t("field-wires", M, (r) => {
    const i = r.int(2, 20),
      d = r.int(3, 25),
      f = r.int(2, 6);
    return n(
      `Two long wires carry ${i} A and ${f * i} A in the same direction, separated by ${d} cm. At what distance from the weaker-current wire between them is the field zero?`,
      d / (1 + f),
      (d * i) / (i + f * i),
      [d / 2, (d * f) / (1 + f), d / (f * f + 1)],
      "cm",
      "Between the wires the magnetic fields oppose. Field magnitude is proportional to current divided by distance, giving a cancellation point nearer the weaker current.",
    );
  }),
  t("snell", G, (r) => {
    const index = r.int(12, 20) / 10,
      a = r.int(20, 70),
      s = Math.sin((a * Math.PI) / 180);
    return n(
      `A ray in air enters a transparent medium of index ${index} at ${a}° to the normal. Find the sine of the refracted angle.`,
      s / index,
      Math.sin((a * Math.PI) / 180) / index,
      [s / index ** 2, s, index * s],
      "",
      "Snell's law conserves n sin θ across the boundary. In the higher-index medium the angle measured from the normal must decrease.",
    );
  }),
  t("image-height", G, (r) => {
    const f = r.int(5, 25),
      k = r.int(3, 9),
      h = r.int(2, 15);
    return n(
      `A ${h} mm object stands ${k * f} cm from a converging lens of focal length ${f} cm. Find the magnitude of its image height.`,
      h / (k - 1),
      (h * ((f * k * f) / (k * f - f))) / (k * f),
      [h / k, h * (k - 1), (h * k) / (k - 1)],
      "mm",
      "The lens equation first gives the image distance. Magnification magnitude is image distance divided by object distance, rather than focal length divided by object distance.",
    );
  }),
  t("convex-mirror", G, (r) => {
    const f = r.int(6, 24),
      k = r.int(2, 8),
      h = r.int(2, 12);
    return n(
      `A ${h} cm object is ${k * f} cm in front of a convex mirror whose focal length magnitude is ${f} cm. Find the distance of the image behind the mirror.`,
      (k * f) / (k + 1),
      1 / (1 / f + 1 / (k * f)),
      [(k * f) / (k - 1), f, (k + 1) * f],
      "cm",
      "A convex mirror has negative focal length and forms a virtual image. Solving the signed mirror equation yields a negative image distance.",
    );
  }),
  t("depth", G, (r) => {
    const index = r.int(12, 19) / 10,
      d = r.int(10, 95);
    return n(
      `A mark lies ${d} cm beneath a flat liquid surface of index ${index}. It is viewed from air nearly normal to the surface. Find its apparent depth.`,
      d / index,
      d * (1 / index),
      [d * index, d, d / index ** 2],
      "cm",
      "Near normal incidence, refraction gives apparent depth equal to real depth divided by index. The observer traces rays back to a shallower image.",
    );
  }),
  t("lens-virtual", G, (r) => {
    const d = r.int(2, 15),
      k = r.int(2, 6),
      h = r.int(2, 15);
    return n(
      `A luminous object ${h} mm tall stands ${d} cm in front of a converging lens of focal length ${k * d} cm. Find its virtual image height.`,
      (h * k) / (k - 1),
      h / (1 - d / (k * d)),
      [h / k, h / (k + 1), h],
      "mm",
      "With object distance smaller than focal length, image distance is negative. Its positive magnification equals the absolute image distance divided by object distance.",
    );
  }),
  t("double-slit", W, (r) => {
    const lam = r.int(42, 68) * 10,
      d = r.int(2, 10),
      l = r.int(1, 8);
    return n(
      `Coherent ${lam} nm light illuminates two narrow slits separated by ${d / 10} mm. A screen is ${l} m away. Using small angles, find the distance of the third bright fringe from the center.`,
      (3 * lam * l) / (100 * d),
      ((3 * lam * 1e-9 * l) / (d * 1e-4)) * 1000,
      [(lam * l) / (100 * d), (2 * lam * l) / (100 * d), (3 * lam * l) / (200 * d)],
      "mm",
      "Constructive interference occurs at path difference mλ. The third bright fringe has order three, giving the displacement approximately equal to 3λL/d.",
    );
  }),
  t("pipe", W, (r) => {
    const v = r.int(320, 360),
      l = r.int(20, 90),
      order = r.pick([3, 5, 7]);
    return n(
      `A tube open at one end and closed at the other is ${l} cm long. Sound speed is ${v} m/s. Find the resonant frequency with ${order} quarter-wavelengths along the tube.`,
      (order * v * 25) / l,
      v / ((4 * l) / (100 * order)),
      [(order * v * 50) / l, (v * 25) / l, (order * v * 100) / l],
      "Hz",
      "A closed end is a displacement node and the open end an antinode. Odd numbers of quarter-wavelengths satisfy these boundary conditions.",
    );
  }),
  t("doppler", W, (r) => {
    const f = r.int(20, 80) * 10,
      v = r.int(320, 360),
      s = r.int(8, 40);
    return n(
      `A sound source emits at ${f} Hz while moving directly away from a stationary microphone at ${s} m/s. Sound speed is ${v} m/s. Find the detected frequency.`,
      (f * v) / (v + s),
      v / ((v + s) / f),
      [(f * v) / (v - s), (f * (v - s)) / v, f],
      "Hz",
      "The receding source increases the separation of successive emitted wavefronts. The microphone receives fewer cycles per second, while the sound speed remains fixed.",
    );
  }),
  t("string", W, (r) => {
    const l = r.int(2, 18) / 10,
      mu = r.int(2, 12),
      f = r.int(3, 12) * 10;
    return n(
      `A string fixed at both ends has length ${l} m and linear mass density ${mu} g/m. Its second harmonic frequency is ${f} Hz. Find the tension.`,
      (mu / 1000) * (l * f) ** 2,
      ((f * ((2 * l) / 2)) ** 2 * mu) / 1000,
      [((4 * mu) / 1000) * (l * f) ** 2, (mu / 4000) * (l * f) ** 2, (mu / 2000) * (l * f) ** 2],
      "N",
      "The second harmonic fits a full wavelength along the string. Calculate wave speed from frequency times length, then use tension equals density times speed squared.",
    );
  }),
  t("grating", W, (r) => {
    const lam = r.int(40, 65) * 10,
      d = r.int(3, 12),
      order = r.int(2, 3);
    return n(
      `Light of wavelength ${lam} nm illuminates a grating with spacing ${d} µm. What is sin θ for the order-${order} principal maximum?`,
      (order * lam) / (1000 * d),
      (order * lam * 1e-9) / (d * 1e-6),
      [lam / (1000 * d), (order * lam) / (4000 * d), (order * lam) / (1000 * d * d * d)],
      "",
      "Constructive interference between adjacent grating openings requires path difference d sin θ equal to mλ, so higher orders have larger sine values.",
    );
  }),
  t("photoelectric", Q, (r) => {
    const phi = r.int(15, 38) / 10,
      excess = r.int(5, 28) / 10;
    return n(
      `A metal has work function ${phi} eV. Light of photon energy ${fmt(phi + excess)} eV ejects electrons. Find the magnitude of the stopping potential.`,
      excess,
      phi + excess - phi,
      [phi + excess, 2 * phi + excess, excess / 2],
      "V",
      "Photon energy first supplies the work function; the remainder is maximum kinetic energy. An electron loses one electron-volt per volt of opposing potential.",
    );
  }),
  t("matter", Q, (r) => {
    const lambda = r.int(12, 80),
      f = r.int(2, 7);
    return n(
      `An electron accelerated from rest through potential difference V has de Broglie wavelength ${lambda} pm. A second accelerates through ${f * f}V. Both remain nonrelativistic. Find its wavelength.`,
      lambda / f,
      lambda / Math.sqrt(f * f),
      [lambda / f ** 2, lambda * f, lambda],
      "pm",
      "Kinetic energy increases with accelerating voltage, so momentum increases with its square root. De Broglie wavelength is inversely proportional to momentum.",
    );
  }),
  t("decay", Q, (r) => {
    const count = r.int(12, 80) * 160,
      half = r.int(2, 16),
      k = r.int(2, 5);
    return n(
      `A radioactive sample initially contains ${count} nuclei and has half-life ${half} hours. How many nuclei are expected to decay over ${k * half} hours?`,
      count * (1 - 1 / 2 ** k),
      count - count / 2 ** k,
      [count / 2 ** k, count * (1 - 1 / 2 ** (k - 1)), count],
      "nuclei",
      "The surviving fraction is one half raised to the number of half-lives. Subtract the surviving count from the initial count to obtain decays.",
    );
  }),
  t("transition", Q, (r) => {
    const low = r.int(10, 25) / 10,
      gap = r.int(5, 21) / 10,
      top = r.int(6, 30) / 10;
    return n(
      `Atomic levels are −${fmt(low + gap + top)}, −${fmt(low + top)}, and −${low} eV. An electron makes a direct transition from highest to lowest. Find the emitted photon energy.`,
      gap + top,
      -low - -(low + gap + top),
      [gap, top + gap + low, 2 * (gap + top + low)],
      "eV",
      "Photon energy equals the difference of the initial and final levels. A single intermediate-level gap applies to a separate transition, not the direct one.",
    );
  }),
  t("mass-energy", Q, (r) => {
    const mass = r.int(2, 15) * 2,
      k = r.int(2, 12);
    return n(
      `A stationary nucleus decays into two fragments of equal mass. Total product rest mass is ${mass} × 10⁻³⁰ kg less than the parent. If ${k} identical nuclei decay, what total kinetic energy is released? No other particles or radiation are emitted. Use c = 3 × 10⁸ m/s.`,
      (mass * k * 9) / 100,
      mass * 1e-30 * k * 3e8 ** 2 * 1e12,
      [(2 * mass * k * 9) / 100, (mass * 9) / 100, (mass * k * 9) / 10000],
      "pJ",
      "The available energy equals the rest-mass decrease times light speed squared. Both fragments receive kinetic energy, so their combined energy is the full mass-energy difference.",
    );
  }),
];

type Row = [prompt: string, key: string, w1: string, w2: string, w3: string, why: string];
const mcq: ApBank["mcq"] = [];
function set(id: string, skill: string, title: string, description: string, rows: Row[]) {
  const passage: TrackPassage = {
    id: "p2-s-" + id,
    title,
    paragraphs: [description, "Scenario written for Preplira practice."],
  };
  for (const [prompt, key, w1, w2, w3, explanation] of rows) {
    mcq.push({
      id: "p2-w-" + (mcq.length + 1),
      skill,
      prompt,
      choices: [key, w1, w2, w3],
      answer: 0,
      explanation,
      passage,
    });
  }
}

set(
  "paths",
  T,
  "Two paths on a P–V diagram",
  "An ideal gas starts at (V₀, P₀) and ends at (2V₀, 2P₀). Path A increases volume first, then pressure. Path B increases pressure first, then volume. Each segment is horizontal or vertical.",
  [
    [
      "Which comparison of work done by the gas is correct?",
      "Wᴀ < Wʙ",
      "Wᴀ = Wʙ > 0",
      "Wᴀ > Wʙ",
      "Wᴀ = Wʙ = 0",
      "Only horizontal segments contribute work. Path B expands through the same volume change but at twice the pressure of path A.",
    ],
    [
      "Which comparison of net heat input is correct?",
      "Qᴀ < Qʙ",
      "Qᴀ = Qʙ because temperature changes equally",
      "Qᴀ > Qʙ because path A expands first",
      "Both paths require zero net heat",
      "Internal energy change depends on the common endpoints, but path B does greater work and therefore requires more heat input.",
    ],
  ],
);
set(
  "expansion",
  T,
  "Partition in a rigid container",
  "A rigid insulated vessel contains ideal gas in its left half and vacuum in its right half. The partition is removed; the gas reaches equilibrium throughout.",
  [
    [
      "How do final temperature and pressure compare with their initial values?",
      "Same temperature; half pressure",
      "Half temperature; half pressure",
      "Same temperature; same pressure",
      "Double temperature; half pressure",
      "No heat crosses the insulation and the gas does no external work, so temperature stays constant while volume doubles and pressure halves.",
    ],
    [
      "What happens to gas entropy?",
      "It increases because more molecular arrangements are accessible.",
      "It stays constant because there is no transfer by heating.",
      "It decreases because pressure falls and no energy enters.",
      "It stays constant because average kinetic energy is unchanged.",
      "Entropy increases because the molecules can occupy a greater range of positions. Free expansion is irreversible even if internal energy stays constant.",
    ],
  ],
);
set(
  "dipole",
  E,
  "Electric dipole",
  "Charges +Q and −Q are fixed at x = −a and x = +a. Point P lies on the perpendicular bisector above the origin.",
  [
    [
      "What are the field direction and potential at P?",
      "Right; zero",
      "Left; positive",
      "Up; zero",
      "Zero field; negative potential",
      "Vertical field components cancel and both horizontal components point right. Scalar potentials from equidistant charges of equal opposite sign cancel.",
    ],
    [
      "A positive test charge moves along the bisector toward the origin. What is the work done by the field?",
      "Zero, because the displacement is everywhere perpendicular to the net electric field.",
      "Positive, because the charge moves closer to both original charges.",
      "Negative, because field magnitude increases nearer the origin.",
      "Positive, because potential becomes increasingly negative near the origin.",
      "Every point of the bisector has zero potential and horizontal field. Vertical motion along this line thus involves no electric work.",
    ],
  ],
);
set(
  "shell",
  E,
  "Conducting spherical shell",
  "An isolated conducting spherical shell initially has net charge +3Q. A charge −Q is placed at its center without contacting the shell.",
  [
    [
      "What charges appear on its inner and outer surfaces?",
      "+Q and +2Q",
      "−Q and +4Q",
      "0 and +3Q",
      "+Q and +3Q",
      "Field within the conductor must vanish, requiring inner charge +Q. Charge conservation then leaves +2Q on the outer conducting surface.",
    ],
    [
      "A positive test charge is moved farther from the sphere. How does its electric potential energy change?",
      "It decreases because the exterior field is repulsive.",
      "It increases because the central negative charge dominates the exterior field.",
      "It stays unchanged because the shell shields all electric fields.",
      "It increases because potential increases with distance from the outer surface.",
      "Outside this spherical charge distribution the net enclosed charge is positive, so the electric field does positive work on an outward-moving positive charge.",
    ],
  ],
);
set(
  "branch",
  C,
  "Three resistors and a switch",
  "An ideal battery connects to R₁ in series with a parallel pair consisting of R₂ and a switch in series with R₃. All resistors have resistance R. The switch is initially open.",
  [
    [
      "What happens to the current through R₁ when the switch closes?",
      "It increases.",
      "It falls to half the initial current.",
      "It stays unchanged because the battery voltage is fixed.",
      "It becomes zero because the parallel pair shorts the battery.",
      "Closing the switch adds a conducting path, reducing total equivalent resistance. This raises the current through the series resistor and battery.",
    ],
    [
      "What happens to power dissipated by R₂ when the switch closes?",
      "It decreases because the voltage across R₂ falls as the drop across R₁ increases.",
      "It increases because total battery current increases after closing the switch.",
      "It remains unchanged because the resistors are identical.",
      "It doubles because an additional conducting path becomes available.",
      "More current through R₁ increases its voltage drop. The parallel pair receives less voltage, and V²/R for R₂ decreases.",
    ],
  ],
);
set(
  "iv",
  C,
  "Current-voltage graphs",
  "Two ohmic resistors have current plotted vertically against voltage horizontally. The straight line for X has twice the slope of the line for Y.",
  [
    [
      "How do their resistances compare?",
      "Rₓ = Rᵧ/2",
      "Rₓ = 2Rᵧ",
      "Rₓ = Rᵧ",
      "Rₓ = 4Rᵧ",
      "Current versus voltage slope is conductance, the reciprocal of resistance; a steeper graph therefore means a smaller resistance for ohmic devices.",
    ],
    [
      "Connected in series, how do their powers compare?",
      "Pₓ = Pᵧ/2",
      "Pₓ = 2Pᵧ",
      "Pₓ = Pᵧ",
      "Pₓ = 4Pᵧ",
      "The same current passes through series resistors. Because power equals I²R, the smaller resistor dissipates half the power of the larger resistor.",
    ],
  ],
);
set(
  "loop",
  M,
  "Loop near a straight wire",
  "A long straight wire lies in the plane of a page and carries upward current. A rectangular conducting loop lies entirely to its right. The wire current increases steadily.",
  [
    [
      "What is the induced current direction viewed from the front?",
      "Counterclockwise",
      "Clockwise around the loop",
      "Zero, because the loop is stationary",
      "Alternating clockwise and counterclockwise",
      "The wire creates flux into the page to its right. Induced current produces outward flux to oppose the increase in inward flux.",
    ],
    [
      "If the loop also moves away from the wire, what can be concluded?",
      "The induced emf depends on both rates of flux change.",
      "The emf necessarily increases because any motion increases the flux.",
      "The current necessarily reverses because its distance from the wire increases.",
      "The emf necessarily vanishes because the loop leaves the strongest field.",
      "Increasing wire current increases inward flux magnitude while moving farther away decreases it. Their competing rates determine the net flux change.",
    ],
  ],
);
set(
  "particle",
  M,
  "Particle trajectories",
  "Two positively charged particles enter a uniform magnetic field with perpendicular velocities. P has mass m, charge q and speed v. R has mass 2m, charge 2q and speed 3v.",
  [
    [
      "What is the trajectory-radius ratio rR/rP?",
      "3",
      "1",
      "2",
      "6",
      "Radius scales as mass times speed divided by charge. Here the mass and charge factors cancel, leaving the factor of three from speed.",
    ],
    [
      "What is the orbital-period ratio TR/TP?",
      "1",
      "2",
      "3",
      "1/3",
      "The period is circumference divided by speed and therefore proportional to mass divided by charge. The radius and speed increase by equal factors.",
    ],
  ],
);
set(
  "screen",
  G,
  "Lens and screen",
  "An illuminated object stands at twice the focal length of a converging lens. A screen is positioned for a sharp image. The object moves toward the lens but remains outside its focal point.",
  [
    [
      "How must the screen be moved to restore focus?",
      "Farther from the lens",
      "Closer to the lens by the same distance the object moved",
      "It need not move because focal length stays constant",
      "Closer to the lens by twice the distance the object moved",
      "Reciprocal image distance decreases as reciprocal object distance increases. The real image therefore forms farther from the lens at the new object position.",
    ],
    [
      "What is the new image relative to the initial one?",
      "Inverted and larger",
      "Upright and larger because the object is between f and 2f",
      "Inverted and smaller because the object approaches the lens",
      "Upright and the same size because focal length remains constant",
      "Objects beyond a converging lens focal point produce inverted real images. Moving toward the focal point increases the ratio of image to object distance.",
    ],
  ],
);
set(
  "prism",
  G,
  "Prism in liquid",
  "A ray inside glass of index 1.6 arrives at a glass-air boundary beyond the critical angle. Air outside is replaced by a liquid of index 1.4.",
  [
    [
      "How does the critical angle change?",
      "It increases.",
      "It decreases because liquid is optically denser than air.",
      "It stays unchanged because glass index stays constant.",
      "It becomes zero because the refractive indices are closer.",
      "The sine of the critical angle equals outside index divided by glass index. Increasing the outside index therefore increases the critical angle.",
    ],
    [
      "Which further information determines whether total internal reflection persists?",
      "Angle of incidence inside glass",
      "Intensity of light entering the prism",
      "Distance traveled through the glass",
      "Area of the reflecting surface of the prism",
      "Total internal reflection requires an incidence angle greater than the new critical angle. The original inequality cannot determine whether reflection will persist.",
    ],
  ],
);
set(
  "fringes",
  W,
  "Two wavelengths",
  "Two narrow slits are illuminated by coherent red light. The experiment is repeated with blue light of shorter wavelength. All geometry stays fixed.",
  [
    [
      "How does the spacing between successive bright fringes change?",
      "It decreases.",
      "It increases because blue light has greater frequency.",
      "It stays unchanged because the slit separation is fixed.",
      "It doubles because the wavelength of the light decreases.",
      "For fixed screen distance and slit separation, fringe spacing is proportional to wavelength. The shorter wavelength therefore produces more closely spaced fringes.",
    ],
    [
      "What happens to the location of the central maximum?",
      "It stays at the center because the path lengths are equal there.",
      "It moves toward one slit because the blue wavelength is shorter.",
      "It splits into two fringes equally displaced from the center.",
      "It disappears because blue waves interfere destructively at equal path lengths.",
      "Equal path lengths give zero phase difference for coherent in-phase illumination regardless of wavelength. The central maximum therefore stays at the symmetry axis.",
    ],
  ],
);
set(
  "sound",
  W,
  "Standing waves in a tube",
  "A tube closed at one end and open at the other produces a standing sound wave at its fundamental frequency. Tube length is L.",
  [
    [
      "What are the displacement conditions at the ends?",
      "Node at closed end; antinode at open end",
      "Antinode at closed end; node at open end",
      "Displacement nodes at both ends of the tube",
      "Displacement antinodes at both ends of the tube",
      "Air cannot move longitudinally at the rigid closed boundary, while displacement amplitude is maximal at the idealized open end of the tube.",
    ],
    [
      "If the closed end is opened, what is the new fundamental frequency?",
      "Twice the original frequency",
      "Half of the original frequency",
      "Four times the original frequency",
      "The same as the original frequency",
      "The closed-open tube fits one quarter-wavelength at its fundamental. The open-open tube fits half a wavelength, halving wavelength and doubling frequency.",
    ],
  ],
);
set(
  "photo-graph",
  Q,
  "Stopping potential graph",
  "A graph of stopping potential magnitude versus incident light frequency is linear above the threshold frequency for a clean metal surface.",
  [
    [
      "What does the horizontal intercept represent?",
      "Minimum photon frequency needed for emission",
      "Greatest possible stopping potential for this metal",
      "Maximum frequency the surface can absorb",
      "Frequency at which the metal's work function vanishes",
      "At the horizontal intercept maximum electron kinetic energy is zero, so the incident photon energy exactly equals the work function.",
    ],
    [
      "A second metal has a larger work function. Which graph represents it?",
      "Same slope, horizontal intercept farther right",
      "Greater slope, horizontal intercept at the same location",
      "Smaller slope, horizontal intercept farther left",
      "Same slope, horizontal intercept farther left",
      "The photoelectric equation has slope h/e for all metals; increasing the work function increases the threshold frequency and shifts the line right.",
    ],
  ],
);
set(
  "atomic",
  Q,
  "Three energy levels",
  "An atom can occupy levels −7 eV, −4 eV, and −2 eV. Many atoms are excited to the highest energy level and allowed to relax.",
  [
    [
      "What possible photon energies are emitted in transitions among these levels?",
      "2 eV, 3 eV, 5 eV",
      "2 eV, 4 eV, 7 eV",
      "1 eV, 2 eV, 3 eV",
      "3 eV, 5 eV, 7 eV",
      "Photon energy equals a difference between two levels, yielding two adjacent gaps and the direct five-electron-volt gap instead of the absolute level energies.",
    ],
    [
      "Which emitted photon has the greatest wavelength?",
      "From −2 eV to −4 eV",
      "From −4 eV to −7 eV",
      "From −2 eV to −7 eV",
      "All are equal because light speed is constant",
      "Wavelength is inversely proportional to photon energy. The two-electron-volt transition releases the smallest photon energy and therefore has the greatest wavelength.",
    ],
  ],
);

set(
  "heat-capacity",
  T,
  "Heating curves",
  "Two insulated containers hold equal masses of different liquids at room temperature. Identical heaters deliver constant power. A temperature-versus-time graph for liquid X has an initial straight segment of twice the slope of liquid Y; neither liquid changes phase.",
  [
    [
      "Which conclusion about the liquids is supported?",
      "X has half the specific heat capacity of Y.",
      "X has twice the specific heat capacity of liquid Y.",
      "X absorbs half as much energy during any given interval.",
      "X absorbs twice as much energy during any given interval.",
      "The same power and mass give a temperature increase rate proportional to the inverse of specific heat capacity. Faster warming implies lower specific heat.",
    ],
    [
      "The experiment is repeated with twice the mass of X and the original mass of Y. How do the new slopes compare?",
      "They become equal because doubling the mass of X doubles its thermal capacity.",
      "X still has twice the slope because the liquid is unchanged.",
      "X has four times the slope of Y due to the greater mass.",
      "Y now has twice the slope of X due to greater thermal capacity.",
      "The same heater power is divided by total thermal capacity mc. Doubling X's mass halves its original slope, matching the slope for Y.",
    ],
  ],
);
set(
  "adiabatic",
  T,
  "Two piston expansions",
  "Equal samples of the same ideal gas at initial temperature T₀ and volume V₀ expand reversibly to 2V₀. Gas X is held at constant temperature, whereas gas Y is thermally insulated.",
  [
    [
      "Which final state has higher pressure?",
      "X, because its final temperature is higher.",
      "Y, because its expansion is insulated.",
      "Both, because they undergo equal changes in volume.",
      "Y, because it does not transfer energy to its surroundings as heat.",
      "In an adiabatic expansion the gas does work at the expense of internal energy, lowering its temperature. At equal volume, pressure tracks temperature.",
    ],
    [
      "Which gas does more work during expansion?",
      "X, because its pressure remains higher at each intermediate volume beyond the initial state.",
      "Y, because all of its energy leaves through mechanical work.",
      "Both, because their final volumes are the same.",
      "Y, because insulation prevents heat from leaving the gas.",
      "The area under the pressure-volume curve gives expansion work. The isothermal curve has greater pressure throughout the expansion than the adiabatic curve.",
    ],
  ],
);
set(
  "heat-flow",
  T,
  "Connected blocks",
  "Two thermally isolated solid blocks are brought into thermal contact. Block X has thermal capacity C and begins at 350 K; block Y has thermal capacity 3C and begins at 250 K. No phase changes occur.",
  [
    [
      "Which equilibrium temperature is predicted?",
      "275 K",
      "300 K",
      "325 K",
      "330 K",
      "Equal energy lost and gained requires C(350 − T) = 3C(T − 250). The equilibrium temperature lies closer to that of the larger thermal capacity.",
    ],
    [
      "Which conclusion about entropy follows when the blocks reach equilibrium?",
      "The total entropy increases.",
      "The total entropy decreases because block X cools.",
      "The total entropy stays constant because total internal energy stays constant.",
      "The total entropy decreases because both blocks end at the same temperature.",
      "Spontaneous heat transfer from hotter to colder material increases total entropy. Energy conservation alone does not require entropy to be constant.",
    ],
  ],
);
set(
  "gas-graph",
  T,
  "Pressure versus temperature",
  "A rigid vessel is filled with an ideal gas. Students graph measured absolute pressure vertically against Kelvin temperature horizontally. They find a straight line of slope S. They slowly remove one third of the gas, reseal the vessel and repeat.",
  [
    [
      "What slope is predicted for the second graph?",
      "2S/3",
      "3S/2",
      "S",
      "S/3",
      "The constant-volume ideal gas law gives slope Nk/V. Removing one third leaves two thirds of the particles and reduces the slope proportionally.",
    ],
    [
      "Which microscopic explanation supports the slope change?",
      "Fewer molecular impacts per unit time deliver less momentum to the vessel walls at a given temperature.",
      "Molecules have less average kinetic energy at the same temperature.",
      "Each molecule has less mass after some gas is removed.",
      "Each collision transfers more momentum because the pressure is lower.",
      "At a specified temperature the mean molecular kinetic energy is unchanged. Lower number density decreases the collision rate and force exerted on the walls.",
    ],
  ],
);
set(
  "work-charge",
  E,
  "Electric potential along two paths",
  "A positive ion moves between points A and B in a stationary electrostatic field. Along path X the electric force is parallel to motion for part of the trip and opposite for another part. Along path Y the ion follows a different trajectory. A is at 40 V and B at 10 V.",
  [
    [
      "How does net work done by the electric force compare on the two paths?",
      "It is positive and equal for both.",
      "It is negative and equal for both.",
      "It is greater on the path with the longer parallel-force segment.",
      "It is zero because the force changes direction along path X.",
      "Electrostatic forces are conservative, so work depends only on endpoint potentials. A positive charge moving to lower potential loses electric potential energy.",
    ],
    [
      "The ion is released from rest at A and guided along either path by a force that does no work. What can be concluded about its speed at B?",
      "The two final speeds are equal because the electric potential energy losses are equal.",
      "The speed on path X must be larger because force and velocity are sometimes parallel.",
      "The speed on path Y must be larger because its route is different.",
      "The final speed is zero on both paths because the field is conservative.",
      "With no other work, the change in kinetic energy equals the electric potential energy loss. Equal endpoint potentials imply equal final kinetic energies.",
    ],
  ],
);
set(
  "field-energy",
  E,
  "Charged sphere and grounded plate",
  "A small negatively charged conducting sphere is placed near a large initially neutral metal plate connected to ground. The sphere never touches the plate.",
  [
    [
      "Which charge redistribution occurs on the plate?",
      "Electrons move from the plate into ground, leaving positive induced charge near the sphere.",
      "Electrons flow from ground toward the sphere and collect on the nearby side of the plate.",
      "Positive ions flow through the connecting wire from ground into the plate.",
      "There can be no induced net charge since the sphere is electrically isolated.",
      "The negative sphere repels mobile electrons within the metal, and the ground connection provides a path for them to leave the plate.",
    ],
    [
      "What happens if the ground is disconnected while the sphere stays in place, and the sphere is then removed?",
      "The plate retains net positive charge.",
      "The plate becomes neutral because the inducing charge is gone.",
      "The plate gains a net negative charge as electrons are attracted.",
      "The plate has no redistributable surface charge because it is isolated.",
      "Disconnecting ground preserves the plate's acquired charge. Removing the sphere changes the charge distribution but provides no path for excess charge to escape.",
    ],
  ],
);
set(
  "electric-slope",
  E,
  "Uniform field measurement",
  "A student places an electron in a region of uniform horizontal electric field. The student's graph of kinetic energy in joules versus displacement along the electron's acceleration is a straight line with positive slope.",
  [
    [
      "What physical quantity is represented by the slope magnitude?",
      "The electric force magnitude on the electron",
      "The electric potential difference across the region",
      "The acceleration magnitude of the electron",
      "The change in electric potential energy per unit charge",
      "Work-energy gives ΔK = F Δx when displacement is parallel to the force. The slope of energy versus distance has units of force.",
    ],
    [
      "A proton is released at the same position. Which graph describes its kinetic energy versus distance in its own acceleration direction?",
      "Same positive slope, since the charge magnitudes are equal and the same field acts.",
      "A larger positive slope because the proton has greater mass.",
      "A smaller positive slope because the proton accelerates less rapidly.",
      "A negative slope because the proton accelerates in the opposite direction.",
      "Electric force magnitude depends on charge magnitude and field, both unchanged. Mass affects acceleration and speed, but not the work done per unit distance.",
    ],
  ],
);
set(
  "cap-work",
  E,
  "Plate separation",
  "Two identical charged capacitors have initial plate separation d. Capacitor A stays connected to a battery. Capacitor B is disconnected. Both plate separations increase slowly to 2d, with plate area fixed.",
  [
    [
      "How do the final field magnitudes compare to their initial values?",
      "A halves; B stays constant",
      "A stays constant; B halves",
      "Both halves because the capacitance halves",
      "Both stay constant because plate charges are conserved",
      "For A the battery fixes voltage so doubling distance halves field. For B the isolated fixed surface charge density maintains field magnitude.",
    ],
    [
      "How does stored energy change in each capacitor?",
      "A halves; B doubles",
      "A doubles; B halves",
      "Both energies halve because capacitance decreases",
      "Both energies double because mechanical work is performed",
      "At fixed voltage energy CV²/2 scales with capacitance; at fixed charge energy Q²/(2C) scales inversely. The capacitance halves in both cases.",
    ],
  ],
);
set(
  "voltmeter",
  C,
  "Resistance measurement",
  "A student measures a resistor using an ideal ammeter in series with the circuit and a voltmeter across the resistor. The voltmeter has internal resistance comparable to that of the resistor. The ammeter measures the total current entering both branches.",
  [
    [
      "How does the measured ratio V/I compare with the resistor's true resistance?",
      "It is smaller because the meter supplies an additional parallel path for current.",
      "It is larger because the voltmeter increases the total circuit resistance.",
      "It is equal because the same voltage appears across both branches.",
      "It is larger because the ammeter records the sum of branch currents.",
      "The ammeter includes current through both voltmeter and resistor. Dividing voltage by that larger current gives the parallel equivalent resistance, below the resistor resistance.",
    ],
    [
      "Which replacement improves the accuracy of the measurement?",
      "A voltmeter of much greater resistance",
      "A voltmeter with nearly zero internal resistance",
      "An ammeter of comparable resistance to the resistor",
      "An ammeter with much greater resistance than the resistor",
      "A high-resistance voltmeter draws little current, so the measured total current approaches the current through the intended resistor without substantially loading the circuit.",
    ],
  ],
);
set(
  "rc-energy",
  C,
  "Charging a capacitor",
  "A capacitor initially has no charge. It is connected through a resistor to an ideal battery and eventually reaches equilibrium. A student plots the resistor current against elapsed time.",
  [
    [
      "What does the entire area under the current graph equal?",
      "The final capacitor charge magnitude",
      "The electrical energy supplied by the battery",
      "The final voltage across the capacitor",
      "The total energy dissipated in the resistor",
      "Current is charge transferred per unit time. The area under a current-time curve therefore gives transferred charge, which accumulates on the capacitor.",
    ],
    [
      "If the resistor is replaced with one of twice the resistance before a new charging trial, what happens to the area and initial current?",
      "Same area; half initial current",
      "Half the area; same initial current",
      "Twice the area; half initial current",
      "Same area; twice initial current",
      "Final charge depends on capacitance and battery voltage, not resistance; the larger resistance lowers initial current but extends the charging time.",
    ],
  ],
);
set(
  "three-nodes",
  C,
  "Node potentials",
  "An ideal 12 V battery maintains the top node of a circuit at 12 V relative to the bottom node. Two branches connect them: X has 2 Ω above junction J and 4 Ω below it; Y has 4 Ω above K and 2 Ω below.",
  [
    [
      "What are junction potentials VJ and VK?",
      "8 V and 4 V",
      "4 V and 8 V",
      "6 V and 6 V",
      "12 V and 0 V",
      "Each branch contains 6 Ω and carries 2 A. Junction potential equals the voltage drop across its lower resistor relative to the bottom node.",
    ],
    [
      "If a high-resistance resistor is placed between J and K, what is the initial conventional current direction through it?",
      "J to K, since J is at higher potential.",
      "K to J, because the upper resistor in branch Y is larger.",
      "Zero because equal currents originally flowed in both branches.",
      "Zero because both branches are connected to the same ideal battery.",
      "A resistor carries conventional current toward lower potential. The initial junction potential difference drives current from J to K, despite equal original branch currents.",
    ],
  ],
);
set(
  "power-graph",
  C,
  "A source with internal resistance",
  "Students vary external load resistance R attached to a battery with emf ε and internal resistance r. A graph of power delivered to the load versus R starts at zero, rises to a peak at R = r, and decreases toward zero.",
  [
    [
      "Why does load power approach zero as R approaches zero?",
      "The potential difference across the load approaches zero.",
      "The battery current approaches zero because the load is small.",
      "The power delivered to the internal resistance also approaches zero.",
      "The battery emf becomes zero when the load is shorted.",
      "Current approaches the finite value ε/r. Load power I²R therefore vanishes as the load becomes a short circuit, while internal dissipation can remain large.",
    ],
    [
      "At the maximum-power operating point, what fraction of power provided by the ideal emf is dissipated in the load?",
      "One half",
      "One fourth",
      "All of the power",
      "Zero, since power goes into the internal resistance",
      "At R = r, the same current passes through equal internal and external resistances. Equal I²R dissipation splits the source power equally.",
    ],
  ],
);
set(
  "flux",
  M,
  "Flux through a rectangular loop",
  "A single rectangular loop has a uniform magnetic field perpendicular to its plane. A graph of inward magnetic flux versus time rises linearly from zero to Φ during the first two seconds, stays at Φ for two seconds, then falls linearly to zero over one second.",
  [
    [
      "During which interval is the magnitude of the induced emf greatest?",
      "The final one-second interval",
      "The first two-second interval",
      "The middle constant-flux interval",
      "It is equal in all three intervals",
      "Induction depends on the magnitude of flux change per time. The same flux change occurs more quickly in the final interval.",
    ],
    [
      "How do the induced current directions in the first and final intervals compare?",
      "Counterclockwise first, clockwise last",
      "Clockwise first, counterclockwise last",
      "Clockwise in both intervals",
      "Counterclockwise in both intervals",
      "The first interval increases inward flux, so the loop produces outward flux. The last decreases inward flux, so induced current attempts to sustain it.",
    ],
  ],
);
set(
  "magnetic-energy",
  M,
  "Motion in crossed fields",
  "An electron moves initially to the right into a region of uniform magnetic field into the page. In one trial a uniform electric field is also present, pointing upward. In a second trial the electric field is absent.",
  [
    [
      "In the second trial, what is the direction of initial magnetic force on the electron?",
      "Downward",
      "Upward",
      "To the right",
      "Into the page",
      "For a positive charge the velocity-cross-field direction is upward. The electron has negative charge and therefore experiences an oppositely directed force.",
    ],
    [
      "In the first trial, which statement about kinetic energy is correct immediately after entry as the electron moves downward?",
      "It increases because the electric force has a downward component along the developing velocity.",
      "It remains constant because a uniform magnetic field cannot do work.",
      "It decreases because the electric field points opposite the electron's downward motion.",
      "It remains constant because both fields are uniform and perpendicular to one another.",
      "Both forces initially point down, but only electric force can transfer energy. Once the electron develops downward velocity, downward electric force does positive work.",
    ],
  ],
);
set(
  "turns",
  M,
  "Two pickup coils",
  "Two coils share the same circular area and are placed in a uniform changing magnetic field perpendicular to their planes. Coil A has N turns, coil B has 3N turns. Both form closed circuits with identical total resistance R.",
  [
    [
      "How do the induced current magnitudes compare?",
      "IB = 3IA",
      "IB = IA/3",
      "IB = IA",
      "IB = 9IA",
      "The emf is proportional to the number of turns at the same flux change per turn. Equal total resistance makes induced current triple.",
    ],
    [
      "How do the magnitudes of thermal power produced compare?",
      "PB = 9PA",
      "PB = 3PA",
      "PB = PA",
      "PB = PA/3",
      "Resistive power scales with the square of current at fixed resistance. With three times the current, coil B dissipates nine times the power.",
    ],
  ],
);
set(
  "deflection",
  M,
  "Mass measurement by magnetic deflection",
  "Two singly positive ions of mass m and 4m are accelerated from rest through the same potential difference and then enter a common uniform magnetic field perpendicular to their velocities.",
  [
    [
      "How do their speeds compare on entering the field?",
      "The heavier ion has half the lighter ion's speed.",
      "The heavier ion has one fourth of the lighter ion's speed.",
      "The ions have equal speeds because they gain equal energy.",
      "The heavier ion has twice the lighter ion's speed.",
      "Both ions gain qΔV kinetic energy. Speed varies inversely with the square root of mass, so the fourfold mass halves its speed.",
    ],
    [
      "How do the radii of their subsequent paths compare?",
      "The heavier ion's radius is twice as large.",
      "The heavier ion's radius is four times as large.",
      "The heavier ion's radius is half as large.",
      "The radii are equal because both ions gain equal kinetic energy.",
      "Radius is proportional to momentum mv at fixed field and charge. Four times the mass combined with half the speed doubles momentum.",
    ],
  ],
);
set(
  "lens-cover",
  G,
  "A partially covered lens",
  "A converging lens projects a sharp real image of a lighted arrow onto a screen. A student places opaque paper over the lower half of the lens, without blocking the object itself.",
  [
    [
      "What does the image on the screen look like?",
      "The complete arrow, with reduced brightness",
      "Only the upper half of the arrow, with unchanged brightness",
      "Only the lower half of the arrow, with reduced brightness",
      "The complete arrow, but it is shifted up by half its height",
      "Rays from every object point can reach the uncovered portion of the lens. The entire image remains, with less light reaching the screen.",
    ],
    [
      "What happens to the location of the sharp image in the ideal thin-lens model?",
      "It stays fixed because neither focal length nor object distance changes.",
      "It moves closer because the lens has a smaller effective area.",
      "It moves farther because fewer rays pass through the lens.",
      "It moves upward because the opaque paper shifts the optical axis.",
      "The image distance depends on focal length and object distance. Covering part of the aperture changes transmitted intensity but does not alter these quantities.",
    ],
  ],
);
set(
  "lens-graph",
  G,
  "Linearized thin-lens measurements",
  "A student varies object distance u for a converging lens and adjusts a screen to locate sharp images at distance v. She plots 1/v vertically versus 1/u horizontally.",
  [
    [
      "What ideal graph is expected?",
      "A straight line of slope −1 and vertical intercept 1/f",
      "A straight line of slope +1 and vertical intercept f",
      "A straight line of slope −1 through the origin",
      "A curved graph with positive slope and horizontal intercept f",
      "The thin-lens equation rearranges to 1/v = 1/f − 1/u. The slope is negative unity and the intercept is reciprocal focal length.",
    ],
    [
      "Which measurements cannot be made with this screen method?",
      "Measurements with u less than f, because the image would be virtual.",
      "Measurements with u greater than 2f, because the image is diminished.",
      "Measurements with u between f and 2f, because the image is magnified.",
      "Measurements with u equal to 2f, because the screen is too far away.",
      "An object closer than the focal length produces diverging outgoing rays. Their backward extensions meet to form a virtual image that cannot be projected onto the screen.",
    ],
  ],
);
set(
  "dispersion",
  G,
  "Refraction of two colors",
  "A narrow beam containing blue and red light travels from air into a particular transparent glass at oblique incidence. The glass refractive index is larger for blue light than for red light.",
  [
    [
      "How do the refracted angles measured from the normal compare?",
      "Blue is smaller than red.",
      "Blue is larger because its frequency is higher.",
      "They are equal because the incidence angles match.",
      "Red is smaller because its vacuum wavelength is longer.",
      "Snell's law at fixed incidence gives a smaller sine of the refracted angle for the larger refractive index. Blue bends toward the normal more.",
    ],
    [
      "Which comparison of speeds within the glass is correct?",
      "Blue is slower.",
      "Blue is faster because its frequency is higher.",
      "Speeds are equal because both travel through the same glass.",
      "Red is slower because its vacuum wavelength is larger.",
      "Light speed in a medium equals c/n. The greater blue refractive index means blue light has the lower propagation speed in this glass.",
    ],
  ],
);
set(
  "two-lenses",
  G,
  "Parallel-ray telescope",
  "Two converging thin lenses of focal lengths f₁ and f₂ are separated by f₁ + f₂. A narrow beam of parallel rays enters the first lens from the left at a small nonzero angle to the common axis.",
  [
    [
      "What is the role of the first image produced by the first lens?",
      "It forms at the front focal plane of the second lens.",
      "It forms at the back surface of the second lens.",
      "It forms at twice the focal length of the second lens.",
      "It forms halfway between the optical centers for all choices of focal lengths.",
      "Parallel rays from a distant source focus in the first lens's back focal plane. The separation places that plane at the second lens's front focal plane.",
    ],
    [
      "What is the outgoing ray arrangement after the second lens?",
      "Parallel rays traveling at a changed angle",
      "Converging rays that meet at the second lens's back focal point",
      "Diverging rays whose virtual image lies at the first lens",
      "Parallel rays always traveling exactly along the principal axis",
      "A point in the second lens's front focal plane produces parallel outgoing rays. An off-axis point produces a collimated beam at a nonzero angle.",
    ],
  ],
);
set(
  "single-slit",
  W,
  "Diffraction minima",
  "Monochromatic light illuminates a narrow single slit. The angular position of the first dark minimum is measured for several slit widths, with the wavelength fixed.",
  [
    [
      "Which graph is expected to be linear with positive slope?",
      "Sin θ versus reciprocal slit width",
      "Sin θ versus slit width",
      "Sin θ versus squared slit width",
      "Sin θ versus reciprocal squared slit width",
      "For the first minimum a sin θ = λ. Therefore sin θ is proportional to 1/a at a fixed wavelength.",
    ],
    [
      "If the slit width is halved, how does the central maximum angular width change for small angles?",
      "It approximately doubles.",
      "It approximately halves because the smaller aperture passes less light.",
      "It stays approximately the same because wavelength does not change.",
      "It approximately quadruples as the diffraction amplitude changes.",
      "Central angular width spans the first minima on either side. At small angles it varies inversely with slit width, approximately doubling when width halves.",
    ],
  ],
);
set(
  "waves-medium",
  W,
  "Waves on joined strings",
  "Two strings under the same tension are joined end to end. String X has linear mass density μ and string Y has density 4μ. A sinusoidal wave of frequency f travels from X toward Y.",
  [
    [
      "What is the wavelength of the transmitted wave compared with the incident wavelength?",
      "Half as large",
      "Twice as large",
      "Four times as large",
      "One fourth as large",
      "Wave speed under fixed tension varies as the inverse square root of linear density. Frequency remains the same at the junction, halving wavelength.",
    ],
    [
      "What happens to the frequency of the reflected wave compared with the incident wave?",
      "It is unchanged because the junction is fixed and oscillates at the incident rate.",
      "It halves because the second string has lower wave speed.",
      "It doubles because the reflected wave travels back along the lighter string.",
      "It becomes zero because reflection reverses the direction of propagation.",
      "At a stationary junction the driving frequency determines transmitted and reflected oscillations. Different wave speeds and reflection direction do not change frequency.",
    ],
  ],
);
set(
  "phase",
  W,
  "Two coherent sound emitters",
  "Two point sound sources oscillate in phase at the same frequency and amplitude. At observation point X the distances to them differ by λ/2. At Y the distances differ by λ. Ignore attenuation differences.",
  [
    [
      "Which point has constructive interference?",
      "Y only",
      "X only",
      "Both X and Y",
      "Neither point because path lengths differ",
      "An integer-wavelength difference preserves phase, while a half-wavelength difference produces opposite phase. Y is a maximum and X is a minimum.",
    ],
    [
      "If one source is shifted in phase by 180° without moving it, what changes at X and Y?",
      "X becomes constructive and Y becomes destructive.",
      "Both become constructive because phase difference is changed at the sources.",
      "Both become destructive because the sources now emit opposite phase.",
      "Both stay unchanged because the geometric path differences are fixed.",
      "Adding a half-cycle phase difference reverses the net phase relation at both fixed points. Former out-of-phase waves align and former in-phase waves oppose.",
    ],
  ],
);
set(
  "sound-level",
  W,
  "Sound spreading",
  "A small speaker emits sound uniformly in all directions in an open field. A microphone at radius r records intensity I. Another identical microphone sits at radius 3r. Absorption is negligible.",
  [
    [
      "What intensity does the second microphone record?",
      "I/9",
      "I/3",
      "3I",
      "9I",
      "Energy spreads across spherical surfaces whose area scales with radius squared. At three times the radius, the intensity falls by a factor of nine.",
    ],
    [
      "If the speaker's power is quadrupled, how does the pressure amplitude at the original microphone change?",
      "It doubles.",
      "It quadruples because intensity is proportional to emitted power.",
      "It halves because the sound wave spreads spherically.",
      "It increases by a factor of sixteen because intensity depends on amplitude squared.",
      "At fixed distance intensity quadruples with power. Intensity is proportional to squared pressure amplitude, so pressure amplitude increases by the square root of four.",
    ],
  ],
);
set(
  "threshold",
  Q,
  "Two illumination trials",
  "A clean metal has threshold frequency f₀. In trial X it is illuminated at 2f₀. In trial Y it is illuminated at 3f₀. Both beams deliver the same total power to the same area.",
  [
    [
      "How do maximum kinetic energies compare?",
      "KY = 2KX",
      "KY = 3KX/2",
      "KY = KX",
      "KY = KX/2",
      "Maximum kinetic energy equals hf minus the work function hf₀. The two excess energies are hf₀ and 2hf₀, so Y doubles X.",
    ],
    [
      "How do incident photon arrival rates compare?",
      "Y has two thirds the rate of X because each photon carries more energy at the same power.",
      "Y has three halves the rate of X because its frequency is greater.",
      "They are equal because both deliver equal power to equal areas.",
      "Y has twice the rate of X because the emitted electrons have greater maximum energy.",
      "Photon arrival rate equals power divided by photon energy. Since photon energy is proportional to frequency, the larger frequency gives a smaller arrival rate.",
    ],
  ],
);
set(
  "absorption",
  Q,
  "Atomic absorption",
  "A dilute gas has three allowed levels at −9 eV, −5 eV and −3 eV. Initially almost all atoms occupy the lowest level. A weak beam containing photons of 2, 4 and 6 eV passes through the gas.",
  [
    [
      "Which photon energies can be absorbed by the initially ground-state atoms in transitions between these levels?",
      "4 eV and 6 eV",
      "2 eV and 4 eV",
      "2 eV and 6 eV",
      "All three photon energies",
      "Absorption requires a photon whose energy equals the gap from the occupied level. The ground state has transitions of four and six electron-volts.",
    ],
    [
      "Why might photons of 2 eV be emitted when the excited atoms later relax?",
      "An atom can cascade between the two higher energy levels before reaching the ground state.",
      "An atom can absorb a 4 eV photon and lose only half its energy directly to the ground state.",
      "A 6 eV photon can spontaneously divide into three identical photons in empty space.",
      "The ground-state energy changes when excited atoms emit light.",
      "The two upper states are separated by two electron-volts. Relaxation through the intermediate state can emit this photon before a separate ground-state transition.",
    ],
  ],
);
set(
  "particle-wave",
  Q,
  "Electron diffraction rings",
  "An electron beam starts from rest and is accelerated through potential difference V before striking a crystal. The crystal produces diffraction rings on a screen. For the observed angles, ring radius is proportional to electron wavelength.",
  [
    [
      "If accelerating voltage changes to 4V, what happens to ring radius?",
      "It halves.",
      "It doubles because electrons have greater momentum.",
      "It becomes one fourth because kinetic energy quadruples.",
      "It stays fixed because the interatomic spacing does not change.",
      "Kinetic energy quadruples and nonrelativistic momentum doubles. The inverse momentum dependence of de Broglie wavelength halves the diffraction ring radius.",
    ],
    [
      "Which observation would demonstrate particlelike behavior of the same electrons?",
      "A detector records individual localized impact events that build up the diffraction pattern over time.",
      "Reducing wavelength brings interference maxima closer together on the screen.",
      "Periodic crystal planes produce angle-dependent diffraction maxima.",
      "Two coherent electron paths cancel at certain detector positions.",
      "Localized individual detection events demonstrate quantized particlelike arrivals, while the accumulated distribution can display interference characteristic of a quantum wave.",
    ],
  ],
);
set(
  "binding",
  Q,
  "Nuclear mass data",
  "Nucleus X contains 2 protons and 2 neutrons. Its measured rest mass is less than the total rest mass of two free protons and two free neutrons by Δm. A collision can split it into its free nucleons.",
  [
    [
      "What minimum energy is required to separate nucleus X into its free nucleons, measured in the center-of-mass frame?",
      "Δmc²",
      "Δmc",
      "Δm/c²",
      "Zero because the nucleon count is unchanged",
      "The free nucleons have greater total rest energy than the bound nucleus. The difference Δmc² is the binding energy that must be supplied.",
    ],
    [
      "Nucleus Y has eight nucleons and mass defect 3Δm. Compare their binding energies per nucleon.",
      "Y has 1.5 times the binding energy per nucleon of X.",
      "Y has 3 times the binding energy per nucleon of X.",
      "Y has twice the binding energy per nucleon of X.",
      "Both have equal binding energies per nucleon because both contain protons and neutrons.",
      "Divide each binding energy by its nucleon count. The ratio is (3Δm/8)/(Δm/4) = 1.5, which accounts for the different nucleus sizes.",
    ],
  ],
);

export const PHYSICS_2_MCQ: Partial<ApBank> = { mcq, mcqTemplates };
