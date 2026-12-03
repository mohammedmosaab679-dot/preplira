import type { ExamQuestion } from "./exam-bank";

export const V18_MATH_ROUND4 = ["no-solution-system", "variant-math-area-rate-"] as const;

export const V18_MATH_STRENGTHENED = [
  "v18-two-shift-rate-table",
  "v18-table-exponential",
  "v18-parabola-from-graph",
  "v16-diameter-chord-triangle",
  "v17-chord-sixty",
] as const;

/** All numeric variants of these inherited families have routine demand. */
export const V18_MATH_STANDARD = [
  "variant-math-ratio-linear-",
  "variant-math-parallel-chords-",
  "multi-complementary-trig",
  "v6-chord-radius",
  "v10-least-integer-fractions",
  "v11-intercept-ratio",
] as const;

/** Runs after selection and the older demand passes. Never changes the selected family or its id. */
export function mathDemandV18(q: ExamQuestion, moduleTwo = true): ExamQuestion {
  if (q.section !== "math") return q;
  if (q.id.includes("v17-cups-into-tank")) return { ...q, difficulty: "standard" };
  const generatedFamily = /satfam~([^~]+)~/.exec(q.id)?.[1];
  const selectedId = q.id.split("-pick-").at(-1)!;
  if (
    V18_MATH_STANDARD.some((id) =>
      generatedFamily ? generatedFamily === id : selectedId.startsWith(id),
    )
  )
    return { ...q, difficulty: "standard" };
  if (q.id.includes("v17-removed-value") && q.input === "choice") {
    const m =
      /mean score of (\d+) students is (\d+).*remaining (\d+) scores is (\d+).*differ by (\d+) points/.exec(
        q.prompt,
      );
    if (m) {
      const [, nText, meanText, remainingText, afterText, gapText] = m;
      const n = Number(nText),
        mean = Number(meanText),
        remaining = Number(remainingText),
        after = Number(afterText),
        gap = Number(gapText);
      const sum = n * mean - remaining * after;
      const lower = (sum - gap) / 2;
      // Higher removed score; average of the two means; total if only one score left.
      const wrong = [(sum + gap) / 2, (mean + after) / 2, n * mean - (n - 1) * after];
      const correct = q.choices[Number(q.answer)]!;
      if (
        remaining === n - 2 &&
        lower === Number(correct.replace("−", "-")) &&
        new Set([lower, ...wrong]).size === 4
      ) {
        let index = 0;
        return {
          ...q,
          choices: q.choices.map((choice, i) =>
            i === Number(q.answer) ? choice : signed(wrong[index++]!),
          ),
        };
      }
    }
    return q;
  }
  // Keep the proportional-system answer from always being the largest option.
  if (q.id.includes("infinite-system-sum") && q.input === "choice") {
    const m = /system (\d+)x \+ (\d+)y = (\d+) and kx \+ (\d+)y = m/.exec(q.prompt);
    if (m) {
      const [, p0, b0, c0, scaled0] = m;
      const p = Number(p0),
        b = Number(b0),
        c = Number(c0),
        scale = Number(scaled0) / b;
      const answer = scale * (p + c);
      // Omit m; add the scaled y-coefficient; omit k (or omit scaling k if p = c).
      const wrong = [scale * p, scale * (p + b + c), p === c ? p : scale * c];
      if (
        Number(q.choices[Number(q.answer)]) === answer &&
        new Set([answer, ...wrong]).size === 4
      ) {
        let i = 0;
        return {
          ...q,
          choices: q.choices.map((v, j) => (j === Number(q.answer) ? v : signed(wrong[i++]!))),
        };
      }
    }
  }
  // New v18 families must justify their advanced label in either module.
  // Earlier families receive the extra demand only in Module 2.
  const newFamily = V18_MATH_STRENGTHENED.some((id) => id.startsWith("v18-") && q.id.includes(id));
  if ((!moduleTwo && !newFamily) || q.difficulty !== "advanced") return q;
  if (q.id.includes("no-solution-system")) {
    const m = /equations (\d+)x \+ (\d+)y = (\d+) and (\d+)x \+ ny/.exec(q.prompt);
    if (!m) return q;
    const [, a0, b0, c0, scaled0] = m;
    const a = Number(a0),
      b = Number(b0),
      c = Number(c0),
      scale = Number(scaled0) / a;
    const parallel = b * scale,
      u = 2 + (c % 4),
      v = u + parallel;
    return replace(
      q,
      `For the system ${a}x + ${b}y = ${c} and ${a * scale}x + (n² − ${u + v}n + ${u * v + parallel})y = ${c * scale} + n − ${v}, n is a constant. For what value of n does the system have no solution?`,
      u,
      [-u, v, u + v],
      `For parallel lines, the y-coefficient must be ${parallel}. Thus n² − ${u + v}n + ${u * v} = 0, so n = ${u} or n = ${v}. At n = ${v}, the second equation is ${scale} times the first and there are infinitely many solutions. At n = ${u}, the right side differs by ${u - v}, so there is no solution. The answer is ${u}.`,
      Number.isInteger(scale) && scale > 0 && parallel > 0,
    );
  }
  if (q.id.includes("variant-math-area-rate-")) {
    const m = /poster measures (\d+) by (\d+) centimeters/.exec(q.prompt);
    if (!m) return q;
    const width = Number(m[1]),
      length = Number(m[2]),
      gap = length - width;
    const u = Math.floor(gap / 3),
      v = gap - u,
      gain = u * v;
    return replace(
      q,
      `A rectangular poster is ${width} centimeters wide and ${length} centimeters long. Its width is increased by t centimeters and its length is decreased by t centimeters, where t > 0. The new area is ${gain} square centimeters greater than the original area. What is the larger possible new width, in centimeters?`,
      width + v,
      [width + u, width + gap, v],
      `The area change is (${width} + t)(${length} − t) − ${width}(${length}) = ${gap}t − t². Set this equal to ${gain}: t² − ${gap}t + ${gain} = (t − ${u})(t − ${v}) = 0. Both lengths stay positive. The larger new width is ${width} + ${v} = ${width + v}.`,
      u > 0 && v > u && length > v,
    );
  }
  if (q.id.includes("v18-two-shift-rate-table") && q.figure?.kind === "table") {
    const [day, night] = q.figure.rows;
    if (!day || !night) return q;
    const h1 = Number(day.values[0]),
      u1 = Number(day.values[1]);
    const h2 = Number(night.values[0]),
      u2 = Number(night.values[1]);
    const r1 = u1 / h1,
      r2 = u2 / h2;
    const combined = (u1 + u2) / (h1 + h2);
    const originalTarget = Number(
      /produce ([\d,]+) units/.exec(q.prompt)?.[1]?.replaceAll(",", ""),
    );
    const blocks = 1 + ((originalTarget / combined) % 3);
    const remaining = 4 * blocks * r2,
      target = u1 + remaining;
    const nightHours = 5 * blocks,
      answer = h1 + nightHours;
    return replace(
      q,
      `The table shows two shifts' output. For a new order of ${target} units, the day shift works alone for ${h1} hours at its table rate. The night shift then finishes the order at 80% of its table rate. What is the total production time, in hours?`,
      answer,
      [h1 + 4 * blocks, nightHours, answer + h2],
      `The day rate is ${u1}/${h1} = ${r1} units per hour and its output is ${u1}. The remaining order is ${target} − ${u1} = ${remaining}. The reduced night rate is 0.8(${u2}/${h2}) = ${0.8 * r2}, so night work takes ${remaining}/${0.8 * r2} = ${nightHours} hours. The total is ${h1} + ${nightHours} = ${answer} hours.`,
      Number.isInteger(blocks) && target > u1 && Math.abs(0.8 * r2 * nightHours - remaining) < 1e-8,
    );
  }
  if (q.id.includes("v18-table-exponential") && q.figure?.kind === "table") {
    const [first, second] = q.figure.rows;
    if (!first || !second) return q;
    const initial = Number(first.values[0]),
      step = Number(second.label);
    const ratio = Number(second.values[0]) / initial;
    const t = Number(/value of f\((\d+)\)/.exec(q.prompt)?.[1]);
    const periods = t / step,
      target = initial * ratio ** periods;
    const answer = t + step;
    return replace(
      q,
      `The table shows a cell culture before any cells are removed. At ${2 * step} hours, ${ratio === 2 ? "one-half" : "two-thirds"} of the cells are removed. The remaining culture continues growing at the same exponential rate. How many hours after the experiment begins does the culture first reach ${target} cells?`,
      answer,
      [t, t + 2 * step, t - step],
      `The table gives a growth factor of ${ratio} per ${step} hours. Just before removal the count is ${initial}(${ratio})² = ${initial * ratio ** 2}; afterward it is ${initial * ratio}. Reaching ${target} requires a factor of ${ratio ** (periods - 1)} = ${ratio}^${periods - 1}, taking ${(periods - 1) * step} more hours. The elapsed time is ${2 * step} + ${(periods - 1) * step} = ${answer}.`,
      [2, 3].includes(ratio) &&
        Number.isInteger(periods) &&
        periods >= 3 &&
        initial * ratio * ratio ** (periods - 1) === target,
    );
  }
  if (q.id.includes("v18-parabola-from-graph") && q.figure?.kind === "coordinate") {
    const [vertex, point] = q.figure.dots ?? [];
    if (!vertex || !point) return q;
    const [h, k] = vertex,
      [x0, y0] = point;
    const a = (y0 - k) / (x0 - h) ** 2;
    const at = Number(/value of f\((-?\d+)\)/.exec(q.prompt)?.[1]);
    const distance = at - h,
      shift = 1 + (Math.abs(k) % 3),
      up = 2 + Math.abs(k);
    const target = k + a * distance ** 2 + up;
    const center = h - shift,
      answer = center ** 2 - distance ** 2;
    return replace(
      q,
      `The graph of the quadratic function f has its vertex and another point marked. The function g is defined by g(x) = f(x + ${shift}) + ${up}. What is the product of the two solutions to g(x) = ${target}?`,
      answer,
      [center ** 2, h ** 2 - distance ** 2, answer + 2 * shift],
      `The vertex gives f(x) = a(x − (${h}))² + (${k}). The other point gives a = (${y0} − (${k}))/(${x0} − (${h}))² = ${a}. Thus g(x) = ${target} gives (x − (${center}))² = ${distance ** 2}, so the roots are ${center - distance} and ${center + distance}. Their product is ${answer}.`,
      a > 0 && Number.isInteger(a) && distance > 0 && Number.isInteger(answer),
    );
  }
  if (q.id.includes("v16-diameter-chord-triangle")) {
    const m = /If AC = (\d+) and BC = (\d+)/.exec(q.prompt);
    if (!m) return q;
    const ac = Number(m[1]),
      bc = Number(m[2]),
      divisor = gcd(ac, bc);
    const r = ac / divisor,
      s = bc / divisor,
      area = (ac * bc) / 2;
    const diameter = Math.hypot(ac, bc),
      answer = diameter / 2;
    return replace(
      q,
      `Points A, B, and C lie on a circle, and AB is a diameter. The area of triangle ABC is ${area} square units, and AC : BC = ${r} : ${s}. What is the radius of the circle, in units?`,
      answer,
      [diameter, answer - 1, answer + 1],
      `The angle at C is right because AB is a diameter. Write AC = ${r}k and BC = ${s}k. The area gives ${r * s}k²/2 = ${area}, so k² = ${divisor ** 2} and k = ${divisor}. Then AB = √(${ac}² + ${bc}²) = ${diameter}; the radius is ${diameter}/2 = ${answer}.`,
      Number.isInteger(answer) && (r * s * divisor ** 2) / 2 === area,
    );
  }
  if (q.id.includes("v17-chord-sixty")) {
    const m = /chord of length (\d+) centimeters/.exec(q.prompt);
    if (!m) return q;
    const c = Number(m[1]),
      answer = (c + 3) ** 2 - c ** 2;
    return replace(
      q,
      `Points A, B, and C lie on a circle. Chord AB has length ${c} centimeters and angle ACB measures 30°. A larger concentric circle has a radius 3 centimeters greater. The area between the circles is kπ square centimeters. What is k?`,
      answer,
      [answer - 6, answer + 6, 2 * c],
      `The minor arc AB measures 2(30°) = 60°, so its central angle is 60°. The radii to A and B form an equilateral triangle with AB, giving radius ${c}. The outer radius is ${c + 3}, so k = (${c + 3})² − ${c}² = ${answer}.`,
      c > 0 && Number.isInteger(answer),
    );
  }
  return q;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const signed = (n: number) => String(n).replace("-", "−");
function replace(
  q: ExamQuestion,
  prompt: string,
  answer: number,
  candidates: number[],
  explanation: string,
  valid: boolean,
): ExamQuestion {
  if (!valid || !Number.isFinite(answer) || !Number.isInteger(answer)) return q;
  if (q.input === "number") return { ...q, prompt, answer: signed(answer), explanation };
  // All four options are integral, and the answer always has an option on each side.
  const wrong = [
    candidates.find((n) => Number.isInteger(n) && n < answer) ?? answer - 1,
    candidates.find((n) => Number.isInteger(n) && n > answer) ?? answer + 1,
  ];
  wrong.push(
    [...candidates, answer - 2, answer + 2].find(
      (n) => Number.isInteger(n) && n !== answer && !wrong.includes(n),
    )!,
  );
  const choices = wrong.map(signed);
  choices.splice(Number(q.answer), 0, signed(answer));
  return { ...q, prompt, choices, explanation };
}
