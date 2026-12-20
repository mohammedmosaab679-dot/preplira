import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

type Made = ReturnType<ApFrqTemplate["make"]>;
const MR = "Mathematical routines";
const TR = "Translation between representations";
const LAB = "Experimental design and analysis";
const QT = "Qualitative/quantitative translation";
const original = " Scenario and data written for Preplira practice.";
const n = (x: number) => String(Number(x.toPrecision(5))).replace("-", "−");
function part(label: string, prompt: string, points: string[], sample: string): ApFrqPart {
  return { label, prompt, guide: points.map((p) => "1 point: " + p), sample };
}

function chargedCylinder(r: ApRandom): Made {
  const a = r.int(2, 12),
    p = r.int(2, 15),
    b = r.int(2, 9);
  return {
    skill: MR,
    title: "Mathematical routines — graded cylindrical charge",
    intro:
      `An effectively infinite insulating cylinder has radius a = ${a} cm and volume density ρ(r) = ρ₀r/a for r ≤ a, where ρ₀ = ${p} nC/m³. A coaxial grounded conducting shell has inner radius b = ${b * a} cm. Neglect end effects.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive the charge per unit length λ(r) within radius r ≤ a.",
        [
          "Uses cylindrical annulus volume per length 2πs ds.",
          "Integrates 2πρ₀s²/a from 0 to r.",
          "Obtains λ(r) = 2πρ₀r³/(3a).",
        ],
        "The annular volume per unit length is 2πs ds. Integrating 2πρ₀s²/a yields λ(r) = 2πρ₀r³/(3a).",
      ),
      part(
        "(b)",
        "Using Gauss’s law, derive expressions for electric field magnitude in both 0 < r < a and a < r < b.",
        [
          "Chooses a coaxial cylindrical Gaussian surface and states flux E2πrℓ.",
          "Obtains interior field ρ₀r²/(3ε₀a).",
          "Uses full enclosed linear charge 2πρ₀a²/3 for the gap.",
          "Obtains gap field ρ₀a²/(3ε₀r).",
        ],
        "Gauss’s law E2πrℓ = λ(r)ℓ/ε₀ gives E = ρ₀r²/(3ε₀a) inside. Outside the cylinder λ remains 2πρ₀a²/3, so E = ρ₀a²/(3ε₀r) in the gap.",
      ),
      part(
        "(c)",
        "Derive the potential difference V(a) − V(b).",
        ["Uses V(a) − V(b) = ∫ₐᵇ E dr.", "Obtains ρ₀a² ln(b/a)/(3ε₀)."],
        "Integrating the outward gap field from a to b yields V(a) − V(b) = ρ₀a² ln(b/a)/(3ε₀), positive because potential decreases outward.",
      ),
      part(
        "(d)",
        "Determine the induced charge per unit length on the inner shell surface.",
        ["Obtains −2πρ₀a²/3 using zero field inside metal."],
        "A Gaussian cylinder inside the metal has zero flux, so the induced charge per length must cancel the insulator charge per length, giving −2πρ₀a²/3.",
      ),
    ],
  };
}

function taperedResistor(r: ApRandom): Made {
  const l = r.int(2, 15),
    a = r.int(2, 12),
    v = r.int(3, 20);
  return {
    skill: MR,
    title: "Mathematical routines — nonuniform resistive element",
    intro:
      `A resistor of length L = ${l} cm has constant resistivity ρ and cross-sectional area A(x) = A₀(1 + x/L), with A₀ = ${a} mm², for 0 ≤ x ≤ L. An ideal source maintains the left end at V₀ = ${v} V and the right end at zero. Assume a one-dimensional steady current.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive the total resistance using differential elements.",
        ["Writes dR = ρ dx/A(x).", "Integrates over the entire length.", "Obtains R = ρL ln 2/A₀."],
        "An element contributes dR = ρ dx/[A₀(1+x/L)]. Integrating over x from zero to L gives R = ρL ln 2/A₀.",
      ),
      part(
        "(b)",
        "Derive current density and electric field as functions of x.",
        [
          "Uses I = V₀A₀/(ρL ln 2).",
          "Uses J = I/A(x).",
          "Uses E = ρJ and obtains E = V₀/[L ln 2 (1+x/L)], directed +x.",
        ],
        "Current is V₀/R = V₀A₀/(ρL ln 2). Thus J(x) = V₀/[ρL ln 2 (1+x/L)], and E(x) = ρJ = V₀/[L ln 2 (1+x/L)] toward positive x.",
      ),
      part(
        "(c)",
        "Derive the potential V(x) inside the resistor.",
        ["Integrates −E from 0 to x, with V(0) = V₀.", "Obtains V(x) = V₀[1 − ln(1+x/L)/ln 2]."],
        "V(x) = V₀ − ∫₀ˣ E(s) ds = V₀[1 − ln(1+x/L)/ln 2]. At x = L the potential is zero as required.",
      ),
      part(
        "(d)",
        "Compare power dissipated in the left half and right half.",
        [
          "Uses I²R with identical current in both halves.",
          "Concludes left half dissipates more because its integrated resistance is higher.",
        ],
        "The same current passes through both halves, so their powers are proportional to their resistances. Every corresponding element in the left half has smaller area and greater resistance, so the left half dissipates more.",
      ),
    ],
  };
}

