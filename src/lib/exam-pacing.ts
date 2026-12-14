import { isCorrect } from "./exam-bank";
import { examConfidence, STAGES, type ExamState } from "./exam-engine";

export function pacingReplay(exam: ExamState) {
  const rows = [0, 1, 3, 4].flatMap((stage) => {
    const budget = STAGES[stage]!.seconds / STAGES[stage]!.count;
    return (exam.modules[stage] ?? []).map((question, index) => {
      const seconds = exam.times?.[question.id] ?? 0;
      const correct = isCorrect(question, exam.answers[question.id]);
      const confidence = examConfidence(exam, question.id);
      const answered = Boolean(exam.answers[question.id]?.trim());
      const guessed = correct && confidence === "guessed";
      return {
        question,
        number: index + 1,
        stage,
        seconds,
        correct,
        answered,
        budget,
        guessed,
        uncertainCorrect: correct && confidence === "unsure",
        confidentMiss: answered && !correct && confidence === "sure",
        skipCandidate: seconds >= budget * 1.5 && !correct,
        slow: seconds >= budget * 1.5,
        rushed: seconds > 0 && seconds <= budget * 0.5 && !correct && answered,
      };
    });
  });
  const focus = rows
    .filter((row) => row.guessed || row.slow || row.rushed)
    .sort(
      (a, b) =>
        Number(b.guessed) - Number(a.guessed) ||
        Number(a.correct) - Number(b.correct) ||
        b.seconds - a.seconds,
    );
  return {
    rows,
    focus,
    slow: rows.filter((row) => row.slow).length,
    rushed: rows.filter((row) => row.rushed).length,
    guessed: rows.filter((row) => row.guessed).length,
    uncertainCorrect: rows.filter((row) => row.uncertainCorrect).length,
    confidentMisses: rows.filter((row) => row.confidentMiss).length,
    skipCandidates: rows.filter((row) => row.skipCandidate).length,
  };
}

const clock = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/**
 * Two or three plain sentences about how the student used their time, built from the same
 * numbers as the pacing chart: the slowest question, a rush or blanks at the end of a module,
 * and one tip. No camera or extra data: only the time already recorded per question.
 */
export function pacingNotes(replay: ReturnType<typeof pacingReplay>): string[] {
  const timed = replay.rows.filter((row) => row.seconds > 0);
  if (!timed.length) return [];
  const where = (row: (typeof timed)[number]) =>
    `${STAGES[row.stage]!.name} ${STAGES[row.stage]!.module}`;
  const notes: string[] = [];

  const longest = timed.reduce((a, b) => (b.seconds / b.budget > a.seconds / a.budget ? b : a));
  if (longest.slow)
    notes.push(
      `Your longest question was Q${longest.number} in ${where(longest)}: ${clock(longest.seconds)}, about ${(longest.seconds / longest.budget).toFixed(1)} times the average of ${clock(longest.budget)}${longest.correct ? "" : ", and it was still missed"}.`,
    );

  for (const stage of [0, 1, 3, 4]) {
    const rows = replay.rows.filter((row) => row.stage === stage);
    // A module with no time recorded was never reached (or was skipped), so it says nothing about pace.
    if (rows.length < 10 || !rows.some((row) => row.seconds > 0)) continue;
    const last = rows.slice(-5);
    const blanks = last.filter((row) => !row.answered).length;
    const avgLast = last.reduce((sum, row) => sum + row.seconds, 0) / last.length;
    const before = rows.slice(0, -5);
    const avgBefore = before.reduce((sum, row) => sum + row.seconds, 0) / before.length;
    const name = `${STAGES[stage]!.name} ${STAGES[stage]!.module}`;
    if (blanks >= 2) notes.push(`You left ${blanks} of the last 5 questions blank in ${name}.`);
    else if (avgLast > 0 && avgLast <= rows[0]!.budget * 0.5 && avgBefore >= avgLast * 2)
      notes.push(
        `You sped up at the end of ${name}: the last 5 questions took ${clock(avgLast)} each, against ${clock(avgBefore)} earlier.`,
      );
    if (notes.length >= 2) break;
  }

  if (!notes.length)
    notes.push(
      "Your pace was steady: no question took much longer than the average, and nothing was rushed at the end.",
    );
  else if (replay.slow > 0)
    notes.push(
      `Next time, when a question passes about ${clock(longest.budget * 1.5)}, mark it for review, move on, and come back with the time left.`,
    );
  else
    notes.push(
      "Next time, glance at the timer halfway through each module so the last questions get the same care.",
    );
  return notes;
}
