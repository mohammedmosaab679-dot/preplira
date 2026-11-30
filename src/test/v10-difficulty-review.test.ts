import { expect, it } from "vitest";
import { V10_MATH } from "@/lib/v10-math";

const numeric = (answer: number | string) => {
  const [n, d = 1] = String(answer).split("/").map(Number);
  return n! / d;
};

// Solve from the displayed givens independently of each generator's `ok` assertion.
it.each(["shifted-inverse", "root-gap", "reciprocal-equation", "without-replacement"])(
  "the strengthened %s family has the stated answer",
  (id) => {
    const family = V10_MATH.find((f) => f.id === `v10-${id}`)!;
    expect(family.difficulty).toBe("advanced");
    for (let seed = 0; seed < 64; seed++) {
      let state = seed + 1;
      const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
      const q = family.make({
        int: (lo, hi) => lo + (next() % (hi - lo + 1)),
        pick: (items) => items[next() % items.length]!,
      });
      let expected: number;
      if (id === "shifted-inverse") {
        const [, x1, y1, x2, y2] = q.prompt
          .match(/f\((\d+)\) = (\d+) and f\((\d+)\) = (\d+)/)!
          .map(Number);
        const target = Number(q.prompt.match(/g\(x\) = (\d+)/)![1]);
        expected = (target - y1!) / ((y2! - y1!) / (x2! - x1!));
      } else if (id === "root-gap") {
        const [, a, b] = q.prompt.match(/equation (\d+)x² − (\d+)x/)!.map(Number);
        const gapSquared = Number(q.prompt.match(/solutions is (\d+)/)![1]);
        expected = (b! ** 2 - a! ** 2 * gapSquared) / (4 * a!);
      } else if (id === "reciprocal-equation") {
        const [, product, sum] = q.prompt.match(/x \+ (\d+)\/x = (\d+)/)!.map(Number);
        expected = (sum! ** 2 - 2 * product!) / product!;
      } else {
        const [, white, black] = q.prompt
          .match(/holds (\d+) white tiles and (\d+) black/)!
          .map(Number);
        const colors = [...Array(white!).fill("w"), ...Array(black!).fill("b")];
        let eligible = 0,
          favorable = 0;
        colors.forEach((a, i) =>
          colors.forEach((b, j) => {
            if (i === j || (a === "b" && b === "b")) return;
            eligible++;
            if (a !== b) favorable++;
          }),
        );
        expected = favorable / eligible;
      }
      expect(numeric(q.answer), q.prompt).toBeCloseTo(expected, 10);
    }
  },
);