function inductionRail(r: ApRandom): Made {
  const b = r.int(2, 9),
    l = r.int(2, 12),
    a = r.int(2, 10),
    res = r.int(2, 15);
  return {
    skill: MR,
    title: "Mathematical routines — accelerating induction rail",
    intro:
      `A conducting bar of length ℓ = ${l} cm slides rightward on horizontal frictionless rails. A uniform field B = ${b} T points into the page, a resistor R = ${res} Ω joins the rails to the left, and the bar starts from rest at x = 0. An external drive maintains constant acceleration a = ${a} m/s². Ignore self-inductance.` +
      original,
    parts: [
      part(
        "(a)",
        "Derive the induced emf as a function of time and identify current direction viewed from above the page.",
        [
          "Uses flux magnitude Bℓx.",
          "Differentiates x = at²/2 to obtain emf Bℓat.",
          "Identifies counterclockwise current to oppose increasing into-page flux.",
        ],
        "The flux magnitude is Bℓat²/2, so Faraday’s law gives emf Bℓat. Into-page flux increases, requiring an out-of-page induced field and counterclockwise current.",
      ),
      part(
        "(b)",
        "Derive the drive force as a function of time for bar mass m.",
        [
          "Obtains induced current Bℓat/R.",
          "Magnetic force is leftward with magnitude B²ℓ²at/R.",
          "Applies Newton’s second law to obtain Fdrive = ma + B²ℓ²at/R.",
        ],
        "The current Bℓat/R produces leftward magnetic force IℓB. Thus Fdrive − B²ℓ²at/R = ma and Fdrive = ma + B²ℓ²at/R.",
      ),
      part(
        "(c)",
        "Derive the energy dissipated by the resistor from time 0 to T.",
        ["Uses P = I²R = B²ℓ²a²t²/R.", "Integrates to obtain B²ℓ²a²T³/(3R)."],
        "Resistor power is B²ℓ²a²t²/R. Integrating the quadratic in time from zero to T gives B²ℓ²a²T³/(3R).",
      ),
      part(
        "(d)",
        "Explain how the drive's work is shared between the bar and resistor.",
        [
          "Includes increase in bar kinetic energy ma²T²/2.",
          "Includes resistor heat from part (c) and conservation of energy.",
        ],
        "The drive supplies the bar’s kinetic energy ma²T²/2 plus the resistor heat B²ℓ²a²T³/(3R). The magnetic interaction transfers mechanical energy into the circuit.",
      ),
    ],
  };
}

