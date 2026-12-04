import type { ExamQuestion } from "./exam-bank";

/** Display strings only. Never format ids, numeric answers, plot coordinates, or seeds. */
export function mathNumbersV20(text: string): string {
  return text.replace(/(?<![\d.,])\d+(?:,\d{3})*(?:\.\d+)?(?!\d)/g, (token) => {
    const [integer, decimal] = token.replaceAll(",", "").split(".");
    const grouped = integer!.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return decimal === undefined ? grouped : `${grouped}.${decimal}`;
  });
}

const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
export function exactChoiceV20(text: string): string {
  // Recover small exact rational distractors, rather than display JS division tails.
  if (!/^[−-]?\d+\.\d{8,}$/.test(text)) return text;
  const n = Number(text.replace("−", "-"));
  for (let d = 1; d <= 360; d++) {
    const numerator = Math.round(n * d);
    if (Math.abs(n - numerator / d) < 1e-10) {
      const factor = gcd(Math.abs(numerator), d);
      return d / factor === 1 ? String(numerator / factor) : `${numerator / factor}/${d / factor}`;
    }
  }
  return text;
}

/** Comparable only when all four options have the same mathematical kind. */
export function numericChoiceV20(text: string): { value: number; kind: string } | undefined {
  const normalized = text.replaceAll(",", "").replaceAll("−", "-").trim();
  const match = /^(\$)?([+-]?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?(π|%)?$/.exec(normalized);
  if (!match || Number(match[3]) === 0) return undefined;
  return { value: Number(match[2]) / Number(match[3] ?? 1), kind: `${match[1] ?? ""}${match[4] ?? ""}` };
}

/** Put actual mathematical givens on separate lines without treating prose as algebra. */
export function displayEquationsV20(prompt: string): string {
  prompt = prompt
    .replace(/^In the system(?: of equations)? ([^,]+? = [^,]+?) and ([^,]+? = [^,]+?), ([a-z] and [a-z] are constants|[a-z] is a constant)\. (.+)$/,
      "$1\n$2\n\nIn the given system of equations, $3. $4")
    .replace(/^In the system(?: of equations)? (.+?) and (.+?), (what .+)$/i,
      (_, first, second, question) => `${first}\n${second}\n\nIn the given system of equations, ${question.charAt(0).toLowerCase()}${question.slice(1)}`)
    .replace(/^For the system (.+?) and (.+?), ([a-z]) is a constant\. For what value of \3 does the system have no solution\?$/,
      "$1\n$2\n\nIn the given system of equations, $3 is a constant. If the system has no solution, what is the value of $3?")
    .replace(/^If (.+ = .+) and (.+ = .+), (what .+)$/i,
      (_, first, second, question) => `${first}\n${second}\n\nIn the given system of equations, ${question.charAt(0).toLowerCase()}${question.slice(1)}`)
    .replace(/^What value of x (?:makes the equation (.+) true|satisfies the equation (.+))\?$/,
      // Keep the family's own verb, so different equation tasks do not collapse into one stem.
      (_, a, b) => a ? `${a}\n\nWhat value of x makes the given equation true?` : `${b}\n\nWhat value of x satisfies the given equation?`)
    .replace(/^What is the (.+?) to (?:the equation )?(.+ = .+)\?$/,
      "$2\n\nWhat is the $1 to the given equation?")
    .replace(/^How many distinct real solutions does the equation (.+) have\?$/,
      "$1\n\nHow many distinct real solutions does the given equation have?");

  // Token boundaries keep words such as "and", "cost", and "where" out of displays.
  const tokens = [...prompt.matchAll(/\d+(?:,\d{3})*(?:\.\d+)?|[A-Za-z]+|[₀₁₂]+|\s+|./gu)];
  const algebra = (token: string) => /^\s+$/.test(token) ||
    /^\d/.test(token) || /^[A-Za-z]$/.test(token) ||
    /^(?:[A-Z]{2,3}|kx|ax|bx|cx|by|ny|bh|rt|vt|ab|xy|ck|mx|px|qx|sin|cos|tan)$/.test(token) ||
    /^[₀₁₂()+−\-*/^²³⁴⁵⁶⁷⁸⁹ᵗ√π|=<>≤≥≠]$/.test(token);
  const spans: [number, number][] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i]![0] !== "=") continue;
    let left = i, right = i;
    while (left > 0 && algebra(tokens[left - 1]![0])) left--;
    while (right + 1 < tokens.length && algebra(tokens[right + 1]![0])) right++;
    // "defined by f(x) = ..." keeps "by" in the sentence; "ax + by = c" keeps it in the equation.
    for (;;) {
      while (left < i && /^\s+$/.test(tokens[left]![0])) left++;
      if (left >= i || tokens[left]![0] !== "by") break;
      let next = left + 1;
      while (next < i && /^\s+$/.test(tokens[next]![0])) next++;
      if (next >= i || !/^[A-Za-z0-9(]/.test(tokens[next]![0])) break;
      left = next;
    }
    const start = tokens[left]!.index!, end = tokens[right]!.index! + tokens[right]![0].length;
    if (spans.at(-1)?.[1] === end) continue;
    spans.push([start, end]);
  }
  for (const [start, end] of spans.reverse()) {
    const expression = prompt.slice(start, end).trim();
    if (!expression || !expression.includes("=")) continue;
    // Display an equation only where its sentence ends, as the SAT does; an equation in the
    // middle of a sentence ("For what value of t is p(t) = 11?", "the line y = 1, the line ...") stays inline.
    if (!/^\s*(?:[.:]\s*(?:$|\n|[A-Z])|$)/.test(prompt.slice(end))) continue;
    // "f(x) = x + 5 and g(x) = 4x²." stays together rather than splitting one definition off.
    const sentence = prompt.slice(0, start).split(/[.?!:\n]\s/).at(-1) ?? "";
    if (sentence.includes("=")) continue;
    prompt = `${prompt.slice(0, start).trimEnd()}\n${expression}\n${prompt.slice(end).trimStart()}`;
  }
  return prompt.replace(/\n([.,;:])/g, "$1\n")
    .replace(/\n[ \t]+/g, "\n").replace(/\n{3,}/g, "\n\n")
    // "The given equation" only refers back to a displayed equation, never to one written next to it.
    .replace(/\bthe equation\b(?![^.?!\n]*=)/gi, (text) => text.startsWith("T") ? "The given equation" : "the given equation")
    .trim();
}

