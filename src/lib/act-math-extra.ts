import type { ActMathFamily, ActDraft } from "./act-forms";

function item(prompt: string, value: number, distractors: number[], explanation: string): ActDraft {
  const wrong = [...new Set(distractors)].filter((n) => n !== value);
  if (wrong.length < 3 || ![value, ...wrong].every(Number.isSafeInteger)) throw Error(prompt);
  return {
    prompt,
    answer: String(value),
    wrong: wrong.slice(0, 3).map(String) as ActDraft["wrong"],
    explanation,
  };
}

export const ACT_MATH_EXTRA: ActMathFamily[] = [
  {
    id: "d-fence",
    level: 1,
    skill: "Intervals",
    make(r) {
      const n = r.int(8, 36),
        s = r.int(3, 8);
      return item(
        `A straight fence is ${n * s} feet long. A post stands at each end and posts are spaced every ${s} feet along the fence. How many posts are there?`,
        n + 1,
        [n, n - 1, n + 2],
        `Dividing the length by ${s} gives ${n} spaces. Count the starting post as well as the post after each space.`,
      );
    },
  },
  {
    id: "d-floor",
    level: 1,
    skill: "Rounding in context",
    make(r) {
      const k = r.int(5, 19),
        n = r.int(4, 26),
        left = r.int(1, k - 1);
      return item(
        `A museum can fit ${k} prints on each display panel. What is the fewest number of panels needed to exhibit all ${n * k + left} prints?`,
        n + 1,
        [n, n + 2, n + left + 2],
        `After filling ${n} panels, ${left} prints remain. Even a partly filled panel counts as one more panel.`,
      );
    },
  },
  {
    id: "d-error",
    level: 1,
    skill: "Measurement error",
    make(r) {
      const a = r.int(20, 70),
        b = r.int(1, 8);
      return item(
        `A sample has a recorded mass of ${a} grams. Its actual mass differs from that reading by at most ${b} grams. What is the range of possible masses, greatest minus least, in grams?`,
        2 * b,
        [b, a - b, a + b, a],
        `The endpoints are ${a - b} and ${a + b}. Subtracting the lower endpoint from the upper gives twice the error allowance.`,
      );
    },
  },
  {
    id: "d-weighted",
    level: 2,
    skill: "Weighted grades",
    make(r) {
      const a = r.int(66, 83),
        d = r.int(1, 5),
        b = a + 3 * d;
      return item(
        `A final grade is 75% coursework and 25% project. Lina’s coursework score is ${a}. What project score would give her a final grade of ${a + d}?`,
        a + 4 * d,
        [b, a + d, a + 2 * d],
        `Each point above ${a} on the project raises the final grade by one quarter of a point. A gain of ${d} requires ${4 * d} extra project points.`,
      );
    },
  },
  {
    id: "d-grid",
    level: 2,
    skill: "Coordinate reflections",
    make(r) {
      const x = r.int(2, 12),
        h = x + r.int(2, 15),
        y = r.int(2, 14);
      return item(
        `Point P(${x}, ${y}) is reflected across the vertical line x = ${h}. What is the sum of the coordinates of its image?`,
        2 * h - x + y,
        [h - x + y, 2 * h - x, x + y, 2 * h + x + y, 2 * h - x - y],
        `The image lies ${h - x} units to the right of x = ${h}. Its y-coordinate stays ${y}, so add ${y} to ${2 * h - x}.`,
      );
    },
  },
  {
    id: "d-tiles",
    level: 2,
    skill: "Border area",
    make(r) {
      const a = r.int(6, 22),
        b = r.int(6, 22);
      return item(
        `A rectangular mosaic is ${a} tiles wide and ${b} tiles tall. Only the outermost row on each side is blue. How many tiles are blue?`,
        2 * (a + b) - 4,
        [2 * (a + b), 2 * (a + b) - 8, a * b],
        `Count the top and bottom rows first. Each vertical side contributes another ${b - 2} tiles because both corners were already counted.`,
      );
    },
  },
  {
    id: "d-residue",
    level: 3,
    skill: "Remainders of powers",
    make(r) {
      const n = 4 * r.int(7, 80) + r.int(1, 4),
        b = r.pick([2, 3, 7, 8]),
        d = b ** (((n - 1) % 4) + 1) % 10;
      return item(
        `Let N be ${b} raised to the power ${n}. What is the remainder when 3N + 1 is divided by 10?`,
        (3 * d + 1) % 10,
        [d, (3 * d) % 10, (d + 1) % 10, (3 * d + 9) % 10, 0, 1, 2],
        `The units digit of powers of ${b} repeats every four exponents. Position ${((n - 1) % 4) + 1} gives ${d}. Use the last digit of 3(${d}) + 1.`,
      );
    },
  },
  {
    id: "d-tangent",
    level: 3,
    skill: "Tangency and intercepts",
    make(r) {
      const t = r.int(2, 16),
        c = t * t + r.int(2, 25);
      return item(
        `The line y = ${2 * t}x + k intersects the parabola y = x² + ${c} at exactly one point. What is the y-coordinate of that point?`,
        t * t + c,
        [c - t * t, t * t, 2 * t * t + c, c],
        `Equating the expressions and completing the square gives (x − ${t})² = k − ${c - t * t}. One solution requires x = ${t}. Substitute into the parabola to get ${t * t + c}.`,
      );
    },
  },
  {
    id: "d-inclusion",
    level: 3,
    skill: "Overlapping groups",
    make(r) {
      const a = r.int(9, 21),
        b = r.int(4, 18),
        both = r.int(3, 8),
        none = r.int(2, 7);
      return item(
        `Among ${a + b + both + none} students, ${a + both} take art, ${b + both} take music, and ${none} take neither. If two students are selected, one from each group taking exactly one subject, how many different pairs are possible?`,
        a * b,
        [(a + both) * (b + both), a + b, a * (b + both)],
        `The union has ${a + b + both} students. Subtracting that from the sum of the enrollments gives ${both} taking both. Multiply the ${a} art-only choices by the ${b} music-only choices.`,
      );
    },
  },
  {
    id: "d-matrix-count",
    level: 1,
    skill: "Matrix dimensions",
    make(r) {
      const m = r.int(3, 8),
        n = r.int(9, 18);
      return item(
        `How many entries are in a matrix with ${m} rows and ${n} columns?`,
        m * n,
        [m + n, n - m, 2 * (m + n), n],
        `Each of the ${m} rows contains ${n} entries, so multiply the two dimensions to count all entries.`,
      );
    },
  },
  {
    id: "d-complex-add",
    level: 1,
    skill: "Complex addition",
    make(r) {
      const a = r.int(3, 16),
        b = r.int(2, 12),
        c = r.int(1, 8);
      return item(
        `If (${a} + ${b + c}i) + (${a + 1} − ${b}i) = x + yi, where x and y are real, what is y?`,
        c,
        [-c, 2 * b + c, b + c],
        `Add the imaginary coefficients separately from the real parts. The coefficient of i is ${b + c} − ${b} = ${c}.`,
      );
    },
  },
  {
    id: "d-factorial",
    level: 1,
    skill: "Factorials",
    make(r) {
      const n = r.int(4, 25);
      return item(
        `For a positive integer n, n! is the product of the integers from 1 through n. What is ${n}! divided by ${n - 2}!?`,
        n * (n - 1),
        [n, n - 1, n * (n + 1)],
        `Cancel the factors from 1 through ${n - 2} in both products. The two remaining factors are ${n} and ${n - 1}.`,
      );
    },
  },
  {
    id: "d-vector",
    level: 1,
    skill: "Vector addition",
    make(r) {
      const a = r.int(2, 15),
        b = r.int(2, 9);
      return item(
        `Vectors u = ⟨${a + b}, 2⟩ and v = ⟨−${a}, 7⟩ are added. What is the first component of u + v?`,
        b,
        [2 * a + b, a + b, -b],
        `Add the first components without using the second components. This gives ${a + b} − ${a} = ${b}.`,
      );
    },
  },
  {
    id: "d-coterminal",
    level: 1,
    skill: "Coterminal angles",
    make(r) {
      const a = r.int(10, 85);
      return item(
        `An angle of ${360 + a}° is drawn in standard position. Which angle between 0° and 360° has the same terminal side, in degrees?`,
        a,
        [180 - a, 360 - a, 180 + a],
        `Remove one complete turn of 360 degrees. The remaining angle of ${a} degrees ends on the same ray.`,
      );
    },
  },
  {
    id: "d-set",
    level: 1,
    skill: "Set intersection",
    make(r) {
      const a = r.int(2, 13),
        b = a + r.int(4, 18),
        c = b + r.int(2, 5);
      return item(
        `Set S contains all integers from 1 through ${b}. Set T contains all integers from ${a} through ${c}. How many integers belong to both sets?`,
        b - a + 1,
        [b - a, b, c],
        `The common integers start at ${a} and end at ${b}. Include both endpoints by adding one to their difference.`,
      );
    },
  },
  {
    id: "d-scientific",
    level: 1,
    skill: "Scientific notation",
    make(r) {
      const a = r.int(3, 12),
        b = r.int(1, a - 1);
      return item(
        `If (2 × 10 to the power ${a}) times (3 × 10 to the power −${b}) equals 6 × 10 to the power n, what is n?`,
        a - b,
        [a + b, b - a, a],
        `The coefficients multiply to six. Adding the signed exponents gives ${a} + (−${b}), which equals ${a - b}.`,
      );
    },
  },
  {
    id: "d-matrix-sum",
    level: 2,
    skill: "Matrix addition",
    make(r) {
      const a = r.int(2, 11),
        b = r.int(1, 9),
        x = r.int(3, 19);
      return item(
        `Matrices A and B have the same dimensions. Their top left entries are x and ${b}, respectively. If the top left entry of ${a}A + B is ${a * x + b}, what is x?`,
        x,
        [a * x, x + b, a * x + b, a * x + b + 1],
        `Use corresponding entries to write ${a}x + ${b} = ${a * x + b}. Subtract ${b} and divide by ${a} to find x.`,
      );
    },
  },
  {
    id: "d-i-power",
    level: 2,
    skill: "Powers of i",
    make(r) {
      const n = r.int(2, 20),
        a = r.int(3, 18);
      return item(
        `Given that i² = −1, what real number equals ${a} times i raised to the power ${4 * n + 2}, plus 2?`,
        2 - a,
        [a + 2, -a, a - 2],
        `Every group of four factors of i has product 1. The two remaining factors give −1, so evaluate 2 − ${a}.`,
      );
    },
  },
];
