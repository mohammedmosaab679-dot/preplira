import type { ExamQuestion } from "./exam-bank";

/**
 * Realism v22 English: the study-design idea a reading item turns on, so one sitting tests each
 * design idea at most once (the v22 rating found three "who chose the treatment" items in one hard
 * sitting). Only reading items that compare groups to support or doubt a cause are classified.
 *
 * - `group-assignment`: how the groups were formed decides the answer (people chose or asked for
 *   the treatment, volunteered, or were assigned by lottery).
 * - `third-factor`: the groups already differed in another trait (age, prior condition) that could
 *   explain the result.
 */
const COMPARES =
  /\b(than|compared (with|to)|comparison|both groups|the two groups|other visitors|those who did not|who were not)\b/i;
const ASSIGNMENT =
  /\b(lottery|randomly assigned|random assignment|assigned at random|asked for (it|them)|chose to (join|take|use|enroll|attend)|selected the|who selected|volunteered|volunteers who|signed up|opted (in|to))\b/i;
const THIRD_FACTOR =
  /\b(were, on average, (older|younger|wealthier|larger)|were (older|younger|wealthier|healthier) (on average|when)|already (had|been|more)|even before the|existing (back |health )?problems|differed (systematically )?in (age|size|income))\b/i;

export function designIdeaV22(q: ExamQuestion): string | undefined {
  if (q.section !== "rw" || !q.passage || q.choices.length !== 4) return undefined;
  const text = q.passage;
  // Round 7: a town or square clock is a scene, not a design idea, but two in one sitting read as
  // a repeat (the round-2 rating), so it takes the same once-a-test place.
  if (/\bclock\b/i.test(text) && /\b(town|square)\b/i.test(text)) return "topic:town-clock";
  if (!COMPARES.test(text)) return undefined;
  if (ASSIGNMENT.test(text)) return "design:group-assignment";
  if (THIRD_FACTOR.test(text)) return "design:third-factor";
  return undefined;
}
