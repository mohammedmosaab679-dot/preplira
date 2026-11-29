import { GRAPHING_CHALLENGE_FAMILIES } from "./graphing-challenge-families";
import type { ExamQuestion } from "./exam-bank";
import {
  mathFamilyId,
  mathFormNumber,
  mathGeometryCount,
  mathHash,
  mathPaperQuestions,
} from "./varied-math";

type Level = "medium" | "hard" | "very-hard";
type Problem = [
  prompt: string,
  answer: number,
  wrong: [number, number, number],
  explanation: string,
];
export type Family = {
  id: string;
  level: Level;
  skill: string;
  graphing?: true;
  recent?: true;
  introduced?: 9 | 10;
  create: (a: number, b: number) => Problem;
};

const geo = "Geometry and Trigonometry";
const algebra = "Algebra";
const advanced = "Advanced Math";
const data = "Problem-Solving and Data Analysis";
const tenth = (n: number) => Math.round(n * 10) / 10;

export function deliveryFrequency(a: number, b: number) {
  return [
    [a, b],
    [a + 2, b + 1],
    [a + 4, 2 * b + 2],
    [a + 6, b + 3],
    [a + 10, 3],
  ] as const;
}

function crossing(f: (x: number) => number, left: number, right: number) {
  const sign = Math.sign(f(left));
  for (let i = 0; i < 44; i++) {
    const mid = (left + right) / 2;
    if (Math.sign(f(mid)) === sign) left = mid;
    else right = mid;
  }
  return (left + right) / 2;
}

