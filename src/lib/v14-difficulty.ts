import type { ExamQuestion } from "./exam-bank";

/** Applied after v14 Module 2 selection, so it cannot steer rotation or carried questions. */
export function mathDemandV14(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math" || q.difficulty !== "advanced") return q;
  const normalized = q.prompt.replaceAll("−", "-");
  const system =
    /^The system x \+ y = (\d+) and x - y = (-?\d+) has solution \(x, y\)\. What is the value of x\?$/.exec(
      normalized,
    );
  if (system) {
    const sum = Number(system[1]),
      difference = Number(system[2]);
    const a = (sum + difference) / 2,
      b = (sum - difference) / 2;
    if (a <= 0 || b <= 0 || !Number.isInteger(a) || !Number.isInteger(b)) return q;
    const k = a + 2 * b + 2,
      second = 2 * a - 3 * b,
      target = k * a + 2 * b;
    return replace(
      q,
      `The system x + y = ${sum} and 2x − 3y = ${signed(second)} has solution (a, b). If ka + 2b = ${target}, what is the value of k?`,
      k,
      [a, a + b, k + b],
      `Multiplying the first equation by 3 and adding the second gives 5a = ${3 * sum + second}, so a = ${a} and b = ${sum} − ${a} = ${b}. Then ${a}k + ${2 * b} = ${target}, giving k = ${k}.`,
    );
  }
  const remainder =
    /^When x³ \+ kx \+ (\d+), where k is a constant, is divided by x - (\d+), the remainder is (-?\d+)\. What is the value of k\?$/.exec(
      normalized,
    );
  if (remainder) {
    const c = Number(remainder[1]),
      at = Number(remainder[2]),
      r = Number(remainder[3]);
    const k = (r - at ** 3 - c) / at,
      next = at + 1;
    if (!Number.isInteger(k)) return q;
    const answer = next ** 3 + k * next + c;
    return replace(
      q,
      `The polynomial P is defined by P(x) = x³ + kx + ${c}, where k is a constant. When P(x) is divided by x − ${at}, the remainder is ${signed(r)}. What is the value of P(${next})?`,
      answer,
      [r, next ** 3 + c, next ** 3 + k + c],
      `The remainder theorem gives P(${at}) = ${signed(r)}, so ${at ** 3} + ${at}k + ${c} = ${signed(r)} and k = ${signed(k)}. Substituting into the same polynomial gives P(${next}) = ${next ** 3} + (${signed(k)})(${next}) + ${c} = ${signed(answer)}.`,
    );
  }
  return q;
}
const signed = (n: number) => String(n).replace("-", "−");
function replace(
  q: ExamQuestion,
  prompt: string,
  answer: number,
  wrong: number[],
  explanation: string,
): ExamQuestion {
  if (q.input === "number") return { ...q, prompt, answer: signed(answer), explanation };
  const seen = new Set([answer]);
  const distractors = [...wrong, answer + 1, answer - 1, answer + 2]
    .filter((n) => {
      if (!Number.isInteger(n) || seen.has(n)) return false;
      seen.add(n);
      return true;
    })
    .slice(0, 3)
    .map(signed);
  distractors.splice(Number(q.answer), 0, signed(answer));
  return { ...q, prompt, choices: distractors, explanation };
}
