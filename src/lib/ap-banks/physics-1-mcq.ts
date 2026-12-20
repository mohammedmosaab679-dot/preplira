import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP Physics 1 Section I: 42 multiple-choice questions modelled on the CED science practices
 * (representations, mathematical routines, argumentation, experimental design). Seeded templates
 * carry the algebra-based calculations (g = 9.8 m/s²); written items carry the conceptual
 * reasoning, several on a described table or graph.
 */

// ---------- helpers ----------

const G = 9.8;

/** Rounds to `s` significant figures, trims zeros, true minus sign. */
function sig(x: number, s = 3): string {
  const v = Number(x.toPrecision(s));
  const t = String(v === 0 ? 0 : v);
  return t.replace("-", "−");
}

/** Throws when two independent computations of the same quantity disagree. */
function agree(a: number, b: number) {
  if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) throw new Error("methods disagree");
}

type Made = ReturnType<ApMcqTemplate["make"]>;

function mk(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Made {
  const all = [answer, ...wrong].map((c) => c.trim());
  if (new Set(all).size !== 4) throw new Error("repeated choice");
  return { prompt, answer, wrong, explanation, ...(passage ? { passage } : {}) };
}

/** Draws again when a random draw makes two choices collide. */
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

const u = (unit: string) => (x: number) => `${sig(x)} ${unit}`;

const K = "Kinematics";
const F = "Force and Translational Dynamics";
const E = "Work, Energy, and Power";
const M = "Linear Momentum";
const R = "Torque and Rotational Dynamics";
const RE = "Energy and Momentum of Rotating Systems";
const O = "Oscillations";
const FL = "Fluids";

const OBJECTS = ["cart", "crate", "sled", "block", "trolley", "puck"];

// ---------- kinematics ----------

const tKinAvg = tpl("kin-uniform-distance", K, (r) => {
  const v0 = r.int(2, 10);
  const a = r.int(1, 5);
  const t = r.int(3, 9);
  const v = v0 + a * t;
  const d = v0 * t + 0.5 * a * t * t;
  agree(d, ((v0 + v) / 2) * t);
  const f = u("m");
  return mk(
    `A ${r.pick(OBJECTS)} moving at ${v0} m/s speeds up uniformly at ${a} m/s² for ${t} s. How far does it travel during this time?`,
    f(d),
    [f(v * t), f((v0 + v) * t), f(0.5 * a * t * t)],
    `With constant acceleration the distance is v₀t + ½at² = ${sig(d)} m, the same as average speed (v₀ + v)/2 times time. Using the final speed for the whole time overestimates, and dropping the initial speed ignores the motion already under way.`,
  );
});

const tKinStop = tpl("kin-braking", K, (r) => {
  const v = r.int(8, 30);
  const a = r.int(2, 8);
  const d = (v * v) / (2 * a);
  agree(d, 0.5 * v * (v / a));
  const f = u("m");
  const ask = r.int(0, 1);
  if (ask === 0)
    return mk(
      `A car traveling at ${v} m/s brakes with a constant deceleration of ${a} m/s². How far does it travel before stopping?`,
      f(d),
      [f((v * v) / a), f((v * v) / (4 * a)), f((v * v) / (2 * G))],
      `From v² = v₀² + 2ax with a final speed of zero, x = v₀²/(2a) = ${sig(d)} m. Leaving out the factor of 2 doubles the answer, and using g instead of the given deceleration ignores the information in the problem.`,
    );
  const t = v / a;
  return mk(
    `A truck traveling at ${v} m/s brakes uniformly and stops after ${sig(d)} m. For how long was it braking?`,
    `${sig(t)} s`,
    [`${sig(d / v)} s`, `${sig((2 * d) / (v * v))} s`, `${sig(d / (2 * v))} s`],
    `The average speed while stopping is v/2, so t = d/(v/2) = 2d/v = ${sig(t)} s. Dividing the distance by the initial speed alone treats the truck as if it never slowed.`,
  );
});

const tKinHoriz = tpl("kin-horizontal-launch", K, (r) => {
  const t = r.int(1, 4);
  const h = 0.5 * G * t * t;
  const v = r.int(3, 15);
  const range = v * t;
  agree(range, v * Math.sqrt((2 * h) / G));
  const f = u("m");
  return mk(
    `A ball rolls off the edge of a horizontal table ${sig(h)} m above the floor at ${v} m/s. Ignoring air resistance, how far from the base of the table does it land?`,
    f(range),
    [f(range / Math.SQRT2), f(Math.sqrt(v * v + (G * t) ** 2) * t), f(range + h)],
    `The fall time comes from h = ½gt², giving t = ${t} s; the horizontal speed stays ${v} m/s, so the range is ${sig(range)} m. Using h = gt² gives too short a time, and using the landing speed over the whole flight mixes vertical motion into the horizontal distance.`,
  );
});

const tKinUp = tpl("kin-vertical-throw", K, (r) => {
  const v0 = r.int(8, 30);
  if (r.int(0, 1) === 0) {
    const h = (v0 * v0) / (2 * G);
    const t = v0 / G;
    agree(h, v0 * t - 0.5 * G * t * t);
    const f = u("m");
    return mk(
      `A ball is thrown straight up at ${v0} m/s. Ignoring air resistance, what is its maximum height above the launch point?`,
      f(h),
      [f((v0 * v0) / G), f((v0 * v0) / (8 * G)), f((v0 * v0) / (2 * G) + v0)],
      `At the top the speed is zero, so v₀² = 2gh and h = ${sig(h)} m. Leaving out the 2 doubles the height, and halving the launch speed before squaring shrinks it to one quarter of that result again.`,
    );
  }
  const T = (2 * v0) / G;
  return mk(
    `A ball is thrown straight up at ${v0} m/s from the ground. Ignoring air resistance, how long does it take to return to the ground?`,
    `${sig(T)} s`,
    [`${sig(v0 / G)} s`, `${sig((v0 * v0) / G)} s`, `${sig((4 * v0) / G)} s`],
    `The ball rises for v₀/g and falls for the same time, so the total is 2v₀/g = ${sig(T)} s. Stopping at the top gives only the rise, and squaring the speed gives a quantity with the wrong units.`,
  );
});

const tKinRiver = tpl("kin-river-crossing", K, (r) => {
  const vb = r.int(3, 8);
  const vr = r.int(1, 4);
  const time = r.int(10, 40);
  const w = vb * time;
  const drift = vr * time;
  agree(drift, (vr * w) / vb);
  const f = u("m");
  return mk(
    `A boat can move at ${vb} m/s relative to the water. It heads straight across a ${w} m wide river whose current is ${vr} m/s. How far downstream is it carried by the time it reaches the far bank?`,
    f(drift),
    [f((vb * w) / vr), f((vr * w) / (vb + vr)), f((vr * w) / Math.hypot(vb, vr))],
    `Crossing time is width over the boat's cross-stream speed, ${time} s; the current acts only downstream, so the drift is ${vr} × ${time} = ${drift} m. Using the combined ground speed for the crossing time mixes the two perpendicular motions.`,
  );
});

const tKinTable = tpl("kin-velocity-table", K, (r) => {
  const vs = [0, r.int(2, 6), r.int(6, 12), r.int(3, 11), r.int(0, 8)];
  const ts = [0, 2, 4, 6, 8];
  let disp = 0;
  for (let i = 0; i < 4; i++) disp += ((vs[i]! + vs[i + 1]!) / 2) * 2;
  const rightSum = vs.slice(1).reduce((s, x) => s + 2 * x, 0);
  const leftSum = vs.slice(0, 4).reduce((s, x) => s + 2 * x, 0);
  const passage: TrackPassage = {
    id: `phy1-tab-${vs.join("-")}`,
    title: "Cart velocity",
    intro: "A motion sensor records the velocity of a cart on a track. Between readings the acceleration is constant.",
    table: {
      caption: "Velocity of the cart",
      headers: ["Time (s)", "Velocity (m/s)"],
      rows: ts.map((t, i) => [String(t), String(vs[i])]),
    },
  };
  const f = u("m");
  return mk(
    "What is the cart's displacement from t = 0 to t = 8 s?",
    f(disp),
    [f(rightSum), f(vs[4]! * 8), f(leftSum)],
    `Because the acceleration is constant within each 2 s interval, each interval's displacement is its average velocity times 2 s; adding the four intervals gives ${sig(disp)} m. Using only the ending velocities, or only the starting ones, treats velocity as a step function.`,
    passage,
  );
});

// ---------- forces ----------

const tForceBlocks = tpl("force-two-blocks", F, (r) => {
  const m1 = r.int(2, 8);
  const m2 = r.int(2, 8);
  const a = r.int(1, 4);
  const Fh = (m1 + m2) * a;
  const T = m2 * a;
  agree(T, Fh - m1 * a);
  const f = u("N");
  return mk(
    `On a frictionless table, a horizontal ${Fh} N force pulls a ${m1} kg block that is tied by a light string to a ${m2} kg block trailing behind it. What is the tension in the string?`,
    f(T),
    [f(Fh), f(m1 * a), f(Fh / 2)],
    `The system accelerates at F/(m₁ + m₂) = ${a} m/s², and the string alone accelerates the trailing block, so T = m₂a = ${sig(T)} N. The full applied force acts on the pair, not on the string, and splitting it in half ignores the unequal masses.`,
  );
});

const tAtwood = tpl("force-atwood", F, (r) => {
  const m1 = r.int(1, 6);
  const m2 = m1 + r.int(1, 6);
  const a = (G * (m2 - m1)) / (m1 + m2);
  const T = (2 * m1 * m2 * G) / (m1 + m2);
  agree(T, m1 * (G + a));
  agree(T, m2 * (G - a));
  if (r.int(0, 1) === 0) {
    const f = u("m/s²");
    return mk(
      `Two masses of ${m1} kg and ${m2} kg hang from the ends of a light string over a frictionless, massless pulley and are released. What is the magnitude of their acceleration?`,
      f(a),
      [f((G * (m2 - m1)) / m2), f((G * (m2 - m1)) / m1), f((G * m2) / (m1 + m2))],
      `The net force on the system is (m₂ − m₁)g and the mass being accelerated is m₁ + m₂, so a = ${sig(a)} m/s². Dividing by only one mass leaves the other out of the inertia.`,
    );
  }
  const f = u("N");
  return mk(
    `Two masses of ${m1} kg and ${m2} kg hang from the ends of a light string over a frictionless, massless pulley and are released. What is the tension in the string while they move?`,
    f(T),
    [f(m1 * G), f(m2 * G), f(((m1 + m2) * G) / 2)],
    `The lighter mass accelerates upward, so T = m₁(g + a) = ${sig(T)} N, which lies between the two weights. Setting T equal to either weight assumes that mass is in equilibrium.`,
  );
});

const tIncline = tpl("force-incline-friction", F, (r) => {
  const mu = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]);
  const m = r.int(2, 9);
  const a = G * (0.6 - 0.8 * mu);
  agree(a, (m * G * 0.6 - mu * m * G * 0.8) / m);
  const f = u("m/s²");
  return mk(
    `A ${m} kg block slides down a rough incline that makes a 37° angle with the horizontal (sin 37° = 0.60, cos 37° = 0.80). The coefficient of kinetic friction is ${mu}. What is the block's acceleration?`,
    f(a),
    [f(G * 0.6), f(G * (0.6 - mu)), f(G * (0.8 - 0.6 * mu))],
    `Along the slope, ma = mg sin 37° − μmg cos 37°, so a = g(0.60 − 0.80μ) = ${sig(a)} m/s². Ignoring friction gives g sin 37°, and attaching μ to the wrong component swaps the roles of sine and cosine.`,
  );
});

const tElevator = tpl("force-elevator", F, (r) => {
  const m = r.int(40, 90);
  const a = r.pick([1, 1.5, 2, 2.5, 3]);
  const up = r.int(0, 1) === 0;
  const N = m * (up ? G + a : G - a);
  const f = u("N");
  return mk(
    `A ${m} kg person stands on a scale in an elevator that is accelerating ${up ? "upward" : "downward"} at ${a} m/s². What does the scale read?`,
    f(N),
    [f(m * G), f(m * (up ? G - a : G + a)), f(m * a)],
    `Newton's second law gives N − mg = ma taking up as positive, so N = m(g ${up ? "+" : "−"} a) = ${sig(N)} N. The reading equals the weight only at constant velocity, and using the opposite sign mistakes the direction of acceleration.`,
  );
});

const tFriction = tpl("force-kinetic-friction", F, (r) => {
  const m = r.int(2, 10);
  const mu = r.pick([0.1, 0.2, 0.25, 0.3]);
  const Fa = Math.ceil(mu * m * G) + r.int(4, 20);
  const a = (Fa - mu * m * G) / m;
  const f = u("m/s²");
  return mk(
    `A ${m} kg crate on a horizontal floor is pushed by a ${Fa} N horizontal force. The coefficient of kinetic friction is ${mu}. What is the crate's acceleration?`,
    f(a),
    [f(Fa / m), f((Fa + mu * m * G) / m), f((Fa - mu * m) / m)],
    `The kinetic friction force is μmg = ${sig(mu * m * G)} N, so a = (F − μmg)/m = ${sig(a)} m/s². Ignoring friction gives F/m, and using μm instead of μmg drops the factor g from the friction force.`,
  );
});

const tCurve = tpl("force-flat-curve", F, (r) => {
  const mu = r.pick([0.4, 0.5, 0.6, 0.8]);
  const v = r.int(10, 25);
  const rad = (v * v) / (mu * G);
  const f = u("m");
  return mk(
    `A car must round a flat circular curve at ${v} m/s without sliding. The coefficient of static friction between tires and road is ${mu}. What is the smallest radius of curve it can take?`,
    f(rad),
    [f((mu * v * v) / G), f((v * v) / G), f((2 * v * v) / (mu * G))],
    `Friction supplies the centripetal force, so μmg = mv²/r and r = v²/(μg) = ${sig(rad)} m; the mass cancels. Multiplying by μ instead of dividing gives a radius that shrinks as the road gets slicker.`,
  );
});

