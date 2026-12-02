import type { ExamFigure } from "./exam-bank";
import { F, Q, bars, frac, table, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Realism v18: Math that must be read from a table, a bar graph or a graph in the xy-plane, as a
 * large share of real SAT questions are. A version that fails its own check is thrown out.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const draft = make(r);
    if (!draft.ok) throw new Error(`v18-${id} failed its check`);
    return draft;
  }),
  id: `v18-${id}`,
});
const W = v13Wrong;
const grouped = (n: number) => n.toLocaleString("en-US");
type Coordinate = Extract<ExamFigure, { kind: "coordinate" }>;
const lineGraph = (
  slope: number,
  intercept: number,
  marked: [number, number][],
  range: number,
): Coordinate => ({
  kind: "coordinate",
  xRange: [-range, range],
  yRange: [-range, range],
  plots: [
    {
      points: [
        [-range, -range * slope + intercept],
        [range, range * slope + intercept],
      ],
    },
  ],
  dots: marked,
  description: `The graph of a line in the xy-plane passing through the points ${marked
    .map(([x, y]) => `(${x}, ${y})`)
    .join(" and ")}.`,
});
const parabolaGraph = (h: number, k: number, a: number, marked: [number, number][]) => {
  const points: [number, number][] = [];
  for (let x = h - 6; x <= h + 6; x += 0.5) points.push([x, a * (x - h) ** 2 + k]);
  const ys = points.map(([, y]) => y);
  return {
    kind: "coordinate" as const,
    xRange: [h - 6, h + 6] as [number, number],
    yRange: [Math.min(...ys, 0) - 1, Math.max(...ys, 0) + 1] as [number, number],
    plots: [{ points }],
    dots: marked,
    description: `The graph of a parabola in the xy-plane with vertex (${h}, ${k}) passing through ${marked
      .map(([x, y]) => `(${x}, ${y})`)
      .join(" and ")}.`,
  };
};