function hollowSphere(r: ApRandom): Made {
  const a = r.int(2, 11),
    b = r.int(2, 7),
    q = r.int(2, 16);
  return {
    skill: TR,
    title: "Translation between representations — concentric charged shells",
    intro:
      `Two thin concentric conducting shells have radii a = ${a} cm and b = ${a * b} cm. Their net charges are +Q and −2Q, respectively, with Q = ${q} nC. There are no other charges. Set V = 0 at infinity and take outward radial field as positive.` +
      original,
    parts: [
      part(
        "(a)",
        "Draw a cross section and label the charge on each shell surface.",
        [
          "Draws concentric shells with labeled radii.",
          "Shows +Q on outer face of inner shell and zero on its inner face.",
          "Shows −Q on each face of outer shell.",
        ],
        "Draw circles of radii a and b. The inner shell has zero charge on its inner face and +Q on its outer face. The outer shell has −Q on its inner face and −Q on its outer face.",
      ),
      part(
        "(b)",
        "Derive signed radial field in the three open regions using Gauss’s law.",
        [
          "Uses spherical area 4πr² and Gauss’s law.",
          "E = 0 for r < a.",
          "E = kQ/r² for a < r < b.",
          "E = −kQ/r² for r > b.",
        ],
        "E4πr² = Qenclosed/ε₀. The enclosed charges are zero, +Q and −Q respectively, so the radial fields are 0, kQ/r² and −kQ/r².",
      ),
      part(
        "(c)",
        "Sketch signed E versus r. Label the field on either side of b.",
        [
          "Shows zero inside and positive decreasing curve between shells.",
          "Shows jumps at a and b; labels E just inside b as kQ/b² and just outside as −kQ/b².",
          "Shows negative curve approaching zero from below beyond b.",
        ],
        "The graph is zero until a, jumps positive and falls as inverse square to kQ/b². At b it jumps to −kQ/b² and rises toward zero from below.",
      ),
      part(
        "(d)",
        "Determine V(b) and describe the potential graph in the inter-shell region.",
        [
          "Obtains V(b) = −kQ/b.",
          "Describes continuous decreasing V from a to b, because E is outward.",
        ],
        "The exterior behaves as net charge −Q so V(b) = −kQ/b. From a to b the field is positive, meaning potential decreases outward continuously with negative slope.",
      ),
    ],
  };
}

function rcGraph(r: ApRandom): Made {
  const c = r.int(2, 16),
    res = r.int(2, 12),
    v = r.int(3, 20);
  return {
    skill: TR,
    title: "Translation between representations — capacitor switching",
    intro:
      `A capacitor C = ${c} μF is initially uncharged. At t = 0 a switch connects it through R = ${res} kΩ to an ideal battery V = ${v} V. At t = RC ln 2 a second switch disconnects the battery and connects the capacitor across a resistor of resistance 2R.` +
      original,
    parts: [
      part(
        "(a)",
        "Draw the two circuit configurations, label capacitor polarity and conventional current direction.",
        [
          "Shows source, R and C in a closed series charging loop.",
          "Shows disconnected source and closed C–2R discharging loop.",
          "Labels charging polarity and opposite current directions in the two loops.",
        ],
        "First draw a single loop containing battery, R, and C, with current toward the positive capacitor plate. Second draw a loop containing C and 2R only, current leaving the positive plate.",
      ),
      part(
        "(b)",
        "Derive Q(t) during charging from the loop equation.",
        [
          "Writes V − IR − Q/C = 0 and I = dQ/dt.",
          "Separates variables and integrates with zero initial charge.",
          "Obtains Q = CV(1 − exp(−t/RC)).",
        ],
        "V − R dQ/dt − Q/C = 0; integration gives ln[(CV−Q)/(CV)] = −t/RC. Thus Q = CV(1 − exp(−t/RC)).",
      ),
      part(
        "(c)",
        "Sketch capacitor voltage and signed current (positive toward its positive plate) through the switch event and afterward.",
        [
          "Voltage rises exponentially from zero to V/2.",
          "Voltage remains continuous and decays exponentially with time constant 2RC.",
          "Current starts at V/R and falls to V/(2R).",
          "Current jumps to −V/(4R) then approaches zero from below.",
        ],
        "Voltage increases concavely down to V/2, then decreases continuously with time constant 2RC. Current starts at V/R and falls to V/(2R), jumps to −V/(4R), then exponentially approaches zero.",
      ),
      part(
        "(d)",
        "Find energy dissipated after switching to the 2R resistor.",
        [
          "Uses capacitor energy CVswitch²/2.",
          "Concludes all CV²/8 is dissipated, with a correct numerical value.",
        ],
        `At the switch Vc = V/2, so the entire remaining energy CV²/8 = ${n((c * v * v) / 8)} μJ is dissipated by the resistor as charge decays to zero.`,
      ),
    ],
  };
}

