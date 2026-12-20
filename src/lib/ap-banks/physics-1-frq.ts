import type { ApBank, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Physics 1 Section II: four free-response questions per test in the four 2025 redesign types
 * (Mathematical Routines, Translation Between Representations, Experimental Design and Analysis,
 * Qualitative/Quantitative Translation), each worth 7 to 12 points. Every template changes its
 * numbers per seed; guides and samples use the computed values (g = 9.8 m/s²).
 */

const G = 9.8;
const sg = (x: number, s = 3) => String(Number(x.toPrecision(s))).replace("-", "−");
const agree = (a: number, b: number) => {
  if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) throw new Error("methods disagree");
};
const ang = (x: number) => (x * Math.PI) / 180;

const MR = "Mathematical Routines";
const TBR = "Translation Between Representations";
const EDA = "Experimental Design and Analysis";
const QQT = "Qualitative/Quantitative Translation";

type Made = ReturnType<ApFrqTemplate["make"]>;
const T = (id: string, skill: string, make: (r: ApRandom) => Made): ApFrqTemplate => ({ id, skill, make });
const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide,
  sample,
});

// ---------- Mathematical Routines ----------

const mrHanging = T("mr-hanging-friction", MR, (r) => {
  const m1 = r.int(2, 6);
  const m2 = r.int(2, 8);
  const mu = r.pick([0.1, 0.2, 0.25, 0.3]);
  if (m2 <= mu * m1) throw new Error("no motion");
  const a = ((m2 - mu * m1) * G) / (m1 + m2);
  const Tn = m2 * (G - a);
  agree(Tn, m1 * (a + mu * G));
  const d = r.int(1, 3);
  const v = Math.sqrt(2 * a * d);
  const T0 = (m1 * m2 * G) / (m1 + m2);
  return {
    title: "Block on a table pulled by a hanging mass",
    skill: MR,
    intro: `A ${m1} kg block rests on a horizontal table. A light string attached to it passes over a light, frictionless pulley at the table's edge and supports a ${m2} kg hanging block. The coefficient of kinetic friction between the ${m1} kg block and the table is ${mu}. The blocks are released from rest.`,
    parts: [
      part("(a)", "Derive an expression for the acceleration a of the blocks in terms of m₁, m₂, μ and g. Begin by writing Newton's second law for each block.", [
        "1 point: writes a correct equation for each block, m₂g − T = m₂a for the hanging block and T − μm₁g = m₁a for the block on the table, with friction μm₁g opposing the motion",
        "1 point: adds the two equations to eliminate T and solves, a = (m₂ − μm₁)g/(m₁ + m₂)",
      ], `Hanging block: m₂g − T = m₂a. Table block: T − μm₁g = m₁a, since the normal force equals m₁g. Adding eliminates T: m₂g − μm₁g = (m₁ + m₂)a, so a = (m₂ − μm₁)g/(m₁ + m₂).`),
      part("(b)", "Calculate the magnitude of the acceleration of the blocks.", [
        `1 point: substitutes the given values, a = (${m2} − ${mu}·${m1})(9.8)/(${m1} + ${m2})`,
        `1 point: obtains a ≈ ${sg(a)} m/s²`,
      ], `a = (${m2} − ${sg(mu * m1)})(9.8)/${m1 + m2} = ${sg(a)} m/s².`),
      part("(c)", "Calculate the tension in the string while the blocks are moving.", [
        `1 point: uses an equation from part (a), such as T = m₂(g − a) or T = m₁(a + μg)`,
        `1 point: obtains T ≈ ${sg(Tn)} N`,
      ], `T = m₂(g − a) = ${m2}(9.8 − ${sg(a)}) = ${sg(Tn)} N. The other block gives the same value: ${m1}(${sg(a)} + ${sg(mu * G)}) = ${sg(Tn)} N.`),
      part("(d)", `Calculate the speed of the blocks after the hanging block has fallen ${d} m from rest.`, [
        "1 point: uses a kinematic relation or the work-energy theorem, v² = 2ad",
        `1 point: obtains v ≈ ${sg(v)} m/s`,
      ], `v² = 2ad = 2(${sg(a)})(${d}) = ${sg(2 * a * d)} m²/s², so v = ${sg(v)} m/s.`),
      part("(e)", `The table's surface is replaced by one with a larger coefficient of friction. Without calculating a new value, state whether the tension in the string increases, decreases or stays the same, and justify your answer using an expression for T. For reference, T would be ${sg(T0)} N with no friction.`, [
        "1 point: states that the tension increases",
        "1 point: justifies with T = m₁m₂g(1 + μ)/(m₁ + m₂), or with the argument that a smaller acceleration of the hanging block means the string supports more of its weight",
      ], `The tension increases. Combining the equations gives T = m₁m₂g(1 + μ)/(m₁ + m₂), which grows with μ. Equivalently, friction reduces the acceleration, so the string supports more of the hanging weight; with no friction T would be ${sg(T0)} N and here it is ${sg(Tn)} N.`),
    ],
  };
});

const mrProjectile = T("mr-projectile-angle", MR, (r) => {
  const v0 = r.int(10, 40);
  const theta = r.pick([37, 53]);
  const c = theta === 37 ? 0.8 : 0.6;
  const s = theta === 37 ? 0.6 : 0.8;
  const vx = v0 * c;
  const vy = v0 * s;
  const tUp = vy / G;
  const Tf = 2 * tUp;
  const H = (vy * vy) / (2 * G);
  const Rng = vx * Tf;
  const vHalf = Math.sqrt(v0 * v0 - G * H);
  agree(vHalf * vHalf, vx * vx + (vy * vy) / 2);
  const Rcomp = v0 * s * (2 * v0 * c) / G;
  agree(Rcomp, Rng);
  const Hc = (v0 * c) ** 2 / (2 * G);
  const other = 90 - theta;
  return {
    title: "Projectile launched at an angle",
    skill: MR,
    intro: `A ball is launched from level ground with a speed of ${v0} m/s at ${theta}° above the horizontal (sin ${theta}° = ${s}, cos ${theta}° = ${c}). Air resistance is negligible.`,
    parts: [
      part("(a)", "Determine the horizontal and vertical components of the ball's initial velocity.", [
        `1 point: vₓ = v₀ cos ${theta}° = ${sg(vx)} m/s`,
        `1 point: v_y = v₀ sin ${theta}° = ${sg(vy)} m/s`,
      ], `vₓ = ${v0}(${c}) = ${sg(vx)} m/s and v_y = ${v0}(${s}) = ${sg(vy)} m/s.`),
      part("(b)", "Calculate the maximum height reached above the launch point.", [
        "1 point: uses v_y² = 2gH, or the time to the top together with kinematics, with the vertical velocity zero at the top",
        `1 point: H ≈ ${sg(H)} m`,
      ], `At the top the vertical velocity is zero, so H = v_y²/(2g) = (${sg(vy)})²/(2·9.8) = ${sg(H)} m.`),
      part("(c)", "Calculate the horizontal distance traveled before the ball returns to the ground.", [
        `1 point: finds the time of flight, T = 2v_y/g = ${sg(Tf)} s`,
        `1 point: R = vₓT ≈ ${sg(Rng)} m`,
      ], `The ball rises for v_y/g = ${sg(tUp)} s and falls for the same time, so T = ${sg(Tf)} s. R = vₓT = ${sg(vx)}(${sg(Tf)}) = ${sg(Rng)} m.`),
      part("(d)", "Calculate the speed of the ball when it is at half the maximum height, using conservation of energy.", [
        "1 point: writes ½mv₀² = ½mv² + mg(H/2), or an equivalent energy equation",
        `1 point: v ≈ ${sg(vHalf)} m/s`,
      ], `½v₀² = ½v² + g(H/2) gives v² = v₀² − gH = ${v0 * v0} − 9.8(${sg(H)}) = ${sg(vHalf * vHalf)} m²/s², so v = ${sg(vHalf)} m/s.`),
      part("(e)", `A second ball is launched with the same speed at ${other}° above the horizontal. State whether its range is greater than, less than or equal to the range in part (c), and support your answer with a calculation or an expression.`, [
        "1 point: states that the range is equal",
        `1 point: supports with R = 2v₀² sin θ cos θ/g, which is unchanged when sine and cosine are exchanged, or computes R ≈ ${sg(Rcomp)} m`,
      ], `The range is equal. R = 2v₀² sin θ cos θ/g is symmetric in sine and cosine, and at ${other}° it gives 2(${v0})²(${s})(${c})/9.8 = ${sg(Rcomp)} m. The second ball reaches a different height, ${sg(Hc)} m instead of ${sg(H)} m.`),
    ],
  };
});

