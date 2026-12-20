import type { ApBank, ApMcqTemplate } from "../ap-forms";

const K = "Kinematics";
const F = "Force and Translational Dynamics";
const W = "Work, Energy, and Power";
const P = "Linear Momentum";
const T = "Torque and Rotational Dynamics";
const R = "Energy and Momentum of Rotating Systems";
const O = "Oscillations";
type Row = [
  prompt: string,
  key: string,
  wrong1: string,
  wrong2: string,
  wrong3: string,
  explanation: string,
];
const written: ApBank["mcq"] = [];

function set(id: string, skill: string, scenario: string, rows: Row[]) {
  const passage = {
    id: "pcm-" + id,
    title: "Mechanics investigation",
    paragraphs: [scenario, "Scenario written for Preplira practice."],
  };
  rows.forEach(([prompt, key, a, b, c, explanation], i) => {
    const answer = written.length % 4;
    const choices = [a, b, c];
    choices.splice(answer, 0, key);
    written.push({
      id: passage.id + "-" + i,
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
  "survey",
  K,
  "A rover moves along a straight survey line, with east taken as positive. Its position is x = bt³ − ct², where b and c are positive constants and t ≥ 0.",
  [
    [
      "At what nonzero time does the rover reverse its motion?",
      "2c/(3b)",
      "c/(3b)",
      "c/(2b)",
      "3c/(2b)",
      "Velocity is 3bt² − 2ct, so its nonzero root is 2c/(3b); zero acceleration occurs earlier.",
    ],
    [
      "At the reversal, which description of acceleration is correct?",
      "Positive and nonzero in the eastward direction",
      "Negative throughout",
      "Exactly zero",
      "Undefined at the reversal",
      "Differentiating velocity gives 6bt − 2c, which equals 2c at reversal; zero velocity does not imply zero acceleration.",
    ],
    [
      "When is the rover farthest west of the origin?",
      "At the nonzero velocity root",
      "When the acceleration first becomes zero",
      "At the first positive time when x = 0",
      "When the position graph first has its steepest negative slope",
      "The minimum position occurs when velocity changes from negative to positive, whereas steepest negative slope marks minimum velocity.",
    ],
  ],
);
set(
  "launch",
  K,
  "A ball leaves an elevated platform with horizontal velocity u and upward velocity w. Air resistance is negligible. The landing surface is below the platform.",
  [
    [
      "Which expression gives the time to the highest point?",
      "w/g",
      "u/g",
      "√(u² + w²)/g",
      "2w/g",
      "The vertical velocity is w − gt and vanishes at w/g; the horizontal component does not affect it.",
    ],
    [
      "How does the speed at landing compare to the launch speed?",
      "Greater",
      "Equal, because acceleration is constant",
      "Smaller, because the ball rises first",
      "It depends on the value of the horizontal velocity component",
      "The ball lands at lower gravitational potential energy, gaining kinetic energy; constant acceleration alone does not mean constant speed.",
    ],
    [
      "Which graph represents vertical displacement versus horizontal displacement from launch?",
      "A downward-opening parabola",
      "A straight line with constant positive slope",
      "An upward-opening parabola",
      "A curve that becomes horizontal and remains horizontal",
      "Substituting t = x/u into y = wt − gt²/2 yields a quadratic with negative curvature, rather than constant slope.",
    ],
  ],
);
set(
  "tracker",
  K,
  "A camera records velocity of a cart on a line. The velocity graph rises linearly from −4 m/s at t = 0 to +2 m/s at t = 3 s and then remains +2 m/s until t = 5 s.",
  [
    [
      "What is the displacement through the entire measurement?",
      "1 m",
      "−1 m",
      "9 m",
      "13 m",
      "The first signed trapezoid has area −3 m and the second rectangle +4 m; adding absolute areas would give distance.",
    ],
    [
      "What distance does the cart travel through t = 3 s?",
      "5 m",
      "3 m",
      "6 m",
      "9 m",
      "The reversal is at 2 s, producing triangular areas of magnitudes 4 m and 1 m; their difference gives displacement.",
    ],
    [
      "Which position graph feature occurs at t = 3 s?",
      "A smooth join between a concave-up parabola and a straight line",
      "A cusp at a minimum",
      "A vertical jump",
      "A horizontal tangent",
      "Velocity is continuous and positive, while acceleration drops to zero, so the increasing position graph changes curvature without a cusp.",
    ],
  ],
);
set(
  "turn",
  K,
  "A sled moves in a horizontal circle of fixed radius r. Its speed is v = bt with b > 0, starting at t = 0.",
  [
    [
      "At what time are radial and tangential acceleration magnitudes equal?",
      "√(r/b)",
      "r/b",
      "b/r",
      "√(b/r)",
      "Radial acceleration is b²t²/r while tangential acceleration is b; equality requires t² = r/b, a quantity with units of time squared.",
    ],
    [
      "When the magnitudes are equal, what is the angle between velocity and acceleration?",
      "45°",
      "0°",
      "90°",
      "135°",
      "Tangential acceleration points along velocity and radial acceleration is perpendicular; their equal magnitudes form a right triangle with angle 45 degrees.",
    ],
    [
      "How does angular displacement from the start depend on time?",
      "It grows quadratically with coefficient b/(2r).",
      "It grows linearly as t increases.",
      "It grows as t³.",
      "It grows as the square root of t.",
      "Angular speed is bt/r, so integration gives bt²/(2r); fixed radius does not imply constant angular speed.",
    ],
  ],
);
set(
  "drag",
  F,
  "A small test capsule falls from rest in a fluid. Its downward velocity v obeys m dv/dt = mg − bv, with b positive.",
  [
    [
      "Which limit describes the capsule's velocity at late times?",
      "mg/b",
      "b/(mg)",
      "g/b",
      "mg",
      "The terminal speed is reached when the drag equals weight; dividing by b rather than multiplying gives units of velocity.",
    ],
    [
      "If the capsule mass doubles while b stays fixed, how does its initial acceleration change?",
      "It remains g.",
      "It doubles because the weight doubles.",
      "It halves because inertia doubles.",
      "It becomes zero until drag acts.",
      "At release the velocity and drag are zero, leaving weight divided by mass equal to g for either capsule.",
    ],
    [
      "Which graph describes acceleration versus time?",
      "A positive exponential decay toward zero",
      "A straight line decreasing through zero",
      "A constant positive horizontal line",
      "An increasing curve that approaches g",
      "Solving dv/dt = g − bv/m gives a = g exp(−bt/m); drag grows toward weight without overshooting in this model.",
    ],
  ],
);
set(
  "pulley-cart",
  F,
  "A cart of mass M on a smooth horizontal track is tied over a light frictionless pulley to a hanging mass m. The string remains taut and light.",
  [
    [
      "What is the magnitude of the acceleration?",
      "mg/(M + m)",
      "mg/M",
      "g",
      "Mg/(M + m)",
      "Treating both masses as a system gives net driving force mg and total inertia M + m, so using only M overestimates acceleration.",
    ],
    [
      "What is the string tension?",
      "Mmg/(M + m)",
      "mg",
      "Mg",
      "(M + m)g",
      "The only horizontal force on the cart is tension, which equals Ma; the hanging weight exceeds tension because it accelerates.",
    ],
    [
      "If M increases and m remains unchanged, what happens to the tension?",
      "It increases toward mg.",
      "It decreases toward zero.",
      "It remains exactly equal to mg.",
      "It increases without a finite upper bound.",
      "A larger cart reduces acceleration, so the hanging body's relation mg − T = ma requires larger tension, bounded above by its weight.",
    ],
  ],
);
set(
  "bank",
  F,
  "A bead slides without friction around the inner wall of a conical bowl in a horizontal circle. The wall makes angle θ above horizontal.",
  [
    [
      "Which equation relates the normal force N to weight?",
      "N cos θ = mg",
      "N sin θ = mg",
      "N = mg sin θ",
      "N + mg = mv²/r",
      "The vertical acceleration is zero, so the vertical normal component N cos θ balances weight; radial acceleration is horizontal.",
    ],
    [
      "What is the bead's centripetal acceleration?",
      "g tan θ",
      "g sin θ",
      "g cos θ",
      "g cot θ",
      "The horizontal component of the normal is N sin θ, and dividing by mass after using vertical balance gives g tan θ.",
    ],
    [
      "If the bead follows a circle of twice the radius on the same cone, what speed is required?",
      "√2 times the original speed",
      "Twice the original speed",
      "Half the original speed",
      "The original speed, because the wall angle is unchanged",
      "The radial acceleration remains g tan θ, so v² scales with radius and v scales as its square root.",
    ],
  ],
);
set(
  "elevator",
  F,
  "A box rests on a scale in an elevator. The scale force is 1.3mg for the first interval, mg for the second, and 0.7mg for the third. The elevator starts from rest; the intervals have equal duration.",
  [
    [
      "What is the elevator's motion during the second interval?",
      "Upward at constant speed",
      "Downward at constant speed",
      "At rest throughout the interval",
      "Upward with an acceleration equal to g",
      "The first interval gives upward acceleration, and then zero net force preserves the resulting upward velocity during the second interval.",
    ],
    [
      "What is the elevator's velocity at the end of the third interval?",
      "Zero, after two opposite velocity changes of equal magnitude",
      "Upward with its maximum speed",
      "Downward with its maximum speed",
      "Downward with its initial speed",
      "Equal positive and negative acceleration intervals give opposite velocity changes of equal magnitude, so the final velocity returns to zero.",
    ],
    [
      "Which statement about displacement is correct?",
      "Displacement is upward in every interval.",
      "Displacement is zero because final velocity is zero.",
      "Displacement is downward in the third interval.",
      "Displacement is upward only during the first interval.",
      "Velocity is positive until the final instant, even when acceleration is downward; displacement is the area under the velocity graph.",
    ],
  ],
);
set(
  "quadratic-drag",
  F,
  "A skydiver of mass m descends vertically from rest. At downward speed v, the drag magnitude is cv². Let V = √(mg/c) be the terminal speed and take downward as positive.",
  [
    [
      "At what speed is downward acceleration g/2?",
      "V/√2",
      "V/2",
      "V/4",
      "√2V",
      "Newton's law gives a/g = 1 − (v/V)², so half acceleration requires v²/V² = 1/2 rather than v/V = 1/2.",
    ],
    [
      "Which statement about the slope of the velocity-time graph is correct?",
      "It decreases as the skydiver approaches V.",
      "It remains constant until the skydiver reaches V.",
      "It increases without bound while the skydiver falls.",
      "It becomes negative as soon as drag becomes appreciable.",
      "The slope equals acceleration, which falls continuously as quadratic drag grows; acceleration tends to zero without reversing direction.",
    ],
    [
      "A second skydiver has mass 4m and identical drag coefficient c. Which comparison is correct?",
      "The second has twice the terminal speed and the same initial acceleration.",
      "The second has twice the terminal speed and twice the initial acceleration.",
      "The second has four times the terminal speed and the same initial acceleration.",
      "The second has the same terminal speed and initial acceleration.",
      "Terminal speed scales as the square root of mass, while initial drag is zero and both initial accelerations equal g.",
    ],
  ],
);
set(
  "two-boxes",
  F,
  "Blocks A and B, of masses 2m and m respectively, touch on a frictionless horizontal floor. A variable force F = bt² pushes A to the right, keeping the blocks in contact. Both start from rest.",
  [
    [
      "What is the contact force exerted on B at time t?",
      "bt²/3",
      "2bt²/3",
      "bt²",
      "bt³/3",
      "The acceleration of the combined system is bt²/(3m); multiplying by the mass of B gives its contact force.",
    ],
    [
      "What is the speed of either block at time t?",
      "bt³/(9m)",
      "bt³/(3m)",
      "bt²/(3m)",
      "2bt³/(9m)",
      "Integrating the common acceleration bt²/(3m) over time yields bt³/(9m); multiplying final acceleration by time overestimates speed.",
    ],
    [
      "If the variable force is instead applied to B from the right, pushing both blocks leftward, how does the magnitude of their contact force change?",
      "It doubles, with the same acceleration magnitude.",
      "It halves, with the same acceleration magnitude.",
      "It is unchanged because the total mass is unchanged.",
      "It doubles, with twice the acceleration magnitude.",
      "The system acceleration magnitude is unchanged, but now contact accelerates block A of twice the mass, doubling the force.",
    ],
  ],
);
set(
  "orbit-force",
  F,
  "A probe moves radially away from a spherical planet of mass M. When the probe is at distance r from the center, it fires a thruster giving outward force GMm/(2r²), where m is probe mass. The thruster varies with distance.",
  [
    [
      "Which expression describes the signed radial acceleration (outward positive)?",
      "−GM/(2r²)",
      "GM/(2r²)",
      "−GM/r²",
      "−3GM/(2r²)",
      "The outward thrust offsets half of the inward gravitational force; adding their signed values yields half the usual inward acceleration.",
    ],
    [
      "As the probe moves farther out, how does its speed change while it continues outward?",
      "It decreases at a decreasing rate.",
      "It increases at a decreasing rate.",
      "It decreases at an increasing rate.",
      "It remains constant because both forces have the same distance dependence.",
      "Net acceleration is inward, opposite the outward velocity, and its magnitude falls as r increases, so the rate of slowing decreases.",
    ],
    [
      "If the probe mass doubles and thrust still obeys the specified expression, what changes about radial acceleration at the same r?",
      "It stays the same.",
      "It doubles because gravitational force doubles.",
      "It halves because the probe has greater inertia.",
      "It becomes zero because both forces double.",
      "Both net force and mass double according to the model, leaving acceleration unchanged; the two forces remain unequal and opposite.",
    ],
  ],
);
set(
  "work-curve",
  W,
  "A particle moves along x under a force F(x) = A − Bx, where A and B are positive. It travels from x = 0 to x = 2A/B.",
  [
    [
      "What is the net work of the force during that motion?",
      "0",
      "A²/B",
      "2A²/B",
      "−A²/B",
      "The positive and negative triangular areas under the force graph are equal, so the signed integral vanishes even though force acts.",
    ],
    [
      "At what position is kinetic energy greatest, assuming the particle reaches the endpoint?",
      "A/B",
      "0",
      "2A/B",
      "A/(2B)",
      "Since dK/dx = F, kinetic energy increases before the force root and decreases after; initial and final energies are equal.",
    ],
    [
      "If this force is conservative, which expression represents its potential energy with U(0) = 0?",
      "Bx²/2 − Ax",
      "Ax − Bx²/2",
      "A − Bx",
      "Bx² − Ax",
      "Potential energy is minus the integral of force over position; integrating the linear term introduces a factor of one half.",
    ],
  ],
);
set(
  "motor",
  W,
  "A motor pulls a crate across a level, rough floor with constant horizontal mechanical power P. The opposing kinetic friction force has constant magnitude f.",
  [
    [
      "At speed v, what is the acceleration of a crate of mass m?",
      "(P/v − f)/m",
      "(P − fv)/m",
      "(P/v + f)/m",
      "P/(mv)",
      "Motor force is P divided by speed, so subtract friction before dividing by mass; power itself is not a force.",
    ],
    [
      "What is the limiting speed if the crate begins below that speed?",
      "P/f",
      "f/P",
      "√(P/f)",
      "P/(mf)",
      "The limiting speed makes the net force vanish, requiring P/v = f; the crate mass affects the response but not this balance.",
    ],
    [
      "Which statement describes motor work over equal successive time intervals?",
      "It is equal in each interval.",
      "It increases as the crate's speed increases.",
      "It decreases because motor force decreases.",
      "It equals kinetic energy change in every interval.",
      "Motor work equals constant power times elapsed time, while friction consumes some of that work and changes the kinetic energy gain.",
    ],
  ],
);
set(
  "well",
  W,
  "A particle has potential energy U(x) = C(x² − d²)², where C and d are positive. Its total mechanical energy is conserved.",
  [
    [
      "Which positions are stable equilibria?",
      "Both x = −d and x = +d, at the potential minima",
      "x = 0 only",
      "x = 0 and x = d",
      "Every x between −d and d",
      "The potential minima at ±d are stable because nearby forces restore toward them; the central maximum is an unstable equilibrium.",
    ],
    [
      "If total energy is Cd⁴/2, can the particle pass from the right well to the left well?",
      "No, the central barrier exceeds its energy.",
      "Yes, the force is zero at the central barrier.",
      "Yes, because the minima have identical energy.",
      "No, because kinetic energy must remain constant.",
      "At x = 0 the potential is Cd⁴, greater than total energy, which would require negative kinetic energy to cross.",
    ],
    [
      "What is the force for x > d?",
      "−4Cx(x² − d²)",
      "4Cx(x² − d²)",
      "−2C(x² − d²)",
      "−C(x² − d²)²",
      "Force equals the negative derivative of U, including the inner derivative 2x; its sign points toward the right-hand minimum.",
    ],
  ],
);
set(
  "loop",
  W,
  "A small block slides from rest down a frictionless track and enters a vertical circular loop of radius r. Its initial height h is measured from the bottom.",
  [
    [
      "What is the minimum speed at the top for contact?",
      "√(gr)",
      "√(2gr)",
      "gr",
      "0",
      "At the contact threshold the normal force is zero and gravity alone supplies centripetal acceleration, requiring v²/r = g.",
    ],
    [
      "What is the minimum release height?",
      "5r/2",
      "2r",
      "3r",
      "r/2",
      "Energy conservation requires mgh = mg(2r) + mgr/2; release at height 2r would leave no speed at the top.",
    ],
    [
      "At this minimum release height, what is the normal force at the bottom?",
      "6mg",
      "5mg",
      "4mg",
      "mg",
      "The bottom speed squared is 5gr from energy; upward net radial force N − mg = 5mg, so N includes weight.",
    ],
  ],
);
set(
  "nonlinear-spring",
  W,
  "A slider on a horizontal frictionless track is attached to an elastic element exerting F(x) = −Cx³. Here x is displacement from equilibrium and C > 0. The slider is released from rest at x = A.",
  [
    [
      "What is the potential energy, choosing U(0) = 0?",
      "Cx⁴/4",
      "Cx³/3",
      "−Cx⁴/4",
      "Cx⁴",
      "Potential is minus the integral of force with respect to displacement, giving positive quartic energy; the force itself is cubic.",
    ],
    [
      "At x = A/2, what fraction of the initial mechanical energy is kinetic?",
      "15/16",
      "3/4",
      "1/16",
      "7/8",
      "At half-amplitude potential is one sixteenth of its initial value because of the fourth power; the remaining energy is kinetic.",
    ],
    [
      "If release amplitude doubles, by what factor does maximum speed change?",
      "4",
      "2",
      "√2",
      "16",
      "Maximum kinetic energy equals initial potential proportional to A⁴, so maximum speed scales as A² rather than linearly with amplitude.",
    ],
  ],
);
set(
  "tether-energy",
  W,
  "A puck of mass m moves in a circle on an air table, attached to a string passing through a small central hole. A student slowly pulls the string from radius r to radius r/3. The initial tangential speed is u.",
  [
    [
      "What is the puck's final tangential speed?",
      "3u",
      "9u",
      "u/3",
      "u",
      "The string tension is radial and produces no torque about the hole, so mrv remains constant as radius decreases.",
    ],
    [
      "What work does the student do on the puck if radial kinetic energy is negligible at both endpoints?",
      "4mu²",
      "0",
      "9mu²/2",
      "mu²",
      "Kinetic energy rises from mu²/2 to 9mu²/2, so the work equals their difference; radial tension acts through radial displacement.",
    ],
    [
      "Which statement explains why tension has nonzero power while the string is being pulled?",
      "The puck has an inward radial velocity component.",
      "The tangential velocity becomes parallel to the string.",
      "The centripetal force becomes constant in magnitude.",
      "The tension must have a component tangent to the circular path.",
      "Power is the force dot velocity; the radial force now has a radial velocity component in its own direction despite zero torque.",
    ],
  ],
);
set(
  "slope-energy",
  W,
  "A block of mass m slides to the right across a level surface. Its kinetic friction coefficient increases with position according to μ(x) = cx for x ≥ 0, with c positive. It enters at x = 0 with speed u.",
  [
    [
      "What is the work done by friction from x = 0 to x = D?",
      "−mgcD²/2",
      "−mgcD",
      "−mgcD²",
      "mgcD²/2",
      "Friction is −mgcx, so the work integral equals the negative triangular area; using the endpoint magnitude throughout doubles that work.",
    ],
    [
      "What distance does the block travel before coming to rest?",
      "u/√(gc)",
      "u²/(gc)",
      "u/(gc)",
      "u/√(2gc)",
      "Setting initial kinetic energy equal to mgcD²/2 gives D² = u²/(gc); both integrals contain a factor of one half.",
    ],
    [
      "If mass doubles with initial speed unchanged, what happens to the stopping distance?",
      "It stays the same because both initial energy and dissipative work double.",
      "It doubles because the block initially has double the kinetic energy.",
      "It halves because the friction force doubles.",
      "It increases by √2 because initial energy doubles.",
      "The mass cancels when initial kinetic energy equals energy lost to friction; equal speeds give equal stopping distances under this model.",
    ],
  ],
);
set(
  "impact",
  P,
  "Two identical pucks slide on a frictionless table. Puck A initially travels east at speed v while puck B is at rest. After a glancing elastic collision, the pucks separate.",
  [
    [
      "What is the angle between their nonzero final velocity vectors?",
      "90°",
      "45°",
      "60°",
      "180°",
      "Momentum requires the vector sum to equal the initial velocity, while elasticity requires the sum of squares; thus their dot product vanishes.",
    ],
    [
      "If puck A leaves at speed v/2, what is puck B's speed?",
      "√3 v/2",
      "v/2",
      "3v/4",
      "√2 v/2",
      "Conservation of kinetic energy gives vB² = v² − v²/4; subtracting speeds directly would ignore vector momentum and quadratic energy.",
    ],
    [
      "Which quantity must be equal in magnitude for both pucks during the collision?",
      "The change in momentum",
      "The final speed",
      "The change in kinetic energy and the final kinetic energy",
      "The initial momentum of each puck",
      "The two internal forces are opposite and equal throughout the same contact interval, so their impulses have equal magnitudes.",
    ],
  ],
);
set(
  "pulse",
  P,
  "A force probe records an eastward force on a cart: F = Ct for 0 ≤ t ≤ τ and F = C(2τ − t) for τ ≤ t ≤ 2τ. The cart is initially moving west.",
  [
    [
      "What is the impulse delivered during the pulse?",
      "Cτ²",
      "2Cτ²",
      "Cτ",
      "Cτ²/2",
      "The force graph forms a triangle of base 2τ and height Cτ; its area is Cτ² rather than the peak force.",
    ],
    [
      "If the cart's initial momentum magnitude equals half the impulse, what happens at t = τ?",
      "The cart is instantaneously at rest.",
      "The cart has its maximum eastward speed.",
      "The cart is moving west at twice its initial speed.",
      "The cart experiences zero instantaneous force.",
      "The first half of the triangle delivers exactly half the total eastward impulse, canceling the initial westward momentum while force is maximum.",
    ],
    [
      "Which graph represents the cart's momentum during the second half?",
      "Increasing and concave down",
      "Decreasing and concave down",
      "Increasing linearly at constant slope",
      "Decreasing and concave up",
      "Momentum slope equals force, which is positive but decreasing during the second half; a falling force does not mean falling momentum.",
    ],
  ],
);
set(
  "fragment",
  P,
  "A stationary device breaks into three pieces on a smooth horizontal table. Two pieces, each of mass m, depart north and east respectively at equal speed u. The third piece has mass 2m.",
  [
    [
      "What is the speed of the third piece?",
      "u/√2",
      "u/2",
      "u",
      "√2u",
      "The third momentum cancels the vector sum of perpendicular momenta, whose magnitude is √2mu; division by 2m gives u/√2.",
    ],
    [
      "What direction does the third piece travel?",
      "Southwest",
      "Southeast",
      "Northwest",
      "Northeast",
      "The first two pieces carry northward and eastward momentum, so the third carries their opposite components to conserve zero total momentum.",
    ],
    [
      "What is the total kinetic energy after separation?",
      "3mu²/2",
      "mu²",
      "2mu²",
      "0",
      "Two pieces contribute mu² in total and the third contributes mu²/2; initial zero momentum does not require zero final kinetic energy.",
    ],
  ],
);
set(
  "belt",
  P,
  "Dry pellets fall vertically at a steady mass rate q onto a horizontal conveyor belt moving at speed v. The pellets initially have no horizontal velocity and leave the belt moving horizontally at v.",
  [
    [
      "What additional horizontal force must the motor supply to keep the belt speed fixed?",
      "qv",
      "qv²",
      "q/v",
      "qgv",
      "The horizontal momentum added each second is qv, so the belt needs that force; qv² instead has units of power.",
    ],
    [
      "What additional mechanical power is supplied to the belt?",
      "qv²",
      "qv²/2",
      "qv",
      "2qv²",
      "The motor force qv acts through belt velocity v, giving qv², twice the horizontal kinetic energy gained per second by pellets.",
    ],
    [
      "Where does the difference between motor power and horizontal kinetic energy gain go?",
      "It becomes thermal energy during slipping.",
      "It becomes extra vertical kinetic energy of the pellets.",
      "It accumulates as kinetic energy of the constant-speed belt.",
      "It is stored as gravitational potential energy at constant height.",
      "Friction accelerates the pellets while they slip across the belt, dissipating energy; the belt's constant speed means its kinetic energy is fixed.",
    ],
  ],
);
set(
  "beam",
  T,
  "A uniform horizontal beam of length L and mass M pivots without friction at its left end. A vertical upward force at its right end holds it stationary.",
  [
    [
      "What is the magnitude of the applied force?",
      "Mg/2",
      "Mg",
      "2Mg",
      "Mg/4",
      "The beam's weight acts at its center, so zero torque about the pivot requires FL = MgL/2, not equal forces.",
    ],
    [
      "What is the vertical pivot force?",
      "Mg/2 upward",
      "Mg/2 downward",
      "Mg upward",
      "Zero, because the pivot is the rotation axis",
      "Vertical force balance requires the pivot to supply the remaining half of the weight; zero pivot torque does not mean zero pivot force.",
    ],
    [
      "If the applied force is removed, what is the initial angular acceleration magnitude?",
      "3g/(2L)",
      "g/L",
      "3g/L",
      "g/(2L)",
      "The torque MgL/2 divided by the rod's endpoint inertia ML²/3 gives 3g/(2L); treating all mass at the end underestimates it.",
    ],
  ],
);
set(
  "density",
  T,
  "A slender rod extends from x = 0 to x = L. Its linear mass density is λ(x) = cx, with positive constant c. The rod can rotate about an axis perpendicular to it at x = 0.",
  [
    [
      "What is the rod's total mass?",
      "cL²/2",
      "cL",
      "cL²",
      "cL³/3",
      "Integrating the linear density from zero to L gives cL²/2; the endpoint density times length overestimates the mass.",
    ],
    [
      "Where is the center of mass measured from x = 0?",
      "2L/3",
      "L/2",
      "L/3",
      "3L/4",
      "The first moment is cL³/3 and dividing by total mass produces 2L/3, shifted toward the denser right end.",
    ],
    [
      "What is the rotational inertia in terms of total mass M?",
      "ML²/2",
      "ML²/3",
      "ML²/12",
      "2ML²/3",
      "Integrating x² dm gives cL⁴/4, equivalent to ML²/2; the uniform rod formula does not apply to this mass distribution.",
    ],
  ],
);
set(
  "brake",
  T,
  "A flywheel with constant rotational inertia I has initial angular speed ω₀. A brake applies a torque of magnitude bω opposite to the rotation.",
  [
    [
      "Which expression gives the angular speed at time t?",
      "ω₀ exp(−bt/I)",
      "ω₀ − bt/I",
      "ω₀ exp(bt/I)",
      "ω₀/(1 + bt/I)",
      "The differential equation I dω/dt = −bω has an exponential decay solution; constant angular acceleration would imply linear decay.",
    ],
    [
      "How long does it take for angular speed to fall to half its initial value?",
      "(I/b) ln 2",
      "I/(2b)",
      "b ln 2/I",
      "Iω₀/(2b)",
      "Solving exp(−bt/I) = 1/2 gives the logarithmic half-time independent of initial speed, rather than a constant-torque stopping time.",
    ],
    [
      "At half the initial angular speed, how much of the initial kinetic energy remains?",
      "25%",
      "50%",
      "75%",
      "12.5%",
      "Rotational kinetic energy depends on the square of angular speed, so halving angular speed quarters the energy despite halving angular momentum.",
    ],
  ],
);
set(
  "spool",
  T,
  "A solid cylindrical spool with mass M and outer radius R sits on a rough horizontal surface. A horizontal string pulls tangentially rightward at the top of its outer rim. It rolls right without slipping.",
  [
    [
      "Which direction is the static friction on the spool?",
      "Rightward",
      "Leftward",
      "Upward",
      "It must be zero because the spool rolls without slipping.",
      "Without friction the applied torque produces too much clockwise angular acceleration for the translational acceleration, so rightward friction supplies counterclockwise torque.",
    ],
    [
      "For applied force F, what is the acceleration magnitude?",
      "4F/(3M)",
      "F/M",
      "2F/(3M)",
      "2F/M",
      "Equations F + f = Ma and (F − f)R = (MR²/2)a/R combine to give 4F/(3M), including the friction force.",
    ],
    [
      "What fraction of the applied force is the static friction magnitude?",
      "1/3",
      "1/2",
      "2/3",
      "1",
      "Substituting the acceleration into F + f = Ma gives f = F/3; friction need not equal the maximum static value.",
    ],
  ],
);
set(
  "disk-putty",
  R,
  "A horizontal disk spins without axle friction about a vertical axis. A small piece of putty dropped vertically sticks at distance r from the axis. Its impact supplies negligible external torque about that axis.",
  [
    [
      "Which quantity for the combined system is conserved during sticking?",
      "Angular momentum about the axle",
      "Rotational kinetic energy of the disk and putty",
      "Angular speed of the disk",
      "Linear momentum of the disk about its center",
      "Axle forces have no torque about the axis and the incoming vertical motion adds no axial angular momentum; sticking dissipates kinetic energy.",
    ],
    [
      "If the putty doubles the disk's rotational inertia, by what factor does the angular speed change?",
      "1/2",
      "1/4",
      "1",
      "2",
      "Fixed angular momentum gives ω inversely proportional to inertia, so doubling inertia halves speed rather than leaving it unchanged.",
    ],
    [
      "What fraction of the original rotational kinetic energy remains in this case?",
      "1/2",
      "1/4",
      "3/4",
      "1",
      "At fixed angular momentum kinetic energy is L²/(2I); doubling inertia halves the energy, rather than quartering it because inertia also changed.",
    ],
  ],
);
set(
  "race",
  R,
  "A uniform solid sphere and a thin hoop have the same mass and radius. Both roll without slipping from rest down the same incline, with negligible rolling resistance.",
  [
    [
      "Which has the greater speed at the bottom?",
      "The sphere, because less energy goes into rotation at a given translational speed",
      "The hoop",
      "Both are equal because their gravitational energy changes match.",
      "The one experiencing more static friction, regardless of inertia",
      "The sphere stores a smaller fraction of its energy in rotation because its inertia coefficient is smaller; equal total energy need not mean equal speed.",
    ],
    [
      "What fraction of the hoop's kinetic energy is rotational?",
      "1/2",
      "1/3",
      "2/3",
      "1/4",
      "For the hoop I = MR² and ω = v/R, so rotational and translational energies are equal; each is half the total.",
    ],
    [
      "If the ramp is doubled in length at the same angle, what happens to each object's final speed?",
      "It is multiplied by √2.",
      "It doubles because the acceleration is unchanged.",
      "It stays the same because the angle is unchanged.",
      "It quadruples because both energies increase.",
      "The doubled vertical drop doubles the energy and therefore v² for either shape; constant acceleration over twice the distance does not double speed.",
    ],
  ],
);
set(
  "skater",
  R,
  "A person standing on a freely rotating platform pulls two equally massive handheld weights inward toward the vertical rotation axis. External torque is negligible.",
  [
    [
      "As the weights move inward, what happens to rotational kinetic energy?",
      "It increases as the person performs work while pulling the weights inward.",
      "It decreases.",
      "It remains constant because angular momentum is conserved.",
      "It remains zero because the person's center of mass does not translate.",
      "Reducing inertia at conserved angular momentum raises L²/(2I); the person does internal work to change kinetic energy.",
    ],
    [
      "Which statement about total angular momentum is correct?",
      "Its magnitude and direction remain constant.",
      "Its magnitude increases because angular velocity increases.",
      "It decreases because the weights move closer to the axis.",
      "Its direction reverses as the weights move inward.",
      "Without external torque the angular momentum vector is conserved; changing angular speed compensates for the decrease in rotational inertia.",
    ],
    [
      "If the final inertia is 60% of the initial inertia, what is the ratio of final to initial angular speed?",
      "5/3",
      "3/5",
      "25/9",
      "√(5/3)",
      "Angular speed is L/I, so the ratio equals 1/0.6 = 5/3; the square root scaling would assume constant kinetic energy.",
    ],
  ],
);
set(
  "satellite",
  R,
  "A satellite of mass m moves in a circular orbit of radius r about a planet of mass M. The gravitational force is central and the planet is treated as fixed.",
  [
    [
      "What is the satellite's orbital angular momentum magnitude?",
      "m√(GMr)",
      "m√(GM/r)",
      "GMm/r",
      "mr²√(GM/r)",
      "Circular balance gives v = √(GM/r) and L = mrv, hence m√(GMr); speed alone omits the lever arm.",
    ],
    [
      "What is the satellite's total mechanical energy?",
      "−GMm/(2r)",
      "−GMm/r",
      "GMm/(2r)",
      "0",
      "Kinetic energy equals GMm/(2r) and potential energy is −GMm/r; their sum is negative for this bound orbit.",
    ],
    [
      "If the satellite is transferred into a circular orbit of radius 4r, how does its angular momentum magnitude compare?",
      "It doubles.",
      "It halves.",
      "It quadruples.",
      "It remains unchanged because gravitational force is central.",
      "Circular-orbit angular momentum scales as √r; the transfer requires another interaction supplying torque, even though gravity alone supplies none.",
    ],
  ],
);
set(
  "spring-phase",
  O,
  "A cart on a smooth track oscillates on an ideal horizontal spring. Its displacement from equilibrium is x = A cos(ωt), with A positive.",
  [
    [
      "At t = π/(4ω), what is the fraction of total energy that is kinetic?",
      "1/2",
      "1/4",
      "√2/2",
      "3/4",
      "Velocity magnitude is Aω/√2, so its kinetic energy is half the maximum; the displacement amplitude fraction is not the energy fraction.",
    ],
    [
      "At t = π/(2ω), what is the acceleration?",
      "Zero",
      "−Aω²",
      "Aω²",
      "−Aω",
      "Acceleration equals −ω²x, and x is zero at this instant; the cart has maximum speed rather than maximum acceleration.",
    ],
    [
      "If amplitude doubles with the same mass and spring, what happens to the maximum power delivered by the spring?",
      "It quadruples.",
      "It doubles.",
      "It stays fixed because frequency is independent of amplitude.",
      "It increases by a factor of eight.",
      "Spring power is −kxv, whose peak magnitude scales with amplitude squared since both displacement and speed scale with amplitude.",
    ],
  ],
);
set(
  "pendulum",
  O,
  "Two simple pendulums of equal length L and different bob masses oscillate at small angles in the same laboratory. The support points are fixed.",
  [
    [
      "Which statement about their periods is correct?",
      "They have equal periods because both have the same length and gravitational acceleration.",
      "The heavier bob has the shorter period.",
      "The lighter bob has the shorter period.",
      "Their periods are proportional to their bob masses.",
      "The small-angle equation is θ″ = −gθ/L, since bob mass cancels from torque divided by inertia; mass does not set period.",
    ],
    [
      "If the lengths are both increased to 4L, what happens to the period?",
      "It doubles.",
      "It quadruples.",
      "It halves.",
      "It remains unchanged because gravitational acceleration stays fixed.",
      "The simple pendulum period is 2π√(L/g), so quadrupling length doubles period rather than quadrupling it.",
    ],
    [
      "At a common small nonzero angular displacement, how do their tangential accelerations compare?",
      "They are equal.",
      "The heavier bob has a larger acceleration.",
      "The lighter bob has a larger acceleration.",
      "Acceleration depends on their instantaneous speeds alone.",
      "The tangential acceleration is −g sin θ regardless of mass; gravitational force increases with mass but so does inertia.",
    ],
  ],
);
set(
  "vertical",
  O,
  "A mass m hangs from a light vertical spring of constant k. It is slowly lowered to equilibrium, displaced downward a small distance A, and released from rest.",
  [
    [
      "What is the equilibrium extension relative to the spring's natural length?",
      "mg/k",
      "k/(mg)",
      "mg/(2k)",
      "2mg/k",
      "At equilibrium spring force equals weight, so extension is mg/k; the factor of two arises in other energy-based release conditions.",
    ],
    [
      "What is the period of the resulting oscillation?",
      "2π√(m/k)",
      "2π√(k/m)",
      "2π√(A/g)",
      "2π√((mg/k + A)/g)",
      "About equilibrium the net force is −ky, yielding angular frequency √(k/m); the static gravitational extension does not alter the restoring slope.",
    ],
    [
      "At the upper turning point, what is the net force on the mass?",
      "kA downward",
      "kA upward",
      "mg downward",
      "Zero, since the instantaneous velocity is zero",
      "At displacement −A relative to equilibrium the restoring force is +kA downward; a turning point has zero velocity but nonzero acceleration.",
    ],
  ],
);
set(
  "torsion",
  O,
  "A disk of rotational inertia I is attached to a torsion fiber that provides restoring torque −κθ. The disk is released from rest at θ = Θ.",
  [
    [
      "What is the period of the disk's angular oscillation?",
      "2π√(I/κ)",
      "2π√(κ/I)",
      "2πI/κ",
      "2π√(IΘ/κ)",
      "The angular equation Iθ″ = −κθ has angular frequency √(κ/I), so the period is independent of release angle for this linear model.",
    ],
    [
      "What is the maximum angular momentum magnitude?",
      "Θ√(Iκ)",
      "κΘ",
      "IκΘ",
      "Θ√(κ/I)",
      "The maximum angular speed is Θ√(κ/I); multiplication by inertia gives Θ√(Iκ), whereas κΘ is the maximum torque.",
    ],
    [
      "If a second identical disk is rigidly attached coaxially, what happens to the period?",
      "It increases by √2.",
      "It doubles because the rotational inertia doubles.",
      "It decreases by √2.",
      "It remains unchanged because κ remains the same.",
      "The disks double rotational inertia while torsion stiffness stays fixed, so the period scales with the square root of the inertia.",
    ],
  ],
);

const templates: ApMcqTemplate[] = [];
type Made = ReturnType<ApMcqTemplate["make"]>;
const fmt = (x: number) => String(Number(x.toPrecision(7))).replace("-", "−");
function numeric(
  prompt: string,
  value: number,
  wrong: [number, number, number],
  unit: string,
  explanation: string,
  check: number,
): Made {
  if (Math.abs(value - check) > 1e-8 * Math.max(1, Math.abs(value)))
    throw new Error("Independent calculation disagrees");
  const display = (x: number) => fmt(x) + (unit ? " " + unit : "");
  return {
    prompt,
    answer: display(value),
    wrong: wrong.map(display) as Made["wrong"],
    explanation,
  };
}
function template(id: string, skill: string, make: ApMcqTemplate["make"]) {
  templates.push({ id: "pcm-t-" + id, skill, make });
}

template("cubic-displacement", K, (r) => {
  const a = r.int(2, 18),
    b = r.int(1, 12),
    t = r.int(2, 9);
  const x = a * t ** 3 + b * t;
  return numeric(
    `A particle's velocity is v = (${3 * a}t² + ${b}) m/s with t in seconds. What is its displacement from t = 0 to ${t} s?`,
    x,
    [3 * a * t ** 3 + b * t, a * t ** 3, a * t ** 3 + b],
    "m",
    "Integrating velocity gives at³ + bt; multiplying final velocity by elapsed time assumes constant velocity and overcounts the cubic contribution.",
    t * (b + a * t * t),
  );
});
template("velocity-root", K, (r) => {
  const a = r.int(2, 14),
    t = r.int(2, 12);
  return numeric(
    `A cart has position x = (${a}t³ − ${3 * a * t}t²) m, with t in seconds. At what nonzero time does its velocity change sign?`,
    2 * t,
    [t, 3 * t, 6 * t],
    "s",
    "Differentiating produces 3at(t − 2T); the nonzero root is twice T, whereas the acceleration root is T.",
    (2 * (3 * a * t)) / (3 * a),
  );
});
template("projectile-range", K, (r) => {
  const t = r.int(2, 8),
    w = 5 * t,
    u = r.pick(
      Array.from({ length: 21 }, (_, i) => i + 4).filter(
        (n) => n !== w && n / 2 !== w && 2 * n !== w,
      ),
    );
  return numeric(
    `A ball is launched from level ground with horizontal velocity ${u} m/s and vertical velocity ${w} m/s. Use g = 10 m/s² and neglect air resistance. What is its horizontal displacement when it returns to its launch height?`,
    u * t,
    [(u * t) / 2, 2 * u * t, w * t],
    "m",
    "The return time is twice the ascent time, 2w/g. The constant horizontal speed, rather than vertical speed, determines horizontal displacement.",
    (2 * u * w) / 10,
  );
});
template("position-acceleration", K, (r) => {
  const a = r.int(2, 15),
    t = r.int(2, 10),
    b = r.int(1, 8);
  return numeric(
    `A sensor tracks a particle whose position is x = (${a}t³ + ${b}t²) m, with t in seconds. What is the instantaneous acceleration at t = ${t} s?`,
    6 * a * t + 2 * b,
    [3 * a * t + b, 6 * a * t, 6 * a * t + b],
    "m/s²",
    "Acceleration is the second derivative of position, so the cubic term becomes linear and the quadratic contributes a constant.",
    2 * (3 * a * t + b),
  );
});
template("drag-ratio", F, (r) => {
  const m = r.int(2, 18),
    q = r.int(3, 9),
    b = r.int(2, 12);
  return numeric(
    `A body of mass ${m} kg falls in a fluid with upward drag bv, where b = ${b} kg/s. At a speed equal to 1/${q} of terminal speed, what is its downward acceleration? Use g = 10 m/s².`,
    (10 * (q - 1)) / q,
    [10 / q, 10, (10 * (q + 1)) / q],
    "m/s²",
    "The drag is the same fraction of weight as the speed is of terminal speed; subtract that fraction of g from g.",
    (10 * m - b * ((10 * m) / b / q)) / m,
  );
});
template("inclined-pull", F, (r) => {
  const m = r.int(2, 12),
    f = r.int(4, 14) * m,
    mu = r.pick([0.25, 0.5]);
  return numeric(
    `A ${m} kg block slides up an incline with sin θ = 0.6 and cos θ = 0.8. An uphill parallel force of ${f} N acts; μₖ = ${mu}. Use g = 10 m/s². What is the signed acceleration (uphill positive)?`,
    f / m - 6 - 8 * mu,
    [f / m - 6, f / m - 6 + 8 * mu, f / m - 8 * mu],
    "m/s²",
    "Both the downhill component of gravity and kinetic friction oppose the uphill motion. The normal force is mg cos θ.",
    (f - m * 6 - mu * m * 8) / m,
  );
});
template("atwood", F, (r) => {
  const m = r.int(2, 15),
    k = r.int(2, 8);
  return numeric(
    `An ideal Atwood machine has masses ${m} kg and ${k * m} kg. Use g = 10 m/s². What is the string tension?`,
    (20 * k * m) / (k + 1),
    [10 * m, 10 * k * m, (10 * (k - 1) * m) / (k + 1)],
    "N",
    "The lighter mass accelerates upward, so tension exceeds its own weight but remains below the heavier weight; substitute the system acceleration.",
    m * (10 + (10 * (k - 1)) / (k + 1)),
  );
});
template("hill-contact", F, (r) => {
  const rad = r.int(2, 16),
    m = r.int(2, 14),
    factor = r.int(3, 8);
  const speed2 = (10 * rad) / factor;
  return numeric(
    `A ${m} kg object passes over the top of a convex circular hill of radius ${rad} m at speed √(${10 * rad}/${factor}) m/s. Use g = 10 m/s². What is the normal force?`,
    m * (10 - 10 / factor),
    [m * (10 + 10 / factor), 10 * m, (10 * m) / factor],
    "N",
    "At the top net force points downward: mg − N = mv²/r. Adding the centripetal requirement instead would describe a valley.",
    10 * m - (m * speed2) / rad,
  );
});
template("accelerating-frame", F, (r) => {
  const m = r.int(2, 12),
    a = r.int(2, 8),
    f = r.int(2, 9);
  return numeric(
    `A ${m} kg block slides right relative to an accelerating horizontal conveyor platform. The platform accelerates right at ${a} m/s²; kinetic friction is ${f * m} N. Taking right as positive, what is the block acceleration relative to the platform?`,
    -f - a,
    [-f, f + a, a - f],
    "m/s²",
    "In the laboratory friction accelerates the block leftward at f. Subtract the platform's positive acceleration to obtain the relative acceleration.",
    (-m * f - m * a) / m,
  );
});
template("density-chain", F, (r) => {
  const l = r.int(2, 12),
    b = r.int(2, 11),
    n = r.int(3, 7);
  return numeric(
    `A uniform chain of length ${l * n} m and total mass ${b * n} kg lies partly on a smooth horizontal table, with ${l} m hanging vertically over a smooth rounded edge. Neglect the edge length. Use g = 10 m/s². What is the instantaneous acceleration along the chain?`,
    10 / n,
    [10, 10 / (n - 1), (10 * (n - 1)) / n],
    "m/s²",
    "The weight of the hanging fraction drives the entire chain; integrating the weight along the hanging length gives its mass times g.",
    ((b / l) * l * 10) / (b * n),
  );
});
template("position-net-force", F, (r) => {
  const m = r.int(2, 12),
    a = r.int(2, 11),
    x = r.int(3, 7);
  return numeric(
    `A ${m} kg particle moves along a line with positive speed v(x) = ${a}x² m/s, where x is measured in meters. What is the net force at x = ${x} m?`,
    2 * m * a * a * x ** 3,
    [2 * m * a * x, m * a * a * x ** 3, 2 * m * a * a * x * x],
    "N",
    "Use a = dv/dt = v dv/dx, so multiplying the speed by its spatial derivative supplies the acceleration; dv/dx alone is insufficient.",
    m * (a * x * x) * (2 * a * x),
  );
});
template("spring-force-work", W, (r) => {
  const a = r.int(2, 16),
    b = r.int(2, 9),
    x = r.int(2, 10);
  const work = a * x * x + b * x;
  return numeric(
    `A horizontal actuator exerts force F = (${2 * a}x + ${b}) N on a slider, with x in meters. Calculate its work moving from x = 0 to x = ${x} m.`,
    work,
    [2 * a * x * x + b * x, a * x * x, -work],
    "J",
    "The area under the linear force curve is a trapezoid, accounting for both the constant and variable contributions rather than using endpoint force.",
    ((b + (2 * a * x + b)) * x) / 2,
  );
});
template("quadratic-potential", W, (r) => {
  const m = r.int(2, 12),
    a = r.int(2, 9),
    x = r.int(2, 8);
  return numeric(
    `A mass ${m} kg moves in potential U(x) = ${m * a}x² joules (x in meters). What is its acceleration at x = ${x} m?`,
    -2 * a * x,
    [2 * a * x, -a * x, -2 * a * x * x],
    "m/s²",
    "The force is minus the derivative of potential, −2max, and acceleration divides this force by mass; using potential directly is dimensionally wrong.",
    (-2 * m * a * x) / m,
  );
});
template("power-ramp", W, (r) => {
  const m = r.int(2, 12),
    v = r.int(2, 10),
    a = r.int(1, 4);
  return numeric(
    `A motor pulls a ${m} kg load directly upward at instantaneous speed ${v} m/s and upward acceleration ${a} m/s². Use g = 10 m/s². What mechanical power does the motor deliver?`,
    m * (10 + a) * v,
    [10 * m * v, m * a * v, m * (10 - a) * v],
    "W",
    "The motor must supply force m(g + a); multiplying by upward speed gives power including gravitational potential and kinetic energy increases.",
    10 * m * v + m * a * v,
  );
});
template("energy-loss", W, (r) => {
  const m = r.int(2, 12),
    d = r.int(2, 10),
    u = r.int(3, 9);
  return numeric(
    `A ${m} kg sled climbs a ramp. It begins at speed ${2 * u} m/s and reaches speed ${u} m/s after rising vertically ${d / 10} m. Use g = 10 m/s². What is the magnitude of energy dissipated by friction?`,
    m * (1.5 * u * u - d),
    [m * (1.5 * u * u + d), 1.5 * m * u * u, m * d],
    "J",
    "The loss equals the decrease in kinetic energy minus gravitational potential energy gained; the full kinetic decrease includes the height change.",
    (m * ((2 * u) ** 2 - u * u)) / 2 - (m * 10 * d) / 10,
  );
});
template("cubic-work", W, (r) => {
  const a = r.int(2, 10),
    x = r.int(2, 8),
    m = r.int(2, 9);
  return numeric(
    `A ${m} kg body moves from rest at x = 0 under the sole force F = ${4 * a}x³ N (x in meters). What is its speed at x = ${x} m?`,
    x * x * Math.sqrt((2 * a) / m),
    [x * x * Math.sqrt(a / m), 2 * x * x * Math.sqrt((2 * a) / m), x * Math.sqrt((2 * a) / m)],
    "m/s",
    "Integrating the cubic force gives work ax⁴, which equals the kinetic energy. Taking the square root produces speed proportional to x².",
    Math.sqrt((2 * ((4 * a * x ** 4) / 4)) / m),
  );
});
template("turning-height", W, (r) => {
  const a = r.int(2, 11),
    m = r.int(2, 10),
    x = r.int(2, 8);
  return numeric(
    `An ideal horizontal launching spring has constant ${2 * m * a} N/m. A ${m} kg slider is released from rest while the spring is compressed ${x / 10} m. It separates at the natural length and coasts up a frictionless ramp. Use g = 10 m/s². What vertical height above the launch point does it reach?`,
    (a * x * x) / 1000,
    [(a * x * x) / 500, (a * x) / 1000, (a * x * x) / 200],
    "m",
    "The spring's initial energy becomes gravitational potential energy at the turning point, so the height depends on compression squared and includes the factor one half.",
    (2 * m * a * (x / 10) ** 2) / (2 * m * 10),
  );
});
template("variable-power", W, (r) => {
  const m = r.int(2, 12),
    a = r.int(3, 10),
    t = r.int(2, 8);
  return numeric(
    `A motor accelerates a ${m} kg cart from rest across a smooth track while delivering power P = ${m * a}t W for t in seconds. What is the speed after ${t} s?`,
    t * Math.sqrt(a),
    [t * Math.sqrt(2 * a), a * t, Math.sqrt(a * t)],
    "m/s",
    "The integral of power is energy ma t²/2. Setting it equal to kinetic energy gives speed t√a, rather than multiplying final power by time.",
    Math.sqrt((2 * ((m * a * t * t) / 2)) / m),
  );
});
template("inelastic", P, (r) => {
  const m = r.int(2, 12),
    k = r.int(2, 8),
    u = r.int(2, 10);
  return numeric(
    `A cart of mass ${m} kg moving at ${(k + 1) * u} m/s sticks to a stationary cart of mass ${k * m} kg on a frictionless track. What is the kinetic energy lost?`,
    (m * k * (k + 1) * u * u) / 2,
    [(m * (k + 1) * u * u) / 2, (m * (k + 1) ** 2 * u * u) / 2, (m * k * u * u) / 2],
    "J",
    "Momentum conservation gives common speed u. Subtract final kinetic energy of both carts from initial kinetic energy; the collision does not conserve kinetic energy.",
    (m * ((k + 1) * u) ** 2) / 2 - (m * (k + 1) * u * u) / 2,
  );
});
template("impulse", P, (r) => {
  const a = r.int(2, 14),
    t = r.int(2, 10),
    m = r.int(2, 9);
  return numeric(
    `A ${m} kg cart initially at rest experiences a force F = ${3 * a}t² N, with t in seconds. What is its speed at t = ${t} s?`,
    (a * t ** 3) / m,
    [(3 * a * t ** 3) / m, (a * t * t) / m, (2 * a * t ** 3) / m],
    "m/s",
    "Integrate force over time to obtain impulse and divide it by the cart mass; instantaneous force times time overestimates the impulse.",
    (((3 * a) / m) * t ** 3) / 3,
  );
});
template("rebound", P, (r) => {
  const m = r.int(2, 12),
    u = r.int(3, 14),
    k = r.int(3, 5);
  return numeric(
    `A ball of mass ${m} kg strikes a wall at speed ${k * u} m/s and rebounds along the same line at ${u} m/s. What is the impulse magnitude?`,
    m * u * (k + 1),
    [m * u * (k - 1), m * k * u, m * u],
    "N·s",
    "Momentum reverses direction, so the change magnitude adds incoming and outgoing magnitudes; subtracting the speeds would describe motion in one direction.",
    Math.abs(-m * u - m * k * u),
  );
});
template("center-mass", P, (r) => {
  const a = r.int(2, 9),
    b = r.pick([2, 4, 5, 6, 7, 8]),
    d = r.int(2, 12);
  return numeric(
    `Three masses ${a} kg, ${2 * a} kg and ${b * a} kg lie on the x-axis at x = 0, x = ${d} m and x = ${2 * d} m. What is their center-of-mass position?`,
    (2 * d * (1 + b)) / (3 + b),
    [d, (2 * d * b) / (3 + b), (2 * d * (1 + b)) / (2 + b)],
    "m",
    "The center of mass is the sum of mass-weighted positions divided by total mass; the origin mass contributes inertia even with zero first moment.",
    (2 * a * d + b * a * 2 * d) / (a + 2 * a + b * a),
  );
});
template("rod-inertia", T, (r) => {
  const a = r.int(2, 12),
    l = r.int(2, 10);
  return numeric(
    `A thin rod extends from x = 0 to x = ${l} m and has linear density λ = ${4 * a}x kg/m, where x is measured in meters. What is its moment of inertia about a perpendicular axis at x = 0?`,
    a * l ** 4,
    [2 * a * l ** 4, 4 * a * l ** 4, a * l ** 3],
    "kg·m²",
    "Integrating x²λ over the rod gives the fourth power divided by four; the rod's mass is not uniformly distributed.",
    (2 * a * l * l * l * l) / 2,
  );
});
template("angular-accel", T, (r) => {
  const f = r.int(2, 19),
    rad = r.int(2, 8),
    m = r.int(2, 12);
  return numeric(
    `A uniform solid disk of mass ${m} kg and radius ${rad} m is mounted on a frictionless central axle. A tangential force ${f} N acts at the rim. What angular acceleration results?`,
    (2 * f) / (m * rad),
    [f / (m * rad), (3 * f) / (m * rad), (4 * f) / (m * rad)],
    "rad/s²",
    "Torque is Fr, and disk inertia is mr²/2; using hoop inertia would halve the predicted angular acceleration.",
    (f * rad) / ((m * rad * rad) / 2),
  );
});
template("lever", T, (r) => {
  const m = r.int(2, 15),
    l = r.int(2, 12),
    a = r.int(2, 6);
  return numeric(
    `A uniform horizontal beam has mass ${m} kg and length ${l} m. It is hinged at one end. A downward load of mass ${a * m} kg hangs from the far end. Use g = 10 m/s². What torque magnitude about the hinge must a support provide to maintain equilibrium?`,
    10 * m * l * (a + 0.5),
    [10 * m * l * a, 10 * m * l * (a + 1), 5 * m * l * (a + 1)],
    "N·m",
    "Gravity on the beam acts at half its length and the suspended load acts at full length; the torques add.",
    (10 * m * l) / 2 + 10 * a * m * l,
  );
});
template("pulley", T, (r) => {
  const m = r.int(2, 14),
    k = r.int(2, 8),
    radius = r.int(2, 6);
  return numeric(
    `A ${m} kg hanging block unwinds a light string from a uniform disk pulley of mass ${2 * k * m} kg and radius ${radius} m, which turns about a fixed frictionless axle. Use g = 10 m/s². What is the block's downward acceleration?`,
    10 / (1 + k),
    [10 / k, 10 / (1 + 2 * k), (10 * k) / (1 + k)],
    "m/s²",
    "The tension also accelerates the pulley rotationally. Its effective translational inertia is I/r² = km, which adds to the block mass.",
    (10 * m) / (m + (2 * k * m * radius * radius) / 2 / (radius * radius)),
  );
});
template("rolling-energy", R, (r) => {
  const m = r.int(2, 15),
    v = r.int(2, 14),
    radius = r.int(2, 8);
  return numeric(
    `A uniform solid cylinder of mass ${m} kg and radius ${radius} m rolls without slipping at center speed ${v} m/s. What is its total kinetic energy?`,
    0.75 * m * v * v,
    [0.5 * m * v * v, 0.25 * m * v * v, m * v * v],
    "J",
    "Translational energy is mv²/2 and rotational energy is mv²/4 because a solid cylinder has half the hoop's inertia.",
    (m * v * v) / 2 + (((m * radius * radius) / 2) * (v / radius) ** 2) / 2,
  );
});
template("angular-impulse", R, (r) => {
  const a = r.int(2, 13),
    t = r.int(2, 9),
    i = r.int(3, 14);
  return numeric(
    `A flywheel of inertia ${i} kg·m² starts from rest. Its applied net torque is τ = ${2 * a}t N·m with t in seconds. What is its angular speed at t = ${t} s?`,
    (a * t * t) / i,
    [(2 * a * t * t) / i, (a * t) / i, a * t * t],
    "rad/s",
    "Angular impulse is the area under the torque-time graph, and dividing the resulting angular momentum by inertia gives angular velocity.",
    (2 * a * t * t) / (2 * i),
  );
});
template("catch-rim", R, (r) => {
  const m = r.int(2, 12),
    rad = r.int(2, 7),
    v = r.int(3, 15);
  return numeric(
    `A point mass ${m} kg moving tangentially at ${v} m/s strikes and sticks to the rim of a stationary uniform disk of mass ${4 * m} kg and radius ${rad} m on a frictionless central axle. What is the final angular speed?`,
    v / (3 * rad),
    [v / rad, v / (2 * rad), v / (5 * rad)],
    "rad/s",
    "Initial angular momentum mvr is conserved; the disk contributes inertia 2mr² and the attached mass contributes mr², for total 3mr².",
    (m * v * rad) / ((4 * m * rad * rad) / 2 + m * rad * rad),
  );
});
template("orbit-energy", R, (r) => {
  const m = r.int(2, 14),
    v = r.int(2, 12);
  return numeric(
    `A satellite of mass ${m} kg has orbital speed ${v * 100} m/s in a circular orbit around a planet. What is its total mechanical energy relative to zero potential at infinity?`,
    (-m * (v * 100) ** 2) / 2,
    [-m * (v * 100) ** 2, (m * (v * 100) ** 2) / 2, 0],
    "J",
    "Circular gravitational balance gives potential energy equal to minus twice kinetic energy, so total energy equals negative kinetic energy.",
    (m * (v * 100) ** 2) / 2 - m * (v * 100) ** 2,
  );
});
template("oscillator-speed", O, (r) => {
  const a = r.int(2, 12),
    w = r.int(2, 10),
    m = r.int(2, 8);
  return numeric(
    `A ${m} kg oscillator obeys x = ${a} cos(${w}t) cm, with t in seconds. What is its maximum kinetic energy?`,
    (m * ((a * w) / 100) ** 2) / 2,
    [m * ((a * w) / 100) ** 2, (m * (a / 100) ** 2) / 2, (m * ((a * w) / 100) ** 2) / 4],
    "J",
    "Maximum speed is amplitude times angular frequency, converted from centimeters per second to meters per second; maximum energy is quadratic in speed.",
    (m * w * w * (a / 100) ** 2) / 2,
  );
});
template("oscillator-phase", O, (r) => {
  const m = r.int(2, 12),
    w = r.int(2, 9),
    a = r.int(2, 10);
  return numeric(
    `A ${m} kg block on a spring of constant ${m * w * w} N/m starts at its positive turning point of ${a} cm. What is the elapsed time until the first maximum speed? Express in multiples of π seconds.`,
    1 / (2 * w),
    [1 / w, 2 / w, 1 / (4 * w)],
    "π s",
    "Maximum speed first occurs at equilibrium, a quarter of the full period 2π/ω; the turning point itself has zero speed.",
    Math.sqrt(m / (m * w * w)) / 2,
  );
});
template("parallel-spring", O, (r) => {
  const m = r.int(2, 12),
    w = r.int(2, 10),
    a = r.int(2, 7);
  return numeric(
    `A block of mass ${m} kg is attached to two parallel springs on a smooth track with constants ${m * w * w} N/m and ${m * w * w * (a * a - 1)} N/m. Both exert restoring forces. What is its angular frequency?`,
    a * w,
    [w, w * (a * a - 1), a * a * w],
    "rad/s",
    "Parallel springs have additive stiffness. The square root of total stiffness divided by mass gives angular frequency, not stiffness divided by mass.",
    Math.sqrt((m * w * w + m * w * w * (a * a - 1)) / m),
  );
});

export const PHYSICS_C_MECHANICS_MCQ: Partial<ApBank> = { mcq: written, mcqTemplates: templates };
