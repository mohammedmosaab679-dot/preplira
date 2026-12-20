import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

type Made = ReturnType<ApFrqTemplate["make"]>;
const num = (x: number) => String(Number(x.toPrecision(4))).replace("-", "−");
const original = " Scenario and data written for Preplira practice.";
const MR = "Mathematical routines";
const TR = "Translation between representations";
const LAB = "Experimental design and analysis";
const QT = "Qualitative/quantitative translation";
const part = (label: string, prompt: string, points: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide: points.map((p) => "1 point: " + p),
  sample,
});

function variableForce(r: ApRandom): Made {
  const m = r.int(2, 12),
    a = r.int(2, 9),
    d = r.int(2, 8),
    u = r.int(2, 7);
  return {
    skill: MR,
    title: "Mathematical routines — variable-force launcher",
    intro:
      `A sled of mass m = ${m} kg moves on a frictionless horizontal rail. At x = 0 its speed is u = ${u} m/s toward +x. A motor exerts F(x) = A(1 − x/D) in the +x direction for 0 ≤ x ≤ D, where A = ${a * m} N and D = ${d} m. Beyond D the motor is disengaged, and the sled encounters a rough section with kinetic friction coefficient μ = 0.25. Use g = 10 m/s².` +
      original,
    parts: [
      part(
        "(a)",
        "Draw a free-body diagram for the sled at x = D/2. Label all forces and indicate their relative magnitudes where determinable.",
        [
          "Draws equal-length upward normal and downward weight arrows.",
          "Draws a rightward motor force labeled A/2 and no friction.",
        ],
        "The sled has upward normal force mg, equal downward weight mg, and a rightward motor force A/2. There is no friction on the rail before D.",
      ),
      part(
        "(b)",
        "Starting from the work-energy theorem, derive the speed v(x) for 0 ≤ x ≤ D in terms of m, u, A, D, and x.",
        [
          "Sets change in kinetic energy equal to motor work.",
          "Integrates force to obtain Ax − Ax²/(2D).",
          "Obtains v(x) = √(u² + 2Ax/m − Ax²/(mD)).",
        ],
        "mv²/2 − mu²/2 = ∫₀ˣ A(1 − s/D) ds = Ax − Ax²/(2D). Solving for the positive speed yields √(u² + 2Ax/m − Ax²/(mD)).",
      ),
      part(
        "(c)",
        "Calculate the distance the sled travels on the rough section before stopping.",
        [
          "Evaluates the kinetic energy at D as mu²/2 + AD/2.",
          "Equates stopping work magnitude to μmg times stopping distance.",
          "Obtains the numerical stopping distance in meters.",
        ],
        `At D, K = m(u² + AD/m)/2 = ${num((m * (u * u + a * d)) / 2)} J. Friction removes this energy, so distance = (u² + AD/m)/(2μg) = ${num((u * u + a * d) / 5)} m.`,
      ),
      part(
        "(d)",
        "Sketch acceleration versus position from x = 0 through the stopping point on the rough section, including the discontinuity at D.",
        [
          "Shows a straight line falling from A/m to zero just before D.",
          "Shows the jump to −μg and a constant negative acceleration until the sled stops.",
        ],
        "The graph begins at A/m, decreases linearly to zero at D, then jumps to −μg = −2.5 m/s² and stays there throughout the sliding motion.",
      ),
    ],
  };
}

