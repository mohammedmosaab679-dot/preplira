import type { ActDraft, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part E: number properties, pre-algebra and elementary algebra word problems, and plane
 * geometry (30 templates). Each template builds the key from random values, checks it a second way,
 * and writes three wrong answers from specific mistakes. Collisions are dropped and numeric answers
 * are topped up with small slips, so a seed never yields two identical choices.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const plain = (v: number) => String(v);
const deg = (v: number) => `${v}°`;
const dec = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0+$/, ""));

function must(ok: boolean, message: string) {
  if (!ok) throw new Error(message);
}

/** Two different numbers from lo..hi with no common factor. */
function coprimePair(r: ActRandom, lo: number, hi: number): [number, number] {
  for (let i = 0; i < 200; i++) {
    const p = r.int(lo, hi);
    const q = r.int(lo, hi);
    if (p !== q && gcd(p, q) === 1) return [p, q];
  }
  throw new Error("no coprime pair");
}

/** Builds a numeric draft: wrong values that repeat the key or each other are dropped. */
function num(
  prompt: string,
  answer: number,
  candidates: number[],
  explanation: string,
  fmt: (v: number) => string = plain,
  allowDecimal = false,
): ActDraft {
  const ok = (v: number) =>
    Number.isFinite(v) && (allowDecimal || Number.isInteger(v)) && (answer <= 0 || v > 0);
  const key = fmt(answer);
  const out: string[] = [];
  const add = (v: number) => {
    if (!ok(v)) return;
    const s = fmt(v);
    if (s !== key && !out.includes(s)) out.push(s);
  };
  candidates.forEach(add);
  for (const d of [1, -1, 2, -2, 3, -3, 5, -5, 10, -10]) add(answer + d);
  must(out.length >= 3, "not enough distinct wrong answers");
  return { prompt, answer: key, wrong: [out[0]!, out[1]!, out[2]!], explanation };
}

/** Builds a draft whose choices are already text (expressions). */
function txt(prompt: string, answer: string, candidates: string[], explanation: string): ActDraft {
  const out: string[] = [];
  for (const c of candidates) if (c !== answer && !out.includes(c)) out.push(c);
  must(out.length >= 3, "not enough distinct wrong answers");
  return { prompt, answer, wrong: [out[0]!, out[1]!, out[2]!], explanation };
}