const mrRampCollision = T("mr-ramp-collision", MR, (r) => {
  const h = r.pick([0.5, 0.8, 1.0, 1.25, 1.5, 2.0, 2.5]);
  const m1 = r.int(1, 4);
  const m2 = r.int(1, 4);
  const mu = r.pick([0.2, 0.25, 0.4, 0.5]);
  const v1 = Math.sqrt(2 * G * h);
  const vp = (m1 * v1) / (m1 + m2);
  const d = (vp * vp) / (2 * mu * G);
  const frac = m2 / (m1 + m2);
  agree(0.5 * (m1 + m2) * vp * vp, mu * (m1 + m2) * G * d);
  return {
    title: "Block sliding down a ramp into a second block",
    skill: MR,
    intro: `A ${m1} kg block is released from rest at a height of ${h} m on a frictionless curved ramp. At the bottom it slides onto a horizontal floor and collides with a ${m2} kg block at rest. The blocks stick together. The floor beyond the ramp is rough, with a coefficient of kinetic friction of ${mu}.`,
    parts: [
      part("(a)", `Calculate the speed of the ${m1} kg block just before it hits the ${m2} kg block.`, [
        "1 point: applies conservation of energy, m₁gh = ½m₁v₁²",
        `1 point: v₁ ≈ ${sg(v1)} m/s`,
      ], `m₁gh = ½m₁v₁² gives v₁ = √(2gh) = √(2·9.8·${h}) = ${sg(v1)} m/s.`),
      part("(b)", "Calculate the speed of the two blocks immediately after the collision.", [
        "1 point: applies conservation of momentum, m₁v₁ = (m₁ + m₂)v′",
        `1 point: v′ ≈ ${sg(vp)} m/s`,
      ], `${m1}(${sg(v1)}) = (${m1 + m2})v′, so v′ = ${sg(vp)} m/s.`),
      part("(c)", "Calculate the distance the combined blocks slide on the rough floor before stopping.", [
        "1 point: sets the work done by friction equal to the kinetic energy, μ(m₁ + m₂)gd = ½(m₁ + m₂)v′², or uses Newton's second law with kinematics",
        `1 point: d ≈ ${sg(d)} m`,
      ], `The mass cancels: d = v′²/(2μg) = (${sg(vp)})²/(2·${mu}·9.8) = ${sg(d)} m.`),
      part("(d)", "Determine the fraction of the kinetic energy just before the collision that is transformed into other forms in the collision.", [
        "1 point: compares kinetic energy before, ½m₁v₁², with after, ½(m₁ + m₂)v′²",
        `1 point: fraction = m₂/(m₁ + m₂) = ${sg(frac)}`,
      ], `The kinetic energy after is ½(${m1 + m2})(${sg(vp)})² and before is ½(${m1})(${sg(v1)})². The ratio after/before is m₁/(m₁ + m₂) = ${sg(1 - frac)}, so the fraction transformed is ${sg(frac)}.`),
      part("(e)", "Explain why the momentum of the two-block system is conserved during the collision but is not conserved while the blocks slide to rest.", [
        "1 point: states that the collision is very short and the external force of friction is negligible compared with the large internal forces, whereas while sliding friction is an unbalanced external force that changes the system's momentum",
      ], "During the very brief collision the internal forces between the blocks are much larger than the friction from the floor, so the net external impulse is negligible and momentum is conserved. While the blocks slide, friction is an external force that acts for a long time and removes all of the system's momentum."),
    ],
  };
});

const mrPulleyDisk = T("mr-pulley-disk", MR, (r) => {
  const M = r.int(2, 8);
  const R = r.pick([0.1, 0.15, 0.2, 0.25]);
  const m = r.int(1, 5);
  const a = (m * G) / (m + M / 2);
  const Tn = 0.5 * M * a;
  agree(Tn, m * (G - a));
  const d = r.pick([0.5, 1, 1.5, 2]);
  const v = Math.sqrt(2 * a * d);
  const w = v / R;
  const aH = (m * G) / (m + M);
  const TH = M * aH;
  return {
    title: "Mass hanging from a pulley disk",
    skill: MR,
    intro: `A uniform solid disk of mass ${M} kg and radius ${R} m can rotate without friction about a fixed horizontal axle through its center (I = ½MR²). A light string wrapped around the rim supports a ${m} kg block. The block is released from rest and the string does not slip on the disk.`,
    parts: [
      part("(a)", "Derive an expression for the acceleration a of the block in terms of m, M and g.", [
        "1 point: writes mg − T = ma for the block and TR = Iα = ½MR²(a/R) for the disk, so T = ½Ma",
        "1 point: substitutes and solves, a = mg/(m + M/2)",
      ], `Block: mg − T = ma. Disk: TR = Iα with I = ½MR² and α = a/R, which gives T = ½Ma. Then mg − ½Ma = ma, so a = mg/(m + M/2).`),
      part("(b)", "Calculate the acceleration of the block.", [
        `1 point: substitutes, a = (${m})(9.8)/(${m} + ${sg(M / 2)})`,
        `1 point: a ≈ ${sg(a)} m/s²`,
      ], `Substituting into the result from part (a), a = ${sg(m * G)}/${sg(m + M / 2)} = ${sg(a)} m/s².`),
      part("(c)", "Calculate the tension in the string.", [
        "1 point: uses T = ½Ma or T = m(g − a)",
        `1 point: T ≈ ${sg(Tn)} N`,
      ], `T = ½Ma = ½(${M})(${sg(a)}) = ${sg(Tn)} N, which matches m(g − a) = ${sg(m * (G - a))} N.`),
      part("(d)", `Calculate the angular speed of the disk when the block has descended ${d} m.`, [
        `1 point: finds the block's speed, v = √(2ad) ≈ ${sg(v)} m/s`,
        `1 point: converts with ω = v/R ≈ ${sg(w)} rad/s`,
      ], `v = √(2·${sg(a)}·${d}) = ${sg(v)} m/s, and the string does not slip, so ω = v/R = ${sg(v)}/${R} = ${sg(w)} rad/s.`),
      part("(e)", `The disk is replaced by a hoop of the same mass and radius (I = MR²). State whether the block's acceleration is greater than, less than or equal to the value in part (b), and justify your answer.`, [
        "1 point: states that the acceleration is less",
        `1 point: justifies with a = mg/(m + M) for the hoop, a larger inertia in the denominator, giving a ≈ ${sg(aH)} m/s²`,
      ], `The acceleration is less. The hoop's larger rotational inertia gives a = mg/(m + M) = ${sg(aH)} m/s², compared with ${sg(a)} m/s² for the disk, because more of the energy must go into rotation. The tension increases to ${sg(TH)} N.`),
    ],
  };
});