function fluxGraph(r: ApRandom): Made {
  const a = r.int(2, 12),
    b = r.int(2, 10),
    res = r.int(2, 14);
  return {
    skill: TR,
    title: "Translation between representations — field pulse",
    intro:
      `A horizontal single-turn loop of area A = ${a} m² and resistance R = ${res} Ω is subjected to a uniform perpendicular field. Positive field points out of the page. The field is zero at t = 0, rises linearly to B₀ = ${b} T at t = 2 s, remains constant until t = 5 s, then falls linearly to −B₀ at t = 9 s and remains there. Neglect self-inductance.` +
      original,
    parts: [
      part(
        "(a)",
        "Sketch signed magnetic flux versus time throughout the event.",
        [
          "Starts at zero and rises linearly to AB₀ at 2 s.",
          "Shows constant AB₀ from 2 to 5 s.",
          "Drops linearly to −AB₀ at 9 s, crossing zero at 7 s.",
        ],
        "Flux is AB, so plot a rising straight segment from zero to AB₀, a plateau to 5 s, then a falling line crossing zero at 7 s and reaching −AB₀ at 9 s.",
      ),
      part(
        "(b)",
        "Sketch signed induced current versus time, taking counterclockwise current as positive.",
        [
          "Applies I = −A(dB/dt)/R.",
          "Shows −AB₀/(2R) from 0 to 2 s.",
          "Shows zero from 2 to 5 s.",
          "Shows +AB₀/(2R) from 5 to 9 s followed by zero.",
        ],
        "The current is −A/R times the field slope. It is −AB₀/(2R), then zero, then +AB₀/(2R), and finally zero after 9 s.",
      ),
      part(
        "(c)",
        "Explain the current direction immediately before and immediately after t = 7 s.",
        [
          "Identifies counterclockwise direction on both sides.",
          "Explains the same negative rate of flux change even when flux changes sign.",
        ],
        "The current is counterclockwise both before and after 7 s because the field is decreasing at a constant rate; passing through zero flux does not reverse its derivative.",
      ),
      part(
        "(d)",
        "Calculate the energy dissipated from t = 0 to t = 9 s and represent the power on a sketch.",
        [
          "Uses P = I²R.",
          "Shows positive equal power over both ramp intervals and zero during plateau.",
          "Obtains 6A²B₀²/(4R) with numerical value.",
        ],
        `Power is A²B₀²/(4R) during both ramps, zero during the plateau, and positive regardless of current direction. Total ramp duration is 6 s, so energy is ${n((6 * a * a * b * b) / (4 * res))} J.`,
      ),
    ],
  };
}