function drivenPulley(r: ApRandom): Made {
  const m = r.int(2, 9),
    q = r.int(2, 7),
    radius = r.int(2, 8) / 10,
    h = r.int(1, 8);
  return {
    skill: MR,
    title: "Mathematical routines — accelerating a massive reel",
    intro:
      `A block of mass m = ${m} kg hangs from a light string wound around a uniform cylindrical reel of mass M = ${2 * q * m} kg and radius R = ${num(radius)} m. The reel turns around a fixed frictionless axle. The string does not slip, and the block starts at rest a distance h = ${h} m above a platform. Use g = 10 m/s².` +
      original,
    parts: [
      part(
        "(a)",
        "Draw and label the free-body diagram of the block and indicate the direction of torque exerted by the string on the reel.",
        [
          "Shows only tension upward and weight downward on block, with weight larger.",
          "Identifies tangential tension producing torque in the unwinding direction.",
        ],
        "The block has upward tension T and larger downward weight mg; the tangential force on the reel turns it in the direction that unwinds the string.",
      ),
      part(
        "(b)",
        "Derive an expression for the magnitude of the block acceleration in terms of m, M, and g.",
        [
          "Uses mg − T = ma.",
          "Uses TR = Iα with I = MR²/2 and α = a/R.",
          "Solves to obtain a = mg/(m + M/2).",
        ],
        "Newton's second law gives mg − T = ma. On the reel TR = (MR²/2)(a/R), so T = Ma/2. Substitution gives a = mg/(m + M/2).",
      ),
      part(
        "(c)",
        "Calculate the reel's angular speed immediately before the block reaches the platform.",
        [
          "Uses v² = 2ah or an equivalent energy equation.",
          "Applies ω = v/R.",
          "Obtains the correct numerical angular speed in rad/s.",
        ],
        `a = ${num(10 / (1 + q))} m/s². The block speed is √(2ah) = ${num(Math.sqrt((20 * h) / (1 + q)))} m/s, so ω = v/R = ${num(Math.sqrt((20 * h) / (1 + q)) / radius)} rad/s.`,
      ),
      part(
        "(d)",
        "An otherwise identical experiment replaces the reel with a thin hoop of the same mass and radius. Determine whether the final angular speed is greater, smaller, or equal. Justify.",
        [
          "States that the angular speed is smaller.",
          "Connects the hoop's greater inertia to smaller acceleration or greater rotational energy at the same block speed.",
        ],
        "The hoop has inertia MR² instead of MR²/2. The effective inertia increases, so the block accelerates less and reaches the platform at a smaller speed; the angular speed is also smaller.",
      ),
    ],
  };
}

function drivenCart(r: ApRandom): Made {
  const m = r.int(2, 10),
    a = r.int(2, 9),
    d = r.int(2, 10);
  return {
    skill: TR,
    title: "Translation between representations — spring-shaped potential",
    intro:
      `A cart of mass m = ${m} kg slides on a horizontal frictionless track. Its potential energy due to an interaction with a fixed magnet is U(x) = C(x − D)², where C = ${a * m} J/m² and D = ${d} m. The cart is released from rest at x = 0. Assume the given expression holds throughout its motion.` +
      original,
    parts: [
      part(
        "(a)",
        "Sketch U versus x from x = 0 to x = 2D and add a horizontal line showing total mechanical energy. Label the turning points.",
        [
          "Draws an upward-opening parabola with minimum U = 0 at D.",
          "Includes equal endpoint heights CD².",
          "Shows a horizontal energy line at CD² and marks both turning points.",
        ],
        "Draw a symmetric upward parabola with vertex (D, 0), passing through (0, CD²) and (2D, CD²). The horizontal energy line E = CD² intersects at x = 0 and 2D, both turning points.",
      ),
      part(
        "(b)",
        "Derive the force as a function of position from U and derive the angular frequency of the cart's motion.",
        [
          "Uses F = −dU/dx.",
          "Obtains F = −2C(x − D).",
          "Identifies effective stiffness 2C and obtains ω = √(2C/m).",
        ],
        "The negative derivative gives F = −2C(x − D), which is a linear restoring force about D. Thus m d²(x − D)/dt² = −2C(x − D), so ω = √(2C/m).",
      ),
      part(
        "(c)",
        "Sketch velocity versus time for one full period, starting at release; label the time and velocity at each extremum, in terms of D and ω.",
        [
          "Draws one sinusoidal cycle starting at zero with positive slope.",
          "Labels positive maximum Dω at t = π/(2ω).",
          "Labels negative minimum −Dω at t = 3π/(2ω) and final zero at 2π/ω.",
        ],
        "Velocity is Dω sin(ωt). It begins at zero, reaches Dω at π/(2ω), crosses zero at π/ω, reaches −Dω at 3π/(2ω), and returns to zero at 2π/ω.",
      ),
      part(
        "(d)",
        "A student doubles the cart's mass while keeping C and D fixed. Predict how the period and maximum speed change and justify both using your representations.",
        [
          "States that period increases by √2 from the frequency relationship.",
          "States that maximum speed decreases by 1/√2.",
          "Justifies the speed change using Dω or unchanged total energy and greater mass.",
        ],
        "The frequency decreases by 1/√2 and therefore the period increases by √2. The potential graph fixes the same energy CD²; maximum speed Dω decreases by 1/√2 because the larger mass has the same maximum kinetic energy.",
      ),
    ],
  };
}