// ---------- Translation Between Representations ----------

const tbrVelocityTable = T("tbr-velocity-table", TBR, (r) => {
  const A = r.int(4, 10);
  const B = r.int(2, 6);
  const m = r.int(1, 4);
  const vs = [0, A, A, A, A - B, A - 2 * B];
  const ts = [0, 2, 4, 6, 8, 10];
  const disp = 9 * A - 4 * B;
  const stim: TrackPassage = {
    id: `phy1f-vt-${A}-${B}`,
    title: "Velocity of a cart",
    intro: `A ${m} kg cart moves along a straight horizontal track. A motion sensor records its velocity at 2 s intervals; between readings the acceleration is constant.`,
    table: {
      caption: "Velocity versus time",
      headers: ["Time (s)", "Velocity (m/s)"],
      rows: ts.map((t, i) => [String(t), String(vs[i]).replace("-", "−")]),
    },
  };
  const a1 = A / 2;
  const a3 = -B / 2;
  const F3 = m * a3;
  return {
    title: "Cart velocity data",
    skill: TBR,
    stimulus: stim,
    parts: [
      part("(a)", "Determine the acceleration of the cart during each of the intervals 0–2 s, 2–6 s and 6–10 s.", [
        `1 point: ${sg(a1)} m/s² for 0–2 s and 0 for 2–6 s`,
        `1 point: ${sg(a3)} m/s² for 6–10 s, with the correct sign`,
      ], `From the slope of the velocity data: 0–2 s, (${A} − 0)/2 = ${sg(a1)} m/s²; 2–6 s, the velocity is constant so a = 0; 6–10 s, (${A - 2 * B} − ${A})/4 = ${sg(a3)} m/s².`),
      part("(b)", "Calculate the displacement of the cart from t = 0 to t = 10 s.", [
        "1 point: uses the area under the velocity-time graph, treating each interval with its average velocity",
        `1 point: displacement = ${sg(disp)} m`,
      ], `The areas are ${A} m (0–2 s), ${4 * A} m (2–6 s), ${sg(2 * A - B)} m (6–8 s) and ${sg(2 * A - 3 * B)} m (8–10 s), which add to ${sg(disp)} m.`),
      part("(c)", "Sketch or describe the graph of net force on the cart versus time from 0 to 10 s, giving the value of the force in each of the intervals 0–2 s, 2–6 s and 6–10 s.", [
        `1 point: a constant ${sg(m * a1)} N from 0 to 2 s and zero from 2 to 6 s`,
        `1 point: a constant ${sg(F3)} N from 6 to 10 s, drawn or described as horizontal segments with sudden changes in value`,
      ], `The net force is F = ma: ${sg(m * a1)} N for 0–2 s, 0 N for 2–6 s, and ${sg(F3)} N for 6–10 s. The graph is three horizontal segments with steps at 2 s and 6 s.`),
      part("(d)", `At what time does the cart's speed equal ${sg(A / 2)} m/s while it is slowing down? Explain how you found it from the data.`, [
        `1 point: uses the constant acceleration ${sg(a3)} m/s² after 6 s, v = ${A} + (${sg(a3)})(t − 6)`,
        `1 point: obtains t = ${sg(6 + (A - A / 2) / (B / 2))} s`,
      ], `After 6 s the velocity falls at ${sg(B / 2)} m/s², so ${sg(A / 2)} = ${A} − ${sg(B / 2)}(t − 6), giving t − 6 = ${sg((A / 2) / (B / 2))} s and t = ${sg(6 + (A / 2) / (B / 2))} s.`),
    ],
  };
});

const tbrForceTable = T("tbr-force-position-table", TBR, (r) => {
  const m = r.int(1, 5);
  const Fs = [r.int(2, 8), r.int(6, 14), r.int(4, 12), r.int(0, 10), r.int(0, 8)];
  const xs = [0, 1, 2, 3, 4];
  const seg = (i: number) => (Fs[i]! + Fs[i + 1]!) / 2;
  const W2 = seg(0) + seg(1);
  const W4 = W2 + seg(2) + seg(3);
  const v4 = Math.sqrt((2 * W4) / m);
  const K2 = W2;
  const stim: TrackPassage = {
    id: `phy1f-fx-${Fs.join("-")}-${m}`,
    title: "Force on a block",
    intro: `A ${m} kg block starts from rest on a frictionless horizontal surface. A horizontal force, which changes linearly between the listed positions, pushes it along the x-axis.`,
    table: {
      caption: "Force versus position",
      headers: ["Position x (m)", "Force (N)"],
      rows: xs.map((x, i) => [String(x), String(Fs[i])]),
    },
  };
  return {
    title: "Work from force-position data",
    skill: TBR,
    stimulus: stim,
    parts: [
      part("(a)", "Determine the work done by the force as the block moves from x = 0 to x = 2 m.", [
        "1 point: identifies the work as the area under the force-position graph, using the average force over each 1 m interval",
        `1 point: W = ${sg(W2)} J`,
      ], `The first interval averages (${Fs[0]} + ${Fs[1]})/2 = ${sg(seg(0))} N over 1 m and the second averages ${sg(seg(1))} N, so W = ${sg(W2)} J.`),
      part("(b)", "Determine the total work done by the force from x = 0 to x = 4 m.", [
        "1 point: adds the areas of all four intervals",
        `1 point: W = ${sg(W4)} J`,
      ], `The four interval areas are ${[0, 1, 2, 3].map((i) => sg(seg(i))).join(" J, ")} J, which total ${sg(W4)} J.`),
      part("(c)", "Calculate the speed of the block at x = 4 m.", [
        "1 point: applies the work-energy theorem, W = ½mv²",
        `1 point: v ≈ ${sg(v4)} m/s`,
      ], `Starting from rest, ${sg(W4)} = ½(${m})v², so v = √(2·${sg(W4)}/${m}) = ${sg(v4)} m/s.`),
      part("(d)", "Describe the graph of the block's kinetic energy versus position from x = 0 to x = 4 m. Include the kinetic energy at x = 2 m and say how the slope of the graph in the interval from x = 0 to x = 1 m is related to the data.", [
        `1 point: the kinetic energy at x = 2 m equals the work done, ${sg(K2)} J, and the graph starts at zero and never decreases while the force is positive`,
        `1 point: the slope equals the force, so it starts at ${Fs[0]} J/m at x = 0 and rises to ${Fs[1]} J/m at x = 1 m, giving a curve rather than a straight line`,
      ], `The graph starts at 0 J and reaches ${sg(K2)} J at x = 2 m, since K = W. Its slope is dK/dx = F, which begins at ${Fs[0]} J/m and reaches ${Fs[1]} J/m at x = 1 m, so the graph is a curve; it ends at ${sg(W4)} J at x = 4 m.`),
    ],
  };
});