const tVertCircle = tpl("force-bottom-of-swing", F, (r) => {
  const m = r.int(1, 5);
  const v = r.int(3, 8);
  const rad = r.int(1, 4);
  const T = m * (G + (v * v) / rad);
  const f = u("N");
  return mk(
    `A ${m} kg ball on a light string swings in a vertical circle of radius ${rad} m. At the lowest point its speed is ${v} m/s. What is the tension in the string there?`,
    f(T),
    [f((m * v * v) / rad), f(m * ((v * v) / rad - G)), f(m * G + m * v * v)],
    `At the bottom the net force toward the center is T − mg = mv²/r, so T = m(g + v²/r) = ${sig(T)} N. Using only mv²/r forgets that the string also holds up the weight, and subtracting g belongs to the top of the circle.`,
  );
});

const tSpringHang = tpl("force-hooke-ratio", F, (r) => {
  const m1 = r.int(1, 4) * 100;
  const k = r.pick([2, 3, 4]);
  const m2 = m1 * k;
  const x1 = r.int(2, 6);
  const x2 = x1 * k;
  const f = u("cm");
  return mk(
    `A ${m1} g mass hanging motionless from a vertical spring stretches it ${x1} cm. How far does the same spring stretch when a ${m2} g mass hangs from it instead?`,
    f(x2),
    [f(x1 * k * k), f(x1 + (m2 - m1) / 100), f((x1 * (m2 - m1)) / m1)],
    `At equilibrium kx = mg, so the stretch is proportional to the hanging mass: ${k} times the mass gives ${k} times the stretch, ${sig(x2)} cm. Squaring the ratio or adding mass in grams to centimeters does not follow Hooke's law.`,
  );
});

const tPlanet = tpl("force-planet-weight", F, (r) => {
  const p = r.pick([2, 4, 8, 9, 16]);
  const q = r.pick([2, 3, 4]);
  const m = r.int(40, 80);
  const W = (m * G * p) / (q * q);
  const f = u("N");
  return mk(
    `A planet has ${p} times Earth's mass and ${q} times Earth's radius. What is the weight on its surface of an astronaut whose mass is ${m} kg?`,
    f(W),
    [f(m * G), f((m * G * p) / q), f((m * G * q * q) / p)],
    `Surface gravity scales as M/R², so g = ${sig((G * p) / (q * q))} m/s² and W = mg = ${sig(W)} N. Dividing by R instead of R² and swapping mass with radius both break the inverse-square law.`,
  );
});

// ---------- work, energy, power ----------

const tWorkAngle = tpl("energy-work-angle", E, (r) => {
  const [ang, c, s] = r.pick([
    [37, 0.8, 0.6],
    [53, 0.6, 0.8],
    [60, 0.5, 0.866],
  ] as const);
  const Fh = r.int(20, 80);
  const d = r.int(3, 15);
  const W = Fh * d * c;
  const f = u("J");
  return mk(
    `A child pulls a sled ${d} m along level ground with a rope that makes a ${ang}° angle above the horizontal. The rope's tension is ${Fh} N. How much work does the rope do on the sled?`,
    f(W),
    [f(Fh * d), f(Fh * d * s), f((Fh * d) / c)],
    `Only the component of the force along the displacement does work, so W = Fd cos ${ang}° = ${sig(W)} J. Using the full force overcounts, and using the sine counts the vertical component, which does no work along the path.`,
  );
});

const tCoaster = tpl("energy-coaster-friction", E, (r) => {
  const h = r.int(10, 40);
  const frac = r.pick([0.1, 0.2, 0.25, 0.4]);
  const m = r.pick([200, 400, 500, 800]);
  const Wf = m * G * h * frac;
  const v = Math.sqrt(2 * (G * h - Wf / m));
  agree(v * v, 2 * G * h * (1 - frac));
  const f = u("m/s");
  return mk(
    `A ${m} kg coaster car is released from rest at the top of a ${h} m hill and reaches the bottom after friction and air drag have done ${sig(Wf)} J of work against it. What is its speed at the bottom?`,
    f(v),
    [f(Math.sqrt(2 * G * h)), f(Math.sqrt(2 * G * h * (1 + frac))), f(Math.sqrt(2 * G * h) * (1 - frac))],
    `Energy conservation gives mgh − W_f = ½mv², so v = ${sig(v)} m/s. Ignoring the losses gives the frictionless speed, and scaling that speed by the fraction lost mixes up energy and speed, which are related by a square.`,
  );
});

const tSpringLaunch = tpl("energy-spring-launch", E, (r) => {
  const k = r.pick([200, 400, 500, 800]);
  const xcm = r.int(5, 20);
  const x = xcm / 100;
  const m = r.pick([0.1, 0.2, 0.25, 0.5]);
  const h = (k * x * x) / (2 * m * G);
  agree(0.5 * k * x * x, m * G * h);
  const f = u("m");
  return mk(
    `A spring with force constant ${k} N/m is compressed ${xcm} cm and used to launch a ${m} kg ball straight up. Ignoring friction, how high above the launch point does the ball rise?`,
    f(h),
    [f((k * x * x) / (m * G)), f((k * x) / (2 * m * G)), f((k * xcm * xcm) / (2 * m * G))],
    `All the spring energy ½kx² becomes gravitational energy mgh, so h = kx²/(2mg) = ${sig(h)} m. Dropping the ½ doubles the height, and leaving x in centimeters inflates it by a factor of 10 000.`,
  );
});

const tPower = tpl("energy-motor-power", E, (r) => {
  const m = r.pick([50, 80, 100, 200, 250]);
  const v = r.pick([0.5, 1, 1.5, 2, 2.5]);
  const eff = r.pick([0.4, 0.5, 0.8, 0.25]);
  const out = m * G * v;
  const Pin = out / eff;
  const f = u("W");
  return mk(
    `A motor lifts a ${m} kg load at a steady ${v} m/s and is ${eff * 100}% efficient. What electrical power must it draw?`,
    f(Pin),
    [f(out * eff), f(out), f((0.5 * m * v * v) / eff)],
    `The useful output power is mgv = ${sig(out)} W at constant speed, and the input must be larger by the efficiency: ${sig(out)}/${eff} = ${sig(Pin)} W. Multiplying by the efficiency goes the wrong way, and kinetic energy is not the power needed to lift at constant speed.`,
  );
});

const tForceDistance = tpl("energy-force-position-table", E, (r) => {
  const xs = [0, 2, 4, 6];
  const Fs = [r.int(0, 4), r.int(8, 20), r.int(10, 24), r.int(2, 12)];
  let W = 0;
  for (let i = 0; i < 3; i++) W += ((Fs[i]! + Fs[i + 1]!) / 2) * 2;
  const right = Fs.slice(1).reduce((s, x) => s + 2 * x, 0);
  const passage: TrackPassage = {
    id: `phy1-fx-${Fs.join("-")}`,
    title: "Force on a block",
    intro: "A variable horizontal force pulls a block along a track. The force changes linearly between the listed positions.",
    table: {
      caption: "Force versus position",
      headers: ["Position (m)", "Force (N)"],
      rows: xs.map((x, i) => [String(x), String(Fs[i])]),
    },
  };
  const f = u("J");
  return mk(
    "How much work does the force do on the block as it moves from x = 0 to x = 6 m?",
    f(W),
    [f(right), f(Math.max(...Fs) * 6), f(Fs[3]! * 6)],
    `Work is the area under the force-position graph, found by averaging the force over each 2 m interval and adding: ${sig(W)} J. Using the peak force or the last force for the whole distance replaces the varying force with a constant.`,
    passage,
  );
});

const tSpringRatio = tpl("energy-spring-ratio", E, (r) => {
  const k = r.pick([2, 3, 4]);
  const U1 = r.int(2, 9);
  const x1 = r.int(2, 6);
  if (r.int(0, 1) === 0) {
    const f = u("J");
    return mk(
      `A spring compressed ${x1} cm stores ${U1} J of energy. How much energy does it store when compressed ${x1 * k} cm?`,
      f(U1 * k * k),
      [f(U1 * k), f(U1 * k * k * k), f(U1 * (k + 1))],
      `Spring energy ½kx² varies as the square of the compression, so ${k} times the compression stores ${k * k} times the energy, ${sig(U1 * k * k)} J. A linear scaling is a Hooke's-law force result, not an energy result.`,
    );
  }
  const f = u("J");
  return mk(
    `A spring compressed ${x1} cm stores ${U1} J. How much additional work must be done to compress it a further ${x1 * (k - 1)} cm, to a total of ${x1 * k} cm?`,
    f(U1 * (k * k - 1)),
    [f(U1 * k * k), f(U1 * (k - 1)), f(U1 * (k - 1) * (k - 1))],
    `The stored energy rises from ${U1} J to ${U1 * k * k} J, so the extra work is ${sig(U1 * (k * k - 1))} J. Quoting the final energy forgets that the first part was already stored, and treating the extra compression alone as if starting from rest ignores the spring's existing force.`,
  );
});

// ---------- momentum ----------

const tInelastic = tpl("mom-inelastic", M, (r) => {
  const m1 = r.int(1, 5);
  const m2 = r.int(1, 5);
  const v1 = r.int(2, 8);
  const v2 = r.int(-4, 3);
  const v = (m1 * v1 + m2 * v2) / (m1 + m2);
  const f = u("m/s");
  return mk(
    `A ${m1} kg cart moving at ${v1} m/s collides with a ${m2} kg cart moving at ${v2 >= 0 ? v2 : -v2} m/s ${v2 >= 0 ? "in the same direction" : "in the opposite direction"}. The carts stick together. What is their common velocity, taking the first cart's direction as positive?`,
    f(v),
    [f((v1 + v2) / 2), f((m1 * v1 + m2 * Math.abs(v2)) / (m1 + m2)), f((m1 * v1 + m2 * v2) / m1)],
    `Momentum is conserved: (${m1})(${v1}) + (${m2})(${v2}) = (${m1 + m2})v, giving v = ${sig(v)} m/s. Averaging the speeds ignores the masses, and dropping the sign of the second velocity ignores its direction.`,
  );
});

const tKELoss = tpl("mom-ke-lost-fraction", M, (r) => {
  const m1 = r.int(1, 6);
  const m2 = r.int(1, 6);
  if (m1 === m2) throw new Error("equal");
  const frac = m2 / (m1 + m2);
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
  const fr = (n: number, d: number) => {
    const c = g(n, d);
    return `${n / c}/${d / c}`;
  };
  return mk(
    `A ${m1} kg cart moving at constant velocity collides with a stationary ${m2} kg cart, and the two stick together. What fraction of the initial kinetic energy is transformed into other forms?`,
    fr(m2, m1 + m2),
    [fr(m1, m1 + m2), fr(m2 * m2, (m1 + m2) ** 2), "1/2"],
    `The final speed is m₁v/(m₁ + m₂), so the final kinetic energy fraction is m₁/(m₁ + m₂) and the fraction lost is m₂/(m₁ + m₂) = ${fr(m2, m1 + m2)}. The surviving fraction is the other one, and a flat one half applies only to equal masses.`,
  );
});

const tElastic = tpl("mom-elastic-collision", M, (r) => {
  const [m1, m2] = r.pick([
    [1, 3],
    [3, 1],
    [2, 3],
    [1, 2],
    [2, 1],
    [1, 4],
  ] as const);
  const v1 = (m1 + m2) * r.int(1, 3);
  const v1f = ((m1 - m2) / (m1 + m2)) * v1;
  const v2f = ((2 * m1) / (m1 + m2)) * v1;
  agree(m1 * v1, m1 * v1f + m2 * v2f);
  agree(m1 * v1 * v1, m1 * v1f * v1f + m2 * v2f * v2f);
  const f = u("m/s");
  return mk(
    `A ${m1} kg cart moving at ${v1} m/s makes a head-on elastic collision with a stationary ${m2} kg cart. What is the speed of the ${m2} kg cart just after the collision?`,
    f(v2f),
    [f((m1 * v1) / m2), f(Math.abs(v1f)), f(v1)],
    `Conserving both momentum and kinetic energy gives v₂′ = 2m₁v₁/(m₁ + m₂) = ${sig(v2f)} m/s. Using momentum alone, as in a sticking collision, ignores the energy condition and understates the speed of the struck cart.`,
  );
});

const tImpulse = tpl("mom-impulse-table", M, (r) => {
  const ts = [0, 1, 2, 3, 4];
  const Fs = [0, r.int(4, 12), r.int(8, 16), r.int(4, 12), 0];
  let J = 0;
  for (let i = 0; i < 4; i++) J += (Fs[i]! + Fs[i + 1]!) / 2;
  const m = r.pick([2, 4, 5]);
  const passage: TrackPassage = {
    id: `phy1-ft-${Fs.join("-")}-${m}`,
    title: "Force on a cart",
    intro: `A net horizontal force acts on a ${m} kg cart that starts at rest. The force changes linearly between readings.`,
    table: {
      caption: "Force versus time",
      headers: ["Time (s)", "Force (N)"],
      rows: ts.map((t, i) => [String(t), String(Fs[i])]),
    },
  };
  const f = u("m/s");
  return mk(
    "What is the cart's speed at t = 4 s?",
    f(J / m),
    [f(Math.max(...Fs) / m), f((Fs.reduce((s, x) => s + x, 0)) / (m * 2)), f(J)],
    `The impulse is the area under the force-time graph, ${sig(J)} N·s, and the cart started from rest, so v = J/m = ${sig(J / m)} m/s. Dividing the peak force by the mass gives an acceleration, not a speed, and the impulse itself has units of momentum.`,
    passage,
  );
});

const tRecoil = tpl("mom-recoil", M, (r) => {
  const m1 = r.int(1, 4);
  const m2 = m1 * r.pick([2, 3, 4]);
  const v1 = r.int(2, 9) * 2;
  const v2 = (m1 * v1) / m2;
  const f = u("m/s");
  return mk(
    `Two carts of mass ${m1} kg and ${m2} kg are at rest, touching, on a frictionless track. A compressed spring between them is released and the ${m1} kg cart moves away at ${v1} m/s. What is the speed of the ${m2} kg cart?`,
    f(v2),
    [f(v1), f((m2 * v1) / m1), f(v1 / 2)],
    `The system started with zero momentum, so m₁v₁ = m₂v₂ and v₂ = ${sig(v2)} m/s: the heavier cart moves more slowly. Equal speeds or a speed ratio equal to the mass ratio, inverted, violate momentum conservation.`,
  );
});

