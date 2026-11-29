import { mathHash } from "./varied-math";
import type { Difficulty, ExamQuestion } from "./exam-bank";
import { rwType, canonicalReadingType, type RwType } from "./realism-audit";

/** Keep the requested demand when even one suitable item exists, then use the nearest tier.
 * Seeded hashing uses the whole eligible pool without mutable history or sequential-form aliasing. */
export function spreadQuestion(
  pool: ExamQuestion[],
  seed: number,
  stage: number,
  slot: number,
  acceptable: (q: ExamQuestion) => boolean,
  difficulty: Difficulty,
): ExamQuestion | undefined {
  const eligible = pool.filter(acceptable);
  const tiers: Difficulty[] =
    difficulty === "foundation"
      ? ["foundation", "standard", "advanced"]
      : difficulty === "advanced"
        ? ["advanced", "standard", "foundation"]
        : ["standard", "foundation", "advanced"];
  const candidates = tiers
    .map((tier) => eligible.filter((q) => q.difficulty === tier))
    .find((qs) => qs.length);
  if (!candidates) return undefined;
  const form = seed % 104729 === 0 ? seed / 104729 : seed;
  return candidates[mathHash(form * 104729 + stage * 7919 + slot * 313) % candidates.length];
}

/** Explicit task metadata takes priority over shared words in SAT question stems. */
export function reviewedReadingType(q: ExamQuestion): RwType {
  return canonicalReadingType(q) ?? rwType(q);
}

/** Conservative editorial classifications based on the actual operation, rather than stem length. */
export function calibrateMathDemand(q: ExamQuestion): ExamQuestion {
  if (q.difficulty !== "advanced") return q;
  const routine = [
    /what is f\(\d+\)\?/i,
    /actual .+ minus .+ predicted by the line of best fit/i,
    /what is the area of the shaded sector\?/i,
    /what is the slope of the line of best fit\?/i,
  ].some((pattern) => pattern.test(q.prompt));
  return routine ? { ...q, difficulty: "standard" } : q;
}
