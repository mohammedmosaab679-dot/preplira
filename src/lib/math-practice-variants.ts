import type { Difficulty, ExamQuestion } from "./exam-bank";

type Problem = [
  prompt: string,
  answer: number,
  distractors: [number, number, number],
  explanation: string,
];
type Family = {
  name: string;
  skill: string;
  difficulty: Difficulty;
  problem: (a: number, b: number) => Problem;
};

const families: Family[] = [
  {
    name: "solve",
    skill: "Algebra",
    difficulty: "foundation",
    problem: (a, b) => [
      `A machine adds ${a} to a number and then triples the result. Its output is ${3 * (a + b)}. What number went into the machine?`,
      b,
      [b + a, b + 2 * a, 3 * b],
      `Divide the output by 3 to get ${a + b}, then subtract ${a} to get ${b}.`,
    ],
  },
  {
    name: "intercept",
    skill: "Algebra",
    difficulty: "foundation",
    problem: (a, b) => [
      `A line passes through (2, ${2 * a + b}) and (5, ${5 * a + b}). What is its y-intercept?`,
      b,
      [b + a, b + 2 * a, b + 5 * a],
      `The slope is ${a}. Substitute the first point into y = ${a}x + c to get c = ${b}.`,
    ],
  },
  {
    name: "unit-cost",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "foundation",
    problem: (a, b) => [
      `A ${a}-liter container of paint costs ${a * b} dollars. At that unit price, how many dollars does a 6-liter container cost?`,
      6 * b,
      [5 * b, 7 * b, 8 * b],
      `Divide the price by ${a} to find ${b} dollars per liter, then multiply by 6.`,
    ],
  },
  {
    name: "percent",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "foundation",
    problem: (a, b) => [
      `Of the ${100 * a} cards in a collection, ${b}% have a blue border. How many cards have a blue border?`,
      a * b,
      [a * b + a, a * b + b, 100 * a],
      `Multiply ${100 * a} by ${b}/100 to get ${a * b}.`,
    ],
  },
  {
    name: "rectangle",
    skill: "Geometry and Trigonometry",
    difficulty: "foundation",
    problem: (a, b) => [
      `A rectangle is ${a} meters wide and ${a + b} meters long. What is the area, in square meters?`,
      a * (a + b),
      [a * (a + b) + a, a * (a + b) - a, 2 * a * (a + b)],
      `Area is width times length: ${a} × ${a + b}.`,
    ],
  },
  {
    name: "evaluate",
    skill: "Advanced Math",
    difficulty: "foundation",
    problem: (a, b) => [
      `The function f is defined by f(x) = x² + ${a}x + ${b}. What is f(2)?`,
      4 + 2 * a + b,
      [2 + 2 * a + b, 4 + a + b, 4 + 2 * a + 2 * b],
      `Substitute 2 for x in both terms containing x. Add 4, ${2 * a}, and ${b}.`,
    ],
  },
  {
    name: "mean",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "standard",
    problem: (a, b) => [
      `Four measurements have a mean of ${a + b}. A fifth measurement of ${a + 6 * b} is added. What is the new mean?`,
      a + 2 * b,
      [a + b, a + 3 * b, a + 6 * b],
      `The original sum is ${4 * (a + b)}. Add ${a + 6 * b} and divide the total by 5.`,
    ],
  },
  {
    name: "system",
    skill: "Algebra",
    difficulty: "standard",
    problem: (a, b) => [
      `At a venue, ${a + b} tickets were sold. Adult tickets cost 13 dollars and student tickets cost 8 dollars. Revenue was ${13 * a + 8 * b} dollars. How many student tickets were sold?`,
      b,
      [b + a, b + 2, b + 2 * a],
      `All adult tickets would yield ${13 * (a + b)} dollars. Each student ticket reduces revenue by 5 dollars. Divide the difference by 5.`,
    ],
  },
  {
    name: "similar",
    skill: "Geometry and Trigonometry",
    difficulty: "standard",
    problem: (a, b) => [
      `The areas of two similar polygons are ${a * (a + b)} and ${9 * a * (a + b)} square centimeters. The smaller polygon has a side of length ${a} centimeters. How long is the corresponding larger side?`,
      3 * a,
      [a, 6 * a, 9 * a],
      `The area ratio is 9, so the side-length ratio is √9 = 3. Multiply the smaller side by 3.`,
    ],
  },
  {
    name: "vertex",
    skill: "Advanced Math",
    difficulty: "standard",
    problem: (a, b) => [
      `For all real x, h(x) = 3(x − ${a})² + ${b}. What is the smallest possible value of h(x + 2)?`,
      b,
      [b + 2, b + 3, b + 12],
      `The square remains nonnegative after the shift and equals zero when x = ${a - 2}. The minimum is ${b}.`,
    ],
  },
  {
    name: "root-product",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `The graph of y = x² − ${2 * a + b}x + ${a * (a + b) - 7} intersects the horizontal line y = −7 at points with x-coordinates r and s. What is the value of r² + s²?`,
      a * a + (a + b) ** 2,
      [(2 * a + b) ** 2, a * a + (a + b) ** 2 + 14, a * (a + b)],
      `At y = −7, r + s = ${2 * a + b} and rs = ${a * (a + b)}. Compute (r + s)² − 2rs.`,
    ],
  },
  {
    name: "tangent-parameter",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `For what value of k will the line y = ${2 * a}x + k intersect the parabola y = x² + ${a * a + b} at exactly one point?`,
      b,
      [b + a, b + a * a, b - a * a],
      `Equate the expressions and complete the square: (x − ${a})² = k − ${b}. Exactly one solution requires k = ${b}.`,
    ],
  },
  {
    name: "inverse-shift",
    skill: "Algebra",
    difficulty: "advanced",
    problem: (a, b) => [
      `For a linear function f, f(1) = ${a + b} and f(4) = ${4 * a + b}. If f(g(x)) = x − ${b} for every x, what is g(${7 * a + 2 * b})?`,
      7,
      [5, 6, 8],
      `The slope of f is ${a}, giving f(t) = ${a}t + ${b}. Set ${a}g(x) + ${b} = x − ${b}, then substitute the given x.`,
    ],
  },
  {
    name: "exponential-crossing",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `The functions f and g are defined by f(t) = ${a} · 4ᵗ and g(t) = ${4 * a} · 2ᵗ + ${b}. For what value of t does f(t) = g(t) − ${b}?`,
      2,
      [1, 3, 4],
      `After subtracting the constant and canceling ${a} · 2ᵗ, the equation becomes 2ᵗ = 4.`,
    ],
  },
  {
    name: "circle-tangent",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    problem: (a, b) => [
      `A circle is given by (x − ${a})² + (y − ${b})² = 25. The tangent at (${a + 3}, ${b + 4}) meets the x-axis at (p, 0). What is 3p?`,
      3 * a + 4 * b + 25,
      [3 * a + 4 * b + 9, 3 * a + 4 * b + 16, 3 * a + 4 * b],
      `A radius to the point has direction (3, 4), so the tangent satisfies 3(x − ${a}) + 4(y − ${b}) = 25. Substitute y = 0.`,
    ],
  },
  {
    name: "parameter-system",
    skill: "Algebra",
    difficulty: "advanced",
    problem: (a, b) => [
      `The lines ${a}x + ${b}y = 11 and ${3 * a}x + ky = 15 share no points. What is k?`,
      3 * b,
      [2 * b, 4 * b, 5 * b],
      `For parallel lines the second left side must be 3 times the first. The right sides, 15 and 33 after scaling, are unequal.`,
    ],
  },
  {
    name: "removed-sample",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "advanced",
    problem: (a, b) => [
      `In a data set of ${a + 5} values, the mean is ${3 * b}. After the largest value is removed, the mean of the remaining values is ${2 * b}. How much greater than the original mean is the removed value?`,
      (a + 4) * b,
      [(a + 3) * b, (a + 5) * b, (a + 6) * b],
      `Subtract the new total from the original total, then subtract the original mean. The resulting difference is (${a + 5} − 1) × ${b}.`,
    ],
  },
  {
    name: "minimum-distance",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `A point P moves along the line y = ${b}. The sum of the squared distances from P to (${a}, 0) and (${a + 8}, 0) is minimized when P has x-coordinate k. What is the minimum sum?`,
      32 + 2 * b * b,
      [64 + 2 * b * b, 32 + b * b, 16 + 2 * b * b],
      `Minimize (x − ${a})² + (x − ${a + 8})² at their midpoint, x = ${a + 4}. Each squared distance is 16 + ${b}².`,
    ],
  },
  {
    name: "composition",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `Let f(x) = ${a}x − ${b} and g(x) = x². The equation g(f(x)) = ${4 * a * a} has two real solutions r and s. What is |r − s|?`,
      4,
      [2, 6, 8],
      `Solve ${a}x − ${b} = ±${2 * a}. The two x-values are ${b}/${a} − 2 and ${b}/${a} + 2.`,
    ],
  },
  {
    name: "circle-chord",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    problem: (a, b) => [
      `A circle centered at (${a}, ${b}) has a chord with endpoints (${a - 3}, ${b + 4}) and (${a + 3}, ${b + 4}). A second line is parallel to the chord and twice as far from the center. How many points does the line share with the circle?`,
      0,
      [1, 2, 3],
      `The radius is √(3² + 4²) = 5. The first chord is 4 units from the center and the other line would be 8 units away, outside the circle.`,
    ],
  },
  {
    name: "weighted-percent",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "advanced",
    problem: (a, b) => [
      `A program has ${100 * a} returning students and ${50 * a} new students. The attendance rate for returning students is ${3 * b}%, and the attendance rate across both groups is ${4 * b}%. What was the attendance rate, in percent, for new students?`,
      6 * b,
      [3 * b, 4 * b, 5 * b],
      `Returning students are two-thirds of the total. Solve (2 × ${3 * b} + r)/3 = ${4 * b}, which gives r = ${6 * b}.`,
    ],
  },
  {
    name: "rational-root",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `If (x² − ${2 * a}x + ${a * a})/(x − ${a}) = ${b}, what is the value of x² − ${2 * a}x?`,
      b * b - a * a,
      [b * b + a * a, b * b, (a + b) ** 2],
      `For x ≠ ${a}, the quotient simplifies to x − ${a}. Square x − ${a} = ${b}, then subtract ${a}².`,
    ],
  },
  {
    name: "opposite-roots",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `The x-intercepts of y = (x − ${a})(x + ${b}) − k are opposites after the graph is shifted left by (${a} − ${b})/2. If the new intercepts are 5 units apart, what is 4k?`,
      25 - (a + b) ** 2,
      [25 + (a + b) ** 2, -((a + b) ** 2), 100 - (a + b) ** 2],
      `The original root separation also equals 5. Completing the square gives the squared separation as (${a} + ${b})² + 4k. Set this equal to 25.`,
    ],
  },
  {
    name: "right-triangle-area",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    problem: (a, b) => [
      `A right triangle has legs ${3 * a} and ${4 * a}. A second right triangle is similar to the first and has an area of ${6 * b * b}. What is the difference between their hypotenuse lengths, taking the absolute value?`,
      5 * Math.abs(a - b),
      [5 * (a + b), 5 * Math.abs(a - b) + 1, 5 * Math.abs(a - b) + 2],
      `The hypotenuse of the first triangle is ${5 * a}. The second is a 3–4–5 triangle scaled by ${b} because its area is 6 × ${b}².`,
    ],
  },
  {
    name: "slope-area",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    problem: (a, b) => [
      `The line y = −${a}x + ${2 * a * b} meets the coordinate axes, forming a triangle with the origin. A parallel line with positive intercepts forms a triangle with one-quarter of that area. What is the new line's y-intercept?`,
      a * b,
      [2 * a * b, 3 * a * b, 4 * a * b],
      `Parallel lines give similar intercept triangles. One-quarter the area means one-half the intercept lengths.`,
    ],
  },
  {
    name: "mixture",
    skill: "Algebra",
    difficulty: "advanced",
    problem: (a, b) => [
      `A ${5 * a}-liter solution is ${2 * b}% concentrate. Some solution is drained and replaced with the same volume of pure water. The final concentration is ${b}%. How many liters were drained?`,
      2.5 * a,
      [a, 2 * a, 3 * a],
      `Replacing with pure water adds zero concentrate. To halve the concentration at the same volume, half the original solution must be removed.`,
    ],
  },
  {
    name: "range-quadratic",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `For h(t) = (t − ${a})² − ${b}, the domain is ${a - 3} ≤ t ≤ ${a + 5}. What is the difference between the maximum and minimum values of h on this interval?`,
      25,
      [9, 16, 34],
      `The smallest value occurs at the vertex; the largest occurs at the endpoint 5 units from the vertex. The increase is 5².`,
    ],
  },
  {
    name: "area-rate",
    skill: "Advanced Math",
    difficulty: "advanced",
    problem: (a, b) => [
      `A rectangular poster measures ${a} by ${a + b} centimeters. Its width increases by 4 and its length decreases by 2. How many square centimeters greater is the new area?`,
      2 * a + 4 * b - 8,
      [2 * a + 4 * b, 2 * a + 4 * b + 8, 2 * a + 4 * b + 16],
      `Subtract the old area from (${a} + 4)(${a + b} − 2). The change is 4 × ${a + b} − 2 × ${a} − 8.`,
    ],
  },
  {
    name: "ratio-set",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "advanced",
    problem: (a, b) => [
      `A box has ${a} red and ${b} green tiles. After ${2 * a} red tiles are added, the probability of drawing green is p. If all those extra red tiles are replaced with green ones, the probability becomes q. What is the value of (q − p)(3 × ${a} + ${b})?`,
      2 * a,
      [a, 3 * a, 4 * a],
      `Both boxes contain ${3 * a + b} tiles, but the second box has ${2 * a} more green tiles. Cancel the common denominator.`,
    ],
  },
  {
    name: "two-period-growth",
    skill: "Problem-Solving and Data Analysis",
    difficulty: "advanced",
    problem: (a, b) => [
      `An investment of ${100 * a} dollars grows by ${b}% in the first period, then declines by ${b}% in the second. In dollars, how much lower is its final value than its starting value?`,
      (a * b * b) / 100,
      [(a * b) / 100, (a * b * b) / 50, a * b],
      `Multiply the factors (1 + ${b}/100)(1 − ${b}/100). The loss is ${100 * a} × (${b}/100)².`,
    ],
  },
  {
    name: "ratio-linear",
    skill: "Algebra",
    difficulty: "advanced",
    problem: (a, b) => [
      `Machine A already processed ${a} parts and processes ${b} more per minute. Machine B already processed ${a + b} parts and processes ${2 * b} more per minute. How many minutes elapse before B has processed exactly twice as many parts as A if B instead starts with ${2 * a + b} parts and processes ${b} more per minute?`,
      1,
      [2, 3, 4],
      `Using B's revised values, solve ${2 * a + b} + ${b}t = 2(${a} + ${b}t). This reduces to ${b}t = ${b}.`,
    ],
  },
  {
    name: "parallel-chords",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    problem: (a, b) => [
      `A circle of radius ${5 * a} is centered at (0, ${b}). The horizontal chord above the center has length ${8 * a}. What is the y-coordinate of this chord?`,
      b + 3 * a,
      [b + 4 * a, b + 5 * a, b - 3 * a],
      `Half the chord is ${4 * a}. The vertical distance from the center to the chord is √((${5 * a})² − (${4 * a})²) = ${3 * a}.`,
    ],
  },
];

