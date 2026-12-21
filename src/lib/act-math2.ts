import type { TrackQuestion } from "./track-questions";
import { actForm, actFormsForSeries, actRandom } from "./act-forms";
import type { ActMathFamily } from "./act-forms";
import type { ApMcqTemplate } from "./ap-forms";
import { ACT_MATH_FAMILIES } from "./act-math-families";
import { MATH2_FIGURES, MATH2_ROWS } from "./act2/math2-tests";
import { PRECALCULUS_MCQ } from "./ap-banks/precalculus-mcq";

// Original subject-test items and compatible original Preplira generators.
// The international Math 2 blueprint calls for approximately 25 Algebra II
// and 25 Precalculus items, 50 questions in 60 minutes.
type Row = [
  skill: string,
  prompt: string,
  key: string,
  wrong1: string,
  wrong2: string,
  wrong3: string,
  explanation: string,
];
const algebraRows: Row[] = [
  [
    "complex",
    "If (3 + 4i)(2 − 3i) = a + bi, what is a − b?",
    "19",
    "17",
    "−5",
    "23",
    "The product is 6 − 9i + 8i − 12i² = 18 − i, so subtracting −1 from 18 gives 19.",
  ],
  [
    "complex",
    "What is the sum of the squares of the two solutions of x² − 6x + 13 = 0?",
    "10",
    "26",
    "18",
    "36",
    "The roots have sum 6 and product 13. Their squared sum is 6² − 2(13) = 10.",
  ],
  [
    "matrix",
    "Matrix A has rows (3, 2) and (5, 4). What is the bottom-right entry of A⁻¹?",
    "3/2",
    "2",
    "−5/2",
    "−1",
    "The determinant is 12 − 10 = 2; the inverse has bottom-right entry 3/2.",
  ],
  [
    "matrix",
    "For A with rows (1, 2, 0), (3, 1, 2), and (0, 4, 1), what is det A?",
    "−13",
    "−5",
    "13",
    "−3",
    "Expansion along row one gives 1(1 − 8) − 2(3 − 0) = −13.",
  ],
  [
    "matrix",
    "The inverse of the coefficient matrix for the system 2x + y = 11 and x + y = 7 has rows (1, −1), (−1, 2). What is y?",
    "3",
    "4",
    "−4",
    "7",
    "Multiplying the second row of the inverse by the right-hand-side column gives −11 + 2(7) = 3.",
  ],
  [
    "complex",
    "If z = 4 − 3i, what is the modulus of z²?",
    "25",
    "7",
    "5",
    "49",
    "The modulus of z is √(16 + 9) = 5. Multiplication of complex numbers multiplies their moduli, so |z²| = 25.",
  ],
  [
    "matrix",
    "Matrices A and B have rows (2, −1), (4, 3) and (1, 5), (−2, 1), respectively. What is the difference between the diagonal entries of AB, bottom-right minus top-left?",
    "19",
    "23",
    "15",
    "9",
    "The diagonal entries of AB are 2 + 2 = 4 and 20 + 3 = 23. Their difference is 19.",
  ],
  [
    "complex",
    "A quadratic with real coefficients has a root −2 + 5i and leading coefficient 3. What is its constant term?",
    "87",
    "63",
    "29",
    "−87",
    "The conjugate root is −2 − 5i. Their product is 4 + 25 = 29; multiplying by the leading coefficient gives 87.",
  ],
  [
    "counting",
    "A club of 8 students chooses 3 delegates. Two particular students cannot both serve. How many selections are possible?",
    "50",
    "56",
    "48",
    "42",
    "Subtract the 6 selections containing both students from the 56 ways to choose three from eight. The result is 50.",
  ],
  [
    "probability",
    "A box has 5 red and 7 blue tokens. Two tokens are drawn without replacement. Given that at least one is red, what is the probability both are red?",
    "2/9",
    "5/12",
    "5/33",
    "1/6",
    "There are 66 pairs, of which 21 are entirely blue and 10 entirely red. Divide 10 by 45, giving 2/9.",
  ],
  [
    "probability",
    "Events A and B have P(A)=0.5, P(B)=0.4 and P(A ∪ B)=0.7. What is P(A | B)?",
    "1/2",
    "1/5",
    "2/5",
    "5/7",
    "The intersection is 0.5 + 0.4 − 0.7 = 0.2. Conditional probability divides by 0.4 to give 0.5.",
  ],
  [
    "probability",
    "A fair spinner has 5 equal sectors numbered 1 through 5. It is spun twice. What is the probability that the sum is 7, given that at least one spin is 4?",
    "2/9",
    "4/25",
    "1/5",
    "1/4",
    "There are nine ordered pairs containing at least one 4. Only (4,3) and (3,4) sum to 7.",
  ],
  [
    "counting",
    "How many five-character codes with no repeated characters can be made from 6 letters if the first and last characters must be vowels and exactly two of the letters are vowels?",
    "48",
    "120",
    "24",
    "96",
    "There are two ways to arrange the vowels at the ends. The middle three positions use three of four consonants, giving 2 × 4 × 3 × 2 = 48.",
  ],
  [
    "counting",
    "A committee of 4 is formed from 5 engineers and 4 designers. How many committees include exactly two members of each group?",
    "60",
    "126",
    "40",
    "24",
    "Choose two of the five engineers and two of the four designers independently: 10 × 6 = 60.",
  ],
  [
    "sequence",
    "An arithmetic sequence has a fourth term of 19 and a ninth term of 44. What is the sum of its first 12 terms?",
    "378",
    "390",
    "348",
    "408",
    "The common difference is 5, so the first term is 4 and the twelfth term is 59. The sum is 12(4 + 59)/2.",
  ],
  [
    "sequence",
    "The fourth term of a geometric sequence is 54 and the seventh is 1,458. All terms are positive. What is the second term?",
    "6",
    "18",
    "2",
    "9",
    "The ratio cubed is 1458/54 = 27, so the ratio is 3. Divide 54 by 9 to find the second term.",
  ],
  [
    "trigonometry",
    "A triangle has sides 8 and 10 enclosing a 60° angle. What is the square of the third side?",
    "84",
    "164",
    "244",
    "144",
    "By the law of cosines, the square equals 64 + 100 − 2(8)(10)(1/2) = 84.",
  ],
  [
    "trigonometry",
    "If sin θ = −5/13 and θ is in Quadrant III, what is 13(cos θ − sin θ)?",
    "−7",
    "−17",
    "7",
    "17",
    "Cosine is −12/13 in Quadrant III, so multiplying the difference by 13 gives −12 + 5 = −7.",
  ],
  [
    "trigonometry",
    "The function h(t) = 9 + 4 sin(πt/3) represents height in meters. How much time separates a maximum from the next minimum?",
    "3",
    "6",
    "1.5",
    "12",
    "The full period is 2π divided by π/3, or 6. Adjacent maximum and minimum are half a period apart.",
  ],
  [
    "sequence",
    "Evaluate the sum of 3k + 2 over integers k from 5 through 12 inclusive.",
    "220",
    "204",
    "224",
    "244",
    "There are eight terms. The first is 17 and the last is 38, so the sum is 8(17 + 38)/2 = 220.",
  ],
];
const precalculusRows: Row[] = [
  [
    "limit",
    "What is the limit of (x² − 16)/(x − 4) as x approaches 4?",
    "8",
    "4",
    "16",
    "0",
    "Factor the numerator as (x − 4)(x + 4). For x ≠ 4 the quotient equals x + 4, which approaches 8.",
  ],
  [
    "limit",
    "For f(x) = 3x² − 2x, what value does the slope of the secant through x = 2 and x = 2 + h approach as h approaches 0?",
    "10",
    "12",
    "6",
    "8",
    "The quotient simplifies to 10 + 3h. Its limit at h = 0 is 10.",
  ],
  [
    "limit",
    "What is the limit of the sequence aₙ = (4n² − 3n + 1)/(2n² + 8) as n increases without bound?",
    "2",
    "4",
    "0",
    "−3/2",
    "Divide numerator and denominator by n². The terms containing 1/n and 1/n² approach zero, leaving 4/2.",
  ],
  [
    "limit",
    "A geometric series begins 27 − 9 + 3 − 1 + … . What is its sum to infinity?",
    "81/4",
    "81/2",
    "18",
    "27",
    "The ratio is −1/3. Since its absolute value is below one, the infinite sum is 27/(1 + 1/3) = 81/4.",
  ],
  [
    "conics",
    "For the ellipse (x − 2)²/25 + (y + 1)²/9 = 1, what is the distance between its foci?",
    "8",
    "10",
    "6",
    "4",
    "The squared focal distance from the center is 25 − 9 = 16. The two foci are 4 units on either side of the center.",
  ],
  [
    "conics",
    "The hyperbola x²/16 − y²/9 = 1 intersects the y = 3 line. What is the sum of the squares of the x-coordinates of the intersections?",
    "64",
    "32",
    "48",
    "16",
    "Substituting y = 3 gives x²/16 − 1 = 1, so x² = 32 at each of two intersections.",
  ],
  [
    "conics",
    "What is the slope of the asymptote with positive slope of the hyperbola (y − 2)²/36 − (x + 1)²/16 = 1?",
    "3/2",
    "2/3",
    "9/4",
    "4/9",
    "For a vertical hyperbola the asymptote slopes are ±a/b. Here a = 6 and b = 4.",
  ],
  [
    "vector",
    "Vectors u = (3, −4) and v = (12, 5) are given. What is the cosine of the angle between them?",
    "16/65",
    "56/65",
    "−16/65",
    "4/13",
    "The dot product is 36 − 20 = 16. The magnitudes are 5 and 13, so divide by 65.",
  ],
  [
    "vector",
    "A plane has velocity (180, 240) km/h relative to the air. Wind has velocity (−30, 20) km/h. What is the square of the plane’s ground speed?",
    "90100",
    "90000",
    "67600",
    "95500",
    "Add vectors to obtain (150, 260). The squared magnitude is 150² + 260² = 90,100.",
  ],
  [
    "matrix",
    "The linear transformation T has matrix with rows (0, −1) and (1, 0). What is the image of (−3, 5) under T applied twice?",
    "(3, −5)",
    "(−5, −3)",
    "(5, 3)",
    "(−3, −5)",
    "Multiplication by T rotates a vector 90° counterclockwise. Two applications negate both coordinates.",
  ],
  [
    "matrix",
    "An augmented matrix in reduced row-echelon form has rows (1, 0, 3, 7) and (0, 1, −2, 4). For free variable z = 2, what is x + y?",
    "9",
    "11",
    "1",
    "15",
    "The rows mean x + 3z = 7 and y − 2z = 4. At z = 2, x = 1 and y = 8.",
  ],
  [
    "complex polar",
    "Let z = 2(cos(π/3) + i sin(π/3)). What is z³?",
    "−8",
    "8",
    "−4",
    "4i",
    "De Moivre’s theorem cubes the modulus and triples the angle. The new modulus is 8 and the angle is π, so the value is −8.",
  ],
  [
    "complex polar",
    "One fourth root of −16 is in Quadrant I. What is its argument in radians?",
    "π/4",
    "π/2",
    "3π/4",
    "π/8",
    "Write −16 with argument π. The roots have arguments (π + 2kπ)/4; k = 0 gives π/4.",
  ],
  [
    "polar",
    "Which polar equation represents the circle x² + y² = 6x?",
    "r = 6 cos θ",
    "r = 6 sin θ",
    "r² = 6 cos θ",
    "r = 3 cos θ",
    "Substitute x = r cos θ and x² + y² = r². Then r² = 6r cos θ, producing the stated polar equation including the origin.",
  ],
  [
    "polar",
    "A polar point has coordinates (−4, π/6). What is its rectangular y-coordinate?",
    "−2",
    "2",
    "−2√3",
    "2√3",
    "Rectangular y = r sin θ. Since sin(π/6) = 1/2, the negative radius gives y = −2.",
  ],
  [
    "normal distribution",
    "Scores are approximately normally distributed with mean 80 and standard deviation 6. Approximately what percentage lies from 68 to 86? Use the empirical rule.",
    "81.5%",
    "68%",
    "84%",
    "95%",
    "The interval goes from −2 to +1 standard deviations. Its shares are 13.5% + 34% + 34% = 81.5%.",
  ],
  [
    "statistics",
    "Class A has mean 72 and standard deviation 5. Class B has mean 88 and standard deviation 8. Which B score has the same standardized value as 82 in A?",
    "104",
    "98",
    "100",
    "90",
    "The A score is two standard deviations above its mean. Add twice the B standard deviation to 88.",
  ],
  [
    "binomial theorem",
    "What is the coefficient of x³ in (2x − 1)⁵?",
    "80",
    "−80",
    "40",
    "160",
    "Select three of five factors to provide 2x and the other two to provide −1. The coefficient is 10 × 8 × 1 = 80.",
  ],
  [
    "parametric",
    "A point follows x = 3 + 2t and y = 5 − 4t. Which equation describes its path?",
    "y = 11 − 2x",
    "y = 5 − 2x",
    "y = 11 − 4x",
    "y = 2x − 1",
    "Solve for t = (x − 3)/2 and substitute into y = 5 − 4t to obtain 11 − 2x.",
  ],
  [
    "piecewise",
    "Let f(x) equal 2x + 3 when x < 1 and x² + k when x ≥ 1. What value of k makes f continuous at x = 1?",
    "4",
    "5",
    "2",
    "−4",
    "The left-hand limit is 5. The right-hand expression and function value at 1 equal 1 + k. Equate them.",
  ],
];
const algebraIds = new Set([
  "shared-factor-choice",
  "shared-product-expand",
  "shared-composition-value",
  "shared-v8-difference-function",
  "shared-v9-quadratic-table-difference",
  "shared-v9-root-ratio-constant",
  "shared-v9-affine-composition-equation",
  "shared-v9-root-scaling-leading",
  "shared-v10-shifted-inverse",
  "shared-v10-root-gap",
  "shared-v10-radical-sum",
  "shared-v10-quadratic-inequality-count",
  "shared-v10-greater-root",
  "shared-v10-radical-linear",
  "shared-v10-simple-rational",
  "shared-v10-subtract-polynomials",
  "shared-v10-simplify-radical",
  "shared-v11-shifted-zeros-product",
  "shared-v11-reciprocal-roots",
  "shared-v11-symmetric-quadratic",
  "shared-v11-cube-root-equation",
  "shared-v11-isolate-radical",
  "shared-v11-zero-of-rational",
  "shared-v13-root-difference-value",
  "shared-v13-third-zero",
  "shared-v13-other-zeros-squares",
  "shared-v13-same-height-quadratic",
  "shared-v18-line-parabola-y-sum",
  "shared-v18-parabola-intercepts-vertex",
  "shared-v19-rational-hole-root",
  "shared-v19-absolute-two-root-sum",
  "shared-v19-remainder-shift-factor",
  "shared-v22-rational-equation-extraneous",
  "shared-v26-parabola-roots-point-vertex-height",
]);