const families: Family[] = [
  {
    id: "frustum",
    level: "very-hard",
    skill: geo,
    create: (a, b) => {
      const outer = a + 3,
        inner = outer - 1;
      const answer = b * (outer ** 3 - inner ** 3);
      return [
        `A right circular cone is cut by a plane parallel to its base. The remaining solid is ${b} inches high, with a top radius of ${inner} inches and a base radius of ${outer} inches. If the remaining solid has volume V cubic inches, what is 3V/π?`,
        answer,
        [b * outer ** 2, b * (outer ** 2 - inner ** 2), answer / 3],
        `In an axial cross-section the radii grow 1 inch every ${b} inches of height. The original cone and the removed cone therefore have heights ${outer * b} and ${inner * b}. Subtract their volumes and multiply by 3/π, giving ${b}(${outer}³ − ${inner}³) = ${answer}.`,
      ];
    },
  },
  {
    id: "inscribed-circle",
    level: "very-hard",
    skill: geo,
    create: (a, b) => {
      const x = 2 * a * b,
        y = (a + b) ** 2 - b ** 2,
        z = (a + b) ** 2 + b ** 2;
      const leg = x + 2 * b * b;
      const r = (leg + y - z) / 2;
      const area = (leg * y) / 2;
      return [
        `A right triangle has area ${area} square units. A circle of radius ${r} is tangent to all three sides inside the triangle. What is the length of the triangle’s hypotenuse?`,
        z,
        [area / r, leg + y, z - r],
        `Connecting the incenter to the three vertices shows that the area is the inradius times the semiperimeter. The tangency lengths on the right-angle legs give L₁ + L₂ = c + 2r. Thus the semiperimeter is c + r, so c = ${area}/${r} − ${r} = ${z}.`,
      ];
    },
  },
  {
    id: "nonlinear-chords",
    level: "very-hard",
    skill: geo,
    create: (a, b) => {
      const r = a + b + 5;
      const p = a + 1,
        q = a + b + 1;
      const height = Math.sqrt(r ** 2 - p ** 2) + Math.sqrt(r ** 2 - q ** 2);
      const answer = tenth((p + q) * height);
      return [
        `In a circle of radius ${r}, two parallel chords have lengths ${2 * p} and ${2 * q} and lie on opposite sides of the center. Their four endpoints form a trapezoid whose parallel sides are the chords. What is the trapezoid’s area, to the nearest tenth of a square unit?`,
        answer,
        [
          tenth(answer / 2),
          tenth((p + q) * (2 * r)),
          tenth((p + q) * (Math.sqrt(r ** 2 - p ** 2) - Math.sqrt(r ** 2 - q ** 2))),
        ],
        `The perpendicular from the center bisects each chord. The Pythagorean theorem gives distances √(${r}² − ${p}²) and √(${r}² − ${q}²). Add them to get the height, multiply by the mean of the chord lengths, and round at the end.`,
      ];
    },
  },
  {
    id: "cubic-level",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    create: (a, b) => {
      const p = a + 9,
        q = b - 1;
      const f = (x: number) => x ** 3 - p * x - q;
      const left = crossing(f, -8, -2),
        right = crossing(f, 2, 8);
      const answer = tenth(right - left);
      return [
        `The graphs of y = x³ − ${p}x + ${a} and y = ${a + q} intersect at three points. What is the horizontal distance between the leftmost and rightmost intersections, to the nearest tenth?`,
        answer,
        [tenth(right), tenth(Math.abs(left)), tenth(right + Math.abs(left) / 2)],
        `In Desmos, graph y = x^3 - ${p}x + ${a} and y = ${a + q}. The outer x-coordinates are about ${left.toFixed(4)} and ${right.toFixed(4)}. Subtract the smaller from the larger before rounding.`,
      ];
    },
  },
  {
    id: "radical-window",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    create: (a, b) => {
      const k = a + b + 9;
      const slope = (a + 2) / 10;
      const g = (x: number) => Math.sqrt(k ** 2 - x ** 2) - (slope * x + b);
      const left = g(-k) >= 0 ? -k : crossing(g, -k, 0),
        right = crossing(g, 0, k);
      const answer = tenth(right - left);
      return [
        `A scan records the area in which √(${k ** 2} − x²) ≥ ${slope}x + ${b} and −${k} ≤ x ≤ ${k}. What is the length of the set of x-values that satisfies these conditions, to the nearest tenth?`,
        answer,
        [tenth(right), tenth(Math.abs(left)), tenth(2 * k)],
        `Graph the upper semicircle y = sqrt(${k ** 2} - x^2) and line y = ${slope}x + ${b} in Desmos. The qualifying interval runs from ${left.toFixed(4)} to ${right.toFixed(4)}. If the line goes below zero at the left edge, the interval starts at the semicircle’s domain boundary instead of an intersection.`,
      ];
    },
  },
  {
    id: "parabola-root-squares",
    level: "very-hard",
    skill: advanced,
    create: (a, b) => {
      const shift = a + b;
      const center = shift + b;
      const sumSquares = 2 * center ** 2 + 8 * a ** 2;
      const c = a + center ** 2 - 4 * a ** 2;
      return [
        `The parabola y = x² − ${2 * shift}x + k intersects the line y = ${2 * b}x + ${a} at points with x-coordinates r and t. If r² + t² = ${sumSquares}, what is k?`,
        c,
        [c - a, c + 4 * a ** 2, c - 4 * a ** 2],
        `Equating the graphs gives x² − ${2 * center}x + (k − ${a}) = 0. The roots sum to ${2 * center}, so 2rt = (${2 * center})² − ${sumSquares}. The product rt equals k − ${a}; add ${a} after dividing by 2.`,
      ];
    },
  },
  {
    id: "quadratic-regression",
    level: "very-hard",
    skill: data,
    graphing: true,
    create: (a, b) => {
      const samples = [-1, 3, -3, 1].map((error, index) => {
        const x = index + 1;
        const y = a * x ** 2 + b * x + 11 + error;
        return `(${x}, ${y})`;
      });
      const answer = 25 * a + 5 * b + 11;
      return [
        `A quadratic model of the form y = Ax² + Bx + C is fitted to the points ${samples.join(", ")} using least-squares regression. What does this model predict for y when x = 5? Round to the nearest whole number.`,
        answer,
        [answer - 3, answer + 3, answer + b],
        `Enter the points in a Desmos table. Use y_1 ~ A x_1^2 + B x_1 + C. The fitted coefficients are A = ${a}, B = ${b}, and C = 11. Evaluating at x = 5 gives ${answer}.`,
      ];
    },
  },
  {
    id: "two-step-replacement",
    level: "very-hard",
    skill: algebra,
    create: (a, b) => {
      const volume = 25 * a,
        removed = 5 * a,
        loss = b;
      const units = 15 * a + removed;
      const endVolume = volume - loss;
      return [
        `A tank holds ${volume} liters of solution that is 60% concentrate by volume. The operator removes some solution and replaces it with an equal volume of pure concentrate. Then ${loss} liters of water evaporate, leaving all of the concentrate in the tank. The final ratio of concentrate to total volume is ${units - 3 * a}:${endVolume}. How many liters of solution did the operator remove?`,
        removed,
        [removed + loss, 2 * removed, 3 * a],
        `The final volume is ${endVolume}, so the amount of concentrate is ${units - 3 * a} liters. Each liter removed and replaced adds 1 − 0.60 = 0.40 liter of concentrate, starting from ${15 * a} liters. Solve ${15 * a} + 0.40x = ${units - 3 * a}.`,
      ];
    },
  },
  {
    id: "inscribed-rectangle",
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const width = a + b,
        length = width + a + 1,
        diameterSquared = width ** 2 + length ** 2;
      return [
        `A rectangle is inscribed in a circle, and all four vertices lie on the circle. The circle’s area is ${diameterSquared}π/4 square units. The rectangle’s length exceeds its width by ${a + 1} units. What is the rectangle’s area?`,
        length * width,
        [diameterSquared, 2 * length * width, length * width - width],
        `The rectangle’s diagonal is the circle’s diameter, so L² + W² = ${diameterSquared}. Subtract (L − W)² = ${(a + 1) ** 2}; the result is 2LW = ${2 * length * width}.`,
      ];
    },
  },
  {
    id: "rotated-dilation",
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const short = 3 * a,
        long = 4 * a,
        length = 5 * a;
      return [
        `A right triangle has leg lengths ${short} and ${long}. A similar triangle has a perimeter ${12 * b} units greater than the perimeter of the first. The similar triangle is then rotated. What is the altitude from its right angle to its hypotenuse?`,
        2.4 * (a + b),
        [2.4 * b, 3 * (a + b), 2.4 * a],
        `The first hypotenuse is ${length} and its perimeter is ${12 * a}; the enlarged triangle has sides 3, 4, and 5 times ${a + b}. Equate the two expressions for area: (leg × leg)/2 and (hypotenuse × altitude)/2.`,
      ];
    },
  },
  {
    id: "sector-change",
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const radius = a + b + 2,
        inner = a + 2,
        angle = 30 + 10 * b;
      const answer = ((radius ** 2 - inner ** 2) * angle) / 180;
      return [
        `The larger of two concentric circles has circumference ${2 * radius}π. The smaller radius is ${b} units less than the larger radius. Two rays from the center form a ${angle}° angle. Between the circles and inside that angle, the shaded region has area A. What is 2A/π, rounded to the nearest tenth?`,
        tenth(answer),
        [tenth(answer / 2), tenth(2 * answer), tenth((angle * (radius - inner) ** 2) / 180)],
        `The two radii are ${radius} and ${inner}. Subtract the two full circle areas, then take ${angle}/360 of that difference. Multiplying the result by 2/π gives ${angle}/180 × (${radius}² − ${inner}²).`,
      ];
    },
  },
  {
    id: "slope-constrained-chord",
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const k = a + 5,
        radius = Math.sqrt(k ** 2 + b ** 2);
      const y = 2 * a + b;
      return [
        `The circle x² + (y − ${2 * a})² = ${k ** 2 + b ** 2} intersects the line y = ${y} at points P and Q. The chord PQ is one side of a triangle whose third vertex is the lowest point on the circle. What is the area of this triangle to the nearest tenth?`,
        tenth(k * (radius + b)),
        [tenth(k * radius), tenth(2 * k * (radius + b)), tenth(k * (radius - b))],
        `The chord is ${b} above the center and its half-length is √(${k ** 2 + b ** 2} − ${b}²) = ${k}. The altitude from the bottom of the circle to the chord is the radius plus ${b}. Multiply this altitude by half the chord length.`,
      ];
    },
  },
  {
    id: "rational-break-even",
    level: "hard",
    skill: advanced,
    graphing: true,
    create: (a, b) => {
      const total = 43 + 5 * a + b;
      const c = a + 2,
        d = b + 3;
      const gap = (t: number) => total / (t + 2) + c - (0.7 * t + d);
      const answer = tenth(crossing(gap, 0, 50));
      return [
        `For t ≥ 0, the costs in dollars per unit of two plans are modeled by A(t) = ${c} + ${total}/(t + 2) and B(t) = 0.7t + ${d}. At what value of t do the costs match? Round to the nearest tenth.`,
        answer,
        [tenth(answer + 2), tenth(answer + 0.5), tenth(answer - 1)],
        `Graph y = ${c} + ${total}/(x + 2) and y = 0.7x + ${d} together in Desmos. Over x ≥ 0, the first decreases and the second increases, so there is exactly one intersection. Its x-coordinate rounds to ${answer}.`,
      ];
    },
  },
  {
    id: "quadratic-budget-window",
    level: "hard",
    skill: advanced,
    graphing: true,
    create: (a, b) => {
      const peak = (a + 4) ** 2 + b + 4;
      const x0 = a + 4;
      const f = (x: number) => peak - (x - x0) ** 2 - (b + 8 + 1.3 * x);
      const left = crossing(f, 0, x0),
        right = crossing(f, x0, 2 * x0);
      const answer = tenth(right - left);
      return [
        `For an event, projected revenue is R(x) = ${peak} − (x − ${x0})² and projected cost is C(x) = ${b + 8} + 1.3x. For a continuous interval of nonnegative x, revenue is at least as large as cost. What is the length of that interval, rounded to the nearest tenth?`,
        answer,
        [tenth(right), tenth(left), tenth(right - left + 1)],
        `Graph both functions in Desmos. The revenue curve is on or above the cost line from x ≈ ${left.toFixed(4)} to x ≈ ${right.toFixed(4)}. Subtract these boundary values, then round.`,
      ];
    },
  },
  {
    id: "conditional-reversal",
    level: "hard",
    skill: data,
    create: (a, b) => {
      const p = a + 5,
        q = b + 8;
      return [
        `In a survey, ${p + q} of the respondents ride the bus at least once a week. Of these riders, ${p} buy a monthly pass. Another ${p} respondents buy a monthly pass but ride the bus less than once a week. If there are ${2 * (p + q)} respondents in total, what percentage of respondents without a monthly pass ride the bus at least once a week?`,
        50,
        [tenth((100 * q) / (p + q)), tenth((100 * p) / (p + q)), 25],
        `There are ${2 * (p + q)} − ${2 * p} = ${2 * q} non-pass holders. Of those, ${q} are weekly riders. The denominator is the group without a pass, so the percentage is 50%.`,
      ];
    },
  },
  {
    id: "intercepts-comparison",
    level: "hard",
    skill: algebra,
    create: (a, b) => {
      const x = a + b,
        y = 3 * x;
      return [
        `Two lines in the xy-plane have slopes −3 and 1. The first has x-intercept ${x} and the second has y-intercept ${y - 4 * a}. For the intersection point (p, q), what is p + q?`,
        a + y - 3 * a,
        [a + y, y - 3 * a, a + y - 4 * a],
        `The equations are y = −3x + ${y} and y = x + ${y - 4 * a}. Set them equal to find x = ${a}, then compute y = ${y - 3 * a} and add the coordinates.`,
      ];
    },
  },
  {
    id: "print-shop-break-even",
    level: "hard",
    skill: algebra,
    create: (a, b) => {
      const setup = 3 * b + 5;
      const firstRate = a + 6;
      const secondRate = a + 2;
      const equalOrder = a + b + 5;
      const smallerOrder = b + 5;
      const secondSetup = setup + (firstRate - secondRate) * equalOrder;
      const answer = secondSetup + secondRate * smallerOrder;
      return [
        `A community center receives quotes from two print shops. The first charges a setup fee of ${setup} dollars and ${firstRate} dollars per poster. The second has a different setup fee and charges ${secondRate} dollars per poster. The quotes are equal for an order of ${equalOrder} posters. How much does the second shop charge for ${smallerOrder} posters?`,
        answer,
        [setup + secondRate * smallerOrder, secondSetup + firstRate * smallerOrder, answer + 4 * a],
        `At ${equalOrder} posters the second shop saves 4 dollars per poster, so its setup fee is ${setup} + 4 × ${equalOrder} = ${secondSetup} dollars. Add ${secondRate} × ${smallerOrder} to get ${answer} dollars.`,
      ];
    },
  },
  {
    id: "panel-area-difference",
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const height = b + 4;
      const width = 2 * a + b;
      const answer = b * height;
      return [
        `A rectangular panel is ${width} centimeters wide and ${height} centimeters high. A point on its top edge is ${a} centimeters from the left corner. Segments join this point to both bottom corners, dividing the panel into three triangles. What is twice the positive difference, in square centimeters, between the areas of the two triangles whose bases lie along the top edge?`,
        answer,
        [answer / 2, width * height, (width - a) * height],
        `The outer triangles have bases ${a} and ${width - a} along the top edge. Each has height ${height}. Twice the difference between their areas is (${width - a} − ${a}) × ${height} = ${answer}.`,
      ];
    },
  },

  {
    id: "parallel-equivalent",
    level: "medium",
    skill: algebra,
    create: (a, b) => [
      `A line through (${a}, ${b}) and (${a + 4}, ${b + 6}) is parallel to the graph of 3x + ky = 12. What is k?`,
      -2,
      [2, -3, 3],
      "The slope through the points is 6/4 = 3/2. The slope of the second line is −3/k. Equate the slopes to find k = −2.",
    ],
  },
  {
    id: "target-average",
    level: "medium",
    skill: data,
    create: (a, b) => [
      `A lab recorded ${a} values with a mean of ${b + 18}. Two more values are added to the set. If the mean of all ${a + 2} values is ${b + 20}, what is the mean of the two new values?`,
      a + b + 20,
      [a + b + 18, 2 * (a + b + 20), b + 22],
      `Subtract the first total, ${a * (b + 18)}, from the final total, ${(a + 2) * (b + 20)}. Divide this difference by 2.`,
    ],
  },
  {
    id: "price-reversal",
    level: "medium",
    skill: data,
    create: (a, b) => {
      const price = 20 * (a + b),
        discount = 5 * b,
        tag = (a + b) * (20 - b);
      return [
        `A retailer marks down a price by ${discount}%. During checkout, a fee of ${a} dollars is added to the discounted price, making the total ${tag + a} dollars. What was the original price in dollars?`,
        price,
        [price + a, price - a, tag],
        `Subtract the fee, leaving ${tag}. This is ${100 - discount}% of the original price.`,
      ];
    },
  },
  {
    id: "intersection-shift",
    level: "medium",
    skill: algebra,
    create: (a, b) => [
      `The two lines y = ${a + 1}x + ${b} and y = ${a}x + ${3 * b} intersect at (p, q). The second line is shifted up by ${a} units. By how much does the x-coordinate of their intersection increase?`,
      a,
      [b, a + b, 2 * a],
      `Equating the original equations gives x = ${2 * b}. Adding ${a} to the second intercept increases that x-value by ${a}.`,
    ],
  },
  {
    id: "service-plan-domain",
    level: "medium",
    skill: algebra,
    create: (a, b) => [
      `A service costs ${a + 1} dollars per visit plus a one-time fee of ${b} dollars. A competing service costs ${a + 3} dollars per visit and has no one-time fee. What is the least positive integer number of visits for which the first service costs strictly less?`,
      Math.floor(b / 2) + 1,
      [Math.floor(b / 2), b, b + 1],
      `If x is the number of visits, the first service is cheaper when (${a + 1})x + ${b} < (${a + 3})x, or x > ${b}/2.`,
    ],
  },
  {
    id: "model-units",
    level: "medium",
    skill: algebra,
    create: (a, b) => [
      `The equation C = ${b} + ${3 * a}m gives the cost C in dollars of delivering a package weighing m kilograms. A second equation expresses the same cost in cents and uses grams for the weight. What number multiplies the weight in the second equation?`,
      0.3 * a,
      [3 * a, 0.03 * a, 30 * a],
      "Multiplying the cost by 100 converts dollars to cents. Dividing the weight in grams by 1,000 converts it to kilograms. Multiply 100/1,000 by the original slope.",
    ],
  },
  {
    id: "quadratic-zeros-value",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `The quadratic function f has zeros at ${a} and ${a + b}. Its y-intercept is ${2 * a * (a + b)}. What is f(${a + b + 2})?`,
      4 * (b + 2),
      [2 * (b + 2), 4 * b, 4 * (b + 1)],
      `Use f(x) = k(x − ${a})(x − ${a + b}). Evaluating f(0) gives k = 2. The two factors at x = ${a + b + 2} are ${b + 2} and 2.`,
    ],
  },
  {
    id: "quadratic-translation",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `The graph of y = (x − ${a})² + ${b} is shifted ${b - 1} units down and ${a + 2} units to the right. What is the y-intercept of the resulting graph?`,
      (2 * a + 2) ** 2 + 1,
      [(a + 2) ** 2 + 1, (2 * a + 2) ** 2 + b, (2 * a + 2) ** 2 - 1],
      `The translated vertex is (${2 * a + 2}, 1). Substitute x = 0 in (x − ${2 * a + 2})² + 1.`,
    ],
  },
  {
    id: "rational-excluded",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `For values of x where F is defined, F(x) = (x² − ${2 * a + b}x + ${a * (a + b)})/(x − ${a}). How many real solutions does F(x) = −${b} have?`,
      0,
      [1, 2, 3],
      `Canceling the factor x − ${a} gives x − ${a + b} only for x ≠ ${a}. The equation would require x = ${a}, which is excluded.`,
    ],
  },
  {
    id: "exponent-conversion",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `A quantity follows Q(h) = ${b + 30} · ${a ** 2}^(h/6), where h is measured in hours. When time is measured in units of 3 hours, the model is Q = ${b + 30} · k^t. What is k?`,
      a,
      [a ** 2, a + 1, 2 * a],
      `Since h = 3t, h/6 = t/2. The new base is the square root of ${a ** 2}.`,
    ],
  },
  {
    id: "vertex-from-pairs",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `A quadratic function has a minimum at x = ${a + 2}. Two points on its graph have the same y-coordinate. If one has x-coordinate ${a - b}, what is the other point’s x-coordinate?`,
      a + b + 4,
      [a + b + 2, a - b + 4, 2 * a + b + 4],
      `The points are equally far from the axis x = ${a + 2}. The given point is ${b + 2} units to its left, so add ${b + 2} to the axis value.`,
    ],
  },
  {
    id: "volume-similarity",
    level: "medium",
    skill: geo,
    create: (a, b) => [
      `Two solid models are geometrically similar. The smaller has volume ${b + 30} cubic centimeters and surface area ${5 * a} square centimeters. The larger has volume ${8 * (b + 30)} cubic centimeters. What is its surface area?`,
      20 * a,
      [10 * a, 15 * a, 40 * a],
      "The volume factor is 8, so the length factor is 2. The surface-area factor is 2² = 4.",
    ],
  },
  {
    id: "trig-area",
    level: "medium",
    skill: geo,
    create: (a, b) => [
      `In right triangle ABC, the right angle is at C. The hypotenuse AB is ${5 * a} units. The sine of angle A is 3/5. A rectangle has the same area as the triangle and has width ${b}. What is its length to the nearest tenth?`,
      tenth((6 * a ** 2) / b),
      [tenth((12 * a ** 2) / b), tenth((7.5 * a ** 2) / b), tenth((2 * a ** 2) / b)],
      `The side opposite angle A is ${3 * a}. Use the Pythagorean theorem to get the other leg, ${4 * a}. Divide the triangle’s area, ${6 * a ** 2}, by the rectangle’s width ${b}.`,
    ],
  },
  {
    id: "scale-units",
    level: "medium",
    skill: data,
    create: (a, b) => [
      `A map uses a scale of ${a} centimeters for ${b} kilometers. A rectangular park is represented as a rectangle measuring ${2 * a} by ${3 * a} centimeters. What is the actual area of the park in square kilometers?`,
      6 * b ** 2,
      [6 * b, 3 * b ** 2, 6 * a * b],
      `The actual sides are ${2 * b} and ${3 * b} kilometers. Multiply these lengths to get ${6 * b ** 2} square kilometers.`,
    ],
  },
  {
    id: "proportions-inference",
    level: "medium",
    skill: data,
    create: (a, b) => [
      `In a random sample of ${100 * a} library members, ${(b + 16) * a} preferred e-books. The library has ${1000 * (a + b)} members. Based on the sample, which value is the best estimate of the number of library members who prefer e-books?`,
      10 * (a + b) * (b + 16),
      [(a + b) * (b + 16), 10 * a * (b + 16), 10 * (a + b) * (84 - b)],
      `The sample proportion is ${b + 16}/100. Multiply this proportion by ${1000 * (a + b)}.`,
    ],
  },
  {
    id: "absolutes-interval",
    level: "medium",
    skill: advanced,
    create: (a, b) => [
      `How many integers x satisfy |x − ${a}| < ${b} and x ≥ ${a + 1}?`,
      b - 1,
      [b, 2 * b - 1, b + 1],
      `The qualifying integers run from ${a + 1} through ${a + b - 1}, inclusive. There are ${b - 1} such integers.`,
    ],
  },
  {
    id: "two-groups-median",
    level: "medium",
    skill: data,
    create: (a, b) => [
      `A data set contains ${a} copies of ${b}, ${a + 1} copies of ${b + 8}, and ${a} copies of ${b + 20}. The greatest ${a} values are replaced by copies of ${b - 1}. How much does the median decrease?`,
      8,
      [7, 9, 12],
      `The middle values originally fall in the block of ${b + 8}s. After replacement the set begins with ${a} copies each of ${b - 1} and ${b}. The middle is now in the ${b} block.`,
    ],
  },
  {
    id: "sides-from-perimeter",
    level: "medium",
    skill: geo,
    create: (a, b) => [
      `A triangle has side lengths ${a + b}, ${a + b + 3}, and ${a + b + 5}. Its longest side corresponds to the longest side of a similar triangle whose perimeter is ${2 * (3 * (a + b) + 8)}. What is the length of the shortest side of the similar triangle?`,
      2 * (a + b),
      [a + b, 2 * (a + b + 3), 2 * (a + b + 5)],
      `The first triangle’s perimeter is ${3 * (a + b) + 8}, which makes the scale factor 2. Multiply the shortest side by 2.`,
    ],
  },
  {
    id: "square-circle-equation",
    level: "medium",
    skill: geo,
    recent: true,
    create: (a, b) => {
      const r = a + b + 4;
      const constant = r ** 2 - a ** 2 - b ** 2;
      return [
        `The graph of x² + y² − ${2 * a}x + ${2 * b}y = ${constant} is a circle. A square is drawn so that each side touches the circle. What is the perimeter of the square?`,
        8 * r,
        [4 * r, 16 * r, 8 * (r - a)],
        `Completing the square gives (x − ${a})² + (y + ${b})² = ${r ** 2}. Each side of the square is a diameter of length ${2 * r}, so the perimeter is ${8 * r}.`,
      ];
    },
  },
  {
    id: "dilated-circle",
    level: "medium",
    skill: geo,
    recent: true,
    create: (a, b) => {
      const factor = 2 + (b % 3);
      const r = a + 4;
      return [
        `Circle A is centered at (${a}, −${b}) and has equation (x − ${a})² + (y + ${b})² = ${r ** 2}. Circle B has the same center and its radius is ${factor} times as long. In an equation for circle B, (x − ${a})² + (y + ${b})² = k. What is k?`,
        (factor * r) ** 2,
        [factor * r ** 2, factor * r, r ** 2],
        `The first radius is ${r}, and the second is ${factor * r}. The constant k is the square of the second radius.`,
      ];
    },
  },
  {
    id: "similar-angle-labels",
    level: "medium",
    skill: geo,
    recent: true,
    create: (a, b) => {
      const first = 20 + 3 * a;
      const offset = 4 + b;
      const x = (180 - first - offset) / 3;
      const exterior = 180 - (2 * x + offset);
      return [
        `Triangles ABC and DEF are similar, with A corresponding to D and B corresponding to E. In triangle ABC, angle A measures ${first}°, angle B measures x°, and angle C measures (2x + ${offset})°. Side EF is extended past F to point G. What is the measure, in degrees, of angle DFG, to the nearest tenth?`,
        tenth(exterior),
        [tenth(180 - exterior), tenth(x), tenth(180 - x)],
        `The angles of ABC sum to 180°, so x = (180 − ${first} − ${offset})/3. Angle DFE matches angle C, and angle DFG is supplementary to it.`,
      ];
    },
  },
  {
    id: "triangle-altitude-ratio",
    level: "hard",
    skill: geo,
    recent: true,
    create: (a, b) => {
      const leg = 2 * b;
      const hyp = b * (a + 3);
      return [
        `Triangle ABC has a right angle at B. The altitude from B meets side AC at D. The length of AB is ${leg}, and AC exceeds AB by ${hyp - leg}. What is the ratio BC/BD?`,
        hyp / leg,
        [leg / hyp, (hyp - leg) / leg, hyp / (hyp - leg)],
        `Compute AC = ${hyp}. The two formulas for the area give AB × BC = AC × BD. Therefore BC/BD = AC/AB = ${hyp}/${leg}.`,
      ];
    },
  },
  {
    id: "tangent-spheres",
    level: "very-hard",
    skill: geo,
    recent: true,
    create: (a, b) => {
      const radius = 3 * b;
      const factor = a + 1;
      const coefficient = (4 * radius ** 3) / 3;
      return [
        `Two spheres touch externally at P. A and B are the endpoints of the two diameters that go through P, with P between A and B. The smaller sphere has volume ${coefficient}π cubic units, and the larger radius is ${factor} times the smaller radius. What is the length of AB?`,
        2 * radius * (factor + 1),
        [radius * (factor + 1), 2 * radius * factor, 2 * radius * (factor - 1)],
        `Use 4πr³/3 = ${coefficient}π to get the smaller radius ${radius}. AB is the sum of both diameters: 2 × ${radius} × (1 + ${factor}).`,
      ];
    },
  },
  {
    id: "ticket-revenue",
    introduced: 9,
    level: "medium",
    skill: algebra,
    create: (a, b) => {
      const count = 30 + a;
      const sold = 10 + b;
      const revenue = 5 * (count - sold) + 12 * sold;
      return [
        `A student theater sold ${count} tickets. Discounted tickets cost $5 and regular tickets cost $12. Ticket sales brought in $${revenue}. How many regular tickets did the theater sell?`,
        sold,
        [count - sold, sold + 5, sold - 5],
        `If all tickets were discounted, revenue would be $${5 * count}. Each regular ticket adds $7, so divide the difference by 7.`,
      ];
    },
  },
  {
    id: "machine-cycles",
    introduced: 9,
    level: "medium",
    skill: data,
    create: (a, b) => [
      `A printer can print ${12 * a} labels in ${3 * a} seconds. After printing for ${b} minutes, the printer stops for 30 seconds. How many labels does it print in the first ${b * 60 + 30} seconds?`,
      240 * b,
      [4 * b, 240 * b + 120, 60 * a * b],
      "Divide labels by seconds to get 4 labels per second, then multiply by the number of active seconds.",
    ],
  },
  {
    id: "scale-factor-comparison",
    introduced: 9,
    level: "medium",
    skill: data,
    create: (a, b) => {
      const start = 40 + b;
      const percent = 5 * a;
      const after = start * (1 + percent / 100);
      return [
        `A town increased its daily shuttle capacity by ${percent}%. Capacity then rose by 20% of the new amount. Before both increases the capacity was ${start} seats per hour. After both increases, how many seats per hour can the shuttle system carry, rounded to the nearest whole number?`,
        Math.round(1.2 * after),
        [Math.round(after), Math.round(start * (1.2 + percent / 100)), Math.round(1.2 * start)],
        "Apply the two percentage multipliers in order: multiply the starting number by 1 plus the first percentage, then by 1.20.",
      ];
    },
  },
  {
    id: "negative-root-branch",
    introduced: 9,
    level: "hard",
    skill: geo,
    create: (a, b) => {
      const radius = a + b;
      const shift = 2 * b;
      const root = Math.sqrt(radius ** 2 - b ** 2);
      return [
        `The equation (x − ${shift})² + (y + ${a})² = ${radius ** 2} describes a circle. The line x = ${shift + b} meets the circle twice. What is the y-coordinate of the point farther below the x-axis, to the nearest tenth?`,
        tenth(-a - root),
        [tenth(-a + root), tenth(a - root), tenth(-a - radius)],
        `Substitute x = ${shift + b}. The lower intersection uses the negative square root: y = −${a} − √(${radius ** 2} − ${b ** 2}).`,
      ];
    },
  },
  {
    id: "inverse-composition",
    introduced: 9,
    level: "hard",
    skill: advanced,
    create: (a, b) => {
      const center = a + b;
      const target = 2 * b;
      return [
        `Let f(x) = (x − ${center})² + ${a} and g(x) = ${b}x + 1. Two distinct values of t satisfy f(g(t)) = ${target ** 2 + a}. What is the distance between the two values of t?`,
        4,
        [2, 4 * b, (2 * center) / b],
        "The square equals the square of twice the slope of g. The two possible inputs to f differ by four times that slope, so the original inputs to g differ by 4.",
      ];
    },
  },
  {
    id: "box-plot-spread",
    introduced: 9,
    level: "medium",
    skill: data,
    create: (a, b) => [
      "The box plots show two sets of delivery times in minutes. By how many minutes is the interquartile range of Set B greater than that of Set A?",
      b,
      [a, b + 3, 2 * b],
      `Set A has an interquartile range of (${a + 8}) − ${a + 3} = 5. Set B has an interquartile range of (${a + 7 + b}) − ${a + 2} = ${5 + b}. The difference is ${b}.`,
    ],
  },
  {
    id: "quadratic-vertex-piecewise",
    introduced: 9,
    level: "very-hard",
    skill: advanced,
    graphing: true,
    create: (a, b) => {
      const peak = b ** 2 + a ** 2;
      const intercept = peak + 3 * b ** 2;
      return [
        `A model predicts a signal level of ${peak} − (t − ${a})². A second sensor reports a level of ${intercept} − ${4 * b}|t − ${a}|. The models agree at four real values of t. What is the sum of the distances from the smallest and largest of these values to t = ${a}?`,
        6 * b,
        [2 * b, 4 * b, 8 * b],
        `Set u = |t − ${a}|. The equality gives u² − ${4 * b}u + ${3 * b ** 2} = 0, with roots ${b} and ${3 * b}. The outer times are both ${3 * b} from t = ${a}.`,
      ];
    },
  },
  {
    id: "weighted-frequency-mean",
    introduced: 9,
    level: "medium",
    skill: data,
    create: (a, b) => {
      const rows = deliveryFrequency(a, b);
      const total = rows.reduce((sum, [, frequency]) => sum + frequency, 0);
      const sum = rows.reduce((value, [time, frequency]) => value + time * frequency, 0);
      return [
        "The table shows the times, in minutes, recorded at a repair shop. What is the mean time, rounded to the nearest tenth of a minute?",
        tenth(sum / total),
        [
          tenth(rows.reduce((value, [time]) => value + time, 0) / rows.length),
          tenth(sum / (total - 3)),
          a + 4,
        ],
        `Multiply each time by its frequency to get a total of ${sum} minutes over ${total} repairs. The mean is ${sum}/${total}, rounded to the nearest tenth.`,
      ];
    },
  },
  {
    id: "frequency-table-median",
    introduced: 9,
    level: "medium",
    skill: data,
    create: (a, b) => [
      "The table shows the times, in minutes, recorded at a repair shop. What is the median time?",
      a + 4,
      [a + 2, a + 6, a + 10],
      `There are ${5 * b + 9} observations. Only ${2 * b + 1} fall below ${a + 4} minutes, and the cumulative frequency reaches ${4 * b + 3} at that time. The median is therefore ${a + 4} minutes.`,
    ],
  },
  {
    id: "similar-windows",
    introduced: 9,
    level: "medium",
    skill: geo,
    create: (a, b) => {
      const scale = b - 1;
      const width = 2 * a + 1;
      const area = width * (a + 3);
      return [
        `Two rectangular windows are similar. The smaller window has area ${area} square centimeters and width ${width} centimeters. The larger window has width ${width * scale} centimeters. What is the difference between their areas, in square centimeters?`,
        area * (scale ** 2 - 1),
        [area * scale ** 2, area * (scale - 1), area * scale],
        `The width ratio is ${scale}, so the area ratio is ${scale ** 2}. Subtract the smaller area from the larger area: ${area} × (${scale ** 2} − 1).`,
      ];
    },
  },
];

