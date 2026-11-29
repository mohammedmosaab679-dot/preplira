import type { ShapeFamily } from "./sat-style-math-families";
/** Original seeded families. Each answer is derived from the constraints, not a difficulty label. */
export const COMPARISON_MATH: ShapeFamily[] = [
  {
    id: "v6-tiered-budget",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const b = r.int(10, 30),
        c = r.int(2, 5),
        t = r.int(3, 8),
        fee = r.int(10, 30),
        extra = r.int(0, 2 * c - 1),
        n = b + t,
        budget = fee + c * b + 2 * c * t + extra;
      return {
        prompt: `A rental costs $${fee} plus $${c} per hour for the first ${b} hours and $${2 * c} for each additional hour. A customer has a budget of $${budget}. What is the greatest whole number of hours the customer can rent the equipment?`,
        answer: n,
        wrong: [n - 1, n + 1, b + 2 * t],
        explanation: `The fee and first ${b} hours cost $${fee + c * b}. The remaining $${budget - fee - c * b} pays for ${t} complete additional hours at $${2 * c} each, leaving $${extra}. The maximum is ${n} hours.`,
      };
    },
  },
  {
    id: "v6-replacement-mixture",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const v = 100 * r.int(1, 5),
        p = 25 * r.int(1, 3),
        a = r.int(1, 3),
        b = r.int(1, 3),
        after = (p * (5 - a)) / 5,
        target = (after * (5 - b)) / 5;
      return {
        prompt: `A container holds ${v} liters of a solution that is ${p}% salt by volume. A well-mixed portion of ${(a * v) / 5} liters is removed and replaced with the same volume of pure water. Then x liters of the resulting well-mixed solution are removed and replaced with x liters of pure water. The final solution is ${target}% salt by volume. What is x?`,
        answer: (b * v) / 5,
        wrong: [v, v - (b * v) / 5, (v * target) / p],
        explanation: `After the first replacement the concentration is ${after}%. Removing x liters retains the fraction (${v} − x)/${v} of the salt. Thus ${after}(${v} − x)/${v} = ${target}, giving x = ${(b * v) / 5}.`,
      };
    },
  },
  {
    id: "v6-parallel-parameter",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(1, 6),
        b = r.int(2, 8),
        d = r.int(2, 5),
        m = r.int(2, 6),
        n = r.int(2, 7),
        c = n * (b - m * a) + 1;
      return {
        prompt: `One line passes through (${a}, ${b}) and (${a + d}, ${b + m * d}). A second line has equation kx + ${n}y = ${c}. The two lines have no point in common. What is k?`,
        answer: -m * n,
        wrong: [m * n, -m / n, n / m],
        explanation: `The first slope is ${m}. The second slope is −k/${n}, so parallelism requires k = ${-m * n}. Its y-intercept is ${c}/${n}, which differs from ${b - m * a}; thus the lines are distinct.`,
      };
    },
  },
  {
    id: "v6-radical-domain",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const b = r.int(2, 8),
        t = r.int(4, 8),
        a = t * t - b - t;
      return {
        prompt: `The equation √(x + ${a}) = x − ${b} has exactly one real solution. What is that solution?`,
        answer: b + t,
        wrong: [b + 1 - t, t * t, b + t + 1],
        explanation: `The right side must be nonnegative, so x ≥ ${b}. Squaring yields (x − ${b + t})(x − ${b + 1 - t}) = 0. Only x = ${b + t} satisfies the original equation; the other candidate gives a negative right side.`,
      };
    },
  },
  {
    id: "v6-transformed-root-product",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 7),
        b = a + r.int(1, 5),
        h = r.int(1, 5),
        sum = 2 * (a + b),
        prod = 4 * a * b,
        answer = (a + h) * (b + h);
      return {
        prompt: `The function f is defined by f(x) = x² − ${sum}x + ${prod}. The graph of g(x) = f(2x − ${2 * h}) intersects the x-axis twice. What is the product of the x-coordinates of these intersections?`,
        answer,
        wrong: [prod, a * b, answer + h],
        explanation: `The zeros of f are ${2 * a} and ${2 * b}. For a zero of g, 2x − ${2 * h} equals one of these values. The new zeros are ${a + h} and ${b + h}, with product ${answer}.`,
      };
    },
  },
  {
    id: "v6-decay-interval",
    domain: 1,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 8),
        p = 10 * r.int(6, 9),
        d = r.int(2, 6),
        initial = 10000 * a,
        later = p * p * a;
      return {
        prompt: `A sample initially contains ${initial} particles. A model decreases the number of particles by the same percentage every ${d} hours. After ${2 * d} hours, the model predicts ${later} particles. What percentage decrease does the model apply every ${d} hours?`,
        answer: 100 - p,
        wrong: [p, 100 - (p * p) / 100, 2 * (100 - p)],
        explanation: `There are two equal decay intervals, so the retained fraction per interval is √(${later}/${initial}) = ${p}/100. The percentage decrease per interval is ${100 - p}%.`,
      };
    },
  },
  {
    id: "v6-two-group-preference",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 12),
        n = 48 * t;
      return {
        prompt: `A survey includes ${n} students, each enrolled in either daytime or evening classes. Exactly 3/5 of the daytime students and 2/3 of the evening students prefer online assignments. Exactly 5/8 of all surveyed students prefer online assignments. How many surveyed students are enrolled in daytime classes?`,
        answer: 30 * t,
        wrong: [18 * t, 24 * t, 48 * t],
        explanation: `If d students are in daytime classes, (3/5)d + (2/3)(${n} − d) = (5/8)(${n}). Multiplying by 120 gives 72d + 80(${n} − d) = 75(${n}), so d = ${30 * t}.`,
      };
    },
  },
  {
    id: "v6-median-frequency-bound",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = r.int(5, 9),
        c = r.int(1, 3),
        answer = a + b - c - 1;
      return {
        prompt:
          "The table shows the frequencies of four values in a data set. The frequency n is a nonnegative integer. If the median of the data set is 20, what is the greatest possible value of n?",
        answer,
        wrong: [answer + 1, answer + 2, a + b + c],
        explanation: `At most 2(${a + b}) − 1 values can be in the set: with 2(${a + b}) values the two central entries would be 20 and 30. Thus ${a + b + c} + n ≤ ${2 * (a + b) - 1}, giving n ≤ ${answer}. At that bound the central entry is the final 20.`,
        figure: {
          kind: "table",
          title: "Data values",
          columns: ["Value", "Frequency"],
          rows: [
            { label: "10", values: [a] },
            { label: "20", values: [b] },
            { label: "30", values: ["n"] },
            { label: "40", values: [c] },
          ],
        },
      };
    },
  },
  {
    id: "v6-regression-unit-change",
    domain: 2,
    difficulty: "standard",
    make: (r) => {
      const m = 5 * r.int(2, 8),
        b = 100 * r.int(1, 5),
        answer = Number((0.06 * m).toFixed(2));
      return {
        prompt: `A linear model predicts distance D, in meters, from time t, in seconds, by D = ${m}t + ${b}. The same model is expressed using distance Y, in kilometers, and time X, in minutes. What is the coefficient of X in the expression for Y in terms of X?`,
        answer,
        wrong: [60 * m, m / 1000, m],
        explanation: `Since t = 60X and Y = D/1000, Y = (${m}(60X) + ${b})/1000. The coefficient is ${answer}.`,
      };
    },
  },
  {
    id: "v6-chord-radius",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 12);
      return {
        prompt: `In the circle shown, C is the center and PQ is a chord of length ${6 * t}. The perpendicular distance from C to PQ is ${4 * t}. The area of the circle is kπ. What is k?`,
        answer: 25 * t * t,
        wrong: [9 * t * t, 16 * t * t, 52 * t * t],
        explanation: `The perpendicular from the center bisects the chord. A right triangle has legs ${3 * t} and ${4 * t}, so the radius is ${5 * t}. The area is ${25 * t * t}π.`,
        figure: { kind: "chord-triangle", centerBelowChord: true, radius: "r", offsetRatio: 0.8 },
      };
    },
  },
  {
    id: "v6-cone-surface-volume",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 9);
      return {
        prompt: `The cone shown has radius 3x, height 4x, and slant height 5x. Its total surface area, including its base, is ${24 * t * t}π square centimeters. If its volume is kπ cubic centimeters, what is k? (The total surface area is πr² + πrℓ, where r is radius and ℓ is slant height.)`,
        answer: 12 * t ** 3,
        wrong: [36 * t ** 3, 9 * t * t, 4 * t],
        explanation: `Total surface area is π(3x)² + π(3x)(5x) = 24πx², so x = ${t}. The volume is (1/3)π(3x)²(4x) = 12πx³, giving k = ${12 * t ** 3}.`,
        figure: { kind: "cone", radius: "3x", height: "4x", slant: "5x" },
      };
    },
  },
  {
    id: "v6-inscribed-square-area",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 12);
      return {
        prompt: `A square is inscribed in the right triangle shown so that two sides of the square lie along the legs of the triangle. The legs have lengths ${3 * t} and ${4 * t}. If the area of the square is k/49 square units, what is k?`,
        answer: 144 * t * t,
        wrong: [12 * t * t, 144 * t, 49 * t * t],
        explanation: `For square side s, similar triangles give s/(${3 * t}) + s/(${4 * t}) = 1. Thus s = ${12 * t}/7, and its area is ${144 * t * t}/49.`,
        figure: { kind: "inscribed-square", vertical: 3 * t, base: 4 * t },
      };
    },
  },
];