const tCenterMass = tpl("mom-center-of-mass", M, (r) => {
  const ms = [r.int(1, 4), r.int(1, 4), r.int(1, 4)];
  const xs = [0, r.int(1, 4), r.int(5, 9)];
  const Mt = ms[0]! + ms[1]! + ms[2]!;
  const xcm = (ms[0]! * xs[0]! + ms[1]! * xs[1]! + ms[2]! * xs[2]!) / Mt;
  const mean = (xs[0]! + xs[1]! + xs[2]!) / 3;
  const f = u("m");
  return mk(
    `Three small spheres lie along a line: ${ms[0]} kg at x = ${xs[0]} m, ${ms[1]} kg at x = ${xs[1]} m, and ${ms[2]} kg at x = ${xs[2]} m. Where is the center of mass of the system?`,
    f(xcm),
    [f(mean), f((ms[0]! * xs[0]! + ms[1]! * xs[1]! + ms[2]! * xs[2]!) / 3), f(xs[2]! / 2)],
    `The center of mass is Σmx/Σm = ${sig(xcm)} m, weighting each position by its mass. A plain average of positions ignores the masses, and dividing Σmx by the number of objects instead of the total mass gives the wrong units for position.`,
  );
});

const tBallistic = tpl("mom-ballistic-pendulum", M, (r) => {
  const m = r.pick([0.01, 0.02, 0.05]);
  const Mb = r.pick([1, 2, 3]);
  const h = r.pick([0.05, 0.1, 0.2, 0.4]);
  const vb = Math.sqrt(2 * G * h);
  const v = ((m + Mb) / m) * vb;
  const f = u("m/s");
  return mk(
    `A ${m * 1000} g bullet is fired into a ${Mb} kg wooden block hanging from strings and stays embedded. The block-and-bullet swing upward a maximum height of ${h * 100} cm. What was the bullet's speed before impact?`,
    f(v),
    [f(vb), f((Mb / m) * vb), f(((m + Mb) / m) * Math.sqrt(G * h))],
    `Energy conservation after the impact gives the combined speed √(2gh) = ${sig(vb)} m/s, and momentum conservation in the impact gives v = (m + M)/m times that. The swing speed alone ignores the impact, and energy cannot be used across the collision itself.`,
  );
});

const tBounce = tpl("mom-bounce-force", M, (r) => {
  const m = r.pick([0.05, 0.1, 0.2, 0.5]);
  const v1 = r.int(4, 12);
  const v2 = r.int(2, 10);
  const dt = r.pick([0.01, 0.02, 0.05, 0.1]);
  const Fa = (m * (v1 + v2)) / dt;
  const f = u("N");
  return mk(
    `A ${m} kg ball hits a wall at ${v1} m/s and rebounds along the same line at ${v2} m/s. The contact lasts ${dt} s. What is the magnitude of the average force of the wall on the ball?`,
    f(Fa),
    [f((m * Math.abs(v1 - v2)) / dt), f((m * v1) / dt), f(m * (v1 + v2) * dt)],
    `The velocity changes from ${v1} m/s toward the wall to ${v2} m/s away from it, a change of ${v1 + v2} m/s, so F = mΔv/Δt = ${sig(Fa)} N. Subtracting the speeds treats the reversal as if the ball kept going the same way.`,
  );
});

// ---------- torque and rotation ----------

const tSeesaw = tpl("rot-seesaw-balance", R, (r) => {
  const d1 = r.int(2, 6);
  const d2 = r.int(1, 4);
  const m1 = r.int(2, 10) * d2;
  const withPlank = r.int(0, 1) === 1;
  if (!withPlank) {
    const m2 = (m1 * d1) / d2;
    const f = u("kg");
    return mk(
      `A light plank rests on a pivot. A ${m1} kg child sits ${d1} m to the left of the pivot. A second child sits ${d2} m to the right. What mass must the second child have for the plank to stay level?`,
      f(m2),
      [f((m1 * d2) / d1), f(m1), f((m1 * d1) / (d1 + d2))],
      `Balance of torques about the pivot gives m₁d₁ = m₂d₂, so m₂ = ${sig(m2)} kg: the child sitting nearer the pivot must be heavier. Matching masses or inverting the distance ratio ignores how torque depends on lever arm.`,
    );
  }
  const Mp = r.pick([4, 6, 8]);
  const c = r.pick([0.5, 1]);
  const m2 = (m1 * d1 - Mp * c) / d2;
  if (m2 <= 0) throw new Error("neg");
  const f = u("kg");
  return mk(
    `A uniform ${Mp} kg plank has its center ${c} m to the right of a pivot. A ${m1} kg child sits ${d1} m to the left of the pivot and a second child sits ${d2} m to the right. What mass must the second child have for the plank to stay level?`,
    f(m2),
    [f((m1 * d1) / d2), f((m1 * d1 + Mp * c) / d2), f((m1 * d1 - Mp) / d2)],
    `The plank's weight acts at its center and also produces a clockwise torque, so m₁d₁ = m₂d₂ + Mc and m₂ = ${sig(m2)} kg. Ignoring the plank, or adding its torque on the wrong side, changes the balance.`,
  );
});

const tAngKin = tpl("rot-angular-kinematics", R, (r) => {
  const w0 = r.int(2, 10);
  const al = r.int(1, 4);
  const t = r.int(3, 8);
  const th = w0 * t + 0.5 * al * t * t;
  const w = w0 + al * t;
  agree(th, ((w0 + w) / 2) * t);
  const f = u("rad");
  return mk(
    `A wheel rotating at ${w0} rad/s speeds up uniformly with an angular acceleration of ${al} rad/s² for ${t} s. Through what angle does it turn during this time?`,
    f(th),
    [f(w0 * t + al * t * t), f((w0 + w) * t), f(0.5 * al * t * t)],
    `With constant angular acceleration θ = ω₀t + ½αt² = ${sig(th)} rad, the rotational counterpart of the linear distance formula. Using the final angular speed over the whole time, or leaving out the starting rotation, misestimates the angle.`,
  );
});

const tDiskTorque = tpl("rot-torque-disk", R, (r) => {
  const Md = r.int(2, 10);
  const Rd = r.pick([0.2, 0.25, 0.4, 0.5]);
  const Fa = r.int(2, 12);
  const I = 0.5 * Md * Rd * Rd;
  const al = (Fa * Rd) / I;
  agree(al, (2 * Fa) / (Md * Rd));
  const f = u("rad/s²");
  return mk(
    `A uniform solid disk of mass ${Md} kg and radius ${Rd} m can turn freely about its central axis (I = ½MR²). A string wrapped around the rim is pulled with a constant ${Fa} N force tangent to the rim. What is the disk's angular acceleration?`,
    f(al),
    [f(Fa / (Md * Rd)), f((2 * Fa) / (Md * Rd * Rd)), f((4 * Fa) / (Md * Rd))],
    `The torque is FR and the rotational inertia is ½MR², so α = τ/I = 2F/(MR) = ${sig(al)} rad/s². Using I = MR² halves the result, and omitting the lever arm from the torque leaves a stray factor of R.`,
  );
});

const tPointMasses = tpl("rot-inertia-point-masses", R, (r) => {
  const ms = [r.int(1, 4), r.int(1, 4), r.int(1, 4)];
  const rs = [r.pick([0.2, 0.4]), r.pick([0.6, 0.8]), r.pick([1, 1.2])];
  const I = ms.reduce((s, m, i) => s + m * rs[i]! * rs[i]!, 0);
  const sumM = ms.reduce((s, m) => s + m, 0);
  const meanR = rs.reduce((s, x) => s + x, 0) / 3;
  const f = u("kg·m²");
  return mk(
    `Three small beads of mass ${ms.join(" kg, ")} kg are fixed to a light rod at distances ${rs.join(" m, ")} m from an axis perpendicular to the rod. What is the rotational inertia of the beads about the axis?`,
    f(I),
    [f(ms.reduce((s, m, i) => s + m * rs[i]!, 0)), f(sumM * meanR * meanR), f(sumM * rs[2]! * rs[2]!)],
    `Rotational inertia adds m r² for each bead: ${ms.map((m, i) => `${m}(${rs[i]})²`).join(" + ")} = ${sig(I)} kg·m². Without squaring the distance, or placing all mass at the average or farthest radius, the contribution of each bead is mis-weighted.`,
  );
});

const tBeamCable = tpl("rot-beam-cable", R, (r) => {
  const Mb = r.pick([10, 20, 30, 40]);
  const m = r.pick([5, 10, 15]);
  const frac = r.pick([0.5, 0.8, 1]);
  const T = (Mb * G * 0.5 + m * G * frac) / 0.6;
  const f = u("N");
  return mk(
    `A uniform horizontal beam of mass ${Mb} kg is hinged to a wall. A cable attached to the far end makes a 37° angle with the beam (sin 37° = 0.60) and holds it level. A ${m} kg sign hangs ${frac === 1 ? "at the far end" : `at ${frac} of the beam's length from the wall`}. What is the cable tension?`,
    f(T),
    [f(T * 0.6), f((Mb * G * 0.5 + m * G * frac) / 0.8), f((Mb * G * 0.5) / 0.6)],
    `Taking torques about the hinge, T(sin 37°)L = Mg(L/2) + mg(fL), so T = ${sig(T)} N. Only the component of tension perpendicular to the beam gives torque, which is why the sine appears, and the sign's weight must be included.`,
  );
});

// ---------- rotational energy and momentum ----------

const tAngMom = tpl("rotE-angular-momentum-drop", RE, (r) => {
  const I1 = r.int(2, 8);
  const I2 = r.int(1, 6);
  const w1 = (I1 + I2) * r.int(1, 3);
  const w2 = (I1 * w1) / (I1 + I2);
  const f = u("rad/s");
  return mk(
    `A turntable with rotational inertia ${I1} kg·m² spins freely at ${w1} rad/s. A disk with rotational inertia ${I2} kg·m² about the same axis is dropped gently onto it and they rotate together. What is the final angular speed?`,
    f(w2),
    [f((I2 * w1) / (I1 + I2)), f((w1 * (I1 + I2)) / I1), f((I1 * w1) / I2)],
    `No external torque acts about the axis, so I₁ω₁ = (I₁ + I₂)ω₂ and ω₂ = ${sig(w2)} rad/s. Putting the added disk's inertia in the numerator, or inverting the ratio, would make the system speed up when mass is added.`,
  );
});

const tSkater = tpl("rotE-skater-energy", RE, (r) => {
  const k = r.pick([2, 3, 4]);
  const I1 = r.int(2, 6) * k;
  const I2 = I1 / k;
  const w1 = r.int(2, 6);
  const K1 = 0.5 * I1 * w1 * w1;
  const K2 = 0.5 * I2 * (k * w1) ** 2;
  agree(K2 / K1, k);
  return mk(
    `A skater spins with rotational inertia ${I1} kg·m² at ${w1} rad/s, then pulls in her arms so that her rotational inertia drops to ${I2} kg·m². Compared with before, her rotational kinetic energy is`,
    `${k} times as large`,
    ["the same, since angular momentum is conserved", `${k * k} times as large`, `${sig(1 / k)} times as large`],
    `Angular momentum is conserved, so the angular speed rises by a factor of ${k}; kinetic energy ½Iω² then rises by ${k} too, with the extra energy supplied by the muscles pulling the arms in. Energy is not conserved when internal work is done.`,
  );
});

const tRolling = tpl("rotE-rolling-bottom-speed", RE, (r) => {
  const [shape, kk] = r.pick([
    ["solid sphere", 2 / 5],
    ["solid cylinder", 1 / 2],
    ["hoop", 1],
    ["thin spherical shell", 2 / 3],
  ] as const);
  const h = r.pick([0.5, 1, 1.5, 2, 3]);
  const v = Math.sqrt((2 * G * h) / (1 + kk));
  const alt = Math.sqrt((2 * G * h) / (1 - kk * 0.5));
  const f = u("m/s");
  return mk(
    `A ${shape} rolls without slipping from rest down a ramp, dropping a height of ${h} m. What is its speed at the bottom?`,
    f(v),
    [f(Math.sqrt(2 * G * h)), f(alt), f(Math.sqrt((2 * G * h) / (1 + kk)) * (1 + kk))],
    `Gravitational energy becomes translational plus rotational energy: mgh = ½mv²(1 + I/mR²), so v = ${sig(v)} m/s for a ${shape}. A frictionless slide would give √(2gh) because none of the energy goes into spinning.`,
  );
});

const tFlywheel = tpl("rotE-flywheel-energy", RE, (r) => {
  const Mw = r.pick([4, 6, 8, 10]);
  const Rw = r.pick([0.2, 0.3, 0.5]);
  const w = r.int(10, 40);
  const K0 = 0.25 * Mw * Rw * Rw * w * w;
  const f = u("J");
  return mk(
    `A uniform solid disk flywheel (I = ½MR²) of mass ${Mw} kg and radius ${Rw} m spins at ${w} rad/s. What is its rotational kinetic energy?`,
    f(K0),
    [f(0.5 * Mw * Rw * Rw * w * w), f(0.25 * Mw * Rw * Rw * w), f(0.5 * Mw * w * w)],
    `With I = ½MR² the energy is ½Iω² = ¼MR²ω² = ${sig(K0)} J. Taking I = MR², leaving ω unsquared, or dropping the radius from the inertia each corresponds to a specific slip.`,
  );
});

const tTorqueWork = tpl("rotE-torque-work", RE, (r) => {
  const tau = r.int(2, 12);
  const th = r.pick([2, 4, 6, 10]);
  const I = r.pick([1, 2, 4]);
  const W = tau * th;
  const w = Math.sqrt((2 * W) / I);
  const f = u("rad/s");
  return mk(
    `A constant ${tau} N·m net torque acts on a wheel of rotational inertia ${I} kg·m², starting from rest, while the wheel turns through ${th} rad. What is its angular speed at the end?`,
    f(w),
    [f(W / I), f(Math.sqrt(W / I)), f(Math.sqrt((tau * th) / (2 * I)) * 2 * Math.SQRT2)],
    `The rotational work-energy theorem gives τθ = ½Iω², so ω = √(2τθ/I) = ${sig(w)} rad/s. Dropping the square root treats the work as proportional to ω, and omitting the 2 loses the factor from ½Iω².`,
  );
});

