import type { ApBank, ApFrqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Calculus AB free response: six questions per test, nine points each (parts a to c or d).
 * Every template changes its numbers per seed; the guides and samples use the computed values.
 */

const n = (x: number) => String(Math.round(x * 1000) / 1000).replace("-", "−");
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const sup = (d: number) => (d === 2 ? "²" : d === 3 ? "³" : "");

/** Reduced fraction text: "7" or "−2/3". */
function fq(nu: number, de: number) {
  if (de < 0) [nu, de] = [-nu, -de];
  const g = gcd(nu, de) || 1;
  nu /= g;
  de /= g;
  return de === 1 ? n(nu) : `${n(nu)}/${de}`;
}
/** Exact decimal when it terminates within three places, otherwise a fraction with its decimal. */
function rs(nu: number, de: number) {
  if (de < 0) [nu, de] = [-nu, -de];
  const g = gcd(nu, de) || 1;
  nu /= g;
  de /= g;
  if (de === 1) return n(nu);
  if (1000 % de === 0) return n(nu / de);
  return `${n(nu)}/${de} ≈ ${n(nu / de)}`;
}
/** A multiple of π, e.g. "36π" or "7776π/15". */
function piMul(nu: number, de: number) {
  const g = gcd(nu, de) || 1;
  nu /= g;
  de /= g;
  if (de === 1) return `${n(nu)}π`;
  if (1000 % de === 0) return `${n(nu / de)}π`;
  return `${n(nu)}π/${de}`;
}
/** Polynomial text from coefficients, highest power first. */
function polyStr(cs: number[], v = "t") {
  const deg = cs.length - 1;
  let out = "";
  cs.forEach((c, i) => {
    const d = deg - i;
    if (c === 0) return;
    const a = Math.abs(c);
    const body = d === 0 ? n(a) : `${a === 1 ? "" : n(a)}${v}${d === 1 ? "" : sup(d)}`;
    out += out ? (c < 0 ? " − " : " + ") + body : (c < 0 ? "−" : "") + body;
  });
  return out || "0";
}
const integ = (f: (x: number) => number, a: number, b: number, steps = 2000) => {
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const chk = (a: number, b: number, where: string) => {
  if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) throw new Error(`${where}: ${a} vs ${b}`);
};
const table = (id: string, title: string, caption: string, headers: string[], rows: string[][], intro?: string): TrackPassage => ({
  id,
  title,
  ...(intro ? { intro } : {}),
  table: { caption, headers, rows },
});
const dir = (x: number) => (x > 0 ? "positive" : "negative");

// 1. Rate in and rate out with a table: trapezoid sum, Mean Value Theorem, accumulation.
const rateTable: ApFrqTemplate = {
  id: "cabf-rate-table",
  skill: "Accumulation and rates of change",
  make: (r) => {
    const [t0, t1, t2, t3] = r.pick([
      [0, 2, 5, 9],
      [0, 3, 5, 9],
      [0, 2, 6, 10],
      [0, 3, 6, 10],
      [0, 4, 7, 10],
    ]) as [number, number, number, number];
    const w = [t1 - t0, t2 - t1, t3 - t2];
    const k = r.pick([-6, -5, -4, -3, 3, 4, 5, 6]);
    const R1 = r.int(30, 50);
    const R2 = R1 + w[1]! * k;
    const R0 = Math.max(6, R1 + r.int(-10, 10));
    const R3 = Math.max(6, R2 + r.int(-9, 9));
    let p = r.int(8, 20);
    const q = r.pick([2, 4, 6]);
    if (R2 === p + q * t2) p += 1;
    const [thing, unit] = r.pick([
      ["a water tank", "gallons"],
      ["a reservoir", "thousand gallons"],
    ]) as [string, string];
    const trap = 0.5 * (w[0]! * (R0 + R1) + w[1]! * (R1 + R2) + w[2]! * (R2 + R3));
    const outInt = p * t3 + (q * t3 * t3) / 2;
    const A0 = r.int(50, 150) + Math.max(0, Math.ceil(outInt - trap));
    const net = R2 - (p + q * t2);
    const end = A0 + trap - outInt;
    chk(outInt, integ((t) => p + q * t, 0, t3), "rate-table outflow");
    const stim = table(
      "cabf-rate-table",
      "Inflow rate",
      `Values of the differentiable function R(t), in ${unit} per hour`,
      ["t (hours)", ...[t0, t1, t2, t3].map(String)],
      [[`R(t)`, ...[R0, R1, R2, R3].map(String)]],
      `Water flows into ${thing} at a rate R(t), in ${unit} per hour, where t is measured in hours. Water flows out of the tank at the rate O(t) = ${p} + ${q}t ${unit} per hour. At time t = 0 the tank holds ${A0} ${unit}.`,
    );
    return {
      skill: "Accumulation and rates of change",
      title: `Water flowing into and out of ${thing}`,
      stimulus: stim,
      parts: [
        {
          label: "(a)",
          prompt: `Use a trapezoidal sum with the three subintervals indicated by the table to approximate the value of ∫ from ${t0} to ${t3} of R(t) dt. Show the computations that lead to your answer.`,
          guide: [
            `1 point: trapezoidal setup (1/2)[${w[0]}(${R0} + ${R1}) + ${w[1]}(${R1} + ${R2}) + ${w[2]}(${R2} + ${R3})] with the correct subinterval widths ${w.join(", ")}`,
            `1 point: value ${n(trap)}`,
          ],
          sample: `The trapezoidal sum is (1/2)[${w[0]}(${R0} + ${R1}) + ${w[1]}(${R1} + ${R2}) + ${w[2]}(${R2} + ${R3})] = ${n(trap)}, so the integral of R from ${t0} to ${t3} is approximately ${n(trap)} ${unit}.`,
        },
        {
          label: "(b)",
          prompt: `Use the Mean Value Theorem on the interval [${t1}, ${t2}] to determine a value of R′ that must occur for some t in (${t1}, ${t2}). State the conditions that make the theorem applicable.`,
          guide: [
            `1 point: states that R is differentiable on (${t1}, ${t2}), so it is continuous on [${t1}, ${t2}]`,
            `1 point: (R(${t2}) − R(${t1}))/(${t2} − ${t1}) = (${R2} − ${R1})/${w[1]} = ${n(k)}, so R′(c) = ${n(k)} for some c in (${t1}, ${t2})`,
          ],
          sample: `R is differentiable, so it is continuous on [${t1}, ${t2}] and differentiable on (${t1}, ${t2}). The Mean Value Theorem gives a c in (${t1}, ${t2}) with R′(c) = (${R2} − ${R1})/(${t2} − ${t1}) = ${n(k)} ${unit} per hour squared.`,
        },
        {
          label: "(c)",
          prompt: `Is the amount of water in the tank increasing or decreasing at time t = ${t2}? Give a reason for your answer.`,
          guide: [
            `1 point: rate of change of the amount is R(${t2}) − O(${t2}) = ${R2} − ${p + q * t2} = ${n(net)}`,
            `1 point: conclusion ${net > 0 ? "increasing, because the rate is positive" : "decreasing, because the rate is negative"}`,
          ],
          sample: `The amount changes at R(${t2}) − O(${t2}) = ${R2} − (${p} + ${q}·${t2}) = ${n(net)} ${unit} per hour. This rate is ${dir(net)}, so the amount of water is ${net > 0 ? "increasing" : "decreasing"} at t = ${t2}.`,
        },
        {
          label: "(d)",
          prompt: `Use your answer to part (a) to estimate the amount of water in the tank at time t = ${t3}.`,
          guide: [
            `1 point: A(${t3}) = ${A0} + ∫R(t) dt − ∫O(t) dt over [0, ${t3}]`,
            `1 point: ∫O(t) dt from 0 to ${t3} = ${p}(${t3}) + ${q}(${t3})²/2 = ${n(outInt)}`,
            `1 point: estimate ${A0} + ${n(trap)} − ${n(outInt)} = ${n(end)} ${unit}`,
          ],
          sample: `The amount at t = ${t3} is ${A0} + ∫R dt − ∫O dt. The outflow integral is ${p}·${t3} + ${q}·${t3}²/2 = ${n(outInt)}. So the amount is about ${A0} + ${n(trap)} − ${n(outInt)} = ${n(end)} ${unit}.`,
        },
      ],
    };
  },
};

// 2. Particle motion with a quadratic velocity.
const particlePoly: ApFrqTemplate = {
  id: "cabf-particle-poly",
  skill: "Motion along a line",
  make: (r) => {
    const p = r.int(1, 3);
    const q = p + r.int(1, 3);
    const T = q + r.int(1, 2);
    const x0 = r.int(-6, 6);
    const v = (t: number) => 6 * (t - p) * (t - q);
    const a = (t: number) => 12 * t - 6 * (p + q);
    const F = (t: number) => 2 * t ** 3 - 3 * (p + q) * t ** 2 + 6 * p * q * t;
    const ks: number[] = [];
    for (let t = 1; t <= q + 2; t++) if (v(t) !== 0 && a(t) !== 0) ks.push(t);
    const k = r.pick(ks);
    const inc = v(k) * a(k) > 0;
    const dist = Math.abs(F(p) - F(0)) + Math.abs(F(q) - F(p)) + Math.abs(F(T) - F(q));
    chk(integ(v, 0, T), F(T), "particle F");
    chk(integ((t) => Math.abs(v(t)), 0, T, 6000), dist, "particle distance");
    const [vc, ac] = [polyStr([6, -6 * (p + q), 6 * p * q]), polyStr([12, -6 * (p + q)])];
    const s = (x: number) => (x < 0 ? `(${n(x)})` : n(x));
    return {
      skill: "Motion along a line",
      title: "A particle moving on the x-axis",
      intro: `A particle moves along the x-axis. Its velocity at time t seconds, for 0 ≤ t ≤ ${T}, is v(t) = ${vc} meters per second. The particle is at position x = ${x0} at time t = 0.`,
      parts: [
        {
          label: "(a)",
          prompt: `Find the acceleration of the particle at time t = ${k}. Is the speed of the particle increasing or decreasing at t = ${k}? Give a reason.`,
          guide: [
            `1 point: a(t) = v′(t) = ${ac}, so a(${k}) = ${n(a(k))} m/s²`,
            `1 point: v(${k}) = ${n(v(k))}; velocity and acceleration have ${inc ? "the same sign" : "opposite signs"}, so the speed is ${inc ? "increasing" : "decreasing"}`,
          ],
          sample: `The acceleration is a(t) = ${ac}, so a(${k}) = ${n(a(k))} m/s². Since v(${k}) = ${n(v(k))} and a(${k}) = ${n(a(k))} have ${inc ? "the same sign" : "opposite signs"}, the speed is ${inc ? "increasing" : "decreasing"} at t = ${k}.`,
        },
        {
          label: "(b)",
          prompt: `At what times in 0 < t < ${T} does the particle change direction? Justify your answer.`,
          guide: [
            `1 point: sets v(t) = 0 and finds t = ${p} and t = ${q}`,
            `1 point: v changes sign at each (positive to negative at ${p}, negative to positive at ${q}), so the particle changes direction at t = ${p} and t = ${q}`,
          ],
          sample: `Since v(t) = 6(t − ${p})(t − ${q}), v = 0 at t = ${p} and t = ${q}. The velocity is positive for t < ${p}, negative on (${p}, ${n(q)}) and positive for t > ${q}, so v changes sign at both times and the particle changes direction at t = ${p} and t = ${q}.`,
        },
        {
          label: "(c)",
          prompt: `Find the position of the particle at time t = ${T}.`,
          guide: [
            `1 point: x(${T}) = ${x0} + ∫ from 0 to ${T} of v(t) dt`,
            `1 point: antiderivative 2t³ − ${n(3 * (p + q))}t² + ${n(6 * p * q)}t and value x(${T}) = ${n(x0 + F(T))}`,
          ],
          sample: `x(${T}) = ${x0} + ∫ from 0 to ${T} of v(t) dt = ${x0} + [2t³ − ${n(3 * (p + q))}t² + ${n(6 * p * q)}t] evaluated from 0 to ${T} = ${x0} + ${s(F(T))} = ${n(x0 + F(T))} meters.`,
        },
        {
          label: "(d)",
          prompt: `Find the total distance traveled by the particle from time t = 0 to time t = ${T}.`,
          guide: [
            `1 point: total distance = ∫|v(t)| dt, split at the times v changes sign (t = ${p} and t = ${q})`,
            `1 point: displacements ${n(F(p) - F(0))} on [0, ${p}], ${n(F(q) - F(p))} on [${p}, ${q}], ${n(F(T) - F(q))} on [${q}, ${T}]`,
            `1 point: total distance ${n(dist)} meters`,
          ],
          sample: `Distance is the integral of |v|, so I split at t = ${p} and t = ${q}. The pieces are |${n(F(p) - F(0))}| + |${n(F(q) - F(p))}| + |${n(F(T) - F(q))}| = ${n(dist)} meters.`,
        },
      ],
    };
  },
};

// 3. Analysis of f from a table of its derivative (piecewise linear).
const graphOfDerivative: ApFrqTemplate = {
  id: "cabf-fprime-table",
  skill: "Analyzing functions from the derivative",
  make: (r) => {
    const A = r.pick([2, 4, 6]);
    const B = r.pick([4, 6, 8]);
    const C = r.pick([2, 4, 6]);
    const f0 = r.int(1, 9);
    const f2 = f0 - A;
    const f4 = f2 + B;
    const f6 = f2 + 2 * B;
    const f8 = f6 - C;
    const fp = (x: number) =>
      x <= 2 ? -A + (A * x) / 2 : x <= 4 ? (B * (x - 2)) / 2 : x <= 6 ? (B * (6 - x)) / 2 : (-C * (x - 6)) / 2;
    chk(f0 + integ(fp, 0, 4), f4, "fprime f(4)");
    chk(f0 + integ(fp, 0, 6), f6, "fprime f(6)");
    chk(f0 + integ(fp, 0, 8), f8, "fprime f(8)");
    const best = Math.max(f0, f6, f8);
    return {
      skill: "Analyzing functions from the derivative",
      title: "A function from its derivative",
      stimulus: table(
        "cabf-fprime-table",
        "Derivative values",
        "Selected values of f′(x); the graph of f′ is made of line segments connecting consecutive points",
        ["x", "0", "2", "4", "6", "8"],
        [["f′(x)", n(-A), "0", n(B), "0", n(-C)]],
        `The function f is continuous on [0, 8] and f(0) = ${f0}. The graph of f′, the derivative of f, consists of line segments that connect the points in the table.`,
      ),
      parts: [
        {
          label: "(a)",
          prompt: "Find the x-coordinate of each relative minimum and each relative maximum of f on the open interval 0 < x < 8. Justify your answers.",
          guide: [
            "1 point: f′(x) = 0 only at x = 2 and x = 6 in the interval",
            "1 point: f has a relative minimum at x = 2 because f′ changes from negative to positive there",
            "1 point: f has a relative maximum at x = 6 because f′ changes from positive to negative there",
          ],
          sample: `f′(x) = 0 at x = 2 and x = 6. f′ is negative before 2 and positive after, so f has a relative minimum at x = 2. f′ is positive before 6 and negative after, so f has a relative maximum at x = 6.`,
        },
        {
          label: "(b)",
          prompt: "Find the value of f(4). Show the work that leads to your answer.",
          guide: [
            "1 point: f(4) = f(0) + ∫ from 0 to 4 of f′(x) dx, using areas of the triangle and trapezoid under and above the axis",
            `1 point: −${A} + ${B} = ${n(B - A)}, so f(4) = ${f0} ${B - A < 0 ? "−" : "+"} ${Math.abs(B - A)} = ${n(f4)}`,
          ],
          sample: `f(4) = f(0) + ∫ from 0 to 4 of f′. From 0 to 2 the region is a triangle below the axis of area ½(2)(${A}) = ${A}, so it contributes −${A}. From 2 to 4 it is a triangle above the axis of area ${B}. So f(4) = ${f0} − ${A} + ${B} = ${n(f4)}.`,
        },
        {
          label: "(c)",
          prompt: "On what open intervals is the graph of f concave up? At what x-coordinate does the graph of f have a point of inflection? Give a reason for your answers.",
          guide: [
            "1 point: f is concave up on (0, 4) because f′ is increasing there",
            "1 point: f′ changes from increasing to decreasing at x = 4, so the graph has a point of inflection at x = 4",
          ],
          sample: `f′ is increasing on (0, 4), so f″ > 0 and f is concave up on (0, 4). On (4, 8) f′ is decreasing, so f is concave down. Because the concavity changes at x = 4, there is a point of inflection at x = 4.`,
        },
        {
          label: "(d)",
          prompt: "Find the absolute maximum value of f on the closed interval [0, 8]. Justify your answer.",
          guide: [
            `1 point: considers the candidates f(0) = ${f0}, f(6) = ${n(f6)} and f(8) = ${n(f8)}, using f(6) = f(4) + ∫ from 4 to 6 of f′ and f(8) = f(6) − ${C}`,
            `1 point: absolute maximum value is ${n(best)} at x = ${best === f6 ? 6 : best === f0 ? 0 : 8}`,
          ],
          sample: `The only relative maximum is at x = 6, so the candidates are x = 0, 6 and 8. f(0) = ${f0}, f(6) = ${n(f4)} + ${B} = ${n(f6)}, and f(8) = ${n(f6)} − ${C} = ${n(f8)}. The largest is ${n(best)}, so the absolute maximum value is ${n(best)}.`,
        },
      ],
    };
  },
};

// 4. Area, volume of revolution and volume by cross sections.
const areaVolume: ApFrqTemplate = {
  id: "cabf-area-volume",
  skill: "Area and volume",
  make: (r) => {
    const m = r.int(3, 9);
    const a = r.pick([1, 2, 3]);
    const tri = r.pick([false, true]);
    const am = a * m;
    const ax = a === 1 ? "" : String(a);
    const f = (x: number) => a * (m * x - x * x);
    const area = (a * m ** 3) / 6;
    const vol = (2 * a * a * m ** 5) / 15;
    const cs = tri ? (Math.sqrt(3) * a * a * m ** 5) / 120 : (a * a * m ** 5) / 30;
    chk(integ(f, 0, m), area, "area");
    chk(Math.PI * integ((x) => (am * x) ** 2 - (a * x * x) ** 2, 0, m), Math.PI * vol, "volume");
    chk(integ((x) => (tri ? (Math.sqrt(3) / 4) * f(x) ** 2 : f(x) ** 2), 0, m), cs, "cross sections");
    const side = `${ax}(${m}x − x²)`;
    const csText = tri ? `(√3/4)(${side})²` : `(${side})²`;
    const csVal = tri ? `${rs(a * a * m ** 5, 120)}√3` : rs(a * a * m ** 5, 30);
    return {
      skill: "Area and volume",
      title: "A region between a parabola and a line",
      intro: `Let R be the region in the first quadrant bounded by the graph of y = ${ax}x² and the line y = ${n(am)}x.`,
      parts: [
        {
          label: "(a)",
          prompt: "Find the area of R.",
          guide: [
            `1 point: the curves intersect at x = 0 and x = ${m}`,
            `1 point: integrand ${n(am)}x − ${ax}x² (line minus parabola) on [0, ${m}]`,
            `1 point: area ${rs(a * m ** 3, 6)}`,
          ],
          sample: `Setting ${ax}x² = ${n(am)}x gives x = 0 and x = ${m}. The line is above the parabola on this interval, so the area is ∫ from 0 to ${m} of (${n(am)}x − ${ax}x²) dx = [${n(am / 2)}x² − ${ax}x³/3] from 0 to ${m} = ${rs(a * m ** 3, 6)}.`,
        },
        {
          label: "(b)",
          prompt: "Region R is revolved about the x-axis. Write an expression involving one or more integrals for the volume of the solid, and find its value.",
          guide: [
            `1 point: washers with outer radius ${n(am)}x and inner radius ${ax}x², integrand π[(${n(am)}x)² − (${ax}x²)²] on [0, ${m}]`,
            `1 point: antiderivative π[${n(am * am)}x³/3 − ${n(a * a)}x⁵/5]`,
            `1 point: volume ${piMul(2 * a * a * m ** 5, 15)}`,
          ],
          sample: `Using washers, V = π ∫ from 0 to ${m} of [(${n(am)}x)² − (${ax}x²)²] dx = π[${n(am * am)}x³/3 − ${n(a * a)}x⁵/5] from 0 to ${m} = ${piMul(2 * a * a * m ** 5, 15)}.`,
        },
        {
          label: "(c)",
          prompt: `Region R is the base of a solid. For each x, the cross section of the solid perpendicular to the x-axis is a ${tri ? "equilateral triangle" : "square"} whose side lies in R. Find the volume of the solid.`,
          guide: [
            `1 point: side length ${n(am)}x − ${ax}x² = ${side}, so the cross-section area is ${csText}`,
            `1 point: V = ∫ from 0 to ${m} of ${csText} dx`,
            `1 point: volume ${csVal}`,
          ],
          sample: `The side of each ${tri ? "triangle" : "square"} is ${side}, so the cross-section area is ${csText}. The volume is ∫ from 0 to ${m} of ${csText} dx = ${csVal}.`,
        },
      ],
    };
  },
};

// 5. Separable differential equation with a tangent-line approximation.
const separable: ApFrqTemplate = {
  id: "cabf-separable",
  skill: "Differential equations",
  make: (r) => {
    const k = r.pick([2, 3, 4]);
    const y1 = r.pick([2, 3, 4, 5, 6]);
    const h = r.pick([0.1, 0.2, 0.5]);
    const slope = k * y1;
    const est = y1 + slope * h;
    const ypp = k * y1 * (1 + k);
    // Check the particular solution against the differential equation numerically.
    const y = (x: number) => y1 * Math.exp((k * (x * x - 1)) / 2);
    chk((y(1 + 1e-5) - y(1 - 1e-5)) / 2e-5, slope, "separable slope");
    const x = 1 + h;
    const sol = `y = ${y1}e^(${k}(x² − 1)/2)`;
    return {
      skill: "Differential equations",
      title: "A differential equation",
      intro: `Consider the differential equation dy/dx = ${k}xy. Let y = f(x) be the particular solution to the differential equation with initial condition f(1) = ${y1}.`,
      parts: [
        {
          label: "(a)",
          prompt: `Write an equation for the line tangent to the graph of f at x = 1, and use it to approximate f(${n(x)}).`,
          guide: [
            `1 point: slope dy/dx = ${k}(1)(${y1}) = ${slope}, tangent line y = ${y1} + ${slope}(x − 1)`,
            `1 point: f(${n(x)}) ≈ ${y1} + ${slope}(${n(h)}) = ${n(est)}`,
          ],
          sample: `At (1, ${y1}), dy/dx = ${k}·1·${y1} = ${slope}, so the tangent line is y = ${y1} + ${slope}(x − 1). Then f(${n(x)}) ≈ ${y1} + ${slope}(${n(h)}) = ${n(est)}.`,
        },
        {
          label: "(b)",
          prompt: `Find d²y/dx² in terms of x and y. Is the approximation in part (a) less than or greater than f(${n(x)})? Give a reason.`,
          guide: [
            `1 point: d²y/dx² = ${k}y + ${k}x(dy/dx) = ${k}y + ${k * k}x²y`,
            `1 point: at (1, ${y1}), d²y/dx² = ${n(ypp)} > 0`,
            `1 point: the graph is concave up near x = 1, so the tangent line lies below it and the approximation is less than f(${n(x)})`,
          ],
          sample: `Differentiating with the product rule, d²y/dx² = ${k}y + ${k}x·dy/dx = ${k}y + ${k * k}x²y. At (1, ${y1}) this is ${n(ypp)}, which is positive, so f is concave up near x = 1. A tangent line lies below a concave-up graph, so the approximation ${n(est)} is less than f(${n(x)}).`,
        },
        {
          label: "(c)",
          prompt: "Find the particular solution y = f(x) to the differential equation with initial condition f(1) = " + y1 + ".",
          guide: [
            `1 point: separates variables, (1/y) dy = ${k}x dx`,
            `1 point: antiderivatives ln|y| = ${n(k / 2)}x² + C`,
            `1 point: uses f(1) = ${y1} to find the constant, C = ln ${y1} − ${n(k / 2)}`,
            `1 point: solution ${sol}`,
          ],
          sample: `Separating variables, ∫ dy/y = ∫ ${k}x dx, so ln|y| = ${n(k / 2)}x² + C. Using y = ${y1} at x = 1 gives C = ln ${y1} − ${n(k / 2)}. Then y = ${y1}e^(${n(k / 2)}(x² − 1)), that is ${sol}.`,
        },
      ],
    };
  },
};

// 6. Implicit differentiation: slope, tangent line, related rates, intercept.
const implicit: ApFrqTemplate = {
  id: "cabf-implicit",
  skill: "Implicit differentiation and related rates",
  make: (r) => {
    let A = 1;
    let B = 1;
    let p = 1;
    let q = 1;
    for (let i = 0; i < 60; i++) {
      const a = r.int(1, 3);
      const b = r.pick([-3, -2, -1, 1, 2, 3]);
      const pp = r.int(1, 3);
      const qq = r.pick([-3, -2, -1, 1, 2, 3]);
      if (b * pp + 2 * qq !== 0 && 2 * a * pp + b * qq !== 0) {
        [A, B, p, q] = [a, b, pp, qq];
        break;
      }
    }
    const C = A * p * p + B * p * q + q * q;
    const num = 2 * A * p + B * q;
    const den = B * p + 2 * q;
    // dy/dx = -num/den; check by a central difference on the branch through (p, q).
    const yAt = (x: number) => {
      const d = Math.sqrt(B * B * x * x - 4 * (A * x * x - C));
      const [y1, y2] = [(-B * x + d) / 2, (-B * x - d) / 2];
      return Math.abs(y1 - q) < Math.abs(y2 - q) ? y1 : y2;
    };
    chk((yAt(p + 1e-5) - yAt(p - 1e-5)) / 2e-5, -num / den, "implicit slope");
    const eq = `${A === 1 ? "" : A}x² ${B < 0 ? "−" : "+"} ${Math.abs(B) === 1 ? "" : Math.abs(B)}xy + y² = ${C}`;
    const cb = `${B < 0 ? "−" : "+"} ${Math.abs(B) === 1 ? "" : Math.abs(B)}`;
    const cb2 = `${B < 0 ? "−" : ""}${Math.abs(B) === 1 ? "" : Math.abs(B)}`;
    const cbp = `${B < 0 ? "−" : "+"} ${Math.abs(B)}`;
    const m = fq(-num, den);
    const mP = m.includes("/") ? `(${m})` : m;
    const dxdt = r.pick([2, 3, 4, -2, -3]);
    const dydt = rs(-num * dxdt, den);
    const xInt = rs(p * num + q * den, num);
    const yq = `y ${q < 0 ? "+" : "−"} ${Math.abs(q)}`;
    chk(p - q / (-num / den), (p * num + q * den) / num, "implicit intercept");
    return {
      skill: "Implicit differentiation and related rates",
      title: "A curve defined implicitly",
      intro: `Consider the curve given by the equation ${eq}. The point (${p}, ${n(q)}) lies on the curve.`,
      parts: [
        {
          label: "(a)",
          prompt: `Find dy/dx in terms of x and y, and find the value of dy/dx at the point (${p}, ${n(q)}).`,
          guide: [
            `1 point: differentiates both sides: ${2 * A}x ${cb}y ${cb}x(dy/dx) + 2y(dy/dx) = 0, using the product rule on xy`,
            `1 point: solves for dy/dx = −(${2 * A}x ${cb}y)/(${cb2}x + 2y)`,
            `1 point: at (${p}, ${n(q)}), dy/dx = −(${n(num)})/(${n(den)}) = ${m}`,
          ],
          sample: `Differentiating implicitly with the product rule: ${2 * A}x ${cbp}(y + x·dy/dx) + 2y·dy/dx = 0. Solving, dy/dx = −(${2 * A}x ${cb}y)/(${cb2}x + 2y). At (${p}, ${n(q)}) this is −(${n(num)})/(${n(den)}) = ${m}.`,
        },
        {
          label: "(b)",
          prompt: `Write an equation for the line tangent to the curve at (${p}, ${n(q)}).`,
          guide: [
            `1 point: slope ${m} from part (a)`,
            `1 point: tangent line ${yq} = ${mP}(x − ${p})`,
          ],
          sample: `Using the slope ${m} at (${p}, ${n(q)}), the tangent line is ${yq} = ${mP}(x − ${p}).`,
        },
        {
          label: "(c)",
          prompt: `A particle moves along the curve so that dx/dt = ${n(dxdt)} at the instant it is at (${p}, ${n(q)}). Find dy/dt at that instant.`,
          guide: [
            `1 point: dy/dt = (dy/dx)(dx/dt)`,
            `1 point: dy/dt = ${m}·(${n(dxdt)}) = ${dydt}`,
          ],
          sample: `By the chain rule, dy/dt = (dy/dx)(dx/dt) = ${mP}(${n(dxdt)}) = ${dydt} at that instant.`,
        },
        {
          label: "(d)",
          prompt: "At what x-coordinate does the tangent line from part (b) cross the x-axis?",
          guide: [
            `1 point: sets y = 0 in the tangent line: ${-q} = ${mP}(x − ${p})`,
            `1 point: x = ${xInt}`,
          ],
          sample: `Setting y = 0 in the tangent line gives ${n(-q)} = ${mP}(x − ${p}), so x − ${p} = ${rs(-q * den, -num)} and x = ${xInt}.`,
        },
      ],
    };
  },
};

// 7. Function defined by an integral of a piecewise-linear graph.
const integralDefined: ApFrqTemplate = {
  id: "cabf-integral-defined",
  skill: "Functions defined by integrals",
  make: (r) => {
    let [p, q, rr, s] = [1, 4, 8, 2];
    for (let i = 0; i < 40; i++) {
      const [pp, qq, r2, s2] = [r.int(1, 4), r.pick([4, 6, 8]), r.pick([4, 6, 8, 10]), r.pick([2, 4, 6])];
      if (qq > pp && s2 < r2 && 2 * r2 + s2 > pp + 2 * qq) {
        [p, q, rr, s] = [pp, qq, r2, s2];
        break;
      }
    }
    const f = (x: number) =>
      x <= 2 ? p + ((q - p) * x) / 2 : x <= 4 ? q - (q * (x - 2)) / 2 : x <= 6 ? (-rr * (x - 4)) / 2 : -rr + ((rr - s) * (x - 6)) / 2;
    const g4 = p + 2 * q;
    const g8 = g4 - 2 * rr - s;
    chk(integ(f, 0, 4), g4, "integral g(4)");
    chk(integ(f, 0, 8), g8, "integral g(8)");
    return {
      skill: "Functions defined by integrals",
      title: "A function defined by an integral",
      stimulus: table(
        "cabf-integral-defined",
        "Graph of f",
        "Values of f(x); the graph of f consists of line segments connecting consecutive points",
        ["x", "0", "2", "4", "6", "8"],
        [["f(x)", n(p), n(q), "0", n(-rr), n(-s)]],
        "The continuous function f is defined on [0, 8]. The graph of f consists of line segments that connect the points in the table. Let g(x) = ∫ from 0 to x of f(t) dt.",
      ),
      parts: [
        {
          label: "(a)",
          prompt: "Find g(4) and g(8).",
          guide: [
            `1 point: g(4) = ∫ from 0 to 4 of f = ${n(p + q)} + ${n(q)} = ${n(g4)} (areas of the trapezoids on [0, 2] and [2, 4])`,
            `1 point: g(8) = ${n(g4)} − ${n(rr)} − ${n(rr + s)} = ${n(g8)}`,
          ],
          sample: `g(4) is the area under f from 0 to 4: ½(${p} + ${q})(2) + ½(${q})(2) = ${n(p + q)} + ${n(q)} = ${n(g4)}. From 4 to 8 the graph is below the axis, contributing −${n(rr)} − ${n(rr + s)}. So g(8) = ${n(g4)} − ${n(rr)} − ${n(rr + s)} = ${n(g8)}.`,
        },
        {
          label: "(b)",
          prompt: "Find g′(3) and g″(3). Is g increasing or decreasing at x = 3, and is its graph concave up or concave down there?",
          guide: [
            `1 point: g′(3) = f(3) = ${n(q / 2)} and g″(3) = f′(3) = ${n(-q / 2)}`,
            `1 point: g′(3) > 0 so g is increasing, and g″(3) < 0 so the graph of g is concave down at x = 3`,
          ],
          sample: `By the Fundamental Theorem, g′(x) = f(x), so g′(3) = f(3) = ${n(q / 2)}, the midpoint value on the segment from (2, ${q}) to (4, 0). Also g″(3) = f′(3) = ${n(-q / 2)}, the slope of that segment. So g is increasing and concave down at x = 3.`,
        },
        {
          label: "(c)",
          prompt: "Find the absolute maximum value and the absolute minimum value of g on the interval [0, 8]. Justify your answers.",
          guide: [
            "1 point: g′(x) = f(x) changes from positive to negative only at x = 4, so x = 4 is the only critical point",
            `1 point: candidates g(0) = 0, g(4) = ${n(g4)}, g(8) = ${n(g8)}`,
            `1 point: absolute maximum ${n(g4)} and absolute minimum ${n(g8)}`,
          ],
          sample: `g′ = f is positive on [0, 4) and negative on (4, 8], so the only critical point is x = 4. Comparing g(0) = 0, g(4) = ${n(g4)} and g(8) = ${n(g8)}, the absolute maximum is ${n(g4)} and the absolute minimum is ${n(g8)}.`,
        },
        {
          label: "(d)",
          prompt: "Find the x-coordinates of all points of inflection of the graph of g on 0 < x < 8. Give a reason for your answer.",
          guide: [
            "1 point: g″ = f′ changes sign where f changes from increasing to decreasing at x = 2",
            "1 point: f changes from decreasing to increasing at x = 6, so g has inflection points at x = 2 and x = 6",
          ],
          sample: `g″ = f′. f is increasing on (0, 2), decreasing on (2, 6) and increasing on (6, 8), so f′ changes sign at x = 2 and at x = 6. Therefore g has points of inflection at x = 2 and x = 6.`,
        },
      ],
    };
  },
};

// 8. Related rates: water in a cone.
const relatedCone: ApFrqTemplate = {
  id: "cabf-related-cone",
  skill: "Related rates",
  make: (r) => {
    const k = r.pick([2, 3, 4]);
    const c = r.int(2, 9);
    const h0 = r.pick([3, 4, 5, 6, 8]);
    const dh = (c * k * k) / (h0 * h0);
    const dA = (2 * c) / h0;
    const [liquid, solid] = r.pick([
      ["water", "tank"],
      ["sand", "funnel"],
    ]) as [string, string];
    // Check dh/dt numerically from V(h) = pi h^3 / (3 k^2).
    const V = (h: number) => (Math.PI * h ** 3) / (3 * k * k);
    chk(((V(h0 + 1e-5) - V(h0 - 1e-5)) / 2e-5) * dh, c * Math.PI, "cone dV");
    return {
      skill: "Related rates",
      title: `${liquid[0]!.toUpperCase()}${liquid.slice(1)} flowing into a conical ${solid}`,
      intro: `${liquid[0]!.toUpperCase()}${liquid.slice(1)} flows into an inverted circular cone-shaped ${solid} with its vertex pointing down. At every moment the radius of the surface is r = h/${k}, where h is the depth in feet. The volume of a cone is V = (1/3)πr²h. The volume increases at the constant rate dV/dt = ${c}π cubic feet per minute.`,
      parts: [
        {
          label: "(a)",
          prompt: `Find the rate at which the depth h is changing at the instant h = ${h0} feet.`,
          guide: [
            `1 point: V = (1/3)π(h/${k})²h = πh³/${3 * k * k}`,
            `1 point: dV/dt = (πh²/${k * k})(dh/dt)`,
            `1 point: ${c}π = (π(${h0})²/${k * k})(dh/dt), so dh/dt = ${rs(c * k * k, h0 * h0)} ft/min`,
          ],
          sample: `Substituting r = h/${k}, V = πh³/${3 * k * k}. Differentiating with respect to t, dV/dt = (πh²/${k * k})dh/dt. At h = ${h0}, ${c}π = (π·${h0 * h0}/${k * k})dh/dt, so dh/dt = ${rs(c * k * k, h0 * h0)} feet per minute.`,
        },
        {
          label: "(b)",
          prompt: `Let A be the area of the circular surface. Find dA/dt at the instant h = ${h0} feet.`,
          guide: [
            `1 point: A = πr² = πh²/${k * k}`,
            `1 point: dA/dt = (2πh/${k * k})(dh/dt)`,
            `1 point: dA/dt = ${piMul(2 * c, h0)} square feet per minute at h = ${h0}`,
          ],
          sample: `A = πr² = πh²/${k * k}, so dA/dt = (2πh/${k * k})dh/dt. At h = ${h0}, using dh/dt = ${rs(c * k * k, h0 * h0)}, dA/dt = ${piMul(2 * c, h0)} square feet per minute.`,
        },
        {
          label: "(c)",
          prompt: "Is dh/dt increasing or decreasing as the depth grows, given that dV/dt stays constant? Justify your answer.",
          guide: [
            `1 point: from part (a), dh/dt = ${c * k * k}/h² for all h > 0`,
            `1 point: d²h/dt² = −${2 * c * k * k}h⁻³(dh/dt)`,
            "1 point: since h > 0 and dh/dt > 0, d²h/dt² < 0, so dh/dt is decreasing",
          ],
          sample: `Since πh²/${k * k} · dh/dt = ${c}π, dh/dt = ${c * k * k}/h². Differentiating, d²h/dt² = −${2 * c * k * k}h⁻³(dh/dt), which is negative because h and dh/dt are positive. So dh/dt is decreasing.`,
        },
      ],
    };
  },
};

// 9. Net rate of change given by a quadratic.
const netRate: ApFrqTemplate = {
  id: "cabf-net-rate",
  skill: "Accumulation and extrema",
  make: (r) => {
    const al = r.int(1, 3);
    const be = al + r.int(1, 3);
    const T = be + r.int(1, 2);
    const sg = r.pick([1, -1]);
    const N = (t: number) => sg * 6 * (t - al) * (t - be);
    const F = (t: number) => sg * (2 * t ** 3 - 3 * (al + be) * t ** 2 + 6 * al * be * t);
    chk(integ(N, 0, T), F(T), "net rate F");
    const vals = [0, al, be, T].map(F);
    const V0 = Math.max(0, -Math.min(...vals)) + r.int(10, 30);
    const Vv = [0, al, be, T].map((t) => V0 + F(t));
    const best = Math.max(...Vv);
    const bestAt = [0, al, be, T][Vv.indexOf(best)]!;
    const rate = polyStr([sg * 6, -sg * 6 * (al + be), sg * 6 * al * be]);
    const s = (x: number) => (x < 0 ? `(${n(x)})` : n(x));
    return {
      skill: "Accumulation and extrema",
      title: "A reservoir with a changing net rate",
      intro: `The volume of water in a reservoir is V(t) million gallons at time t days, for 0 ≤ t ≤ ${T}. The net rate of change of the volume is V′(t) = ${rate} million gallons per day. At time t = 0 the reservoir contains ${V0} million gallons.`,
      parts: [
        {
          label: "(a)",
          prompt: `Find V(${T}), the volume of water in the reservoir at time t = ${T}.`,
          guide: [
            `1 point: V(${T}) = ${V0} + ∫ from 0 to ${T} of V′(t) dt`,
            `1 point: antiderivative ${polyStr([sg * 2, -sg * 3 * (al + be), sg * 6 * al * be, 0], "t")} evaluated from 0 to ${T}`,
            `1 point: V(${T}) = ${n(V0 + F(T))} million gallons`,
          ],
          sample: `V(${T}) = V(0) + ∫ from 0 to ${T} of V′(t) dt = ${V0} + ${s(F(T))} = ${n(V0 + F(T))} million gallons.`,
        },
        {
          label: "(b)",
          prompt: "At what times in 0 < t < " + T + " does V have a relative maximum or a relative minimum? Justify your answers.",
          guide: [
            `1 point: sets V′(t) = 0 and finds t = ${al} and t = ${be}`,
            `1 point: V′ changes from ${sg === 1 ? "positive to negative" : "negative to positive"} at t = ${al}, so V has a relative ${sg === 1 ? "maximum" : "minimum"} there`,
            `1 point: V′ changes from ${sg === 1 ? "negative to positive" : "positive to negative"} at t = ${be}, so V has a relative ${sg === 1 ? "minimum" : "maximum"} there`,
          ],
          sample: `V′(t) = ${sg === 1 ? "" : "−"}6(t − ${al})(t − ${be}) is zero at t = ${al} and t = ${be}. V′ goes from ${sg === 1 ? "positive to negative" : "negative to positive"} at t = ${al}, giving a relative ${sg === 1 ? "maximum" : "minimum"}, and from ${sg === 1 ? "negative to positive" : "positive to negative"} at t = ${be}, giving a relative ${sg === 1 ? "minimum" : "maximum"}.`,
        },
        {
          label: "(c)",
          prompt: `Find the absolute maximum value of V on the closed interval [0, ${T}]. Justify your answer.`,
          guide: [
            `1 point: candidates are the endpoints and the critical numbers t = 0, ${al}, ${be}, ${T}`,
            `1 point: V(0) = ${n(Vv[0]!)}, V(${al}) = ${n(Vv[1]!)}, V(${be}) = ${n(Vv[2]!)}, V(${T}) = ${n(Vv[3]!)}`,
            `1 point: absolute maximum value ${n(best)} million gallons at t = ${bestAt}`,
          ],
          sample: `The candidates are t = 0, ${al}, ${be} and ${T}. Using V(t) = ${V0} + ∫ from 0 to t of V′, the values are V(0) = ${n(Vv[0]!)}, V(${al}) = ${n(Vv[1]!)}, V(${be}) = ${n(Vv[2]!)} and V(${T}) = ${n(Vv[3]!)}. The largest is ${n(best)}, so the absolute maximum value is ${n(best)} million gallons.`,
        },
      ],
    };
  },
};

// 10. Table of values: average rate of change, MVT, IVT and an average value estimate.
const tableMvt: ApFrqTemplate = {
  id: "cabf-table-mvt",
  skill: "Theorems and average value",
  make: (r) => {
    const times = r.pick([
      [0, 2, 5, 9, 12],
      [0, 3, 5, 8, 12],
      [0, 4, 6, 9, 12],
      [0, 2, 6, 8, 12],
    ]);
    const H: number[] = [r.int(50, 80)];
    for (let i = 1; i < 5; i++) {
      let step = r.int(3, 12) * r.pick([1, -1]);
      if (H[i - 1]! + step < 15) step = -step;
      H.push(H[i - 1]! + step);
    }
    const [t1, t3] = [times[1]!, times[3]!];
    const num = H[3]! - H[1]!;
    const avg = rs(num, t3 - t1);
    const lo = r.int(0, 3);
    const [h1, h2] = [H[lo]!, H[lo + 1]!];
    const target = Math.round((h1 + h2) / 2) === h1 || Math.round((h1 + h2) / 2) === h2 ? h1 + Math.sign(h2 - h1) : Math.round((h1 + h2) / 2);
    const w = times.slice(1).map((t, i) => t - times[i]!);
    const trap = 0.5 * w.reduce((s, wi, i) => s + wi * (H[i]! + H[i + 1]!), 0);
    const aveVal = rs(trap, 12);
    const unit = "°F";
    const [a, b] = [Math.min(h1, h2), Math.max(h1, h2)];
    return {
      skill: "Theorems and average value",
      title: "Temperature of a cooling and warming sample",
      stimulus: table(
        "cabf-table-mvt",
        "Temperature data",
        `Temperature H(t) in ${unit}, t minutes after the sample is placed in an oven`,
        ["t (minutes)", ...times.map(String)],
        [["H(t)", ...H.map(String)]],
        "The temperature of a sample is a differentiable function H(t) of time t in minutes. Selected values of H(t) are given in the table.",
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Find the average rate of change of H over the interval ${t1} ≤ t ≤ ${t3}. Include units.`,
          guide: [
            `1 point: (H(${t3}) − H(${t1}))/(${t3} − ${t1}) = (${H[3]} − ${H[1]})/${t3 - t1}`,
            `1 point: ${avg} °F per minute`,
          ],
          sample: `The average rate of change is (H(${t3}) − H(${t1}))/(${t3} − ${t1}) = (${H[3]} − ${H[1]})/${t3 - t1} = ${avg} degrees Fahrenheit per minute.`,
        },
        {
          label: "(b)",
          prompt: `Must there be a time t in (${t1}, ${t3}) at which H′(t) equals the average rate of change from part (a)? Justify your answer using a theorem.`,
          guide: [
            `1 point: H is differentiable on (${t1}, ${t3}), hence continuous on [${t1}, ${t3}]`,
            `1 point: by the Mean Value Theorem, H′(c) = ${avg} for some c in (${t1}, ${t3})`,
          ],
          sample: `Yes. H is differentiable, so it is continuous on [${t1}, ${t3}] and differentiable on (${t1}, ${t3}). The Mean Value Theorem guarantees a c in (${t1}, ${t3}) with H′(c) = ${avg}.`,
        },
        {
          label: "(c)",
          prompt: `Is there a time t with ${times[lo]} ≤ t ≤ ${times[lo + 1]} at which H(t) = ${target}? Justify your answer.`,
          guide: [
            `1 point: H is continuous because it is differentiable`,
            `1 point: H(${times[lo]}) = ${h1} and H(${times[lo + 1]}) = ${h2}, and ${target} is between ${a} and ${b}, so by the Intermediate Value Theorem H(t) = ${target} for some t in the interval`,
          ],
          sample: `Yes. H is differentiable, so it is continuous. Since H(${times[lo]}) = ${h1} and H(${times[lo + 1]}) = ${h2}, and ${target} lies between ${a} and ${b}, the Intermediate Value Theorem guarantees a t in [${times[lo]}, ${times[lo + 1]}] with H(t) = ${target}.`,
        },
        {
          label: "(d)",
          prompt: `Use a trapezoidal sum with the four subintervals in the table to approximate the average temperature of the sample over 0 ≤ t ≤ 12.`,
          guide: [
            `1 point: trapezoidal setup using widths ${w.join(", ")}`,
            `1 point: sum ${n(trap)}`,
            `1 point: average value (1/12)(${n(trap)}) = ${aveVal} °F`,
          ],
          sample: `The trapezoidal sum is (1/2)[${w.map((wi, i) => `${wi}(${H[i]} + ${H[i + 1]})`).join(" + ")}] = ${n(trap)}. The average temperature is about (1/12)(${n(trap)}) = ${aveVal} degrees Fahrenheit.`,
        },
      ],
    };
  },
};

// 11. Non-polynomial analysis: f(x) = x e^(-x/k).
const expAnalysis: ApFrqTemplate = {
  id: "cabf-exp-analysis",
  skill: "Analyzing functions",
  make: (r) => {
    const k = r.pick([2, 3, 4, 5, 6, 8, 10]);
    const a = r.pick([1, 2, 3, 4, 5, 6]);
    const ax = a === 1 ? "" : String(a);
    const f = (x: number) => a * x * Math.exp(-x / k);
    chk((f(k + 1e-6) - f(k - 1e-6)) / 2e-6, 0, "exp critical");
    const fk = (a * k) / Math.E;
    chk(f(k), fk, "exp max");
    const f2 = (x: number) => (a * (x - 2 * k) * Math.exp(-x / k)) / (k * k);
    chk((f(3 * k + 1e-3) - 2 * f(3 * k) + f(3 * k - 1e-3)) / 1e-6, f2(3 * k), "exp second");
    return {
      skill: "Analyzing functions",
      title: "A product of a polynomial and an exponential",
      intro: `Let f be the function defined by f(x) = ${ax}xe^(−x/${k}) for x ≥ 0.`,
      parts: [
        {
          label: "(a)",
          prompt: "Find f′(x). Find the x-coordinate of the relative maximum or minimum of f and justify your answer.",
          guide: [
            `1 point: f′(x) = ${ax}[e^(−x/${k}) − (x/${k})e^(−x/${k})] = ${ax}e^(−x/${k})(1 − x/${k}), by the product and chain rules`,
            `1 point: f′(x) = 0 only at x = ${k}`,
            `1 point: f′ changes from positive to negative at x = ${k}, so f has a relative maximum there`,
          ],
          sample: `By the product and chain rules, f′(x) = ${ax}[e^(−x/${k}) − (x/${k})e^(−x/${k})] = ${ax}e^(−x/${k})(1 − x/${k}). The exponential is never zero, so f′(x) = 0 only at x = ${k}. f′ is positive for x < ${k} and negative for x > ${k}, so f has a relative maximum at x = ${k}.`,
        },
        {
          label: "(b)",
          prompt: "Find f″(x) and the x-coordinate of the point of inflection of the graph of f. Justify that it is a point of inflection.",
          guide: [
            `1 point: f″(x) = ${ax}e^(−x/${k})(x/${k * k} − 2/${k}) = ${ax}(x − ${2 * k})e^(−x/${k})/${k * k}`,
            `1 point: f″(x) = 0 at x = ${2 * k}`,
            `1 point: f″ changes from negative to positive at x = ${2 * k}, so there is a point of inflection there`,
          ],
          sample: `Differentiating f′(x) = ${ax}e^(−x/${k})(1 − x/${k}) gives f″(x) = ${ax}e^(−x/${k})(x/${k * k} − 2/${k}) = ${ax}(x − ${2 * k})e^(−x/${k})/${k * k}. This is zero at x = ${2 * k}, negative before and positive after, so the graph has a point of inflection at x = ${2 * k}.`,
        },
        {
          label: "(c)",
          prompt: "Find lim as x → ∞ of f(x), and find the absolute maximum value of f on x ≥ 0. Justify that this value is the absolute maximum.",
          guide: [
            `1 point: lim x→∞ ${ax}x/e^(x/${k}) is of the form ∞/∞; L′Hôpital's Rule gives lim ${a}/((1/${k})e^(x/${k})) = 0`,
            `1 point: f increases on [0, ${k}] and decreases on [${k}, ∞), so the absolute maximum is at x = ${k}`,
            `1 point: f(${k}) = ${a * k}e⁻¹ = ${n(fk)}`,
          ],
          sample: `As x → ∞ the quotient ${ax}x/e^(x/${k}) has form ∞/∞, so L′Hôpital's Rule gives ${a}/((1/${k})e^(x/${k})) → 0. Because f increases up to x = ${k} and decreases afterward, the absolute maximum is f(${k}) = ${a * k}e⁻¹ = ${n(fk)}.`,
        },
      ],
    };
  },
};

