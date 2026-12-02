import { F, Q, frac, num, sg, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Round 13 of realism v18: one new hard structure per domain, written to the Math plan in the
 * exemplars review. Each needs a setup or constraint step before any formula applies: a branch of a
 * piecewise model that must be inferred, a double-root condition that leaves two candidates until
 * the stated range decides, a group size recovered from an overall rate before a conditional, and
 * a length recovered from an area relation through similarity. Labels are proposals for the
 * difficulty review. A version that fails its own check is thrown out.
 */
const H = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const draft = make(r);
    if (!draft.ok) throw new Error(`v18-${id} failed its check`);
    return draft;
  }),
  id: `v18-${id}`,
});
const W = v13Wrong;

export const V18_MATH_ROUND13: ShapeFamily[] = [
  // The plans can only cost the same beyond the allowance; the flat-fee branch gives a false value.
  H("allowance-plan-crossing", 0, "a", (r) => {
    const c1 = r.pick([2, 3, 4] as const),
      c2 = c1 + r.pick([1, 2, 3] as const),
      allowance = r.pick([4, 5, 6, 8, 10] as const),
      extra = r.int(3, 10),
      f2 = r.pick([10, 12, 15, 20, 25] as const);
    const used = allowance + extra;
    const f1 = f2 + c2 * used - c1 * extra;
    // Independent check of the crossing and of the branch it lies on.
    const planX = (g: number) => (g <= allowance ? f1 : f1 + c1 * (g - allowance));
    const planY = (g: number) => f2 + c2 * g;
    const flatOnly = (f1 - f2) / c2;
    return Q(
      `A phone company offers two monthly data plans. Plan X costs $${f1} per month, which includes the first ${allowance} gigabytes of data, plus $${c1} for each gigabyte used beyond ${allowance}. Plan Y costs $${f2} per month plus $${c2} for each gigabyte used. For what number of gigabytes used in a month do the two plans cost the same amount?`,
      used,
      W(used, [flatOnly, (f1 - f2) / (c2 - c1), (f1 - f2 + c1 * allowance) / (c2 - c1), extra]),
      `If g ≤ ${allowance}, Plan X costs $${f1}, and Plan Y would cost $${f1} only when g = (${f1} − ${f2})/${c2}, which is more than ${allowance}, so the plans cannot cost the same on that branch. For g > ${allowance}: ${f1} + ${c1}(g − ${allowance}) = ${f2} + ${c2}g, so ${f1 - c1 * allowance - f2} = ${c2 - c1 === 1 ? "" : c2 - c1}g${c2 - c1 === 1 ? "" : ` and g = ${used}`}. The plans cost the same at ${used} gigabytes.`,
      planX(used) === planY(used) && flatOnly > allowance && planY(allowance) < f1,
    );
  }),
  // A double root gives two values of k; the stated range picks the one whose root qualifies.
  H("double-root-parameter-range", 1, "a", (r) => {
    const m = r.pick([1, 2, 3, 4] as const),
      s1 = r.int(1, 5),
      j = r.pick([1, 2, 3] as const),
      above = r.pick([true, false] as const);
    const s2 = s1 + 2 * j,
      alpha = (s1 + s2) / 2,
      beta = m * alpha - s1 * s2,
      k1 = 2 * s1 - m,
      k2 = 2 * s2 - m,
      bound = s1 + j;
    const k = above ? k2 : k1,
      other = above ? k1 : k2,
      root = above ? s2 : s1,
      otherRoot = above ? s1 : s2;
    const disc = (t: number) => (t + m) ** 2 - 4 * (alpha * t + beta);
    return Q(
      `In the equation x² − (k + ${m})x + ${alpha}k ${sg(beta)} = 0, k is a constant. The equation has exactly one real solution, and that solution is ${above ? "greater" : "less"} than ${bound}. What is the value of k?`,
      k,
      W(k, [other, root, otherRoot, k1 + k2, alpha]),
      `Exactly one real solution means the discriminant is 0: (k + ${m})² − 4(${alpha}k ${sg(beta)}) = 0, so k² ${sg(2 * m - 4 * alpha)}k ${sg(m * m - 4 * beta)} = 0, giving k = ${num(k1)} or k = ${num(k2)}. The solution is x = (k + ${m})/2, which is ${s1} when k = ${num(k1)} and ${s2} when k = ${num(k2)}. Only ${root} is ${above ? "greater" : "less"} than ${bound}, so k = ${k}.`,
      disc(k1) === 0 && disc(k2) === 0 && beta !== 0 && k > 0 && other !== k && k1 !== 0,
    );
  }),
  // The overall rate fixes how many are in each group; only then can the conditional be found.
  H("missing-group-conditional", 2, "a", (r) => {
    const total = 500,
      young = r.pick([100, 200, 300, 400] as const),
      x = r.pick([20, 30, 40, 50, 60, 70, 80] as const),
      y = r.pick([20, 30, 40, 50, 60, 70, 80] as const);
    const yesYoung = (x * young) / 100,
      yesOld = (y * (total - young)) / 100,
      yes = yesYoung + yesOld,
      overall = (100 * yes) / total;
    const answer = frac(yesYoung, yes);
    const recovered = (total * (overall - y)) / (x - y);
    return Q(
      `A survey asked 500 residents of a town whether they had used the public library in the past month. Of the residents younger than 30, ${x}% said yes, and of the residents 30 or older, ${y}% said yes. Altogether, ${overall}% of the 500 residents said yes. If one of the residents who said yes is selected at random, what is the probability that the resident is younger than 30?`,
      answer,
      W(answer, [frac(x, 100), frac(young, total), frac(yesYoung, total), frac(x, x + y), frac(yesOld, yes)]),
      `Let n be the number of residents younger than 30. Then (${x}/100)n + (${y}/100)(500 − n) = ${yes}, the ${overall}% of 500 who said yes, so n = ${young}. Of them, ${yesYoung} said yes, so the probability is ${yesYoung}/${yes} = ${answer}.`,
      x !== y && recovered === young && Number.isInteger(overall) && answer !== frac(x, 100) && answer !== frac(young, total),
    );
  }),
  // The areas give the triangles' ratio; its square root gives AB, and only then DB.
  H("similar-area-segment", 3, "a", (r) => {
    const a = r.pick([2, 3, 4] as const),
      b = a + r.pick([1, 2, 3] as const),
      t = r.pick([1, 2, 3] as const),
      s = r.pick([2, 3, 4] as const);
    const small = a * a * t,
      rest = (b * b - a * a) * t,
      ad = a * s,
      db = (b - a) * s;
    return Q(
      `In triangle ABC, point D lies on side AB and point E lies on side AC, and segment DE is parallel to side BC. The area of triangle ADE is ${small}, and the area of quadrilateral DBCE is ${rest}. If AD = ${ad}, what is the length of DB?`,
      db,
      W(db, [(ad * rest) / small, b * s, (ad * (small + rest)) / small, ad, (b * b * s) / a - ad, db + ad]),
      `Triangle ABC has area ${small} + ${rest} = ${small + rest}. Triangles ADE and ABC are similar, so the ratio of their areas, ${small}/${small + rest} = ${a * a}/${b * b}, is the square of the ratio of their sides, ${a}/${b}. Then AB = ${ad} × ${b}/${a} = ${b * s}, so DB = ${b * s} − ${ad} = ${db}.`,
      db !== ad && (b * b) / (a * a) === (small + rest) / small,
    );
  }),
];