// ---------- oscillations ----------

const tSpringPeriod = tpl("osc-spring-period", O, (r) => {
  const m = r.pick([0.25, 0.5, 1, 2, 4]);
  const k = r.pick([25, 50, 100, 200]);
  const T = 2 * Math.PI * Math.sqrt(m / k);
  if (r.int(0, 1) === 0) {
    const f = u("s");
    return mk(
      `A ${m} kg block attached to a horizontal spring of force constant ${k} N/m oscillates on a frictionless surface. What is the period of the motion?`,
      f(T),
      [f(Math.sqrt(m / k)), f(2 * Math.PI * Math.sqrt(k / m)), f(1 / T)],
      `The period is T = 2π√(m/k) = ${sig(T)} s. Omitting the 2π, inverting the ratio under the root, or reporting the frequency 1/T each confuse the relationship.`,
    );
  }
  const fr = 1 / T;
  const f = u("Hz");
  return mk(
    `A ${m} kg block attached to a horizontal spring of force constant ${k} N/m oscillates on a frictionless surface. What is the frequency of the motion?`,
    f(fr),
    [f(T), f(Math.sqrt(k / m)), f(2 * Math.PI * Math.sqrt(m / k) * 2)],
    `The frequency is f = (1/2π)√(k/m) = ${sig(fr)} Hz, the reciprocal of the period. The period itself has units of seconds, and the square root alone is the angular frequency in rad/s.`,
  );
});

const tPendulum = tpl("osc-pendulum-period", O, (r) => {
  const L = r.pick([0.25, 0.5, 1, 1.6, 2.5]);
  const gp = r.pick([9.8, 1.6, 3.7, 24.8]);
  const T = 2 * Math.PI * Math.sqrt(L / gp);
  const f = u("s");
  return mk(
    `A simple pendulum of length ${L} m swings through small angles where the gravitational field strength is ${gp} N/kg. What is its period?`,
    f(T),
    [f(2 * Math.PI * Math.sqrt(gp / L)), f(Math.sqrt(L / gp)), f(2 * Math.PI * L / gp)],
    `For small angles T = 2π√(L/g) = ${sig(T)} s; the mass of the bob does not appear. Inverting the ratio or dropping the square root gives a period that moves the wrong way with length.`,
  );
});

const tMaxSpeed = tpl("osc-max-speed", O, (r) => {
  const A = r.pick([0.05, 0.1, 0.2, 0.25]);
  const k = r.pick([50, 100, 200, 400]);
  const m = r.pick([0.5, 1, 2, 4]);
  const v = A * Math.sqrt(k / m);
  agree(0.5 * k * A * A, 0.5 * m * v * v);
  const f = u("m/s");
  return mk(
    `A ${m} kg block on a frictionless horizontal surface oscillates with amplitude ${A} m on a spring of constant ${k} N/m. What is its maximum speed?`,
    f(v),
    [f(A * Math.sqrt(m / k)), f((A * k) / m), f(Math.sqrt(k * A / m))],
    `All the energy ½kA² is kinetic at equilibrium, so v_max = A√(k/m) = ${sig(v)} m/s. A √(m/k) has the wrong dependence on mass and stiffness, and k A/m is the maximum acceleration.`,
  );
});

const tPeriodScale = tpl("osc-period-scaling", O, (r) => {
  const T0 = r.pick([0.4, 0.5, 0.8, 1.2, 2]);
  const fct = r.pick([4, 9, 16, 25]);
  const T1 = T0 * Math.sqrt(fct);
  const f = u("s");
  const variant = r.int(0, 1);
  return mk(
    variant === 0
      ? `A mass on a spring oscillates with a period of ${T0} s. The mass is replaced by one ${fct} times as large, with the same spring. What is the new period?`
      : `A pendulum has a period of ${T0} s. Its string is replaced by one ${fct} times as long, with the same bob and location. What is the new period?`,
    f(T1),
    [f(T0 * fct), f(T0 / Math.sqrt(fct)), f(T0 * fct * fct)],
    `Period varies as the square root of mass (or of length), so a factor of ${fct} multiplies the period by ${sig(Math.sqrt(fct))}, giving ${sig(T1)} s. Scaling the period directly by the factor forgets the square root.`,
  );
});

const tMaxAcc = tpl("osc-max-acceleration", O, (r) => {
  const A = r.pick([0.02, 0.05, 0.1, 0.2]);
  const T = r.pick([0.5, 1, 2, 4]);
  const w = (2 * Math.PI) / T;
  const am = w * w * A;
  const f = u("m/s²");
  return mk(
    `An object undergoes simple harmonic motion with amplitude ${A} m and period ${T} s. What is the maximum magnitude of its acceleration?`,
    f(am),
    [f(w * A), f(A / (T * T)), f(2 * Math.PI * A * T)],
    `The maximum acceleration is ω²A with ω = 2π/T, giving ${sig(am)} m/s². The quantity ωA is the maximum speed, and building the answer from T without squaring ω mishandles the units.`,
  );
});

const tKEFraction = tpl("osc-energy-fraction", O, (r) => {
  const b = r.int(3, 9);
  const a = r.int(1, b - 1);
  const kin = (b * b - a * a) / (b * b);
  const g = (x: number, y: number): number => (y === 0 ? x : g(y, x % y));
  const fr = (n: number, d: number) => {
    const c = g(n, d);
    return `${n / c}/${d / c}`;
  };
  return mk(
    `A block oscillates in simple harmonic motion on a spring with amplitude A. When it is a distance ${a === 1 ? "" : a}A/${b} from equilibrium, what fraction of the total mechanical energy is kinetic?`,
    fr(b * b - a * a, b * b),
    [fr(a * a, b * b), fr(b - a, b), fr(a, b)],
    `The potential energy is ½kx², a fraction (x/A)² = ${fr(a * a, b * b)} of the total, so the kinetic fraction is ${fr(b * b - a * a, b * b)}. Using the linear ratio x/A forgets that spring energy depends on the square of the displacement.`,
  );
});

// ---------- fluids ----------

const tPressure = tpl("fluid-pressure-depth", FL, (r) => {
  const [name, rho] = r.pick([
    ["fresh water", 1000],
    ["seawater", 1030],
    ["oil", 800],
    ["mercury", 13600],
  ] as const);
  const h = name === "mercury" ? r.pick([0.2, 0.5, 0.76]) : r.int(2, 30);
  const P = 101 + (rho * G * h) / 1000;
  const f = u("kPa");
  return mk(
    `A diver is ${h} m below the surface of a tank of ${name} (density ${rho} kg/m³) that is open to the atmosphere (P₀ = 101 kPa). What is the absolute pressure at that depth?`,
    f(P),
    [f((rho * G * h) / 1000), f(101 - (rho * G * h) / 1000), f(101 + (rho * G * h) / 500)],
    `Absolute pressure is P₀ + ρgh = ${sig(P)} kPa. Quoting only ρgh gives the gauge pressure, and subtracting it would suggest pressure drops with depth.`,
  );
});

const tContinuity = tpl("fluid-continuity", FL, (r) => {
  const r1 = r.int(2, 6);
  const r2 = r.int(1, r1 - 1);
  const v1 = r.pick([0.5, 1, 1.5, 2, 3]);
  const v2 = (v1 * r1 * r1) / (r2 * r2);
  const f = u("m/s");
  return mk(
    `Water flows at ${v1} m/s through a pipe of radius ${r1} cm that narrows to a radius of ${r2} cm. Assuming steady incompressible flow, what is the speed in the narrow section?`,
    f(v2),
    [f((v1 * r1) / r2), f((v1 * r2 * r2) / (r1 * r1)), f((v1 * r2) / r1)],
    `Continuity requires A₁v₁ = A₂v₂, and area scales as r², so v₂ = v₁(r₁/r₂)² = ${sig(v2)} m/s. Using the ratio of radii instead of areas gives too small a speed.`,
  );
});

const tBernoulli = tpl("fluid-bernoulli-difference", FL, (r) => {
  const v1 = r.int(1, 4);
  const v2 = v1 + r.int(2, 6);
  const rho = r.pick([1000, 800, 1030]);
  const dP = 0.5 * rho * (v2 * v2 - v1 * v1);
  const f = u("Pa");
  return mk(
    `Fluid of density ${rho} kg/m³ flows through a horizontal pipe. In a wide section its speed is ${v1} m/s and in a narrow section it is ${v2} m/s. How much lower is the pressure in the narrow section?`,
    f(dP),
    [f(0.5 * rho * (v2 - v1) ** 2), f(rho * (v2 * v2 - v1 * v1)), f(0.5 * rho * (v2 * v2 + v1 * v1))],
    `Bernoulli's equation at constant height gives ΔP = ½ρ(v₂² − v₁²) = ${sig(dP)} Pa. Squaring the speed difference, or adding the squares, does not follow from the energy balance.`,
  );
});

const tBuoyant = tpl("fluid-apparent-weight", FL, (r) => {
  const [metal, rho] = r.pick([
    ["aluminum", 2700],
    ["steel", 7800],
    ["copper", 8900],
  ] as const);
  const Vl = r.pick([0.5, 1, 2, 3]);
  const V = Vl / 1000;
  const T = (rho - 1000) * V * G;
  agree(T, rho * V * G - 1000 * V * G);
  const f = u("N");
  return mk(
    `A ${Vl} L ${metal} block (density ${rho} kg/m³) hangs from a string and is completely submerged in water (1000 kg/m³). What is the tension in the string?`,
    f(T),
    [f(rho * V * G), f(1000 * V * G), f((rho + 1000) * V * G)],
    `The tension equals the weight minus the buoyant force, (ρ_obj − ρ_water)Vg = ${sig(T)} N. The weight alone ignores the water, the buoyant force alone ignores the block, and adding the two reverses the sign of the buoyancy.`,
  );
});

const tFloat = tpl("fluid-floating-fraction", FL, (r) => {
  const [fluid, rf] = r.pick([
    ["water", 1000],
    ["seawater", 1030],
    ["a salt solution", 1200],
  ] as const);
  const ro = r.pick([600, 700, 800, 900]);
  const p = (ro / rf) * 100;
  const f = (x: number) => `${sig(x)}%`;
  return mk(
    `A block of density ${ro} kg/m³ floats at rest in ${fluid} (density ${rf} kg/m³). What percentage of its volume is submerged?`,
    f(p),
    [f(100 - p), f((rf / ro) * 100), "50%"],
    `Floating means buoyant force equals weight, so the submerged fraction is ρ_obj/ρ_fluid = ${sig(p)}%. The above-water fraction is the complement, and the inverse ratio would exceed 100% for a floating object.`,
  );
});

const tTorricelli = tpl("fluid-torricelli-range", FL, (r) => {
  const hd = r.int(1, 8);
  const y = r.int(1, 8);
  const v = Math.sqrt(2 * G * hd);
  const x = 2 * Math.sqrt(hd * y);
  agree(x, v * Math.sqrt((2 * y) / G));
  const f = u("m");
  return mk(
    `An open tank is filled with water. A small hole is ${hd} m below the water surface and ${y} m above the ground. Treating the flow as ideal, how far horizontally from the tank does the stream land?`,
    f(x),
    [f(Math.sqrt(hd * y)), f(2 * hd), f(v * Math.sqrt(y / G))],
    `The exit speed is √(2gh_d) and the fall time is √(2y/g), so the range is 2√(h_d·y) = ${sig(x)} m. Leaving out the 2 halves the range, and using the depth directly ignores how high the hole is above the ground.`,
  );
});

const TEMPLATES: ApMcqTemplate[] = [
  tKinAvg, tKinStop, tKinHoriz, tKinUp, tKinRiver, tKinTable,
  tForceBlocks, tAtwood, tIncline, tElevator, tFriction, tCurve, tVertCircle, tSpringHang, tPlanet,
  tWorkAngle, tCoaster, tSpringLaunch, tPower, tForceDistance, tSpringRatio,
  tInelastic, tKELoss, tElastic, tImpulse, tRecoil, tCenterMass, tBallistic, tBounce,
  tSeesaw, tAngKin, tDiskTorque, tPointMasses, tBeamCable,
  tAngMom, tSkater, tRolling, tFlywheel, tTorqueWork,
  tSpringPeriod, tPendulum, tMaxSpeed, tPeriodScale, tMaxAcc, tKEFraction,
  tPressure, tContinuity, tBernoulli, tBuoyant, tFloat, tTorricelli,
];

// ---------- written items ----------

type W = Omit<TrackQuestion, "id"> & { id: string };
let slot = 0;
/** A written item; the key is rotated through the four positions so it does not sit in one place. */
function w(
  slug: string,
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): W {
  const at = slot++ % 4;
  const choices = [...wrong];
  choices.splice(at, 0, key);
  return {
    id: `phy1-${slug}`,
    skill,
    prompt,
    choices,
    answer: at,
    explanation,
    ...(passage ? { passage } : {}),
  };
}


// ---- stimuli for question sets ----

