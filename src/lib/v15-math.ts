import type { ExamQuestion } from "./exam-bank";

/** Difficulty only, after selection. No family, seed, label or position changes. */
export function mathDemandV15(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math" || q.difficulty !== "advanced") return q;
  const text = q.prompt.replaceAll("−", "-");
  let m: RegExpExecArray | null;
  if (
    (m =
      /^A jar holds only 5-cent and 10-cent coins\. There are (\d+) coins worth (\d+) cents altogether\. How many more 10-cent coins than 5-cent coins are in the jar\?$/.exec(
        text,
      ))
  ) {
    const count = Number(m[1]),
      value = Number(m[2]);
    const d = (value - 5 * count) / 5,
      n = count - d;
    const total = 4 * count,
      cents = 3 * value + 25 * count,
      answer = 3 * (d - n);
    return replace(
      q,
      `A jar holds ${total} coins worth ${cents} cents altogether. One-fourth are 25-cent coins; the rest are 5-cent or 10-cent coins. How many more 10-cent coins than 5-cent coins are in the jar?`,
      answer,
      [d - n, 3 * d, answer + count],
      `There are ${count} quarters, leaving ${3 * count} other coins worth ${3 * value} cents. If d of those are 10-cent coins, 10d + 5(${3 * count} − d) = ${3 * value}, so d = ${3 * d}. There are ${3 * n} 5-cent coins, giving a difference of ${answer}.`,
      n > 0 && d > n && Number.isInteger(n) && 3 * n * 5 + 3 * d * 10 + count * 25 === cents,
    );
  }
  if (
    (m =
      /^Three boxes are weighed two at a time\. The first and second together weigh (\d+) kilograms, the second and third together weigh (\d+) kilograms, and the first and third together weigh (\d+) kilograms\. What is the product of the three weights, in kilograms\?$/.exec(
        text,
      ))
  ) {
    const a = Number(m[1]),
      b = Number(m[2]),
      c = Number(m[3]);
    const total = (a + b + c) / 2,
      x = total - b,
      y = total - c,
      z = total - a;
    const error = 2 + (total % 4),
      answer = x * y * z;
    return replace(
      q,
      `A scale reads k kilograms more than the actual weight. It reads ${a + error}, ${b + error}, and ${c + error} kilograms for the first and second, second and third, and first and third boxes, respectively. Their actual total weight is ${total} kilograms. What is the product of the three weights, in kilograms?`,
      answer,
      [total, (x + error) * y * z, answer - x],
      `Adding the three readings gives ${2 * total + 3 * error} = 2(${total}) + 3k, so k = ${error}. Subtracting k gives pair weights ${a}, ${b}, and ${c}. Each box weighs the total minus the opposite pair: ${x}, ${y}, and ${z} kilograms. Their product is ${answer}.`,
      [x, y, z].every((v) => v > 0 && Number.isInteger(v)) &&
        x + y + error === a + error &&
        y + z + error === b + error &&
        x + z + error === c + error,
    );
  }
  if (
    (m =
      /^In the xy-plane, the line y = (\d+)x \+ (\d+) is reflected across the line y = x, and the resulting line is then translated (\d+) units up\. What is the y-coordinate of the point where the final line crosses the y-axis\?$/.exec(
        text,
      ))
  ) {
    const slope = Number(m[1]),
      intercept = Number(m[2]),
      up = Number(m[3]);
    const answer = up - intercept / slope;
    return replace(
      q,
      `In the xy-plane, a line passes through (2, ${2 * slope + intercept}) and (5, ${5 * slope + intercept}). The line is reflected across the line y = x and then translated ${up} units up. What is the y-coordinate of the point where the final line crosses the y-axis?`,
      answer,
      [up + intercept / slope, up - intercept, answer + slope],
      `The slope is (${5 * slope + intercept} − ${2 * slope + intercept})/(5 − 2) = ${slope}, so the original y-intercept is ${intercept}. Reflection swaps x and y: x = ${slope}y + ${intercept}. At x = 0, y = ${signed(-intercept / slope)}. Translating up ${up} units gives ${answer}.`,
      Number.isInteger(answer) && slope * (answer - up) + intercept === 0,
    );
  }
  if (
    (m =
      /^In the xy-plane, the line that passes through the points \(k, (-?\d+)\) and \((\d+), k\) has a slope of (\d+)\. What is the value of k\?$/.exec(
        text,
      ))
  ) {
    const a = Number(m[1]),
      b = Number(m[2]),
      slope = Number(m[3]);
    const answer = (a + slope * b) / (slope + 1);
    return replace(
      q,
      `In the xy-plane, a line through (k, ${signed(a)}) and (${b}, k) is perpendicular to the line with equation x + ${slope}y = ${b + 7}. What is the value of k?`,
      answer,
      [b, answer - 1, slope * answer],
      `The given line has slope −1/${slope}, so the perpendicular line has slope ${slope}. Thus k − (${signed(a)}) = ${slope}(${b} − k), giving ${slope + 1}k = ${a + slope * b} and k = ${answer}.`,
      Number.isInteger(answer) && b !== answer && (answer - a) / (b - answer) === slope,
    );
  }
  if (
    (m =
      /^The water in one tank is (\d+) centimeters deep and falls (\d+) centimeters per minute\. The water in a second tank is (\d+) centimeters deep and rises (\d+) centimeters? per minute\. How many minutes pass before the second tank's water is (\d+) centimeters deeper than the first tank's\?$/.exec(
        text,
      ))
  ) {
    const first = Number(m[1]),
      drain = Number(m[2]),
      second = Number(m[3]),
      fill = Number(m[4]),
      gap = Number(m[5]);
    const together = drain + fill,
      meet = (first - second) / together,
      after = gap / together;
    const answer = meet + after,
      offset = 2 * drain * answer,
      faster = drain + 2 * fill;
    return replace(
      q,
      `Water in one tank is ${first + offset} centimeters deep and falls ${drain} centimeters per minute. In a second tank, it is ${second + offset} centimeters deep and rises ${fill} ${fill === 1 ? "centimeter" : "centimeters"} per minute until the depths match, when its rise increases to ${faster} centimeters per minute. How many minutes pass before the second tank's water is ${2 * gap} centimeters deeper than the first tank's?`,
      answer,
      [meet, meet + 2 * after, after],
      `Before the depths match, their difference shrinks by ${together} centimeters per minute, so they match after ${meet} minutes. Then the second gains on the first at ${drain} + ${faster} = ${2 * together} centimeters per minute. Gaining ${2 * gap} centimeters takes ${after} more minutes, giving ${answer} minutes altogether.`,
      Number.isInteger(meet) &&
        Number.isInteger(after) &&
        first + offset - drain * answer > 0 &&
        second + offset + fill * meet + faster * after - (first + offset - drain * answer) ===
          2 * gap,
    );
  }
  if (
    (m =
      /^In one division of a company, (\d+)% of the ([\d,]+) employees work remotely\. In the other division, (\d+)% work remotely\. If (\d+)% of all employees in the two divisions work remotely, how many employees are in the other division\?$/.exec(
        text,
      ))
  ) {
    const firstRate = Number(m[1]),
      firstCount = Number(m[2]!.replaceAll(",", "")),
      secondRate = Number(m[3]),
      combined = Number(m[4]);
    const rateGap = secondRate - combined,
      hires = 4 * rateGap,
      before = ((combined - firstRate) * firstCount) / rateGap;
    const answer = before + 4 * combined;
    return replace(
      q,
      `In one division of a company, ${firstRate}% of the ${firstCount.toLocaleString("en-US")} employees work remotely. In the other division, ${secondRate}% work remotely. After ${hires} new employees who work on site join the first division, ${combined}% of all employees work remotely. How many employees are in the other division?`,
      answer,
      [before, before + hires, answer + hires],
      `The hires add no remote workers but increase the total staff. If the other division has b employees, ${firstRate}(${firstCount}) + ${secondRate}b = ${combined}(${firstCount + hires} + b). Thus ${rateGap}b = ${combined * (firstCount + hires) - firstRate * firstCount}, so b = ${answer}.`,
      hires > 0 &&
        Number.isInteger((firstRate * firstCount) / 100) &&
        Number.isInteger((secondRate * answer) / 100) &&
        firstRate * firstCount + secondRate * answer === combined * (firstCount + hires + answer),
    );
  }
  if (
    (m =
      /^The altitude to the hypotenuse of a right triangle divides the hypotenuse into segments of lengths (\d+) and (\d+)\. What is the area of the triangle\?$/.exec(
        text,
      ))
  ) {
    const a = Number(m[1]),
      b = Number(m[2]),
      height = Math.sqrt(a * b);
    const divisor = gcd(a, b),
      answer = ((a + b) * height) / 2;
    return replace(
      q,
      `The altitude to the hypotenuse of a right triangle divides the hypotenuse into two segments whose lengths have a ratio of ${a / divisor} to ${b / divisor}. The hypotenuse has length ${a + b}. What is the area of the triangle?`,
      answer,
      [height * (a + b), a * b, answer + height],
      `The two segments together have length ${a + b}. Their ratio gives lengths ${a} and ${b}. The altitude h satisfies h² = ${a}(${b}), so h = ${height}. The area is (${a + b})(${height})/2 = ${answer}.`,
      Number.isInteger(height) && height * height === a * b,
    );
  }
  // Retain v14's added remainder step, but don't leave its positive-k answer above every distractor.
  if (
    q.input === "choice" &&
    (m =
      /^The polynomial P is defined by P\(x\) = x³ \+ kx \+ (\d+), where k is a constant\. When P\(x\) is divided by x - (\d+), the remainder is (-?\d+)\. What is the value of P\((\d+)\)\?$/.exec(
        text,
      ))
  ) {
    const c = Number(m[1]),
      at = Number(m[2]),
      remainder = Number(m[3]),
      next = Number(m[4]);
    const k = (remainder - at ** 3 - c) / at,
      answer = next ** 3 + k * next + c;
    return replace(
      q,
      q.prompt,
      answer,
      [remainder, next ** 3 + c, (next + 1) ** 3 + k * (next + 1) + c],
      q.explanation,
      Number.isInteger(k) &&
        next === at + 1 &&
        Number(q.choices[Number(q.answer)]!.replace("−", "-")) === answer,
    );
  }
  return q;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const signed = (n: number) => String(n).replace("-", "−");
function replace(
  q: ExamQuestion,
  prompt: string,
  answer: number,
  wrong: number[],
  explanation: string,
  ok: boolean,
): ExamQuestion {
  if (!ok || !Number.isInteger(answer)) return q;
  if (q.input === "number") return { ...q, prompt, answer: signed(answer), explanation };
  // Preserve the selected answer position, with plausible whole-number errors on both sides.
  const below = wrong.find((n) => Number.isInteger(n) && n >= 0 && n < answer) ?? answer - 1;
  const above = wrong.find((n) => Number.isInteger(n) && n > answer) ?? answer + 1;
  const third = [...wrong, answer + 1, answer + 2].find(
    (n) => Number.isInteger(n) && n >= 0 && ![answer, below, above].includes(n),
  )!;
  const choices = [below, above, third].map(signed);
  choices.splice(Number(q.answer), 0, signed(answer));
  return { ...q, prompt, choices, explanation };
}