const tbrOscTable = T("tbr-oscillation-table", TBR, (r) => {
  const m = r.pick([0.25, 0.5, 1, 2]);
  const k = r.pick([25, 50, 100, 200, 400]);
  const A = r.pick([0.05, 0.1, 0.15, 0.2]);
  const T0 = 2 * Math.PI * Math.sqrt(m / k);
  const t1 = Math.round((T0 / 4) * 1000) / 1000;
  const Tr = 4 * t1;
  const kr = (4 * Math.PI * Math.PI * m) / (Tr * Tr);
  const vmax = (2 * Math.PI * A) / Tr;
  const amax = (4 * Math.PI * Math.PI * A) / (Tr * Tr);
  const E = 0.5 * kr * A * A;
  const times = [0, 1, 2, 3, 4].map((i) => sg(i * t1, 4));
  const xs = [A, 0, -A, 0, A].map((x) => (x === 0 ? "0" : sg(x).replace(/^/, x < 0 ? "" : "+")));
  const stim: TrackPassage = {
    id: `phy1f-osc-${m}-${k}-${A}`,
    title: `${m} kg block on a spring`,
    intro: `A ${m} kg block on a horizontal frictionless surface is attached to a spring and set into oscillation. A position sensor records its displacement x from equilibrium at the times shown.`,
    table: {
      caption: "Displacement versus time",
      headers: ["Time (s)", "x (m)"],
      rows: times.map((t, i) => [t, xs[i]!]),
    },
  };
  return {
    title: "Oscillation data for a block on a spring",
    skill: TBR,
    stimulus: stim,
    parts: [
      part("(a)", "Use the table to determine the amplitude and the period of the oscillation.", [
        `1 point: amplitude ${sg(A)} m, the largest displacement`,
        `1 point: period ≈ ${sg(Tr)} s, the time for the displacement to return to its starting value`,
      ], `The largest displacement is ${sg(A)} m, so A = ${sg(A)} m. The displacement returns to its starting value at ${times[4]} s, so T ≈ ${sg(Tr)} s.`),
      part("(b)", "Calculate the spring constant of the spring.", [
        "1 point: uses T = 2π√(m/k) rearranged to k = 4π²m/T²",
        `1 point: k ≈ ${sg(kr)} N/m (accept values within 5% of this)`,
      ], `k = 4π²m/T² = 4π²(${m})/(${sg(Tr)})² = ${sg(kr)} N/m.`),
      part("(c)", "Calculate the maximum speed of the block and state at what position it occurs.", [
        `1 point: vₘₐₓ = 2πA/T ≈ ${sg(vmax)} m/s, or equivalently A√(k/m)`,
        "1 point: states that it occurs at the equilibrium position, x = 0",
      ], `v_max = 2πA/T = 2π(${sg(A)})/${sg(Tr)} = ${sg(vmax)} m/s. It occurs at x = 0, where all of the spring energy has become kinetic energy.`),
      part("(d)", `Describe the graph of the block's velocity versus time, giving its value at t = 0 and at t = ${times[1]} s, and calculate the total mechanical energy of the system.`, [
        "1 point: the velocity is zero at t = 0, where the block is at maximum displacement",
        `1 point: the velocity has magnitude ${sg(vmax)} m/s, in the negative direction, at t = ${times[1]} s as the block passes the equilibrium position, and the total energy is ½kA² ≈ ${sg(E)} J`,
      ], `The velocity graph is a negative sine curve: zero at t = 0 and −${sg(vmax)} m/s at t = ${times[1]} s as the block moves toward negative x through equilibrium. The total energy is ½kA² = ½(${sg(kr)})(${sg(A)})² = ${sg(E)} J, which equals ½mv_max²; the maximum acceleration of the block is ${sg(amax)} m/s².`),
    ],
  };
});

const tbrImpulseTable = T("tbr-impulse-table", TBR, (r) => {
  const m = r.int(2, 6);
  const v0 = r.int(0, 3);
  const Fs = [0, r.int(4, 12), r.int(8, 16), r.int(4, 12), 0];
  const J = Fs.slice(0, 4).reduce((s, x, i) => s + (x + Fs[i + 1]!) / 2, 0);
  const p0 = m * v0;
  const p1 = p0 + J;
  const v1 = p1 / m;
  const Favg = J / 4;
  const stim: TrackPassage = {
    id: `phy1f-ft-${Fs.join("-")}-${m}-${v0}`,
    title: "Force on a cart",
    intro: `A ${m} kg cart on a level, frictionless track is moving at ${v0} m/s in the positive direction${v0 === 0 ? " (it starts from rest)" : ""} when a net horizontal force begins to act. The force varies linearly between readings.`,
    table: {
      caption: "Net force versus time",
      headers: ["Time (s)", "Force (N)"],
      rows: [0, 1, 2, 3, 4].map((t, i) => [String(t), String(Fs[i])]),
    },
  };
  return {
    title: "Impulse from force-time data",
    skill: TBR,
    stimulus: stim,
    parts: [
      part("(a)", "Determine the impulse delivered to the cart from t = 0 to t = 4 s.", [
        "1 point: identifies the impulse as the area under the force-time graph",
        `1 point: J = ${sg(J)} N·s`,
      ], `The areas of the four intervals are ${[0, 1, 2, 3].map((i) => sg((Fs[i]! + Fs[i + 1]!) / 2)).join(", ")} N·s, so J = ${sg(J)} N·s.`),
      part("(b)", "Calculate the speed of the cart at t = 4 s.", [
        "1 point: applies the impulse-momentum theorem, J = Δp = m(v − v₀)",
        `1 point: v ≈ ${sg(v1)} m/s`,
      ], `${sg(J)} = ${m}(v − ${v0}), so v = ${v0} + ${sg(J / m)} = ${sg(v1)} m/s.`),
      part("(c)", "Calculate the average force on the cart over the 4 s interval and state whether the instantaneous force is ever greater than this value.", [
        `1 point: F_avg = J/Δt = ${sg(Favg)} N`,
        `1 point: states that the force is greater than the average between t = 1 s and t = 3 s, where it reaches ${Math.max(...Fs)} N`,
      ], `F_avg = ${sg(J)}/4 = ${sg(Favg)} N. The instantaneous force exceeds this around the middle of the interval, peaking at ${Math.max(...Fs)} N.`),
      part("(d)", "Sketch or describe the graph of the cart's momentum versus time from t = 0 to t = 4 s. Give the momentum at t = 0 and at t = 4 s and describe how the slope changes.", [
        `1 point: momentum starts at ${sg(p0)} kg·m/s and ends at ${sg(p1)} kg·m/s`,
        "1 point: the slope equals the force, so it starts at zero, steepens to a maximum at t = 2 s, and flattens to zero again, a smooth increasing curve",
      ], `The graph runs from ${sg(p0)} kg·m/s at t = 0 to ${sg(p1)} kg·m/s at t = 4 s. Its slope is the force: zero at t = 0, greatest near t = 2 s where F = ${Fs[2]} N, and zero again at t = 4 s, so the curve is S-shaped.`),
    ],
  };
});

// ---------- Experimental Design and Analysis ----------