const pVel: TrackPassage = {
  id: "phy1-set-cart-velocity",
  title: "Cart on a track",
  intro: "A motion detector records the velocity of a cart along a straight track. Positive is toward the detector's right.",
  table: {
    caption: "Velocity of the cart",
    headers: ["Time (s)", "Velocity (m/s)"],
    rows: [["0", "4"], ["2", "8"], ["4", "8"], ["6", "2"], ["8", "−4"], ["10", "−10"]],
  },
};
const pHang: TrackPassage = {
  id: "phy1-set-hanging-mass",
  title: "Hanging mass pulling a cart",
  intro: "A 0.500 kg cart on a level, nearly frictionless track is pulled by a string that passes over a pulley to a hanging mass. A student measures the cart's acceleration for several hanging masses.",
  table: {
    caption: "Acceleration of the cart",
    headers: ["Hanging mass (kg)", "Acceleration (m/s²)"],
    rows: [["0.050", "0.89"], ["0.100", "1.63"], ["0.150", "2.26"], ["0.200", "2.80"], ["0.250", "3.27"]],
  },
};
const pSpring: TrackPassage = {
  id: "phy1-set-spring-launcher",
  title: "Spring launcher",
  intro: "A 0.50 kg cart is pushed against a spring launcher on a level, low-friction track, compressed by various distances, and released. A photogate measures the cart's speed as it leaves the spring.",
  table: {
    caption: "Launch speed versus compression",
    headers: ["Compression (cm)", "Speed (m/s)"],
    rows: [["2", "0.40"], ["4", "0.80"], ["6", "1.20"], ["8", "1.60"], ["10", "2.00"]],
  },
};
const pCollide: TrackPassage = {
  id: "phy1-set-cart-collision",
  title: "Two carts colliding",
  intro: "On a level, low-friction track, cart A (0.40 kg) moving right collides head-on with cart B (0.20 kg) moving left. Right is positive. Motion sensors record the velocities just before and just after the collision.",
  table: {
    caption: "Velocities of the carts",
    headers: ["", "Before (m/s)", "After (m/s)"],
    rows: [["Cart A", "+0.60", "0.00"], ["Cart B", "−0.30", "+0.90"]],
  },
};
const pTorque: TrackPassage = {
  id: "phy1-set-turntable",
  title: "Turntable measurements",
  intro: "A student applies different constant net torques to a turntable that starts from rest and measures the angular acceleration each produces.",
  table: {
    caption: "Angular acceleration versus net torque",
    headers: ["Net torque (N·m)", "Angular acceleration (rad/s²)"],
    rows: [["0.20", "0.50"], ["0.40", "1.00"], ["0.60", "1.50"], ["0.80", "2.00"], ["1.00", "2.50"]],
  },
};
const pPend: TrackPassage = {
  id: "phy1-set-pendulum-lab",
  title: "Pendulum lab",
  intro: "Students time a simple pendulum, swinging through small angles, for several string lengths. Each period is the average of many swings.",
  table: {
    caption: "Period versus string length",
    headers: ["Length L (m)", "Period T (s)"],
    rows: [["0.20", "0.90"], ["0.40", "1.27"], ["0.60", "1.55"], ["0.80", "1.79"], ["1.00", "2.01"]],
  },
};
const pDepth: TrackPassage = {
  id: "phy1-set-pressure-depth",
  title: "Pressure in a tank",
  intro: "A pressure sensor is lowered into an open tank filled with a liquid. Its reading is recorded at several depths below the surface.",
  table: {
    caption: "Absolute pressure versus depth",
    headers: ["Depth (m)", "Absolute pressure (kPa)"],
    rows: [["0", "101"], ["1", "111"], ["2", "121"], ["3", "130"], ["4", "140"]],
  },
};

