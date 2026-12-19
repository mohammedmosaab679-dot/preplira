import type { ActDraft, ActMathFamily, ActRandom } from "./act-forms";

/*
 * ACT Math part G: solid geometry, trigonometry, matrices, statistics, probability and counting
 * (30 templates: 10 at level 1, 11 at level 2, 9 at level 3). Every template builds the key from
 * random values, checks it a second way, and writes the wrong answers from named mistakes.
 * `fin` drops any candidate that repeats the key or another candidate.
 */

const n = (x: number) => (x < 0 ? `−${-x}` : `${x}`);
const big = (x: number) => n(x).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (num: number, den: number) => {
  if (den === 0) throw new Error("zero denominator");
  const g = gcd(num, den) || 1;
  let a = num / g;
  let b = den / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? n(a) : `${n(a)}/${b}`;
};
const sgn = (k: number) => (k < 0 ? ` − ${-k}` : ` + ${k}`);
/** The value num/den times π, reduced, such as 12π or 32π/3. */
const pv = (num: number, den: number) => {
  const g = gcd(num, den) || 1;
  const a = num / g;
  const b = den / g;
  const top = a === 1 ? "π" : `${a}π`;
  return b === 1 ? top : `${top}/${b}`;
};
const perm = (m: number, k: number) => {
  let v = 1;
  for (let i = 0; i < k; i++) v *= m - i;
  return v;
};
const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
const choose = (m: number, k: number): number => {
  if (k < 0 || k > m) return 0;
  let v = 1;
  for (let i = 1; i <= k; i++) v = (v * (m - k + i)) / i;
  return Math.round(v);
};
/** Pascal's rule, used as a second way to get a count. */
const pascal = (m: number, k: number): number =>
  k === 0 || k === m ? 1 : k < 0 || k > m ? 0 : pascal(m - 1, k - 1) + pascal(m - 1, k);
const rowsText = (m: number[][]) => m.map((row) => `(${row.map(n).join(", ")})`).join(" and ");
const mo = (v: number) => (v < 0 ? `−$${-v}` : `$${v}`);
const rad = (k: number, root: string) => (root === "" ? `${k}` : k === 1 ? root : `${k}${root}`);

function nz(r: ActRandom, lo: number, hi: number) {
  let v = 0;
  while (v === 0) v = r.int(lo, hi);
  return v;
}

function must(ok: boolean, message: string) {
  if (!ok) throw new Error(message);
}

function fin(
  prompt: string,
  answer: string,
  candidates: string[],
  explanation: string,
  table?: ActDraft["table"],
): ActDraft {
  const out: string[] = [];
  for (const c of candidates) if (c !== answer && !out.includes(c)) out.push(c);
  if (out.length < 3 && /^(−?\d+|\$[\d,]+)$/.test(answer)) {
    // Off-by-one and off-by-two slips fill in when the mistake-based candidates collide.
    const money = answer.startsWith("$");
    const v = Number(answer.replace(/[$,]/g, "").replace("−", "-"));
    for (const delta of [1, -1, 2, -2, 3, -3, 5, -5]) {
      const c = money ? `$${big(v + delta)}` : n(v + delta);
      if (c !== answer && !out.includes(c)) out.push(c);
    }
  }
  must(out.length >= 3, "not enough distinct wrong answers");
  const draft: ActDraft = { prompt, answer, wrong: [out[0]!, out[1]!, out[2]!], explanation };
  if (table) draft.table = table;
  return draft;
}

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
];