function replaceNumeric(q: ExamQuestion, prompt: string, answer: number, wrong: number[], explanation: string): ExamQuestion {
  if (!Number.isFinite(answer) || new Set([answer, ...wrong]).size !== 4) return q;
  if (q.input === "number") {
    const { acceptedAnswers: _accepted, ...rest } = q;
    return { ...rest, prompt, answer: String(answer), explanation };
  }
  return { ...q, prompt, choices: [answer, ...wrong].map(v => (v < 0 ? `−${-v}` : String(v))), answer: "0", explanation };
}

/** Original-content repairs, applied after all inherited demand passes, only to v20 delivery. */
function familyRepairs(q: ExamQuestion): ExamQuestion {
  const has = (id: string) => q.id.includes(id);
  let prompt = q.prompt;
  if (has("literal-solve")) {
    const contexts: Record<string, string> = {
      "P = 2L + 2W": "The perimeter P of a rectangle with length L and width W is given by the formula",
      "A = (1/2)bh": "The area A of a triangle with base b and height h is given by the formula",
      "d = rt": "The distance d traveled at constant speed r for time t is given by the formula",
      "F = (9/5)C + 32": "A temperature F, in degrees Fahrenheit, is related to the temperature C, in degrees Celsius, by the formula",
    };
    prompt = prompt.replace(/^The formula (.+?) relates several quantities\./, (_, equation) =>
      `${contexts[equation] ?? "The quantities are related by the formula"}\n${equation}.`);
  }
  if (has("intercept-meaning")) {
    const variable = prompt.includes("kayak") ? "h" : prompt.includes("plant") ? "w" : "t";
    prompt = prompt.replace(/(y = \d+)x/, `$1${variable}`);
    return { ...q, prompt, explanation: q.explanation.replace(/x = 0/, `${variable} = 0`) };
  }
  if (has("v11-elimination-sum")) {
    const m = /equations (\d+)x \+ (\d+)y = (\d+) and (\d+)x \+ (\d+)y = (\d+)/.exec(prompt);
    if (m && m[1] === m[2]) {
      const a = Number(m[1]), total = Number(m[3]) / a;
      // Both original equations collapse to x+y=total. Use an independent difference equation.
      const x = Math.floor(total / 2), y = total - x;
      return replaceNumeric(q,
        `${a}x + ${a}y = ${a * total}\n${a + 1}x − ${a}y = ${(a + 1) * x - a * y}\n\nThe solution to the given system of equations is (x, y). What is the value of x + y?`,
        total, [total / 2, a * total, (a + 1) * total],
        `Adding the equations gives ${2 * a + 1}x = ${(2 * a + 1) * x}, so x = ${x}. The first equation then gives y = ${y}. Thus x + y = ${total}.`);
    }
  }
  if (has("v19-absolute-minimum")) prompt = prompt.replace(
    /^The expression (.+) represents the distance from x to .+? As x ranges over all real numbers, what is the smallest possible result\?$/,
    "What is the minimum value of $1 for all real values of x?");
  if (has("v19-function-composed-input")) {
    const m = /multiplies that result by (\d+) and then adds (\d+)\. Starting with an input of (\d+)/.exec(prompt);
    if (m) prompt = `The functions f and g are defined by\nf(x) = x²\ng(x) = ${m[1]}x + ${m[2]}.\n\nWhat is the value of g(f(${m[3]}))?`;
  }
  if (has("v19-equation-quotient")) {
    const m = /divided into (\d+) equal portions.*mass of (\d+) grams/.exec(prompt);
    if (m) return { ...q, prompt, explanation: `The total mass is the number of portions multiplied by the mass of each portion: ${m[1]}(${m[2]}) = ${Number(m[1]) * Number(m[2])} grams.` };
  }
  if (has("v19-parallel-triangle-split")) {
    const m = /respectively/.test(prompt) && /are (\d+), (\d+), and (\d+)/.exec(prompt);
    if (m) {
      const a = Number(m[1]), b = Number(m[2]), ae = Number(m[3]);
      prompt = `In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. The areas of triangles ADE and ABC are ${a * a} and ${(a + b) ** 2} square units, respectively. If AE = ${ae}, what is the length of EC?`;
      return { ...q, prompt, explanation: `The ratio of corresponding side lengths is the square root of the area ratio, ${a}/${a + b}. Thus AC = ${ae}(${a + b})/${a} = ${ae * (a + b) / a}, and EC = AC − AE = ${ae * b / a}.` };
    }
  }
  if (has("v19-absolute-parameter-tangency")) {
    const m = /\|(\d+)x − k\| = 0.*?x = (\d+)/s.exec(prompt);
    if (m) {
      const s = Number(m[1]), h = Number(m[2]), k = s * h;
      return replaceNumeric(q,
        `|${s}x − k| = ${s * (h - 1)}\n\nIn the given equation, k is a positive constant. The product of the two solutions is ${2 * h - 1}. What is the value of k + ${s}?`,
        k + s, [k, k - s, k + s * s],
        `The solutions are (k + ${s * (h - 1)})/${s} and (k − ${s * (h - 1)})/${s}. Their product gives k²/${s * s} − ${(h - 1) ** 2} = ${2 * h - 1}. Thus k² = ${k * k}. Since k is positive, k = ${k}, so k + ${s} = ${k + s}.`);
    }
  }
  if (has("v19-exponential-equivalent-base")) {
    const m = /f\(x\) = (\d+)\((\d+)\)\^\(x\/3\)/.exec(prompt);
    if (m) {
      const a = Number(m[1]), base = Number(m[2]), k = Math.round(Math.cbrt(base));
      return replaceNumeric(q,
        `The functions f and g are defined by\nf(x) = ${a}(${base})^(x/3)\ng(x) = ck^x,\nwhere c and k are positive constants. If f(x) = g(x + 1) for every real x, what is the value of ck²?`,
        a * k, [a, a * k * k, a + k],
        `The growth factor per unit of x is the cube root of ${base}, so k = ${k}. At x = 0, the equality f(0) = g(1) gives ck = ${a}. Therefore ck² = ${a}(${k}) = ${a * k}.`);
    }
  }
  if (has("v19-rational-hole-root")) {
    const m = /\(x² − (\d+)x \+ (\d+)\)\/\(x − (\d+)\)/.exec(prompt);
    if (m) {
      const sum = Number(m[1]), product = Number(m[2]), a = Number(m[3]), b = sum - a;
      const tangent = -((a - b) ** 2) / 4;
      return replaceNumeric(q,
        `(x² − ${sum}x + ${product})/(x − ${a}) = k/(x − ${a})\n\nIn the given equation, k is a constant. The equation has exactly one real solution. What is the sum of all possible values of k?`,
        tangent, [0, -tangent, product],
        `The domain excludes x = ${a}. Multiplying by x − ${a} gives x² − ${sum}x + ${product} − k = 0. A repeated root occurs when the discriminant is zero, giving k = ${tangent}; this root is not excluded. Two distinct roots leave exactly one allowed root only when one is ${a}, which requires k = 0. Thus the requested sum is ${tangent}.`);
    }
  }
  if (has("v19-inscribed-angle-expression")) {
    const m = /AOC measures (\d+)°/.exec(prompt);
    if (m) {
      const central = Number(m[1]);
      prompt = `Points A, B, and C lie on a circle with center O and radius 90. The minor arc AC has length ${central / 2}π, and B lies on the major arc AC. The measure of angle ABC is (2x + 7)°. What is the value of x?`;
      return { ...q, prompt, explanation: `The circumference is 180π, so the minor arc's central angle is (${central / 2}π/180π)360° = ${central}°. The inscribed angle is ${central / 2}°. Thus 2x + 7 = ${central / 2}, and x = ${(central / 2 - 7) / 2}.` };
    }
  }
  if (has("multi-growth-backsolve")) {
    const m = /increases by (\d+)%.*worth \$([\d,.]+).*worth (\d+) years/s.exec(prompt);
    if (m) {
      const rate = Number(m[1]) / 100, after = Number(m[2]!.replaceAll(",", "")), t = Number(m[3]);
      const original = after / (1 + rate) ** 2;
      const later = original * (1 + rate) ** t;
      const answer = Math.round(later - original);
      return replaceNumeric(q,
        `The value of a collection increases by ${m[1]}% each year. Two years after it was first appraised, it was worth $${after}. To the nearest dollar, how much did its value increase during the first ${t} years after it was first appraised?`,
        answer, [Math.round(later), Math.round(after - original), Math.round(original * rate * t)],
        `The initial value was ${after}/(${1 + rate})² = ${original}. The increase after ${t} years is ${original}((${1 + rate})^${t} − 1), which rounds to ${answer} dollars.`);
    }
  }
  if (has("v10-two-year-decline")) {
    const m = /bought for \$([\d,]+) loses (\d+)%/.exec(prompt);
    if (m) {
      const value = Number(m[1]!.replaceAll(",", "")), p = Number(m[2]) / 100;
      const answer = value * (1 - p) ** 2;
      return replaceNumeric(q, prompt, Number(answer.toFixed(8)),
        [value * (1 - 2 * p), value * (1 - p), value * p * p].map(n => Number(n.toFixed(8))),
        `Each year's multiplier is ${1 - p}. After two years, the value is ${value}(${1 - p})² = ${Number(answer.toFixed(8))} dollars.`);
    }
  }
  if (has("v13-follower-growth")) {
    const m = /multiplied by (\d+) every month.*has ([\d,]+) followers.* (\d+) months/s.exec(prompt);
    if (m) {
      const b = Number(m[1]), n = Number(m[2]!.replaceAll(",", "")), t = Number(m[3]);
      return replaceNumeric(q, prompt, n * (b ** t - 1), [n * b ** t, n * (b - 1) * t, n * (b ** (t - 1) - 1)],
        `The predicted count after ${t} months is ${n}(${b})^${t}. Subtracting the initial ${n} gives ${n * (b ** t - 1)} more followers.`);
    }
  }
  if (has("v13-rental-car-miles")) {
    const m = /for (\d+) days and driving (\d+) miles costs \$([\d,.]+).*for (\d+) days and driving (\d+) miles costs \$([\d,.]+)/.exec(prompt);
    if (m) {
      const n1 = Number(m[1]), miles1 = Number(m[2]) / 100, cost1 = Number(m[3]!.replaceAll(",", ""));
      const n2 = Number(m[4]), miles2 = Number(m[5]) / 100, cost2 = Number(m[6]!.replaceAll(",", ""));
      const determinant = n1 * miles2 - n2 * miles1;
      const day = (cost1 * miles2 - cost2 * miles1) / determinant;
      const hundredMiles = (n1 * cost2 - n2 * cost1) / determinant;
      if (determinant && day > 0 && hundredMiles > 0) {
        // Neither given rental is a scalar copy of this target for the source's ranges.
        return replaceNumeric(q, prompt.replace("for 1 day and drive it 100 miles", "for 2 days and drive it 300 miles"),
          2 * day + 3 * hundredMiles, [day + hundredMiles, 2 * day + hundredMiles, 2 * day + 300 * hundredMiles],
          `Let d be the daily charge and c be the charge per 100 miles. The given rentals give ${n1}d + ${miles1}c = ${cost1} and ${n2}d + ${miles2}c = ${cost2}. Solving gives d = ${day} and c = ${hundredMiles}. The requested charge is 2d + 3c = ${2 * day + 3 * hundredMiles} dollars.`);
      }
    }
  }
  if (has("v13-paper-folds")) {
    const m = /sheet ([\d.]+) millimeter thick is folded (\d+) times/.exec(prompt);
    if (m) {
      const initial = Number(m[1]), folds = Number(m[2]);
      return replaceNumeric(q, prompt.replace("in tenths of a millimeter", "in millimeters"), initial * 2 ** folds,
        [initial * folds, initial * 2 ** (folds - 1), initial * 2 ** (folds + 1)],
        `Each fold doubles the thickness. After ${folds} folds the thickness is ${initial}(2)^${folds} = ${initial * 2 ** folds} millimeters.`);
    }
  }
  if (has("v8-fill-time")) {
    const m = /is (\d+) meters wide, (\d+) meters long and (\d+) meters deep.*rate of (\d+) liters/.exec(prompt);
    if (m) {
      const volume = Number(m[1]) * Number(m[2]) * Number(m[3]), rate = Number(m[4]);
      const minutes = volume * 1000 / rate / 60;
      return replaceNumeric(q, prompt, minutes, [minutes * 60, volume, volume / rate / 60],
        `The volume is ${volume} cubic meters, or ${volume * 1000} liters. Filling takes ${volume * 1000}/${rate} = ${minutes * 60} seconds, or ${minutes} minutes.`);
    }
  }
  if (has("v11-toward-each-other")) {
    const m = /towns are (\d+) kilometers.*at (\d+) kilometers per hour.* (\d+) hours? later at (\d+) kilometers/.exec(prompt);
    if (m) {
      const distance = Number(m[1]), speed1 = Number(m[2]), delay = Number(m[3]), speed2 = Number(m[4]);
      const together = (distance - speed1 * delay) / (speed1 + speed2);
      return replaceNumeric(q, prompt, speed1 * (delay + together),
        [speed1 * delay, speed1 * together, speed2 * together],
        `Before the second train leaves, the first travels ${speed1 * delay} kilometers. The remaining separation is ${distance - speed1 * delay} kilometers and closes at ${speed1 + speed2} kilometers per hour, taking ${together} hours. The first train travels ${speed1}(${delay} + ${together}) = ${speed1 * (delay + together)} kilometers.`);
    }
  }
  // Routine advanced items get the reasoning step the hard module calls for.
  if (has("quadratic-root-gap")) {
    const m = /^x² − (\d+)x ([+−]) (\d+) = 0/.exec(prompt);
    if (m) {
      const h = Number(m[1]) / 2, c = (m[2] === "−" ? -1 : 1) * Number(m[3]), d = Math.sqrt(h * h - c);
      if (Number.isInteger(h) && Number.isInteger(d) && d > 0) {
        return replaceNumeric(q,
          `x² − ${2 * h}x + k = 0
In the given equation, k is a constant. One solution to the equation is ${2 * d} greater than the other. What is the value of k?`,
          c, [h * h + d * d, h * h - 4 * d * d, c === 0 ? h * h : d * d - h * h],
          `The x-intercepts are the solutions to x² − ${2 * h}x + k = 0. Their sum is ${2 * h} and they are ${2 * d} apart, so they are ${h} − ${d} and ${h} + ${d}, that is, ${h - d} and ${h + d}. The product of the solutions is k, so k = (${h - d})(${h + d}) = ${c}.`);
      }
    }
  }
  if (has("residual-recovered-input")) {
    const m = /predicts y = (\d+)x \+ (\d+)\. One observation has measured y-value (\d+) and residual (\d+),/.exec(prompt);
    if (m) {
      const [slope, , observed, residual] = m.slice(1).map(Number) as [number, number, number, number];
      const shift = (observed % 3) + 2, drop = (observed % 4) + 2;
      const answer = residual - slope * shift - drop;
      return replaceNumeric(q,
        `A line of best fit for a data set is y = ${slope}x + ${m[2]}. One data point has an observed y-value of ${observed} and a residual of ${residual}, where residual is observed value minus predicted value. A second data point has an x-value ${shift} greater than the first and an observed y-value ${drop} less than the first. What is the residual of the second data point?`,
        answer, [residual - drop, residual + slope * shift - drop, residual - slope * shift + drop],
        `Moving ${shift} units right raises the predicted value by ${slope}(${shift}) = ${slope * shift}, while the observed value falls by ${drop}. The residual changes by −${slope * shift} − ${drop}, so it is ${residual} − ${slope * shift + drop} = ${answer}.`);
    }
  }
  // Unit and parameter repairs apply to every numeric variant of these frames.
  prompt = prompt
    .replace("where b and c are constants, is expanded", "where b, c, and k are constants, is expanded")
    .replace(/^A model is (f\(t\) = .+?), where a and c are positive and b > 1\./,
      "A quantity is modeled by $1, where a, b, and c are constants with a > 0, c > 0, and b > 1.")
    .replace("What is the product of the three weights, in kilograms?", "What is the product of the numerical values of the three weights when each weight is measured in kilograms?")
    .replace("in each of four categories", "on each of four days")
    .replace(/in the (\w+) category/g, "on $1")
    .replace("where t counts years", "where t is the number of years")
    .replace(/What is the coefficient k\?$/, "What is the value of k?");
  if (has("v11-pairwise-sums")) prompt = prompt.replace("actual weight.", "actual weight, where k is a constant.");
  if (has("v11-growth-factor")) prompt = prompt.replace("where t is", "where b is a positive constant and t is");
  if (has("v19-quadratic-tangent-height")) prompt = prompt.replace("The horizontal line y = c", "The horizontal line y = c, where c is a constant,");
  if (has("v19-conditional-missing-cell")) prompt = prompt.replace("and n did not.", "and n did not, where n is a nonnegative integer.");
  if (has("v9-exponent-inverse-units")) prompt = prompt.replace("What is the value of", "In the second expression, c is a positive constant. What is the value of");
  // A question's parameter is distinct from its unknowns, roots, coordinates, and function names.
  if (/\bk\b/.test(prompt) && !/\b[Ll]ine k\b/.test(prompt) && !/\bk\b[^.]*constant|constants[^.]*\bk\b/.test(prompt)) {
    // SAT style: declare the constant where it first appears ("... = k, where k is a constant.").
    const first = /(^|[.?!]\s+)([^.?!]*(?<![A-Za-z])k(?![a-z]{2}|[gm]\b)[^.?!]*?)\.(\s|$)/.exec(prompt.replace(/(\d)\.(\d)/g, "$1\u0000$2"));
    if (first) {
      const at = first.index + first[1]!.length + first[2]!.length;
      prompt = `${prompt.slice(0, at)}, where k is a constant${prompt.slice(at)}`;
    } else {
      const question = prompt.search(/(?:What|Which|For what|How many)\b/);
      if (question >= 0) prompt = `${prompt.slice(0, question)}In this question, k is a constant. ${prompt.slice(question)}`;
    }
  }
  return { ...q, prompt };
}


