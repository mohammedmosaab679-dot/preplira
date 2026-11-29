import type { Difficulty } from "./exam-bank";

/** Accuracy score used to compare players who received the same questions. */
export function practiceSectionScore(correct: number, total: number): number {
  const accuracy = total > 0 ? Math.min(1, Math.max(0, correct / total)) : 0;
  return 200 + 10 * Math.round(60 * accuracy);
}

const calibration = {
  foundation: { challenge: -1.35, discrimination: 0.82, drillLimit: 18 },
  standard: { challenge: 0, discrimination: 1, drillLimit: 28 },
  advanced: { challenge: 1.25, discrimination: 1.38, drillLimit: 56 },
} satisfies Record<Difficulty, { challenge: number; discrimination: number; drillLimit: number }>;

export type ScoreEvidence = { difficulty: Difficulty; ok: boolean; weight?: number };

export function roundSectionEstimate(score: number) {
  return Math.min(800, Math.max(200, 10 * Math.round(score / 10)));
}

/** Fit a single readiness level to the observed answers. The settings are Preplira estimates. */
export function difficultyAdjustedScore(
  answers: readonly ScoreEvidence[],
  mode: "exam" | "drill" = "exam",
) {
  const counts = {
    foundation: { correct: 0, total: 0 },
    standard: { correct: 0, total: 0 },
    advanced: { correct: 0, total: 0 },
  };
  for (const answer of answers) {
    const bucket = counts[answer.difficulty] ?? counts.standard;
    const weight = answer.weight ?? 1;
    bucket.total += weight;
    if (answer.ok) bucket.correct += weight;
  }
  const buckets = (Object.keys(calibration) as Difficulty[]).map((difficulty) => {
    const { challenge, discrimination, drillLimit } = calibration[difficulty];
    const { correct, total } = counts[difficulty];
    // Self-selected drills give less evidence as the session concentrates on one level.
    const effective = mode === "drill" ? drillLimit * -Math.expm1(-total / drillLimit) : total;
    return {
      challenge,
      discrimination,
      correct: total ? (correct / total) * effective : 0,
      total: effective,
    };
  });
  if (mode === "exam" && buckets.every(({ correct }) => correct === 0)) return 200;

  // A weak prior keeps short sessions and all-right or all-wrong samples from going to extremes.
  let low = -5;
  let high = 5;
  for (let i = 0; i < 26; i++) {
    const ability = (low + high) / 2;
    const gradient = buckets.reduce((sum, bucket) => {
      const expected = 1 / (1 + Math.exp(-bucket.discrimination * (ability - bucket.challenge)));
      return sum + bucket.discrimination * (bucket.correct - expected * bucket.total);
    }, -0.75 * ability);
    if (gradient > 0) low = ability;
    else high = ability;
  }
  const score = 500 + 105 * ((low + high) / 2);
  return Math.min(800, Math.max(200, score));
}
