/**
 * Estimated ACT section score (1 to 36) from the share of questions answered correctly. The points
 * follow the shape of ACT's published raw-to-scale tables (about 19 at half right, 25 at three
 * quarters, 30 at nine tenths); real tables shift a little from form to form, so this is an estimate.
 */
const POINTS: [number, number][] = [
  [0, 1],
  [0.25, 12],
  [0.5, 19],
  [0.75, 25],
  [0.9, 30],
  [1, 36],
];

export function actScaleScore(correct: number, total: number) {
  if (total <= 0) return 1;
  const share = Math.min(1, Math.max(0, correct / total));
  for (let i = 1; i < POINTS.length; i++) {
    const [x1, y1] = POINTS[i]!;
    const [x0, y0] = POINTS[i - 1]!;
    if (share <= x1) return Math.round(y0 + ((share - x0) / (x1 - x0)) * (y1 - y0));
  }
  return 36;
}

type ActResults = Partial<
  Record<"english" | "math" | "reading" | "science", { correct: number; total: number }>
>;

export function actCompositeEstimate(results: ActResults): number | null {
  let sum = 0;
  for (const section of ["english", "math", "reading"] as const) {
    const result = results[section];
    if (!result || result.total <= 0) return null;
    sum += actScaleScore(result.correct, result.total);
  }
  return Math.round(sum / 3);
}
