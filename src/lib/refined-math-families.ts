import type { ShapeFamily } from "./sat-style-math-families";

/** Original multi-step questions with answers derived before distractors are written. */
export const REFINED_MATH_FAMILIES: ShapeFamily[] = [
  {
    id: "v4-composed-linear-intercept",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const m = r.int(2, 8),
        p = r.int(3, 9),
        q = r.int(12, 30),
        d = r.int(2, 5),
        shift = r.int(2, 8);
      const intercept = q - 2 * m * p + shift;
      return {
        prompt: `For a linear function f, f(${p}) = ${q} and f(${p + d}) = ${q + m * d}. The function g is defined by g(x) = f(2x − ${p}) + ${shift}. What is the y-coordinate of the y-intercept of the graph of g?`,
        answer: intercept,
        wrong: [q + shift, q - m * p + shift, intercept - shift],
        explanation: `The change in f divided by the change in input gives slope ${m}. Thus f(x) = ${m}x + (${q - m * p}). The y-intercept of g is g(0) = f(${-p}) + ${shift} = ${intercept}.`,
      };
    },
  },
  {
    id: "v4-parameter-elimination",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 7),
        b = 2 * a + r.int(1, 6),
        y = r.int(2, 8),
        sum = r.int(12, 18),
        x = sum - 2 * y,
        c = a * x + b * y;
      return {
        prompt: `For a nonzero constant k, the equations ${a}x + ${b}y = ${c} and (${a} + k)x + (${b} + 2k)y = ${c} + ${sum}k have the same solution (x, y). What is x + y?`,
        answer: x + y,
        wrong: [sum, y, c],
        explanation: `Subtracting the first equation from the second and dividing by nonzero k gives x + 2y = ${sum}. Combining this with the first equation yields y = ${y}, x = ${x}, and x + y = ${x + y}.`,
      };
    },
  },
  {
    id: "v4-quadratic-intersection-invariant",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 6),
        h = r.int(4, 12),
        u = r.int(2, 5),
        v = u + r.int(1, 4),
        level = a * (v * v - u * u);
      return {
        prompt: `The function f is defined by f(x) = ${a}(x − ${h})² − ${a * u * u}. The line y = ${level} intersects its graph at points with x-coordinates p and q. What is p² + q²?`,
        answer: 2 * (h * h + v * v),
        wrong: [4 * h * h, 2 * h * h, 2 * (h * h - v * v)],
        explanation: `At an intersection, (x − ${h})² = ${v * v}, so p and q are ${h - v} and ${h + v}. Their squared sum is ${2 * (h * h + v * v)}.`,
      };
    },
  },
  {
    id: "v4-exponential-two-solutions",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const b = r.int(2, 4),
        u = r.int(1, 3),
        v = u + r.int(1, 3),
        p = b ** u,
        q = b ** v;
      return {
        prompt: `The equation ${b}^(2x) − ${p + q}(${b}^x) + ${p * q} = 0 has two real solutions. What is the sum of these solutions?`,
        answer: u + v,
        wrong: [p + q, u * v, p * q],
        explanation: `Let t = ${b}^x. Then t² − ${p + q}t + ${p * q} = (t − ${p})(t − ${q}), giving x = ${u} or x = ${v}. Their sum is ${u + v}.`,
      };
    },
  },
  {
    id: "v4-frequency-unknown-mean",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(10, 25),
        d = 2 * r.int(2, 6),
        m = r.int(3, 9);
      return {
        prompt: `The table gives the distribution of a set of measurements. The mean is ${a + 1.5 * d}. How many measurements in the set are less than the mean?`,
        answer: 4 * m,
        wrong: [3 * m, 6 * m, m],
        explanation: `The weighted-mean equation is ${a}(${m}) + ${a + d}k + ${a + 3 * d}(${2 * m}) = ${a + 1.5 * d}(${3 * m} + k). It gives k = ${3 * m}. Both the first and second values are below the mean, so there are ${m} + ${3 * m} = ${4 * m} such measurements.`,
        figure: {
          kind: "table",
          title: "Measurements",
          columns: ["Value", "Frequency"],
          rows: [
            { label: String(a), values: [m] },
            { label: String(a + d), values: ["k"] },
            { label: String(a + 3 * d), values: [2 * m] },
          ],
        },
      };
    },
  },
  {
    id: "v4-two-stage-sampling",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = 10 * r.int(4, 9),
        b = 10 * r.int(3, 8),
        yesA = a * 0.6,
        yesB = b * 0.3;
      return {
        prompt: `The table summarizes a survey in two districts. A follow-up sample contains an equal number of randomly selected respondents from each district. Assuming each district's yes-response rate stays the same, what percentage of the follow-up sample is expected to answer yes?`,
        answer: 45,
        wrong: [Math.round((100 * (yesA + yesB)) / (a + b)), 30, 60],
        explanation: `The district rates are 60% and 30%. Because the follow-up sample gives the districts equal weight, its expected rate is (60% + 30%)/2 = 45%. Weighting by the original district sample sizes would answer a different question.`,
        figure: {
          kind: "table",
          title: "Original survey",
          columns: ["District", "Yes", "No"],
          rows: [
            { label: "North", values: [yesA, a - yesA] },
            { label: "South", values: [yesB, b - yesB] },
          ],
        },
      };
    },
  },
  {
    id: "v4-circle-chord-area",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 9),
        h = r.int(2, 7),
        k = r.int(2, 7),
        radius = 5 * t,
        offset = 4 * t;
      return {
        prompt: `A circle has equation (x − ${h})² + (y − ${k})² = ${radius * radius}. A horizontal line at y = ${k + offset} intersects the circle at P and Q. What is the area of triangle PCQ, where C is the center of the circle?`,
        answer: 12 * t * t,
        wrong: [24 * t * t, 15 * t * t, 6 * t * t],
        explanation: `The radius is ${radius} and the perpendicular distance from C to PQ is ${offset}. The half-chord is √(${radius * radius} − ${offset * offset}) = ${3 * t}, so the full chord is ${6 * t}. The triangle's area is (${6 * t})(${offset})/2 = ${12 * t * t}.`,
        figure: {
          kind: "chord-triangle",
          centerBelowChord: true,
          radius: String(radius),
          offsetRatio: 0.8,
        },
      };
    },
  },
  {
    id: "v4-similar-solids-density",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 4),
        b = a + 1,
        d = r.int(2, 6);
      return {
        prompt: `Two similar solid models are made from the same material. Their masses are in the ratio ${a ** 3}:${b ** 3}. The larger model's height exceeds the smaller model's height by ${d} centimeters. What is the smaller model's height, in centimeters?`,
        answer: a * d,
        wrong: [b * d, a ** 3 * d, (a + b) * d],
        explanation: `Equal density makes the mass ratio equal to the volume ratio. Taking cube roots gives a linear scale ratio ${a}:${b}. One ratio part is the ${d}-centimeter difference, so the smaller height is ${a * d}.`,
      };
    },
  },
];
