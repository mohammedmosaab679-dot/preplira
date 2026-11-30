import type { ExamFigure, ExamQuestion } from "./exam-bank";
import type { MathShape } from "./math-shapes";
import type { ShapeFamily } from "./sat-style-math-families";
const sign = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const frac = (n: number, d: number): string => {
  const g = (a: number, b: number): number => (b ? g(b, a % b) : Math.abs(a));
  const k = g(n, d);
  return d / k === 1 ? String(n / k) : `${n / k}/${d / k}`;
};
function tangentDiagram(h: number, k: number, a: number, b: number): ExamFigure {
  return {
    kind: "coordinate",
    xRange: [h - a - 2, h + a + 3],
    yRange: [k - a - 2, k + b + 2],
    plots: [
      {
        points: Array.from(
          { length: 81 },
          (_, i) =>
            [h + a * Math.cos((i * Math.PI) / 40), k + a * Math.sin((i * Math.PI) / 40)] as [
              number,
              number,
            ],
        ),
      },
      {
        points: [
          [h + a, k],
          [h + a, k + b],
        ],
      },
      {
        points: [
          [h, k],
          [h + a, k],
        ],
        dashed: true,
      },
    ],
    dots: [
      [h, k],
      [h + a, k],
      [h + a, k + b],
    ],
    description: `Circle with center (${h}, ${k}), point P at (${h + a}, ${k + b}), and the tangent from P meeting a perpendicular radius.`,
  };
}
/** Original seeded reasoning families. Existing v8 rotation and repeat checks remain in charge. */
export const V9_MATH: ShapeFamily[] = [
  {
    id: "v9-absolute-sum-product",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const a = 2 * r.int(1, 5),
        b = a + 2 * r.int(2, 5),
        k = b - a + 2 * r.int(2, 6),
        l = (a + b - k) / 2,
        u = (a + b + k) / 2;
      return {
        prompt: `The equation |x − ${a}| + |x − ${b}| = ${k} has two real solutions. What is their product?`,
        answer: l * u,
        wrong: [l + u, k * k, l * u + k],
        explanation: `Between ${a} and ${b}, the distance sum is ${b - a}, less than ${k}. Outside this interval, 2x − ${a + b} = ±${k}, giving ${l} and ${u}. Their product is ${l * u}.`,
      };
    },
  },
  {
    id: "v9-positive-system-parameter",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = a + r.int(2, 6),
        t = r.int(2, 6),
        c = a * b * t;
      return {
        prompt: `The system x + y = k and ${a}x + ${b}y = ${c} has a solution with x > 0 and y > 0. For how many integer values of k is this possible?`,
        answer: (b - a) * t - 1,
        wrong: [(b - a) * t + 1, (b - a) * t, c],
        explanation: `Solving gives x = (${b}k − ${c})/${b - a} and y = (${c} − ${a}k)/${b - a}. Both are positive exactly when ${a * t} < k < ${b * t}, giving ${(b - a) * t - 1} integers.`,
      };
    },
  },
  {
    id: "v9-affine-addition-identity",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const c = r.int(3, 12),
        m = r.int(2, 7),
        p = r.int(3, 9),
        q = m * p - c;
      return {
        prompt: `A linear function f satisfies f(u + v) = f(u) + f(v) + ${c} for all real u and v. If f(${p}) = ${q}, what is f(−${p})?`,
        answer: -q - 2 * c,
        wrong: [-q, q - 2 * c, -q - c],
        explanation: `Setting u = v = 0 gives f(0) = −${c}. With u = ${p} and v = −${p}, −${c} = ${q} + f(−${p}) + ${c}. Therefore f(−${p}) = ${-q - 2 * c}.`,
      };
    },
  },
  {
    id: "v9-two-budget-bounds",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const n = r.int(18, 32),
        lo = r.int(3, 7),
        hi = lo + r.int(3, 7),
        a = r.int(3, 6),
        b = a + r.int(2, 5),
        c = r.int(7, 12),
        d = c - r.int(2, 4),
        budget = a * n + (b - a) * hi,
        space = c * n - (c - d) * lo;
      return {
        prompt: `A shipment contains ${n} boxes, each small or large. A small box costs $${a} to ship and takes ${c} units of space; a large box costs $${b} and takes ${d} units. Shipping cost cannot exceed $${budget}, and space cannot exceed ${space} units. How many different whole numbers of large boxes satisfy both limits?`,
        answer: hi - lo + 1,
        wrong: [hi - lo, hi + 1, n - lo + 1],
        explanation: `For l large boxes, cost is ${a * n} + ${b - a}l and space is ${c * n} − ${c - d}l. Thus ${lo} ≤ l ≤ ${hi}, giving ${hi - lo + 1} whole numbers.`,
      };
    },
  },
  {
    id: "v9-profit-discount-integer",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const q = r.int(3, 9),
        f = r.int(10, 25),
        g = r.int(5, 16),
        n = f + g + 1;
      return {
        prompt: `An event pays a fixed rental charge of $${q * f} and $${3 * q} per attendee for supplies. Tickets have a listed price of $${5 * q}, but every ticket is sold at a 20% discount. What is the least whole number of attendees needed for revenue minus these costs to exceed $${q * g}?`,
        answer: n,
        wrong: [n - 1, Math.ceil((f + g) / 2), n + 1],
        explanation: `A discounted ticket brings $${4 * q}, leaving $${q} after supplies. Profit exceeds the target when ${q}n − ${q * f} > ${q * g}, or n > ${f + g}. The minimum integer is ${n}.`,
      };
    },
  },
  {
    id: "v9-asymmetric-tolerance",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const m = r.int(20, 40),
        a = r.int(2, 5),
        b = r.int(6, 10),
        lo = m - a,
        hi = m + b;
      return {
        prompt: `A sensor accepts values x for which |2x − ${2 * lo}| ≤ ${2 * (hi - lo)} and x ≥ ${lo + 1}. The accepted interval has midpoint c and length d. What is 2c + d?`,
        answer: 2 * hi,
        wrong: [lo + hi, 2 * lo + 2, hi - lo],
        explanation: `The absolute-value inequality gives ${2 * lo - hi} ≤ x ≤ ${hi}. Intersecting with the other condition gives [${lo + 1}, ${hi}]. The endpoint sum is 2c and the difference is d, so 2c + d is twice the upper endpoint, ${2 * hi}.`,
      };
    },
  },
  {
    id: "v9-quadratic-table-difference",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 6),
        b = r.int(1, 7),
        c = r.int(3, 15),
        h = r.int(2, 4),
        t = r.int(4, 7),
        f = (x: number) => a * x * x + b * x + c;
      return {
        prompt: `The table gives three values of the quadratic function f. What is f(${t * h}) − f(${(t - 1) * h})?`,
        answer: f(t * h) - f((t - 1) * h),
        wrong: [f(2 * h) - f(h), t * (f(h) - f(0)), f(t * h)],
        explanation: `First differences at equal input intervals increase by ${2 * a * h * h}. The first is ${f(h) - f(0)}. The ${t}th is ${f(h) - f(0)} + ${t - 1}(${2 * a * h * h}) = ${f(t * h) - f((t - 1) * h)}.`,
        figure: {
          kind: "table",
          title: "Quadratic function values",
          columns: ["x", "f(x)"],
          rows: [
            { label: "0", values: [f(0)] },
            { label: String(h), values: [f(h)] },
            { label: String(2 * h), values: [f(2 * h)] },
          ],
        },
      };
    },
  },
  {
    id: "v9-remainder-two-values",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(1, 4),
        b = a + r.int(2, 5),
        c = b + r.int(1, 4),
        m = r.int(2, 7),
        n = r.int(3, 10),
        q = r.int(1, 3),
        f = (x: number) => (x - a) * (x - b) * (x + q) + m * x + n;
      return {
        prompt: `Dividing P(x) by (x − ${a})(x − ${b}) gives quotient x + ${q} and remainder mx + n. If P(${a}) = ${f(a)} and P(${b}) = ${f(b)}, what is the remainder when P(x) is divided by x − ${c}?`,
        answer: f(c),
        wrong: [m * c + n, f(c) - n, f(c) + (c - a) * (c - b)],
        explanation: `At the two given inputs the product vanishes, giving m = ${m}, n = ${n}. Thus P(x) = (x − ${a})(x − ${b})(x + ${q}) + ${m}x + ${n}. The requested remainder is P(${c}) = ${f(c)}.`,
      };
    },
  },
  {
    id: "v9-extraneous-parameter",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(2, 8),
        t = r.int(4, 8),
        root = h + t,
        a = t * t - root,
        other = h + 1 - t;
      return {
        prompt: `For a constant k, x = ${root} solves √(x + ${a}) = x − k. What is the other solution obtained by squaring both sides, which does not solve the original equation?`,
        answer: other,
        wrong: [root, root + 1, -root],
        explanation: `Substitution gives k = ${h}. The squared equation has root sum 2k + 1 = ${2 * h + 1}. Subtracting ${root} gives ${other}. That candidate makes x − k negative, so it is extraneous.`,
      };
    },
  },
  {
    id: "v9-root-ratio-constant",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 6),
        p = r.int(2, 5),
        q = p + r.int(1, 4),
        t = r.int(2, 6),
        s = (p + q) * t,
        k = a * p * q * t * t;
      return {
        prompt: `The equation ${a}x² − ${a * s}x + k = 0 has two positive roots in the ratio ${p}:${q}. What is k?`,
        answer: k,
        wrong: [p * q * t * t, a * s, a * (p + q) * t * t],
        explanation: `Write the roots as ${p}u and ${q}u. Their sum is ${s}, so u = ${t}. Their product is k/${a}, giving k = ${a}(${p * t})(${q * t}) = ${k}.`,
      };
    },
  },
  {
    id: "v9-exponential-three-time",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 8),
        b = r.int(2, 4),
        h = r.int(2, 5),
        c = r.int(5, 18),
        f = (t: number) => a * b ** t + c;
      return {
        prompt: `A model is f(t) = ab^(t/${h}) + c, where a and c are positive and b > 1. If f(0) = ${f(0)}, f(${h}) = ${f(1)}, and f(${2 * h}) = ${f(2)}, what is f(${3 * h}) − c?`,
        answer: a * b ** 3,
        wrong: [f(3), b * f(2), a * b * b],
        explanation: `Successive increases have ratio b = (${f(2)} − ${f(1)})/(${f(1)} − ${f(0)}) = ${b}. Then a = ${a}, and f(${3 * h}) − c = ab³ = ${a * b ** 3}.`,
      };
    },
  },
  {
    id: "v9-quadratic-minimum-bound",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        h = r.int(2, 6),
        c = r.int(3, 12),
        v = c - a * h * h,
        b = 2 * a * h;
      return {
        prompt: `For every real x, ${a}x² − ${b}x + ${c} ≥ k. What is the greatest possible value of k?`,
        answer: v,
        wrong: [c, -a * h * h, v - 1],
        explanation: `Completing the square gives ${a}(x − ${h})² ${sign(v)}. The square is at least zero and equals zero at x = ${h}. Thus k cannot exceed ${v}, and that bound holds for all x.`,
      };
    },
  },
  {
    id: "v9-cubic-coefficient-condition",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 6),
        b = r.int(2, 7),
        c = r.int(1, 4),
        s = a + b + c,
        p = a * b + a * c + b * c,
        k = a * b * c;
      return {
        prompt: `The polynomial P(x) = x³ − ${s}x² + mx − ${k} is divisible by x − ${a}. The quotient is a quadratic whose zeros have product n. What is m + n?`,
        answer: p + b * c,
        wrong: [p, b * c, s + b * c],
        explanation: `P(${a}) = 0 gives m = ${p}. The product of all zeros is ${k}, so the other two have product n = ${k}/${a} = ${b * c}. Therefore m + n = ${p + b * c}.`,
      };
    },
  },
  {
    id: "v9-line-quadratic-two-positive",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        s = r.int(2, 6),
        b = 2 * a * s;
      return {
        prompt: `The equation ${a}x² − ${b}x + k = 0 has two distinct positive real solutions. How many positive integer values of k satisfy this condition?`,
        answer: a * s * s - 1,
        wrong: [a * s * s, a * s * s + 1, s * s - 1],
        explanation: `The root sum is positive. Both roots are positive if k > 0 and the discriminant is positive, which requires k < ${a * s * s}. Thus k ranges from 1 to ${a * s * s - 1}.`,
      };
    },
  },
  {
    id: "v9-frequency-mean-median",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = r.int(3, 7),
        n = r.int(2, 6),
        c = a + n + b,
        base = r.int(5, 20),
        step = 2 * r.int(2, 6),
        total = 2 * c,
        sum = base * total + step * (b + 2 * n + 3 * c);
      return {
        prompt: `The data set in the table contains ${total} values and has mean ${frac(sum, total)}. The unknown frequencies p and q are integers. What is the median?`,
        answer: base + 2.5 * step,
        wrong: [base + 2 * step, base + 3 * step, base + step],
        explanation: `The count gives p + q = ${n + c}, while accounting for the known frequencies and subtracting ${base} from every value gives ${2 * step}p + ${3 * step}q = ${step * (2 * n + 3 * c)}. Solving gives p = ${n}, q = ${c}. The middle entries are ${base + 2 * step} and ${base + 3 * step}, whose average is ${base + 2.5 * step}.`,
        figure: {
          kind: "table",
          title: "Recorded values",
          columns: ["Value", "Frequency"],
          rows: [
            { label: String(base), values: [a] },
            { label: String(base + step), values: [b] },
            { label: String(base + 2 * step), values: ["p"] },
            { label: String(base + 3 * step), values: ["q"] },
          ],
        },
      };
    },
  },
  {
    id: "v9-conditional-reverse-count",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = r.int(3, 6),
        t = r.int(3, 8),
        m = a * b * t,
        e = 2 * m,
        total = b * t + 2 * a * t;
      return {
        prompt: `A program has twice as many evening participants as morning participants. Exactly 1/${a} of morning participants and 1/${b} of evening participants completed a project. There were ${total} completions altogether. How many participants were in the program?`,
        answer: m + e,
        wrong: [m, e, m + e + total],
        explanation: `With m morning participants, m/${a} + 2m/${b} = ${total}. This gives m = ${m}; the total is 3m = ${m + e}.`,
      };
    },
  },
  {
    id: "v9-replaced-observation-spread",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const n = 2 * r.int(5, 12),
        m = r.int(30, 50),
        a = r.int(3, 8),
        b = a + r.int(2, 6),
        v = 2 * (b * b - a * a);
      return {
        prompt: `A set of ${n} measurements has mean ${m}. Two measurements, ${m - a} and ${m + a}, are replaced by ${m - b} and ${m + b}. By how much does the sum of squared distances from the mean increase?`,
        answer: v,
        wrong: [v / 2, 2 * (b - a), 0],
        explanation: `The pair sum is unchanged, so the mean stays ${m}. The squared distances change from 2(${a})² to 2(${b})², increasing their sum by ${v}.`,
      };
    },
  },
  {
    id: "v9-percentage-point-inverse",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const p = 10 * r.int(2, 4),
        d = 5 * r.int(2, 4),
        t = 10 * r.int(2, 6),
        n = t * (100 - p - d),
        added = t * d;
      return {
        prompt: `Initially, ${p}% of a collection consists of historical maps. After ${added} historical maps are added, the percentage increases by ${d} percentage points. No other items change. How many items were originally in the collection?`,
        answer: n,
        wrong: [n + added, (n * p) / 100, n - added],
        explanation: `For original size N, (${p / 100}N + ${added})/(N + ${added}) = ${(p + d) / 100}. Both counts change; solving gives N = ${n}.`,
      };
    },
  },
  {
    id: "v9-density-unit-two-solids",
    domain: 2,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = r.int(3, 7),
        rho = r.int(2, 6),
        t = r.int(2, 5),
        v = a * b * t,
        m = rho * v;
      return {
        prompt: `A rectangular plate is ${a} centimeters by ${b} centimeters and ${t} millimeters thick. Its mass is ${m} grams. A cube of the same material has mass ${10 * m} grams. What is the volume of the cube, in cubic centimeters?`,
        answer: v,
        wrong: [10 * v, v / 10, m],
        explanation: `The plate has volume ${v / 10} cm³. Equal density and ten times the mass imply ten times the volume, or ${v} cm³.`,
      };
    },
  },
  {
    id: "v9-similar-frustum-ratio",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 4),
        b = a + r.int(2, 4),
        v = 3 * b ** 3;
      return {
        prompt: `A plane parallel to a cone's base removes a smaller cone from its tip. The smaller cone's height is ${a}/${b} of the original height. The original volume is ${v}π cubic centimeters. If the remaining solid has volume kπ, what is k?`,
        answer: 3 * (b ** 3 - a ** 3),
        wrong: [3 * (b ** 3 - a * b * b), 3 * a ** 3, v],
        explanation: `Similar-cone volumes scale with the cube of the height ratio. The removed volume is ${3 * a ** 3}π; subtracting from ${v}π gives k = ${3 * (b ** 3 - a ** 3)}.`,
        figure: { kind: "cone", radius: "r", height: "h", slant: "ℓ", cutRatio: a / b },
      };
    },
  },
  {
    id: "v9-right-triangle-altitude-perimeter",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 8);
      return {
        prompt: `The altitude from the right angle to the hypotenuse of a right triangle divides the hypotenuse into segments of lengths ${9 * t} and ${16 * t}. What is the triangle's perimeter?`,
        answer: 60 * t,
        wrong: [25 * t, 50 * t, 70 * t],
        explanation: `The hypotenuse is ${25 * t}. Each leg squared equals that hypotenuse times its adjacent segment, giving legs ${15 * t} and ${20 * t}. Their sum is ${60 * t}.`,
        figure: {
          kind: "right-triangle",
          vertical: "a",
          base: "b",
          hypotenuse: "",
          altitudeSegments: [String(9 * t), String(16 * t)],
        },
      };
    },
  },
  {
    id: "v9-annulus-chord",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 10);
      return {
        prompt: `Two circles have the same center. A chord of the larger circle is tangent to the smaller and has length ${6 * t}. The region inside the larger circle and outside the smaller has area kπ. What is k?`,
        answer: 9 * t * t,
        wrong: [36 * t * t, 3 * t, 18 * t * t],
        explanation: `The radius to tangency bisects the chord at a right angle. For radii R and r, R² − r² = (${3 * t})², so the annular area is ${9 * t * t}π.`,
        figure: { kind: "annulus-chord", chord: String(6 * t) },
      };
    },
  },
  {
    id: "v9-coordinate-circle-tangent-length",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(2, 8),
        k = r.int(2, 8),
        t = r.int(2, 5),
        a = 3 * t,
        b = 4 * t;
      return {
        prompt: `A circle has equation (x − ${h})² + (y − ${k})² = ${a * a}. Point P has coordinates (${h + a}, ${k + b}). A segment from P tangent to the circle has length t. What is t²?`,
        answer: b * b,
        wrong: [a * a + b * b, a * a, 2 * a * a + b * b],
        explanation: `The squared distance from P to the center is ${a * a + b * b}. The tangent and radius form a right triangle, giving t² = ${a * a + b * b} − ${a * a} = ${b * b}.`,
        figure: tangentDiagram(h, k, a, b),
      };
    },
  },
  {
    id: "v9-sector-composite-perimeter",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const t = r.int(2, 8),
        radius = 6 * t,
        angle = r.pick([60, 120]),
        arc = (radius * angle) / 180;
      return {
        prompt: `A sector has central angle ${angle}° and area ${(radius * radius * angle) / 360}π square centimeters. Its perimeter is a + bπ centimeters, where a and b are integers. What is a + b?`,
        answer: 2 * radius + arc,
        wrong: [2 * radius, arc, radius + arc],
        explanation: `The sector area gives radius ${radius}. Its boundary has two radii plus an arc of length ${arc}π, so a + b = ${2 * radius + arc}.`,
        figure: { kind: "sector", radius: "r", angle },
      };
    },
  },
  {
    id: "v9-absolute-window-count",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(1, 5),
        t = r.int(2, 5),
        left = r.int(1, 5),
        right = r.int(2, 6),
        l = h - t - left,
        u = h + t + right;
      return {
        prompt: `How many integers x satisfy both ${l} ≤ x ≤ ${u} and |3x − ${3 * h}| > ${3 * t}?`,
        answer: left + right,
        wrong: [left + right - 1, left + right + 1, 2 * t + 1],
        explanation: `The absolute-value condition gives x < ${h - t} or x > ${h + t}. There are ${left} integers from ${l} to ${h - t - 1} and ${right} from ${h + t + 1} to ${u}, giving ${left + right}.`,
      };
    },
  },
  {
    id: "v9-affine-composition-equation",
    domain: 0,
    difficulty: "advanced",
    make: (r) => {
      const m = r.int(2, 5),
        b = r.int(2, 8),
        x = r.int(2, 7),
        p = r.int(1, 4),
        c = (m * m - 1) * x + (m + 1) * b;
      return {
        prompt: `The linear function f has slope ${m} and satisfies f(${p}) = ${m * p + b}. If f(f(x)) = x + ${c}, what is x?`,
        answer: x,
        wrong: [m * x + b, x + 1, c],
        explanation: `The given value makes f(t) = ${m}t + ${b}. Therefore f(f(x)) = ${m * m}x + ${(m + 1) * b}. Equating this to x + ${c} gives x = ${x}.`,
      };
    },
  },
  {
    id: "v9-linear-interval-image",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 6),
        gap = r.int(2, 5),
        m = r.int(2, 7),
        b = r.int(3, 10),
        h = r.int(3, 8),
        w = r.int(2, 6);
      return {
        prompt: `For the linear function f, f(${a}) = ${m * a + b} and f(${a + gap}) = ${m * (a + gap) + b}. On the interval defined by |2x − ${2 * h}| ≤ ${2 * w}, what is the difference between the greatest and least values of f(x)?`,
        answer: 2 * m * w,
        wrong: [m * w, 2 * w, 2 * m * w + b],
        explanation: `The slope is ${m}. The allowed x-values range from ${h - w} to ${h + w}, an interval of length ${2 * w}. The output difference is ${m}(${2 * w}) = ${2 * m * w}.`,
      };
    },
  },
  {
    id: "v9-signed-linear-table",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 7),
        h = r.int(2, 5),
        m = r.int(2, 6),
        b = r.int(15, 30),
        t = r.int(2, 8);
      return {
        prompt: `The table gives values of a linear function f. What is f(−${t})?`,
        answer: m * t + b,
        wrong: [b - m * t, b + m * (t + h), b - m * (t + h)],
        explanation: `The slope is −${m}, so f(x) = −${m}x + ${b}. Substitution gives f(−${t}) = ${m * t + b}.`,
        figure: {
          kind: "table",
          title: "Linear readings",
          columns: ["x", "f(x)"],
          rows: [
            { label: String(a), values: [b - m * a] },
            { label: String(a + h), values: [b - m * (a + h)] },
          ],
        },
      };
    },
  },
  {
    id: "v9-average-speed-return",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const a = r.pick([12, 18, 24]),
        b = 2 * a,
        d = r.int(3, 8) * a;
      return {
        prompt: `A cyclist travels ${d} kilometers at ${a} kilometers per hour and returns over the same route at ${b} kilometers per hour. What is the average speed for the entire trip, in kilometers per hour?`,
        answer: (4 * a) / 3,
        wrong: [(a + b) / 2, a, b],
        explanation: `The distance is ${2 * d}. The total time is ${d / a} + ${d / b} = ${d / a + d / b} hours. Dividing gives ${(4 * a) / 3} kilometers per hour, rather than the arithmetic mean of speeds.`,
      };
    },
  },
  {
    id: "v9-intercept-coordinate-midpoint",
    domain: 0,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 6),
        b = r.int(3, 7),
        s = r.int(2, 5),
        c = r.int(2, 6),
        y = 2 * b - c;
      return {
        prompt: `The midpoint of segment AB is (${a}, ${b}), and A has coordinates (${a - s}, ${c}). Point B lies on the line y = ${s}x + k. What is k?`,
        answer: y - s * (a + s),
        wrong: [y, b - s * a, y - s * (a - s)],
        explanation: `The midpoint formulas give B = (${a + s}, ${y}). Substitute into the line: k = ${y} − ${s}(${a + s}) = ${y - s * (a + s)}.`,
      };
    },
  },
  {
    id: "v9-root-scaling-leading",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 6),
        h = r.int(3, 8),
        d = r.int(2, 5),
        b = r.int(2, 4),
        k = a * d * d;
      return {
        prompt: `A quadratic function is f(x) = a(x − ${h})² − ${k}, where a is positive. The two x-intercepts of y = f(${b}x) are ${2 * d}/${b} units apart. What is a?`,
        answer: a,
        wrong: [k, a * b * b, d * d],
        explanation: `The zeros of f are ${h} ± √(${k}/a). Replacing x with ${b}x divides their separation by ${b}. Thus √(${k}/a) = ${d}, giving a = ${a}.`,
      };
    },
  },
  {
    id: "v9-quartic-positive-product",
    domain: 1,
    difficulty: "advanced",
    make: (r) => {
      const a = r.int(2, 5),
        b = a + r.int(1, 4),
        sum = a * a + b * b,
        prod = a * a * b * b;
      return {
        prompt: `The equation x⁴ − ${sum}x² + ${prod} = 0 has two positive solutions. What is the square of the sum of these positive solutions?`,
        answer: (a + b) ** 2,
        wrong: [sum, prod, (b - a) ** 2],
        explanation: `Using u = x² gives two positive roots with sum ${sum} and product ${prod}. If the positive x-values are p and q, p² + q² = ${sum} and pq = √(${prod}) = ${a * b}. Hence (p + q)² = ${sum} + ${2 * a * b} = ${(a + b) ** 2}.`,
      };
    },
  },
  {
    id: "v9-exponent-inverse-units",
    domain: 1,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(2, 7),
        h = r.int(2, 5),
        b = r.int(2, 4),
        t = r.int(2, 5);
      return {
        prompt: `A model gives a population after t hours as P(t) = ${a}(${b})^(t/${h}). A second expression for the same model is P(t) = ${a}(c)^t. What is c^${h * t}?`,
        answer: b ** t,
        wrong: [b ** (h * t), b * t, b ** t + 1],
        explanation: `The equivalent bases satisfy c = ${b}^(1/${h}). Raising to ${h * t} yields c^${h * t} = ${b}^${t} = ${b ** t}.`,
      };
    },
  },
  {
    id: "v9-two-group-rate-shift",
    domain: 2,
    difficulty: "standard",
    make: (r) => {
      const a = r.int(3, 8),
        b = r.int(2, 6),
        ma = r.int(30, 50),
        mb = ma + 5 * r.int(2, 6),
        added = a + b;
      return {
        prompt: `A group of ${a} students has mean score ${ma}, and a group of ${b} other students has mean score ${mb}. Each student in the first group receives ${added} additional points; the second group's scores do not change. By how much does the mean of the combined groups increase?`,
        answer: a,
        wrong: [added, b, a * added],
        explanation: `The total increases by ${a}(${added}) points among ${added} students. The combined mean therefore increases by ${a}.`,
      };
    },
  },
  {
    id: "v9-sample-response-bound",
    domain: 2,
    difficulty: "standard",
    make: (r) => {
      const n = 10 * r.int(5, 12),
        answered = n - 10 * r.int(1, 3),
        yes = Math.floor(answered / 2),
        limit = (100 * (yes + n - answered)) / n;
      return {
        prompt: `Of ${n} people asked to vote on a proposal, ${answered} responded and ${yes} voted yes. Every other respondent voted no. What is the greatest possible number of yes votes among all ${n} people, if every nonrespondent eventually votes?`,
        answer: yes + n - answered,
        wrong: [yes, n, answered - yes],
        explanation: `At most ${n - answered} additional yes votes are possible, one from each nonrespondent. Adding to the ${yes} known yes votes gives ${yes + n - answered}.`,
      };
    },
  },
  {
    id: "v9-circle-center-two-points",
    domain: 3,
    difficulty: "advanced",
    make: (r) => {
      const h = r.int(2, 7),
        k = r.int(2, 8),
        t = r.int(2, 6),
        x = h + 3 * t,
        y = k + 4 * t;
      return {
        prompt: `A circle has center (h, ${k}) and passes through (${x}, ${y}) and (${h - 3 * t}, ${y}). Its area is cπ square units. What is c?`,
        answer: 25 * t * t,
        wrong: [9 * t * t, 16 * t * t, 5 * t],
        explanation: `The equal-height points have midpoint x-coordinate ${h}, so h = ${h}. The radius squared is (${x} − ${h})² + (${y} − ${k})² = ${25 * t * t}, which is c.`,
        figure: { kind: "circle", radius: "r" },
      };
    },
  },
];
const routineKeys = new Set([
  "discriminant-count",
  "v8-tanks-ratio",
  "v8-ticket-relation",
  "v8-difference-function",
  "v8-percent-chain",
  "v8-missing-group-mean",
  "v8-fill-time",
]);
export function demandShapeV9(shape: MathShape): MathShape {
  const probe = shape.make(139, "advanced", false);
  const routine =
    routineKeys.has(shape.key) ||
    Boolean(
      probe &&
      (/How many distinct real solutions does the equation x² [＋+−]/.test(probe.prompt) ||
        /The expression \(x [−+] \d+\)\(x [−+] \d+\) is expanded/.test(probe.prompt) ||
        /The functions f and g are defined by f\(t\).*For what value of t does f\(t\)/.test(
          probe.prompt,
        )),
    );
  if (!routine || !shape.difficulties.has("advanced")) return shape;
  return {
    ...shape,
    difficulties: new Set([...shape.difficulties].map((d) => (d === "advanced" ? "standard" : d))),
    make: (seed, d, typed) => {
      const q = shape.make(seed, d, typed);
      return q ? { ...q, difficulty: "standard" } : undefined;
    },
  };
}
/** Convert eligible numeric choices without choosing easier or repeated content. */
export function balanceTypedV9(
  qs: ExamQuestion[],
  seed: number,
  moduleNumber: 1 | 2,
): ExamQuestion[] {
  const form = seed % 104729 === 0 ? seed / 104729 : seed,
    target = 5 + ((form + moduleNumber) % 2);
  let left = target - qs.filter((q) => q.input === "number").length;
  return qs.map((q) => {
    if (
      left <= 0 ||
      q.input !== "choice" ||
      q.choiceFigures?.length ||
      /which|following|could be/i.test(q.prompt)
    )
      return q;
    const answer = q.choices[Number(q.answer)]?.replace(/−/g, "-");
    if (!answer || !/^[-]?\d+(?:\.\d+)?(?:\/\d+)?$/.test(answer) || answer.length > 10) return q;
    left--;
    return { ...q, choices: [], answer, input: "number" };
  });
}
