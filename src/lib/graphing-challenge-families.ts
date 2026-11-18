import type { Family } from "./math-module-two";

const advanced = "Advanced Math";
const round = (value: number) => Math.round(value * 1000) / 1000;

export const GRAPHING_CHALLENGE_FAMILIES: Family[] = [
  {
    id: "delta-positive-threshold",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const leading = a + 1,
        linear = 4 * a + b + 9;
      const answer = Math.floor((linear ** 2 - 1) / (4 * leading));
      return [
        `For an integer d, the equation ${leading}x² − ${linear}x + d = 0 has two distinct real solutions. What is the greatest possible value of d?`,
        answer,
        [answer + 1, answer - 1, 2 * answer],
        `The discriminant is ${linear}² − ${4 * leading}d. It must be strictly positive for two distinct solutions, so d < ${linear ** 2}/${4 * leading}. The greatest integer below that bound is ${answer}. In Desmos, increasing d shifts the parabola upward until its two x-intercepts meet.`,
      ];
    },
  },
  {
    id: "delta-absolute-parameter",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const h = a + b,
        leading = b + 2;
      return [
        `The equation ${leading}x² + (p − ${a})x + ${leading * h ** 2} = 0 has exactly one real solution for two distinct values of p. What is the positive difference between those values of p?`,
        4 * leading * h,
        [4 * h, 2 * h, 2 * leading * h],
        `A repeated root requires Δ = 0. Thus (p − ${a})² = 4 × ${leading} × ${leading * h ** 2}, so p − ${a} = ±${2 * leading * h}. The positive difference is ${4 * leading * h}.`,
      ];
    },
  },
  {
    id: "revenue-interval",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const left = a + b + 4,
        right = 3 * a + 5 * b + 8,
        rate = b + 1;
      const sales = rate * (left + right),
        target = rate * left * right;
      return [
        `A ticket model gives revenue R(n) = n(${sales} − ${rate}n) dollars when n tickets are sold. According to the model, for how many positive integer values of n is revenue strictly greater than $${target}?`,
        right - left - 1,
        [right - left, right - left + 1, right - 1],
        `Graph y = x(${sales} − ${rate}x) and y = ${target} in Desmos. The intersection x-values are ${left} and ${right}. The parabola is above the line strictly between them, giving ${right - left - 1} integers.`,
      ];
    },
  },
  {
    id: "graph-rational-crossing",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const numerator = (a + 3) * (b + 5),
        shift = b + 1;
      const linear = a + shift,
        root = (-(shift + linear) + Math.sqrt((shift - linear) ** 2 + 4 * numerator)) / 2;
      const constant = shift * linear - numerator;
      const answer = round(root);
      return [
        `The graphs y = ${numerator}/(x + ${shift}) and y = x + ${linear} intersect at two points. What is the greater x-coordinate, rounded to the nearest thousandth?`,
        answer,
        [
          round(-(shift + linear) - root),
          round(root + shift),
          round(Math.sqrt(numerator + shift * linear)),
        ],
        `Graph the two equations in Desmos and select the rightmost intersection. Algebraically, multiply by x + ${shift} and solve x² + ${shift + linear}x ${constant < 0 ? "−" : "+"} ${Math.abs(constant)} = 0. The greater root is approximately ${answer}.`,
      ];
    },
  },
  {
    id: "delta-same-tangent",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const leading = a + 1,
        h = b + 2,
        m = 2 * leading * h + a,
        constant = a + b;
      const answer = constant - leading * h ** 2;
      return [
        `The line y = ${m}x + k and the parabola y = ${leading}x² + ${a}x + ${constant} intersect at exactly one point. What is k?`,
        answer,
        [constant - h ** 2, constant + leading * h ** 2, -leading * h ** 2],
        `Equating the expressions gives ${leading}x² − ${2 * leading * h}x + ${constant} − k = 0. Set its discriminant to zero, or use Desmos to move the line until it is tangent at x = ${h}. Then k = ${answer}.`,
      ];
    },
  },
  {
    id: "graph-table-parabola",
    level: "hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const center = a + 1,
        height = b ** 2 + 9;
      const y = (x: number) => height - b * (x - center) ** 2;
      const goal = height - 2 * b;
      return [
        `A quadratic model f passes through the points (${center - 2}, ${y(center - 2)}), (${center - 1}, ${y(center - 1)}), (${center}, ${y(center)}), and (${center + 2}, ${y(center + 2)}). What is the larger solution to f(x) = ${goal}, to the nearest thousandth?`,
        round(center + Math.sqrt(2)),
        [round(center - Math.sqrt(2)), center + 2, round(center + Math.sqrt(b))],
        `Enter the four points in a Desmos table and fit y₁ ~ Ax₁² + Bx₁ + C. Intersect the fitted parabola with y = ${goal} and read the rightmost point. The fitted equation is f(x) = ${height} − ${b}(x − ${center})², so the larger x is ${center} + √2.`,
      ];
    },
  },
  {
    id: "delta-two-centers",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const h = a + 3,
        m = b + 2,
        c = h ** 2 + m ** 2;
      const cText = c < 0 ? `− ${-c}` : `+ ${c}`;
      return [
        `For each real t, consider y = x² + 2(t − ${a})x + ${h}t ${cText} and y = ${h}x + ${h}t. There are exactly two values of t for which these graphs intersect at just one point. What is the sum of those two values of t?`,
        2 * a + h,
        [2 * a - h, 2 * a, 2 * a + 2 * h],
        `Subtract the line to get x² + [2(t − ${a}) − ${h}]x ${cText} = 0. Its discriminant equals zero when 2(t − ${a}) − ${h} = ±2√${c}. These two values of t have midpoint ${a} + ${h}/2, so their sum is ${2 * a + h}.`,
      ];
    },
  },
  {
    id: "graph-quartic-gap",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const p = a + 2,
        q = p + b + 1;
      const sum = p + q,
        level = p * q - 3;
      return [
        `The graph of f(x) = x⁴ − ${sum}x² + 3 meets the horizontal line y = −${level} at four points. What is the distance between the two middle intersection x-coordinates, rounded to the nearest thousandth?`,
        round(2 * Math.sqrt(p)),
        [round(2 * Math.sqrt(q)), round(Math.sqrt(q) - Math.sqrt(p)), round(Math.sqrt(p))],
        `Graph both equations in Desmos and compare the intersections closest to x = 0. Equating the expressions gives (x² − ${p})(x² − ${q}) = 0, so the two middle intersections are at −√${p} and √${p}.`,
      ];
    },
  },
  {
    id: "graph-cubic-middle",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const roots = [-a - b, b, a + 2 * b + 1];
      const [x, y, z] = roots as [number, number, number];
      const quadratic = x + y + z,
        j = x * y + x * z + y * z,
        c = -x * y * z;
      return [
        `The graph y = x³ − ${quadratic}x² − ${-j}x + ${c + b} intersects y = ${b} three times. What is the distance from the leftmost intersection x-coordinate to the middle one?`,
        y - x,
        [z - y, z - x, y - x + 1],
        `Graph the cubic and y = ${b} in Desmos and read the left two intersection x-values. Subtracting ${b} from the cubic gives a polynomial with roots ${x}, ${y}, and ${z}. The requested distance is ${y} − (${x}) = ${y - x}.`,
      ];
    },
  },
  {
    id: "graph-circle-secant",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const radius = a + b + 4,
        shift = b + 1;
      const y = a + 1,
        width = 2 * Math.sqrt(radius ** 2 - y ** 2 / 2);
      return [
        `A circle has equation (x − ${shift})² + (y + ${a})² = ${radius ** 2}. The line y = x − ${shift - 1} meets it at two points. What is the distance between those intersection points, to the nearest thousandth?`,
        round(width),
        [round(width / Math.sqrt(2)), 2 * radius, round(width - 1)],
        `Graph both equations in Desmos, then use the distance formula on the two intersection points. The line is ${y}/√2 units from the center, so the chord length is 2√(${radius ** 2} − ${y ** 2}/2).`,
      ];
    },
  },
  {
    id: "delta-gap-constraints",
    level: "very-hard",
    skill: advanced,
    graphing: true,
    introduced: 10,
    create(a, b) {
      const leading = a + 1,
        half = b + 2,
        midpoint = a + b + 2;
      const value = leading * (midpoint ** 2 - half ** 2);
      return [
        `The two x-intercepts of y = ${leading}x² − ${2 * leading * midpoint}x + k are ${2 * half} units apart. What is k?`,
        value,
        [value + leading * half ** 2, value - leading * half ** 2, value / leading],
        `The x-intercept separation is √Δ/${leading}, so Δ = (${2 * leading * half})². Substitute into Δ = (${2 * leading * midpoint})² − ${4 * leading}k. Equivalently, the intercepts lie ${half} units from the axis x = ${midpoint}, and their product equals k/${leading}.`,
      ];
    },
  },
];
