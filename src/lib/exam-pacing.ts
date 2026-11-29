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