const edaPendulum = T("eda-pendulum-gravity", EDA, (r) => {
  const gm = r.pick([9.5, 9.6, 9.7, 9.8, 9.9, 10.0]);
  const off = r.pick([1, 2, 3]); // cm, recorded lengths are too short
  const Ls = [0.2, 0.4, 0.6, 0.8, 1.0];
  const Ts = Ls.map((L) => Math.round(2 * Math.PI * Math.sqrt((L + off / 100) / gm) * 1000) / 1000);
  const T2 = Ts.map((t) => t * t);
  const slope = (T2[4]! - T2[0]!) / (Ls[4]! - Ls[0]!);
  const gcalc = (4 * Math.PI * Math.PI) / slope;
  const icpt = T2[0]! - slope * Ls[0]!;
  const dcalc = (icpt / slope) * 100;
  const stim: TrackPassage = {
    id: `phy1f-pend-${gm}-${off}`,
    title: "Pendulum data",
    intro: "Students measure the period of a simple pendulum, swung through a small angle, for five string lengths. Each length L was measured from the top of the string to the top of the bob. Each period is the average of many swings.",
    table: {
      caption: "Period versus recorded length",
      headers: ["Length L (m)", "Period T (s)"],
      rows: Ls.map((L, i) => [sg(L), Ts[i]!.toFixed(3)]),
    },
  };
  return {
    title: "Determining g with a pendulum",
    skill: EDA,
    stimulus: stim,
    parts: [
      part("(a)", "The students need a reliable measurement of each period. Describe two features of the procedure that improve accuracy, and justify why the angle should be small.", [
        "1 point: times many swings and divides by the number of swings, reducing the effect of reaction-time error",
        "1 point: justifies a small starting angle because the period formula T = 2π√(L/g) assumes sin θ ≈ θ, or because for large angles the period depends on amplitude",
      ], "They should time at least ten complete swings and divide by ten, which spreads the reaction-time uncertainty over many periods. They should release the bob from a small angle, below about 15°, because the simple expression T = 2π√(L/g) relies on sin θ ≈ θ; for large angles the period depends on the amplitude."),
      part("(b)", "Explain which quantities should be graphed to produce a straight line, and write what the slope of that line represents in terms of g.", [
        "1 point: graphs T² (vertical) against L (horizontal)",
        "1 point: slope = 4π²/g, from T² = (4π²/g)L",
      ], "Squaring T = 2π√(L/g) gives T² = (4π²/g)L, so a graph of T² versus L is a straight line. Its slope is 4π²/g."),
      part("(c)", "Using the first and last data points, calculate the slope of the T²-versus-L line and use it to determine a value for g.", [
        `1 point: slope = (${sg(T2[4]!, 4)} − ${sg(T2[0]!, 4)})/(${sg(Ls[4]!)} − ${sg(Ls[0]!)}) ≈ ${sg(slope)} s²/m`,
        `1 point: g = 4π²/slope ≈ ${sg(gcalc)} m/s²`,
      ], `T² is ${T2.map((x) => sg(x, 4)).join(", ")} s². The slope is (${sg(T2[4]!, 4)} − ${sg(T2[0]!, 4)})/0.80 = ${sg(slope)} s²/m, so g = 4π²/${sg(slope)} = ${sg(gcalc)} m/s².`),
      part("(d)", "The line of best fit does not pass through the origin. Determine its vertical intercept, and use it to find how far the recorded lengths are from the correct lengths. State whether the recorded lengths are too long or too short.", [
        `1 point: the T² intercept is positive, about ${sg(icpt)} s²`,
        `1 point: intercept/slope ≈ ${sg(dcalc)} cm, so each recorded length is too short by about that amount, since the true length is L plus this offset (the length should go to the center of the bob)`,
      ], `From the points, the intercept is ${sg(T2[0]!, 4)} − (${sg(slope)})(${sg(Ls[0]!)}) = ${sg(icpt)} s². Dividing by the slope gives ${sg(dcalc)} cm, so the true length is the recorded length plus about ${sg(dcalc)} cm; the recorded lengths are too short because they stop at the top of the bob instead of its center.`),
      part("(e)", "Does the offset in part (d) affect the value of g found from the slope? Explain.", [
        "1 point: no, because a constant offset shifts the line vertically without changing its slope, and g depends only on the slope",
      ], "No. A constant offset adds a fixed amount to every length, which moves the line up or down but leaves the slope 4π²/g unchanged, so g found from the slope is unaffected."),
    ],
  };
});

const edaSpring = T("eda-spring-constant", EDA, (r) => {
  const k = r.pick([20, 25, 40, 50, 80, 100]);
  const ms = [0.05, 0.1, 0.15, 0.2, 0.25];
  const xcm = ms.map((m) => Math.round(((m * G) / k) * 1000) / 10);
  const kc = (G * (ms[4]! - ms[0]!)) / ((xcm[4]! - xcm[0]!) / 100);
  const mNew = r.pick([0.3, 0.35, 0.4]);
  const xNew = (mNew * G) / kc;
  const Ek = 0.5 * kc * (xcm[4]! / 100) ** 2;
  const mB = r.pick([0.1, 0.2, 0.25]);
  const vB = Math.sqrt((2 * Ek) / mB);
  const stim: TrackPassage = {
    id: `phy1f-spring-${k}`,
    title: "Spring stretch data",
    intro: "A student hangs different masses from a vertical spring and measures how far the spring stretches from its unstretched length once the mass is at rest.",
    table: {
      caption: "Stretch versus hanging mass",
      headers: ["Mass (kg)", "Stretch (cm)"],
      rows: ms.map((m, i) => [sg(m), sg(xcm[i]!)]),
    },
  };
  return {
    title: "Finding a spring constant from data",
    skill: EDA,
    stimulus: stim,
    parts: [
      part("(a)", "State which two quantities should be plotted to obtain a straight line whose slope gives the spring constant, and justify your choice using Hooke's law.", [
        "1 point: plots the weight mg (force) against the stretch x",
        "1 point: justifies with F = kx at equilibrium, so the slope is k",
      ], "At equilibrium the spring force balances the weight, kx = mg, so a graph of mg against x is a straight line through the origin with slope k."),
      part("(b)", "Use the first and last data points to calculate the spring constant.", [
        `1 point: slope = Δ(mg)/Δx = (9.8)(${sg(ms[4]! - ms[0]!)})/(${sg((xcm[4]! - xcm[0]!) / 100)} m)`,
        `1 point: k ≈ ${sg(kc)} N/m`,
      ], `Δ(mg) = 9.8(${sg(ms[4]! - ms[0]!)}) = ${sg(G * (ms[4]! - ms[0]!))} N and Δx = ${sg((xcm[4]! - xcm[0]!) / 100)} m, so k = ${sg(kc)} N/m.`),
      part("(c)", `Predict the stretch when a ${mNew} kg mass is hung from the spring, and say whether you are confident that the prediction holds.`, [
        `1 point: x = mg/k ≈ ${sg(xNew * 100)} cm`,
        "1 point: notes that this extrapolates slightly beyond the measured range, so it holds only if Hooke's law is still obeyed (the spring is not over-stretched)",
      ], `x = mg/k = ${mNew}(9.8)/${sg(kc)} = ${sg(xNew * 100)} cm. This is slightly beyond the data, so it is reliable only if the spring remains in its linear range.`),
      part("(d)", `The spring is hung horizontally on a frictionless surface and a ${mB} kg block pulls it out to the largest stretch in the table, then is released from rest. Calculate the block's speed as it passes the unstretched position.`, [
        `1 point: energy conservation, ½kx² = ½mv², with x = ${sg(xcm[4]! / 100)} m`,
        `1 point: v ≈ ${sg(vB)} m/s`,
      ], `The stored energy is ½(${sg(kc)})(${sg(xcm[4]! / 100)})² = ${sg(Ek)} J, and ½(${mB})v² = ${sg(Ek)} gives v = ${sg(vB)} m/s.`),
      part("(e)", "Identify one source of uncertainty in the measurement of the stretch, and describe a change that would reduce it.", [
        "1 point: identifies a source such as reading the position against a ruler by eye or a spring that has not settled, and describes a correct improvement such as repeated trials, reading at eye level, or using a position sensor",
      ], "Reading the end of the spring against a ruler is uncertain by about half a millimeter and depends on viewing angle. Repeating each reading several times, viewing at eye level, or using a motion sensor would reduce the uncertainty."),
    ],
  };
});