function capacitorLab(r: ApRandom): Made {
  const res = r.int(2, 15),
    c = r.int(2, 18),
    v = r.int(3, 20);
  const tau = res * c;
  return {
    skill: LAB,
    title: "Experimental design and analysis — unknown capacitance",
    intro:
      `A student has an unknown capacitor, a known ${res} kΩ resistor, an ideal ${v} V source, a switch, leads, and a high-input-resistance voltage sensor with timer. The student records capacitor voltage during discharge after initially charging it to source voltage.` +
      original,
    stimulus: {
      id: `pce-cap-lab-${res}-${c}-${v}`,
      title: "Discharge measurements",
      table: {
        caption: "Invented voltage measurements",
        headers: ["Time (ms)", "Capacitor voltage (V)"],
        rows: [0, 1, 2, 3, 4].map((j) => [n((j * tau) / 2), n(v * Math.exp(-j / 2))]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe a procedure to obtain data for finding capacitance. Include circuit connections and how timing begins.",
        [
          "Charges capacitor across source, then disconnects source.",
          "Connects known resistor across capacitor and high-resistance sensor in parallel.",
          "Records voltage and elapsed time from connection, with multiple measurements.",
        ],
        "Charge C across the source, disconnect it, and close a separate discharge loop containing the known resistor. Keep the sensor across C and record voltage versus time starting when that loop is closed.",
      ),
      part(
        "(b)",
        "Specify axes for a linear graph and derive how capacitance is extracted from its slope.",
        [
          "Plots ln(Vc/V₀) versus time.",
          "Uses exponential discharge or derives ln(Vc/V₀) = −t/(RC).",
          "Obtains C = −1/(R slope).",
        ],
        "Plot ln(Vc/V₀) on the vertical axis and time in seconds on the horizontal axis. Exponential discharge gives slope = −1/(RC), so C = −1/(R slope).",
      ),
      part(
        "(c)",
        "Use the provided data to estimate capacitance, showing slope calculation and units.",
        [
          "Uses two separated points or a best-fit slope with time converted to seconds.",
          "Obtains capacitance approximately equal to the generated value.",
        ],
        `Between first and last points the log ratio is ln(${n(v * Math.exp(-2))}/${v}) ≈ −2 over ${n((2 * tau) / 1000)} s. The slope is approximately −${n(1000 / tau)} s⁻¹, giving C ≈ ${c} μF.`,
      ),
      part(
        "(d)",
        "If the sensor has finite input resistance comparable to R, predict how the estimated C changes if the student uses only the known resistor value. Justify.",
        [
          "Identifies additional parallel current path reducing effective resistance.",
          "Predicts underestimated capacitance using R instead of smaller effective resistance.",
        ],
        "The sensor adds a parallel discharge path, lowering effective resistance and time constant. Dividing the measured time constant by R rather than the smaller resistance therefore underestimates C.",
      ),
    ],
  };
}

function magneticLab(r: ApRandom): Made {
  const length = r.int(2, 12),
    b = r.int(2, 18),
    step = r.int(2, 9);
  return {
    skill: LAB,
    title: "Experimental design and analysis — magnetic force measurement",
    intro:
      `An apparatus holds a long straight horizontal test wire above a digital force sensor. The wire has active length ℓ = ${length} cm in an approximately uniform horizontal magnetic field perpendicular to the wire. The sensor reads signed vertical force on the wire. An adjustable DC supply, ammeter and ruler are available.` +
      original,
    stimulus: {
      id: `pce-mag-lab-${length}-${b}-${step}`,
      title: "Force sensor readings",
      table: {
        caption: "Invented readings",
        headers: ["Current (A)", "Force (mN)"],
        rows: [-2, -1, 0, 1, 2].map((j) => [
          n((j * step) / 2),
          n(5 + ((length / 100) * b * j * step) / 2),
        ]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe the procedure to determine the magnetic field magnitude, including at least one control.",
        [
          "Measures active wire length and maintains perpendicular orientation.",
          "Varies signed current and measures actual current with ammeter.",
          "Records force at multiple currents including zero, keeping geometry fixed.",
        ],
        "Measure the active length, orient the wire perpendicular to the field and keep its position fixed. Record sensor force and actual ammeter current for several values, including zero and reversed current.",
      ),
      part(
        "(b)",
        "Identify a linear graph and derive how its slope determines B.",
        [
          "Plots signed force versus signed current.",
          "Uses F = IℓB plus a constant sensor offset.",
          "Obtains B = absolute slope divided by active length.",
        ],
        "Plot signed force vertically and current horizontally. The equation F = F₀ ± IℓB is linear, with slope magnitude ℓB, so divide its absolute value by the measured active length.",
      ),
      part(
        "(c)",
        "Calculate field magnitude from the table. Account for the sensor offset.",
        [
          "Computes slope from distinct currents and force readings with consistent units.",
          "Reports the correct field magnitude in tesla or millitesla.",
        ],
        `Using endpoints removes the offset: slope = ${n(((2 * length) / 100) * b * step)} mN/(${2 * step} A) = ${n((length * b) / 100)} mN/A. Dividing by ${n(length / 100)} m gives ${b} mT.`,
      ),
      part(
        "(d)",
        "Suppose the wire is tilted to 60° relative to the field while the measured force is still along the force direction. Predict the error if the perpendicular model is used.",
        [
          "Uses force proportional to sin 60°.",
          "Predicts inferred field is too small by factor sin 60°.",
        ],
        "Force becomes IℓB sin 60°, so the slope is reduced. Ignoring the angle yields B sin 60°, an underestimate of the actual field magnitude.",
      ),
    ],
  };
}

function resistivityLab(r: ApRandom): Made {
  const a = r.int(2, 12),
    rho = r.int(2, 18),
    step = r.int(2, 9);
  return {
    skill: LAB,
    title: "Experimental design and analysis — resistance and geometry",
    intro:
      `A student has wire of cross-sectional area ${a} mm², a variable DC supply, a voltmeter, ammeter and movable contacts. The student measures the resistance of several different lengths of the same wire at low current, keeping temperature constant. Contact and lead resistance introduce a constant offset.` +
      original,
    stimulus: {
      id: `pce-res-lab-${a}-${rho}-${step}`,
      title: "Resistance for different lengths",
      table: {
        caption: "Invented measurements",
        headers: ["Length (m)", "Measured resistance (Ω)"],
        rows: [1, 2, 3, 4, 5].map((j) => [n(j * step), n(0.2 + ((rho / a) * j * step) / 100)]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe how to measure resistance for several lengths and control temperature.",
        [
          "Sets the contact separation using a measured length.",
          "Uses series ammeter and voltmeter across the measured path.",
          "Uses small current, repeats for varied lengths and avoids significant heating.",
        ],
        "Measure contact separation with a ruler. Connect the ammeter in series and voltmeter across the measured section and contacts. Divide voltage by current for different lengths, keeping current low and allowing cooling.",
      ),
      part(
        "(b)",
        "Derive an equation for measured resistance as a function of length and identify graph axes.",
        [
          "States intrinsic R = ρL/A.",
          "Adds a constant contact resistance R₀.",
          "Plots measured resistance versus length with slope ρ/A and intercept R₀.",
        ],
        "Measured resistance equals ρL/A + R₀. Plot R vertically against L horizontally; the slope represents resistivity divided by area and the intercept represents contact resistance.",
      ),
      part(
        "(c)",
        "Estimate resistivity from the data using the graph or two widely separated values.",
        [
          "Computes resistance-length slope subtracting off the intercept.",
          "Multiplies by area converted to square meters and obtains correct resistivity.",
        ],
        `Slope = (${n(0.2 + ((rho / a) * 5 * step) / 100)} − ${n(0.2 + ((rho / a) * step) / 100)})/(${4 * step}) = ${n(rho / a / 100)} Ω/m. Multiplying by ${a} × 10⁻⁶ m² gives ${rho} × 10⁻⁸ Ω·m.`,
      ),
      part(
        "(d)",
        "A student instead uses a single short length and calculates ρ = RA/L. Predict the systematic error and explain.",
        [
          "Identifies positive offset independent of length.",
          "Explains overestimate from extra R₀A/L, strongest for short length.",
        ],
        "The calculation includes positive contact resistance, adding R₀A/L to the intrinsic resistivity. The derived value is too large, especially when the length is short.",
      ),
    ],
  };
}

function dielectricCompare(r: ApRandom): Made {
  const c = r.int(2, 16),
    v = r.int(3, 18),
    k = r.int(2, 9);
  return {
    skill: QT,
    title: "Qualitative/quantitative translation — insertion of a dielectric",
    intro:
      `Two identical parallel-plate capacitors each have capacitance C = ${c} μF and initial voltage V = ${v} V. Capacitor A is disconnected from its source, but B remains attached to an ideal source. A dielectric of relative permittivity κ = ${k} completely fills each gap. Plate spacing does not change.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict whether electric field magnitude in each gap increases, decreases, or remains unchanged; justify.",
        [
          "Predicts decrease in A using fixed charge and polarization or increased capacitance.",
          "Predicts unchanged field in B using fixed voltage and spacing.",
        ],
        "Field in A decreases because charge is fixed and the dielectric increases capacitance, reducing voltage. Field in B remains unchanged because its source holds voltage fixed and plate spacing is unchanged.",
      ),
      part(
        "(b)",
        "Derive ratios of final to initial charge and stored energy for each capacitor.",
        [
          "A has charge ratio 1 and uses Q²/(2C).",
          "A has stored energy ratio 1/κ.",
          "B has charge ratio κ using Q = CV.",
          "B has stored energy ratio κ using CV²/2.",
        ],
        "A retains its initial charge, while stored energy falls to 1/κ of initial energy. In B, charge increases by κ and energy by κ because voltage remains constant.",
      ),
      part(
        "(c)",
        "Calculate the energy stored after insertion in each capacitor and reconcile with the initial field prediction.",
        [
          "Calculates both energies accurately.",
          "Connects U = εE² times gap volume divided by two to changing E and permittivity.",
        ],
        `Initial energy is ${n((c * v * v) / 2)} μJ. A ends at ${n((c * v * v) / (2 * k))} μJ and B at ${n((k * c * v * v) / 2)} μJ. Permittivity increases by κ but field falls by κ in A, giving the factor 1/κ; in B field stays fixed, giving κ.`,
      ),
    ],
  };
}

function orbitCompare(r: ApRandom): Made {
  const b = r.int(2, 12),
    u = r.int(2, 16),
    k = r.int(2, 9);
  return {
    skill: QT,
    title: "Qualitative/quantitative translation — particles in a spectrometer",
    intro:
      `Two positive ions have the same mass m and charge magnitudes q and ${k}q. Both start from rest, accelerate through potential drop U = ${u} V, and enter a uniform B = ${b} T field perpendicular to their velocities. Ignore relativity and other forces.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict which ion has greater speed and which follows the larger circular path. Justify qualitatively.",
        [
          "Higher charge gains greater kinetic energy across the same voltage, so is faster.",
          "Higher charge has smaller radius because magnetic force scales with charge as well as speed.",
        ],
        "The higher-charge ion gains more energy and reaches higher speed. At the same voltage, kinetic energy scales with charge, so speed scales with its square root. Magnetic acceleration therefore grows faster than speed squared, giving a smaller radius.",
      ),
      part(
        "(b)",
        "Derive the speed ratio and orbit radius ratio (higher-charge ion divided by lower-charge ion).",
        [
          "Uses qU = mv²/2.",
          "Obtains speed ratio √κ where κ is charge multiplier.",
          "Uses qvB = mv²/r.",
          "Obtains radius ratio 1/√κ.",
        ],
        `Energy conservation gives v = √(2qU/m), so speed ratio is √${k}. The magnetic radius equals mv/(qB), giving ratio √${k}/${k} = 1/√${k}.`,
      ),
      part(
        "(c)",
        "Derive the period ratio and explain how it follows from the speed and radius predictions.",
        [
          "Uses T = 2πr/v or T = 2πm/(qB).",
          "Gives period ratio 1/κ and reconciles smaller orbit and greater speed.",
        ],
        `T = 2πr/v, so the ratio is (1/√${k})/(√${k}) = 1/${k}. The higher-charge particle completes a smaller circumference at greater speed, consistent with shorter period.`,
      ),
    ],
  };
}

function inductorCompare(r: ApRandom): Made {
  const l = r.int(2, 16),
    res = r.int(2, 12),
    v = r.int(3, 20);
  return {
    skill: QT,
    title: "Qualitative/quantitative translation — two inductive branches",
    intro:
      `Two independent circuits have ideal sources of emf ${v} V and resistances R = ${res} Ω. Circuit A has series inductance L = ${l} mH and circuit B has 3L. Both switches close at t = 0 from zero current.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict which current rises faster initially and compare long-time currents. Justify both.",
        [
          "Identifies A rises faster because initial voltage across inductors is same and dI/dt = V/L.",
          "States equal final currents V/R because steady inductor voltage vanishes.",
        ],
        "Initially the full emf appears across each inductor, so A has greater initial slope due to smaller inductance. Both approach V/R because inductor voltage vanishes in steady state.",
      ),
      part(
        "(b)",
        "Derive the current functions and the ratio of times needed to reach half of final current.",
        [
          "Writes V − IR − L dI/dt = 0 for A.",
          "Solves to obtain I_A = (V/R)[1 − exp(−Rt/L)].",
          "Uses 3L for B’s time constant.",
          "Obtains half-current time ratio tB/tA = 3.",
        ],
        "Integrating the loop differential equation with I(0) = 0 gives I_A = V/R times [1 − exp(−Rt/L)]. For B replace L by 3L. Setting current to V/(2R) yields tA = L ln 2/R and tB = 3L ln 2/R.",
      ),
      part(
        "(c)",
        "At steady state calculate the energy in each inductor and explain why the slower circuit stores more energy.",
        [
          "Calculates U_A = LI²/2 and U_B = 3U_A.",
          "Explains equal current but increased energy with larger inductance.",
        ],
        `Both currents equal ${n(v / res)} A. Energy in A is ${n((l * (v / res) ** 2) / 2)} mJ and in B is ${n((3 * l * (v / res) ** 2) / 2)} mJ. Higher inductance stores more magnetic energy at the same current despite slower approach.`,
      ),
    ],
  };
}

// Selection rotates all four types onto every form. Each independently selects
// among three physical models and then generates varying experimental parameters.
const frqTemplates: ApFrqTemplate[] = [
  {
    id: "pce-fr-mr",
    skill: MR,
    make: (r) => r.pick([chargedCylinder, taperedResistor, inductionRail])(r),
  },
  { id: "pce-fr-tr", skill: TR, make: (r) => r.pick([hollowSphere, rcGraph, fluxGraph])(r) },
  {
    id: "pce-fr-lab",
    skill: LAB,
    make: (r) => r.pick([capacitorLab, magneticLab, resistivityLab])(r),
  },
  {
    id: "pce-fr-qt",
    skill: QT,
    make: (r) => r.pick([dielectricCompare, orbitCompare, inductorCompare])(r),
  },
];

export const PHYSICS_C_ELECTRICITY_AND_MAGNETISM_FRQ: Partial<ApBank> = { frqTemplates };