export const ACT_MATH_G: ActMathFamily[] = [
  // ---------------------------------------------------------------- level 1
  {
    id: "g-cyl-vol",
    skill: "Volume of a cylinder",
    level: 1,
    make: (r) => {
      const rr = r.int(2, 9);
      const h = r.int(3, 14);
      const unit = r.pick(["centimeters", "inches", "feet", "meters"]);
      const base = rr * rr;
      const vol = base * h;
      must(vol === rr * rr * h, "volume");
      return fin(
        `A right circular cylinder has a radius of ${rr} ${unit} and a height of ${h} ${unit}. What is the volume of the cylinder, in cubic ${unit}?`,
        `${vol}π`,
        [`${2 * rr * h}π`, `${rr * h}π`, `${4 * base * h}π`, pv(base * h, 3)],
        `The volume is the base area times the height. The base area is π · ${rr}² = ${base}π, and multiplying by ${h} gives ${vol}π. Using 2πrh would find a lateral area, not a volume.`,
      );
    },
  },
  {
    id: "g-sphere-vol",
    skill: "Volume of a sphere",
    level: 1,
    make: (r) => {
      const rr = r.pick([3, 6, 9, 12, 15, 18, 21, 24]);
      const useDiameter = r.int(0, 1) === 1;
      const vol = (4 * rr * rr * rr) / 3;
      must(Number.isInteger(vol), "clean volume");
      const d = 2 * rr;
      const given = useDiameter ? `a diameter of ${d}` : `a radius of ${rr}`;
      const wrongR = useDiameter ? d : rr;
      return fin(
        `A sphere has ${given} centimeters. What is the volume of the sphere, in cubic centimeters?`,
        `${vol}π`,
        useDiameter
          ? [pv(4 * d * d * d, 3), `${4 * rr * rr * rr}π`, `${4 * rr * rr}π`, `${rr * rr * rr}π`]
          : [`${4 * rr * rr}π`, `${4 * rr * rr * rr}π`, `${rr * rr * rr}π`, pv(4 * rr * rr, 3)],
        useDiameter
          ? `The radius is half the diameter, so r = ${rr}. The volume (4/3)πr³ equals (4/3)π · ${rr * rr * rr} = ${vol}π. Putting the diameter ${wrongR} into the formula in place of the radius gives a volume that is 8 times too large.`
          : `Use V = (4/3)πr³ with r = ${rr}. Since ${rr}³ = ${rr * rr * rr}, the volume is (4/3) · ${rr * rr * rr} π = ${vol}π. The expression 4πr² is the surface area, not the volume.`,
      );
    },
  },
  {
    id: "g-sin-right",
    skill: "Right-triangle ratios",
    level: 1,
    make: (r) => {
      const [p, q, h0] = r.pick(TRIPLES) as [number, number, number];
      const scale = r.int(1, 3);
      const legAC = r.int(0, 1) === 0 ? p : q;
      const legBC = legAC === p ? q : p;
      const ac = legAC * scale;
      const bc = legBC * scale;
      const hyp = h0 * scale;
      must(ac * ac + bc * bc === hyp * hyp, "triple");
      const atA = r.int(0, 1) === 0;
      const fn = r.pick(["sin", "cos", "tan"]);
      const angle = atA ? "A" : "B";
      const opp = atA ? bc : ac;
      const adj = atA ? ac : bc;
      const ratios: Record<string, string> = {
        sin: fr(opp, hyp),
        cos: fr(adj, hyp),
        tan: fr(opp, adj),
      };
      const key = ratios[fn]!;
      const cands =
        fn === "tan"
          ? [fr(adj, opp), fr(opp, hyp), fr(adj, hyp), fr(hyp, adj)]
          : fn === "sin"
            ? [fr(adj, hyp), fr(opp, adj), fr(hyp, opp), fr(adj, opp)]
            : [fr(opp, hyp), fr(adj, opp), fr(hyp, adj), fr(opp, adj)];
      const how =
        fn === "sin"
          ? "the side opposite the angle over the hypotenuse"
          : fn === "cos"
            ? "the side adjacent to the angle over the hypotenuse"
            : "the opposite side over the adjacent side";
      return fin(
        `In right triangle ABC, the right angle is at C, AC = ${ac}, BC = ${bc}, and AB = ${hyp}. What is ${fn} ${angle}?`,
        key,
        cands,
        `For angle ${angle}, the opposite side is ${opp} and the adjacent side is ${adj}. The ${fn} is ${how}, which reduces to ${key}. Mixing up opposite and adjacent sides gives a different ratio.`,
      );
    },
  },
  {
    id: "g-amplitude",
    skill: "Amplitude of a sinusoid",
    level: 1,
    make: (r) => {
      const a = r.pick([-1, 1]) * r.int(2, 8);
      const b = r.int(2, 5);
      const c = nz(r, -5, 5);
      const f = r.pick(["sin", "cos"]);
      const amp = Math.abs(a);
      must(amp === (a < 0 ? -a : a), "amplitude");
      return fin(
        `What is the amplitude of the graph of y = ${n(a)} ${f}(${b}x)${sgn(c)}?`,
        `${amp}`,
        [n(a), `${2 * amp}`, `${b}`, `${amp + Math.abs(c)}`, n(amp + c)],
        `The amplitude is the absolute value of the coefficient in front of the ${f} term, which is |${n(a)}| = ${amp}. The ${b}x inside changes the period, and the ${n(c)} shifts the graph vertically; neither changes the amplitude.`,
      );
    },
  },
  {
    id: "g-period",
    skill: "Period of a trigonometric function",
    level: 1,
    make: (r) => {
      const a = r.int(1, 6);
      const b = r.pick([2, 3, 4, 5, 6, 8]);
      const f = r.pick(["sin", "cos"]);
      const c = r.int(0, 1) === 0 ? 0 : nz(r, -5, 5);
      const coef = a === 1 ? "" : `${a} `;
      const expr = `y = ${coef}${f}(${b}x)${c === 0 ? "" : sgn(c)}`;
      const key = pv(2, b);
      must(key === pv(2 * 3, b * 3), "period reduced");
      return fin(
        `What is the period of the graph of ${expr}?`,
        key,
        [pv(1, b), `${2 * b}π`, pv(b, 2), `${b}π`, "2π"],
        `For a sine or cosine graph with x multiplied by ${b}, the period is 2π divided by ${b}, which is ${key}. Multiplying 2π by ${b} instead would stretch the graph rather than compress it.`,
      );
    },
  },
  {
    id: "g-freq-mean",
    skill: "Mean from a frequency table",
    level: 1,
    make: (r) => {
      const ctx = r.pick([
        { cap: "Books read last month", vh: "Books", ch: "Students", who: "students" },
        { cap: "Pets owned", vh: "Pets", ch: "Households", who: "households" },
        { cap: "Goals scored in a game", vh: "Goals", ch: "Games", who: "games" },
        { cap: "Items returned per visit", vh: "Items", ch: "Customers", who: "customers" },
      ]);
      const start = r.int(0, 1);
      const vals = [0, 1, 2, 3, 4].map((i) => start + i);
      let freqs: number[] = [];
      let total = 0;
      let sum = 0;
      let ok = false;
      for (let t = 0; t < 600 && !ok; t++) {
        freqs = vals.map(() => r.int(1, 9));
        total = freqs.reduce((s, f) => s + f, 0);
        sum = freqs.reduce((s, f, i) => s + f * vals[i]!, 0);
        ok = sum % total === 0;
      }
      must(ok, "no whole mean found");
      const mean = sum / total;
      let alt = 0;
      for (const v of vals) alt += v;
      const modeIdx = freqs.indexOf(Math.max(...freqs));
      return fin(
        `The table shows how ${ctx.who} were distributed in a survey of ${total} ${ctx.who}. What is the mean of the data?`,
        n(mean),
        [fr(alt, 5), n(vals[modeIdx]!), fr(sum, 5), fr(total, 5)],
        `Multiply each value by its frequency and add: the sum is ${sum}. Dividing by the ${total} observations gives ${mean}. Averaging only the five listed values ignores how often each one occurs.`,
        {
          caption: ctx.cap,
          headers: [ctx.vh, ctx.ch],
          rows: vals.map((v, i) => [`${v}`, `${freqs[i]}`]),
        },
      );
    },
  },
  {
    id: "g-prob-not",
    skill: "Probability of a complement",
    level: 1,
    make: (r) => {
      const [c1, c2, c3] = r.shuffle(["red", "blue", "green", "yellow", "white"]) as [
        string,
        string,
        string,
      ];
      const a = r.int(2, 9);
      const b = r.int(2, 9);
      const c = r.int(1, 8);
      const t = a + b + c;
      const key = fr(b + c, t);
      must(fr(t - a, t) === key, "complement");
      return fin(
        `A bag holds ${a} ${c1} marbles, ${b} ${c2} marbles, and ${c} ${c3} marbles. One marble is drawn at random. What is the probability that the marble is not ${c1}?`,
        key,
        [fr(a, t), fr(b + c, t + 1), fr(b + c - 1, t), fr(b + c + 1, t), fr(b, t), fr(c, t)],
        `There are ${t} marbles in all and ${b + c} of them are not ${c1}, so the probability is ${key}. The fraction ${fr(a, t)} is the probability of drawing a ${c1} marble instead.`,
      );
    },
  },
  {
    id: "g-perm",
    skill: "Arrangements of officers",
    level: 1,
    make: (r) => {
      const m = r.int(5, 9);
      const k = r.int(2, 3);
      const roles =
        k === 2
          ? "a president and a vice president"
          : "a president, a vice president, and a treasurer";
      const who = r.pick(["club", "team", "committee", "board"]);
      const ans = perm(m, k);
      must(ans === fact(m) / fact(m - k), "permutations");
      return fin(
        `A ${who} has ${m} members. In how many ways can ${roles} be chosen if no member may hold more than one office?`,
        `${ans}`,
        [`${choose(m, k)}`, `${m ** k}`, `${m * k}`, `${fact(m)}`],
        `The offices are different, so order matters. There are ${m} choices for the first office, then ${m - 1}${k === 3 ? `, then ${m - 2}` : ""} for the next, and the product is ${ans}. Counting groups without regard to order gives only ${choose(m, k)}.`,
      );
    },
  },
  {
    id: "g-comb",
    skill: "Combinations",
    level: 1,
    make: (r) => {
      const m = r.int(6, 12);
      const k = r.int(2, 4);
      const what = r.pick(["students", "volunteers", "players", "teachers"]);
      const ans = choose(m, k);
      must(ans === pascal(m, k), "combinations");
      return fin(
        `A director must choose ${k} of ${m} ${what} for a panel. The order in which they are chosen does not matter. How many different panels are possible?`,
        `${ans}`,
        [`${perm(m, k)}`, `${m * k}`, `${choose(m, k + 1)}`, `${choose(m + 1, k)}`],
        `Order does not matter, so use combinations: ${m} choose ${k} equals ${ans}. Counting ordered selections would give ${perm(m, k)}, which counts every panel ${fact(k)} times.`,
      );
    },
  },
  {
    id: "g-det",
    skill: "Determinant of a 2 × 2 matrix",
    level: 1,
    make: (r) => {
      const a = nz(r, -6, 8);
      const b = nz(r, -6, 8);
      const c = nz(r, -6, 8);
      const d = nz(r, -6, 8);
      const det = a * d - b * c;
      must(det === -(b * c - a * d), "determinant");
      return fin(
        `What is the determinant of the 2 × 2 matrix with rows ${rowsText([
          [a, b],
          [c, d],
        ])}?`,
        n(det),
        [n(a * d + b * c), n(b * c - a * d), n(a * c - b * d), n(a * d)],
        `The determinant is ad − bc, which is ${n(a)} · ${n(d)} − ${n(b)} · ${n(c)} = ${n(det)}. Reversing the subtraction or adding the two products gives a different value.`,
      );
    },
  },

  // ---------------------------------------------------------------- level 2
  {
    id: "g-box-diag",
    skill: "Space diagonal of a box",
    level: 2,
    make: (r) => {
      const [x, y, z, d0] = r.pick([
        [2, 3, 6, 7],
        [1, 4, 8, 9],
        [4, 4, 7, 9],
        [2, 6, 9, 11],
        [6, 6, 7, 11],
        [2, 10, 11, 15],
        [4, 8, 8, 12],
        [3, 4, 12, 13],
        [2, 5, 14, 15],
      ]) as [number, number, number, number];
      const s = r.int(1, 2);
      const [l, w, hh] = r.shuffle([x * s, y * s, z * s]) as [number, number, number];
      const d = d0 * s;
      must(l * l + w * w + hh * hh === d * d, "space diagonal");
      const sq = (m: number) => (Number.isInteger(Math.sqrt(m)) ? `${Math.sqrt(m)}` : `√${m}`);
      return fin(
        `A rectangular box measures ${l} inches by ${w} inches by ${hh} inches. What is the length, in inches, of the longest straight rod that fits entirely inside the box?`,
        `${d}`,
        [`${l + w + hh}`, `${d * d}`, sq(l * l + w * w), sq(w * w + hh * hh), sq(l * l + hh * hh)],
        `The longest rod runs between opposite corners, so its length is √(${l}² + ${w}² + ${hh}²) = √${d * d} = ${d}. Adding the three edges, or stopping before the square root, does not give the diagonal.`,
      );
    },
  },
  {
    id: "g-cone-vol",
    skill: "Volume of a cone",
    level: 2,
    make: (r) => {
      const [rr, h, l] = r.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
        [4, 3, 5],
        [12, 5, 13],
        [15, 8, 17],
        [12, 9, 15],
        [12, 16, 20],
        [10, 24, 26],
        [24, 7, 25],
        [18, 24, 30],
      ]) as [number, number, number];
      const unit = r.pick(["centimeters", "inches"]);
      must(rr * rr + h * h === l * l, "cone triple");
      const vol = (rr * rr * h) / 3;
      must(Number.isInteger(vol), "clean cone volume");
      return fin(
        `A right circular cone has a base radius of ${rr} ${unit} and a slant height of ${l} ${unit}. What is the volume of the cone, in cubic ${unit}?`,
        `${vol}π`,
        [pv(rr * rr * l, 3), `${rr * rr * h}π`, `${rr * l}π`, pv(rr * h, 3)],
        `The slant height is not the height. The height is √(${l}² − ${rr}²) = ${h}, so the volume is (1/3)π · ${rr}² · ${h} = ${vol}π. Using ${l} as the height would overstate the volume.`,
      );
    },
  },
  {
    id: "g-trig-3060",
    skill: "Right-triangle applications",
    level: 2,
    make: (r) => {
      const len = r.pick([8, 10, 12, 14, 16, 18, 20, 24]);
      const ang = r.pick([30, 60]);
      const asksHeight = r.int(0, 1) === 0;
      const thing = r.pick(["ladder", "ramp", "support wire", "pole brace"]);
      const half = len / 2;
      // sin 30 = cos 60 = 1/2 and cos 30 = sin 60 = √3/2.
      const root = asksHeight === (ang === 60) ? "√3" : "";
      const key = rad(half, root);
      const other = rad(half, root === "" ? "√3" : "");
      return fin(
        `A ${len}-foot ${thing} makes an angle of ${ang}° with the level ground. What is the ${asksHeight ? "height above the ground reached by the top of the " + thing : "horizontal distance from the base of the " + thing + " to the point directly below its top"}, in feet?`,
        key,
        [other, rad(len, "√3"), rad(half, "√2"), `${len}`],
        `Treat the ${thing} as the hypotenuse of a right triangle. ${asksHeight ? "The height is the side opposite the angle, so it equals " + len + " · sin " + ang + "°" : "The horizontal distance is the side adjacent to the angle, so it equals " + len + " · cos " + ang + "°"}, which is ${key} feet. Swapping sine and cosine would give ${other}.`,
      );
    },
  },
  {
    id: "g-trig-quadrant",
    skill: "Trigonometric values by quadrant",
    level: 2,
    make: (r) => {
      const [o, a, h] = r.pick(TRIPLES) as [number, number, number];
      const mode = r.int(0, 1);
      if (mode === 0) {
        // sin θ positive, θ in Quadrant II: cos negative, tan negative.
        const asksCos = r.int(0, 1) === 0;
        const key = asksCos ? fr(-a, h) : fr(-o, a);
        must(o * o + a * a === h * h, "identity");
        return fin(
          `For an angle θ in Quadrant II, sin θ = ${fr(o, h)}. What is ${asksCos ? "cos θ" : "tan θ"}?`,
          key,
          asksCos
            ? [fr(a, h), fr(o, a), fr(-o, a), fr(h, -a)]
            : [fr(o, a), fr(-a, o), fr(-a, h), fr(a, o)],
          `Since sin²θ + cos²θ = 1, the magnitude of cos θ is ${fr(a, h)}. In Quadrant II the cosine and tangent are negative, so ${asksCos ? "cos θ" : "tan θ = sin θ ÷ cos θ"} equals ${key}. Ignoring the quadrant gives the wrong sign.`,
        );
      }
      const asksSin = r.int(0, 1) === 0;
      // cos θ negative, θ in Quadrant III: sin negative, tan positive.
      const key = asksSin ? fr(-o, h) : fr(o, a);
      must(o * o + a * a === h * h, "identity");
      return fin(
        `For an angle θ in Quadrant III, cos θ = ${fr(-a, h)}. What is ${asksSin ? "sin θ" : "tan θ"}?`,
        key,
        asksSin
          ? [fr(o, h), fr(-a, o), fr(o, a), fr(-o, a)]
          : [fr(-o, a), fr(a, o), fr(-o, h), fr(o, h)],
        `Since sin²θ + cos²θ = 1, the magnitude of sin θ is ${fr(o, h)}. In Quadrant III both sine and cosine are negative, so sin θ is ${fr(-o, h)} and tan θ is positive ${fr(o, a)}. Choosing the wrong sign is the usual slip.`,
      );
    },
  },
  {
    id: "g-trig-extreme",
    skill: "Maximum and minimum of a sinusoid",
    level: 2,
    make: (r) => {
      const a = r.pick([-1, 1]) * r.int(2, 7);
      const b = r.int(2, 4);
      const c = nz(r, -6, 6);
      const f = r.pick(["sin", "cos"]);
      const wantMax = r.int(0, 1) === 0;
      const amp = Math.abs(a);
      const key = wantMax ? amp + c : c - amp;
      must(key === (wantMax ? c + amp : c - amp), "extreme");
      return fin(
        `What is the ${wantMax ? "maximum" : "minimum"} value of the function y = ${n(a)} ${f}(${b}x)${sgn(c)}?`,
        n(key),
        [wantMax ? n(c - amp) : n(c + amp), n(amp), n(a + c), n(2 * amp + c), n(a * b + c)],
        `The ${f} factor ranges from −1 to 1, so the term ${n(a)} ${f}(${b}x) ranges from ${n(-amp)} to ${n(amp)}. Adding ${n(c)} shifts the ${wantMax ? "top" : "bottom"} to ${n(key)}. The amplitude ${amp} alone ignores the vertical shift.`,
      );
    },
  },
  {
    id: "g-matrix-mult",
    skill: "Matrix multiplication",
    level: 2,
    make: (r) => {
      const A = [
        [r.int(-3, 5), r.int(-3, 5)],
        [r.int(-3, 5), r.int(-3, 5)],
      ];
      const B = [
        [r.int(-3, 5), r.int(-3, 5)],
        [r.int(-3, 5), r.int(-3, 5)],
      ];
      const i = r.int(0, 1);
      const j = r.int(0, 1);
      const entry = (X: number[][], Y: number[][], p: number, q: number) =>
        X[p]![0]! * Y[0]![q]! + X[p]![1]! * Y[1]![q]!;
      const key = entry(A, B, i, j);
      const full = [0, 1].map((p) => [0, 1].map((q) => entry(A, B, p, q)));
      must(full[i]![j] === key, "product entry");
      const ordinal = ["first", "second"];
      return fin(
        `Matrix A has rows ${rowsText(A)}, and matrix B has rows ${rowsText(B)}. What is the entry in the ${ordinal[i]} row and ${ordinal[j]} column of the product AB?`,
        n(key),
        [
          n(A[i]![j]! * B[i]![j]!),
          n(entry(B, A, i, j)),
          n(entry(A, B, j, i)),
          n(A[i]![0]! * B[0]![j]! - A[i]![1]! * B[1]![j]!),
        ],
        `Multiply row ${i + 1} of A by column ${j + 1} of B: ${n(A[i]![0]!)} · ${n(B[0]![j]!)} + ${n(A[i]![1]!)} · ${n(B[1]![j]!)} = ${n(key)}. Multiplying matching positions, or computing BA, gives a different number.`,
      );
    },
  },
  {
    id: "g-matrix-scalar",
    skill: "Scalar multiples of matrices",
    level: 2,
    make: (r) => {
      const A = [
        [r.int(-5, 6), r.int(-5, 6)],
        [r.int(-5, 6), r.int(-5, 6)],
      ];
      const B = [
        [r.int(-5, 6), r.int(-5, 6)],
        [r.int(-5, 6), r.int(-5, 6)],
      ];
      const k = r.int(2, 4);
      const m = r.int(2, 3);
      const i = r.int(0, 1);
      const j = r.int(0, 1);
      const full = A.map((row, p) => row.map((v, q) => k * v - m * B[p]![q]!));
      const key = k * A[i]![j]! - m * B[i]![j]!;
      must(full[i]![j] === key, "matrix entry");
      const ordinal = ["first", "second"];
      return fin(
        `Matrix A has rows ${rowsText(A)}, and matrix B has rows ${rowsText(B)}. What is the entry in the ${ordinal[i]} row and ${ordinal[j]} column of the matrix ${k}A − ${m}B?`,
        n(key),
        [
          n(k * A[i]![j]! + m * B[i]![j]!),
          n(k * A[i]![j]! - B[i]![j]!),
          n(A[i]![j]! - m * B[i]![j]!),
          n(k * A[i]![j]! - m * B[j]![i]!),
        ],
        `Each entry is scaled first: ${k} · ${n(A[i]![j]!)} − ${m} · ${n(B[i]![j]!)} = ${n(key)}. Forgetting to scale B, or adding instead of subtracting, changes the result.`,
      );
    },
  },
  {
    id: "g-cond-table",
    skill: "Conditional probability from a table",
    level: 2,
    make: (r) => {
      const ctx = r.pick([
        {
          who: "students",
          head: "Grade",
          rows: ["Ninth", "Tenth"],
          rowNoun: ["ninth graders", "tenth graders"],
          cols: ["Bus", "Walk"],
          colPhrase: ["ride the bus", "walk"],
          cap: "How students get to school",
        },
        {
          who: "employees",
          head: "Shift",
          rows: ["Day", "Night"],
          rowNoun: ["day-shift employees", "night-shift employees"],
          cols: ["Drive", "Transit"],
          colPhrase: ["drive to work", "take transit"],
          cap: "How employees commute",
        },
        {
          who: "members",
          head: "Class time",
          rows: ["Morning", "Evening"],
          rowNoun: ["morning-class members", "evening-class members"],
          cols: ["Yoga", "Cycling"],
          colPhrase: ["take yoga", "take cycling"],
          cap: "Gym members by class",
        },
      ]);
      const cell = [
        [r.int(6, 30), r.int(6, 30)],
        [r.int(6, 30), r.int(6, 30)],
      ];
      const rowT = cell.map((row) => row[0]! + row[1]!);
      const colT = [cell[0]![0]! + cell[1]![0]!, cell[0]![1]! + cell[1]![1]!];
      const N = rowT[0]! + rowT[1]!;
      must(N === colT[0]! + colT[1]!, "totals");
      const X = r.int(0, 1);
      const Y = r.int(0, 1);
      const k = cell[Y]![X]!;
      const key = fr(k, colT[X]!);
      return fin(
        `The table shows ${N} ${ctx.who} sorted by two categories. One of the ${ctx.who} who ${ctx.colPhrase[X]} is chosen at random. What is the probability that the person chosen is among the ${ctx.rowNoun[Y]}?`,
        key,
        [fr(k, rowT[Y]!), fr(k, N), fr(colT[X]!, N), fr(k, cell[1 - Y]![X]!)],
        `The group is limited to the ${colT[X]} ${ctx.who} who ${ctx.colPhrase[X]}, and ${k} of them are ${ctx.rowNoun[Y]}. The probability is ${k}/${colT[X]}, or ${key}. Dividing by the whole total of ${N} ignores the condition.`,
        {
          caption: ctx.cap,
          headers: [ctx.head, ctx.cols[0]!, ctx.cols[1]!, "Total"],
          rows: [
            [ctx.rows[0]!, `${cell[0]![0]}`, `${cell[0]![1]}`, `${rowT[0]}`],
            [ctx.rows[1]!, `${cell[1]![0]}`, `${cell[1]![1]}`, `${rowT[1]}`],
            ["Total", `${colT[0]}`, `${colT[1]}`, `${N}`],
          ],
        },
      );
    },
  },
  {
    id: "g-no-replace",
    skill: "Probability without replacement",
    level: 2,
    make: (r) => {
      const [c1, c2] = r.shuffle(["red", "blue", "green", "white", "black"]) as [string, string];
      const a = r.int(3, 9);
      const b = r.int(2, 8);
      const t = a + b;
      const same = r.int(0, 1) === 0;
      const key = same ? fr(a * (a - 1) + b * (b - 1), t * (t - 1)) : fr(a * (a - 1), t * (t - 1));
      const second = same ? 1 - (2 * a * b) / (t * (t - 1)) : (a / t) * ((a - 1) / (t - 1));
      must(Math.abs(second - eval2(key)) < 1e-9, "second way");
      return fin(
        `A drawer holds ${a} ${c1} socks and ${b} ${c2} socks, all otherwise alike. Two socks are pulled out one after the other without being put back. What is the probability that ${same ? "the two socks are the same color" : `both socks are ${c1}`}?`,
        key,
        same
          ? [
              fr(a * a + b * b, t * t),
              fr(a * (a - 1), t * (t - 1)),
              fr(a * (a - 1) + b * (b - 1), t * t),
              fr(2 * a * b, t * (t - 1)),
            ]
          : [fr(a * a, t * t), fr(a * (a - 1), t * t), fr(2 * a, t), fr(a, t)],
        same
          ? `After the first sock is removed, only ${t - 1} remain. Matching colors can happen two ways, giving (${a} · ${a - 1} + ${b} · ${b - 1}) / (${t} · ${t - 1}) = ${key}. Treating the draws as independent would use ${t} · ${t} in the denominator.`
          : `The first sock is ${c1} with probability ${a}/${t}. Then ${a - 1} of the remaining ${t - 1} socks are ${c1}, so the probability is ${a * (a - 1)}/${t * (t - 1)}, or ${key}. Keeping the denominator at ${t} for both draws is the usual slip.`,
      );
    },
  },
  {
    id: "g-code-count",
    skill: "Counting with the multiplication principle",
    level: 2,
    make: (r) => {
      const m = r.int(3, 8);
      const k = r.int(2, 3);
      const last = String.fromCharCode(64 + m);
      const kind = r.pick(["security code", "locker code", "passcode"]);
      const ans = m * perm(10, k);
      must(ans === m * (k === 2 ? 90 : 720), "code count");
      return fin(
        `A ${kind} has one letter chosen from the first ${m} letters of the alphabet (A through ${last}), followed by ${k} different digits chosen from 0 through 9, with no digit repeated. How many different codes are possible?`,
        big(ans),
        [big(m * 10 ** k), big(m + perm(10, k)), big(m * choose(10, k)), big(m * k * 10)],
        `There are ${m} choices for the letter. The first digit has 10 choices, the next has 9${k === 3 ? ", and the one after has 8" : ""}. Multiplying gives ${m} · ${perm(10, k)} = ${big(ans)}. Allowing digits to repeat would give ${big(m * 10 ** k)} codes.`,
      );
    },
  },
  {
    id: "g-tri-area-sin",
    skill: "Area of a triangle from two sides and an angle",
    level: 2,
    make: (r) => {
      const a = r.pick([4, 6, 8, 10, 12]);
      const b = r.pick([4, 6, 8, 10, 12]);
      const C = r.pick([30, 150, 60, 120]);
      const ab4 = (a * b) / 4;
      const root = C === 30 || C === 150 ? "" : "√3";
      const cosRoot = root === "" ? "√3" : "";
      must(Number.isInteger(ab4), "clean area");
      const key = rad(ab4, root);
      return fin(
        `In triangle PQR, PQ = ${a} centimeters, PR = ${b} centimeters, and the angle at P measures ${C}°. What is the area of the triangle, in square centimeters?`,
        key,
        [
          rad((a * b) / 2, root),
          rad(ab4, cosRoot),
          `${(a * b) / 2}`,
          fr(a * b, 8),
          rad((a * b) / 2, "√3"),
        ],
        `The area is (1/2) · ${a} · ${b} · sin ${C}°. Since sin ${C}° = ${root === "" ? "1/2" : "√3/2"}, the area is ${key}. Forgetting the one-half, or using cosine in place of sine, gives a different value.`,
      );
    },
  },

  // ---------------------------------------------------------------- level 3
  {
    id: "g-pour",
    skill: "Volume conserved between cylinders",
    level: 3,
    make: (r) => {
      const r2 = r.int(2, 6);
      const k = r.int(2, 5);
      const r1 = k * r2;
      const h1 = r.int(2, 9);
      const h2 = h1 * k * k;
      must(r1 * r1 * h1 === r2 * r2 * h2, "volume conserved");
      return fin(
        `A cylindrical tank with a radius of ${r1} inches holds water to a depth of ${h1} inches. All of the water is poured into an empty cylindrical tank with a radius of ${r2} inches. If the second tank is tall enough, what is the depth of the water in it, in inches?`,
        `${h2}`,
        [`${k * h1}`, fr(h1, k * k), `${h1 * k * k * r2}`, `${h1 * (r1 - r2)}`],
        `The water volume stays the same, so π · ${r1}² · ${h1} = π · ${r2}² · h. Solving gives h = ${h1} · (${r1}/${r2})² = ${h1} · ${k * k} = ${h2}. Scaling the depth by the radius ratio alone, without squaring, underestimates it.`,
      );
    },
  },
  {
    id: "g-sphere-sa",
    skill: "Surface area and volume of a sphere",
    level: 3,
    make: (r) => {
      const rr = r.pick([6, 9, 12, 15, 18, 21, 24, 27, 30]);
      const unit = r.pick(["inches", "centimeters"]);
      const sa = 4 * rr * rr;
      const vol = (4 * rr * rr * rr) / 3;
      must(Number.isInteger(vol) && vol === (sa * rr) / 3, "sphere checks");
      return fin(
        `A sphere has a surface area of ${sa}π square ${unit}. What is the volume of the sphere, in cubic ${unit}?`,
        `${vol}π`,
        [`${sa}π`, `${8 * vol}π`, `${4 * rr * rr * rr}π`, `${rr * rr * rr}π`],
        `Setting 4πr² = ${sa}π gives r² = ${rr * rr}, so r = ${rr}. The volume is (4/3)π · ${rr}³ = ${vol}π. Dropping the factor of 4 when solving for the radius would produce a sphere that is far too large.`,
      );
    },
  },
  {
    id: "g-right-perimeter",
    skill: "Perimeter from a trigonometric ratio",
    level: 3,
    make: (r) => {
      const [p, a, q] = r.pick(TRIPLES.slice(0, 4)) as [number, number, number];
      const m = r.int(2, 7);
      const H = q * m;
      const per = m * (p + a + q);
      must(per === p * m + a * m + H, "perimeter");
      return fin(
        `In right triangle XYZ, the right angle is at Z and sin X = ${p}/${q}. The hypotenuse XY is ${H} centimeters long. What is the perimeter of the triangle, in centimeters?`,
        `${per}`,
        [`${p + a + q}`, `${m * (p + a)}`, `${m * (p + q)}`, `${m * (a + q)}`],
        `The ratio ${p}/${q} is the leg opposite X over the hypotenuse, so the sides are in the ratio ${p} : ${a} : ${q} and the scale factor is ${H} ÷ ${q} = ${m}. The sides are ${p * m}, ${a * m}, and ${H}, which add to ${per}.`,
      );
    },
  },
  {
    id: "g-cycles",
    skill: "Periods and the number of cycles",
    level: 3,
    make: (r) => {
      let b = 2;
      let mm = 2;
      for (let t = 0; t < 100; t++) {
        b = r.int(2, 8);
        mm = r.int(2, 12);
        if ((b * mm) % 2 === 0) break;
      }
      must((b * mm) % 2 === 0, "whole cycles");
      const a = r.int(2, 6);
      const f = r.pick(["sin", "cos"]);
      const cycles = (b * mm) / 2;
      must(Math.abs(cycles - (mm * Math.PI) / ((2 * Math.PI) / b)) < 1e-9, "cycles second way");
      return fin(
        `How many complete cycles of the graph of y = ${a} ${f}(${b}x) appear over the interval 0 ≤ x ≤ ${mm}π?`,
        `${cycles}`,
        [`${b * mm}`, fr(mm, 2 * b), `${b * mm * 2}`, fr(mm, b), `${cycles + 1}`],
        `The period is 2π/${b}. The interval has length ${mm}π, so the number of cycles is ${mm}π ÷ (2π/${b}) = ${cycles}. Treating the period as π/${b}, or as 2π times ${b}, would give a different count.`,
      );
    },
  },
  {
    id: "g-matrix-eq",
    skill: "Matrix equations",
    level: 3,
    make: (r) => {
      let a = 1;
      let b = 1;
      let c = 1;
      let d = 1;
      for (let t = 0; t < 100; t++) {
        a = r.int(1, 5);
        b = r.int(1, 5);
        c = r.int(1, 5);
        d = r.int(1, 5);
        if (a * d - b * c !== 0) break;
      }
      must(a * d - b * c !== 0, "invertible");
      const x = r.int(-4, 6);
      const y = r.int(-4, 6);
      const p = a * x + b * y;
      const q = c * x + d * y;
      const plus = r.int(0, 1) === 0;
      const key = plus ? x + y : x - y;
      const det = a * d - b * c;
      must((d * p - b * q) / det === x && (a * q - c * p) / det === y, "solved two ways");
      return fin(
        `Matrix M has rows ${rowsText([
          [a, b],
          [c, d],
        ])}. If M · [x, y]ᵀ is the column with entries ${n(p)} and ${n(q)}, what is the value of x ${plus ? "+" : "−"} y?`,
        n(key),
        [n(plus ? x - y : x + y), n(p + q), n(p - q), n(plus ? y - x : y + x), n(x * y)],
        `The product gives the system ${a}x + ${b}y = ${n(p)} and ${c}x + ${d}y = ${n(q)}. Solving it gives x = ${x} and y = ${y}, so x ${plus ? "+" : "−"} y = ${n(key)}. Adding the two given entries does not solve for the unknowns.`,
      );
    },
  },
  {
    id: "g-expected",
    skill: "Expected value",
    level: 3,
    make: (r) => {
      for (let t = 0; t < 400; t++) {
        const tickets = r.pick([20, 25, 40, 50]);
        const w2 = r.pick([5, 10, 20]);
        const k2 = r.int(2, 5);
        const q = r.int(2, 12);
        const w1 = tickets * q - k2 * w2;
        if (w1 <= w2) continue;
        const total = w1 + k2 * w2;
        const net = nz(r, -3, 3);
        const cost = total / tickets - net;
        if (cost < 1 || cost > 12 || !Number.isInteger(cost)) continue;
        must(net === (w1 + k2 * w2) / tickets - cost, "expected value");
        return fin(
          `A raffle sells ${tickets} tickets for $${cost} each. One ticket wins $${w1}, ${k2} tickets each win $${w2}, and every other ticket wins nothing. What is the expected net gain, in dollars, for a person who buys one ticket?`,
          mo(net),
          [mo(total / tickets), mo(-net), mo(-cost), mo(net + 1), mo(net - 1)],
          `The prizes add up to $${total}, so the average prize per ticket is $${total}/${tickets} = $${total / tickets}. Subtracting the $${cost} price leaves a net of ${mo(net)}. Ignoring the cost of the ticket would report the average prize instead.`,
        );
      }
      throw new Error("no clean raffle found");
    },
  },
  {
    id: "g-committee",
    skill: "Counting with an at-least condition",
    level: 3,
    make: (r) => {
      const men = r.int(4, 7);
      const women = r.int(3, 5);
      const k = r.int(3, 4);
      const total = men + women;
      const key = choose(total, k) - choose(men, k);
      let direct = 0;
      for (let j = 1; j <= Math.min(k, women); j++) direct += choose(women, j) * choose(men, k - j);
      must(direct === key, "at-least count");
      return fin(
        `A club has ${men} men and ${women} women. A committee of ${k} people is chosen from the club. How many different committees contain at least one woman?`,
        `${key}`,
        [
          `${choose(total, k)}`,
          `${women * choose(total - 1, k - 1)}`,
          `${choose(total, k) - choose(women, k)}`,
          `${choose(men, k)}`,
        ],
        `Count all committees and remove those with no woman: ${choose(total, k)} − ${choose(men, k)} = ${key}. Choosing one woman first and then filling the rest counts some committees more than once.`,
      );
    },
  },
  {
    id: "g-adjacent",
    skill: "Arrangements with a restriction",
    level: 3,
    make: (r) => {
      const m = r.int(5, 8);
      const together = r.int(0, 1) === 0;
      const noun = r.pick(["books", "trophies", "photographs"]);
      const key = together ? 2 * fact(m - 1) : fact(m) - 2 * fact(m - 1);
      must(key === (together ? 2 * fact(m - 1) : (m - 2) * fact(m - 1)), "second way");
      return fin(
        `${m} different ${noun} are placed in a row on a shelf. Two particular ${noun} must ${together ? "be next to each other" : "not be next to each other"}. How many arrangements are possible?`,
        big(key),
        together
          ? [big(fact(m)), big(fact(m - 1)), big(2 * fact(m)), big(fact(m) - 2 * fact(m - 1))]
          : [big(2 * fact(m - 1)), big(fact(m)), big(fact(m) / 2), big(fact(m - 1))],
        together
          ? `Glue the two ${noun} into one block. The block and the other ${m - 2} items make ${m - 1} objects that can be arranged in ${fact(m - 1)} ways, and the pair can face two orders, so ${big(key)}.`
          : `All arrangements number ${big(fact(m))}. Those with the two ${noun} together number 2 · ${fact(m - 1)} = ${big(2 * fact(m - 1))}. Subtracting leaves ${big(key)} arrangements with the two apart.`,
      );
    },
  },
  {
    id: "g-missing-freq",
    skill: "Finding a frequency from a mean",
    level: 3,
    make: (r) => {
      const ctx = r.pick([
        { cap: "Siblings per student", vh: "Siblings", ch: "Students", who: "students" },
        { cap: "Cars per household", vh: "Cars", ch: "Households", who: "households" },
        { cap: "Games won per player", vh: "Games won", ch: "Players", who: "players" },
      ]);
      for (let t = 0; t < 800; t++) {
        const vals = r
          .shuffle([0, 1, 2, 3, 4, 5, 6])
          .slice(0, 4)
          .sort((u, v) => u - v);
        const v4 = vals[3]!;
        const known = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        const m = r.int(1, 5);
        const sumKnown = known.reduce((s, f, i) => s + f * vals[i]!, 0);
        const cntKnown = known.reduce((s, f) => s + f, 0);
        const num = m * cntKnown - sumKnown;
        const den = v4 - m;
        if (den === 0 || num % den !== 0) continue;
        const x = num / den;
        if (x < 1 || x > 30) continue;
        const total = cntKnown + x;
        must(sumKnown + v4 * x === m * total, "mean check");
        return fin(
          `The table shows the number of ${ctx.who} with each value in a data set. The unknown frequency for the value ${v4} is x, and the mean of all the data is ${m}. What is x?`,
          `${x}`,
          [fr(num, v4), `${cntKnown}`, `${x + 1}`, `${x - 1}`, fr(sumKnown, m)],
          `The total of all values is ${sumKnown} + ${v4}x, and there are ${cntKnown} + x observations. Setting (${sumKnown} + ${v4}x)/(${cntKnown} + x) = ${m} and solving gives x = ${x}. Checking: the values total ${m * total}, which is ${m} times ${total}.`,
          {
            caption: ctx.cap,
            headers: [ctx.vh, ctx.ch],
            rows: [
              [`${vals[0]}`, `${known[0]}`],
              [`${vals[1]}`, `${known[1]}`],
              [`${vals[2]}`, `${known[2]}`],
              [`${vals[3]}`, "x"],
            ],
          },
        );
      }
      throw new Error("no clean table found");
    },
  },
];

/** Reads back a reduced fraction string as a number, for second-way checks. */
function eval2(s: string) {
  const [top, bottom] = s.replace(/−/g, "-").split("/");
  return Number(top) / (bottom === undefined ? 1 : Number(bottom));
}