const edaFrictionAngle = T("eda-friction-angle", EDA, (r) => {
  const mus = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]);
  const base = (Math.atan(mus) * 180) / Math.PI;
  const noise = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)].map((x) => x / 2);
  const trials = noise.map((n) => Math.round((base + n) * 2) / 2);
  const mean = trials.reduce((s, x) => s + x, 0) / 5;
  const spread = (Math.max(...trials) - Math.min(...trials)) / 2;
  const muC = Math.tan(ang(mean));
  const mB = r.pick([0.2, 0.5, 1]);
  const stim: TrackPassage = {
    id: `phy1f-incline-${trials.join("-")}`,
    title: "Critical angle of a wooden block",
    intro: "A wooden block rests on an adjustable board. The board is raised slowly until the block just begins to slide, and the angle of the board above the horizontal is measured. The procedure was repeated five times.",
    table: {
      caption: "Angle at which the block begins to slide",
      headers: ["Trial", "Angle (degrees)"],
      rows: trials.map((t, i) => [String(i + 1), sg(t, 4)]),
    },
  };
  return {
    title: "Static friction from a tilting board",
    skill: EDA,
    stimulus: stim,
    parts: [
      part("(a)", "Describe one procedural step that would reduce the uncertainty in the measured angle.", [
        "1 point: a valid step such as raising the board very slowly, tapping lightly to ensure the maximum static friction is reached each time, or measuring the angle with the height and length of the board using trigonometry",
      ], "Raise the board in very small steps, and measure the height of the raised end and the board's length so the angle comes from tan θ = height/horizontal length rather than from reading a protractor by eye."),
      part("(b)", "Calculate the average critical angle and an estimate of its uncertainty using half the range of the data.", [
        `1 point: average ≈ ${sg(mean, 4)}°`,
        `1 point: uncertainty ≈ ±${sg(spread, 3)}° (half the difference between largest and smallest values)`,
      ], `The mean of ${trials.join(", ")} is ${sg(mean, 4)}°. The range is ${sg(Math.max(...trials) - Math.min(...trials))}°, so the uncertainty is about ±${sg(spread)}°.`),
      part("(c)", "Derive an expression for the coefficient of static friction in terms of the critical angle θ. Begin with the force components along and perpendicular to the board.", [
        "1 point: along the board mg sin θ = μₛN at the point of slipping, and perpendicular to it N = mg cos θ",
        "1 point: combines to give μₛ = tan θ, independent of the mass",
      ], "At the point of slipping the block is in equilibrium. Along the board: mg sin θ = μₛN. Perpendicular to the board: N = mg cos θ. Dividing gives μₛ = tan θ, and the mass cancels."),
      part("(d)", "Calculate the coefficient of static friction, and give a range based on your uncertainty in part (b).", [
        `1 point: μₛ = tan(${sg(mean, 4)}°) ≈ ${sg(muC)}`,
        `1 point: range from tan(${sg(mean - spread, 4)}°) = ${sg(Math.tan(ang(mean - spread)))} to tan(${sg(mean + spread, 4)}°) = ${sg(Math.tan(ang(mean + spread)))}`,
      ], `μₛ = tan(${sg(mean, 4)}°) = ${sg(muC)}. Using the uncertainty of ±${sg(spread)}°, μₛ lies between ${sg(Math.tan(ang(mean - spread)))} and ${sg(Math.tan(ang(mean + spread)))}.`),
      part("(e)", `A ${mB} kg lead mass is placed on top of the block. Predict whether the critical angle increases, decreases or stays the same, and justify your prediction.`, [
        "1 point: predicts that the angle stays the same",
        "1 point: justifies with μₛ = tan θ, which does not depend on mass, since the added weight raises both the sliding component and the maximum friction in the same proportion",
      ], "The critical angle stays the same. Adding mass increases mg sin θ and the maximum friction μₛmg cos θ by the same factor, and μₛ = tan θ contains no mass."),
    ],
  };
});

const edaCollision = T("eda-collision-momentum", EDA, (r) => {
  const m1 = r.pick([0.25, 0.5, 0.75, 1.0]);
  const m2 = r.pick([0.25, 0.5, 0.75, 1.0]);
  const v1 = r.pick([0.4, 0.5, 0.6, 0.8]);
  const e = r.pick([0, 1]);
  const loss = r.pick([0.02, 0.03, 0.04]);
  const v1f0 = ((m1 - e * m2) * v1) / (m1 + m2);
  const v2f0 = ((1 + e) * m1 * v1) / (m1 + m2);
  const r2 = (x: number) => Math.round(x * 1000) / 1000;
  const v1f = r2(v1f0 * (1 - loss));
  const v2f = r2(v2f0 * (1 - loss));
  const pB = m1 * v1;
  const pA = m1 * v1f + m2 * v2f;
  const diff = ((pB - pA) / pB) * 100;
  const KB = 0.5 * m1 * v1 * v1;
  const KA = 0.5 * m1 * v1f * v1f + 0.5 * m2 * v2f * v2f;
  const KR = KA / KB;
  const stim: TrackPassage = {
    id: `phy1f-coll-${m1}-${m2}-${v1}-${e}-${loss}`,
    title: "Cart collision data",
    intro: `On a level, low-friction track, a ${m1} kg cart moving in the positive direction collides with a ${m2} kg cart that is initially at rest. Motion sensors measure the velocities just before and just after the collision${e === 0 ? ", and the carts stick together" : ", and the carts bounce apart"}.`,
    table: {
      caption: "Measured velocities",
      headers: ["", "Before (m/s)", "After (m/s)"],
      rows: [
        [`${m1} kg cart`, sg(v1), sg(v1f, 3)],
        [`${m2} kg cart`, "0", sg(v2f, 3)],
      ],
    },
  };
  return {
    title: "Testing momentum conservation",
    skill: EDA,
    stimulus: stim,
    parts: [
      part("(a)", "Calculate the total momentum of the two carts before and after the collision.", [
        `1 point: before: (${m1})(${sg(v1)}) = ${sg(pB)} kg·m/s`,
        `1 point: after: (${m1})(${sg(v1f, 3)}) + (${m2})(${sg(v2f, 3)}) = ${sg(pA)} kg·m/s`,
      ], `Before: ${m1}(${sg(v1)}) + ${m2}(0) = ${sg(pB)} kg·m/s. After: ${m1}(${sg(v1f, 3)}) + ${m2}(${sg(v2f, 3)}) = ${sg(pA)} kg·m/s.`),
      part("(b)", "Determine the percent difference between the total momentum after and before. A student claims the difference is large enough to show that momentum was not conserved; evaluate this claim, given that each velocity has an uncertainty of about 2%.", [
        `1 point: percent difference ≈ ${sg(diff)}%`,
        "1 point: compares with the uncertainty and concludes that a difference of this size is consistent with (or is not clearly beyond) the measurement uncertainty, so the data do not show that momentum was not conserved",
      ], `(${sg(pB)} − ${sg(pA)})/${sg(pB)} = ${sg(diff)}%. With velocity uncertainties of about 2%, a difference of ${sg(diff)}% is comparable to the measurement uncertainty, so the data are consistent with conservation of momentum rather than evidence against it.`),
      part("(c)", "Calculate the kinetic energy of the system before and after the collision, and classify the collision as elastic, inelastic or perfectly inelastic. Use the data to justify your answer.", [
        `1 point: kinetic energies of ${sg(KB)} J before and ${sg(KA)} J after`,
        e === 0
          ? `1 point: classifies as perfectly inelastic, since the carts move off together and only ${sg(KR * 100)}% of the kinetic energy remains`
          : `1 point: classifies as approximately elastic, since ${sg(KR * 100)}% of the kinetic energy remains`,
      ], `K before = ½(${m1})(${sg(v1)})² = ${sg(KB)} J; K after = ${sg(KA)} J, which is ${sg(KR * 100)}% of the original. ${e === 0 ? "The carts move together at a common velocity and most of the kinetic energy is lost, so the collision is perfectly inelastic." : "Nearly all of the kinetic energy remains and the carts separate, so the collision is approximately elastic."}`),
      part("(d)", "Identify a physical reason that the measured momentum after the collision might be slightly smaller than before, and describe how the experiment could be improved.", [
        "1 point: identifies friction or air drag on the carts (an external force), which removes some momentum, and describes a valid improvement such as leveling the track more carefully, using an air track, or measuring closer to the collision",
      ], "Small friction and air drag on the carts are external forces that remove a little momentum between the two measurements. Leveling the track, using an air track, and placing the sensors very close to the collision would reduce the effect."),
    ],
  };
});