export function mathModuleTwoParameters(index: number) {
  return [2 + (index % 8), 3 + Math.floor(index / 8)] as const;
}

function buildQuestions(family: Family, order: number) {
  return Array.from({ length: family.introduced === 10 ? 11 : 48 }, (_, index): ExamQuestion => {
    const [a, b] = mathModuleTwoParameters(index);
    const [prompt, answer, wrong, explanation] = family.create(a, b);
    const values = [...new Set(wrong.map((n) => Number(n.toFixed(5))))].filter(
      (n) => n !== Number(answer.toFixed(5)),
    );
    for (let delta = 1; values.length < 3; delta++) {
      const value = Number((answer + delta).toFixed(5));
      if (!values.includes(value)) values.push(value);
    }
    const choice = (order + index) % 4;
    values.splice(choice, 0, Number(answer.toFixed(5)));
    const numeric = (order + index) % 5 === 0;
    return {
      id: `module-two-${family.id}-${index + 1}`,
      section: "math",
      skill: family.skill,
      difficulty: family.level === "medium" ? "standard" : "advanced",
      passage: "",
      prompt,
      choices: numeric ? [] : values.map(String),
      answer: numeric ? String(Number(answer.toFixed(5))) : String(choice),
      explanation,
      input: numeric ? "number" : "choice",
    };
  });
}

