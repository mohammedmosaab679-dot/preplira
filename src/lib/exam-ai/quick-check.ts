import type { BankItem } from "@/lib/track-bank";
import type { TrackQuestion } from "@/lib/track-questions";

export const QUICK_CHECK_SIZE = 10;

/** Ten questions spread over the subject's topics, with at most two from one passage. */
export function pickQuickCheck(
  items: readonly BankItem[],
  random: () => number = Math.random,
): TrackQuestion[] {
  const topics = new Map<string, BankItem[]>();
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  for (const item of shuffled) topics.set(item.topic, [...(topics.get(item.topic) ?? []), item]);
  const perPassage = new Map<string, number>();
  const picked: TrackQuestion[] = [];
  const queues = [...topics.values()];
  while (picked.length < QUICK_CHECK_SIZE && queues.some((queue) => queue.length))
    for (const queue of queues) {
      if (picked.length === QUICK_CHECK_SIZE) break;
      let item = queue.shift();
      while (item?.question.passage && (perPassage.get(item.question.passage.id) ?? 0) >= 2)
        item = queue.shift();
      if (!item) continue;
      const passage = item.question.passage?.id;
      if (passage) perPassage.set(passage, (perPassage.get(passage) ?? 0) + 1);
      picked.push(item.question);
    }
  // Questions on the same passage sit together, as on the test.
  return picked.sort((a, b) => (a.passage?.id ?? "").localeCompare(b.passage?.id ?? ""));
}