// ---------- Qualitative/Quantitative Translation ----------

const qqtTwoBlocks = T("qqt-incline-two-masses", QQT, (r) => {
  const mu = r.pick([0.1, 0.2, 0.25, 0.3, 0.4]);
  const k = r.pick([2, 3, 4]);
  const m1 = r.int(1, 3);
  const m2 = m1 * k;
  const L = r.pick([2, 3, 4, 5, 6, 8]);
  const a = G * (0.6 - 0.8 * mu);
  const t = Math.sqrt((2 * L) / a);
  const v = Math.sqrt(2 * a * L);
  const Q1 = mu * m1 * G * 0.8 * L;
  const Q2 = mu * m2 * G * 0.8 * L;
  agree(0.5 * m1 * v * v + Q1, m1 * G * 0.6 * L);
  return {
    title: "Two blocks sliding down a rough incline",
    skill: QQT,
    intro: `A ${m1} kg block and a ${m2} kg block of the same material are released from rest at the same time at the top of a rough incline that is ${L} m long and makes a 37° angle with the horizontal (sin 37° = 0.60, cos 37° = 0.80). The coefficient of kinetic friction between the blocks and the incline is ${mu}.`,
    parts: [
      part("(a)", "Without calculating numbers, predict which block reaches the bottom first, or whether they arrive together. Justify your prediction with an equation.", [
        "1 point: predicts that they arrive together",
        "1 point: justifies with a = g(sin θ − μ cos θ), in which the mass cancels, so both have the same acceleration and the same time",
      ], "They arrive together. Newton's second law along the incline gives ma = mg sin θ − μmg cos θ, and the mass cancels, so both have the same acceleration and take the same time."),
      part("(b)", "Calculate the acceleration of the blocks and the time each takes to reach the bottom.", [
        `1 point: a = g(0.60 − ${mu}·0.80) ≈ ${sg(a)} m/s²`,
        `1 point: t = √(2L/a) ≈ ${sg(t)} s`,
      ], `a = 9.8(0.60 − ${sg(mu * 0.8)}) = ${sg(a)} m/s². From L = ½at², t = √(2·${L}/${sg(a)}) = ${sg(t)} s.`),
      part("(c)", "Calculate the speed of each block at the bottom of the incline.", [
        "1 point: uses v² = 2aL, or energy conservation with friction work",
        `1 point: v ≈ ${sg(v)} m/s for each block`,
      ], `v = √(2aL) = √(2·${sg(a)}·${L}) = ${sg(v)} m/s, the same for both blocks.`),
      part("(d)", "Compare the amounts of thermal energy produced by friction during the descent of the two blocks. Give both values and explain the difference in terms of the physics.", [
        `1 point: Q = μmg cos θ·L gives ${sg(Q1)} J for the ${m1} kg block and ${sg(Q2)} J for the ${m2} kg block`,
        `1 point: explains that the ${m2} kg block produces ${k} times as much because friction force is proportional to the normal force, hence to mass, over the same distance`,
      ], `Q = μ(mg cos θ)L: ${sg(Q1)} J for the ${m1} kg block and ${sg(Q2)} J for the ${m2} kg block. Both blocks slide the same distance, but the friction force is proportional to the normal force and so to the mass, so the heavier block produces ${k} times as much thermal energy even though the two have the same speed at the bottom.`),
    ],
  };
});

const qqtRolling = T("qqt-rolling-race", QQT, (r) => {
  const shapes = [
    { n: "solid sphere", k: 2 / 5, f: "2/5" },
    { n: "solid cylinder", k: 1 / 2, f: "1/2" },
    { n: "thin spherical shell", k: 2 / 3, f: "2/3" },
    { n: "hoop", k: 1, f: "1" },
  ];
  const order = r.shuffle([0, 1, 2, 3]);
  const A = shapes[Math.min(order[0]!, order[1]!)]!;
  const B = shapes[Math.max(order[0]!, order[1]!)]!;
  const h = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]);
  const vA = Math.sqrt((2 * G * h) / (1 + A.k));
  const vB = Math.sqrt((2 * G * h) / (1 + B.k));
  const fA = 1 / (1 + A.k);
  const fB = 1 / (1 + B.k);
  const vS = Math.sqrt(2 * G * h);
  return {
    title: "Rolling objects racing down a ramp",
    skill: QQT,
    intro: `A ${A.n} and a ${B.n}, each with the same mass and radius, are released from rest at the same time from the top of a ramp, ${h} m above the bottom. Both roll without slipping.`,
    parts: [
      part("(a)", "Predict which object reaches the bottom first, and justify your prediction in terms of how the energy is distributed.", [
        `1 point: predicts that the ${A.n} arrives first`,
        `1 point: justifies that the ${B.n} has the larger rotational inertia, so a larger share of its energy goes into rotation and less into translation, leaving a smaller speed at every height`,
      ], `The ${A.n} wins. Its rotational inertia factor, I/(MR²) = ${A.f}, is smaller than the ${B.f} of the ${B.n}, so less of the lost gravitational energy goes into rotation and more into translational motion.`),
      part("(b)", "Derive an expression for the speed at the bottom in terms of g, h and the ratio k = I/(MR²).", [
        "1 point: writes energy conservation, Mgh = ½Mv² + ½Iω², with ω = v/R",
        "1 point: solves to get v = √(2gh/(1 + k))",
      ], "Mgh = ½Mv² + ½(kMR²)(v/R)² = ½Mv²(1 + k). Solving gives v = √(2gh/(1 + k)), and the mass and radius cancel."),
      part("(c)", "Calculate the speed of each object at the bottom.", [
        `1 point: ${A.n}: v ≈ ${sg(vA)} m/s`,
        `1 point: ${B.n}: v ≈ ${sg(vB)} m/s`,
      ], `With k = ${A.f}: v = √(2·9.8·${h}/${sg(1 + A.k)}) = ${sg(vA)} m/s. With k = ${B.f}: v = √(2·9.8·${h}/${sg(1 + B.k)}) = ${sg(vB)} m/s.`),
      part("(d)", `For each object, calculate the fraction of its kinetic energy at the bottom that is translational, and compare the speeds with the speed ${sg(vS)} m/s of a block that slides down the same ramp without friction.`, [
        `1 point: translational fractions 1/(1 + k): ${sg(fA)} for the ${A.n} and ${sg(fB)} for the ${B.n}`,
        "1 point: states that both speeds are lower than the sliding speed because some energy goes into rotation, and that a smaller translational fraction means a lower speed",
      ], `The translational fraction is 1/(1 + k): ${sg(fA)} for the ${A.n} and ${sg(fB)} for the ${B.n}. A frictionless block would reach ${sg(vS)} m/s because all of the energy is translational; the rolling objects are slower, and the one with the smaller translational fraction is the slower.`),
    ],
  };
});