// Label review: routine statistics, separate proportions, line shifts, and basic trig are standard.
// The three advanced families receive their v18 reasoning overlay after selection in either module.
export const V18_MATH: ShapeFamily[] = [
  // ---------- Problem-Solving and Data Analysis ----------
  G("club-two-way", 2, "s", (r) => {
    const a = r.int(8, 20),
      b = r.int(6, 18),
      c = r.int(5, 15),
      d = r.int(10, 25);
    const grade = r.pick(["9th", "10th"] as const);
    const yes = grade === "9th" ? a : c,
      row = grade === "9th" ? a + b : c + d;
    return Q(
      `The table shows the results of a survey of students who were asked whether they would join a new robotics club. If one of the ${grade}-grade students surveyed is selected at random, what is the probability that the student said yes?`,
      frac(yes, row),
      W(frac(yes, row), [frac(yes, a + c), frac(yes, a + b + c + d), frac(row - yes, row)]),
      `Of the ${row} ${grade}-grade students, ${yes} said yes, so the probability is ${yes}/${row} = ${frac(yes, row)}.`,
      yes !== row - yes,
      table(
        "Survey responses",
        ["Grade", "Yes", "No", "Total"],
        ["9th", a, b, a + b],
        ["10th", c, d, c + d],
        ["Total", a + c, b + d, a + b + c + d],
      ),
    );
  }),
  G("sales-bars-change", 2, "s", (r) => {
    const start = 20 * r.int(5, 12),
      up = r.pick([10, 20, 25, 40, 50] as const),
      years = ["2019", "2020", "2021", "2022"];
    const vals = [
      start,
      start + 20 * r.int(-2, 3),
      start * (1 + up / 100),
      start + 20 * r.int(1, 4),
    ];
    return Q(
      `The bar graph shows the number of bicycles a shop sold in each of four years. By what percent did the number of bicycles sold increase from 2019 to 2021?`,
      up,
      W(up, [vals[2]! - start, Math.round(((vals[2]! - start) / vals[2]!) * 100), up + 10]),
      `The number rose from ${start} to ${vals[2]}, an increase of ${vals[2]! - start}. As a percent of ${start}, that is ${vals[2]! - start}/${start} = ${up}%.`,
      Number.isInteger(vals[2]) && vals[1]! > 0,
      bars("Bicycles sold", ...years.map((y, i) => [y, vals[i]!] as [string, number])),
    );
  }),
  G("mean-minus-median-bars", 2, "s", (r) => {
    const med = r.int(20, 40),
      v = [med - r.int(4, 9), med - r.int(1, 3), med, med + r.int(1, 4)];
    // The largest day is chosen so that the five values have a whole-number mean.
    const partial = v.reduce((s, x) => s + x, 0) + med + 14;
    v.push(med + 14 + ((5 - (partial % 5)) % 5) + 5 * r.int(0, 3));
    const order = [3, 0, 4, 1, 2];
    const mean = v.reduce((s, x) => s + x, 0) / 5;
    return Q(
      `The bar graph shows the number of visitors to a small museum on each of five days. By how many visitors is the mean number of visitors per day greater than the median number of visitors per day?`,
      mean - med,
      W(mean - med, [v[4]! - med, mean, mean - med + 2]),
      `In order, the values are ${v.join(", ")}, so the median is ${med}. The mean is ${v.reduce((s, x) => s + x, 0)}/5 = ${mean}. The difference is ${mean} − ${med} = ${mean - med}.`,
      Number.isInteger(mean) && mean > med,
      bars(
        "Visitors per day",
        ...["Mon", "Tue", "Wed", "Thu", "Fri"].map(
          (day, i) => [day, v[order[i]!]!] as [string, number],
        ),
      ),
    );
  }),
  G("two-shift-rate-table", 2, "a", (r) => {
    // Rates on either side of a whole-number combined rate, so the answer comes out exactly.
    const h1 = r.int(4, 8),
      h2 = h1 + r.pick([-2, -1, 1, 2] as const),
      rate = 10 * r.int(5, 12),
      m = r.int(1, 2),
      r1 = rate + 5 * h2 * m,
      r2 = rate - 5 * h1 * m;
    const u1 = h1 * r1,
      u2 = h2 * r2,
      target = rate * r.int(6, 15);
    return Q(
      `The table shows the number of hours two shifts worked at a factory one day and the number of units each shift produced. At the combined rate of the two shifts, in units per hour, how many hours would it take to produce ${grouped(target)} units?`,
      target / rate,
      W(target / rate, [target / ((r1 + r2) / 2), target / r1, target / rate + 1]),
      `Together the shifts made ${u1} + ${u2} = ${u1 + u2} units in ${h1} + ${h2} = ${h1 + h2} hours, so the combined rate is ${u1 + u2}/${h1 + h2} = ${rate} units per hour. Then ${target}/${rate} = ${target / rate} hours.`,
      r2 > 0 && (u1 + u2) / (h1 + h2) === rate && Number.isInteger(target / rate),
      table("Factory output", ["Shift", "Hours", "Units"], ["Day", h1, u1], ["Night", h2, u2]),
    );
  }),
  G("expected-from-strata", 2, "s", (r) => {
    const n1 = 100 * r.int(4, 12),
      n2 = 100 * r.int(4, 12),
      s1 = 40,
      s2 = 50,
      y1 = r.int(10, 30),
      y2 = 5 * r.int(2, 8);
    const est = (n1 * y1) / s1 + (n2 * y2) / s2;
    return Q(
      `A town surveyed random samples of residents in two neighborhoods about a proposed park. The table shows each neighborhood's population, the size of its sample and the number in the sample who support the park. Based on the samples, which is the best estimate of the number of residents of the two neighborhoods together who support the park?`,
      est,
      W(est, [((y1 + y2) / (s1 + s2)) * (n1 + n2), y1 + y2, est + 50]),
      `North: ${y1}/${s1} of ${n1} is ${(n1 * y1) / s1}. South: ${y2}/${s2} of ${n2} is ${(n2 * y2) / s2}. Together the estimate is ${est}.`,
      Number.isInteger(est) &&
        Number.isInteger((n1 * y1) / s1) &&
        Math.round(((y1 + y2) / (s1 + s2)) * (n1 + n2)) !== est,
      table(
        "Park survey",
        ["Neighborhood", "Population", "Sample size", "Support"],
        ["North", grouped(n1), s1, y1],
        ["South", grouped(n2), s2, y2],
      ),
    );
  }),
  // ---------- Advanced Math ----------
  G("table-exponential", 1, "a", (r) => {
    const a = 25 * r.int(2, 8),
      b = r.pick([2, 3] as const),
      step = r.pick([2, 3, 4] as const),
      t = step * r.int(3, 5);
    const at = (x: number) => a * b ** (x / step);
    return Q(
      `The table shows values of an exponential function f, where f(t) gives the number of cells in a culture t hours after an experiment began. What is the value of f(${t})?`,
      at(t),
      W(at(t), [at(t - step), a * b * (t / step) + a, at(t + step)]),
      `The values are multiplied by ${b} every ${step} hours, starting at ${a}, so f(t) = ${a}(${b})^(t/${step}). Then f(${t}) = ${a}(${b})^${t / step} = ${at(t)}.`,
      Number.isInteger(at(t)),
      table(
        "Cells in the culture",
        ["t (hours)", "f(t)"],
        ["0", a],
        [`${step}`, at(step)],
        [`${2 * step}`, at(2 * step)],
      ),
    );
  }),
  G("parabola-from-graph", 1, "a", (r) => {
    const h = r.int(-2, 3),
      k = r.int(-5, -1),
      a = r.pick([1, 2] as const),
      x0 = h + r.int(1, 2),
      x = h + r.int(3, 4);
    const y0 = a * (x0 - h) ** 2 + k,
      y = a * (x - h) ** 2 + k;
    return Q(
      `The graph of the quadratic function f is shown, with its vertex and one other point marked. What is the value of f(${x})?`,
      y,
      W(y, [a * (x - h) + k, y - k, y + 2 * a]),
      `The vertex is (${h}, ${k}), so f(x) = a(x − ${h})² ${k < 0 ? "−" : "+"} ${Math.abs(k)}. The point (${x0}, ${y0}) gives ${y0} = a(${(x0 - h) ** 2}) ${k < 0 ? "−" : "+"} ${Math.abs(k)}, so a = ${a}. Then f(${x}) = ${a}(${(x - h) ** 2}) ${k < 0 ? "−" : "+"} ${Math.abs(k)} = ${y}.`,
      y !== y0,
      parabolaGraph(h, k, a, [
        [h, k],
        [x0, y0],
      ]),
    );
  }),
  G("table-linear-model", 1, "s", (r) => {
    const m = r.int(2, 9),
      b = r.int(10, 40),
      xs = [0, 2, 4],
      x = r.int(9, 15);
    return Q(
      `The table shows three values of a linear function g, where g(x) is the temperature, in degrees Fahrenheit, of a liquid x minutes after heating begins. What is the temperature, in degrees Fahrenheit, after ${x} minutes?`,
      m * x + b,
      W(m * x + b, [m * x, (m * 2 + b) * (x / 2), m * x + b + m]),
      `The temperature rises ${2 * m} degrees every 2 minutes, or ${m} per minute, from ${b}. So g(x) = ${m}x + ${b} and g(${x}) = ${m * x + b}.`,
      true,
      table(
        "Temperature of the liquid",
        ["x (minutes)", "g(x) (°F)"],
        ...xs.map((t) => [`${t}`, m * t + b] as [string, number]),
      ),
    );
  }),
  // ---------- Algebra ----------
  G("line-shift-graph", 0, "s", (r) => {
    const slope = r.pick([1, 2, -1, -2] as const),
      b = r.int(-3, 3),
      up = r.int(2, 5),
      px = r.int(2, 4);
    const range = 8;
    const p1: [number, number] = [0, b],
      p2: [number, number] = [1, slope + b];
    const py = slope * px + b + up;
    return Q(
      `The graph of the line y = f(x) is shown. The function g is defined by g(x) = f(x) + k, where k is a constant, and the graph of y = g(x) passes through the point (${px}, ${py}). What is the value of k?`,
      up,
      W(up, [py, py - slope * px, up + 1]),
      `From the graph, f has slope ${slope} and y-intercept ${b}, so f(x) = ${slope}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}. Then f(${px}) = ${slope * px + b}, and g(${px}) = ${slope * px + b} + k = ${py} gives k = ${up}.`,
      Math.abs(p2[1]) <= range && Math.abs(slope * range + b) > 0,
      lineGraph(slope, b, [p1, p2], range),
    );
  }),
  G("system-from-graph", 0, "s", (r) => {
    const x = r.int(-3, 3),
      y = r.int(-3, 4),
      m1 = r.pick([1, 2] as const),
      m2 = r.pick([-1, -2] as const);
    const b1 = y - m1 * x,
      b2 = y - m2 * x;
    const range = 8;
    const figure: Coordinate = {
      kind: "coordinate",
      xRange: [-range, range],
      yRange: [-range, range],
      plots: [
        {
          points: [
            [-range, -range * m1 + b1],
            [range, range * m1 + b1],
          ],
        },
        {
          points: [
            [-range, -range * m2 + b2],
            [range, range * m2 + b2],
          ],
        },
      ],
      dots: [[x, y]],
      description: `The graphs of two lines in the xy-plane that intersect at the point (${x}, ${y}).`,
    };
    return Q(
      `The graphs of a system of two linear equations are shown in the xy-plane. If (a, b) is the solution to the system, what is the value of a + 2b?`,
      x + 2 * y,
      W(x + 2 * y, [x + y, 2 * x + y, x + 2 * y + 2]),
      `The solution is the intersection point, (${x}, ${y}). So a + 2b = ${x} + 2(${y}) = ${x + 2 * y}.`,
      Math.abs(b1) <= range && Math.abs(b2) <= range && x + y !== x + 2 * y,
      figure,
    );
  }),
  // ---------- Geometry and Trigonometry ----------
  G("ramp-table-angle", 3, "s", (r) => {
    const [o, a, h] = r.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
    ] as const);
    const ks = [1, 2, 3].map((k) => k * r.int(1, 2));
    return Q(
      `The table gives the rise and the horizontal run of three wheelchair ramps that all make the same angle θ with level ground. What is the value of cos θ?`,
      frac(a, h),
      W(frac(a, h), [frac(o, h), frac(o, a), frac(a, o)]),
      `Each ramp has rise : run = ${o} : ${a}, so the length of the ramp is ${h}/${o} times its rise, and cos θ = run/length = ${a}/${h}.`,
      new Set(ks).size === 3,
      table(
        "Ramp measurements (feet)",
        ["Ramp", "Rise", "Run"],
        ...ks.map((m, i) => [`${"ABC"[i]}`, o * m, a * m] as [string, number, number]),
      ),
    );
  }),
];
