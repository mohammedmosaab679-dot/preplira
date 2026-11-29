import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";

const algebra = "Algebra";
const advanced = "Advanced Math";
const geometry = "Geometry and Trigonometry";
const wentworth = "https://www.gutenberg.org/ebooks/36670";
const casey = "https://www.gutenberg.org/files/21076/21076-h/21076-h.htm";

type Problem = {
  prompt: string;
  value: number;
  explanation: string;
  distractors?: [number, number, number];
  figure?: ExamFigure;
};

type Family = {
  id: string;
  skill: string;
  topic: string;
  difficulty: Difficulty;
  build: (step: number) => Problem;
};

const families: Family[] = [
  {
    id: "successive-ages",
    skill: algebra,
    topic: "Linear equations and applications",
    difficulty: "standard",
    build(i) {
      const younger = 8 + i,
        older = 2 * younger + 4;
      return {
        prompt: `One tree is ${older - younger} years older than a second tree. In 4 years, the older tree will be twice as old as the younger tree will be then. What is the younger tree’s current age in years?`,
        value: younger,
        explanation: `Let y be the younger tree’s current age. In four years the ages will be y + 4 and y + ${older - younger + 4}. Setting the latter equal to 2(y + 4) gives y = ${younger}.`,
      };
    },
  },
  {
    id: "consecutive-terms",
    skill: algebra,
    topic: "Linear equations and applications",
    difficulty: "standard",
    build(i) {
      const n = 11 + 3 * i,
        jump = 2 + i;
      const total = 2 * n + 3 * (n + jump) + (n + 2 * jump);
      return {
        prompt: `Three positive integers form a sequence in which each term is ${jump} greater than the previous term. Twice the first term plus three times the second term plus the third term is ${total}. What is the largest of the three integers?`,
        value: n + 2 * jump,
        explanation: `Let the first term be x. The weighted sum simplifies to 6x + ${5 * jump} = ${total}, so x = ${n}. The largest term is x + ${2 * jump} = ${n + 2 * jump}.`,
        distractors: [n, n + jump, n + 3 * jump],
      };
    },
  },
  {
    id: "fixed-fee-switch",
    skill: algebra,
    topic: "Simultaneous linear equations",
    difficulty: "standard",
    build(i) {
      const x = 14 + 3 * i,
        a = 8 + i,
        b = a + 3;
      const fee = 12 + i,
        higher = fee + 3 * x;
      return {
        prompt: `Workshop A charges a booking fee of $${higher} plus $${a} per person. Workshop B charges a booking fee of $${fee} plus $${b} per person. For what group size are the total charges equal?`,
        value: x,
        explanation: `Workshop A starts $${higher - fee} higher but charges $3 less for each person. Dividing the fee difference by 3 gives ${x} people.`,
      };
    },
  },
  {
    id: "integer-limit",
    skill: algebra,
    topic: "Inequalities",
    difficulty: "standard",
    build(i) {
      const limit = 14 + i,
        base = 19 + 4 * i,
        rate = 6 + i;
      return {
        prompt: `A device uses ${base} watt-hours to start and ${rate} watt-hours per cycle. A battery can supply at most ${base + rate * limit + rate - 1} watt-hours. What is the greatest whole number of cycles the device can complete from a single start?`,
        value: limit,
        explanation: `After startup, the remaining energy is ${rate * limit + rate - 1} watt-hours. This covers ${limit} full cycles, with ${rate - 1} watt-hours left.`,
        distractors: [limit - 1, limit + 1, limit + 2],
      };
    },
  },
  {
    id: "eliminate-sum",
    skill: algebra,
    topic: "Simultaneous equations",
    difficulty: "advanced",
    build(i) {
      const x = 3 + i,
        y = 8 + 2 * i,
        a = 2 + i,
        b = a + 3;
      return {
        prompt: `If ${a}x + ${b}y = ${a * x + b * y} and ${b}x + ${a}y = ${b * x + a * y}, what is the value of 2x + 2y?`,
        value: 2 * (x + y),
        explanation: `Add the two equations to get ${a + b}(x + y) = ${(a + b) * (x + y)}. Thus x + y = ${x + y}, and twice that is ${2 * (x + y)}.`,
      };
    },
  },
  {
    id: "quadratic-root-shift",
    skill: advanced,
    topic: "Quadratics and relations between roots",
    difficulty: "advanced",
    build(i) {
      const r = 3 + i,
        s = 9 + 2 * i,
        shift = 2 + i;
      return {
        prompt: `The roots of x² − ${r + s}x + ${r * s} = 0 are r and s. A second quadratic has roots r + ${shift} and s + ${shift} and a leading coefficient of 1. What is its constant term?`,
        value: (r + shift) * (s + shift),
        explanation: `The given polynomial factors as (x − ${r})(x − ${s}). The new roots are ${r + shift} and ${s + shift}, so the constant term is their product.`,
        distractors: [r * s, r * s + shift, r + s + 2 * shift],
      };
    },
  },
  {
    id: "rational-excluded-root",
    skill: advanced,
    topic: "Fractional equations",
    difficulty: "advanced",
    build(i) {
      const a = i + 3,
        b = 2 * i + 9;
      return {
        prompt: `The equation (x² − ${a + b}x + ${a * b})/(x − ${a}) = k has a real solution for every real value of k except one. What is the excluded value of k?`,
        value: a - b,
        explanation: `For x ≠ ${a}, the expression simplifies to x − ${b}. The missing input x = ${a} removes exactly one output, ${a} − ${b} = ${a - b}.`,
      };
    },
  },
  {
    id: "quadratic-squared-target",
    skill: advanced,
    topic: "Completing the square",
    difficulty: "advanced",
    build(i) {
      const a = i + 3,
        n = a * a - 2 * i - 2;
      return {
        prompt: `For either real root x of x² − ${2 * a}x + ${n} = 0, what is the value of (x − ${a})²?`,
        value: a * a - n,
        explanation: `Add the missing square term ${a * a} to x² − ${2 * a}x. The original equation becomes (x − ${a})² = ${a * a} − ${n} = ${a * a - n}.`,
      };
    },
  },
  {
    id: "coefficients-after-scale",
    skill: advanced,
    topic: "Multiplication of polynomials",
    difficulty: "advanced",
    build(i) {
      const p = 3 + i,
        q = 5 + 2 * i,
        r = 2 + i;
      return {
        prompt: `The expressions ${r}(x − ${p})(x + ${q}) and ax² + bx + c are equivalent for all real x. What is a + b?`,
        value: r * (1 + q - p),
        explanation: `The leading coefficient is ${r}. The x-coefficient is ${r}(${q} − ${p}) = ${r * (q - p)}. Add the two coefficients.`,
        distractors: [r * (q - p), q - p + 1, r * (1 + q + p)],
      };
    },
  },
  {
    id: "repeat-growth-ratio",
    skill: advanced,
    topic: "Powers and ratios",
    difficulty: "advanced",
    build(i) {
      const n = 3 + i,
        start = 11 + 4 * i;
      return {
        prompt: `A quantity is multiplied by the same positive factor every period. At period 3 it equals ${start}, and at period 6 it equals ${n * start}. What is its value at period 9?`,
        value: start * n * n,
        explanation: `The multiplier over each three-period interval is ${n}. Multiply the value at period 6 by ${n} again.`,
      };
    },
  },
  {
    id: "triangle-fringe",
    skill: geometry,
    topic: "Book VI · Similar triangles and area ratios",
    difficulty: "advanced",
    build(i) {
      const small = 2 + i,
        whole = small + 3,
        scale = 4 + i;
      return {
        prompt: `A segment parallel to the base of a triangle creates a smaller triangle above the segment. The segment is ${small} units long and the original base is ${whole} units long. If the smaller triangle has area ${small * small * scale}, what is the area inside the larger triangle and outside the smaller triangle?`,
        value: (whole * whole - small * small) * scale,
        explanation: `Similarity makes the ratio of the areas ${small * small} : ${whole * whole}. The whole area is ${whole * whole * scale}. Subtract the smaller area, ${small * small * scale}.`,
      };
    },
  },
  {
    id: "point-power-chord",
    skill: geometry,
    topic: "Book III · Intersecting chords",
    difficulty: "advanced",
    build(i) {
      const a = 3 + i,
        b = 7 + i,
        c = 2 * a,
        d = b * 2;
      return {
        prompt: `Two chords intersect inside a circle. On the first chord, the distances from the intersection to its endpoints are ${c} and ${b}. One endpoint of the second chord is ${a} units from the intersection. What is the full length of the second chord?`,
        value: a + d,
        explanation: `The products of the chord segments are equal. The missing segment is ${c} × ${b} ÷ ${a} = ${d}. Add both pieces of the second chord.`,
      };
    },
  },
  {
    id: "circle-chord-offset",
    skill: geometry,
    topic: "Book III · Center and chord of a circle",
    difficulty: "standard",
    build(i) {
      const scale = i + 2,
        radius = 5 * scale,
        half = 4 * scale;
      return {
        prompt: `A circle has radius ${radius}. A chord has length ${2 * half}. How far is the center of the circle from the chord?`,
        value: 3 * scale,
        explanation: `A perpendicular from the center bisects the chord. Its length is √(${radius}² − ${half}²) = ${3 * scale}.`,
        figure: {
          kind: "chord-triangle",
          centerBelowChord: true,
          radius: String(radius),
          offsetRatio: 0.6,
        },
      };
    },
  },
  {
    id: "equal-tangents",
    skill: geometry,
    topic: "Book III · Tangents to a circle",
    difficulty: "advanced",
    build(i) {
      const r = 2 + i,
        t = 2 * r;
      return {
        prompt: `A circle of radius ${r} is inscribed in a right triangle. The sides from the right-angle vertex meet the circle ${r} units from that vertex. On the hypotenuse, the two lengths from the point of tangency to the endpoints are ${t} and ${3 * r}. What is the triangle’s perimeter?`,
        value: 2 * (r + t + 3 * r),
        explanation: `The tangent segments from the same vertex have equal lengths. The perimeter is twice the sum of the three tangent lengths measured from the vertices, 2(${r} + ${t} + ${3 * r}).`,
      };
    },
  },
  {
    id: "parallel-angle-pair",
    skill: geometry,
    topic: "Book I · Parallel lines and a transversal",
    difficulty: "standard",
    build(i) {
      const x = 13 + i,
        b = 180 - 6 * x - 8;
      return {
        prompt: `Two parallel lines are cut by a transversal. A pair of same-side interior angles measure (2x + 8)° and (4x + ${b})°. What is the measure, in degrees, of the smaller angle?`,
        value: 2 * x + 8,
        explanation: `Same-side interior angles sum to 180°. Thus 6x + ${8 + b} = 180 and x = ${x}. The smaller measure is ${2 * x + 8}°.`,
        distractors: [x, 4 * x + b, 2 * x],
      };
    },
  },
  {
    id: "pythagorean-altitude",
    skill: geometry,
    topic: "Book VI · Right-triangle similarity",
    difficulty: "advanced",
    build(i) {
      const m = i + 2;
      return {
        prompt: `The altitude to the hypotenuse of a right triangle divides the hypotenuse into segments of lengths ${m} and ${9 * m}. What is the area of the triangle?`,
        value: 15 * m * m,
        explanation: `The altitude is the geometric mean of the two segments: √(${m} × ${9 * m}) = ${3 * m}. The base is ${10 * m}. The area is half the product.`,
      };
    },
  },
  {
    id: "rectangle-diagonal",
    skill: geometry,
    topic: "Book I · Pythagorean theorem",
    difficulty: "standard",
    build(i) {
      const factor = i + 2,
        l = 12 * factor,
        w = 5 * factor;
      return {
        prompt: `A rectangle’s diagonal is ${13 * factor} units long and its shorter side is ${w} units long. What is its perimeter?`,
        value: 2 * (l + w),
        explanation: `The longer side is √(${13 * factor}² − ${w}²) = ${l}. Add both sides and double that sum.`,
        distractors: [l + w, 2 * l + w, 2 * (13 * factor + w)],
      };
    },
  },
  {
    id: "sphere-scale",
    skill: geometry,
    topic: "Appendix · Volume of spheres",
    difficulty: "standard",
    build(i) {
      const k = 2 + i,
        diff = 18 + 2 * i;
      return {
        prompt: `Before a decoration is scaled up, its spherical centerpiece has volume V. After scaling every length by a factor of ${k}, it has volume V + ${(k ** 3 - 1) * diff}. What is V?`,
        value: diff,
        explanation: `The new volume is ${k ** 3}V. The increase is therefore ${k ** 3 - 1}V, equal to ${(k ** 3 - 1) * diff}. Divide to find V.`,
      };
    },
  },
  {
    id: "projected-shadow",
    skill: geometry,
    topic: "Book VI · Similar right triangles",
    difficulty: "standard",
    build(i) {
      const a = 2 + i,
        h = 3 * a,
        u = 4 * a,
        bigger = 2 * i + 9;
      return {
        prompt: `At the same time on level ground, a ${h}-meter post casts a ${u}-meter shadow and a tower casts a ${4 * bigger}-meter shadow. The tower is mounted on a ${a}-meter platform, and its shadow length is measured from the point on the ground directly below the tower. How tall is the tower alone, in meters?`,
        value: 3 * bigger - a,
        explanation: `The common height-to-shadow ratio is 3/4, so the tower and platform together measure ${3 * bigger} meters. Subtract the platform height.`,
      };
    },
  },
  {
    id: "parallelogram-ratio",
    skill: geometry,
    topic: "Book I · Areas of triangles and parallelograms",
    difficulty: "advanced",
    build(i) {
      const base = 18 + 3 * i,
        h = 8 + 2 * i;
      return {
        prompt: `A parallelogram has area ${base * h}. A triangle shares the parallelogram’s altitude but its base is two thirds as long. What is the triangle’s area?`,
        value: (base * h) / 3,
        explanation: `The area of a triangle is half its base times its altitude. With a base of two thirds of the parallelogram’s base, its area is one third of the parallelogram’s area.`,
      };
    },
  },
];

export const SOURCED_MATH_PRACTICE: ExamQuestion[] = families.flatMap((family, familyIndex) =>
  Array.from({ length: 5 }, (_, instance): ExamQuestion => {
    const item = family.build(instance);
    const choices = item.distractors?.map(String) ?? [];
    const answerIndex = (familyIndex + instance) % 4;
    if (item.distractors) choices.splice(answerIndex, 0, String(item.value));
    const book =
      family.skill === geometry
        ? "John Casey’s Elements of Euclid (1885)"
        : "G. A. Wentworth, The First Steps in Algebra";
    return {
      id: `reviewed-math-source-${family.id}-${instance + 1}`,
      section: "math",
      skill: family.skill,
      difficulty: family.difficulty,
      prompt: item.prompt,
      passage: "",
      choices,
      input: item.distractors ? "choice" : "number",
      answer: item.distractors ? String(answerIndex) : String(item.value),
      explanation: item.explanation,
      sourceReferences: [
        {
          label: `Topic reference: ${book} · ${family.topic}`,
          url: family.skill === geometry ? casey : wentworth,
        },
      ],
      ...(item.figure ? { figure: item.figure } : {}),
    };
  }),
);