const formatChoice = (value: number, kind: string) =>
  `${kind.startsWith("$") ? "$" : ""}${value < 0 ? "−" : ""}${Math.abs(value)}${kind.replace("$", "")}`;

/**
 * Replace wrong answers no student would consider: a probability above 1, a negative score or payment,
 * or a value thousands of times the answer. Error-based distractors (such as plugging in the output)
 * stay, since they are within a few dozen times the key.
 */
export function repairDistractorsV20(q: ExamQuestion, choices: string[]): string[] {
  if (q.input !== "choice" || q.choiceFigures || choices.length !== 4) return choices;
  const key = Number(q.answer);
  const parsed = choices.map(numericChoiceV20);
  const answer = parsed[key];
  if (!answer || parsed.some(p => !p || p.kind !== answer.kind)) return choices;
  const values = parsed.map(p => p!.value);
  const question = q.prompt.split(/(?<=[.?!])\s+/).filter(Boolean).at(-1) ?? q.prompt;
  const probability = /probability/i.test(question) && answer.value >= 0 && answer.value <= 1;
  const nonNegative = probability || (
    /\b(how many|how much|score|scores|length|liters|minutes|hours|centimeters|meters|feet|area|perimeter|distance|height|mass|cost|price|pay)\b/i.test(question) &&
    !/negative|coordinate|constant|change|value of [a-z]\b/i.test(q.prompt) && answer.value >= 0);
  const bad = (v: number) => (probability && v > 1) || (nonNegative && v < 0) ||
    (Math.abs(v) > 1000 && Math.abs(v) > 30 * Math.max(1, Math.abs(answer.value)));
  if (!values.some((v, i) => i !== key && bad(v))) return choices;
  const out = [...choices];
  const used = new Set(values);
  values.forEach((v, i) => {
    if (i === key || !bad(v)) return;
    let candidates: { value: number; text: string }[];
    if (probability && /\//.test(choices[key]!)) {
      const den = Number(choices[key]!.split("/")[1]);
      candidates = [den, 2 * den, 3 * den].flatMap(d => Array.from({ length: d - 1 }, (_, n) => n + 1)
        .filter(n => gcd(n, d) === 1).map(n => ({ value: n / d, text: `${n}/${d}` })));
    } else if (/[/π]/.test(choices[key]!)) {
      candidates = [];
    } else {
      const k = answer.value;
      const good = values.filter((w, j) => j !== key && !bad(w) && w !== k);
      const gap = Math.min(...good.map(w => Math.abs(w - k)).filter(g => g > 0), Math.max(1, Math.round(Math.abs(k) * 0.25)));
      const whole = Number.isInteger(k) && good.every(Number.isInteger);
      candidates = [k + gap, k - gap, k + 2 * gap, k - 2 * gap, 2 * k, k / 2, k + 1, k - 1]
        .filter(c => !whole || Number.isInteger(c))
        .map(c => ({ value: c, text: formatChoice(c, answer.kind) }));
    }
    const pick = candidates.find(c => !used.has(c.value) && !bad(c.value) && (!nonNegative || c.value >= 0) &&
      (!probability || (c.value > 0 && c.value < 1)));
    if (!pick) return;
    used.add(pick.value);
    out[i] = pick.text;
  });
  return out;
}