function braking(r: ApRandom): Made {
  const m = r.int(2, 12),
    b = r.int(2, 10),
    u = r.int(3, 13);
  return {
    skill: TR,
    title: "Translation between representations — magnetic braking",
    intro:
      `A conducting cart of mass m = ${m} kg travels along a horizontal rail with initial speed u = ${u} m/s. At t = 0 it enters a region where the net horizontal force is −bv, with b = ${b} kg/s and v the signed velocity. The rail is level and other horizontal forces are negligible. Take +x in the initial direction.` +
      original,
    parts: [
      part(
        "(a)",
        "Draw a free-body diagram shortly after the cart enters the field. Sketch horizontal force versus velocity for −u ≤ v ≤ u.",
        [
          "Shows equal normal and weight arrows and a horizontal force opposing motion.",
          "Draws a straight line passing through the origin with negative slope.",
          "Labels slope −b and horizontal axis as signed velocity.",
        ],
        "Normal force and weight are equal, while magnetic force points left for the moving cart. The F versus v graph is a straight line through (0,0), slope −b; positive v corresponds to negative F.",
      ),
      part(
        "(b)",
        "Starting with Newton's second law, derive an expression for velocity versus time.",
        [
          "Writes m dv/dt = −bv.",
          "Separates and integrates dv/v = −(b/m)dt with initial speed u.",
          "Obtains v(t) = u exp(−bt/m).",
        ],
        "Newton's law gives m dv/dt = −bv. Integrating from u to v gives ln(v/u) = −bt/m, which yields v = u exp(−bt/m).",
      ),
      part(
        "(c)",
        "Sketch position and acceleration versus time on separate axes for t ≥ 0. Assume x(0) = 0. Label the limiting values.",
        [
          "Position increases with decreasing slope toward the horizontal asymptote mu/b.",
          "Acceleration starts at −bu/m and increases toward zero from below.",
          "Both graphs have time on the horizontal axis and correct starting and limiting values.",
        ],
        "Integrating velocity gives x = (mu/b)(1 − exp(−bt/m)), an increasing concave-down curve asymptotic to mu/b. Acceleration is −(bu/m)exp(−bt/m), starting below zero and approaching zero from below.",
      ),
      part(
        "(d)",
        "A second cart has the same initial speed and braking coefficient but twice the mass. Compare the initial acceleration magnitude, time to reach half the initial speed, and limiting displacement. Justify.",
        [
          "Initial acceleration magnitude halves from bu/m.",
          "Half-speed time doubles from (m/b) ln 2.",
          "Limiting displacement doubles from mu/b.",
        ],
        "The initial acceleration magnitude bu/m is halved. The time when exp(−bt/m) = 1/2 is (m/b) ln 2, which doubles. Limiting displacement mu/b also doubles because the more massive cart slows less rapidly.",
      ),
    ],
  };
}

