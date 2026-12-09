import type { ExamFigure } from "./exam-bank";
import { F, Q, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/**
 * Realism v22 round 5 (Claude): original hard Module 2 structures for gaps the joint rating named
 * (trigonometry with complementary angles, circle equations, a system with an unknown parameter,
 * and data read from a histogram, a line graph and box plots). Proposed label "advanced"; Codex
 * reviews labels. Every distractor is one named mistake. Figures show only prompt data.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, "a", (r) => {
    const q = make(r);
    if (!q.ok) throw new Error(`v22-${id}: answer check failed`);
    if (new Set([q.answer, ...q.wrong].map(String)).size !== 4)
      throw new Error(`v22-${id}: duplicate distractor`);
    return q;
  }),
  id: `v22-${id}`,
});
/** Draws parameters until they pass `ok` (deterministic for a seed). */
function draw<T>(gen: () => T, ok: (value: T) => boolean): T {
  for (let i = 0; i < 200; i++) {
    const value = gen();
    if (ok(value)) return value;
  }
  return gen();
}
const distinct = (...xs: (number | string)[]) => new Set(xs.map(String)).size === xs.length;
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));
const term = (n: number, v: string) => (n < 0 ? ` − ${-n}${v}` : ` + ${n}${v}`);

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const;

export const V22_MATH_HARD_R5: ShapeFamily[] = [
  // Geometry and Trigonometry
  G("cosine-complement-perimeter", 3, (r) => {
    // cos B = BC/AB, which is also sin A: the side next to B is the side opposite A.
    const [s, l, h] = r.pick(TRIPLES);
    const flip = r.int(0, 1) === 1;
    const [bc, ac] = flip ? [l, s] : [s, l];
    const x = h > 20 ? 2 : r.int(2, 5);
    const perimeter = (s + l + h) * x;
    return Q(
      `A garden bed has the shape of triangle ABC, with a right angle at C. For angle B, cos B = ${bc}/${h}, and the perimeter of the bed is ${perimeter} feet. How many feet long is side AC?`,
      ac * x,
      [bc * x, h * x, ac],
      `cos B = BC/AB, so BC = ${bc}x and AB = ${h}x for some x > 0. Then AC = √((${h}x)² − (${bc}x)²) = ${ac}x, and ${bc}x + ${ac}x + ${h}x = ${s + l + h}x = ${perimeter}, so x = ${x} and AC = ${ac * x}. ${bc * x} is BC, the side next to angle B; ${h * x} is the hypotenuse; and ${ac} forgets to scale by x = ${x}.`,
      (bc * x) ** 2 + (ac * x) ** 2 === (h * x) ** 2 && perimeter === (bc + ac + h) * x,
      // Letters only: the side lengths are what the student finds.
      { kind: "right-triangle", vertical: "", base: "", hypotenuse: "", vertices: ["B", "C", "A"] },
    );
  }),
  G("sine-cosine-complement-angle", 3, (r) => {
    const v = draw(
      () => {
        const a = r.int(2, 4),
          c = a + r.int(1, 3),
          k = r.int(6, 12),
          b = r.int(-8, 12),
          first = a * k + b,
          d = c * k - (90 - first),
          // Setting the two angle measures equal instead of complementary.
          eq = (b + d) / (c - a);
        return { a, c, k, b, d, first, second: 90 - first, eqAngle: a * eq + b, eq };
      },
      (v) =>
        v.first > 10 &&
        v.first < 80 &&
        v.first !== 45 &&
        v.b !== 0 &&
        v.d > 0 &&
        Number.isInteger(v.eq) &&
        v.eqAngle > 0 &&
        v.eqAngle < 90 &&
        distinct(Math.max(v.first, v.second), Math.min(v.first, v.second), v.k, v.eqAngle),
    );
    const larger = Math.max(v.first, v.second),
      smaller = Math.min(v.first, v.second);
    const first = `${v.a}k${v.b < 0 ? ` − ${-v.b}` : ` + ${v.b}`}`;
    const second = `${v.c}k − ${v.d}`;
    return Q(
      `Two acute angles have measures (${first})° and (${second})°, where k is a constant. If sin((${first})°) = cos((${second})°), what is the measure, in degrees, of the larger of the two angles?`,
      larger,
      [smaller, v.k, v.eqAngle],
      `The sine of an acute angle equals the cosine of its complement, so (${first}) + (${second}) = 90. Then ${v.a + v.c}k ${v.b - v.d < 0 ? "−" : "+"} ${Math.abs(v.b - v.d)} = 90, so k = ${v.k}. The angles measure ${v.first}° and ${v.second}°, so the larger is ${larger}°. ${smaller} is the smaller angle, ${v.k} is the value of k, and ${v.eqAngle} comes from setting the two angle measures equal.`,
      (v.a + v.c) * v.k + v.b - v.d === 90 && v.first + v.second === 90,
    );
  }),
  G("circle-general-form-area", 3, (r) => {
    const v = draw(
      () => {
        const h = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]),
          k = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]),
          rad = r.int(4, 9);
        return { h, k, rad, c: rad * rad - h * h - k * k };
      },
      (v) =>
        Math.abs(v.h) !== Math.abs(v.k) &&
        v.c > 0 &&
        distinct(v.rad * v.rad, v.c, v.c + v.h * v.h, 2 * v.rad),
    );
    const { h, k, rad, c } = v;
    const area = rad * rad;
    return Q(
      `On a park map drawn in the xy-plane, where 1 unit represents 1 meter, the edge of a circular pond is the graph of x²${term(-2 * h, "x")} + y²${term(-2 * k, "y")} = ${c}. What is the area, in square meters, of the pond's surface?`,
      `${area}π`,
      [`${c}π`, `${c + h * h}π`, `${2 * rad}π`],
      `Complete the square: (x ${h < 0 ? "+" : "−"} ${Math.abs(h)})² + (y ${k < 0 ? "+" : "−"} ${Math.abs(k)})² = ${c} + ${h * h} + ${k * k} = ${area}, so r² = ${area} and the area is ${area}π. ${c}π uses the constant ${c} as r², ${c + h * h}π completes the square for x only, and ${2 * rad}π is the circumference.`,
      rad * rad === c + h * h + k * k && area === rad * rad,
    );
  }),
  G("circle-tangent-axis-constant", 3, (r) => {
    const v = draw(
      () => ({
        h: r.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 7]),
        k: r.pick([-8, -6, -5, -4, -3, 3, 4, 5, 6, 8]),
      }),
      (v) => Math.abs(v.h) !== Math.abs(v.k),
    );
    const { h, k } = v;
    // (x − h)² + (y − k)² = k² when the circle touches the x-axis, so c = −h².
    const c = -(h * h);
    return Q(
      `The equation x²${term(-2 * h, "x")} + y²${term(-2 * k, "y")} = c, where c is a constant, describes a circle that touches the x-axis at exactly one point. What is the value of c?`,
      c,
      [k * k, h * h, -(k * k)],
      `Completing the square gives (x ${h < 0 ? "+" : "−"} ${Math.abs(h)})² + (y ${k < 0 ? "+" : "−"} ${Math.abs(k)})² = c + ${h * h} + ${k * k}, a circle with center (${signed(h)}, ${signed(k)}). Tangent to the x-axis means the radius is the distance |${signed(k)}| = ${Math.abs(k)}, so c + ${h * h + k * k} = ${k * k} and c = ${c}. ${k * k} is r², ${h * h} has the wrong sign, and ${-(k * k)} uses the radius for a circle tangent to the y-axis.`,
      c + h * h + k * k === k * k,
    );
  }),
  // Algebra
  G("system-infinite-parameters", 0, (r) => {
    const v = draw(
      () => {
        const a = r.int(2, 7),
          b = r.pick([-5, -3, -2, 2, 3, 5]),
          s = r.pick([2, 3, 4, -2, -3]),
          c = r.int(-9, 11);
        return { a, b, s, c };
      },
      (v) =>
        v.c !== 0 &&
        Math.abs(v.b) !== v.a &&
        distinct(v.s * (v.a + v.c), v.s * v.a + v.c, v.s * v.c, v.a + v.c),
    );
    const { a, b, s, c } = v;
    const k = s * a,
      m = s * c,
      sb = s * b;
    const second =
      r.int(0, 1) === 1
        ? `${a}x${term(b, "y")} = ${signed(c)}`
        : `${b < 0 ? `${a}x` : `${b}y`} = ${signed(c)} ${b < 0 ? `+ ${-b}y` : `− ${a}x`}`;
    return Q(
      `In the system of equations below, k and m are constants.\nkx${term(sb, "y")} = m\n${second}\nIf the system has infinitely many solutions, what is the value of k + m?`,
      k + m,
      [k + c, m, a + c],
      `Write the second equation as ${a}x${term(b, "y")} = ${signed(c)}. Infinitely many solutions means the first equation is the second multiplied by a constant; the y-coefficients give ${signed(sb)}/${b < 0 ? `(${signed(b)})` : b} = ${s}. So k = ${s}(${a}) = ${k} and m = ${s}(${signed(c)}) = ${m}, and k + m = ${k + m}. ${k + c} does not multiply the constant term, ${m} is m alone, and ${a + c} never scales the equation.`,
      k / a === sb / b && m / c === s && k + m === s * (a + c),
    );
  }),
  // Problem-Solving and Data Analysis (new figure kinds)
  G("histogram-conditional-percent", 2, (r) => {
    const ctx = r.pick([
      {
        who: "40 employees",
        what: "commute times, in minutes,",
        unit: "minutes",
        start: 0,
        width: 10,
        title: "Commute Times",
        xLabel: "Commute time (minutes)",
        noun: "commute times",
      },
      {
        who: "40 seedlings",
        what: "heights, in centimeters,",
        unit: "centimeters",
        start: 10,
        width: 5,
        title: "Seedling Heights",
        xLabel: "Height (centimeters)",
        noun: "heights",
      },
      {
        who: "40 runners",
        what: "finishing times, in minutes,",
        unit: "minutes",
        start: 20,
        width: 5,
        title: "Race Finishing Times",
        xLabel: "Finishing time (minutes)",
        noun: "finishing times",
      },
    ] as const);
    // Built directly: 40 values, at most 12 per bar, every percent a whole number and distinct.
    const sub = r.pick([20, 25]),
      within = 2 * r.int(Math.ceil((sub - 8) / 2), Math.floor((sub - 2) / 2)),
      c4 = sub - within,
      pct = (n: number) => (100 * n) / sub,
      okC2 = (c: number) =>
        c >= Math.max(1, within - 12) &&
        c <= Math.min(12, within - 1) &&
        c !== c4 &&
        pct(c) !== (100 * within) / 40,
      first = r.int(Math.max(1, within - 12), Math.min(12, within - 1));
    let c2 = first;
    for (let i = 0; !okC2(c2) && i < 30; i++)
      c2 = c2 >= Math.min(12, within - 1) ? Math.max(1, within - 12) : c2 + 1;
    const rest = 40 - sub,
      c0 = r.int(Math.max(1, rest - 12), Math.min(12, rest - 1));
    const v = { counts: [c0, rest - c0, c2, within - c2, c4], sub, c2, c3: within - c2, c4 };
    const edges = [0, 1, 2, 3, 4, 5].map((i) => ctx.start + i * ctx.width);
    const lo = edges[2]!,
      hi = edges[4]!;
    const key = (100 * within) / v.sub;
    const figure: ExamFigure = {
      kind: "histogram",
      title: ctx.title,
      xLabel: ctx.xLabel,
      yLabel: "Frequency",
      edges,
      counts: v.counts,
    };
    return Q(
      `The histogram shows the distribution of the ${ctx.what} of ${ctx.who}. Each interval includes its left endpoint but not its right endpoint. Of the ${ctx.who.split(" ")[1]} with ${ctx.noun} of at least ${lo} ${ctx.unit}, what percent have ${ctx.noun} of less than ${hi} ${ctx.unit}?`,
      `${key}%`,
      [`${(100 * within) / 40}%`, `${(100 * v.c4) / v.sub}%`, `${(100 * v.c2) / v.sub}%`],
      `At least ${lo} means the last three bars: ${v.c2} + ${v.c3} + ${v.c4} = ${v.sub}. Of these, less than ${hi} means the bars for ${lo} to ${edges[3]} and ${edges[3]} to ${hi}: ${within}. So the percent is ${within}/${v.sub} = ${key}%. ${(100 * within) / 40}% divides by all 40, ${(100 * v.c4) / v.sub}% is the group of at least ${hi}, and ${(100 * v.c2) / v.sub}% leaves out the bar from ${edges[3]} to ${hi}.`,
      v.counts.reduce((s, c) => s + c, 0) === 40 && v.c2 + v.c3 + v.c4 === v.sub,
      figure,
    );
  }),
  G("line-graph-peak-drop-percent", 2, (r) => {
    const ctx = r.pick([
      {
        title: "Library Members",
        yLabel: "Members",
        noun: "number of members of a town library",
      },
      {
        title: "Bird Counts",
        yLabel: "Birds counted",
        noun: "number of birds counted at a wetland",
      },
      {
        title: "Club Enrollment",
        yLabel: "Students",
        noun: "number of students enrolled in a robotics club",
      },
    ] as const);
    const v = draw(
      () => {
        const step = r.pick([5, 10, 20]),
          top = r.int(5, 10),
          low = r.int(1, top - 1);
        return { step, top, low };
      },
      (v) => {
        const [mx, mn] = [v.top * v.step, v.low * v.step];
        const vals = [(100 * (mx - mn)) / mx, (100 * (mx - mn)) / mn, mx - mn, (100 * mn) / mx];
        // A later value at least a third of the peak keeps "divided by the later value" plausible.
        return (
          v.top - v.low >= 2 &&
          3 * v.low >= v.top &&
          vals.every(Number.isInteger) &&
          distinct(...vals)
        );
      },
    );
    const n = 7,
      startYear = r.int(2015, 2018),
      peakAt = r.int(0, 2),
      lowAt = r.int(peakAt + 2, n - 1);
    // Every other year lies strictly between the low and the peak, on a gridline.
    const units = Array.from({ length: n }, (_, i) =>
      i === peakAt ? v.top : i === lowAt ? v.low : r.int(v.low + 1, v.top - 1),
    );
    const points = units.map((u, i) => ({ label: String(startYear + i), value: u * v.step }));
    const mx = v.top * v.step,
      mn = v.low * v.step;
    const key = (100 * (mx - mn)) / mx;
    return Q(
      `The line graph shows the ${ctx.noun} each year for seven consecutive years. By what percent did this number decrease from the year with the greatest number to the year with the least number?`,
      `${key}%`,
      [`${(100 * (mx - mn)) / mn}%`, `${mx - mn}%`, `${(100 * mn) / mx}%`],
      `The greatest value on the graph is ${mx}, and the least, which comes later, is ${mn}. The decrease is ${mx} − ${mn} = ${mx - mn}, and ${mx - mn}/${mx} = ${key}%. ${(100 * (mx - mn)) / mn}% divides by the later value instead of the earlier one, ${mx - mn}% is the decrease itself rather than a percent, and ${(100 * mn) / mx}% is the later value as a percent of the earlier one.`,
      units.filter((u) => u === v.top).length === 1 &&
        units.filter((u) => u === v.low).length === 1 &&
        Math.max(...points.map((p) => p.value)) === mx &&
        Math.min(...points.map((p) => p.value)) === mn,
      {
        kind: "line",
        title: ctx.title,
        xLabel: "Year",
        yLabel: ctx.yLabel,
        points,
        yStep: v.step,
      },
    );
  }),
  G("box-plots-iqr-difference", 2, (r) => {
    const ctx = r.pick([
      { title: "Quiz Scores", axisLabel: "Score", a: "Class A", b: "Class B", what: "quiz scores" },
      {
        title: "Daily High Temperatures",
        axisLabel: "Temperature (°F)",
        a: "June",
        b: "July",
        what: "daily high temperatures",
      },
      {
        title: "Plant Heights",
        axisLabel: "Height (cm)",
        a: "Plot 1",
        b: "Plot 2",
        what: "plant heights",
      },
    ] as const);
    const warm = ctx.axisLabel.startsWith("Temperature"),
      step = warm ? 2 : r.pick([2, 5]),
      base = warm ? 60 : 0;
    const box = () => {
      const p = [0, 0, 0, 0, 0].map(() => r.int(0, 16)).sort((x, y) => x - y);
      return p as [number, number, number, number, number];
    };
    const v = draw(
      () => ({ A: box(), B: box() }),
      ({ A, B }) => {
        const strict = (p: number[]) => p.every((x, i) => i === 0 || x > p[i - 1]!);
        if (!strict(A) || !strict(B)) return false;
        const iqrA = A[3] - A[1],
          iqrB = B[3] - B[1];
        const vals = [iqrA - iqrB, Math.abs(A[2] - B[2]), A[4] - A[0] - (B[4] - B[0]), iqrA];
        return iqrA - iqrB >= 1 && vals[2]! > 0 && distinct(...vals);
      },
    );
    const at = (u: number) => base + u * step;
    const A = v.A.map(at) as [number, number, number, number, number];
    const B = v.B.map(at) as [number, number, number, number, number];
    const iqrA = A[3] - A[1],
      iqrB = B[3] - B[1];
    const key = iqrA - iqrB;
    const medDiff = Math.abs(A[2] - B[2]),
      rangeDiff = A[4] - A[0] - (B[4] - B[0]);
    return Q(
      `The box plots summarize the ${ctx.what} for ${ctx.a} and ${ctx.b}. How much greater is the interquartile range of the data for ${ctx.a} than the interquartile range of the data for ${ctx.b}?`,
      key,
      [medDiff, rangeDiff, iqrA],
      `The interquartile range is the third quartile minus the first quartile: ${A[3]} − ${A[1]} = ${iqrA} for ${ctx.a} and ${B[3]} − ${B[1]} = ${iqrB} for ${ctx.b}. The difference is ${iqrA} − ${iqrB} = ${key}. ${medDiff} compares the medians, ${rangeDiff} compares the ranges, and ${iqrA} is the interquartile range of ${ctx.a} alone.`,
      key === iqrA - iqrB && key > 0,
      {
        kind: "boxplot",
        title: ctx.title,
        axisLabel: ctx.axisLabel,
        axis: { min: base, max: base + 16 * step, step },
        boxes: [
          { label: ctx.a, values: A },
          { label: ctx.b, values: B },
        ],
      },
    );
  }),
];
