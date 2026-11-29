export const TILDE_TOPIC = "Tilde Trick";
export const TILDE_QUESTION_COUNT = 1550;

const sampleInputs = "x_1=[-2,-1,0,1,2]";

type Setup = {
  title: string;
  prompt: string;
  entries: string[];
  steps: [string, string];
  answer: number;
};

function coefficientMatch(n: number, k: number): Setup {
  const factor = "(2x+" + n + ")(3x-d)";
  const constant = n * k;
  return {
    title: "Match quadratic coefficients",
    prompt:
      "For all real x, " +
      factor +
      " = ax^2+bx-" +
      constant +
      ", where a, b, and d are constants. What is the value of b?",
    entries: [sampleInputs, factor.replaceAll("x", "x_1") + "~ax_1^2+bx_1-" + constant, "b"],
    steps: [
      "Enter the input list and the regression. Read b in the regression parameters, or enter b on a new line.",
      "To check exactly, match constants to get d = " +
        k +
        ". The linear term then comes from 3 times " +
        n +
        " minus 2 times " +
        k +
        ".",
    ],
    answer: 3 * n - 2 * k,
  };
}

function commonMultiplier(n: number, k: number): Setup {
  const decimal = (m: number) => ((m * k) / 100).toFixed(2);
  const left = decimal(n) + "x^2+" + decimal(n + 3) + "x+" + decimal(n + 7);
  const right = "a(" + n + "x^2+" + (n + 3) + "x+" + (n + 7) + ")";
  return {
    title: "Find a common decimal multiplier",
    prompt:
      "The expressions " +
      left +
      " and " +
      right +
      " are equivalent for all real x. What is the value of a?",
    entries: [sampleInputs, left.replaceAll("x", "x_1") + "~" + right.replaceAll("x", "x_1"), "a"],
    steps: [
      "Use the same list of x-values on both sides. The tilde finds the multiplier a.",
      "For a faster hand check, divide the coefficient of x² on the left by the coefficient of x² inside the parentheses.",
    ],
    answer: k / 100,
  };
}

function cubicIdentity(n: number, k: number): Setup {
  const first = "x+" + n;
  const second = k + "x^2-rx+" + k * n * n;
  const product = k + "x^3+" + k * n ** 3;
  return {
    title: "Find a missing term in a product",
    prompt:
      "The functions f and g are defined by f(x) = " +
      first +
      " and g(x) = " +
      second +
      ". If f(x)g(x) = " +
      product +
      " for all real x, what is the value of r?",
    entries: [
      sampleInputs,
      "f(x)=" + first,
      "g(x)=" + second,
      "f(x_1)g(x_1)~" + product.replaceAll("x", "x_1"),
      "r",
    ],
    steps: [
      "Define both functions and fit the product at the sampled inputs. Read r and check that the residual error is close to zero.",
      "To check, the x² coefficient in the product is " +
        k * n +
        " − r. It must be zero because the target expression has no x² term.",
    ],
    answer: k * n,
  };
}

function parabolaBound(n: number, k: number, minimum: boolean): Setup {
  const h = minimum ? -n : n + 1;
  const v = minimum ? -k : k;
  const vertex = "(" + h + ", " + v + ")";
  const distance = Math.abs(1 - h);
  const evaluate = minimum ? "smallest" : "greatest";
  return {
    title: minimum ? "Find a strict lower bound" : "Find a strict upper bound",
    prompt:
      "A parabola has vertex " +
      vertex +
      " and two distinct x-intercepts. Its equation is y = ax^2+bx+c, where a, b, and c are constants. What is the " +
      evaluate +
      " possible integer value of a+b+c?",
    entries: [
      "d=8",
      "x_1=[" + h + "," + h + "-d," + h + "+d]",
      "y_1=[" + v + ",0,0]",
      "y_1~ax_1^2+bx_1+c",
      "a+b+c",
    ],
    steps: [
      "Enter the vertex and the two symmetric roots as lists. Try larger positive values for d to see a+b+c approach " +
        v +
        ".",
      "In vertex form, f(1) = " +
        v +
        " + " +
        distance ** 2 +
        "a. The two intercepts force a to be " +
        (minimum
          ? "positive, so f(1) is strictly above "
          : "negative, so f(1) is strictly below ") +
        v +
        ". As d grows, a approaches zero. The closest integer on the allowed side is attainable by choosing a accordingly.",
    ],
    answer: v + (minimum ? 1 : -1),
  };
}

const problemTypes = [
  coefficientMatch,
  commonMultiplier,
  cubicIdentity,
  (n: number, k: number) => parabolaBound(n, k, true),
  (n: number, k: number) => parabolaBound(n, k, false),
];

export function tildePracticeQuestion(index: number) {
  const variant = Math.floor(index / problemTypes.length);
  const n = 4 + (variant % 31);
  const k = 2 + Math.floor(variant / 31);
  const question = problemTypes[index % problemTypes.length]!(n, k);
  return {
    ...question,
    latex: question.entries.map((entry) => entry.replaceAll("~", "\\sim ")),
    topic: TILDE_TOPIC,
    method: "data" as const,
    advanced: index % problemTypes.length !== 1,
  };
}
