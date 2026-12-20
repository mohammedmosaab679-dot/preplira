import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

const f = (x: number) => String(Number(x.toPrecision(4)));
const part = (label: string, prompt: string, points: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide: points.map((point) => "1 point: " + point),
  sample,
});
const original = " Scenario written for Preplira practice.";

// Each form receives one of each CED question type. Within each type, the
// seeded choice of apparatus and independent parameters changes the problem.
const mathematical: ApFrqTemplate = {
  id: "p2-fr-mr",
  skill: "Mathematical routines",
  make: (r) => r.pick([thermal, circuit, magnetic])(r),
};
function thermal(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const p = r.int(80, 150),
    v = r.int(2, 8),
    k = r.int(2, 5);
  return {
    skill: mathematical.skill,
    title: "Mathematical routines — piston cycle",
    intro:
      `A sealed monatomic ideal gas in a piston starts at state A, pressure ${p} kPa and volume ${v} L. It expands isobarically to state B at ${k * v} L, cools at constant volume to state C at pressure ${p / k} kPa, then returns isothermally to A. Friction is negligible. Let P₀ and V₀ denote A's pressure and volume, and k denote the expansion factor.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive expressions in terms of P₀, V₀ and k for the work done by the gas and its internal energy change on A → B.",
        [
          "Uses work at constant pressure W = P₀(VB − VA).",
          "Obtains W = (k − 1)P₀V₀.",
          "Uses U = 3PV/2.",
          "Obtains ΔU = 3(k − 1)P₀V₀/2.",
        ],
        "The pressure stays P₀ and the volume changes by (k − 1)V₀, so work by the gas is (k − 1)P₀V₀. For a monatomic ideal gas U = 3PV/2, giving ΔU = 3(k − 1)P₀V₀/2.",
      ),
      part(
        "(b)",
        "Calculate the energy transferred by heating on A → B and state its direction.",
        [
          "Applies ΔU = Q − W with work by the gas positive.",
          "Calculates the correct magnitude in joules.",
          "States energy enters the gas.",
        ],
        `Q = ΔU + W = 5(k − 1)P₀V₀/2 = ${f(2.5 * (k - 1) * p * v)} J. The gas receives that energy, since both the internal energy increase and expansion work are positive.`,
      ),
      part(
        "(c)",
        "Derive the heat transfer during B → C in terms of P₀, V₀ and k; then explain the direction of heat transfer during C → A.",
        [
          "Recognizes WBC = 0 at fixed volume.",
          "Obtains QBC = −3(k − 1)P₀V₀/2.",
          "Explains that isothermal compression has ΔU = 0 with negative work by the gas, so heat leaves.",
        ],
        "At constant volume the work is zero. The change in PV from kP₀V₀ to P₀V₀ gives QBC = ΔUBC = −3(k − 1)P₀V₀/2. C → A compresses the gas at constant temperature, so ΔU = 0 and W < 0; energy leaves by heating.",
      ),
    ],
  };
}
function circuit(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const emf = r.int(8, 24),
    resistance = r.int(2, 12),
    k = r.int(2, 6);
  return {
    skill: mathematical.skill,
    title: "Mathematical routines — loaded sensor circuit",
    intro:
      `A battery of emf ${emf} V has internal resistance ${resistance} Ω. It powers a sensor consisting of resistance R = ${k * resistance} Ω. A second identical sensor can be switched into parallel with the first. Let ε denote emf, r denote internal resistance, and R denote sensor resistance. Wires and switch are ideal.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive the voltage across the first sensor before the switch closes and after it closes.",
        [
          "Uses the series total r + R before switching.",
          "Obtains Vopen = εR/(r + R).",
          "Recognizes the parallel equivalent R/2.",
          "Obtains Vclosed = εR/(2r + R).",
        ],
        "Before switching the current is ε/(r + R), and Vopen = εR/(r + R). With two equal parallel loads their equivalent resistance is R/2, so Vclosed = ε(R/2)/(r + R/2) = εR/(2r + R).",
      ),
      part(
        "(b)",
        "Calculate the power dissipated by the first sensor in each configuration and its fractional decrease.",
        [
          "Applies P = V²/R to the voltage across the sensor.",
          "Calculates both powers correctly.",
          "Calculates the fractional decrease correctly.",
        ],
        `Before closing, P = ${f(((emf * k) / (1 + k)) ** 2 / (k * resistance))} W; after closing, P = ${f(((emf * k) / (2 + k)) ** 2 / (k * resistance))} W. The fractional decrease is 1 − [(r + R)/(2r + R)]² = ${f(1 - ((1 + k) / (2 + k)) ** 2)}.`,
      ),
      part(
        "(c)",
        "A student claims that if an ideal battery with the same emf replaces the original battery, connecting the second sensor still reduces power in the first. Evaluate the claim and derive the new total current.",
        [
          "Rejects the claim.",
          "Explains that the ideal battery maintains ε across each parallel sensor, giving constant individual power ε²/R.",
          "Obtains total current 2ε/R after closing.",
        ],
        "The claim is false. An ideal battery has no internal voltage drop, so each sensor always has voltage ε and power ε²/R. With the switch closed the battery supplies two equal branch currents, for total current 2ε/R.",
      ),
    ],
  };
}
function magnetic(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const b = r.int(2, 12) / 10,
    l = r.int(2, 10) / 10,
    speed = r.int(2, 14) / 10,
    resistance = r.int(2, 12);
  return {
    skill: mathematical.skill,
    title: "Mathematical routines — conducting slider",
    intro:
      `Two horizontal conducting rails separated by ${l} m are connected at the left through a ${resistance} Ω resistor. A conducting bar bridges the rails and is pulled right at constant ${speed} m/s. A uniform ${b} T magnetic field points into the page throughout the circuit. Ignore rail resistance, friction and self-inductance. Denote the field B, rail separation L, speed v and resistance R.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive the induced current magnitude in terms of B, L, v and R, and determine its direction viewed from above the page.",
        [
          "Expresses flux magnitude as B times enclosed area.",
          "Uses the area change rate Lv.",
          "Obtains I = BLv/R.",
          "Identifies counterclockwise current using Lenz's law.",
        ],
        "As the bar moves right, area increases at rate Lv. Faraday's law gives emf BLv, so Ohm's law gives I = BLv/R. The inward flux increases; a counterclockwise current produces an outward field opposing that increase.",
      ),
      part(
        "(b)",
        "Derive the external force required to maintain speed and calculate its magnitude.",
        [
          "Uses the magnetic force ILB on the bar, directed left.",
          "Balances it with an external force, obtaining B²L²v/R.",
          "Substitutes correct values in newtons.",
        ],
        `The magnetic force acts left on the bar with magnitude ILB. Constant velocity requires an equal external force to the right, F = B²L²v/R = ${f((b * b * l * l * speed) / resistance)} N.`,
      ),
      part(
        "(c)",
        "If the bar's speed doubles, derive the ratio of new to old rate of heating in the resistor. Explain how the result relates to mechanical energy transfer.",
        [
          "Obtains P = I²R = B²L²v²/R.",
          "Obtains factor four.",
          "Relates external mechanical power Fv to electrical dissipation.",
        ],
        "The resistor dissipates power I²R = B²L²v²/R. Doubling v multiplies power by four. The required applied force is proportional to v, so the mechanical power Fv also quadruples and equals the dissipation.",
      ),
    ],
  };
}

const representations: ApFrqTemplate = {
  id: "p2-fr-tr",
  skill: "Translation between representations",
  make: (r) => r.pick([fieldMap, optics, standing])(r),
};
function fieldMap(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const a = r.int(4, 20),
    d = r.int(2, 9),
    base = r.int(2, 30);
  return {
    skill: representations.skill,
    title: "Translation between representations — potential map",
    intro:
      `Potential depends only on x in a region of space. A probe maps V = ${base + 3 * a} V at x = 0, V = ${base + a} V at x = ${d} cm, V = ${base + a} V at x = ${2 * d} cm, and V = ${base} V at x = ${3 * d} cm. Between successive measurements V changes linearly. Neglect gravity.` +
      original,
    parts: [
      part(
        "(a)",
        "Describe a graph of V versus x, including axes, all endpoints, and the shape between them.",
        [
          "Labels x in cm horizontally and V in volts vertically.",
          "Plots the four specified points correctly.",
          "Joins the points with straight segments, including a horizontal middle segment.",
        ],
        `I plot x (cm) horizontally and potential (V) vertically, from (0, ${base + 3 * a}) down to (${d}, ${base + a}), horizontally to (${2 * d}, ${base + a}), then down to (${3 * d}, ${base}). Each segment is straight.`,
      ),
      part(
        "(b)",
        "Describe a graph of the x component of electric field versus x. Include numerical field values in each interval and justify the sign.",
        [
          "Uses Ex = negative slope of V versus x.",
          "Obtains the positive field 2a/(d in meters) in the first interval.",
          "Obtains zero field in the middle interval.",
          "Obtains positive field a/(d in meters) in the final interval, with a step graph.",
        ],
        `The field is the negative potential slope. Ex is a positive constant ${f((200 * a) / d)} V/m from x = 0 to ${d} cm, zero from ${d} to ${2 * d} cm, and positive constant ${f((100 * a) / d)} V/m from ${2 * d} to ${3 * d} cm. The graph has horizontal levels with jumps at the boundaries.`,
      ),
      part(
        "(c)",
        "A positive particle of charge q and mass m is released from rest at x = 0. Derive expressions for the speeds at x = d and x = 3d in terms of q, m and a, where a is the voltage drop across the last segment.",
        [
          "Uses conservation of electric potential plus kinetic energy.",
          "Obtains v(d) = √(4qa/m).",
          "Obtains v(3d) = √(6qa/m).",
        ],
        "The energy lost by the electric potential equals gained kinetic energy. At d the potential drop is 2a, so v(d) = √(4qa/m). At 3d the total drop is 3a, giving v(3d) = √(6qa/m).",
      ),
      part(
        "(d)",
        "Describe the shape of the speed-versus-position graph inside the middle and final intervals and justify it.",
        [
          "Identifies constant speed in the middle interval because the field vanishes.",
          "Identifies increasing, concave-down speed in the final interval because v² rises linearly with x.",
        ],
        "Speed stays constant across the middle, since the field and acceleration vanish there. In the last interval the field is constant and positive, so v² rises linearly with position; speed itself increases with a decreasing slope.",
      ),
    ],
  };
}
function optics(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const focal = r.int(6, 18),
    h = r.int(2, 12),
    k = r.int(3, 7);
  return {
    skill: representations.skill,
    title: "Translation between representations — lens image",
    intro:
      `An object of height ${h} cm is placed ${k * focal} cm to the left of a converging thin lens of focal length ${focal} cm. Its base sits on the principal axis. The space on each side is air. The object is later moved to ${focal / 2} cm to the left of the lens.` +
      original,
    parts: [
      part(
        "(a)",
        "Describe a ray diagram for the first object position, including two principal rays from the object tip, image location and orientation.",
        [
          "Draws or describes a horizontal ray bending through the far focal point.",
          "Draws or describes a ray through the lens center continuing straight.",
          "Locates the intersection on the far side between f and 2f.",
          "Identifies an inverted, diminished real image.",
        ],
        "The upper tip sends a ray parallel to the axis, which refracts through the right focal point. Another ray travels straight through the optical center. Their intersection lies to the right between f and 2f, below the axis, producing an inverted real image smaller than the object.",
      ),
      part(
        "(b)",
        "Calculate the signed image distance and image height of the first image.",
        [
          "Uses 1/f = 1/do + 1/di.",
          "Calculates correct positive di.",
          "Uses signed magnification −di/do to calculate a negative image height.",
        ],
        `1/di = 1/${focal} − 1/${k * focal}, so di = ${f((focal * k) / (k - 1))} cm. Magnification is −di/do = −1/(${k} − 1), and image height is −${f(h / (k - 1))} cm.`,
      ),
      part(
        "(c)",
        "For the second object position, describe the refracted rays and their backward extensions. Determine image distance and magnification.",
        [
          "Describes the two principal rays diverging on the right and extensions meeting on the left.",
          "Calculates di = −f.",
          "Calculates positive magnification +2.",
        ],
        `The parallel ray passes through the right focus and the center ray stays straight. They diverge after refraction; extending them backward gives an intersection left of the lens. Since do = f/2, 1/di = −1/f, or di = −${focal} cm, and magnification is +2.`,
      ),
      part(
        "(d)",
        "A student claims that a screen at the second image's calculated location will show a sharp image; evaluate this claim using the ray representation.",
        [
          "Rejects the claim because the second image is virtual.",
          "Explains that only backward extensions intersect, so light does not converge there.",
        ],
        "The screen cannot capture a sharp image at that location. The refracted light rays physically travel to the right and only their backward extensions meet at the virtual image on the left.",
      ),
    ],
  };
}
function standing(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const l = r.int(40, 90) / 100,
    v = r.int(320, 355),
    order = r.pick([3, 5, 7]);
  return {
    skill: representations.skill,
    title: "Translation between representations — resonant air column",
    intro:
      `An ideal air column of length ${l} m is closed at x = 0 and open at x = L. The sound speed is ${v} m/s. A loudspeaker excites the resonance for which ${order} quarter-wavelength segments fit in the tube. End corrections are negligible.` +
      original,
    parts: [
      part(
        "(a)",
        "Describe the displacement standing-wave shape at maximum displacement. Specify the locations of all nodes and antinodes relative to L.",
        [
          "Identifies the displacement node at x = 0.",
          "Identifies the displacement antinode at x = L.",
          "Places alternating internal nodes and antinodes at quarter-wavelength spacing.",
          "Describes adjacent antinodes with opposite signed displacements.",
        ],
        `The curve begins at a node at x = 0 and ends at an antinode at L. Nodes occur at ${Array.from({ length: (order + 1) / 2 }, (_, i) => f((2 * i) / order) + "L").join(", ")} and antinodes at ${Array.from({ length: (order + 1) / 2 }, (_, i) => f((2 * i + 1) / order) + "L").join(", ")}. A sinusoidal displacement curve alternates sign between adjacent antinodes.`,
      ),
      part(
        "(b)",
        "Calculate wavelength and resonant frequency, and state the harmonic number relative to the lowest resonance.",
        [
          "Obtains λ = 4L/order.",
          "Calculates frequency v/λ.",
          "Identifies the specified odd harmonic.",
        ],
        `The length contains ${order} quarter-wavelengths, so λ = 4L/${order} = ${f((4 * l) / order)} m. Frequency = v/λ = ${f((v * order) / (4 * l))} Hz. This is the ${order}th harmonic of the fundamental.`,
      ),
      part(
        "(c)",
        "Describe the pressure-amplitude-versus-position representation, including the two boundary conditions and the relationship to displacement antinodes.",
        [
          "Identifies pressure antinode at closed end.",
          "Identifies pressure node at open end.",
          "Identifies pressure nodes at every displacement antinode.",
        ],
        "Pressure amplitude is maximal at the rigid closed end and zero at the open end. Each displacement antinode corresponds to a pressure node, and each displacement node corresponds to a pressure antinode.",
      ),
      part(
        "(d)",
        "The tube is opened at both ends. Determine whether the original frequency is still a resonance and justify using the boundary conditions.",
        [
          "Concludes it is not an ideal open-open resonance.",
          "Explains that the original odd number of quarter-wavelengths cannot satisfy nodes or antinodes of the same type at both ends.",
        ],
        "An open-open air column requires displacement antinodes at both ends, so its length must be an integer multiple of half a wavelength. The original odd number of quarter-wavelengths does not meet that requirement.",
      ),
    ],
  };
}

const experimental: ApFrqTemplate = {
  id: "p2-fr-eda",
  skill: "Experimental design and analysis",
  make: (r) => r.pick([resistivity, photoelectric, calorimetry])(r),
};
function resistivity(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const area = r.int(2, 12),
    rho = r.int(2, 9),
    offset = r.int(1, 8) / 10;
  const slope = rho / area;
  return {
    skill: experimental.skill,
    title: "Experimental design and analysis — wire resistivity",
    stimulus: {
      id: "p2-fr-wire",
      title: "Resistance of a metal wire",
      intro:
        `A student has a long uniform wire of measured cross-sectional area ${area} × 10⁻⁶ m², an adjustable DC supply, voltmeter, ammeter and meterstick. She intends to determine the resistivity of the material. The observed resistance includes an unknown, constant contact resistance. Measurements are shown below.` +
        original,
      table: {
        caption: "Measured resistance",
        headers: ["Length (m)", "Resistance (Ω)"],
        rows: [1, 2, 3, 4, 5].map((l) => [String(l), f(offset + slope * l)]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe a procedure for obtaining the measurements, including instrument placement, independent variable, and control of wire temperature.",
        [
          "Places ammeter in series and voltmeter across the measured wire segment including contacts.",
          "Varies measured wire length while retaining the same wire and contact arrangement.",
          "Measures voltage and current for each length and calculates their ratio.",
          "Limits heating by low current or brief measurements and repeats trials.",
        ],
        "Connect the supply and ammeter in series with the wire, with voltage leads across the selected segment and its contacts. Use a meterstick to select several lengths of the same wire, take V and I for each and calculate V/I. Use brief, low-current trials to maintain similar temperature and repeat measurements.",
      ),
      part(
        "(b)",
        "Describe a graph whose slope gives resistivity after a simple conversion, and explain the meaning of its intercept.",
        [
          "Plots resistance vertically versus length horizontally, labeled with units.",
          "Uses R = ρL/A + Rcontact.",
          "Identifies slope ρ/A and intercept as the contact resistance.",
        ],
        "Plot R in ohms against L in meters. R = ρL/A + Rcontact is linear, the slope equals ρ/A, and the nonzero vertical intercept equals the approximately length-independent contact resistance.",
      ),
      part(
        "(c)",
        "Use the data to calculate the resistivity and contact resistance. Explain the effect of forcing the fitted line through the origin.",
        [
          "Calculates slope from widely separated data and obtains resistivity by multiplying by area.",
          "Determines intercept correctly.",
          "Explains that forcing a fit through zero overestimates the slope and resistivity for a positive contact resistance.",
        ],
        `Using the first and last measurements, slope is approximately (${f(offset + 5 * slope)} − ${f(offset + slope)})/4 = ${f(slope)} Ω/m. Resistivity is ${rho} × 10⁻⁶ Ω·m and intercept is ${offset} Ω. Forcing the line through zero makes the positive resistance offset contribute to the slope and overestimates resistivity.`,
      ),
    ],
  };
}
function photoelectric(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const phi = r.int(15, 26) / 10,
    step = r.int(3, 8),
    start = r.int(8, 12);
  const freqs = [0, 1, 2, 3, 4].map((i) => start + step * i);
  return {
    skill: experimental.skill,
    title: "Experimental design and analysis — photoelectric measurements",
    stimulus: {
      id: "p2-fr-photo",
      title: "Stopping potential data",
      intro:
        `A photoelectric tube is illuminated with several monochromatic light sources. The metal has an unknown work function. The student measures stopping voltage magnitude at each frequency. All values represent averaged observations.` +
        original,
      table: {
        caption: "Measured stopping potentials",
        headers: ["Frequency (× 10¹⁴ Hz)", "Stopping potential (V)"],
        rows: freqs.map((n) => [String(n), f(0.414 * n - phi)]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe an experimental procedure for measuring stopping potential versus frequency, including how to identify the stopping voltage and one precaution.",
        [
          "Uses a photocell circuit with a variable opposing potential and current meter.",
          "Varies monochromatic source frequency systematically, measuring photocurrent.",
          "Increases opposing voltage until photocurrent vanishes to determine stopping potential.",
          "Controls unwanted illumination or repeats trials to reduce measurement error.",
        ],
        "Illuminate the emitting plate with a selected monochromatic source. Use a variable reverse bias between electrodes and measure photocurrent with a sensitive ammeter. Increase the opposing voltage to the point at which current vanishes, record that voltage, and repeat for several frequencies. Shield the tube from ambient light and repeat trials.",
      ),
      part(
        "(b)",
        "Describe how to linearize the data to determine Planck's constant and the work function. State expressions for both from the line.",
        [
          "Plots Vstop vertically against frequency in Hz horizontally.",
          "Uses eVstop = hf − φ.",
          "Identifies h = e times slope and φ = −e times vertical intercept.",
        ],
        "Plot stopping voltage in volts versus frequency in hertz. The photoelectric relation is Vstop = (h/e)f − φ/e. Therefore Planck's constant is the slope times elementary charge, and work function is negative intercept times elementary charge.",
      ),
      part(
        "(c)",
        "Using the table, estimate Planck's constant (e = 1.60 × 10⁻¹⁹ C) and the work function in eV. Predict the effect of doubling intensity at a listed frequency.",
        [
          "Obtains h approximately 6.62 × 10⁻³⁴ J·s from the slope.",
          "Determines work function from the intercept, in eV.",
          "Explains that stopping voltage remains the same since photon energy does not change.",
        ],
        `From the first and last points the slope is about 4.14 × 10⁻¹⁵ V·s, so h ≈ 6.62 × 10⁻³⁴ J·s. Extrapolating to zero frequency gives intercept −${phi} V, hence work function ${phi} eV. Doubling intensity increases photon arrival rate but not individual photon energy, so stopping potential is unchanged.`,
      ),
    ],
  };
}
function calorimetry(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const m = r.int(2, 10) / 10,
    c = r.int(5, 12) * 100,
    p = r.int(20, 80),
    loss = r.int(2, 10),
    room = r.int(18, 25);
  return {
    skill: experimental.skill,
    title: "Experimental design and analysis — thermal capacity",
    stimulus: {
      id: "p2-fr-cal",
      title: "Heating a metal block",
      intro:
        `A ${m} kg metal block initially at ${room} °C is fitted with an electric heater and a temperature probe. Heater power is ${p} W. A calibration shows an approximately constant ${loss} W heat loss to the room over the temperature range studied. Block temperature is recorded at fixed elapsed times.` +
        original,
      table: {
        caption: "Temperature readings",
        headers: ["Elapsed time (s)", "Temperature (°C)"],
        rows: [0, 10, 20, 30, 40].map((t) => [String(t), f(room + ((p - loss) * t) / (m * c))]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe how to obtain a second series of measurements at a different heater power to test the proportionality of heating rate to net power.",
        [
          "Measures voltage and current and obtains heater power as VI.",
          "Uses the same mass and material and initial temperature range.",
          "Measures temperature versus time, using steady thermal contact and repeating trials.",
          "Accounts for the heat loss at the second power or verifies the calibration remains applicable.",
        ],
        "Adjust supply voltage, measure voltage across the heater and current through it, and calculate VI. Keep the same block, thermometer placement, insulation and initial temperature range. Record temperatures over time and repeat; independently determine or verify the loss rate for the new conditions so net power can be compared.",
      ),
      part(
        "(b)",
        "Describe a graph to determine the heat capacity of the block from the original series, including its axes and the slope relation.",
        [
          "Plots temperature versus time with units.",
          "Uses net input power P − Ploss = mc ΔT/Δt.",
          "Identifies heat capacity mc = net power divided by slope.",
        ],
        "Plot temperature in °C versus time in seconds. The slope is dT/dt = (P − Ploss)/(mc). Divide the net delivered power by the slope to obtain the block heat capacity in J/K.",
      ),
      part(
        "(c)",
        "Use the data to determine the specific heat capacity of the metal. Explain the direction of error if energy loss is ignored.",
        [
          "Determines slope from two separated data points.",
          "Obtains specific heat by dividing net power by slope and mass.",
          "Explains that ignoring power loss overestimates the specific heat.",
        ],
        `Slope ≈ (${f(room + ((p - loss) * 40) / (m * c))} − ${room})/40 = ${f((p - loss) / (m * c))} K/s. Then c = (${p} − ${loss})/(${m} × ${f((p - loss) / (m * c))}) ≈ ${c} J/(kg·K). Using full heater power assigns excess energy to the block and overestimates c.`,
      ),
    ],
  };
}

const qualitative: ApFrqTemplate = {
  id: "p2-fr-qqt",
  skill: "Qualitative/quantitative translation",
  make: (r) => r.pick([dielectric, interference, decays])(r),
};
function dielectric(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const capacitance = r.int(3, 18),
    v = r.int(5, 30),
    k = r.int(2, 6);
  return {
    skill: qualitative.skill,
    title: "Qualitative/quantitative translation — isolated capacitor",
    intro:
      `A parallel-plate capacitor of capacitance ${capacitance} µF is charged to ${v} V. The battery is disconnected and a dielectric slab of relative permittivity ${k} completely fills the gap without changing plate separation. Neglect fringing and free charge leakage.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict changes in free plate charge, field magnitude and potential difference when the dielectric is inserted. Justify qualitatively.",
        [
          "States that free plate charge stays constant because the capacitor is isolated.",
          "States that the field decreases because polarization produces an opposing field.",
          "States that voltage decreases because field decreases at fixed separation.",
        ],
        "Charge cannot leave either isolated plate. Polarization of the dielectric creates internal field opposing the original plate field, lowering the net field. Voltage equals field times plate separation, so it decreases as well.",
      ),
      part(
        "(b)",
        "Derive expressions for the final potential difference and energy stored relative to the initial values using dielectric constant κ. Calculate the final energy.",
        [
          "Uses final capacitance κC and obtains Vfinal = Vinitial/κ at fixed charge.",
          "Obtains Ufinal = Uinitial/κ using Q²/(2C).",
          "Calculates the final energy correctly.",
        ],
        `Since Q stays fixed and capacitance increases by κ, final voltage is Vinitial/κ. Energy Q²/(2C) falls to Uinitial/κ. Thus the final stored energy equals ${f((capacitance * v * v) / (2 * k))} µJ.`,
      ),
      part(
        "(c)",
        "If the battery had remained connected instead, would stored energy have increased or decreased? Support with an equation and physical reasoning.",
        [
          "States energy increases and uses U = CV²/2 at fixed voltage.",
          "Explains that battery transfers charge and energy as capacitance increases.",
        ],
        "With the battery connected, voltage stays fixed. Stored energy CV²/2 increases by κ because capacitance increases, and the battery delivers additional charge and electrical energy.",
      ),
    ],
  };
}
function interference(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const wavelength = r.int(42, 65) * 10,
    d = r.int(2, 9) / 10,
    l = r.int(1, 5),
    index = r.pick([1.25, 1.4, 1.5, 1.6]);
  return {
    skill: qualitative.skill,
    title: "Qualitative/quantitative translation — immersion interferometer",
    intro:
      `Two narrow slits spaced ${d} mm apart are illuminated in phase with light of vacuum wavelength ${wavelength} nm. A screen is ${l} m from the slits. The entire region is first air and then filled with a transparent liquid of refractive index ${index}; the geometry remains fixed. Assume small angles.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict what happens to bright-fringe spacing and the central maximum after immersion, reasoning from path differences.",
        [
          "Predicts spacing decreases.",
          "Explains that wavelength is shorter in liquid, so a smaller path difference suffices for adjacent maxima.",
          "States central maximum stays fixed because path difference there is zero.",
        ],
        "The light travels more slowly in liquid while frequency stays fixed, giving shorter wavelength. Adjacent constructive conditions require path differences separated by one wavelength, so they occur closer together. The central point still has equal paths and stays bright.",
      ),
      part(
        "(b)",
        "Derive fringe spacing in the liquid in terms of vacuum wavelength λ₀, screen distance L, slit separation d and liquid index n. Calculate the spacing.",
        [
          "Uses d sin θ = mλ and λ = λ₀/n.",
          "Uses small-angle geometry y ≈ L sin θ to obtain Δy = Lλ₀/(nd).",
          "Calculates spacing in meters or millimeters.",
        ],
        `In liquid, maxima satisfy d sin θ = mλ₀/n. Since y ≈ L sin θ, ym = mLλ₀/(nd). Thus Δy = Lλ₀/(nd) = ${f((l * wavelength) / (1000 * index * d))} mm.`,
      ),
      part(
        "(c)",
        "A student instead wants the original air fringe spacing while the liquid remains in place. Describe one change to the screen distance and quantify it.",
        [
          "States the screen distance must increase.",
          "Obtains a new distance nL, with reasoning based on spacing proportional to L/n.",
        ],
        `Increasing screen distance restores the original separation because Δy varies with L/n. Set Lnew/n = Lold, so the new screen distance is ${f(index * l)} m.`,
      ),
    ],
  };
}
function decays(r: ApRandom): ReturnType<ApFrqTemplate["make"]> {
  const half = r.int(2, 14),
    count = r.int(20, 90) * 80,
    k = r.int(2, 5);
  return {
    skill: qualitative.skill,
    title: "Qualitative/quantitative translation — radioactive tracers",
    intro:
      `Two sealed samples initially contain ${count} undecayed nuclei each. Sample A has half-life ${half} h. Sample B has half-life ${2 * half} h. Activity is defined as the expected number of decays per unit time and is proportional to the number of undecayed nuclei for a given isotope. Consider time ${2 * k * half} h after the samples are prepared.` +
      original,
    parts: [
      part(
        "(a)",
        "Compare initial activities and explain which sample has more remaining nuclei at the specified time.",
        [
          "States A initially has greater activity.",
          "Explains A has greater decay probability per unit time because its half-life is shorter.",
          "States B has more survivors because fewer half-lives have elapsed for B.",
        ],
        "Initially the numbers are equal but A has twice the decay constant, so its activity is greater. At the specified time A has undergone twice as many half-lives as B, and B has more surviving nuclei.",
      ),
      part(
        "(b)",
        "Using N₀ and k, where k is the number of elapsed half-lives for B, derive expressions for both remaining populations and their activity ratio A/B. Calculate the ratio at the specified time.",
        [
          "Obtains NA = N₀/2²ᵏ and NB = N₀/2ᵏ.",
          "Uses decay constant proportional to inverse half-life and activity proportional to λN.",
          "Obtains ratio 2/2ᵏ and correct numerical value.",
        ],
        `B has completed ${k} half-lives and A has completed ${2 * k}. Thus NA = N₀/2²ᵏ and NB = N₀/2ᵏ. Since λA = 2λB, activity ratio equals 2NA/NB = 2/2ᵏ = ${f(2 / 2 ** k)}.`,
      ),
      part(
        "(c)",
        "Can the activities become equal even though the surviving populations are unequal? Determine the first time this happens.",
        [
          "Uses activity ratio 2/2ᵏ = 1 to obtain k = 1.",
          "Identifies time of one B half-life, with twice as many B nuclei remaining.",
        ],
        `Yes. Equality occurs for k = 1, when A has completed two half-lives and B one. B has twice as many surviving nuclei but half the decay constant, so both activities match at ${2 * half} h.`,
      ),
    ],
  };
}

// buildApForm rotates its fixed shuffled order [3, 1, 0, 2] for four entries.
// This arrangement gives MR, translation, experimental design, then Q/Q.
export const PHYSICS_2_FRQ: Partial<ApBank> = {
  frqTemplates: [experimental, representations, qualitative, mathematical],
};
