import type { ShapeFamily } from "./sat-style-math-families";

export const REASONING_MATH: ShapeFamily[] = [
  {
    id: "v5-absolute-two-branches",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(3, 12),
        t = r.int(2, 7),
        k = 2 * h + 3 * t;
      return {
        prompt: `The equation |2x − ${2 * h}| = x + ${k} has two real solutions. What is the sum of these solutions?`,
        answer: 4 * h + 2 * t,
        wrong: [4 * h + 3 * t, 2 * h + 2 * t, -t],
        explanation: `For x ≥ ${h}, solve 2x − ${2 * h} = x + ${k} to obtain x = ${4 * h + 3 * t}. For x < ${h}, solve ${2 * h} − 2x = x + ${k} to obtain x = ${-t}. Both satisfy their branch conditions, and their sum is ${4 * h + 2 * t}.`,
      };
    },
  },
  {
    id: "v5-rational-excluded-solution",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(3, 14);
      return {
        prompt: `For x ≠ ${a}, the equation (x² − ${a * a})/(x − ${a}) = k has no solution. What is the value of k?`,
        answer: 2 * a,
        wrong: [a, -a, 0],
        explanation: `Factoring gives x + ${a} = k, provided x ≠ ${a}. The only missing output is obtained by substituting the excluded input into this linear expression: k = ${2 * a}. For that k the candidate solution is excluded.`,
      };
    },
  },
  {
    id: "v5-offset-exponential",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(3, 9),
        b = r.int(2, 4),
        c = r.int(6, 20),
        y0 = a + c,
        y1 = a * b + c,
        y2 = a * b * b + c;
      return {
        prompt: `The function f is defined by f(t) = ab^t + c, where a, b, and c are positive constants and b > 1. If f(0) = ${y0}, f(1) = ${y1}, and f(2) = ${y2}, what is f(3)?`,
        answer: a * b ** 3 + c,
        wrong: [y2 * b, y2 + (y2 - y1), a * b ** 3],
        explanation: `The successive increases are ${y1 - y0} and ${y2 - y1}. Their ratio is b = ${b}, since the additive constant cancels. The next increase is ${b * (y2 - y1)}, giving f(3) = ${a * b ** 3 + c}.`,
      };
    },
  },
  {
    id: "v5-mean-two-unknown-frequencies",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const x = r.int(2, 6),
        t = r.int(1, 4),
        y = x + 2 * t,
        m = 2 * x,
        n = x + y + m,
        a = r.int(5, 15),
        mean = a + m + 2 * y;
      return {
        prompt: `The table describes a set of ${n} measurements with mean ${mean}. The frequencies p and q are positive integers. What is q?`,
        answer: y,
        wrong: [x, m, n - m],
        explanation: `The total gives p + q = ${n - m}. Subtract ${a} from every measurement: the new values are 0, ${n}, and ${2 * n}, with mean ${m + 2 * y}. Thus ${n}(${m}) + ${2 * n}q = ${n}(${m + 2 * y}), giving q = ${y}.`,
        figure: {
          kind: "table",
          title: "Measurements",
          columns: ["Value", "Frequency"],
          rows: [
            { label: String(a), values: ["p"] },
            { label: String(a + n), values: [m] },
            { label: String(a + 2 * n), values: ["q"] },
          ],
        },
      };
    },
  },
  {
    id: "v5-mean-removal-size",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const n = r.int(10, 26),
        d = r.int(2, 5),
        mean = 80,
        sum = 2 * mean - d * (n - 2),
        v1 = Math.floor(sum / 2) - r.int(1, 5),
        v2 = sum - v1;
      return {
        prompt: `A set of n measurements has mean ${mean}. When measurements of ${v1} and ${v2} are removed, the mean of the remaining measurements is ${mean + d}. How many measurements remain?`,
        answer: n - 2,
        wrong: [n, n + 2, (mean - v1) / d],
        explanation: `The original total is ${mean}n. Removing the two values gives ${mean}n − ${sum} = ${mean + d}(n − 2). Solving gives n = ${n}, leaving ${n - 2} measurements.`,
      };
    },
  },
  {
    id: "v5-translated-circle-tangent",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(2, 9),
        k = r.int(2, 9),
        radius = r.int(3, 12),
        center = 3 * h + 4 * k;
      return {
        prompt: `The circle (x − ${h})² + (y − ${k})² = ${radius * radius} is tangent to the line 3x + 4y = c. What is the greater possible value of c?`,
        answer: center + 5 * radius,
        wrong: [center + radius, center - 5 * radius, 5 * radius],
        explanation: `The circle has center (${h}, ${k}) and radius ${radius}. The distance from the center to the line is |${center} − c|/√(3² + 4²). Set this equal to ${radius}; the greater solution is c = ${center + 5 * radius}.`,
      };
    },
  },
  {
    id: "v5-tetrahedron-density",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const x = r.int(4, 12),
        density = r.int(2, 7);
      return {
        prompt: `A solid triangular pyramid has three mutually perpendicular edges meeting at one vertex, as shown. Their lengths are x, 2x, and 3x centimeters. The material has density ${density} grams per cubic centimeter, and the pyramid's mass is ${density * x ** 3} grams. What is the length, in centimeters, of its longest edge?`,
        answer: 3 * x,
        wrong: [x, x ** 3, 6 * x],
        explanation: `The perpendicular base edges give area x(2x)/2 = x², and the height is 3x. The volume is (1/3)x²(3x) = x³. Divide mass by density to get ${x ** 3}, so x = ${x} and the longest edge is ${3 * x}.`,
        figure: { kind: "right-tetrahedron", legs: ["x", "2x"], height: "3x" },
      };
    },
  },
  {
    id: "v5-incircle-from-triangle-area",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 9);
      return {
        prompt: `A circle is tangent to all three sides of the right triangle shown. The triangle has area ${30 * t * t} square units. If the circle's circumference is kπ units, what is k?`,
        answer: 4 * t,
        wrong: [2 * t, 5 * t, 13 * t],
        explanation: `The area is (5x)(12x)/2 = 30x², so x = ${t}. The hypotenuse is 13x by the Pythagorean theorem. Using equal tangent lengths, the inradius is (5x + 12x − 13x)/2 = 2x. Therefore the circumference is 4xπ, giving k = ${4 * t}.`,
        figure: {
          kind: "right-triangle",
          vertical: "5x",
          base: "12x",
          hypotenuse: "c",
          incircle: true,
        },
      };
    },
  },
  {
    id: "v5-frame-area-diagonal",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const l = r.int(10, 20),
        w = r.int(5, 9),
        t = r.int(1, 4),
        border = (l + 2 * t) * (w + 2 * t) - l * w,
        diagonal = (l + 2 * t) ** 2 + (w + 2 * t) ** 2;
      return {
        prompt: `A rectangular picture measures ${l} by ${w} centimeters. A frame of uniform width t surrounds it, adding ${border} square centimeters to the area. The outer dimensions are shown. What is the square of the outer rectangle's diagonal length, in square centimeters?`,
        answer: diagonal,
        wrong: [l * l + w * w, (l + 2 * t) * (w + 2 * t), diagonal + 4 * t * t],
        explanation: `The frame satisfies (${l} + 2t)(${w} + 2t) − ${l * w} = ${border}. Its positive solution is t = ${t}. The outer side lengths are ${l + 2 * t} and ${w + 2 * t}; the Pythagorean theorem gives diagonal squared ${diagonal}.`,
        figure: { kind: "rectangle", length: `${l} + 2t`, width: `${w} + 2t` },
      };
    },
  },
];