// 12. Particle with a table of velocity: Riemann sum, IVT, over/under estimate.
const velocityTable: ApFrqTemplate = {
  id: "cabf-velocity-table",
  skill: "Motion and Riemann sums",
  make: (r) => {
    const times = r.pick([
      [0, 2, 5, 8, 12],
      [0, 3, 5, 9, 12],
      [0, 2, 6, 9, 12],
      [0, 4, 6, 8, 12],
    ]);
    const V: number[] = [r.int(10, 18)];
    for (let i = 1; i < 5; i++) V.push(V[i - 1]! - r.int(2, 7));
    if (V[4]! >= 0) V[4] = -r.int(1, 4);
    const lastPos = V.findIndex((x) => x < 0) - 1;
    const x0 = r.int(-10, 10);
    const w = times.slice(1).map((t, i) => t - times[i]!);
    const rsum = w.reduce((s, wi, i) => s + wi * V[i + 1]!, 0);
    const [ta, tb] = [times[1]!, times[3]!];
    const accel = rs(V[3]! - V[1]!, tb - ta);
    const idx = lastPos;
    const [vi, vj] = [V[idx]!, V[idx + 1]!];
    return {
      skill: "Motion and Riemann sums",
      title: "A particle described by a table of velocities",
      stimulus: table(
        "cabf-velocity-table",
        "Velocity data",
        "Velocity v(t) in meters per second, t seconds after the start",
        ["t (seconds)", ...times.map(String)],
        [["v(t)", ...V.map(String)]],
        `A particle moves along the x-axis with a differentiable velocity v(t) that is strictly decreasing for 0 ≤ t ≤ 12. Selected values are in the table. The particle is at x = ${x0} at time t = 0.`,
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Find the average acceleration of the particle over the interval ${ta} ≤ t ≤ ${tb}. Include units.`,
          guide: [
            `1 point: (v(${tb}) − v(${ta}))/(${tb} − ${ta}) = (${V[3]} − ${V[1]})/${tb - ta}`,
            `1 point: ${accel} m/s²`,
          ],
          sample: `The average acceleration is (v(${tb}) − v(${ta}))/(${tb} − ${ta}) = (${V[3]} − ${V[1]})/${tb - ta} = ${accel} meters per second squared.`,
        },
        {
          label: "(b)",
          prompt: "Use a right Riemann sum with the four subintervals in the table to approximate the displacement of the particle from t = 0 to t = 12, and use it to estimate the position at t = 12.",
          guide: [
            `1 point: right Riemann sum ${w.map((wi, i) => `${wi}(${V[i + 1]})`).join(" + ")}`,
            `1 point: displacement ≈ ${n(rsum)} meters`,
            `1 point: position ≈ ${x0} + (${n(rsum)}) = ${n(x0 + rsum)} meters`,
          ],
          sample: `The right Riemann sum is ${w.map((wi, i) => `${wi}(${V[i + 1]})`).join(" + ")} = ${n(rsum)}, so the displacement is about ${n(rsum)} meters. The position at t = 12 is about ${x0} + (${n(rsum)}) = ${n(x0 + rsum)} meters.`,
        },
        {
          label: "(c)",
          prompt: "Explain why the particle is at rest at some time between t = 0 and t = 12.",
          guide: [
            "1 point: v is differentiable, so it is continuous on [0, 12]",
            `1 point: v(${times[idx]}) = ${vi} > 0 and v(${times[idx + 1]}) = ${vj} < 0, so by the Intermediate Value Theorem v(t) = 0 for some t in (${times[idx]}, ${times[idx + 1]})`,
          ],
          sample: `v is differentiable, so it is continuous. Since v(${times[idx]}) = ${vi} is positive and v(${times[idx + 1]}) = ${vj} is negative, the Intermediate Value Theorem gives a time t between ${times[idx]} and ${times[idx + 1]} with v(t) = 0, so the particle is at rest then.`,
        },
        {
          label: "(d)",
          prompt: "Is the right Riemann sum in part (b) an overestimate or an underestimate of the integral of v from 0 to 12? Give a reason.",
          guide: [
            "1 point: v is decreasing, so on each subinterval the right endpoint gives the smallest value of v",
            "1 point: therefore the right Riemann sum is an underestimate of the integral",
          ],
          sample: `Because v is strictly decreasing, on every subinterval the value of v at the right endpoint is the smallest value. The right Riemann sum therefore uses heights that are too small, so it is an underestimate of the integral.`,
        },
      ],
    };
  },
};

// 13. Autonomous differential equation dy/dt = k(M − y).
const approach: ApFrqTemplate = {
  id: "cabf-approach-equation",
  skill: "Differential equations",
  make: (r) => {
    const k = r.pick([0.1, 0.2, 0.25, 0.5]);
    const M = r.pick([40, 50, 60, 80]);
    const y0 = M + r.pick([-1, 1]) * r.pick([10, 20, 30]);
    const h = r.pick([1, 2, 4]);
    const sl = k * (M - y0);
    const est = y0 + sl * h;
    const below = y0 < M;
    const ypp = -k * k * (M - y0);
    const y = (t: number) => M + (y0 - M) * Math.exp(-k * t);
    chk((y(1e-5) - y(-1e-5)) / 2e-5, sl, "approach slope");
    const ky = n(k);
    return {
      skill: "Differential equations",
      title: "An object approaching room temperature",
      intro: `The temperature y(t), in degrees Celsius, of an object at time t minutes satisfies dy/dt = ${ky}(${M} − y). At time t = 0 the temperature of the object is ${y0}°C.`,
      parts: [
        {
          label: "(a)",
          prompt: `Find dy/dt at t = 0, and use the tangent line at t = 0 to approximate y(${h}).`,
          guide: [
            `1 point: dy/dt at t = 0 is ${ky}(${M} − ${y0}) = ${n(sl)} °C per minute`,
            `1 point: y(${h}) ≈ ${y0} + (${n(sl)})(${h}) = ${n(est)}`,
          ],
          sample: `At t = 0, dy/dt = ${ky}(${M} − ${y0}) = ${n(sl)} degrees per minute. The tangent line gives y(${h}) ≈ ${y0} + (${n(sl)})(${h}) = ${n(est)} degrees Celsius.`,
        },
        {
          label: "(b)",
          prompt: `Find d²y/dt² in terms of y. Is the estimate in part (a) less than or greater than y(${h})? Give a reason.`,
          guide: [
            `1 point: d²y/dt² = −${ky}(dy/dt) = −${n(k * k)}(${M} − y)`,
            `1 point: at t = 0, d²y/dt² = ${n(ypp)}, which is ${ypp > 0 ? "positive" : "negative"}`,
            `1 point: the graph is concave ${ypp > 0 ? "up" : "down"}, so the tangent line lies ${ypp > 0 ? "below" : "above"} it and the estimate is ${ypp > 0 ? "less" : "greater"} than y(${h})`,
          ],
          sample: `Differentiating, d²y/dt² = −${ky}·dy/dt = −${n(k * k)}(${M} − y). At t = 0 this equals ${n(ypp)}, which is ${ypp > 0 ? "positive" : "negative"}, so y is concave ${ypp > 0 ? "up" : "down"} there. The tangent line lies ${ypp > 0 ? "below" : "above"} the graph, so the estimate ${n(est)} is ${ypp > 0 ? "less" : "greater"} than y(${h}).`,
        },
        {
          label: "(c)",
          prompt: `Find the particular solution y = y(t) to the differential equation with y(0) = ${y0}.`,
          guide: [
            `1 point: separates variables, dy/(${M} − y) = ${ky} dt`,
            `1 point: antiderivatives −ln|${M} − y| = ${ky}t + C`,
            `1 point: uses y(0) = ${y0}, so |${M} − y| = ${Math.abs(M - y0)}e^(−${ky}t)`,
            `1 point: y = ${M} ${below ? "−" : "+"} ${Math.abs(M - y0)}e^(−${ky}t), with the sign fixed by y(0) = ${y0}`,
          ],
          sample: `Separating, ∫ dy/(${M} − y) = ∫ ${ky} dt, so −ln|${M} − y| = ${ky}t + C. Using y(0) = ${y0}, |${M} − y| = ${Math.abs(M - y0)}e^(−${ky}t). Since y(0) ${below ? "is below" : "is above"} ${M}, the solution is y = ${M} ${below ? "−" : "+"} ${Math.abs(M - y0)}e^(−${ky}t).`,
        },
      ],
    };
  },
};

export const CALCULUS_AB_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    rateTable,
    particlePoly,
    graphOfDerivative,
    areaVolume,
    separable,
    implicit,
    integralDefined,
    relatedCone,
    netRate,
    tableMvt,
    expAnalysis,
    velocityTable,
    approach,
  ],
};

export type { ApRandom };