export function mathVariantParameters(index: number) {
  return [5 + (index % 16), 3 + Math.floor(index / 16)] as const;
}

export function buildMathVariants(): ExamQuestion[] {
  return families.flatMap(({ name, skill, difficulty, problem }, familyIndex) =>
    Array.from({ length: 160 }, (_, index) => {
      const [a, b] = mathVariantParameters(index);
      const [prompt, answer, distractors, explanation] = problem(a, b);
      const correctIndex = (index + familyIndex) % 4;
      const options = distractors.filter((n, i) => n !== answer && distractors.indexOf(n) === i);
      // Keep four distinct answer choices if a distractor coincides for a parameter pair.
      for (let delta = 1; options.length < 3; delta++) {
        if (!options.includes(answer + delta)) options.push(answer + delta);
      }
      options.splice(correctIndex, 0, answer);
      const numeric = index % 5 === 0;
      return {
        id: `variant-math-${name}-${index + 1}`,
        section: "math" as const,
        skill,
        difficulty,
        passage: "",
        prompt,
        choices: numeric ? [] : options.map(String),
        answer: String(numeric ? answer : correctIndex),
        explanation,
        input: numeric ? ("number" as const) : ("choice" as const),
      };
    }),
  );
}

export const mathVariantFamily = (id: string) => id.replace(/-\d+$/, "");