function springLab(r: ApRandom): Made {
  const m = r.int(2, 8) / 10,
    k = r.int(3, 12) * 10,
    extra = r.int(1, 8) * 5;
  const rows = [1, 2, 3, 4, 5].map((i) => [num(i / 100), num(((k + extra) * i) / 100)]);
  return {
    skill: LAB,
    title: "Experimental design and analysis — springs in parallel",
    intro:
      `Students have a ${num(m)} kg cart, a horizontal low-friction track, masses, a force sensor, a ruler, two springs, and a stopwatch. They wish to measure the effective spring constant of two springs mounted in parallel. In a separate investigation, the class obtains the data below from another pair of springs by pulling them slowly with a force sensor. Assume Hooke's law holds in the measured range.` +
      original,
    stimulus: {
      id: "pcm-lab-spring",
      title: "Force-extension measurements",
      table: {
        caption: "Combined spring measurements",
        headers: ["Extension (m)", "Applied force (N)"],
        rows,
      },
    },
    parts: [
      part(
        "(a)",
        "Describe an experimental procedure using oscillations of the cart to determine whether the effective stiffness of parallel springs is the sum of the individual stiffnesses. Specify measurements and how to reduce random uncertainty.",
        [
          "Measures mass and timing of several complete oscillations for each individual spring and the parallel combination.",
          "Keeps the same effective cart mass or measures it for each configuration and uses small amplitudes.",
          "Repeats trials or times multiple cycles to reduce timing uncertainty.",
        ],
        "Attach one spring to the cart, measure its mass, release it from a small displacement, and time ten cycles. Repeat several times with the other spring and finally both springs attached in parallel, keeping cart mass and amplitudes comparable.",
      ),
      part(
        "(b)",
        "Explain how the measurements from part (a) can test the proposed sum rule.",
        [
          "Uses k = 4π²m/T² for each configuration.",
          "Compares the measured combined value to the sum of the individual values within uncertainty.",
        ],
        "Calculate k₁, k₂ and kparallel using 4π²m/T² from the respective measured periods. Compare kparallel to k₁ + k₂, allowing for uncertainty in the measured periods.",
      ),
      part(
        "(c)",
        "Using the provided force-extension data, plot a graph that can determine the effective stiffness of the second pair. Include units, scale, plotted points, and a best-fit line.",
        [
          "Labels extension on horizontal axis and force on vertical axis with units.",
          "Uses consistent scales containing all five points.",
          "Plots all five points accurately and draws a straight best-fit line.",
        ],
        `Plot force against extension on uniform scales in N and m. The points are ${rows.map((row) => `(${row.join(", ")})`).join("; ")}; a straight line passing through the origin fits the data.`,
      ),
      part(
        "(d)",
        "Use the graph's slope to calculate the effective stiffness and predict the period of a cart of the mass stated above attached to this second pair.",
        [
          "Obtains stiffness from slope, in N/m.",
          "Uses the measured stiffness and cart mass to calculate period in seconds.",
        ],
        `The slope is (${rows[4]![1]} − ${rows[0]![1]})/(0.05 − 0.01) = ${k + extra} N/m. T = 2π√(m/k) = ${num(2 * Math.PI * Math.sqrt(m / (k + extra)))} s.`,
      ),
    ],
  };
}

