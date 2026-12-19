import type { ActDraft, ActLevel, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part C: plane geometry, trigonometry, statistics and probability, and the extra topics
 * (matrices, vectors, complex numbers, counting). Every figure is described in words, as ACT does for
 * "figure not drawn" items. Wrong answers come from named mistakes; a padding rule keeps the four
 * choices distinct for every seed, so no template ever throws.
 */

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n: number, d: number) => {
  const g = gcd(n, d) || 1;
  return `${n / g}/${d / g}`;
};
const neg = (x: number) => (x < 0 ? `−${-x}` : `${x}`);
const money = (x: number) => (x < 0 ? `−$${-x}` : `$${x}`);
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const nPr = (n: number, k: number) => fact(n) / fact(n - k);
const nCr = (n: number, k: number) => nPr(n, k) / fact(k);
const complex = (re: number, im: number) => `${neg(re)} ${im < 0 ? "−" : "+"} ${Math.abs(im)}i`;

/** Simplest radical form of √n: 12 becomes 2√3, 49 becomes 7. */
function rad(n: number): string {
  let k = 1;
  let m = n;
  for (let f = Math.floor(Math.sqrt(n)); f >= 2; f--) {
    if (m % (f * f) === 0) {
      k *= f;
      m /= f * f;
      break;
    }
  }
  if (m === 1) return `${k}`;
  return k === 1 ? `√${m}` : `${k}√${m}`;
}

/** Three distinct wrong answers: the named mistakes first, then padding if two of them collide with the key. */
function wrongs(key: string, cands: string[], pad: (k: number) => string): [string, string, string] {
  const out: string[] = [];
  for (const c of cands) if (c !== key && !out.includes(c) && out.length < 3) out.push(c);
  for (let k = 1; out.length < 3 && k < 200; k++) {
    const c = pad(k);
    if (c !== key && !out.includes(c)) out.push(c);
  }
  return out as [string, string, string];
}

const padN = (key: number, f: (x: number) => string = String) => (k: number) =>
  f(key + (k % 2 ? 1 : -1) * Math.ceil(k / 2));

function draft(prompt: string, key: string, cands: string[], pad: (k: number) => string, explanation: string): ActDraft {
  return { prompt, answer: key, wrong: wrongs(key, cands, pad), explanation };
}

function num(
  prompt: string,
  key: number,
  cands: number[],
  explanation: string,
  f: (x: number) => string = String,
): ActDraft {
  return draft(prompt, f(key), cands.map(f), padN(key, f), explanation);
}

const fam = (id: string, skill: string, level: ActLevel, make: (r: ActRandom) => ActDraft): ActMathFamily => ({
  id,
  skill,
  level,
  make,
});

const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
];

const DEG_TEXT: Record<number, string> = {
  30: "π/6", 45: "π/4", 60: "π/3", 120: "2π/3", 135: "3π/4", 150: "5π/6",
  210: "7π/6", 225: "5π/4", 240: "4π/3", 300: "5π/3", 315: "7π/4", 330: "11π/6",
};
const SIN_MAG: Record<number, string> = { 30: "1/2", 45: "√2/2", 60: "√3/2" };
const COS_MAG: Record<number, string> = { 30: "√3/2", 45: "√2/2", 60: "1/2" };
const TAN_MAG: Record<number, string> = { 30: "√3/3", 45: "1", 60: "√3" };

const WORDS = ["BANANA", "LEVEL", "TOOTH", "ALOHA", "SEEDS", "KAYAK", "RADAR", "COOKIE", "BALLOON", "PEPPER", "ERROR", "TENNESSEE"];