const allFamilies = [...families, ...GRAPHING_CHALLENGE_FAMILIES];
const questionGroups = allFamilies.map((family, index) => ({
  family,
  questions: buildQuestions(family, index),
}));
export const MATH_MODULE_TWO_BANK = questionGroups.flatMap(({ questions }) => questions);
const byId = new Map(allFamilies.map((family) => [`module-two-${family.id}`, family]));
export function mathModuleTwoTraits(id: string) {
  return byId.get(id.replace(/-\d+$/, ""));
}

type SeededShuffle = <T>(items: T[], seed: number) => T[];
const diagrammedGeometry = questionGroups.filter(
  ({ family }) => family.recent && family.level === "medium",
);

export function selectVariedHardMathModule(
  seed: number,
  shuffle: SeededShuffle,
  taken: Set<string>,
  useGraphingPack = false,
): ExamQuestion[] {
  const used = new Set([...taken].map(mathFamilyId));
  const available = shuffle(
    questionGroups.filter(({ family }) => family.introduced !== 10),
    mathHash(seed),
  ).sort(
    (a, b) =>
      Number(used.has(`module-two-${a.family.id}`)) - Number(used.has(`module-two-${b.family.id}`)),
  );
  const groups = (level: Level, predicate: (family: Family) => boolean) =>
    available.filter(({ family }) => family.level === level && predicate(family));
  const geometry = (family: Family) => family.skill === geo;
  const graphing = (family: Family) => family.graphing === true;
  const other = (family: Family) => !geometry(family) && !graphing(family);
  const form = mathFormNumber(seed);
  const packGroups = questionGroups.filter(({ family }) => family.introduced === 10);
  const graphingGroup = (level: "hard" | "very-hard") => {
    if (!useGraphingPack || form % 4 !== (level === "hard" ? 1 : 2)) {
      return groups(level, graphing)[0]!;
    }
    const track = packGroups.filter(({ family }) => family.level === level);
    return track[Math.floor(form / 4) % track.length]!;
  };
  const hardGeometry = mathGeometryCount(seed, 2) - 1;
  const hard = [
    ...groups("hard", geometry).slice(0, hardGeometry),
    graphingGroup("hard"),
    ...groups("hard", other).slice(0, 3 - hardGeometry),
  ];
  const veryHard = [
    groups("very-hard", geometry)[0]!,
    graphingGroup("very-hard"),
    groups("very-hard", other)[0]!,
  ];
  const medium = groups("medium", other).slice(0, 15);
  const leadingSlots = [
    2 + (mathHash(seed + 11) % 5),
    7 + (mathHash(seed + 19) % 7),
    14 + (mathHash(seed + 23) % 8),
  ];
  const reserved = new Set(leadingSlots);
  const hardSlots = shuffle(
    Array.from({ length: 20 }, (_, index) => index + 2).filter((index) => !reserved.has(index)),
    mathHash(seed + 37),
  ).slice(0, hard.length);
  const placed = new Map(
    [...shuffle(veryHard, mathHash(seed + 41)), ...shuffle(hard, mathHash(seed + 47))].map(
      (group, index) => [[...leadingSlots, ...hardSlots][index]!, group] as const,
    ),
  );
  let index = 0;
  const ordered = Array.from(
    { length: 22 },
    (_, slot) => (placed.get(slot) ?? medium[index++]!).questions,
  );
  const featured = [...hard, ...veryHard].find(({ family }) => family.introduced === 10);
  return mathPaperQuestions(ordered, seed, taken, featured?.questions);
}

