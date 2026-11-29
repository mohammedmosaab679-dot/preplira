import type { StudyAttempt, StudyItem } from "./study-history";
import type { ExamQuestion } from "./exam-bank";
import { questionFromItem } from "./training";

export const TRAPS = [
  {
    id: "agreement",
    title: "Subject & verb distractions",
    pattern:
      /head noun|collective noun|verb.{0,20}agree|subject.{0,30}singular|subject.{0,30}plural/,
    tip: "Cover the interrupting phrase. Name the subject before choosing the verb.",
    lesson: "agreement",
  },
  {
    id: "boundaries",
    title: "Sentence-boundary traps",
    pattern:
      /comma splice|run.on|two (?:complete|independent)|independent clauses|semicolon|dependent clause/,
    tip: "Check whether each side can stand alone before choosing a boundary.",
    lesson: "boundaries",
  },
  {
    id: "evidence",
    title: "Answers beyond the evidence",
    pattern:
      /too broad|overreach|not (?:supported|mentioned)|never (?:mentioned|says)|causation|causal|more extreme/,
    tip: "Point to the exact supporting words. Reject claims that go further than the text.",
    lesson: "command-of-evidence",
  },
  {
    id: "transitions",
    title: "Logical relationship mismatches",
    pattern:
      /signals? (?:a )?contrast|contrast|cause.and.effect|adds? (?:a|another)|chronolog|opposite relationship/,
    tip: "Name the relationship in plain English before reading the transition choices.",
    lesson: "transitions",
  },
  {
    id: "modifiers",
    title: "Misattached descriptions",
    pattern: /dangling|modifier|modify|modifies|illogical comparison/,
    tip: "Ask who performs the opening action. That person or thing must follow the comma.",
    lesson: "modifiers",
  },
] as const;
export function trapForQuestion(question: ExamQuestion) {
  if (question.id.startsWith("rw-agreement-")) return TRAPS[0];
  if (question.skill === "Transitions") return TRAPS[3];
  return TRAPS.find((t) => t.pattern.test(question.explanation.toLowerCase()));
}
export function trapForItem(item: StudyItem) {
  if (item.ok) return undefined;
  const index = item.answerIndex ?? item.detail?.options.findIndex((o) => o.text === item.picked);
  const reason =
    index !== undefined && index >= 0 ? item.detail?.options[index]?.why.toLowerCase() : "";
  return (
    (reason ? TRAPS.find((t) => t.pattern.test(reason)) : undefined) ??
    (questionFromItem(item) ? trapForQuestion(questionFromItem(item)!) : undefined)
  );
}
export function trapProfile(history: StudyAttempt[]) {
  const observations = history.flatMap((a) =>
    a.items.map((item) => ({ item, trap: trapForItem(item) })),
  );
  return TRAPS.map((trap) => {
    const matching = observations.filter((o) => o.trap?.id === trap.id);
    return {
      ...trap,
      count: matching.length,
      confident: matching.filter((o) => o.item.confidence === "sure").length,
    };
  })
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count);
}
export function weeklyBrief(history: StudyAttempt[], now = Date.now()) {
  const day = 86400000;
  const within = (from: number, to: number) =>
    history
      .filter((a) => {
        const at = Date.parse(a.at);
        return at >= from && at <= to;
      })
      .flatMap((a) => a.items);
  const items = within(now - 7 * day, now),
    previous = within(now - 14 * day, now - 7 * day - 1);
  const accuracy = (list: StudyItem[]) =>
    list.length ? Math.round((list.filter((q) => q.ok).length / list.length) * 100) : null;
  const confidentMistakes = items.filter((q) => !q.ok && q.confidence === "sure"),
    correctGuesses = items.filter(
      (q) => q.ok && (q.confidence === "unsure" || q.confidence === "guessed"),
    );
  const ids = [
    ...new Set(
      confidentMistakes.map((q) => questionFromItem(q)?.id).filter((id): id is string => !!id),
    ),
  ];
  return {
    items,
    previous,
    accuracy: accuracy(items),
    previousAccuracy: accuracy(previous),
    comparable: items.length >= 8 && previous.length >= 8,
    confidentMistakes,
    correctGuesses,
    ids,
  };
}
export function pacingBudget(section: "rw" | "math", completed: number, correct: number) {
  // Section time divided by question count, rounded for a transparent practice target.
  const baseline = section === "math" ? 95 : 71;
  const stages = completed >= 3 && correct / completed >= 0.8 ? Math.floor(completed / 3) : 0;
  return Math.max(baseline - 12, baseline - stages * 2);
}
export function confidenceChange(correct: boolean, stake: number) {
  return correct ? stake : -stake;
}
