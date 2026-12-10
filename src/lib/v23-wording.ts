import type { ExamQuestion } from "./exam-bank";

// v23 rewords composition (g(f(x))) and sine = cosine questions the way the SAT lays them out:
// definitions on their own lines, then the question. Only the prompt changes.
const given = (f: string, g: string, ask: string) =>
  `f(x) = ${f}\ng(x) = ${g}\n\nThe functions f and g are defined by the given equations. ${ask}`;

const REWRITES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [
    /^Let f\(x\) = (.+?) and g\(x\) = (.+?)\. The equation (.+?) has two real solutions r and s\. What is the value of \|r − s\|\?$/,
    (m) => given(m[1]!, m[2]!, `The equation ${m[3]} has two solutions. What is the positive difference between these two solutions?`),
  ],
  [
    /^Let f\(x\) = (.+?) and g\(x\) = (.+?)\. Two distinct values of t satisfy (.+?)\. What is the distance between the two values of t\?$/,
    (m) => given(m[1]!, m[2]!, `There are two values of t for which ${m[3]}. What is the positive difference between these two values?`),
  ],
  [
    /^The functions f and g are defined by f\(x\) = (.+?) and g\(x\) = (.+?)\. ((?:What is|If) .*[fg]\([fg]\(.+)$/,
    (m) => given(m[1]!, m[2]!, m[3]!),
  ],
  [
    /^For a linear function f, (.+?)\. If (f\(g\(x\)\) = .+?) for every x, what is the value of (.+?)\?$/,
    (m) => `For the linear function f, ${m[1]}. The function g is such that ${m[2]} for all values of x. What is the value of ${m[3]}?`,
  ],
  [
    /^An increasing linear function f satisfies (.+?)\. What is the value of (.+?)\?$/,
    (m) => `The function f is an increasing linear function. If ${m[1]}, what is the value of ${m[2]}?`,
  ],
  [
    /^The linear function f has slope (.+?) and satisfies (.+?)\. If (f\(f\(x\)\).+)$/,
    (m) => `The graph of the linear function y = f(x) has a slope of ${m[1]}, and ${m[2]}. If ${m[3]}`,
  ],
  [
    /^In the equation (sin\(.+?\) = cos\(.+?\)), (\w) is a constant, and both (.+?) and (.+?) are between 0 and 90\. What is the value of \2\?$/,
    (m) => `${m[1]}\n\nIn the given equation, ${m[2]} is a constant, 0 < ${m[3]} < 90, and 0 < ${m[4]} < 90. What is the value of ${m[2]}?`,
  ],
  [
    /^Angles A and B are acute, sin A = cos B, and their measures, in degrees, are (.+?) and \((.+?)\)\. (What .+)$/,
    (m) => `Angle A and angle B are acute angles such that sin A = cos B. The measure of angle A is (${m[1]!.replace(/^\((.*)\)$/, "$1")})°, and the measure of angle B is (${m[2]})°. ${m[3]}`,
  ],
  [
    /^Two acute angles have measures \((.+?)\)° and \((.+?)\)°, where (\w) is a constant\. If (sin\(.+?\) = cos\(.+?\)), (what .+)$/,
    (m) => `${m[4]}\n\nIn the given equation, ${m[3]} is a constant, and ${m[1]} and ${m[2]} are the measures, in degrees, of two acute angles. ${m[5]![0]!.toUpperCase()}${m[5]!.slice(1)}`,
  ],
];

export function mathWordingV23(q: ExamQuestion): ExamQuestion {
  for (const [pattern, rewrite] of REWRITES) {
    const m = q.prompt.match(pattern);
    if (m) return { ...q, prompt: rewrite(m) };
  }
  return q;
}