export function mathWordingV20(original: ExamQuestion): ExamQuestion {
  if (original.section !== "math") return original;
  const q = familyRepairs(original);
  const choices = repairDistractorsV20(q, q.choices.map(exactChoiceV20));
  const order = choices.map((choice, index) => ({ choice, index, number: numericChoiceV20(choice) }));
  if (q.input === "choice" && !q.choiceFigures && order.length === 4 &&
      order.every(item => item.number && item.number.kind === order[0]!.number?.kind)) {
    order.sort((a, b) => a.number!.value - b.number!.value);
  }
  let displayed = displayEquationsV20(q.prompt);
  // Distinct families keep distinct stems, so two different tasks in one module do not read alike.
  if (q.id.includes("v10-equation-in-sum"))
    displayed = displayed.replace(/In the given system of equations, what is the value of x \+ y \+ z\?$/,
      "For any solution (x, y, z) to the given system, what is the value of x + y + z?");
  return {
    ...q,
    prompt: mathNumbersV20(displayed),
    passage: mathNumbersV20(q.passage),
    explanation: mathNumbersV20(q.explanation),
    choices: order.map(item => mathNumbersV20(item.choice)),
    answer: q.input === "choice" ? String(order.findIndex(item => item.index === Number(q.answer))) : q.answer,
  };
}