const WRITTEN: W[] = [
  // ---- kinematics ----
  w("kin-position-graph", K, "On a position-versus-time graph, an object's line slopes downward at a constant rate, then is horizontal for a while, then slopes upward at a steeper constant rate. Which description of the motion is correct?",
    "It moves in the negative direction at constant speed, rests, and then moves in the positive direction at a greater constant speed.",
    ["It moves with constant negative acceleration, stops, and then moves with a larger constant positive acceleration.", "It slows to a stop, remains at rest, and then speeds up in the same direction it first moved.", "It moves in the positive direction at constant speed, rests, and then moves back at a smaller speed."],
    "The slope of a position graph is velocity, so straight segments mean constant velocity, a flat segment means rest, and a steeper upward slope means a greater speed in the positive direction. Constant slopes do not indicate acceleration."),
  w("kin-two-balls-fall", K, "At the same instant, one ball is dropped from rest from the edge of a table and a second ball is launched horizontally from the same height. Ignoring air resistance, which statement is correct?",
    "They reach the floor at the same time because their vertical motions are identical.",
    ["The ball launched horizontally reaches the floor first because it has more total speed.", "The dropped ball reaches the floor first because the other ball must travel farther.", "The ball launched horizontally lands later because gravity acts for only part of its motion."],
    "Horizontal and vertical motions are independent, and both balls start with zero vertical velocity and fall the same height with the same acceleration. Horizontal speed affects where the ball lands but not when."),
  w("kin-projectile-top", K, "A soccer ball is kicked at an angle and follows a parabolic path. At the highest point of its flight, and ignoring air resistance, which statement describes the ball's acceleration?",
    "It is 9.8 m/s² directed downward, the same as at every other point in the flight.",
    ["It is zero, because the vertical velocity is zero at the top.", "It is 9.8 m/s² directed horizontally, along the ball's velocity at that point.", "It is smaller than 9.8 m/s² because the ball is moving slowly at that point."],
    "Only gravity acts on the ball, so the acceleration is constant throughout. At the top the vertical velocity is momentarily zero but is still changing at the rate g."),
  w("kin-area-vt", K, "A student has a velocity-versus-time graph for a cart that moves back and forth along a line. How can the cart's displacement between two times be found from the graph?",
    "Find the net area between the curve and the time axis, counting regions below the axis as negative.",
    ["Find the slope of a line connecting the two points on the curve.", "Find the total area between the curve and the axis, counting every region as positive.", "Read the velocity at the later time and multiply by the elapsed time."],
    "The area under a velocity graph is displacement, and motion in the negative direction subtracts from it. Counting all areas as positive gives distance traveled, not displacement."),
  w("kin-average-speed", K, "A runner covers the first half of a straight 600 m course at 4.0 m/s and the second half at 6.0 m/s. What is her average speed for the whole course?",
    "4.8 m/s",
    ["5.0 m/s", "10 m/s", "4.0 m/s"],
    "She spends 75 s on the first half and 50 s on the second, so total distance over total time is 600 m / 125 s = 4.8 m/s. The simple mean of the speeds is wrong because she spends more time at the lower speed."),
  w("kin-up-down-speed", K, "A ball is thrown straight up and caught at the same height from which it was thrown. Ignoring air resistance, how does the speed of the ball just before it is caught compare with its launch speed?",
    "The speeds are equal, though the velocities point in opposite directions.",
    ["The speed on the way down is greater, because gravity has acted for the whole trip.", "The speed on the way down is smaller, because the ball lost energy at the top.", "The speed on the way down is zero, because the ball stopped at the top."],
    "Without drag, mechanical energy is conserved, so at equal heights the kinetic energy and therefore the speed are equal. Only the direction of the velocity has reversed."),
  w("kin-acceleration-sign", K, "A cart moves along a track in the negative direction and is slowing down. Which statement about its acceleration is correct?",
    "The acceleration is in the positive direction, opposite to the velocity.",
    ["The acceleration is in the negative direction, because the cart is moving that way.", "The acceleration is zero, because the speed is decreasing steadily.", "The acceleration is negative because the cart is losing speed."],
    "A moving object slows down when its acceleration points opposite to its velocity; here the velocity is negative, so the acceleration is positive. The sign of acceleration alone does not tell whether an object speeds up."),
  w("kin-relative-velocity", K, "Train A moves east at 30 m/s and train B moves west at 20 m/s on parallel tracks. What is the velocity of B as measured by a passenger on A?",
    "50 m/s toward the west",
    ["10 m/s toward the west", "10 m/s toward the east", "50 m/s toward the east"],
    "Relative velocity is v_B − v_A = (−20) − (+30) = −50 m/s taking east as positive, which is 50 m/s west. Subtracting magnitudes would apply only if both trains moved in the same direction."),
  w("kin-successive-distances", K, "An object is dropped from rest and falls freely. Compared with the distance it falls in the first second, how far does it fall during the third second?",
    "Five times as far",
    ["Three times as far", "Nine times as far", "Twice as far"],
    "Distance fallen grows as t²: 4.9 m after 1 s, 19.6 m after 2 s and 44.1 m after 3 s, so the third second covers 24.5 m, five times the first. Nine times is the total distance after 3 s, not the distance in one second."),
  w("kin-find-g-design", K, "A student drops a steel ball from several heights and measures the fall time with photogates. Which plot of the data gives a straight line from which g can be found?",
    "Drop height on the vertical axis and time squared on the horizontal axis; g is twice the slope.",
    ["Drop height on the vertical axis and time on the horizontal axis; g is the slope.", "Time on the vertical axis and drop height on the horizontal axis; g is the slope.", "Drop height on the vertical axis and time squared on the horizontal axis; g equals the slope of the line."],
    "From h = ½gt², height is proportional to t², so the slope of h versus t² is g/2 and g is twice the slope. A plot of height versus time is a parabola, not a line."),

  // set A
  w("kin-set-constant", K, "According to the table, during which interval is the net force on the cart zero?",
    "From t = 2 s to t = 4 s",
    ["From t = 0 to t = 2 s", "From t = 4 s to t = 6 s", "From t = 8 s to t = 10 s"],
    "Net force is zero only when the velocity does not change, which happens between 2 s and 4 s, where the velocity stays at 8 m/s. In every other interval the velocity changes, so the cart accelerates.", pVel),
  w("kin-set-reverse", K, "At what time does the cart first reverse its direction of motion?",
    "Between t = 6 s and t = 8 s, where the velocity changes sign",
    ["At t = 4 s, where the acceleration changes", "At t = 6 s, where the velocity begins to decrease from its peak", "At t = 10 s, where the speed is greatest"],
    "The direction of motion reverses where the velocity passes through zero, which occurs between 6 s (+2 m/s) and 8 s (−4 m/s). Slowing down alone does not mean turning around.", pVel),
  w("kin-set-displacement", K, "What is the cart's displacement from t = 4 s to t = 8 s?",
    "8 m in the positive direction",
    ["12 m in the positive direction", "4 m in the negative direction", "16 m in the positive direction"],
    "From 4 to 6 s the average velocity is 5 m/s for 10 m; from 6 to 8 s it is −1 m/s for −2 m. The net displacement is +8 m. Ignoring the sign change in the second interval gives 12 m.", pVel),

  // ---- forces ----
  w("force-third-law-book", F, "A book rests on a table. The Earth pulls down on the book with a force of magnitude W. Which force forms the Newton's-third-law pair with that pull?",
    "The book's gravitational pull on the Earth, with magnitude W upward on the Earth",
    ["The table's upward normal force on the book, with magnitude W", "The book's downward push on the table, with magnitude W", "The table's upward push on the Earth, with magnitude W"],
    "A third-law pair acts on two different objects and is the same type of force; the partner of Earth pulling on the book is the book pulling on the Earth. The normal force only happens to balance the weight because of the book's equilibrium."),
  w("force-terminal", F, "A skydiver falls through the air at a constant terminal speed. Which statement is correct?",
    "The upward air drag force equals the downward gravitational force in magnitude.",
    ["The air drag force is greater than the gravitational force, because the skydiver has stopped accelerating.", "The skydiver is no longer acted on by gravity at this speed.", "The net force is downward and constant, which is why the speed is constant."],
    "Constant velocity means zero net force, so drag must balance the weight exactly. Gravity continues to act at all times; a larger drag would slow the skydiver."),
  w("force-contact", F, "On a frictionless surface a horizontal force F pushes block A (mass m), which is in contact with block B (mass 2m). What is the magnitude of the force that A exerts on B?",
    "2F/3",
    ["F", "F/3", "3F/4"],
    "The pair accelerates at F/(3m), and the only horizontal force on B is the push from A, which is 2m times that acceleration, 2F/3. The full force F acts on A, not on B."),
  w("force-free-fall-scale", F, "A person stands on a bathroom scale in an elevator whose cable snaps, and the elevator falls freely. Ignoring air resistance, what does the scale read during the fall?",
    "Zero, because the person and the scale accelerate downward together at g.",
    ["The person's normal weight, because gravity is still acting on the person.", "Half the person's normal weight, because the elevator accelerates.", "More than the person's weight, because the scale is pushing the elevator down."],
    "The scale reads the normal force, and in free fall both fall with acceleration g so the scale does not need to push on the person at all. Gravity still acts, but the scale reading is not the same as gravity."),
  w("force-static-incline", F, "A box sits at rest on a rough incline of angle θ. Which statement about the friction force on the box is correct?",
    "Its magnitude equals mg sin θ, whatever the coefficient of static friction is, as long as the box stays at rest.",
    ["Its magnitude equals μ_s mg cos θ, which depends on the coefficient of static friction.", "Its magnitude equals mg cos θ, since the normal force balances the weight.", "Its magnitude is zero, because the box is not moving."],
    "The box is in equilibrium, so friction balances the component of weight along the slope, mg sin θ. The expression μ_s N is only the maximum static friction available."),
  w("force-string-cut", F, "A ball swings in a horizontal circle at the end of a string on a frictionless table. If the string suddenly breaks, which path does the ball follow, viewed from above?",
    "A straight line tangent to the circle at the point of release",
    ["A straight line directly away from the center", "A curved path that continues to circle, but with a larger radius", "A straight line directly toward the center"],
    "With no net force after the string breaks, the ball continues with the velocity it had, which is tangent to the circle. The outward 'force' is not a real force on the ball."),
  w("force-no-net-force", F, "A hockey puck slides across ice at a constant velocity. Which statement about the horizontal forces on the puck is correct?",
    "There is no net horizontal force; it keeps moving because no force is needed to maintain constant velocity.",
    ["There must be a forward force equal in magnitude to the puck's weight.", "There is a forward force that gradually decreases as the puck keeps moving.", "There is a forward force from the ice that keeps the puck going at its present speed."],
    "Newton's first law says constant velocity needs no net force. Motion itself does not require a force pushing forward, and the ice on which the puck slides does not push it along."),
  w("force-orbit-radius", F, "A satellite orbits Earth at distance r from Earth's center, where the gravitational force on it is F. What is the gravitational force on the same satellite at distance 2r?",
    "F/4",
    ["F/2", "2F", "4F"],
    "Gravitational force follows an inverse-square law, so doubling the distance reduces the force to one quarter. A factor of one half would apply to an inverse-first-power relationship."),
  w("force-normal-incline", F, "A block of weight W rests on a frictionless incline of angle θ with the horizontal and is held by a string parallel to the slope. What is the magnitude of the normal force from the incline?",
    "W cos θ",
    ["W", "W sin θ", "W tan θ"],
    "Perpendicular to the surface there is no acceleration, so the normal force balances the component of weight perpendicular to the slope, W cos θ. The component along the slope, W sin θ, is balanced by the string."),
  w("force-push-constant", F, "A box is pushed with a constant horizontal force across a rough floor at a constant speed. Which statement is correct?",
    "The pushing force is equal in magnitude to the kinetic friction force, and the normal force equals the box's weight.",
    ["The pushing force is greater than the friction force, which is why the box keeps moving.", "The pushing force equals the box's weight, since the box moves at constant speed.", "The pushing force is smaller than the friction force, since the box is not accelerating."],
    "Constant velocity means a net force of zero in each direction, so the push balances kinetic friction horizontally while the normal force balances weight vertically. A larger push would accelerate the box."),
  w("force-atwood-tension", F, "Two blocks of unequal mass, m₁ < m₂, hang from a string over a light frictionless pulley and are released. Which statement about the tension T is correct?",
    "m₁g < T < m₂g",
    ["T = m₁g", "T = m₂g", "T = (m₁ + m₂)g"],
    "The lighter block accelerates upward, so the string pulls it harder than its weight, while the heavier block accelerates downward, so the string pulls it less than its weight. The tension in a light string is the same on both sides."),
  w("force-banked", F, "A car moves around a circular banked curve at a speed for which no friction is needed. What provides the centripetal force?",
    "The horizontal component of the normal force from the road",
    ["The weight of the car, directed toward the center of the curve", "A centrifugal force directed toward the center", "The vertical component of the normal force from the road"],
    "On a frictionless banked road the normal force is tilted toward the center; its horizontal component supplies the centripetal force and its vertical component balances the weight. Weight acts straight down, not toward the center."),

  // set B
  w("force-set-proportional", F, "The acceleration of the cart increases less than in proportion to the hanging mass. Which is the best explanation?",
    "The hanging mass is part of the system being accelerated, so the total mass increases as hanging mass is added.",
    ["Friction on the track increases as the hanging mass increases.", "The tension in the string increases to exactly cancel the added weight.", "The hanging mass loses weight as it speeds up."],
    "Newton's second law for the system gives a = mg/(M + m), so adding to m also adds to the inertia being accelerated. The friction on the track was stated to be nearly zero.", pHang),
  w("force-set-tension", F, "Which value is closest to the tension in the string when the hanging mass is 0.200 kg?",
    "1.4 N",
    ["2.0 N", "2.8 N", "0.98 N"],
    "The string's only horizontal effect is to accelerate the 0.500 kg cart, so T = Ma = (0.500)(2.80) = 1.4 N, which is less than the 1.96 N weight of the hanging mass. Using the weight assumes the hanging mass is not accelerating.", pHang),
  w("force-set-limit", F, "If the hanging mass were made much larger than the cart's mass, the cart's acceleration would approach",
    "9.8 m/s², the free-fall acceleration",
    ["Zero, because the string would go slack", "Infinity, because the net force would greatly exceed the cart's mass", "4.9 m/s², half the free-fall acceleration"],
    "When m is much greater than M, a = mg/(M + m) approaches g, since nearly all of the inertia belongs to the hanging mass falling freely. The acceleration cannot exceed g when the only driving force is the weight of the hanging mass.", pHang),

  // ---- energy ----
  w("energy-work-friction", E, "A block slides along a rough horizontal floor and comes to rest. Which statement about the work done on the block is correct?",
    "The work done by friction is negative and equals the block's initial kinetic energy in magnitude.",
    ["The work done by friction is positive because friction acts in the same direction as the motion.", "The net work is zero because the block ends at rest.", "The work done by gravity is negative because the block loses speed."],
    "By the work-energy theorem the net work equals the change in kinetic energy, which is −K_initial, and friction is the only force doing work. Gravity is perpendicular to the motion and does no work."),
  w("energy-doubling-speed", E, "A car's speed increases from v to 2v. By what factor does the work required to speed it up from rest increase?",
    "Four",
    ["Two", "Eight", "Sixteen"],
    "Kinetic energy is proportional to v², so doubling the speed quadruples the energy, which is the work needed from rest. Doubling would be true of momentum, not energy."),
  w("energy-ramp-shapes", E, "Two identical blocks slide from rest down frictionless ramps with different shapes but the same vertical drop. How do their speeds at the bottom compare?",
    "They are equal, because gravitational work depends only on the height change.",
    ["The block on the steeper ramp is faster, because the force along the ramp is larger.", "The block on the longer ramp is faster, because gravity acts on it longer.", "The block on the shorter ramp is faster, because it has less distance to cover."],
    "Gravity is conservative, so the energy gained equals mgh whatever the path, and with no friction both reach the bottom with v = √(2gh). The times differ, but the final speeds do not."),
  w("energy-power-ratio", E, "Two students lift identical boxes from the floor to the same shelf. Student X takes 2 s and student Y takes 4 s. Both move the boxes at constant speed. How do the average powers compare?",
    "X delivers twice the power of Y, because the work is the same and the time is half.",
    ["Both deliver the same power, because the work done on each box is the same.", "Y delivers twice the power of X, because Y does the work more slowly.", "X delivers four times the power of Y, because power depends on the square of time."],
    "Power is work divided by time; the same work in half the time means twice the power. The work is the same only because the weights and heights are the same."),
  w("energy-pendulum-drag", E, "A pendulum bob is released from rest at a height h above its lowest point and swings with a small amount of air resistance. Compared with the case without air resistance, at the lowest point the bob has",
    "less kinetic energy, because some mechanical energy was transferred to thermal energy of the air.",
    ["the same kinetic energy, because tension does no work.", "more kinetic energy, because air resistance pushes the bob along its path.", "less kinetic energy, because the bob's weight decreased during the swing."],
    "Drag does negative work, so the kinetic energy at the bottom is mgh minus the energy dissipated. Tension does no work, but it is not the only force acting."),
  w("energy-elevator", E, "An elevator rises at a constant speed. Which statement about the work done on the elevator is correct?",
    "The tension does positive work, gravity does negative work of equal magnitude, and the net work is zero.",
    ["The tension does positive work and gravity does none, so the net work is positive.", "Neither force does any work, because the speed is constant.", "The net work is positive because the elevator gains gravitational potential energy."],
    "The kinetic energy is constant, so the net work is zero. The tension's work is positive and exactly offset by the negative work gravity does as the elevator rises."),
  w("energy-circular-no-work", E, "A satellite travels in a circular orbit around Earth at constant speed. How much work does the gravitational force do on the satellite during one quarter of the orbit?",
    "Zero, because the force is always perpendicular to the satellite's velocity.",
    ["Positive, because the force acts in the direction of the satellite's motion.", "Negative, because the force opposes the satellite's tendency to move in a straight line.", "Zero, because the satellite's speed is zero at the top of its path."],
    "Work is the dot product of force and displacement, and in a circular orbit the force points to the center while displacement is tangent, so the work is zero. This is consistent with the satellite's constant kinetic energy."),
  w("energy-potential-curve", E, "A particle moves along the x-axis in a region where its potential energy U(x) has a single minimum at x = x₀. The total mechanical energy of the particle is above that minimum. Where is the particle's kinetic energy greatest?",
    "At x = x₀, where the potential energy is lowest",
    ["At the turning points, where the particle momentarily stops", "At x = 0, the origin of the coordinate system", "Everywhere equal, since total energy is constant"],
    "Kinetic energy equals total energy minus potential energy, so it is largest where U is smallest. At the turning points K is zero, and the position of the origin plays no role."),
  w("energy-drag-power", E, "A car's air drag force is proportional to the square of its speed. By what factor must the engine's power increase to double the car's constant speed on a level road, considering air drag alone?",
    "8",
    ["2", "4", "16"],
    "The drag force quadruples when the speed doubles, and power is force times speed, so the power needed rises by 4 × 2 = 8. A factor of 4 would be correct for the force, not the power."),
  w("energy-heat-loss", E, "A block slides down a rough incline at a constant speed. Which statement about energy is correct?",
    "The loss of gravitational potential energy appears as thermal energy of the block and the incline.",
    ["The loss of gravitational potential energy appears as kinetic energy of the sliding block and the incline.", "The block's kinetic energy increases at the rate gravity does work.", "No energy is transformed, since the speed stays the same."],
    "At constant speed the kinetic energy does not change, so the decrease in potential energy is dissipated by friction as thermal energy. Energy is not lost; it is transferred out of mechanical forms."),
  w("energy-v2-x2-design", E, "A student compresses a spring by various distances x to launch a cart of known mass and measures the launch speed v. To determine the spring constant from a straight-line graph, which quantities should be plotted?",
    "v² on the vertical axis and x² on the horizontal axis; k is the slope multiplied by the cart's mass.",
    ["v on the vertical axis and x on the horizontal axis; k is the slope multiplied by the cart's mass.", "v on the vertical axis and x² on the horizontal axis; k equals the slope of the line.", "x on the vertical axis and v² on the horizontal axis; k is the slope divided by the mass."],
    "From ½kx² = ½mv² we get v² = (k/m)x², so a v²-versus-x² plot is linear with slope k/m. A v-versus-x plot is also a line, but its slope is √(k/m), so multiplying it by the mass does not give k."),
  w("energy-spring-friction", E, "A block on a rough horizontal surface is pressed against a spring and released. Compared with the case without friction, the maximum speed of the block as it leaves the spring is",
    "smaller, because friction does negative work as the spring expands.",
    ["the same, because the spring stores the same energy in both cases.", "larger, because friction helps the block detach from the spring.", "the same, because friction acts only after the block leaves the spring."],
    "The spring's stored energy is shared between the block's kinetic energy and the energy dissipated by friction over the distance it pushes, so less is left for the block. Stored energy being equal does not mean delivered energy is equal."),

  // set C
  w("energy-set-shape", E, "Which statement best describes the data in the table?",
    "Launch speed is directly proportional to compression, so launch kinetic energy is proportional to compression squared.",
    ["Launch speed is proportional to the square of the compression, so kinetic energy is proportional to its fourth power.", "Launch speed is independent of compression once the spring is compressed more than 2 cm.", "Launch kinetic energy is directly proportional to the compression distance."],
    "Each doubling of x doubles v (0.40 to 0.80 m/s and so on), so v ∝ x and K = ½mv² ∝ x². The data do not saturate, and a linear energy relationship would require v to grow as √x.", pSpring),
  w("energy-set-k", E, "Which of the following is the best estimate of the spring constant?",
    "200 N/m",
    ["20 N/m", "100 N/m", "400 N/m"],
    "Using ½kx² = ½mv² with x = 0.04 m and v = 0.80 m/s gives k = mv²/x² = (0.50)(0.64)/(0.0016) = 200 N/m. Forgetting to convert centimeters to meters would change the answer by a factor of 10⁴.", pSpring),
  w("energy-set-mass", E, "The experiment is repeated with a 1.00 kg cart. For a compression of 6 cm, what is the launch speed?",
    "About 0.85 m/s",
    ["About 1.20 m/s", "About 0.60 m/s", "About 2.40 m/s"],
    "The spring stores the same energy, so v is smaller by √2: 1.20/√2 ≈ 0.85 m/s. Halving the speed would imply the energy dropped by a factor of four rather than two.", pSpring),

  // ---- momentum ----
  w("mom-same-impulse", M, "A constant net force acts for the same time on two carts, one of mass m and one of mass 2m, both starting from rest. How do their changes in momentum compare?",
    "Their changes in momentum are equal, and the lighter cart ends with the greater speed.",
    ["The heavier cart has twice the change in momentum.", "Their changes in momentum are equal, and both carts end with the same final speed as each other.", "The lighter cart has twice the change in momentum."],
    "The impulse FΔt is the same for both, so Δp is equal. Because p = mv, the lighter cart must end with the larger speed."),
  w("mom-bounce-vs-stick", M, "A ball of clay and a rubber ball of the same mass and speed strike a wall. The clay sticks and the rubber ball bounces back with nearly the same speed. Which receives the larger impulse from the wall?",
    "The rubber ball, because its momentum changes by nearly twice as much.",
    ["The clay, because it transfers all of its energy to the wall.", "They receive equal impulses, because they have equal initial momentum.", "The clay, because it stays in contact with the wall longer."],
    "Impulse equals the change in momentum, mv for the clay and about 2mv for the ball that reverses. Equal incoming momentum does not imply equal impulse."),
  w("mom-crumple", M, "An airbag increases the time over which a passenger comes to rest in a collision. Why does this reduce the risk of injury?",
    "The impulse needed to stop the passenger is fixed, so a longer time means a smaller average force.",
    ["The passenger's momentum is reduced by the bag before the collision.", "A longer stopping time makes the passenger's change in momentum smaller.", "The airbag adds a force that acts opposite to the passenger's motion, canceling the car's force entirely."],
    "From FΔt = Δp, with Δp fixed by the passenger's mass and initial speed, extending Δt lowers F. The momentum change is the same regardless of how it is delivered."),
  w("mom-explosion", M, "A stationary object explodes into two fragments of unequal mass. Which statement about the fragments is correct?",
    "The fragments' momenta are equal in magnitude and opposite in direction, and the total kinetic energy increased.",
    ["The fragments' velocities are equal in magnitude and opposite in direction, and the total kinetic energy is zero.", "The fragments' kinetic energies are equal, and the total momentum is nonzero.", "The fragments' momenta are equal in magnitude and opposite in direction, and the total kinetic energy remains zero."],
    "Internal forces conserve momentum, so the total remains zero, but the stored chemical energy becomes kinetic energy. Unequal masses mean the speeds differ."),
  w("mom-inelastic-conserved", M, "Two carts collide and stick together on a low-friction track. Which quantity is conserved in this collision?",
    "The total momentum of the system",
    ["The total kinetic energy of the system", "The momentum of each cart separately", "The speed of each cart"],
    "With negligible external forces the total momentum is conserved in any collision, but kinetic energy is lost in a perfectly inelastic one. The individual carts exchange momentum."),
  w("mom-exploding-projectile", M, "A firework shell moving along a parabolic path explodes at its highest point into several fragments that scatter in different directions. Ignoring air resistance, how does the center of mass of the fragments move after the explosion?",
    "It continues along the original parabolic path.",
    ["It stops, because the explosion's forces cancel.", "It follows a straight line in the direction of the shell's velocity at the explosion.", "It moves faster along the path, because the explosion added energy."],
    "The explosion's forces are internal, so only gravity acts on the system and its center of mass follows the same trajectory as the intact shell. The added energy goes to motion relative to the center of mass."),
  w("mom-truck-car", M, "A heavy truck and a small car collide head-on. Which statement about the collision is correct?",
    "The forces they exert on each other are equal in magnitude, but the car has the larger acceleration.",
    ["The truck exerts the larger force, because it has more mass.", "The car exerts a larger force on the truck, because the truck's acceleration is smaller.", "The forces are equal and the accelerations are equal."],
    "Newton's third law makes the force magnitudes equal; Newton's second law then gives the smaller mass the greater acceleration. A larger mass does not mean a larger force on the partner."),
  w("mom-head-on-equal", M, "Two identical carts approach each other with equal speeds and stick together on a frictionless track. What happens to the energy in this collision?",
    "All of the initial kinetic energy is transformed into other forms, and the final velocity is zero.",
    ["Half of the initial kinetic energy is transformed into other forms.", "The kinetic energy is conserved, and the carts move off together.", "No kinetic energy is lost, but the momentum drops to zero."],
    "The total momentum is zero, so the combined carts are at rest and no kinetic energy remains. Momentum is conserved, while the entire kinetic energy goes to thermal and deformation energy."),
  w("mom-design-collision-type", M, "Using motion sensors, students measure the velocities of two carts before and after a collision. How can they decide whether the collision was elastic?",
    "Compare the total kinetic energy of the carts before and after the collision.",
    ["Compare the total momentum of the carts before and after the collision takes place.", "Compare the speed of each cart before and after the collision.", "Check whether the carts separate after the collision."],
    "A collision is elastic only if the total kinetic energy is unchanged; momentum is conserved in every collision with negligible external forces, so it cannot distinguish the types."),
  w("mom-wall-push", M, "A skater at rest on frictionless ice pushes off against a heavy fixed wall. Which statement is correct?",
    "The skater's momentum changes because the wall exerts an external force on the skater-only system.",
    ["The skater's momentum cannot change, because there is no net force on the skater.", "The skater gains kinetic energy from the wall, which does work on the skater.", "The skater's momentum is conserved, because the wall pushes with the same force the skater applies."],
    "For the skater alone the wall's force is external, so momentum changes. The wall does no work because its contact point does not move, and the energy comes from the skater's muscles."),
  w("mom-rocket", M, "A rocket in deep space increases its speed by expelling exhaust gases backward. Which principle best explains the increase in the rocket's speed?",
    "Conservation of momentum for the rocket-and-exhaust system",
    ["The exhaust pushes against the surrounding air", "Conservation of kinetic energy for the rocket and its exhaust", "The weight of the rocket decreasing to zero"],
    "With no external force the total momentum of rocket plus exhaust remains constant, so exhaust gaining momentum backward leaves the rocket with momentum forward. There is no air in deep space to push against."),

  // set D
  w("mom-set-type", M, "Which statement about the collision is supported by the data?",
    "The collision was elastic, because the total kinetic energy was 0.081 J before and after.",
    ["The collision was perfectly inelastic, because cart A stopped.", "The collision was inelastic, because the carts exchanged velocities.", "The collision violated momentum conservation, because cart A has no momentum after the collision."],
    "Kinetic energy before is ½(0.40)(0.60)² + ½(0.20)(0.30)² = 0.081 J, and after it is ½(0.20)(0.90)² = 0.081 J, so no energy was lost. Cart A stopping does not imply sticking, since cart B moved away.", pCollide),
  w("mom-set-total", M, "What is the total momentum of the two carts after the collision?",
    "+0.18 kg·m/s",
    ["+0.30 kg·m/s", "0 kg·m/s", "+0.54 kg·m/s"],
    "Momentum is conserved, and the total before is (0.40)(0.60) + (0.20)(−0.30) = +0.18 kg·m/s; after, only cart B moves, giving (0.20)(0.90) = +0.18 kg·m/s. Adding the magnitudes before would ignore that B moves in the opposite direction.", pCollide),
  w("mom-set-stick", M, "Suppose the same two carts, with the same initial velocities, had stuck together on collision. What would be their common velocity?",
    "+0.30 m/s",
    ["+0.60 m/s", "+0.45 m/s", "+0.90 m/s"],
    "Total momentum is +0.18 kg·m/s and the combined mass is 0.60 kg, so v = 0.18/0.60 = +0.30 m/s. A simple average of the two velocities would ignore the unequal masses.", pCollide),

  // ---- torque and rotational dynamics ----
  w("rot-lever-arm", R, "A person pushes on a door at the same distance from the hinges in two ways: first perpendicular to the door and then at a 30° angle to the door's surface. The magnitude of the force is the same. How do the torques compare?",
    "The torque is smaller when the force is applied at 30°, because only the perpendicular component produces torque.",
    ["The torques are equal, because the force and the distance are the same.", "The torque is larger at 30°, because the force has a component along the door.", "The torque is zero at 30°, because the force is not perpendicular."],
    "Torque is rF sin θ with θ measured from the radius, so a push at a shallow angle to the door's surface is less effective than a perpendicular one. It is not zero unless the force points along the line through the hinge."),
  w("rot-equilibrium", R, "A uniform beam is in static equilibrium. Which condition must hold?",
    "The net force is zero and the net torque about any point is zero.",
    ["The net force is zero, though the net torque may be nonzero.", "The net torque is zero, though the net force may be nonzero.", "Each individual force and each individual torque on the beam is zero."],
    "Translational equilibrium requires zero net force and rotational equilibrium requires zero net torque, and the choice of pivot does not matter. Individual forces can be nonzero if they balance."),
  w("rot-hoop-disk", R, "A hoop and a solid disk have the same mass and radius. The same net torque is applied to each, starting from rest. Which statement is correct?",
    "The disk has the larger angular acceleration, because its rotational inertia is smaller.",
    ["The hoop has the larger angular acceleration, because its mass is farther from the axis.", "They have the same angular acceleration, because the masses and radii are equal.", "The hoop has the larger angular acceleration, because its rotational inertia is smaller."],
    "The hoop's rotational inertia (MR²) is greater than the disk's (½MR²), and α = τ/I, so the disk accelerates faster. Mass distribution matters, not just total mass."),
  w("rot-rod-axis", R, "A uniform rod can rotate about an axis perpendicular to it. Compared with an axis through its center, the rotational inertia about an axis through one end is",
    "greater, because on average the mass is farther from the axis.",
    ["the same, since the mass of the rod does not change.", "smaller, because the axis is at the edge of the object.", "equal to half the value, because only half of the rod is on each side."],
    "Rotational inertia is Σmr², and moving the axis to the end increases the distances; for a uniform rod, I changes from ML²/12 to ML²/3. The mass alone does not fix the rotational inertia."),
  w("rot-linear-speeds", R, "A point P is at the rim of a rotating disk and a point Q is halfway between the center and the rim. The disk rotates with constant angular speed. Which statement is correct?",
    "P and Q have the same angular speed, and P has twice the linear speed of Q.",
    ["P and Q have the same linear speed, and P has twice the angular speed of Q.", "P and Q have the same angular speed and the same linear speed.", "P has twice the angular speed and twice the linear speed of Q."],
    "Every point of a rigid rotating body shares one angular velocity, and linear speed v = ωr grows with distance from the axis. The rim point is twice as far out."),
  w("rot-centripetal-omega", R, "A particle moves in a circle of fixed radius. If its angular speed doubles, its centripetal acceleration",
    "becomes four times as large.",
    ["becomes twice as large as before.", "stays the same.", "becomes half as large."],
    "Centripetal acceleration is ω²r, so doubling ω at fixed r quadruples it. A linear dependence would hold only for tangential speed with the angular speed fixed."),
  w("rot-ladder", R, "A uniform ladder leans against a frictionless wall and rests on rough ground. Which force is needed to keep the ladder from slipping?",
    "Static friction from the ground, pointing horizontally toward the wall",
    ["Static friction from the wall, directed upward", "Static friction from the ground, pointing horizontally away from the wall", "A normal force from the ground, tilted away from the wall"],
    "The frictionless wall pushes the ladder horizontally away from itself, and only friction at the ground can balance that push, so it must point toward the wall. The wall cannot supply friction here, and the normal force from the ground is vertical."),
  w("rot-torque-direction", R, "A wheel can rotate about a fixed horizontal axle. A force applied at its rim points straight down at the rightmost point of the wheel as seen from the front. In which sense does the wheel start to rotate?",
    "Clockwise, as seen from the front",
    ["Counterclockwise, as seen from the front", "It does not rotate, because the force points toward the ground", "It rotates about a vertical axis instead"],
    "A downward push at the right edge drives that point down and around toward the bottom, which is a clockwise rotation as seen from the front. Only a force along a line through the axle would produce no torque."),
  w("rot-axis-shift", R, "A student measures the rotational inertia of a disk about an axis through its center and then about a parallel axis through its rim. Which statement is correct?",
    "The inertia about the rim axis is greater, and it equals the center value plus the disk's mass times the square of the distance between the axes.",
    ["The inertia about the rim axis is the same, because the mass is the same.", "The inertia about the rim axis is smaller, because the axis passes through the edge.", "The inertia about the rim axis is greater, and it equals the center value plus the disk's mass times the distance between the axes."],
    "The parallel-axis theorem adds Md², with the distance squared, to the center-of-mass value. Linear distance would not even have the right units."),
  w("rot-static-sign", R, "A uniform meter stick is balanced on a pivot at its 50 cm mark. A 0.30 kg mass is hung at the 20 cm mark. Where must a 0.20 kg mass be hung to restore balance?",
    "At the 95 cm mark",
    ["At the 80 cm mark", "At the 75 cm mark", "At the 65 cm mark"],
    "The 0.30 kg mass is 30 cm from the pivot, so its torque is 0.30 × 30 = 9.0 (kg·cm); the 0.20 kg mass must satisfy 0.20 × d = 9.0, so d = 45 cm and the mark is at 95 cm. Placing it 30 cm out would balance only a mass equal to the first."),
  w("rot-inertia-measure", R, "A student wants to find a turntable's rotational inertia by applying known torques and measuring the angular acceleration. Which graph yields I most directly?",
    "Net torque on the vertical axis and angular acceleration on the horizontal axis; I is the slope.",
    ["Angular acceleration on the vertical axis and net torque on the horizontal axis; I is the slope.", "Net torque on the vertical axis and angular speed on the horizontal axis; I is the slope.", "Angular acceleration on the vertical axis and the applied force on the horizontal axis; I is the area."],
    "Since τ = Iα, plotting τ against α gives a line with slope I. A plot of α against τ has slope 1/I, and angular speed is not the quantity proportional to torque."),

  // set E
  w("rot-set-slope", R, "What does the slope of a graph of net torque versus angular acceleration represent for these data?",
    "The rotational inertia of the turntable",
    ["The angular speed of the turntable", "The angular momentum of the turntable", "The reciprocal of the rotational inertia"],
    "Rotating-body dynamics gives τ = Iα, so a τ-versus-α line has slope I. The reciprocal 1/I is the slope of α versus τ, which is the other way of graphing the same data.", pTorque),
  w("rot-set-value", R, "Which value is the best estimate of the turntable's rotational inertia?",
    "0.40 kg·m²",
    ["0.50 kg·m²", "2.5 kg·m²", "0.20 kg·m²"],
    "Each row gives I = τ/α = 0.20/0.50 = 0.40 kg·m². The value 2.5 is the last angular acceleration, and 0.50 comes from an unrelated entry.", pTorque),
  w("rot-set-friction", R, "Suppose the turntable's bearing exerted a constant friction torque. How would a graph of the applied torque versus angular acceleration change?",
    "It would still be a line with the same slope, but with a positive torque intercept.",
    ["It would be a line through the origin with a smaller slope.", "It would be a curve bending toward the angular-acceleration axis and flattening at large values.", "It would be a line with the same slope and a negative torque intercept."],
    "The net torque is the applied torque minus friction, so τ_applied = Iα + τ_f: same slope I, but a positive intercept equal to the friction torque. The line does not pass through the origin because some torque is needed just to overcome friction.", pTorque),

  // ---- energy and momentum of rotating systems ----
  w("rotE-stool", RE, "A student sits on a rotating stool holding a bicycle wheel that spins with its axle horizontal. She turns the axle to vertical so the wheel spins counterclockwise as seen from above. What happens to the student and stool, viewed from above?",
    "They rotate clockwise, so that the total angular momentum about the vertical axis remains zero.",
    ["They rotate counterclockwise, because friction in the bearing drags them along.", "They do not rotate, because the wheel's angular momentum is internal.", "They rotate clockwise, because the wheel's kinetic energy must be conserved."],
    "Initially the angular momentum about the vertical axis is zero, and with no external torque it must remain zero, so the person-and-stool take up opposite angular momentum. Angular momentum, not kinetic energy, is the conserved quantity."),
  w("rotE-race", RE, "A solid cylinder and a hoop of the same mass and radius are released from rest at the top of an incline and roll without slipping. Which statement is correct?",
    "The solid cylinder reaches the bottom first, and the result does not depend on their common mass or radius.",
    ["The hoop reaches the bottom first, because more of its mass is at the rim.", "They arrive together, because they have the same mass and radius.", "The solid cylinder reaches the bottom first, because it has the larger mass."],
    "A smaller fraction of the cylinder's energy goes into rotation (I = ½MR² versus MR²), so it has the greater translational speed at every height and the greater acceleration. Mass and radius cancel in the equations."),
  w("rotE-ke-merge", RE, "A spinning disk is dropped onto an identical disk that is at rest on the same axis, and the two stick together and rotate as one. How does the final rotational kinetic energy compare with the initial?",
    "It is half as large, because angular momentum is conserved while the rotational inertia doubles.",
    ["It is equal, because angular momentum is conserved.", "It is twice as large, because the rotational inertia doubles.", "It is one quarter as large, because the angular speed halves."],
    "Angular momentum conservation halves the angular speed, and K = L²/(2I) then drops to half because I doubles. This is the rotational analogue of a perfectly inelastic collision."),
  w("rotE-ang-impulse", RE, "A constant net torque τ acts for a time Δt on a rigid object about a fixed axis. The change in the object's angular momentum about the axis is",
    "τΔt",
    ["τ/Δt", "τΔt²", "τ²Δt"],
    "Angular impulse τΔt equals the change in angular momentum, the rotational version of FΔt = Δp. Dividing by time would give a rate, which is not a change."),
  w("rotE-planet", RE, "A planet moves around its star in an elliptical orbit. At which point is its orbital speed greatest?",
    "At the point closest to the star, because angular momentum is conserved and the distance is least.",
    ["At the point farthest from the star, because the gravitational force is weakest there.", "At the point where the planet's kinetic energy equals its potential energy.", "At every point, since the angular momentum is constant."],
    "The star's force is central, so L = mrv⊥ is constant and the speed is largest where r is smallest. A constant angular momentum does not mean constant speed on an ellipse."),
  w("rotE-rolling-top", RE, "A wheel of radius R rolls without slipping along a flat road, and its center moves at speed v. What is the speed of the point at the top of the wheel relative to the road?",
    "2v",
    ["v", "0", "v/2"],
    "The top point has the center's speed v plus its rotational speed ωR = v, totaling 2v, while the contact point is momentarily at rest. The center speed alone describes only the axle."),
  w("rotE-rolling-fraction", RE, "A uniform solid disk rolls without slipping on a horizontal surface. What fraction of its total kinetic energy is translational?",
    "2/3",
    ["1/2", "1/3", "3/4"],
    "Translational energy is ½Mv² and rotational energy is ½(½MR²)(v/R)² = ¼Mv², so the translational share is 0.5/0.75 = 2/3. Equal sharing would apply to a different shape."),
  w("rotE-merry-go-round", RE, "A child standing at the rim of a freely rotating merry-go-round walks inward to the center. Ignoring friction in the bearing, what happens to the merry-go-round's angular speed?",
    "It increases, because the rotational inertia of the system decreases while the angular momentum stays the same.",
    ["It stays the same, because no torque acts on the system.", "It decreases, because the child's linear speed decreases.", "It increases, because the child exerts a torque on the platform by walking."],
    "No external torque acts, so Iω is constant, and moving mass inward lowers I, so ω rises. The 'no torque' is correct, but it implies constant angular momentum, not constant angular speed."),

  // ---- oscillations ----
  w("osc-max-speed-where", O, "A block on a horizontal spring oscillates in simple harmonic motion. At which position is its speed greatest?",
    "At the equilibrium position",
    ["At the positions of maximum displacement", "Halfway between equilibrium and maximum displacement", "At the position where the spring is most stretched"],
    "All the energy is kinetic at equilibrium because the spring is unstretched, so the speed is greatest there. At maximum displacement the block is momentarily at rest."),
  w("osc-amplitude-period", O, "The amplitude of a block-spring oscillator is doubled, with the same block and spring. What happens to the period?",
    "It stays the same.",
    ["It doubles.", "It is cut in half.", "It increases by a factor of √2."],
    "The period T = 2π√(m/k) does not depend on amplitude, because a larger amplitude means a larger restoring force and a greater distance to cover in the same proportion."),
  w("osc-vertical", O, "A block hangs from a vertical spring and oscillates up and down. Compared with the same block on the same spring oscillating horizontally on a frictionless table, the period is",
    "the same, because gravity only shifts the equilibrium position.",
    ["longer, because gravity adds to the restoring force on the block.", "shorter, because the block moves faster when falling.", "longer, because the spring is stretched at equilibrium."],
    "The net restoring force is −kx measured from the shifted equilibrium, so T = 2π√(m/k) is unchanged. Gravity changes where the oscillation is centered, not its period."),
  w("osc-pendulum-moon", O, "A simple pendulum is taken from Earth to the Moon, where the gravitational field strength is about one sixth as large. Its period",
    "increases, by a factor of about 2.4.",
    ["decreases, by a factor of about 2.4.", "is unchanged, because mass does not change.", "increases, by a factor of 6."],
    "T = 2π√(L/g), so a g six times smaller makes T larger by √6 ≈ 2.4. The mass of the bob does not appear in the formula, but gravity does."),
  w("osc-sinusoid-graph", O, "A graph of position versus time for a mass on a spring is a cosine curve. At the time when the graph is at its maximum value, which statement about the mass is correct?",
    "Its velocity is zero and the magnitude of its acceleration is greatest.",
    ["Its velocity is greatest and its acceleration is zero, as at equilibrium.", "Both its velocity and its acceleration are zero.", "Both its velocity and its acceleration are greatest."],
    "At maximum displacement the restoring force is greatest, so the acceleration has maximum magnitude, while the mass is momentarily at rest. The slope of the position graph is zero there."),
  w("osc-springs-parallel", O, "A block is attached to two identical springs side by side (in parallel), each of constant k, and oscillates on a frictionless surface. Compared with the block attached to just one spring, the period is",
    "smaller by a factor of √2.",
    ["larger by a factor of about √2.", "smaller by a factor of 2.", "the same."],
    "Springs in parallel have an effective constant of 2k, and T = 2π√(m/2k) is the one-spring period divided by √2. Adding springs in series would lengthen the period."),
  w("osc-damped", O, "A block on a spring oscillates in a viscous fluid so that its amplitude slowly decreases. Which statement about the energy of the system is correct?",
    "The mechanical energy decreases because drag does negative work, and the energy appears as thermal energy.",
    ["The mechanical energy is constant, because the spring is conservative.", "The mechanical energy increases, because the fluid pushes back on the block.", "The mechanical energy decreases, but the total energy of the universe also decreases."],
    "A non-conservative force removes mechanical energy and converts it to thermal energy of the fluid, while total energy is conserved. The spring's conservative force alone would conserve mechanical energy."),
  w("osc-resonance", O, "A student drives a block-spring system with a periodic external force whose frequency can be changed. For which driving frequency is the amplitude of the response largest?",
    "A frequency close to the system's natural frequency",
    ["The highest frequency the driver can supply", "A frequency of zero, where the force is constant", "Any frequency, because the energy supplied is fixed"],
    "Driving near the natural frequency transfers energy efficiently each cycle, which is resonance. Other frequencies work against the motion part of the time."),
  w("osc-design-g", O, "Students use a pendulum to determine g. They measure the period T for several lengths L. Which graph produces a line whose slope can be used to find g?",
    "T² versus L, with g equal to 4π² divided by the slope",
    ["T versus L, with g equal to the slope of the best-fit line", "T versus L², with g equal to the slope", "L versus T, with g equal to 4π² times the slope"],
    "From T² = (4π²/g)L the slope of T² versus L is 4π²/g, so g = 4π²/slope. The plot of L versus T would give a curve, and T versus L is not linear."),

  // set F
  w("osc-set-linear", O, "Which graph of the data would be a straight line through the origin?",
    "T² versus L",
    ["T versus L", "T versus L²", "L versus T"],
    "Since T = 2π√(L/g), T² = (4π²/g)L is linear in L and passes through the origin. The T-versus-L graph is a curve bending toward the L-axis.", pPend),
  w("osc-set-g", O, "The best-fit line of T² versus L has a slope of 4.1 s²/m. What value of g does this give?",
    "About 9.6 m/s²",
    ["About 0.10 m/s²", "About 16 m/s²", "About 4.1 m/s²"],
    "The slope equals 4π²/g, so g = 4π²/4.1 = 39.5/4.1 ≈ 9.6 m/s². The slope is not itself g, and inverting incorrectly gives about 0.10.", pPend),
  w("osc-set-error", O, "Suppose each recorded length was measured only to the point where the string attaches to the bob, not to the bob's center, so every recorded L is 3 cm too short. How would the graph of T² versus recorded L differ from the graph with correct lengths?",
    "It would still have the correct slope but a positive T²-intercept.",
    ["It would have a smaller slope and pass through the origin.", "It would have the correct slope but a negative T²-intercept on the vertical axis.", "It would have a larger slope and pass through the origin."],
    "The true length is L + 0.03, so T² = (4π²/g)(L + 0.03): the slope is unchanged and the line crosses the vertical axis above the origin. The value of g found from the slope is therefore still reliable.", pPend),

  // ---- fluids ----
  w("fluid-same-depth", FL, "Three open containers of different shapes are filled with water to the same height. How do the pressures at the bottoms compare?",
    "They are equal, because pressure depends on depth and not on the container's shape.",
    ["The widest container has the greatest pressure, because it holds the most water.", "The narrowest container has the greatest pressure, because the water is concentrated.", "They are equal, because the total weights of water are equal."],
    "Pressure at depth h is P₀ + ρgh and is independent of the vessel's width. The total weight of water can differ among the containers even though the pressures are the same."),
  w("fluid-buoyant-equal", FL, "A steel block and an aluminum block of the same volume are fully submerged in water. Which statement about the buoyant forces is correct?",
    "They are equal, because each block displaces the same volume of water.",
    ["The steel block feels the larger buoyant force, because it is denser.", "The aluminum block feels the larger buoyant force, because it has the lower density.", "They are equal, because the blocks have the same weight."],
    "The buoyant force equals the weight of displaced fluid, ρ_fluid·V·g, which depends on the volume, not on the material. The two blocks have different weights."),
  w("fluid-bernoulli", FL, "Water flows steadily in a horizontal pipe that narrows. Compared with the wide section, in the narrow section the water has",
    "a greater speed and a lower pressure.",
    ["a greater speed and a greater pressure.", "a lower speed and a greater pressure.", "the same speed and a lower pressure."],
    "Continuity makes the speed larger in the narrow section, and Bernoulli's principle then requires the pressure to be lower at the same height. Higher speed with higher pressure would violate energy conservation."),
  w("fluid-ship", FL, "A steel ship floats in water. Which statement is correct?",
    "The weight of the water the ship displaces equals the ship's weight.",
    ["The weight of the water the ship displaces is greater than the ship's weight, because it floats.", "The ship floats because steel is less dense than water.", "The buoyant force on the ship is less than its weight, because the ship is partly above the surface."],
    "Floating at rest means the buoyant force, which equals the weight of displaced water, balances the ship's weight. The ship's average density is lowered by its hollow shape, though steel itself is denser."),
  w("fluid-hydraulic", FL, "In a hydraulic lift the small piston has area A and the large piston has area 10A. A force F is applied to the small piston. Which statement is correct?",
    "The large piston can exert a force of 10F, but it moves only one tenth as far as the small piston.",
    ["The large piston can exert a force of 10F and it moves the same distance as the small piston during the lift.", "The large piston can exert a force of F/10 and it moves ten times as far.", "The large piston can exert a force of 10F, and it does ten times as much work."],
    "The pressure transmitted through the fluid is equal, so the force scales with area, but the volume moved is the same so the distance scales inversely. The work is not multiplied."),
  w("fluid-salt", FL, "A cube floats in fresh water. If salt is dissolved in the water, the fraction of the cube's volume that is submerged will",
    "decrease, because the fluid's density increases.",
    ["increase, because the fluid's density increases.", "stay the same, because the cube's weight is unchanged.", "decrease, because the buoyant force decreases."],
    "The buoyant force must still equal the cube's weight, so a denser fluid needs less displaced volume. The buoyant force itself stays equal to the weight."),
  w("fluid-scale-lower", FL, "A block hangs from a spring scale and is slowly lowered into water until it is fully submerged and then lowered further. How does the scale reading change?",
    "It decreases as the block enters and then stays constant once the block is fully submerged.",
    ["It decreases steadily the whole time as the block goes deeper.", "It stays constant, because the weight does not change.", "It increases once the block is fully submerged, because of pressure."],
    "The buoyant force grows with the submerged volume until the block is completely under, and after that it is constant, so the scale reads weight minus a constant. The weight itself does not change."),
  w("fluid-ice", FL, "A cube of ice floats in a glass of water filled exactly to the brim. As the ice melts completely, the water level",
    "stays the same, so no water spills.",
    ["rises, so water spills over the edge.", "falls, because ice is less dense than water.", "rises slightly at first, then falls."],
    "The floating ice displaces water equal to its own weight, and the melted ice has the same weight, so its volume as water exactly fills the displaced volume. The level does not change."),
  w("fluid-continuity-area", FL, "Water flows through a pipe whose cross-sectional area decreases to one quarter of its original value. By what factor does the speed of the water change, assuming steady incompressible flow?",
    "It increases by a factor of 4.",
    ["It increases by a factor of 2.", "It increases by a factor of 16.", "It decreases by a factor of 4."],
    "The continuity equation A₁v₁ = A₂v₂ shows the speed is inversely proportional to the area, so a quarter of the area means four times the speed. A factor of 2 would apply to the radius."),
  w("fluid-pressure-gauge", FL, "A graph of gauge pressure versus depth in a liquid is a straight line through the origin. What does the slope of the line equal?",
    "The product of the liquid's density and g",
    ["The atmospheric pressure at the surface", "The liquid's density divided by g", "The weight of the liquid in the container"],
    "Gauge pressure is ρgh, so its slope with respect to depth is ρg. Atmospheric pressure would appear as the intercept of an absolute-pressure graph."),

  // set G
  w("fluid-set-density", FL, "Which value is the best estimate of the density of the liquid?",
    "Approximately 1000 kg/m³",
    ["Approximately 10 kg/m³", "Approximately 100 kg/m³", "Approximately 10 000 kg/m³"],
    "The pressure rises by about 10 kPa per meter, so ρ = ΔP/(gΔh) ≈ 10 000/9.8 ≈ 1000 kg/m³, consistent with water. Forgetting to convert kilopascals would be off by a factor of 1000.", pDepth),
  w("fluid-set-intercept", FL, "What does the pressure reading at a depth of zero represent?",
    "The atmospheric pressure acting on the surface of the liquid",
    ["The weight of the liquid above the sensor", "The pressure due to the sensor's own weight", "A gauge pressure of 101 kPa caused by the walls of the tank itself"],
    "At the surface there is no liquid above the sensor, so the absolute pressure is that of the air above the open tank, about 101 kPa. Gauge pressure, which leaves out the atmosphere, would be zero at that depth.", pDepth),
  w("fluid-set-predict", FL, "Based on the trend in the table, what would the sensor read at a depth of 10 m?",
    "About 200 kPa",
    ["About 110 kPa", "About 1000 kPa", "About 300 kPa"],
    "The pressure increases by about 10 kPa for each meter, so at 10 m it is about 101 + 100 = 201 kPa, roughly two atmospheres. Forgetting the surface pressure would give only about 100 kPa.", pDepth),
];

export const PHYSICS_1_MCQ: Partial<ApBank> = {
  mcq: WRITTEN,
  mcqTemplates: TEMPLATES,
};

export type { ApRandom };