const qqtStool = T("qqt-stool-angular-momentum", QQT, (r) => {
  const I0 = r.pick([1.5, 2, 2.5, 3]);
  const m = r.pick([2, 3, 4, 5]);
  const r1 = r.pick([0.8, 1.0, 1.2]);
  const r2 = r.pick([0.2, 0.3, 0.4]);
  const w1 = r.int(1, 4);
  const I1 = I0 + 2 * m * r1 * r1;
  const I2 = I0 + 2 * m * r2 * r2;
  const w2 = (I1 * w1) / I2;
  const K1 = 0.5 * I1 * w1 * w1;
  const K2 = 0.5 * I2 * w2 * w2;
  agree(K2 - K1, 0.5 * I1 * w1 * w1 * (I1 / I2 - 1));
  return {
    title: "Spinning student on a stool",
    skill: QQT,
    intro: `A student sits on a stool that turns freely with negligible friction. The student alone has a rotational inertia of ${I0} kg·m² about the vertical axis. She holds a ${m} kg mass in each hand with her arms outstretched, so each mass is ${r1} m from the axis, and she is set rotating at ${w1} rad/s. She then pulls both masses in to ${r2} m from the axis.`,
    parts: [
      part("(a)", "Predict whether her angular speed increases, decreases or stays the same when she pulls the masses in. Justify your answer using a physical principle.", [
        "1 point: predicts that her angular speed increases",
        "1 point: justifies with conservation of angular momentum: no external torque acts about the axis, so L = Iω is constant, and the rotational inertia decreases",
      ], "Her angular speed increases. The stool turns freely, so there is no external torque about the axis and the angular momentum Iω is conserved; pulling the masses in lowers the rotational inertia, so ω must rise."),
      part("(b)", "Calculate the rotational inertia of the system, including both masses, before and after she pulls the masses in.", [
        `1 point: I₁ = ${I0} + 2(${m})(${r1})² = ${sg(I1)} kg·m²`,
        `1 point: I₂ = ${I0} + 2(${m})(${r2})² = ${sg(I2)} kg·m²`,
      ], `Each mass contributes mr²: before, ${I0} + 2(${m})(${r1})² = ${sg(I1)} kg·m²; after, ${I0} + 2(${m})(${r2})² = ${sg(I2)} kg·m².`),
      part("(c)", "Calculate her final angular speed.", [
        "1 point: applies I₁ω₁ = I₂ω₂",
        `1 point: ω₂ ≈ ${sg(w2)} rad/s`,
      ], `ω₂ = I₁ω₁/I₂ = (${sg(I1)})(${w1})/${sg(I2)} = ${sg(w2)} rad/s.`),
      part("(d)", "Calculate the change in the system's rotational kinetic energy, and explain where the additional energy comes from.", [
        `1 point: K₁ = ${sg(K1)} J and K₂ = ${sg(K2)} J, so the increase is ${sg(K2 - K1)} J`,
        "1 point: explains that the student does positive work with her muscles pulling the masses inward against the inertial tendency to move outward, so the energy is from her body (chemical energy), not from an external torque",
      ], `K₁ = ½(${sg(I1)})(${w1})² = ${sg(K1)} J and K₂ = ½(${sg(I2)})(${sg(w2)})² = ${sg(K2)} J, an increase of ${sg(K2 - K1)} J. The energy comes from the student's muscles: she does work pulling the masses inward, so mechanical energy is not conserved even though angular momentum is.`),
    ],
  };
});

const qqtFloating = T("qqt-floating-block", QQT, (r) => {
  const rb = r.pick([600, 700, 800, 900]);
  const Vcm = r.pick([200, 300, 400, 500]);
  const rf2 = r.pick([1030, 1100, 1200, 1300]);
  const V = Vcm * 1e-6;
  const mass = rb * V;
  const fw = rb / 1000;
  const f2 = rb / rf2;
  const Fpush = (1000 - rb) * V * G;
  return {
    title: "Wooden block floating in different liquids",
    skill: QQT,
    intro: `A uniform block of volume ${Vcm} cm³ and density ${rb} kg/m³ floats at rest in a tank of fresh water (density 1000 kg/m³). It is then moved to a second tank of salt solution with density ${rf2} kg/m³, where it also floats.`,
    parts: [
      part("(a)", "Predict whether the block floats higher or lower in the salt solution than in fresh water, and justify your answer using the buoyant force.", [
        "1 point: predicts that the block floats higher (less of it submerged)",
        "1 point: justifies that the buoyant force must equal the unchanged weight, and a denser liquid supplies that force with a smaller displaced volume",
      ], "It floats higher. The buoyant force must equal the block's weight in both liquids, and the weight is unchanged, so the denser salt solution needs to displace less volume."),
      part("(b)", "Calculate the fraction of the block's volume that is submerged in fresh water.", [
        "1 point: sets the buoyant force equal to the weight, ρ_w V_sub g = ρ_b V g",
        `1 point: fraction = ρ_b/ρ_w = ${sg(fw)}`,
      ], `ρ_w V_sub g = ρ_b V g gives V_sub/V = ρ_b/ρ_w = ${rb}/1000 = ${sg(fw)}.`),
      part("(c)", "Calculate the fraction of the block's volume that is submerged in the salt solution.", [
        `1 point: uses fraction = ρ_b/ρ_f with ρ_f = ${rf2} kg/m³`,
        `1 point: fraction = ${sg(f2)}`,
      ], `V_sub/V = ρ_b/ρ_f = ${rb}/${rf2} = ${sg(f2)}, less than the ${sg(fw)} in fresh water, which confirms the prediction.`),
      part("(d)", "Back in the fresh water, a downward force is applied to the top of the block to push it just below the surface and hold it there at rest. Calculate the magnitude of this force.", [
        "1 point: draws or describes the forces: buoyant force up, weight and the applied force down, F + mg = ρ_w V g",
        `1 point: F = (ρ_w − ρ_b)Vg ≈ ${sg(Fpush)} N`,
      ], `When fully submerged the buoyant force is ρ_wVg = ${sg(1000 * V * G)} N and the weight is mg = ${sg(mass * G)} N, so F = ${sg(Fpush)} N.`),
    ],
  };
});

export const PHYSICS_1_FRQ: Partial<ApBank> = {
  frq: [],
  frqTemplates: [
    mrHanging, mrProjectile, mrRampCollision, mrPulleyDisk,
    tbrVelocityTable, tbrForceTable, tbrOscTable, tbrImpulseTable,
    edaPendulum, edaSpring, edaFrictionAngle, edaCollision,
    qqtTwoBlocks, qqtRolling, qqtStool, qqtFloating,
  ],
};