export const ACT_MATH_E: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1
  {
    id: "e-gcf-pair",
    skill: "Greatest common factor",
    level: 1,
    make: (r) => {
      const g = r.int(2, 12);
      const [p, q] = coprimePair(r, 2, 9);
      const a = g * p;
      const b = g * q;
      let best = 1;
      for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) best = d;
      must(best === g, "gcf");
      return num(
        `What is the greatest common factor of ${a} and ${b}?`,
        g,
        [lcm(a, b), Math.abs(a - b), Math.min(a, b), 1],
        `Both ${a} and ${b} are multiples of ${g}, and after dividing by ${g} the quotients ${p} and ${q} share no factor, so ${g} is the greatest common factor. The least common multiple ${lcm(a, b)} is a different quantity, and the difference ${Math.abs(a - b)} is not generally a common factor.`,
      );
    },
  },
  {
    id: "e-prime-factor-sum",
    skill: "Prime factors",
    level: 1,
    make: (r) => {
      const [p, q, s] = r.shuffle([2, 3, 5, 7, 11, 13]).slice(0, 3) as [number, number, number];
      const e = r.int(2, 3);
      const N = p ** e * q * s;
      let m = N;
      const found = new Set<number>();
      for (let f = 2; f <= m; f++)
        while (m % f === 0) {
          found.add(f);
          m /= f;
        }
      const sum = [...found].reduce((a, b) => a + b, 0);
      must(sum === p + q + s, "prime sum");
      return num(
        `What is the sum of the distinct prime factors of ${N}?`,
        p + q + s,
        [p * e + q + s, p + q + s + 1, p * q * s, N / (p * q * s)],
        `Factor ${N} = ${p}${e === 2 ? "²" : "³"} · ${q} · ${s}. The distinct primes are ${p}, ${q} and ${s}, which add to ${p + q + s}. Counting the repeated factor ${p} each time it appears would give ${p * e + q + s}, and adding 1 is wrong because 1 is not prime.`,
      );
    },
  },
  {
    id: "e-multiples-count",
    skill: "Multiples in a range",
    level: 1,
    make: (r) => {
      const k = r.int(3, 9);
      const a = r.int(2, 8);
      const b = a + r.int(4, 22);
      const lo = k * a - r.int(0, k - 1);
      const hi = k * b + r.int(0, k - 1);
      let count = 0;
      for (let v = lo; v <= hi; v++) if (v % k === 0) count++;
      must(count === b - a + 1, "count");
      return num(
        `How many multiples of ${k} are there from ${lo} to ${hi}, inclusive?`,
        count,
        [b - a, b - a + 2, Math.floor((hi - lo) / k), Math.ceil((hi - lo) / k)],
        `The smallest multiple of ${k} in the range is ${k * a} and the largest is ${k * b}. Counting both ends, there are ${b} − ${a} + 1 = ${count} multiples. Subtracting without adding 1 leaves out one endpoint and gives ${b - a}.`,
      );
    },
  },
  {
    id: "e-polygon-angle-sum",
    skill: "Interior angles of a polygon",
    level: 1,
    make: (r) => {
      const n = r.int(5, 18);
      const sum = (n - 2) * 180;
      must(sum === n * 180 - 360, "angle sum");
      return num(
        `What is the sum of the measures of the interior angles of a convex polygon with ${n} sides?`,
        sum,
        [(n - 1) * 180, n * 180, (n - 2) * 360, (n - 3) * 180],
        `A convex polygon with ${n} sides splits into ${n - 2} triangles from one vertex, and each triangle has 180°, so the sum is ${n - 2} · 180 = ${sum}°. Using ${n - 1} triangles or ${n} triangles overcounts.`,
        deg,
      );
    },
  },
  {
    id: "e-exterior-sides",
    skill: "Regular polygon exterior angles",
    level: 1,
    make: (r) => {
      const d = r.pick([9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72]);
      const n = 360 / d;
      must(Number.isInteger(n) && (n - 2) * 180 === n * (180 - d), "sides");
      const wrong360 = 360 / (180 - d);
      return num(
        `Each exterior angle of a regular polygon measures ${d}°. How many sides does the polygon have?`,
        n,
        [180 / d, wrong360, 360 - d],
        `The exterior angles of any convex polygon add to 360°, and in a regular polygon they are equal, so the number of sides is 360 ÷ ${d} = ${n}. Dividing 180 by ${d} confuses the exterior total with a straight angle.`,
      );
    },
  },
  {
    id: "e-trapezoid-area",
    skill: "Area of a trapezoid",
    level: 1,
    make: (r) => {
      const b1 = r.int(4, 16);
      let b2 = r.int(4, 18);
      if (b2 === b1) b2 += 2;
      let h = r.int(3, 14);
      if ((b1 + b2) % 2 === 1 && h % 2 === 1) h += 1;
      const area = ((b1 + b2) * h) / 2;
      must(Number.isInteger(area) && area === ((b1 + b2) / 2) * h, "trapezoid");
      const unit = r.pick(["inches", "centimeters", "feet", "meters"]);
      return num(
        `A trapezoid has parallel sides of lengths ${b1} ${unit} and ${b2} ${unit}, and the distance between them is ${h} ${unit}. What is the area of the trapezoid, in square ${unit}?`,
        area,
        [(b1 + b2) * h, b1 * b2, (b1 + b2) / 2, b1 * h],
        `The area is the average of the parallel sides times the height: (${b1} + ${b2}) / 2 · ${h} = ${area}. Leaving out the division by 2 gives ${(b1 + b2) * h}, and the average of the sides alone gives only ${(b1 + b2) / 2}.`,
      );
    },
  },
  {
    id: "e-parallelogram-area",
    skill: "Area of a parallelogram",
    level: 1,
    make: (r) => {
      const b = r.int(5, 20);
      const h = r.int(3, 12);
      const s = h + r.int(1, 5);
      const area = b * h;
      must(s > h && area === h * b, "parallelogram");
      return num(
        `A parallelogram has a base of ${b} inches, a slanted side of ${s} inches, and a height of ${h} inches. What is the area, in square inches, of the parallelogram?`,
        area,
        [b * s, (b * h) / 2, 2 * (b + s), b + h],
        `The area of a parallelogram is base times perpendicular height, so ${b} · ${h} = ${area}. The slanted side of ${s} is longer than the height and would give ${b * s}, which overstates the area.`,
      );
    },
  },
  {
    id: "e-square-area-perimeter",
    skill: "Square area and perimeter",
    level: 1,
    make: (r) => {
      const s = r.int(3, 19);
      const A = s * s;
      must(Math.sqrt(A) === s, "square");
      return num(
        `A square has an area of ${A} square centimeters. What is the perimeter, in centimeters, of the square?`,
        4 * s,
        [s, 2 * s, A, 4 * A],
        `The side length is the square root of ${A}, which is ${s}, so the perimeter is 4 · ${s} = ${4 * s}. Using the side alone gives ${s}, and doubling it gives only half of the perimeter.`,
      );
    },
  },
  {
    id: "e-supplement-complement",
    skill: "Complementary and supplementary angles",
    level: 1,
    make: (r) => {
      const comp = r.int(0, 1) === 0;
      const total = comp ? 90 : 180;
      const x = r.int(11, comp ? 79 : 169);
      must(x + (total - x) === total, "angles");
      const word = comp ? "complement" : "supplement";
      return num(
        `What is the measure of the ${word} of an angle that measures ${x}°?`,
        total - x,
        [(comp ? 180 : 90) - x, x, 360 - x, total + x],
        `${comp ? "Complementary" : "Supplementary"} angles add to ${total}°, so the ${word} is ${total} − ${x} = ${total - x}°. Subtracting from ${comp ? 180 : 90} instead uses the other angle relationship.`,
        deg,
      );
    },
  },
  {
    id: "e-map-scale",
    skill: "Scale drawings",
    level: 1,
    make: (r) => {
      const f = r.int(2, 12);
      const a = r.int(3, 14) + r.pick([0, 0.5]);
      const real = f * a;
      must(Math.abs(real / f - a) < 1e-9, "scale");
      const thing = r.pick(["wall", "hallway", "garden fence", "room"]);
      return num(
        `In a scale drawing, 1 inch represents ${f} feet. A ${thing} is drawn ${dec(a)} inches long. How many feet long is the actual ${thing}?`,
        real,
        [a / f, a + f, 12 * a],
        `Each inch stands for ${f} feet, so ${dec(a)} inches represent ${dec(a)} · ${f} = ${dec(real)} feet. Dividing by the scale gives ${dec(a / f)} and adds a unit that does not belong.`,
        dec,
        true,
      );
    },
  },

  // ---------------------------------------------------------------- level 2
  {
    id: "e-remainder-least",
    skill: "Remainders",
    level: 2,
    make: (r) => {
      const m = r.int(5, 12);
      const rem = r.int(1, m - 1);
      const lo = r.int(20, 150);
      let N = lo + 1;
      while (N % m !== rem) N++;
      must(N === lo + 1 + ((((rem - (lo + 1)) % m) + m) % m), "remainder");
      const nextMultiple = Math.ceil((lo + 1) / m) * m;
      return num(
        `What is the least integer greater than ${lo} that leaves a remainder of ${rem} when divided by ${m}?`,
        N,
        [lo + rem, N - m, N + m, nextMultiple],
        `Numbers with remainder ${rem} on division by ${m} have the form ${m}k + ${rem}. The first one above ${lo} is ${N}, since ${N} = ${m} · ${(N - rem) / m} + ${rem}. The next multiple of ${m}, ${nextMultiple}, has remainder 0, and ${N - m} is not greater than ${lo}.`,
      );
    },
  },
  {
    id: "e-lcm-flash",
    skill: "Least common multiple in context",
    level: 2,
    make: (r) => {
      const g = r.int(2, 6);
      const [p, q] = coprimePair(r, 2, 7);
      const a = g * p;
      const b = g * q;
      const L = lcm(a, b);
      must(L % a === 0 && L % b === 0 && L === g * p * q, "lcm");
      const [c1, c2] = r.pick([
        ["red", "blue"],
        ["green", "white"],
        ["yellow", "red"],
      ]);
      return num(
        `A ${c1} light flashes every ${a} seconds and a ${c2} light flashes every ${b} seconds. The two lights flash together at time 0. How many seconds after that do they next flash together?`,
        L,
        [a * b, a + b, g, L / 2],
        `The lights flash together at common multiples of ${a} and ${b}, and the first is the least common multiple, ${L}. The product ${a * b} is also a common multiple but not the first one, because ${a} and ${b} share the factor ${g}.`,
      );
    },
  },
  {
    id: "e-divisor-count",
    skill: "Number of divisors",
    level: 2,
    make: (r) => {
      let p = 2;
      let q = 3;
      let a = 1;
      let b = 1;
      let N = 6;
      for (let i = 0; i < 50; i++) {
        [p, q] = r.shuffle([2, 3, 5, 7]).slice(0, 2) as [number, number];
        a = r.int(1, 4);
        b = r.int(1, 3);
        N = p ** a * q ** b;
        if (N <= 2500) break;
      }
      let count = 0;
      for (let d = 1; d <= N; d++) if (N % d === 0) count++;
      must(count === (a + 1) * (b + 1), "divisors");
      return num(
        `How many positive integers divide ${N} evenly?`,
        count,
        [a * b, a + b, (a + 1) * (b + 1) - 1, a + b + 2],
        `Since ${N} = ${p}${a === 1 ? "" : a === 2 ? "²" : a === 3 ? "³" : "⁴"} · ${q}${b === 1 ? "" : b === 2 ? "²" : "³"}, each divisor uses between 0 and ${a} factors of ${p} and between 0 and ${b} factors of ${q}. That gives (${a} + 1)(${b} + 1) = ${count} divisors, including 1 and ${N}.`,
      );
    },
  },
  {
    id: "e-complement-multiple",
    skill: "Angle word problems",
    level: 2,
    make: (r) => {
      const k = r.int(2, 4);
      const y = r.int(5, Math.floor(88 / (k + 1)));
      const x = 90 - y;
      const c = x - k * y;
      must(c > 0 && x + y === 90 && x === k * y + c, "angle");
      return num(
        `An angle measures ${c}° more than ${k === 2 ? "twice" : k === 3 ? "3 times" : "4 times"} its complement. What is the measure of the angle?`,
        x,
        [y, k * y, 90 - c, 180 - y],
        `Let the complement be y, so the angle is 90 − y. Then 90 − y = ${k}y + ${c}, which gives ${k + 1}y = ${90 - c} and y = ${y}. The angle is 90 − ${y} = ${x}°. The value ${y}° is only the complement.`,
        deg,
      );
    },
  },
  {
    id: "e-diagonal-count",
    skill: "Diagonals of a polygon",
    level: 2,
    make: (r) => {
      const n = r.int(6, 20);
      const D = (n * (n - 3)) / 2;
      must(Number.isInteger(D) && D === (n * (n - 1)) / 2 - n, "diagonals");
      return num(
        `How many diagonals does a convex polygon with ${n} sides have?`,
        D,
        [(n * (n - 1)) / 2, n * (n - 3), n - 3, (n * (n - 2)) / 2],
        `Each of the ${n} vertices connects to ${n - 3} others by a diagonal, and each diagonal is counted from both ends, so there are ${n} · ${n - 3} / 2 = ${D}. Leaving out the division by 2 double counts, and ${(n * (n - 1)) / 2} counts the sides as well.`,
      );
    },
  },
  {
    id: "e-regular-interior",
    skill: "Interior angle of a regular polygon",
    level: 2,
    make: (r) => {
      const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]);
      const a = ((n - 2) * 180) / n;
      must(Number.isInteger(a) && a === 180 - 360 / n, "interior");
      return num(
        `What is the measure of each interior angle of a regular polygon with ${n} sides?`,
        a,
        [360 / n, (n - 2) * 180, 180 / n, ((n - 1) * 180) / n],
        `The interior angles add to (${n} − 2) · 180 = ${(n - 2) * 180}°, and in a regular polygon they are equal, so each one is ${(n - 2) * 180} ÷ ${n} = ${a}°. The value ${360 / n}° is the exterior angle, and ${(n - 2) * 180}° is the total.`,
        deg,
      );
    },
  },
  {
    id: "e-age-sum",
    skill: "Age word problems",
    level: 2,
    make: (r) => {
      const b = r.int(4, 14);
      const a = r.int(3, 9);
      const t = r.int(2, 8);
      const S = 2 * b + a + 2 * t;
      const [older, younger] = r.pick([
        ["Dana", "her brother"],
        ["Marcus", "his cousin"],
        ["Priya", "her sister"],
      ]);
      must(b + t + (b + a + t) === S, "ages");
      return num(
        `${older} is ${a} years older than ${younger}. In ${t} years, the sum of their ages will be ${S}. How old is ${older} now?`,
        b + a,
        [b, b + t, b + a + t, S / 2],
        `Let ${younger} be b years old now, so ${older} is b + ${a}. In ${t} years the sum is (b + ${t}) + (b + ${a + t}) = ${S}, so 2b = ${S - a - 2 * t} and b = ${b}. Then ${older} is ${b} + ${a} = ${b + a} now. The value ${b + a + t} is ${older}'s age in ${t} years.`,
      );
    },
  },
  {
    id: "e-walkway-area",
    skill: "Area with a border",
    level: 2,
    make: (r) => {
      const L = r.int(8, 24);
      const W = r.int(5, L - 1);
      const w = r.int(1, 4);
      const total = (L + 2 * w) * (W + 2 * w);
      must(total === L * W + 2 * w * (L + W) + 4 * w * w, "border");
      return num(
        `A rectangular garden is ${L} feet long and ${W} feet wide. A walkway ${w} ${w === 1 ? "foot" : "feet"} wide surrounds the garden on all sides. What is the total area, in square feet, of the garden and the walkway together?`,
        total,
        [(L + w) * (W + w), total - L * W, (L + 2 * w) * (W + w), L * W + 2 * w * (L + W)],
        `The walkway adds ${w} on each side, so the outer rectangle measures ${L + 2 * w} by ${W + 2 * w} and has area ${total}. Adding the walkway only once on each dimension gives ${(L + w) * (W + w)}, and ${total - L * W} is the area of the walkway alone.`,
      );
    },
  },
  {
    id: "e-trapezoid-height",
    skill: "Trapezoid height from area",
    level: 2,
    make: (r) => {
      const b1 = r.int(4, 14);
      let b2 = r.int(5, 18);
      if (b2 === b1) b2 += 3;
      let h = r.int(3, 12);
      if ((b1 + b2) % 2 === 1 && h % 2 === 1) h += 1;
      const A = ((b1 + b2) * h) / 2;
      must(Number.isInteger(A) && (2 * A) / (b1 + b2) === h, "height");
      return num(
        `A trapezoid has an area of ${A} square meters. Its parallel sides measure ${b1} meters and ${b2} meters. What is the distance, in meters, between the parallel sides?`,
        h,
        [A / (b1 + b2), 2 * h, A / b1, A / b2],
        `From A = (b₁ + b₂)h / 2 we get h = 2A / (b₁ + b₂) = ${2 * A} / ${b1 + b2} = ${h}. Dividing the area by the sum of the bases without doubling it gives ${dec(A / (b1 + b2))}, which is only half of the height.`,
        dec,
        true,
      );
    },
  },
  {
    id: "e-square-diagonal",
    skill: "Diagonal of a square",
    level: 2,
    make: (r) => {
      if (r.int(0, 1) === 0) {
        const s = r.int(2, 30);
        return txt(
          `A square has a side length of ${s} inches. What is the length, in inches, of a diagonal of the square?`,
          `${s}√2`,
          [`${2 * s}`, `${s}√3`, `${s * s}√2`, `${2 * s}√2`],
          `A diagonal splits the square into two right triangles with legs of ${s}, so the diagonal is √(${s}² + ${s}²) = ${s}√2. Doubling the side gives ${2 * s}, which is longer than any diagonal of this square.`,
        );
      }
      const k = r.int(2, 14);
      return txt(
        `The diagonal of a square is ${k}√2 centimeters long. What is the area, in square centimeters, of the square?`,
        `${k * k}`,
        [`${2 * k * k}`, `${k * k}√2`, `${k}`, `${4 * k * k}`],
        `The diagonal of a square is its side times √2, so the side is ${k} and the area is ${k}² = ${k * k}. Squaring the diagonal instead gives ${2 * k * k}, which is twice the area.`,
      );
    },
  },
  {
    id: "e-ratio-rectangle",
    skill: "Ratio and perimeter",
    level: 2,
    make: (r) => {
      const [x, y] = coprimePair(r, 1, 7);
      const a = Math.max(x, y);
      const b = Math.min(x, y);
      const u = r.int(2, 6);
      const L = a * u;
      const W = b * u;
      const P = 2 * (L + W);
      must(P === 2 * (a + b) * u && L * W === a * b * u * u, "ratio rectangle");
      const doubled = (P / (a + b)) ** 2 * a * b;
      return num(
        `The length and width of a rectangle are in the ratio ${a} to ${b}. The perimeter of the rectangle is ${P} centimeters. What is the area, in square centimeters, of the rectangle?`,
        L * W,
        [a * b * u, doubled, (a + b) * u, L + W],
        `The perimeter is 2(${a}k + ${b}k) = ${2 * (a + b)}k = ${P}, so k = ${u}. The sides are ${L} and ${W}, and the area is ${L} · ${W} = ${L * W}. Using ${P / (a + b)} as k forgets that the perimeter counts each side twice.`,
      );
    },
  },

  // ---------------------------------------------------------------- level 3
  {
    id: "e-digit-puzzle",
    skill: "Digit problems",
    level: 3,
    make: (r) => {
      const t = r.int(1, 7);
      const u = r.int(t + 1, 9);
      const s = t + u;
      const k = 9 * (u - t);
      const orig = 10 * t + u;
      const rev = 10 * u + t;
      must(rev - orig === k && (orig % 10) + Math.floor(orig / 10) === s, "digits");
      return num(
        `The sum of the digits of a two-digit positive integer is ${s}. When the digits are reversed, the new integer is ${k} greater than the original integer. What is the original integer?`,
        orig,
        [
          rev,
          10 * (t + 1) + (u - 1),
          u > 8 || t < 2 ? orig + 11 : 10 * (t - 1) + (u + 1),
          orig + k,
        ],
        `Let the digits be t and u, so t + u = ${s}. Reversing adds 9(u − t) = ${k}, so u − t = ${u - t}. Then u = ${u} and t = ${t}, and the original integer is ${orig}. The integer ${rev} is the reversed one, not the original.`,
      );
    },
  },
  {
    id: "e-isosceles-exterior",
    skill: "Isosceles triangle angles",
    level: 3,
    make: (r) => {
      const b = r.int(35, 80);
      const e = 180 - b;
      const apex = 180 - 2 * b;
      must(apex === 2 * e - 180 && apex > 0, "isosceles");
      return num(
        `In isosceles triangle ABC, sides AB and AC have equal length. An exterior angle at vertex B measures ${e}°. What is the measure of the vertex angle at A?`,
        apex,
        [b, e, 2 * b, e - b],
        `The exterior angle at B is ${e}°, so the interior angle at B is 180 − ${e} = ${b}°. Angle C is also ${b}°, so the angle at A is 180 − 2(${b}) = ${apex}°. The value ${b}° is a base angle, not the vertex angle.`,
        deg,
      );
    },
  },
  {
    id: "e-l-shape",
    skill: "Composite rectangles",
    level: 3,
    make: (r) => {
      const A = r.int(10, 24);
      const B = r.int(8, 20);
      const c = r.int(3, A - 4);
      const d = r.int(2, B - 3);
      if (r.int(0, 1) === 0) {
        const area = A * B - c * d;
        must(area === (A - c) * B + c * (B - d), "L area");
        return num(
          `A rectangle measures ${A} units by ${B} units. A rectangular corner measuring ${c} units by ${d} units is cut out, leaving an L-shaped figure. What is the area, in square units, of the L-shaped figure?`,
          area,
          [A * B, A * B - c - d, A * B - 2 * c * d, A * B + c * d],
          `The area is the full rectangle minus the corner that was removed: ${A} · ${B} − ${c} · ${d} = ${A * B} − ${c * d} = ${area}. Using the whole rectangle ignores the cut, and subtracting only the lengths ${c} and ${d} leaves out the removed area.`,
        );
      }
      const P = 2 * (A + B);
      // Second way: walk the boundary. Outer sides A and B stay whole once the cut edges are added back.
      must(P === 2 * (A - c) + 2 * (B - d) + 2 * c + 2 * d, "L perimeter");
      return num(
        `A rectangle measures ${A} units by ${B} units. A rectangular corner measuring ${c} units by ${d} units is cut out, leaving an L-shaped figure. What is the perimeter, in units, of the L-shaped figure?`,
        P,
        [P - 2 * (c + d), P + 2 * (c + d), A * B - c * d, P - (c + d)],
        `Each new edge along the cut is matched by a piece of the original edge that was removed, so the perimeter stays 2(${A} + ${B}) = ${P}. Subtracting or adding ${2 * (c + d)} for the cut treats the figure as if the edges did not line up.`,
      );
    },
  },
  {
    id: "e-diagonals-to-angle-sum",
    skill: "Polygon diagonals and angle sums",
    level: 3,
    make: (r) => {
      const n = r.int(5, 16);
      const D = (n * (n - 3)) / 2;
      const sum = (n - 2) * 180;
      must(Number.isInteger(D) && n * n - 3 * n - 2 * D === 0, "diag to sum");
      const subject = r.pick(["A convex polygon has", "A convex polygon is drawn with"]);
      return num(
        `${subject} exactly ${D} diagonals. What is the sum of the measures of its interior angles?`,
        sum,
        [(D - 2) * 180, (n - 1) * 180, n * 180, (n - 3) * 180],
        `Solve n(n − 3) / 2 = ${D}, which gives n = ${n}. The interior angles of a polygon with ${n} sides add to (${n} − 2) · 180 = ${sum}°. Using the number of diagonals ${D} in place of the number of sides gives ${(D - 2) * 180}, which is unrelated.`,
        deg,
      );
    },
  },
  {
    id: "e-square-tiles",
    skill: "Greatest common factor in context",
    level: 3,
    make: (r) => {
      const g = r.int(2, 10);
      const [p, q] = coprimePair(r, 2, 9);
      const a = g * p;
      const b = g * q;
      let side = 1;
      for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) side = d;
      const count = (a / side) * (b / side);
      must(side === g && count === p * q, "tiles");
      return num(
        `A floor measures ${a} feet by ${b} feet. It will be covered with identical square tiles, with no cutting and no gaps, and the tiles must have the largest possible whole-number side length in feet. How many tiles are needed?`,
        count,
        [g, p + q, lcm(a, b), (a * b) / g],
        `The largest square tile that fits both dimensions has a side equal to the greatest common factor, ${g} feet. The floor then holds ${a / g} rows of ${b / g} tiles, which is ${count} tiles. The value ${g} is only the side length of one tile.`,
      );
    },
  },
  {
    id: "e-gcf-lcm-other",
    skill: "GCF and LCM relationship",
    level: 3,
    make: (r) => {
      const g = r.int(2, 6);
      const [p, q] = coprimePair(r, 2, 7);
      const a = g * p;
      const other = g * q;
      const L = g * p * q;
      must(gcd(a, other) === g && lcm(a, other) === L && (g * L) / a === other, "gcf lcm");
      return num(
        `Two positive integers have a greatest common factor of ${g} and a least common multiple of ${L}. One of the integers is ${a}. What is the other integer?`,
        other,
        [L / a, L - a, L / g, L],
        `For two positive integers, the product equals the GCF times the LCM, so the other integer is ${g} · ${L} / ${a} = ${other}. Dividing the LCM by ${a} gives ${L / a}, which skips the GCF factor.`,
      );
    },
  },
  {
    id: "e-rhombus-area",
    skill: "Area of a rhombus",
    level: 3,
    make: (r) => {
      const [x, y, z] = r.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ]);
      const m = r.int(1, 3);
      const swap = r.int(0, 1) === 1;
      const given = (swap ? y : x) * m;
      const other = (swap ? x : y) * m;
      const side = z * m;
      must(given * given + other * other === side * side, "rhombus triple");
      const area = 2 * given * other;
      must(area === (2 * given * (2 * other)) / 2, "rhombus area");
      return num(
        `A rhombus has a perimeter of ${4 * side} centimeters, and one of its diagonals is ${2 * given} centimeters long. What is the area, in square centimeters, of the rhombus?`,
        area,
        [4 * given * other, given * other, side * side, 2 * given * side],
        `Each side is ${side}, and the diagonals cross at right angles, so half of the known diagonal is ${given} and half of the other diagonal is √(${side}² − ${given}²) = ${other}. The area is half the product of the diagonals: (${2 * given})(${2 * other}) / 2 = ${area}. Skipping the division by 2 gives ${4 * given * other}.`,
      );
    },
  },
  {
    id: "e-age-multiple",
    skill: "Age word problems",
    level: 3,
    make: (r) => {
      const b = r.int(3, 15);
      const k = r.int(2, 4);
      const t = r.int(2, 9);
      const S = (k + 1) * b + 2 * t;
      must(k * b + t + (b + t) === S, "age multiple");
      const [big, small] = r.pick([
        ["Ava", "Ben"],
        ["Mr. Ortiz", "his son"],
        ["Keiko", "her nephew"],
      ]);
      return num(
        `${big} is ${k} times as old as ${small}. In ${t} years, the sum of their ages will be ${S}. How old is ${big} now?`,
        k * b,
        [b, k * b + t, S - k * b, (k + 1) * b],
        `Let ${small} be b years old, so ${big} is ${k}b. In ${t} years, ${k}b + ${t} + b + ${t} = ${S}, so ${k + 1}b = ${S - 2 * t} and b = ${b}. ${big} is ${k} · ${b} = ${k * b} now. The value ${k * b + t} is ${big}'s age in ${t} years.`,
      );
    },
  },
  {
    id: "e-circle-in-square",
    skill: "Area of a shaded region",
    level: 3,
    make: (r) => {
      const s = 2 * r.int(2, 20);
      const rad = s / 2;
      must(rad * rad * 4 === s * s, "inscribed circle");
      return txt(
        `A circle is inscribed in a square with sides of length ${s} inches, so the circle touches all four sides. What is the area, in square inches, of the region inside the square but outside the circle?`,
        `${s * s} − ${rad * rad}π`,
        [`${s * s} − ${s * s}π`, `${s * s} − ${rad}π`, `${rad * rad}π`, `${s * s} − ${s}π`],
        `The circle's diameter equals the side ${s}, so its radius is ${rad} and its area is ${rad}²π = ${rad * rad}π. The shaded region is the square minus the circle: ${s * s} − ${rad * rad}π. Using ${s} as the radius would overstate the circle's area.`,
      );
    },
  },
];