const usedGeneral = new Set(
  [1, 2].flatMap((s) =>
    Array.from({ length: actFormsForSeries(s as 1 | 2) }, (_, i) =>
      actForm(s as 1 | 2, i + 1).sections.math.map((q) => q.id.split("-ma-")[1]!),
    ).flat(),
  ),
);
const algebraPool = ACT_MATH_FAMILIES.filter((f) => algebraIds.has(f.id) && !usedGeneral.has(f.id));
const precalculusPool = PRECALCULUS_MCQ.mcqTemplates;

const shapePlans = [
  { written: algebraRows, generated: algebraPool },
  { written: precalculusRows, generated: precalculusPool },
] as const;
/** Written rows by "test half", such as "3 algebra". Tests 1 and 2 have three figure questions here. */
export type Math2Row = {
  skill: string;
  prompt: string;
  choices: [string, string, string, string];
  explanation: string;
  /** Arithmetic that recomputes a numeric key; only the tests read it. */
  check?: string;
  figureId?: keyof typeof MATH2_FIGURES;
};
export const MATH2_WRITTEN: Record<string, Math2Row[]> = {};
{
  let rows: Math2Row[] = [];
  for (const line of MATH2_ROWS.split("\n").filter(Boolean)) {
    if (line.startsWith("# ")) {
      rows = MATH2_WRITTEN[line.slice(2)] = [];
      continue;
    }
    const [skill = "", head = "", a = "", b = "", c = "", d = "", explanation = "", check] =
      line.split(" | ");
    const figure = /^@(\w+) /.exec(head);
    rows.push({
      skill,
      prompt: figure ? head.slice(figure[0].length) : head,
      choices: [a, b, c, d],
      explanation,
      ...(check ? { check } : {}),
      ...(figure ? { figureId: figure[1] as keyof typeof MATH2_FIGURES } : {}),
    });
  }
}
const HALVES = ["algebra", "precalculus"] as const;