export function selectDiagrammedGeometry(
  seed: number,
  taken: Set<string>,
  shuffle: SeededShuffle,
): ExamQuestion[] {
  return shuffle(diagrammedGeometry, seed)
    .slice(0, 2)
    .map(({ questions }, index) =>
      shuffle(questions, seed + 87 * index).find((q) => !taken.has(q.id)),
    )
    .filter((q): q is ExamQuestion => q !== undefined);
}

export function selectHardMathModule(
  seed: number,
  shuffle: SeededShuffle,
  moreGeometry = false,
  takenIds: string[] = [],
): ExamQuestion[] {
  const rng = (n: number) => Math.imul((seed ^ n) >>> 0, 2654435761) >>> 0;
  const select = (level: Level, skill?: string, graphing = false) =>
    shuffle(
      questionGroups.filter(
        ({ family }) =>
          family.level === level &&
          !family.introduced &&
          (moreGeometry || !family.recent) &&
          Boolean(family.graphing) === graphing &&
          (skill ? family.skill === skill : family.skill !== geo),
      ),
      rng(level.length + (skill ? 83 : 0) + (graphing ? 109 : 0)),
    );
  const taken = new Set(takenIds);
  const choose = ({ questions }: (typeof questionGroups)[number], salt: number) => {
    const index = rng(salt) % questions.length;
    if (!moreGeometry || !taken.has(questions[index]!.id)) return questions[index]!;
    return questions
      .slice(index)
      .concat(questions.slice(0, index))
      .find((q) => !taken.has(q.id))!;
  };
  const hardGeometry = select("hard", geo);
  const firstHardGeometry = moreGeometry
    ? hardGeometry.find(({ family }) => family.recent)!
    : hardGeometry[0]!;
  const secondHardGeometry = hardGeometry.find((group) => group !== firstHardGeometry)!;
  const hard = shuffle(
    [
      firstHardGeometry,
      secondHardGeometry,
      select("hard", undefined, true)[0]!,
      select("hard")[0]!,
    ],
    rng(31),
  );
  const veryHard = shuffle(
    [
      select("very-hard", geo)[0]!,
      select("very-hard", undefined, true)[0]!,
      select("very-hard")[0]!,
    ],
    rng(43),
  );
  const medium = shuffle([...select("medium").slice(0, 14), select("medium", geo)[0]!], rng(53));
  // Zero-based, nonoverlapping position bands put challenging questions throughout the module.
  const bands = [
    [2, 4],
    [4, 7],
    [7, 9],
    [9, 12],
    [12, 15],
    [15, 18],
    [18, 22],
  ] as const;
  const challenges = new Map(
    bands.map(([start, end], i) => [
      start + (rng(210 + i) % (end - start)),
      choose(i % 2 === 0 ? hard[i / 2]! : veryHard[(i - 1) / 2]!, 300 + i),
    ]),
  );
  let nextMedium = 0;
  return Array.from(
    { length: 22 },
    (_, index) => challenges.get(index) ?? choose(medium[nextMedium++]!, 400 + index),
  );
}