function inertiaLab(r: ApRandom): Made {
  const radius = r.int(2, 8) / 10,
    inertia = r.int(2, 15) / 100,
    drag = r.int(1, 8) / 100;
  const rows = [1, 2, 3, 4, 5].map((i) => [num(i), num(inertia * i + drag)]);
  return {
    skill: LAB,
    title: "Experimental design and analysis — rotational inertia and bearing torque",
    intro:
      `Students have a flywheel, a rotary motion sensor, a force sensor, a light string, a ruler, and a set of hanging masses. The string is wound around a hub of radius ${num(radius)} m. The bearing may provide a constant torque opposing rotation. They wish to determine the flywheel's rotational inertia. A different group collects the displayed data by applying measured torque in the unwinding direction and measuring angular acceleration.` +
      original,
    stimulus: {
      id: "pcm-lab-inertia",
      title: "Rotational measurements",
      table: {
        caption: "Applied torque and angular acceleration",
        headers: ["Angular acceleration (rad/s²)", "Applied torque (N·m)"],
        rows,
      },
    },
    parts: [
      part(
        "(a)",
        "Describe a procedure to acquire data for a graph from which both rotational inertia and the resisting torque can be determined. Identify the measured and varied quantities.",
        [
          "Varies applied torque through different hanging masses and measures actual string tension.",
          "Measures hub radius and angular acceleration using rotary sensor data.",
          "Uses the same hub, flywheel and direction for multiple trials or repeats measurements.",
        ],
        "For each hanging mass, measure tension with the force sensor and record angular velocity versus time with the rotary sensor. Find angular acceleration from the slope, multiply tension by measured hub radius for torque, and repeat with different masses in the same direction.",
      ),
      part(
        "(b)",
        "Derive the linear relationship between applied torque and angular acceleration; identify what its slope and intercept represent.",
        [
          "Uses τapplied − τbearing = Iα.",
          "Rearranges to τapplied = Iα + τbearing, interpreting slope as I and intercept as resisting torque.",
        ],
        "Net torque equals Iα, so τapplied = Iα + τbearing. A plot of applied torque on the vertical axis against acceleration has slope I and positive intercept equal to resisting torque magnitude.",
      ),
      part(
        "(c)",
        "Plot the data for the second flywheel on axes consistent with your equation. Include scale, units, points, and a best-fit line.",
        [
          "Labels angular acceleration horizontally and torque vertically with units.",
          "Uses suitable uniform scales including the measured range.",
          "Plots all five data points accurately and draws a straight best-fit line.",
        ],
        `Plot τ in N·m versus α in rad/s² with uniform axes. The points are ${rows.map((row) => `(${row.join(", ")})`).join("; ")}. Draw the straight line through the points and extrapolate to α = 0.`,
      ),
      part(
        "(d)",
        "Determine both the rotational inertia and the bearing torque from the graph.",
        [
          "Finds the inertia from a slope calculation with appropriate units.",
          "Finds the resisting torque from the intercept with appropriate units.",
        ],
        `I = (${rows[4]![1]} − ${rows[0]![1]})/(5 − 1) = ${num(inertia)} kg·m². Extrapolating to α = 0 gives τbearing = ${num(drag)} N·m.`,
      ),
    ],
  };
}

function collision(r: ApRandom): Made {
  const m = r.int(2, 8),
    k = r.int(2, 8),
    u = r.int(2, 12);
  return {
    skill: QT,
    title: "Qualitative/quantitative translation — spring bumpers",
    intro:
      `Cart A of mass m = ${m} kg approaches a stationary cart on a horizontal frictionless track at speed u = ${u} m/s. The carts collide through light ideal spring bumpers and separate without energy loss. In trial 1 the target cart has mass m; in trial 2 it has mass M = ${k * m} kg. The same spring constant K applies in both trials.` +
      original,
    parts: [
      part(
        "(a)",
        "Without using algebraic derivations, predict which trial has the greater maximum compression of the bumpers. Explain physically.",
        [
          "Predicts greater compression in trial 2.",
          "Explains that the heavier target produces a smaller common speed at maximum compression, leaving less translational energy and more spring energy.",
        ],
        "Trial 2 compresses the bumper more. The heavier target means their common velocity at peak compression is smaller, and the combined system carries a smaller share of the original kinetic energy at that instant, leaving more in the spring.",
      ),
      part(
        "(b)",
        "Derive an expression for the maximum compression x in terms of m, M, u, and K for a target of arbitrary mass M.",
        [
          "Recognizes that both cars have common speed at maximum compression.",
          "Uses momentum conservation to obtain V = mu/(m + M).",
          "Uses energy conservation with initial kinetic energy and final spring plus common translational kinetic energy.",
          "Obtains x = u√(mM/[K(m + M)]).",
        ],
        "At maximum compression relative speed is zero, so momentum conservation gives V = mu/(m + M). Energy conservation requires mu²/2 = (m + M)V²/2 + Kx²/2. Substitution gives Kx² = mMu²/(m + M), hence x = u√(mM/[K(m + M)]).",
      ),
      part(
        "(c)",
        "Use the expression to determine the numerical ratio of the trial 2 compression to the trial 1 compression and explain its consistency with part (a).",
        [
          "Calculates √(2M/(m + M)) or its numerical value.",
          "Connects the ratio exceeding one to greater compression in trial 2.",
        ],
        `The ratio is √(2M/(m + M)) = √(${2 * k}/${1 + k}) = ${num(Math.sqrt((2 * k) / (1 + k)))}. It exceeds one, confirming that the more massive target allows more spring energy to be stored.`,
      ),
    ],
  };
}