/** Tests 1 and 2 are mostly generated; the later tests are written in full. */
const GENERATED_FORMS = Math.min(
  ...shapePlans.flatMap((p) => [
    Math.floor(p.written.length / 10),
    Math.floor(p.generated.length / 15),
  ]),
);
export const MATH2_FORMS =
  GENERATED_FORMS +
  Object.keys(MATH2_WRITTEN).filter((key) => Number(key[0]) > GENERATED_FORMS).length / 2;
export const MATH2_MINUTES = 60;

function asQuestion(
  id: string,
  skill: string,
  prompt: string,
  answer: string,
  wrong: readonly string[],
  explanation: string,
  r: ReturnType<typeof actRandom>,
  passage?: TrackQuestion["passage"],
): TrackQuestion {
  const all = [answer, ...wrong];
  if (all.length !== 4 || new Set(all.map((s) => s.trim())).size !== 4) throw Error(id);
  const indexes = r.shuffle([0, 1, 2, 3]);
  return {
    id,
    skill,
    prompt,
    choices: indexes.map((j) => all[j]!),
    answer: indexes.indexOf(0),
    explanation,
    ...(passage ? { passage } : {}),
  };
}

export function math2Form(form: number): TrackQuestion[] {
  if (!Number.isInteger(form) || form < 1 || form > MATH2_FORMS)
    throw new RangeError("Math 2 test is outside the available catalog.");
  const rng = actRandom(form * 7919 + 81);
  const written = (half: string) =>
    (MATH2_WRITTEN[`${form} ${half}`] ?? []).map((row, i) => {
      const [key, ...wrong] = row.choices;
      const figure = row.figureId ? MATH2_FIGURES[row.figureId] : undefined;
      return asQuestion(
        `m2-${form}-${half}-${i + 1}`,
        row.skill,
        row.prompt,
        key,
        wrong,
        row.explanation,
        rng,
        figure
          ? {
              id: `m2-${row.figureId}`,
              title: "Figure",
              paragraphs: [figure.text],
              figure: figure.figure,
            }
          : undefined,
      );
    });
  if (form > GENERATED_FORMS) return rng.shuffle(HALVES.flatMap(written));
  const questions = shapePlans.flatMap((plan, section) => {
    const figures = written(HALVES[section]!);
    // One stable deck across forms, with each form consuming its own slice.
    const deck = actRandom(section + 927).shuffle(
      plan.written.map((row, i) => ({ row, id: "m2-written-" + section + "-" + i })),
    );
    const templates = actRandom(section + 421).shuffle<ActMathFamily | ApMcqTemplate>(
      plan.generated,
    );
    const fixed = deck
      .slice((form - 1) * 10, form * 10 - figures.length)
      .map(({ row: [skill, prompt, key, a, b, c, explanation], id }) =>
        asQuestion(id, skill, prompt, key, [a, b, c], explanation, rng),
      );
    const generated = templates.slice((form - 1) * 15, form * 15).map((t) => {
      for (let tries = 0; tries < 100; tries++) {
        try {
          const d = t.make(rng);
          const passage =
            "table" in d && d.table
              ? { id: t.id, title: d.table.caption, table: d.table }
              : "passage" in d
                ? d.passage
                : undefined;
          return asQuestion(
            "m2-" + t.id,
            t.skill,
            d.prompt,
            d.answer,
            d.wrong,
            d.explanation,
            rng,
            passage as TrackQuestion["passage"],
          );
        } catch (error) {
          if (tries === 99) throw error;
        }
      }
      throw Error(t.id);
    });
    return [...figures, ...fixed, ...generated];
  });
  return rng.shuffle(questions);
}