export const ACT_MATH_C: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1 (8)
  fam("c-parallel-same-side", "Angles and parallel lines", 1, (r) => {
    const x = r.int(40, 80);
    return num(
      `Two parallel lines are crossed by a transversal. At the first intersection, an interior angle measures ${x}°. What is the measure of the interior angle at the second intersection that lies on the same side of the transversal? (Figure not drawn.)`,
      180 - x,
      [x, 90 - x, 360 - x],
      `Interior angles on the same side of a transversal that crosses parallel lines add up to 180°, so the angle is 180° − ${x}° = ${180 - x}°. Repeating ${x}° wrongly treats them as equal, which only holds for alternate interior angles.`,
      (v) => `${v}°`,
    );
  }),
  fam("c-triangle-third-angle", "Triangle angle sum", 1, (r) => {
    const a = r.int(30, 75);
    const b = r.int(30, 75);
    return num(
      `In triangle ABC, angle A measures ${a}° and angle B measures ${b}°. What is the measure of angle C?`,
      180 - a - b,
      [360 - a - b, a + b, 180 - a],
      `The angles of a triangle add up to 180°, so angle C is 180° − ${a}° − ${b}° = ${180 - a - b}°. Using 360° is the total for a quadrilateral, and ${a + b}° is only the sum of the two known angles.`,
      (v) => `${v}°`,
    );
  }),
  fam("c-pythagorean-triple", "Pythagorean theorem", 1, (r) => {
    const [a0, b0, c0] = r.pick(TRIPLES.slice(0, 4));
    const k = r.int(1, 3);
    const a = a0 * k;
    const b = b0 * k;
    const c = c0 * k;
    return num(
      `A right triangle has legs of length ${a} centimeters and ${b} centimeters. How long, in centimeters, is its hypotenuse?`,
      c,
      [a + b, a * a + b * b, c + 2],
      `By the Pythagorean theorem the hypotenuse is √(${a}² + ${b}²) = √${c * c} = ${c}. Adding the legs gives ${a + b}, and ${a * a + b * b} is the sum of the squares before taking the square root.`,
    );
  }),
  fam("c-rectangle-from-perimeter", "Perimeter and area", 1, (r) => {
    const w = r.int(4, 12);
    const l = w + r.int(2, 10);
    const p = 2 * (l + w);
    return num(
      `A rectangle has a perimeter of ${p} inches and a length of ${l} inches. What is its area, in square inches?`,
      l * w,
      [l * (p / 2), l * (p - 2 * l), w],
      `Half the perimeter is ${p / 2}, so the width is ${p / 2} − ${l} = ${w} inches and the area is ${l} · ${w} = ${l * w}. Multiplying the length by half the perimeter skips the step of subtracting the length, and ${w} is only the width.`,
    );
  }),
  fam("c-circle-area-diameter", "Circles", 1, (r) => {
    const d = r.int(2, 20) * 2;
    const x = (d / 2) * (d / 2);
    return num(
      `A circular garden has a diameter of ${d} meters. What is its area, in square meters?`,
      x,
      [d * d, d, d / 2],
      `The radius is half the diameter, ${d / 2} meters, so the area is π · ${d / 2}² = ${x}π. Squaring the diameter, ${d * d}π, confuses the diameter with the radius, and ${d}π is the circumference.`,
      (v) => `${v}π`,
    );
  }),
  fam("c-right-triangle-ratio", "SOH-CAH-TOA", 1, (r) => {
    let [a, b, c] = r.pick(TRIPLES);
    if (r.int(0, 1)) [a, b] = [b, a];
    const kind = r.pick(["sin", "cos", "tan"] as const);
    const ratios = { sin: frac(a, c), cos: frac(b, c), tan: frac(a, b) };
    const key = ratios[kind];
    const others = r.shuffle([frac(a, c), frac(b, c), frac(a, b), frac(b, a), frac(c, a), frac(c, b)]);
    return draft(
      `In right triangle ABC, the right angle is at C, BC = ${a}, AC = ${b}, and AB = ${c}. What is ${kind} A?`,
      key,
      others,
      (k) => `${k}/${c + k}`,
      `Side BC is opposite angle A, side AC is adjacent to it, and AB is the hypotenuse. So ${kind} A = ${
        kind === "sin" ? "opposite/hypotenuse" : kind === "cos" ? "adjacent/hypotenuse" : "opposite/adjacent"
      } = ${key}. The other ratios come from swapping which side is opposite or adjacent.`,
    );
  }),
  fam("c-mean-of-five", "Mean, median, mode", 1, (r) => {
    const m = r.int(20, 30);
    const d = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)];
    d.push(-d.reduce((s, v) => s + v, 0));
    const vals = d.map((x) => m + x);
    const sorted = [...vals].sort((p, q) => p - q);
    return num(
      `A student's scores on five quizzes were ${vals.join(", ")}. What is the mean of these five scores?`,
      m,
      [sorted[2]!, m * 5, sorted[4]!],
      `The scores add up to ${m * 5}, and dividing by 5 quizzes gives a mean of ${m}. The sum ${m * 5} was never divided, and the middle score ${sorted[2]} is the median, not the mean.`,
    );
  }),
  fam("c-probability-not-one-color", "Probability", 1, (r) => {
    const red = r.int(3, 8);
    const blue = r.int(3, 8);
    const green = r.int(2, 6);
    const t = red + blue + green;
    return draft(
      `A bag holds ${red} red marbles, ${blue} blue marbles, and ${green} green marbles. One marble is drawn at random. What is the probability that it is NOT red?`,
      `${blue + green}/${t}`,
      [`${red}/${t}`, `${blue + green}/${red}`, `${blue}/${blue + green}`],
      (k) => `${blue + green + k}/${t}`,
      `${blue + green} of the ${t} marbles are not red, so the probability is ${blue + green}/${t}. The fraction ${red}/${t} is the probability of drawing red, and putting the red count in the denominator compares unlike quantities.`,
    );
  }),

  // ---------------------------------------------------------------- level 2 (12)
  fam("c-similar-triangles", "Similar figures", 2, (r) => {
    const a = r.int(2, 6);
    const k = r.int(2, 4);
    const b = a * k;
    const c = r.int(3, 9);
    return num(
      `Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = ${a}, DE = ${b}, and BC = ${c}. What is the length of EF?`,
      c * k,
      [c + (b - a), b * c, c + a],
      `The scale factor from ABC to DEF is ${b}/${a} = ${k}, so EF = ${c} · ${k} = ${c * k}. Adding the difference ${b - a} treats the figures as shifted instead of scaled, which does not preserve shape.`,
    );
  }),
  fam("c-arc-length", "Circles: arc length", 2, (r) => {
    const [theta, step] = r.pick([[90, 4], [60, 6], [120, 3], [180, 2], [45, 8]] as const);
    const d = step * r.int(1, 3);
    const x = (theta * d) / 360;
    return num(
      `A circle has a diameter of ${d} centimeters. An arc of the circle is cut off by a central angle of ${theta}°. What is the length of the arc, in centimeters?`,
      x,
      [d, 2 * x, d / 2],
      `The arc is ${theta}/360 of the circumference πd = ${d}π, which is ${x}π centimeters. Doubling to ${2 * x}π happens when the diameter is used as if it were the radius in 2πr, and ${d}π is the whole circumference.`,
      (v) => `${v}π`,
    );
  }),
  fam("c-inscribed-angle", "Circles: inscribed angles", 2, (r) => {
    const arc = r.int(20, 80) * 2;
    return num(
      `Points P, Q, and R lie on a circle. Arc PQ, which does not contain R, measures ${arc}°. What is the measure of inscribed angle PRQ?`,
      arc / 2,
      [arc, 2 * arc, 180 - arc / 2],
      `An inscribed angle measures half of the arc it cuts off, so angle PRQ is ${arc}° ÷ 2 = ${arc / 2}°. Using the whole arc, ${arc}°, mistakes the inscribed angle for a central angle.`,
      (v) => `${v}°`,
    );
  }),
  fam("c-cylinder-volume", "Volume", 2, (r) => {
    const d = r.int(2, 6) * 2;
    const h = r.int(3, 12);
    const x = (d / 2) * (d / 2) * h;
    return num(
      `A cylindrical can has a diameter of ${d} centimeters and a height of ${h} centimeters. What is its volume, in cubic centimeters?`,
      x,
      [d * d * h, d * h, (d / 2) * h * h],
      `The radius is ${d / 2}, so the volume is π · ${d / 2}² · ${h} = ${x}π. Using the diameter as the radius gives ${d * d * h}π, and ${d * h}π is the area of the side of the can, not the space inside.`,
      (v) => `${v}π`,
    );
  }),
  fam("c-box-surface-area", "Surface area", 2, (r) => {
    const l = r.int(3, 9);
    const w = r.int(2, 7);
    const h = r.int(2, 8);
    return num(
      `A closed rectangular box measures ${l} inches by ${w} inches by ${h} inches. What is its total surface area, in square inches?`,
      2 * (l * w + l * h + w * h),
      [l * w * h, l * w + l * h + w * h, 2 * (l + w + h)],
      `The six faces come in three matching pairs, so the area is 2(${l}·${w} + ${l}·${h} + ${w}·${h}) = ${2 * (l * w + l * h + w * h)}. The product ${l * w * h} is the volume, and leaving out the doubling counts only three faces.`,
    );
  }),
  fam("c-permutation-offices", "Counting: permutations", 2, (r) => {
    const n = r.int(6, 12);
    const group = r.pick(["club", "committee", "team"]);
    return num(
      `A ${group} has ${n} members. It elects a president, a vice president, and a treasurer, and no member may hold more than one office. In how many different ways can the offices be filled?`,
      nPr(n, 3),
      [nCr(n, 3), n * n * n, 3 * n],
      `Order matters because the offices differ, so there are ${n} · ${n - 1} · ${n - 2} = ${nPr(n, 3)} ways. The value ${nCr(n, 3)} counts groups of three and ignores who gets which office, and ${n * n * n} allows one member to hold several offices.`,
    );
  }),
  fam("c-combination-group", "Counting: combinations", 2, (r) => {
    const n = r.int(7, 11);
    const k = r.int(2, 4);
    return num(
      `From ${n} finalists, a judge picks ${k} to receive the same prize. The prizes are identical, so the order of the winners does not matter. How many different groups of winners are possible?`,
      nCr(n, k),
      [nPr(n, k), n * k, nCr(n, k - 1)],
      `Order does not matter, so the count is ${n}C${k} = ${nCr(n, k)}. The permutation count ${nPr(n, k)} treats each ordering of the same winners as different, which overcounts by ${fact(k)} times.`,
    );
  }),
  fam("c-independent-events", "Probability: independent events", 2, (r) => {
    const a = r.int(2, 5);
    const b = r.int(2, 5);
    const f = (x: number) => (x / 100).toFixed(2);
    return draft(
      `The chance that Dana's bus is late is 0.${a}, and the chance that it rains is 0.${b}. The two events are independent. What is the probability that the bus is late and it rains?`,
      f(a * b),
      [`${((a + b) / 10).toFixed(2)}`, f(10 * (a + b) - a * b), `${(Math.abs(a - b) / 10).toFixed(2)}`],
      (k) => f(a * b + k),
      `For independent events the probabilities multiply: 0.${a} · 0.${b} = ${f(a * b)}. Adding gives ${((a + b) / 10).toFixed(2)}, and ${f(10 * (a + b) - a * b)} is the chance of at least one of the events.`,
    );
  }),
  fam("c-matrix-determinant", "Matrices: determinant", 2, (r) => {
    const a = r.int(2, 9);
    const b = r.int(1, 8);
    const c = r.int(1, 8);
    const d = r.int(2, 9);
    const key = a * d - b * c;
    return num(
      `A 2 × 2 matrix has ${a} and ${b} in its first row and ${c} and ${d} in its second row. What is its determinant?`,
      key,
      [a * d + b * c, b * c - a * d, a * c - b * d],
      `The determinant is (${a})(${d}) − (${b})(${c}) = ${key}. Adding the two products, or subtracting them in the reverse order, gives a different value, and ${a * c - b * d} multiplies the wrong pairs of entries.`,
      neg,
    );
  }),
  fam("c-composite-semicircle", "Area of composite figures", 2, (r) => {
    const w = r.pick([4, 8, 12]);
    const l = r.int(w + 2, w + 10);
    const s = (w * w) / 8;
    return draft(
      `A figure is made of a rectangle that is ${l} feet long and ${w} feet wide, plus a semicircle attached along one ${w}-foot side, with that side as its diameter. What is the total area, in square feet?`,
      `${l * w} + ${s}π`,
      [`${l * w} + ${2 * s}π`, `${l * w} + ${4 * s}π`, `${l * w} − ${s}π`],
      (k) => `${l * w} + ${s + k}π`,
      `The rectangle has area ${l} · ${w} = ${l * w}. The semicircle has radius ${w / 2}, so its area is half of π · ${w / 2}² = ${s}π, and the figure totals ${l * w} + ${s}π. Forgetting to halve gives ${2 * s}π, and subtracting removes area that was actually added.`,
    );
  }),
  fam("c-complex-product", "Complex numbers", 2, (r) => {
    const a = r.int(1, 5);
    const b = r.int(1, 5);
    const c = r.int(1, 5);
    const d = r.int(1, 5);
    const key = complex(a * c - b * d, a * d + b * c);
    return draft(
      `If i² = −1, which of the following is equal to (${a} + ${b}i)(${c} + ${d}i)?`,
      key,
      [complex(a * c + b * d, a * d + b * c), complex(a * c, b * d), complex(a * c - b * d, a * d - b * c)],
      (k) => complex(a * c - b * d + k, a * d + b * c),
      `Multiplying gives ${a * c} + ${a * d}i + ${b * c}i + ${b * d}i², and since i² = −1 the last term becomes −${b * d}, so the product is ${key}. Treating i² as +1 changes the real part to ${a * c + b * d}.`,
    );
  }),
  fam("c-mean-after-new-score", "Mean, median, mode", 2, (r) => {
    const n = r.int(4, 7);
    const m = r.int(70, 90);
    const d = r.int(2, 5);
    return num(
      `The mean of ${n} test scores is ${m}. After one more test score is added, the mean of all ${n + 1} scores is ${m + d}. What is the score that was added?`,
      m + d * (n + 1),
      [m + d, m + n * d, m * (n + 1)],
      `The new total is ${n + 1} · ${m + d} and the old total is ${n} · ${m}, so the added score is ${m + d * (n + 1)}. Using ${m + d} only shows the new mean, not the score that moved it.`,
    );
  }),

  // ---------------------------------------------------------------- level 3 (10)
  fam("c-unit-circle-exact", "Unit circle values", 3, (r) => {
    const ref = r.pick([30, 45, 60] as const);
    const q = r.int(1, 4);
    const deg = [ref, 180 - ref, 180 + ref, 360 - ref][q - 1]!;
    const kind = r.pick(["sin", "cos", "tan"] as const);
    const positive = kind === "sin" ? q <= 2 : kind === "cos" ? q === 1 || q === 4 : q === 1 || q === 3;
    const mags = kind === "sin" ? SIN_MAG : kind === "cos" ? COS_MAG : TAN_MAG;
    const swapMag = kind === "sin" ? COS_MAG[ref]! : kind === "cos" ? SIN_MAG[ref]! : { 30: "√3", 45: "1", 60: "√3/3" }[ref]!;
    const sign = (pos: boolean, m: string) => `${pos ? "" : "−"}${m}`;
    const pool = Object.values(mags);
    const useRad = r.int(0, 1) === 1;
    const angle = useRad ? DEG_TEXT[deg]! : `${deg}°`;
    const key = sign(positive, mags[ref]!);
    const cands = [
      sign(!positive, mags[ref]!),
      sign(positive, swapMag),
      sign(!positive, swapMag),
      ...pool.flatMap((m) => [sign(positive, m), sign(!positive, m)]),
    ];
    return draft(
      `What is the exact value of ${kind}(${angle})?`,
      key,
      cands,
      (k) => `${k}/${k + 3}`,
      `The angle has a reference angle of ${ref}°, where the ${kind} has magnitude ${mags[ref]}. In this quadrant the ${kind} is ${positive ? "positive" : "negative"}, so the value is ${key}. Using the wrong sign, or the ${ref === 45 ? "other" : "complementary"} function's magnitude, are the usual slips.`,
    );
  }),
  fam("c-draw-without-replacement", "Probability: dependent events", 3, (r) => {
    const red = r.int(3, 6);
    const blue = r.int(3, 6);
    const t = red + blue;
    const key = frac(red * (red - 1), t * (t - 1));
    return draft(
      `A box holds ${red} red tokens and ${blue} blue tokens. Two tokens are drawn one after the other without replacement. What is the probability that both are red?`,
      key,
      [frac(red * red, t * t), frac(red * (red - 1), t * t), frac(red, t - 1)],
      (k) => `${k}/${t * (t - 1) + k}`,
      `The first token is red with probability ${red}/${t}, and then ${red - 1} red tokens remain among ${t - 1}, so the probability is ${red}/${t} · ${red - 1}/${t - 1} = ${key}. Using ${red}/${t} twice assumes the first token was put back.`,
    );
  }),
  fam("c-expected-value-raffle", "Expected value", 3, (r) => {
    const A = r.int(1, 5) * 10;
    const B = r.int(1, 3) * 5;
    const cost = r.int(1, 4);
    const gross = (A + 2 * B) / 10;
    return num(
      `A raffle sells 10 equally likely tickets for $${cost} each. One ticket wins $${A}, two tickets win $${B} each, and the other seven tickets win nothing. What is the expected net gain, in dollars, from buying one ticket?`,
      gross - cost,
      [gross, gross + cost, (A + B) / 10 - cost],
      `The average prize is (${A} + 2 · ${B})/10 = $${gross}, and subtracting the $${cost} ticket price gives an expected net of ${money(gross - cost)}. Ignoring the price returns $${gross}, and counting the $${B} prize only once undercounts the two winning tickets.`,
      money,
    );
  }),
  fam("c-law-of-cosines", "Law of cosines", 3, (r) => {
    const a = r.int(3, 9);
    const b = r.int(3, 9);
    const angle = r.pick([60, 120] as const);
    const n = angle === 60 ? a * a + b * b - a * b : a * a + b * b + a * b;
    const other = angle === 60 ? a * a + b * b + a * b : a * a + b * b - a * b;
    const key = `${rad(n)}`;
    return draft(
      `In triangle ABC, AB = ${a}, AC = ${b}, and angle A measures ${angle}°. What is the length of side BC? (Figure not drawn.)`,
      key,
      [rad(a * a + b * b), rad(other), `${a + b}`],
      (k) => `${k + 1}√${k + 2}`,
      `The law of cosines gives BC² = ${a}² + ${b}² − 2(${a})(${b})cos ${angle}° = ${n}, so BC = ${key}. Dropping the cosine term, or using the opposite sign for cos ${angle}°, leads to ${rad(a * a + b * b)} or ${rad(other)}.`,
    );
  }),
  fam("c-law-of-sines", "Law of sines", 3, (r) => {
    const which = r.int(1, 4);
    let A = 30;
    let B = 60;
    let a = r.int(2, 9);
    let key = "";
    let wr: string[] = [];
    if (which === 1) {
      key = `${a}√3`;
      wr = [`${a}√3/3`, `${a}/2`, `${a}√3/2`];
    } else if (which === 2) {
      B = 45;
      key = `${a}√2`;
      wr = [`${a}√2/2`, `${2 * a}`, `${a}/2`];
    } else {
      const m = r.int(1, 5);
      a = 2 * m;
      A = 45;
      if (which === 3) {
        B = 30;
        key = `${m}√2`;
        wr = [`${2 * m}√2`, `${m}`, `${m}√6`];
      } else {
        B = 60;
        key = `${m}√6`;
        wr = [`${2 * m}√6/3`, `${m}√3`, `${m}√2`];
      }
    }
    return draft(
      `In triangle ABC, angle A measures ${A}°, angle B measures ${B}°, and the side opposite angle A has length ${a}. What is the length of the side opposite angle B? (Figure not drawn.)`,
      key,
      wr,
      (k) => `${a + k}√${k + 1}`,
      `The law of sines says the side opposite B equals ${a} · sin ${B}° ÷ sin ${A}°, which simplifies to ${key}. Flipping the ratio, or leaving out the division by sin ${A}°, produces the tempting but wrong lengths.`,
    );
  }),
  fam("c-trig-quadrant-identity", "Trigonometric identities", 3, (r) => {
    let [a, b, c] = r.pick(TRIPLES);
    if (r.int(0, 1)) [a, b] = [b, a];
    const quadII = r.int(0, 1) === 1;
    const wantTan = r.int(0, 1) === 1;
    const given = quadII ? `sin θ = ${a}/${c} and θ is in Quadrant II` : `cos θ = ${b}/${c} and θ is in Quadrant IV`;
    let key: string;
    let cands: string[];
    let what: string;
    if (quadII) {
      if (wantTan) {
        what = "tan θ";
        key = `−${a}/${b}`;
        cands = [`${a}/${b}`, `−${b}/${a}`, `−${a}/${c}`];
      } else {
        what = "cos θ";
        key = `−${b}/${c}`;
        cands = [`${b}/${c}`, `−${a}/${c}`, `−${c}/${b}`];
      }
    } else if (wantTan) {
      what = "tan θ";
      key = `−${a}/${b}`;
      cands = [`${a}/${b}`, `−${b}/${a}`, `−${a}/${c}`];
    } else {
      what = "sin θ";
      key = `−${a}/${c}`;
      cands = [`${a}/${c}`, `−${b}/${c}`, `−${c}/${a}`];
    }
    return draft(
      `If ${given}, what is ${what}?`,
      key,
      cands,
      (k) => `−${k}/${c + k}`,
      `Since sin²θ + cos²θ = 1, the missing leg of the reference triangle is ${quadII ? b : a} and the sides are ${a}, ${b}, ${c}. The signs for this quadrant make ${what} equal to ${key}. Keeping a positive sign ignores the quadrant, and flipping the fraction confuses it with a reciprocal ratio.`,
    );
  }),
  fam("c-vector-difference-magnitude", "Vectors", 3, (r) => {
    const k = r.int(1, 4);
    const v1 = r.int(1, 9);
    const v2 = r.int(1, 9);
    const [dx, dy] = r.int(0, 1) ? [3 * k, 4 * k] : [4 * k, 3 * k];
    const sx = r.pick([-1, 1]);
    const sy = r.pick([-1, 1]);
    const u1 = v1 + sx * dx;
    const u2 = v2 + sy * dy;
    return num(
      `Vector u = ⟨${neg(u1)}, ${neg(u2)}⟩ and vector v = ⟨${v1}, ${v2}⟩. What is the magnitude of u − v?`,
      5 * k,
      [7 * k, 25 * k * k, 12 * k],
      `The difference is ⟨${neg(sx * dx)}, ${neg(sy * dy)}⟩, whose magnitude is √(${dx * dx} + ${dy * dy}) = ${5 * k}. Adding the components gives ${7 * k}, and ${25 * k * k} is the sum of squares before the square root.`,
    );
  }),
  fam("c-matrix-product-entry", "Matrices: multiplication", 3, (r) => {
    const [a, b, c, d, e, f, g, h] = Array.from({ length: 8 }, () => r.int(1, 5));
    const key = a! * f! + b! * h!;
    return num(
      `Matrix A has ${a} and ${b} in its first row and ${c} and ${d} in its second row. Matrix B has ${e} and ${f} in its first row and ${g} and ${h} in its second row. In the product AB, what is the entry in the first row and second column?`,
      key!,
      [e! * b! + f! * d!, a! * f! + c! * h!, a! * e! + b! * g!],
      `That entry pairs the first row of A with the second column of B: ${a}·${f} + ${b}·${h} = ${key}. Reversing the order of the product, or pairing the first row with the first column, would give a different entry.`,
    );
  }),
  fam("c-arrangements-repeated-letters", "Counting: arrangements", 3, (r) => {
    const word = r.pick(WORDS);
    const counts = new Map<string, number>();
    for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1);
    const rep = [...counts.values()].filter((v) => v > 1);
    const total = fact(word.length) / rep.reduce((p, v) => p * fact(v), 1);
    const maxRep = Math.max(...rep);
    const phrase = r.pick([
      `How many different arrangements can be made using all the letters of the word ${word}?`,
      `A student writes every possible ordering of the letters in ${word}, using each letter once per ordering. How many different orderings are there?`,
    ]);
    return num(
      phrase,
      total,
      [fact(word.length), fact(word.length) / fact(maxRep), fact(word.length) / rep.reduce((s, v) => s + v, 0)],
      `The word has ${word.length} letters, so ${fact(word.length)} orderings would count swaps of identical letters as different. Dividing by the factorial of each repeated letter's count leaves ${total}. Dividing only for the most repeated letter, or by the sum of the repeats, does not remove all duplicates.`,
    );
  }),
  fam("c-equilateral-triangle", "Special right triangles", 3, (r) => {
    const s = r.int(2, 8) * 2;
    if (r.int(0, 1)) {
      const h = s / 2;
      return draft(
        `An equilateral triangle has sides of length ${s} inches. What is the height of the triangle, in inches?`,
        `${h}√3`,
        [`${s}√3`, `${h}√2`, `${h}`],
        (k) => `${h + k}√3`,
        `The height splits the triangle into two 30°-60°-90° triangles with a short leg of ${h} and a hypotenuse of ${s}, so the height is ${h}√3. Using ${h}√2 applies the 45°-45°-90° ratio, and ${s}√3 forgets that the short leg is half the side.`,
      );
    }
    const n = (s * s) / 4;
    return draft(
      `An equilateral triangle has sides of length ${s} inches. What is its area, in square inches?`,
      `${n}√3`,
      [`${2 * n}√3`, `${n}`, `${4 * n}√3`],
      (k) => `${n + k}√3`,
      `The height is ${s / 2}√3, so the area is (1/2)(${s})(${s / 2}√3) = ${n}√3. Leaving out the one half gives ${2 * n}√3, and dropping the radical entirely loses the height's factor of √3.`,
    );
  }),
];