function rotatingMass(r: ApRandom): Made {
  const m = r.int(2, 9),
    radius = r.int(2, 8) / 10,
    k = r.int(2, 8),
    w = r.int(3, 18);
  return {
    skill: QT,
    title: "Qualitative/quantitative translation — moving masses on a rotor",
    intro:
      `A horizontal platform has rotational inertia I₀ = ${num(k * 2 * m * radius * radius)} kg·m² and rotates freely around a vertical axle at angular speed ω₀ = ${w} rad/s. Two small sliders of equal mass m = ${m} kg start at radius R = ${num(radius)} m on opposite radial rails. An internal actuator draws both sliders to radius R/2. There is negligible external torque about the axle.` +
      original,
    parts: [
      part(
        "(a)",
        "Predict whether the final angular speed and final rotational kinetic energy are greater, smaller, or equal to their initial values. Justify qualitatively.",
        [
          "States that both quantities increase.",
          "Explains conservation of angular momentum with reduced rotational inertia and work done by the actuator.",
        ],
        "Both increase: pulling the sliders closer reduces inertia, so conservation of angular momentum increases angular speed. The internal actuator performs work on the system, allowing rotational kinetic energy to increase.",
      ),
      part(
        "(b)",
        "Derive an expression for the final angular speed and the change in rotational kinetic energy in terms of I₀, m, R, and ω₀.",
        [
          "Obtains Ii = I₀ + 2mR² and If = I₀ + mR²/2.",
          "Applies angular momentum conservation to obtain ωf = Iiω₀/If.",
          "Uses K = Iω²/2 at each state.",
          "Obtains ΔK = Iiω₀²(Ii/If − 1)/2 or an equivalent expression.",
        ],
        "The initial inertia is Ii = I₀ + 2mR² and the final inertia is If = I₀ + 2m(R/2)². Conserving angular momentum gives ωf = Iiω₀/If. Then ΔK = Ifωf²/2 − Iiω₀²/2 = Iiω₀²(Ii/If − 1)/2.",
      ),
      part(
        "(c)",
        "Calculate the final angular speed and explain why the expression agrees with your prediction.",
        [
          "Calculates the final angular speed correctly in rad/s.",
          "Explains that the inertia ratio exceeds one, consistent with the increase in angular speed.",
        ],
        `ωf = (${k + 1}/${k + 0.25}) × ${w} = ${num(((k + 1) * w) / (k + 0.25))} rad/s. Initial inertia exceeds final inertia, making their ratio greater than one, so the angular speed increases as predicted.`,
      ),
    ],
  };
}

// Four templates rotate together so every form contains one of each question
// type. Each selects between independent physical settings and seeded parameters.
const frqTemplates: ApFrqTemplate[] = [
  { id: "pcm-fr-mr", skill: MR, make: (r) => r.pick([variableForce, drivenPulley])(r) },
  { id: "pcm-fr-tr", skill: TR, make: (r) => r.pick([drivenCart, braking])(r) },
  { id: "pcm-fr-lab", skill: LAB, make: (r) => r.pick([springLab, inertiaLab])(r) },
  { id: "pcm-fr-qt", skill: QT, make: (r) => r.pick([collision, rotatingMass])(r) },
];

export const PHYSICS_C_MECHANICS_FRQ: Partial<ApBank> = { frqTemplates };