const reviewedPacket = MATH_MODULE_TWO_BANK.filter(
  (q) => mathModuleTwoTraits(q.id)?.introduced === 10,
);
const hardestPacket = reviewedPacket.filter(
  (q) => mathModuleTwoTraits(q.id)?.level === "very-hard",
);

export function addReviewedMathPacket(
  questions: ExamQuestion[],
  seed: number,
  route: number | "hard",
  privatePacket: ExamQuestion[],
): ExamQuestion[] {
  // The 20/22 practice target is separate from the usual 18/22 adaptive hard-route cutoff.
  if (route !== "hard" && route < 20 / 22) return questions;
  const form = mathFormNumber(seed);
  const count = route === "hard" ? (form % 3 === 0 ? 2 : 1) : route >= 21 / 22 ? 2 : 1;
  const originals = route === "hard" ? reviewedPacket : hardestPacket;
  const pool = privatePacket.length ? privatePacket : originals;
  const result = [...questions];
  const slots = Array.from({ length: result.length }, (_, i) => result.length - 1 - i);
  const used = new Set<number>();
  for (let next = 0; next < count; next++) {
    for (let attempt = 0; attempt < pool.length; attempt++) {
      const candidate = pool[(2 * form + next + attempt) % pool.length]!;
      if (result.some((q) => q.id === candidate.id || q.id.endsWith("-packet-" + candidate.id)))
        continue;
      const canReplace = (index: number) => {
        const q = result[index]!;
        return (
          !used.has(index) &&
          q.skill === candidate.skill &&
          (!privatePacket.length || q.input === candidate.input) &&
          !q.figure
        );
      };
      const slot =
        slots.find((index) => canReplace(index) && result[index]!.difficulty === "advanced") ??
        slots.find(canReplace);
      if (slot === undefined) continue;
      const previous = result[slot]!;
      const id = previous.id + "-packet-" + candidate.id;
      const adapted = { ...candidate, id };
      if (previous.input === "number" && candidate.input === "choice") {
        adapted.answer = candidate.choices[Number(candidate.answer)]!;
        adapted.choices = [];
        adapted.input = "number";
      } else if (previous.input === "choice" && candidate.input === "number") {
        const answer = Number(candidate.answer);
        const step = Number.isInteger(answer)
          ? Math.max(1, Math.round(Math.abs(answer) / 10))
          : 0.13;
        const choices = [answer - step, answer + step, answer + 2 * step].map((value) =>
          String(Number(value.toFixed(5))),
        );
        const position = (form + next) % 4;
        choices.splice(position, 0, candidate.answer);
        adapted.choices = choices;
        adapted.answer = String(position);
        adapted.input = "choice";
      }
      result[slot] = adapted;
      used.add(slot);
      break;
    }
  }
  return result;
}
